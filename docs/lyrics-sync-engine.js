// Multi-layer non-AI automatic lyrics synchronization engine (procedural, no OOP).
// Layers:
//   1. Real stream clock (hls.playingDate / hls.latency / stream estimate)
//   2. Per-(station, streamMode) learned offset baseline (damped median)
//   3. Acoustic track-start / transition detector (dip-attack & spectral break)
//   4. Mid-channel vocal activity envelope vs LRC barcode cross-correlation

(function () {
  "use strict";

  const STATION_OFFSETS_KEY = "fipLyricsStationOffsets";
  const MAX_STATION_SAMPLES = 20;
  const MIN_SAMPLE_OFFSET_SEC = -45;
  const MAX_SAMPLE_OFFSET_SEC = 45;
  const RECENCY_HALF_LIFE_HOURS = 6.0;
  const RECENCY_FLOOR = 0.25;
  const SOURCE_RANKS = { intro: 1, vocal: 2, manual: 3 };
  const INTRO_LEARN_MIN_CONF = 0.55;
  const VOCAL_LEARN_MIN_CORR = 0.38;
  const VOCAL_LEARN_MIN_MARGIN = 0.06;
  const VOCAL_LEARN_HIGH_CORR = 0.48;
  const SAMPLE_INTERVAL_MS = 100;
  const MAX_ROLLING_FRAMES = 900;
  const BIN_SEC = 0.5;
  const ICECAST_DEFAULT_DELAY_SEC = 4.5;
  const FFT_SIZE = 1024;
  const MIN_DB = -90;
  const MAX_DB = -10;
  const INTRO_EVAL_THROTTLE_MS = 2000;
  const VOCAL_EVAL_THROTTLE_MS = 4000;
  const MAX_ZERO_FRAMES_BEFORE_DISABLE = 30;
  const BAND_COUNT = 16;

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function roundHalf(val) {
    return Math.round(val * 2) / 2;
  }

  function computeMedian(values) {
    if (!Array.isArray(values) || values.length === 0) return 0;
    const sorted = values.slice().sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    if (sorted.length % 2 === 1) return sorted[mid];
    return (sorted[mid - 1] + sorted[mid]) / 2;
  }

  function computeMeanAndStd(arr) {
    const n = arr.length;
    if (n === 0) return { mean: 0, std: 0 };
    let sum = 0;
    for (let i = 0; i < n; i++) sum += arr[i];
    const mean = sum / n;
    let varSum = 0;
    for (let i = 0; i < n; i++) {
      const d = arr[i] - mean;
      varSum += d * d;
    }
    return { mean, std: Math.sqrt(varSum / n) };
  }

  function isInstrumentalLyricText(text) {
    const s = String(text || "").trim();
    if (!s) return true;
    if (/^[\u266a\u266b\u2669\u266c\s.,;:!?\-_*~]+$/.test(s)) return true;
    if (/^[\[\(]\s*(instrumental|inst\.?|music|musique|intro|outro|solo|break|interlude)\s*[\]\)]$/i.test(s)) {
      return true;
    }
    if (/^[\s.\-_~*]+$/.test(s)) return true;
    return false;
  }

  function buildLrcVocalBarcode(parsedLines, startSec, endSec, binSec) {
    const step = Number.isFinite(binSec) && binSec > 0 ? binSec : BIN_SEC;
    const safeStart = Number.isFinite(startSec) ? startSec : 0;
    const safeEnd = Number.isFinite(endSec) ? endSec : safeStart;
    const binCount = Math.max(0, Math.ceil((safeEnd - safeStart) / step));
    const bins = new Float32Array(binCount);

    const vocalLines = [];
    if (Array.isArray(parsedLines)) {
      for (let i = 0; i < parsedLines.length; i++) {
        const line = parsedLines[i];
        if (!line || !Number.isFinite(line.timeSec)) continue;
        if (isInstrumentalLyricText(line.text)) continue;
        vocalLines.push({
          timeSec: Number(line.timeSec),
          text: String(line.text).trim()
        });
      }
    }
    vocalLines.sort((a, b) => a.timeSec - b.timeSec);

    const firstVocalSec = vocalLines.length > 0 ? vocalLines[0].timeSec : -1;

    for (let i = 0; i < vocalLines.length; i++) {
      const line = vocalLines[i];
      const nonSpaceChars = line.text.replace(/\s+/g, "").length;
      const nextGap = (i + 1 < vocalLines.length)
        ? Math.max(0.5, vocalLines[i + 1].timeSec - line.timeSec)
        : 6.5;
      const rawDur = clamp(nonSpaceChars / 13.0, 1.2, 6.5);
      const maxAllowed = nextGap >= 2.2 ? Math.min(6.5, nextGap - 0.6) : Math.min(6.5, nextGap);
      const dur = Math.max(0.6, Math.min(rawDur, maxAllowed));
      const t0 = line.timeSec;
      const t1 = t0 + dur;

      if (t1 < safeStart || t0 > safeEnd || binCount === 0) continue;
      const bStart = Math.max(0, Math.floor((t0 - safeStart) / step));
      const bEnd = Math.min(binCount - 1, Math.floor((t1 - safeStart) / step));
      for (let b = bStart; b <= bEnd; b++) {
        const binMid = safeStart + (b + 0.5) * step;
        if (binMid >= t0 - step * 0.25 && binMid <= t1 + step * 0.25) {
          bins[b] = 1;
        }
      }
    }

    const stats = computeMeanAndStd(bins);
    return {
      bins,
      startSec: safeStart,
      binSec: step,
      firstVocalSec,
      vocalLineCount: vocalLines.length,
      mean: stats.mean,
      std: stats.std
    };
  }

  function buildLogBandEdges(minFreq, maxFreq, count) {
    const edges = [];
    const ratio = maxFreq / minFreq;
    for (let i = 0; i <= count; i++) {
      edges.push(minFreq * Math.pow(ratio, i / count));
    }
    return edges;
  }

  const LOG_BAND_EDGES = buildLogBandEdges(60, 10000, BAND_COUNT);

  function computeSpectrumFeatures(midFreqBytes, sideFreqBytes, sampleRate, fftSize) {
    const eps = 1e-12;
    const midLen = midFreqBytes ? midFreqBytes.length : 0;
    const sideLen = sideFreqBytes ? sideFreqBytes.length : 0;
    const nBins = Math.min(midLen, sideLen);
    const sr = Number.isFinite(sampleRate) && sampleRate > 0 ? sampleRate : 44100;
    const fft = Number.isFinite(fftSize) && fftSize > 0 ? fftSize : FFT_SIZE;

    const bandPowSum = new Float64Array(BAND_COUNT);
    const bandCounts = new Uint16Array(BAND_COUNT);

    if (nBins < 4) {
      return {
        rmsDb: MIN_DB,
        vocalScore: 0,
        bandVec16: new Array(BAND_COUNT).fill(0)
      };
    }

    let totalPow = 0;
    let totalCount = 0;
    let midLow = 0;
    let midVocal = 0;
    let midHigh = 0;
    let sideVocal = 0;
    let harmLogSum = 0;
    let harmPowSum = 0;
    let harmCount = 0;
    const dbRange = MAX_DB - MIN_DB;

    for (let k = 1; k < nBins; k++) {
      const freq = (k * sr) / fft;
      if (freq > 12000) break;
      const midDb = MIN_DB + (midFreqBytes[k] / 255) * dbRange;
      const sideDb = MIN_DB + (sideFreqBytes[k] / 255) * dbRange;
      const midPow = Math.pow(10, midDb / 10);
      const sidePow = Math.pow(10, sideDb / 10);

      if (freq >= 60 && freq <= 12000) {
        totalPow += midPow + sidePow * 0.5;
        totalCount += 1;
      }
      if (freq >= 60 && freq < 220) {
        midLow += midPow;
      } else if (freq >= 280 && freq <= 3400) {
        midVocal += midPow;
        sideVocal += sidePow;
      } else if (freq >= 4500 && freq <= 10000) {
        midHigh += midPow;
      }
      if (freq >= 280 && freq <= 3200) {
        harmLogSum += Math.log(midPow + eps);
        harmPowSum += midPow;
        harmCount += 1;
      }
      if (freq >= 60 && freq <= 10000) {
        for (let b = 0; b < BAND_COUNT; b++) {
          if (freq >= LOG_BAND_EDGES[b] && freq < LOG_BAND_EDGES[b + 1]) {
            bandPowSum[b] += midPow;
            bandCounts[b] += 1;
            break;
          }
        }
      }
    }

    const avgPow = totalCount > 0 ? totalPow / totalCount : eps;
    const rmsDb = clamp(10 * Math.log10(avgPow + eps), MIN_DB, 0);

    const bandDominance = midVocal / (midLow + midVocal + midHigh + eps);
    const centerDominance = midVocal / (midVocal + sideVocal + eps);
    let harmonicity = 0;
    if (harmCount > 0) {
      const arithMean = harmPowSum / harmCount;
      const geomMean = Math.exp(harmLogSum / harmCount);
      const flatness = arithMean > eps ? geomMean / arithMean : 1;
      harmonicity = clamp(1 - flatness, 0, 1);
    }

    const rawVocal = 0.42 * bandDominance + 0.36 * centerDominance + 0.22 * harmonicity;
    const levelGate = clamp((rmsDb - (-58)) / ((-34) - (-58)), 0, 1);
    const vocalScore = clamp(rawVocal * levelGate, 0, 1);

    const bandVec16 = new Array(BAND_COUNT);
    let normSq = 0;
    for (let b = 0; b < BAND_COUNT; b++) {
      const meanP = bandCounts[b] > 0 ? bandPowSum[b] / bandCounts[b] : 0;
      const amp = Math.sqrt(Math.max(0, meanP));
      bandVec16[b] = amp;
      normSq += amp * amp;
    }
    const norm = Math.sqrt(normSq);
    if (norm > eps) {
      for (let b = 0; b < BAND_COUNT; b++) {
        bandVec16[b] = bandVec16[b] / norm;
      }
    }

    return { rmsDb, vocalScore, bandVec16 };
  }

  function normalizeVector(vec) {
    let normSq = 0;
    for (let i = 0; i < vec.length; i++) normSq += vec[i] * vec[i];
    const norm = Math.sqrt(normSq);
    if (norm <= 1e-12) return vec;
    const out = new Array(vec.length);
    for (let i = 0; i < vec.length; i++) out[i] = vec[i] / norm;
    return out;
  }

  function averageBandVec(frames, startTs, endTs) {
    const sum = new Array(BAND_COUNT).fill(0);
    let count = 0;
    for (let i = 0; i < frames.length; i++) {
      const f = frames[i];
      if (f.streamTs < startTs || f.streamTs > endTs) continue;
      if (!f.bandVec16 || f.bandVec16.length !== BAND_COUNT) continue;
      for (let b = 0; b < BAND_COUNT; b++) sum[b] += f.bandVec16[b];
      count += 1;
    }
    if (count < 3) return null;
    for (let b = 0; b < BAND_COUNT; b++) sum[b] /= count;
    return normalizeVector(sum);
  }

  function cosineDistance(vecA, vecB) {
    if (!vecA || !vecB || vecA.length !== vecB.length) return 0;
    let dot = 0;
    for (let i = 0; i < vecA.length; i++) dot += vecA[i] * vecB[i];
    return clamp(1 - dot, 0, 2);
  }

  function detectTrackTransition(frames, expectedStartSec, options) {
    const opts = options || {};
    const searchBefore = Number.isFinite(opts.searchBeforeSec) ? opts.searchBeforeSec : 12;
    const searchAfter = Number.isFinite(opts.searchAfterSec) ? opts.searchAfterSec : 15;
    const priorAdjustSec = Number.isFinite(opts.priorAdjustSec)
      ? clamp(opts.priorAdjustSec, MIN_SAMPLE_OFFSET_SEC, MAX_SAMPLE_OFFSET_SEC)
      : 0;
    const centerTs = expectedStartSec - priorAdjustSec;
    const minAdjust = clamp(priorAdjustSec - 14, MIN_SAMPLE_OFFSET_SEC, MAX_SAMPLE_OFFSET_SEC);
    const maxAdjust = clamp(priorAdjustSec + 14, MIN_SAMPLE_OFFSET_SEC, MAX_SAMPLE_OFFSET_SEC);

    if (!Array.isArray(frames) || frames.length < 25 || !Number.isFinite(expectedStartSec)) {
      return { detected: false, method: "none", detectedStartTs: 0, adjustSec: 0, confidence: 0 };
    }

    const sorted = frames
      .filter((f) => f && Number.isFinite(f.streamTs) && Number.isFinite(f.rmsDb))
      .slice()
      .sort((a, b) => a.streamTs - b.streamTs);

    if (sorted.length < 25) {
      return { detected: false, method: "none", detectedStartTs: 0, adjustSec: 0, confidence: 0 };
    }

    const firstTs = sorted[0].streamTs;
    const lastTs = sorted[sorted.length - 1].streamTs;
    if (firstTs > centerTs - 3 || lastTs < centerTs + 3) {
      return { detected: false, method: "none", detectedStartTs: 0, adjustSec: 0, confidence: 0 };
    }

    // 3-frame (0.3s) moving average smoothing for RMS
    const smoothDb = new Float64Array(sorted.length);
    for (let i = 0; i < sorted.length; i++) {
      const i0 = Math.max(0, i - 1);
      const i1 = Math.min(sorted.length - 1, i + 1);
      let s = 0;
      let c = 0;
      for (let j = i0; j <= i1; j++) {
        s += sorted[j].rmsDb;
        c += 1;
      }
      smoothDb[i] = s / c;
    }

    const winStart = centerTs - searchBefore;
    const winEnd = centerTs + searchAfter;

    // Strategy A: Dip-then-Attack detector
    let bestDip = null;
    for (let i = 2; i < sorted.length - 3; i++) {
      const t = sorted[i].streamTs;
      if (t < winStart || t > winEnd) continue;
      if (t - firstTs < 3.0 || lastTs - t < 2.5) continue;

      const cur = smoothDb[i];
      if (cur > smoothDb[i - 1] || cur > smoothDb[i + 1]) continue;

      // Compute surrounding 4s reference median (excluding immediate dip neighborhood)
      const refVals = [];
      for (let j = 0; j < sorted.length; j++) {
        const dt = sorted[j].streamTs - t;
        if ((dt >= -4.5 && dt <= -0.5) || (dt >= 0.5 && dt <= 4.5)) {
          refVals.push(smoothDb[j]);
        }
      }
      if (refVals.length < 8) continue;
      const localMedian = computeMedian(refVals);
      const depth = localMedian - cur;
      if (depth < 9 && cur >= -48) continue;

      // Look forward in (t, t + 3.5s] for an attack
      let peakDb = cur;
      let peakIdx = i;
      for (let j = i + 1; j < sorted.length; j++) {
        const dt = sorted[j].streamTs - t;
        if (dt > 3.5) break;
        if (smoothDb[j] > peakDb) {
          peakDb = smoothDb[j];
          peakIdx = j;
        }
      }
      const peakDt = sorted[peakIdx].streamTs - t;
      const rise = peakDb - cur;
      if (peakDt < 0.3 || rise < 7) continue;

      // Onset timestamp where energy crosses dip + 0.55 * rise
      const onsetThreshold = cur + 0.55 * rise;
      let onsetTs = sorted[peakIdx].streamTs;
      for (let j = i + 1; j <= peakIdx; j++) {
        if (smoothDb[j] >= onsetThreshold) {
          onsetTs = sorted[j].streamTs;
          break;
        }
      }

      const depthNorm = clamp(depth / 18, 0, 1);
      const riseNorm = clamp(rise / 16, 0, 1);
      const silenceBonus = cur < -52 ? 0.15 : 0;
      const distFromExpected = onsetTs - centerTs;
      const prior = Math.exp(-0.5 * Math.pow(distFromExpected / 8.5, 2));
      const score = (0.45 * depthNorm + 0.40 * riseNorm + silenceBonus + 0.15) * (0.55 + 0.45 * prior);

      if (!bestDip || score > bestDip.score) {
        bestDip = {
          score,
          onsetTs,
          depth,
          rise
        };
      }
    }

    if (bestDip && bestDip.score >= 0.45) {
      const adj = clamp(roundHalf(expectedStartSec - bestDip.onsetTs), minAdjust, maxAdjust);
      return {
        detected: true,
        method: "dip_attack",
        detectedStartTs: bestDip.onsetTs,
        adjustSec: adj,
        confidence: clamp(bestDip.score, 0, 1)
      };
    }

    // Strategy B: Crossfade Spectral Break detector
    const hasBands = sorted.some((f) => f.bandVec16 && f.bandVec16.length === BAND_COUNT);
    if (hasBands) {
      const spectralPoints = [];
      for (let t = winStart; t <= winEnd; t += 0.5) {
        if (t - firstTs < 2.5 || lastTs - t < 2.5) continue;
        const vBefore = averageBandVec(sorted, t - 2.5, t - 0.05);
        const vAfter = averageBandVec(sorted, t + 0.05, t + 2.5);
        if (!vBefore || !vAfter) continue;
        const dist = cosineDistance(vBefore, vAfter);
        spectralPoints.push({ t, dist });
      }
      if (spectralPoints.length >= 6) {
        const distVals = spectralPoints.map((p) => p.dist);
        const medianDist = computeMedian(distVals);
        let bestSpec = null;
        for (let i = 0; i < spectralPoints.length; i++) {
          const p = spectralPoints[i];
          const prom = p.dist - medianDist;
          if (p.dist < 0.18 || prom < 0.06) continue;
          const prior = Math.exp(-0.5 * Math.pow((p.t - centerTs) / 8.5, 2));
          const score = clamp((p.dist * 1.4 + prom * 1.8) * (0.55 + 0.45 * prior), 0, 1);
          if (!bestSpec || score > bestSpec.score) {
            bestSpec = { t: p.t, dist: p.dist, prom, score };
          }
        }
        if (bestSpec && bestSpec.score >= 0.40) {
          const adj = clamp(roundHalf(expectedStartSec - bestSpec.t), minAdjust, maxAdjust);
          return {
            detected: true,
            method: "spectral_break",
            detectedStartTs: bestSpec.t,
            adjustSec: adj,
            confidence: clamp(bestSpec.score * 0.85, 0, 1)
          };
        }
      }
    }

    return { detected: false, method: "none", detectedStartTs: 0, adjustSec: 0, confidence: 0 };
  }

  function correlateVocalEnvelope(frames, trackStartTs, parsedLines, options) {
    const opts = options || {};
    const priorLagSec = Number.isFinite(opts.priorLagSec) ? opts.priorLagSec : 0;
    const minLagSec = Number.isFinite(opts.minLagSec) ? opts.minLagSec : -18;
    const maxLagSec = Number.isFinite(opts.maxLagSec) ? opts.maxLagSec : 18;
    const stepSec = Number.isFinite(opts.stepSec) && opts.stepSec > 0 ? opts.stepSec : BIN_SEC;
    const minDurationSec = Number.isFinite(opts.minDurationSec) ? opts.minDurationSec : 18;

    const noMatch = { matched: false, lagSec: 0, correlation: 0, margin: 0, confidence: 0 };
    if (!Array.isArray(frames) || !Number.isFinite(trackStartTs) || trackStartTs <= 0) return noMatch;
    if (!Array.isArray(parsedLines) || parsedLines.length < 3) return noMatch;

    const validFrames = frames.filter(
      (f) => f && Number.isFinite(f.streamTs) && Number.isFinite(f.vocalScore) && f.rmsDb > -68
    );
    if (validFrames.length < 40) return noMatch;

    let obsStart = Infinity;
    let obsEnd = -Infinity;
    for (let i = 0; i < validFrames.length; i++) {
      const tReal = validFrames[i].streamTs - trackStartTs;
      if (tReal < 0) continue;
      if (tReal < obsStart) obsStart = tReal;
      if (tReal > obsEnd) obsEnd = tReal;
    }
    if (!Number.isFinite(obsStart) || !Number.isFinite(obsEnd) || obsEnd - obsStart < minDurationSec) {
      return noMatch;
    }

    const binStart = Math.floor(obsStart / stepSec) * stepSec;
    const binCount = Math.floor((obsEnd - binStart) / stepSec) + 1;
    if (binCount < Math.ceil(minDurationSec / stepSec)) return noMatch;

    const sumV = new Float64Array(binCount);
    const cntV = new Uint16Array(binCount);
    for (let i = 0; i < validFrames.length; i++) {
      const tReal = validFrames[i].streamTs - trackStartTs;
      if (tReal < binStart || tReal > obsEnd) continue;
      const idx = Math.floor((tReal - binStart) / stepSec);
      if (idx >= 0 && idx < binCount) {
        sumV[idx] += validFrames[i].vocalScore;
        cntV[idx] += 1;
      }
    }

    const audioBins = new Float32Array(binCount);
    const validMask = new Uint8Array(binCount);
    let coveredCount = 0;
    let audioSum = 0;
    for (let i = 0; i < binCount; i++) {
      if (cntV[i] > 0) {
        audioBins[i] = sumV[i] / cntV[i];
        validMask[i] = 1;
        audioSum += audioBins[i];
        coveredCount += 1;
      }
    }
    if (coveredCount * stepSec < minDurationSec) return noMatch;

    const audioMean = audioSum / coveredCount;
    let audioVarSum = 0;
    for (let i = 0; i < binCount; i++) {
      if (!validMask[i]) continue;
      const d = audioBins[i] - audioMean;
      audioVarSum += d * d;
    }
    const audioStd = Math.sqrt(audioVarSum / coveredCount);
    if (audioStd < 0.035) return noMatch;

    const lrcStart = binStart + minLagSec - 1;
    const lrcEnd = obsEnd + maxLagSec + 1;
    const barcode = buildLrcVocalBarcode(parsedLines, lrcStart, lrcEnd, stepSec);
    if (barcode.vocalLineCount < 3 || barcode.std < 0.15) return noMatch;

    // Detect first vocal onset in audio if intro is expected
    let audioOnsetSec = -1;
    if (barcode.firstVocalSec >= 4.0) {
      for (let i = 0; i <= binCount - 3; i++) {
        if (validMask[i] && validMask[i + 1] && validMask[i + 2]) {
          const avg3 = (audioBins[i] + audioBins[i + 1] + audioBins[i + 2]) / 3;
          if (avg3 >= audioMean + 0.35 * audioStd) {
            audioOnsetSec = binStart + i * stepSec;
            break;
          }
        }
      }
    }

    const candidates = [];
    for (let lag = minLagSec; lag <= maxLagSec + 0.0001; lag += stepSec) {
      const roundedLag = Math.round(lag * 100) / 100;
      const lagOffsetBins = Math.round((binStart + roundedLag - barcode.startSec) / stepSec);

      let n = 0;
      let sX = 0;
      let sY = 0;
      for (let i = 0; i < binCount; i++) {
        if (!validMask[i]) continue;
        const j = i + lagOffsetBins;
        if (j < 0 || j >= barcode.bins.length) continue;
        sX += audioBins[i];
        sY += barcode.bins[j];
        n += 1;
      }
      if (n < Math.ceil(minDurationSec / stepSec) * 0.75) continue;

      const mX = sX / n;
      const mY = sY / n;
      let num = 0;
      let denX = 0;
      let denY = 0;
      for (let i = 0; i < binCount; i++) {
        if (!validMask[i]) continue;
        const j = i + lagOffsetBins;
        if (j < 0 || j >= barcode.bins.length) continue;
        const dx = audioBins[i] - mX;
        const dy = barcode.bins[j] - mY;
        num += dx * dy;
        denX += dx * dx;
        denY += dy * dy;
      }
      const den = Math.sqrt(denX * denY);
      if (den <= 1e-9) continue;

      const rawR = num / den;
      const priorBonus = 0.035 * Math.exp(-0.5 * Math.pow((roundedLag - priorLagSec) / 10, 2));
      let onsetBonus = 0;
      if (audioOnsetSec >= 0 && barcode.firstVocalSec >= 4.0) {
        const predictedOnset = barcode.firstVocalSec - roundedLag;
        const onsetDiff = Math.abs(audioOnsetSec - predictedOnset);
        if (onsetDiff <= 3.0) {
          onsetBonus = 0.06 * (1 - onsetDiff / 3.0);
        }
      }
      candidates.push({
        lagSec: roundedLag,
        rawR,
        score: rawR + priorBonus + onsetBonus
      });
    }

    if (candidates.length < 3) return noMatch;

    let best = candidates[0];
    for (let i = 1; i < candidates.length; i++) {
      if (candidates[i].score > best.score) best = candidates[i];
    }

    let secondBestR = -1;
    for (let i = 0; i < candidates.length; i++) {
      const c = candidates[i];
      if (Math.abs(c.lagSec - best.lagSec) < 3.0) continue;
      if (c.rawR > secondBestR) secondBestR = c.rawR;
    }
    const margin = secondBestR > -1 ? best.rawR - secondBestR : best.rawR;
    const accepted =
      (best.rawR >= 0.30 && margin >= 0.06) ||
      (best.rawR >= 0.45 && margin >= 0.04);

    if (!accepted) {
      return {
        matched: false,
        lagSec: best.lagSec,
        correlation: best.rawR,
        margin,
        confidence: 0
      };
    }

    return {
      matched: true,
      lagSec: roundHalf(best.lagSec),
      correlation: best.rawR,
      margin,
      confidence: clamp(best.rawR * 0.75 + Math.min(margin, 0.25), 0, 1)
    };
  }

  function normalizeSampleEntry(entry) {
    if (typeof entry === "number") {
      if (!Number.isFinite(entry) || entry < MIN_SAMPLE_OFFSET_SEC || entry > MAX_SAMPLE_OFFSET_SEC) {
        return null;
      }
      return {
        offsetSec: roundHalf(entry),
        source: "manual",
        weight: 0.7,
        trackKey: "",
        ts: 0
      };
    }
    if (!entry || typeof entry !== "object") return null;
    const offsetSec = Number(entry.offsetSec);
    if (!Number.isFinite(offsetSec) || offsetSec < MIN_SAMPLE_OFFSET_SEC || offsetSec > MAX_SAMPLE_OFFSET_SEC) {
      return null;
    }
    const source = SOURCE_RANKS[entry.source] ? entry.source : "manual";
    const rawWeight = Number(entry.weight);
    const weight = Number.isFinite(rawWeight) ? clamp(rawWeight, 0.1, 1.5) : 0.7;
    const trackKey = typeof entry.trackKey === "string" ? entry.trackKey.trim() : "";
    const rawTs = Number(entry.ts);
    const ts = Number.isFinite(rawTs) && rawTs >= 0 ? rawTs : 0;
    return {
      offsetSec: roundHalf(offsetSec),
      source,
      weight,
      trackKey,
      ts
    };
  }

  function computeWeightedMedian(weightedItems) {
    if (!Array.isArray(weightedItems) || weightedItems.length === 0) return 0;
    const valid = weightedItems
      .filter((it) => it && Number.isFinite(it.value) && Number.isFinite(it.weight) && it.weight > 0)
      .slice()
      .sort((a, b) => a.value - b.value);
    if (valid.length === 0) return 0;
    let totalW = 0;
    for (let i = 0; i < valid.length; i++) totalW += valid[i].weight;
    const half = totalW * 0.5;
    let cumW = 0;
    for (let i = 0; i < valid.length; i++) {
      cumW += valid[i].weight;
      if (cumW >= half) {
        if (cumW === half && i + 1 < valid.length) {
          return (valid[i].value + valid[i + 1].value) / 2;
        }
        return valid[i].value;
      }
    }
    return valid[valid.length - 1].value;
  }

  function computeStationBaseline(samples, nowMs) {
    const empty = {
      hasBaseline: false,
      offsetSec: 0,
      sampleCount: 0,
      manualCount: 0,
      autoCount: 0,
      spreadSec: 0
    };
    if (!Array.isArray(samples) || samples.length === 0) {
      return empty;
    }
    const refNow = Number.isFinite(nowMs) && nowMs > 0 ? nowMs : Date.now();
    const clean = [];
    for (let i = 0; i < samples.length; i++) {
      const norm = normalizeSampleEntry(samples[i]);
      if (norm) clean.push(norm);
    }
    if (clean.length === 0) {
      return empty;
    }

    let manualCount = 0;
    let autoCount = 0;
    const weightedItems = [];
    for (let i = 0; i < clean.length; i++) {
      const e = clean[i];
      if (e.source === "manual") manualCount += 1;
      else autoCount += 1;

      let recency = RECENCY_FLOOR;
      if (e.ts > 0) {
        const ageHours = Math.max(0, (refNow - e.ts) / 3600000);
        recency = RECENCY_FLOOR + (1 - RECENCY_FLOOR) * Math.pow(0.5, ageHours / RECENCY_HALF_LIFE_HOURS);
      }
      weightedItems.push({
        value: e.offsetSec,
        weight: e.weight * recency
      });
    }

    let med = computeWeightedMedian(weightedItems);
    const deviations = clean.map((e) => Math.abs(e.offsetSec - med));
    const mad = computeMedian(deviations);

    if (clean.length >= 4) {
      const threshold = Math.max(3.5, 2.5 * mad);
      const inliers = weightedItems.filter((it) => Math.abs(it.value - med) <= threshold);
      if (inliers.length >= 2) {
        med = computeWeightedMedian(inliers);
      }
    }

    let damped = med;
    if (clean.length === 1) {
      damped = clean[0].source === "manual" ? med * 0.85 : med * 0.75;
    }

    return {
      hasBaseline: true,
      offsetSec: roundHalf(damped),
      sampleCount: clean.length,
      manualCount,
      autoCount,
      spreadSec: roundHalf(mad)
    };
  }

  function readHlsClock(hlsInstance, audioEl, activeStreamMode, prevState) {
    const prev = prevState || { streamDelaySec: 0, clockSource: "wall" };
    const nowMs = Date.now();
    let rawDelay = null;
    let clockSource = "wall";

    if (hlsInstance) {
      const pd = hlsInstance.playingDate;
      if (pd instanceof Date && Number.isFinite(pd.getTime())) {
        const d = (nowMs - pd.getTime()) / 1000;
        if (d >= -10 && d <= 180) {
          rawDelay = d;
          clockSource = "hls_pdt";
        }
      }
      if (rawDelay === null && Number.isFinite(hlsInstance.latency)) {
        const lat = Number(hlsInstance.latency);
        if (lat > 0 && lat < 180) {
          rawDelay = lat;
          clockSource = "hls_latency";
        }
      }
    }

    if (rawDelay === null && (activeStreamMode === "aac" || activeStreamMode === "mp3")) {
      const prevEst = Number(prev.streamDelaySec);
      rawDelay = prev.clockSource === "stream_est" && prevEst > 0 ? prevEst : ICECAST_DEFAULT_DELAY_SEC;
      clockSource = "stream_est";
    }

    if (rawDelay === null) {
      if (prev.clockSource !== "wall" && Number.isFinite(prev.streamDelaySec)) {
        return {
          streamDelaySec: prev.streamDelaySec,
          clockSource: prev.clockSource
        };
      }
      return { streamDelaySec: 0, clockSource: "wall" };
    }

    const prevDelay = Number(prev.streamDelaySec) || 0;
    const upgradedToPdt = clockSource === "hls_pdt" && prev.clockSource !== "hls_pdt";
    const delta = Math.abs(rawDelay - prevDelay);
    let smoothed = rawDelay;
    if (!upgradedToPdt && prev.clockSource === clockSource && delta < 2.5) {
      smoothed = prevDelay + 0.25 * (rawDelay - prevDelay);
    }

    return {
      streamDelaySec: Math.round(smoothed * 100) / 100,
      clockSource
    };
  }

  // ---- Runtime stateful manager (no classes) ----

  const state = {
    enabled: true,
    onStateChange: null,
    stationOffsets: {},
    streamDelaySec: 0,
    clockSource: "wall",
    stationKey: "",
    streamMode: "",
    trackKey: "",
    trackStartTs: 0,
    learnable: true,
    parsedLines: [],
    lockedByUser: false,
    autoAdjustSec: 0,
    stage: "hls",
    detail: "",
    memoResult: null,
    introResult: null,
    vocalResult: null,
    lastIntroEvalAt: 0,
    lastVocalEvalAt: 0,
    rollingFrames: [],
    audioCtx: null,
    mediaSource: null,
    attachedAudioEl: null,
    midAnalyser: null,
    sideAnalyser: null,
    midFreqBuf: null,
    sideFreqBuf: null,
    sampleTimer: null,
    consecutiveZeroFrames: 0,
    acousticAvailable: false,
    acousticActive: false,
    storageLoaded: false
  };

  function emitStateChange() {
    if (typeof state.onStateChange === "function") {
      try {
        state.onStateChange(getStatusSnapshot());
      } catch (_err) {
        // Ignore listener errors
      }
    }
  }

  function getStationBucketKey(stationKey, streamMode, clockSource) {
    const st = String(stationKey || "fip").trim() || "fip";
    const mode = String(streamMode || "hls").trim() || "hls";
    if (mode === "hls" && clockSource === "wall") {
      return `${st}:hls:wall`;
    }
    return `${st}:${mode}`;
  }

  function recomputeAutoAdjust() {
    if (!state.enabled) {
      state.autoAdjustSec = 0;
      state.stage = "off";
      state.detail = "";
      return;
    }
    if (state.lockedByUser) {
      state.autoAdjustSec = 0;
      state.stage = "manual";
      state.detail = "";
      return;
    }
    if (state.vocalResult && state.vocalResult.matched) {
      state.autoAdjustSec = state.vocalResult.lagSec;
      state.stage = "vocal";
      state.detail = `r=${state.vocalResult.correlation.toFixed(2)}`;
      return;
    }
    if (state.introResult && state.introResult.detected) {
      state.autoAdjustSec = state.introResult.adjustSec;
      state.stage = "intro";
      state.detail = state.introResult.method;
      return;
    }
    if (state.memoResult && state.memoResult.hasBaseline) {
      state.autoAdjustSec = state.memoResult.offsetSec;
      state.stage = "memo";
      state.detail = `n=${state.memoResult.sampleCount}`;
      return;
    }
    state.autoAdjustSec = 0;
    state.stage = state.acousticActive ? "listening" : "hls";
    state.detail = "";
  }

  function loadStationOffsets() {
    if (typeof chrome === "undefined" || !chrome.storage || !chrome.storage.local) {
      state.storageLoaded = true;
      return;
    }
    chrome.storage.local.get({ [STATION_OFFSETS_KEY]: {} }, (res) => {
      if (res && res[STATION_OFFSETS_KEY] && typeof res[STATION_OFFSETS_KEY] === "object") {
        state.stationOffsets = res[STATION_OFFSETS_KEY];
      }
      state.storageLoaded = true;
      if (state.stationKey) {
        applyStationBaselineForCurrent();
        emitStateChange();
      }
    });
  }

  function applyStationBaselineForCurrent() {
    const key = getStationBucketKey(state.stationKey, state.streamMode, state.clockSource);
    const samples = Array.isArray(state.stationOffsets[key]) ? state.stationOffsets[key] : [];
    const baseline = computeStationBaseline(samples);
    state.memoResult = baseline.hasBaseline ? baseline : null;
    recomputeAutoAdjust();
  }

  function saveStationSample(residualSec, meta) {
    if (!state.learnable) return false;
    if (!Number.isFinite(residualSec) || residualSec < MIN_SAMPLE_OFFSET_SEC || residualSec > MAX_SAMPLE_OFFSET_SEC) {
      return false;
    }
    const opts = meta && typeof meta === "object" ? meta : {};
    if (Number.isFinite(opts.speedRate) && Math.abs(opts.speedRate - 1.0) > 0.015) {
      return false;
    }

    const source = SOURCE_RANKS[opts.source] ? opts.source : "manual";
    const rank = SOURCE_RANKS[source];
    const weight = Number.isFinite(opts.weight)
      ? clamp(opts.weight, 0.1, 1.5)
      : (source === "manual" ? 1.0 : 0.6);
    const trackKey = String(opts.trackKey !== undefined ? opts.trackKey : state.trackKey || "").trim();
    const ts = Number.isFinite(opts.nowMs) && opts.nowMs > 0 ? opts.nowMs : Date.now();

    const key = getStationBucketKey(state.stationKey, state.streamMode, state.clockSource);
    const rawPrev = Array.isArray(state.stationOffsets[key]) ? state.stationOffsets[key] : [];
    const list = [];
    for (let i = 0; i < rawPrev.length; i++) {
      const norm = normalizeSampleEntry(rawPrev[i]);
      if (!norm) continue;
      if (trackKey && norm.trackKey === trackKey) {
        if (SOURCE_RANKS[norm.source] > rank) {
          return false;
        }
        continue;
      }
      list.push(norm);
    }

    list.push({
      offsetSec: roundHalf(residualSec),
      source,
      weight,
      trackKey,
      ts
    });
    while (list.length > MAX_STATION_SAMPLES) list.shift();
    state.stationOffsets[key] = list;
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ [STATION_OFFSETS_KEY]: state.stationOffsets });
    }
    const baseline = computeStationBaseline(list, ts);
    state.memoResult = baseline.hasBaseline ? baseline : null;
    recomputeAutoAdjust();
    return true;
  }

  function resetStationBias(stationKey, streamMode) {
    const st = String(stationKey || state.stationKey || "fip").trim() || "fip";
    const mode = String(streamMode || state.streamMode || "hls").trim() || "hls";
    delete state.stationOffsets[`${st}:${mode}`];
    if (mode === "hls") {
      delete state.stationOffsets[`${st}:hls:wall`];
    }
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ [STATION_OFFSETS_KEY]: state.stationOffsets });
    }
    applyStationBaselineForCurrent();
    emitStateChange();
  }

  function init(callbacks) {
    if (callbacks && typeof callbacks.onStateChange === "function") {
      state.onStateChange = callbacks.onStateChange;
    }
    if (!state.storageLoaded) {
      loadStationOffsets();
    }
  }

  function setEnabled(enabled) {
    const next = Boolean(enabled);
    if (state.enabled === next) return;
    state.enabled = next;
    recomputeAutoAdjust();
    emitStateChange();
  }

  function isEnabled() {
    return state.enabled;
  }

  function canUseWebAudio() {
    if (typeof window === "undefined" || !window.location) return false;
    const proto = window.location.protocol;
    if (proto !== "http:" && proto !== "https:") return false;
    return Boolean(window.AudioContext || window.webkitAudioContext);
  }

  function prepareAudioElementForAnalysis(audioEl) {
    if (!audioEl || !canUseWebAudio()) return false;
    try {
      if (!audioEl.crossOrigin) {
        audioEl.crossOrigin = "anonymous";
      }
      return true;
    } catch (_err) {
      return false;
    }
  }

  function stopAcousticSamplingLoop() {
    if (state.sampleTimer) {
      clearInterval(state.sampleTimer);
      state.sampleTimer = null;
    }
    state.acousticActive = false;
  }

  function sampleAcousticFrame() {
    if (!state.acousticAvailable || !state.midAnalyser || !state.sideAnalyser) return;
    const audioEl = state.attachedAudioEl;
    if (!audioEl || audioEl.paused || audioEl.ended || audioEl.muted || audioEl.volume <= 0.001) {
      return;
    }

    state.midAnalyser.getByteFrequencyData(state.midFreqBuf);
    state.sideAnalyser.getByteFrequencyData(state.sideFreqBuf);

    let allZero = true;
    for (let i = 0; i < state.midFreqBuf.length; i++) {
      if (state.midFreqBuf[i] > 0 || state.sideFreqBuf[i] > 0) {
        allZero = false;
        break;
      }
    }
    if (allZero) {
      state.consecutiveZeroFrames += 1;
      if (state.consecutiveZeroFrames > MAX_ZERO_FRAMES_BEFORE_DISABLE) {
        state.acousticAvailable = false;
        stopAcousticSamplingLoop();
        recomputeAutoAdjust();
        emitStateChange();
      }
      return;
    }
    state.consecutiveZeroFrames = 0;

    const sr = state.audioCtx ? state.audioCtx.sampleRate : 44100;
    const features = computeSpectrumFeatures(state.midFreqBuf, state.sideFreqBuf, sr, FFT_SIZE);
    const streamTs = (Date.now() / 1000) - (Number(state.streamDelaySec) || 0);
    state.rollingFrames.push({
      streamTs,
      rmsDb: features.rmsDb,
      vocalScore: features.vocalScore,
      bandVec16: features.bandVec16
    });
    if (state.rollingFrames.length > MAX_ROLLING_FRAMES) {
      state.rollingFrames.shift();
    }
  }

  function startAcousticSamplingLoop() {
    if (state.sampleTimer || !state.acousticAvailable) return;
    state.acousticActive = true;
    state.sampleTimer = setInterval(sampleAcousticFrame, SAMPLE_INTERVAL_MS);
    recomputeAutoAdjust();
    emitStateChange();
  }

  function connectAudioGraph(audioEl) {
    if (!state.audioCtx || state.mediaSource || !audioEl) return;
    if (state.audioCtx.state !== "running") return;
    try {
      const ctx = state.audioCtx;
      const source = ctx.createMediaElementSource(audioEl);
      source.connect(ctx.destination);

      const splitter = ctx.createChannelSplitter(2);
      const midMerger = ctx.createGain();
      const sideMerger = ctx.createGain();
      const leftToMid = ctx.createGain();
      const rightToMid = ctx.createGain();
      const leftToSide = ctx.createGain();
      const rightToSide = ctx.createGain();

      leftToMid.gain.value = 0.5;
      rightToMid.gain.value = 0.5;
      leftToSide.gain.value = 0.5;
      rightToSide.gain.value = -0.5;

      const midAnalyser = ctx.createAnalyser();
      const sideAnalyser = ctx.createAnalyser();
      midAnalyser.fftSize = FFT_SIZE;
      sideAnalyser.fftSize = FFT_SIZE;
      midAnalyser.smoothingTimeConstant = 0.35;
      sideAnalyser.smoothingTimeConstant = 0.35;

      source.connect(splitter);
      splitter.connect(leftToMid, 0);
      splitter.connect(rightToMid, 1);
      leftToMid.connect(midMerger);
      rightToMid.connect(midMerger);
      midMerger.connect(midAnalyser);

      splitter.connect(leftToSide, 0);
      splitter.connect(rightToSide, 1);
      leftToSide.connect(sideMerger);
      rightToSide.connect(sideMerger);
      sideMerger.connect(sideAnalyser);

      state.mediaSource = source;
      state.attachedAudioEl = audioEl;
      state.midAnalyser = midAnalyser;
      state.sideAnalyser = sideAnalyser;
      state.midFreqBuf = new Uint8Array(midAnalyser.frequencyBinCount);
      state.sideFreqBuf = new Uint8Array(sideAnalyser.frequencyBinCount);
      state.consecutiveZeroFrames = 0;
      state.acousticAvailable = true;
      startAcousticSamplingLoop();
    } catch (_err) {
      state.acousticAvailable = false;
      stopAcousticSamplingLoop();
    }
  }

  function attachAudioAnalyser(audioEl) {
    if (!audioEl || !canUseWebAudio()) return false;
    if (state.mediaSource && state.attachedAudioEl === audioEl) {
      if (state.audioCtx && state.audioCtx.state === "suspended") {
        state.audioCtx.resume().then(() => {
          if (state.acousticAvailable) startAcousticSamplingLoop();
        }).catch(() => {});
      } else if (state.acousticAvailable) {
        startAcousticSamplingLoop();
      }
      return state.acousticAvailable;
    }

    try {
      if (!state.audioCtx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        state.audioCtx = new AudioCtx();
      }
      if (state.audioCtx.state === "running") {
        connectAudioGraph(audioEl);
        return state.acousticAvailable;
      }
      state.audioCtx.resume().then(() => {
        if (state.audioCtx && state.audioCtx.state === "running") {
          connectAudioGraph(audioEl);
        }
      }).catch(() => {});
      return false;
    } catch (_err) {
      state.acousticAvailable = false;
      return false;
    }
  }

  function clearAcousticBuffer() {
    state.rollingFrames = [];
    state.consecutiveZeroFrames = 0;
    state.lastIntroEvalAt = 0;
    state.lastVocalEvalAt = 0;
  }

  function updateClock(hlsInstance, audioEl, activeStreamMode) {
    if (activeStreamMode) {
      state.streamMode = activeStreamMode;
    }
    const next = readHlsClock(hlsInstance, audioEl, activeStreamMode || state.streamMode, {
      streamDelaySec: state.streamDelaySec,
      clockSource: state.clockSource
    });
    const prevDelay = state.streamDelaySec;
    const prevSource = state.clockSource;
    state.streamDelaySec = next.streamDelaySec;
    state.clockSource = next.clockSource;
    if (prevSource !== next.clockSource && state.stationKey) {
      applyStationBaselineForCurrent();
    }
    if (prevSource !== next.clockSource || Math.abs(prevDelay - next.streamDelaySec) >= 0.4) {
      emitStateChange();
    }
    return state.streamDelaySec;
  }

  function setTrackContext(ctx) {
    const c = ctx || {};
    state.trackKey = String(c.trackKey || "");
    state.trackStartTs = Number(c.trackStartTs) || 0;
    state.stationKey = String(c.stationKey || state.stationKey || "fip");
    state.streamMode = String(c.streamMode || state.streamMode || "hls");
    state.learnable = !Boolean(c.isOtherArtist);
    state.parsedLines = Array.isArray(c.parsedLines) ? c.parsedLines.slice() : [];
    state.lockedByUser = false;
    state.introResult = null;
    state.vocalResult = null;
    state.lastIntroEvalAt = 0;
    state.lastVocalEvalAt = 0;

    applyStationBaselineForCurrent();
    evaluateAcousticSync(true);
    emitStateChange();
  }

  function evaluateAcousticSync(force) {
    if (!state.enabled || state.lockedByUser) return false;
    if (!state.trackStartTs || !state.parsedLines.length) return false;
    if (state.rollingFrames.length < 25) return false;

    const nowMs = Date.now();
    const tReal = (nowMs / 1000) - (Number(state.streamDelaySec) || 0) - state.trackStartTs;
    const priorBias = (state.memoResult && state.memoResult.hasBaseline) ? state.memoResult.offsetSec : 0;
    const effectiveElapsed = tReal + priorBias;
    let updated = false;

    // Layer 3: Acoustic intro / transition detector (prior-guided)
    if (
      !state.vocalResult &&
      !state.introResult &&
      effectiveElapsed >= 2 &&
      effectiveElapsed <= 25 &&
      (force || nowMs - state.lastIntroEvalAt >= INTRO_EVAL_THROTTLE_MS)
    ) {
      state.lastIntroEvalAt = nowMs;
      const intro = detectTrackTransition(state.rollingFrames, state.trackStartTs, {
        priorAdjustSec: priorBias
      });
      if (intro.detected) {
        state.introResult = intro;
        updated = true;
        if (intro.confidence >= INTRO_LEARN_MIN_CONF) {
          saveStationSample(intro.adjustSec, {
            source: "intro",
            weight: clamp(intro.confidence * 0.65, 0.35, 0.60),
            trackKey: state.trackKey,
            nowMs
          });
        }
      }
    }

    // Layer 4: Vocal envelope vs LRC barcode correlation (prior-guided)
    if (
      effectiveElapsed >= 18 &&
      effectiveElapsed <= 95 &&
      (force || nowMs - state.lastVocalEvalAt >= VOCAL_EVAL_THROTTLE_MS)
    ) {
      state.lastVocalEvalAt = nowMs;
      const priorLag = state.introResult && state.introResult.detected
        ? state.introResult.adjustSec
        : priorBias;
      const minLagSec = clamp(Math.floor(priorLag) - 18, MIN_SAMPLE_OFFSET_SEC, MAX_SAMPLE_OFFSET_SEC);
      const maxLagSec = clamp(Math.ceil(priorLag) + 18, MIN_SAMPLE_OFFSET_SEC, MAX_SAMPLE_OFFSET_SEC);
      const corr = correlateVocalEnvelope(state.rollingFrames, state.trackStartTs, state.parsedLines, {
        priorLagSec: priorLag,
        minLagSec,
        maxLagSec
      });
      if (corr.matched) {
        const prevConf = state.vocalResult ? state.vocalResult.confidence : 0;
        if (!state.vocalResult || corr.confidence >= prevConf) {
          state.vocalResult = corr;
          updated = true;
          const learnableVocal =
            (corr.correlation >= VOCAL_LEARN_MIN_CORR && corr.margin >= VOCAL_LEARN_MIN_MARGIN) ||
            corr.correlation >= VOCAL_LEARN_HIGH_CORR;
          if (learnableVocal) {
            saveStationSample(corr.lagSec, {
              source: "vocal",
              weight: clamp(0.45 + corr.correlation * 0.6, 0.60, 0.90),
              trackKey: state.trackKey,
              nowMs
            });
          }
        }
      }
    }

    if (updated) {
      recomputeAutoAdjust();
      emitStateChange();
    }
    return updated;
  }

  function lockManualOverride(recordSample, residualSec, opts) {
    state.lockedByUser = true;
    state.autoAdjustSec = 0;
    if (recordSample && Number.isFinite(residualSec)) {
      const options = opts && typeof opts === "object" ? opts : {};
      saveStationSample(residualSec, {
        source: "manual",
        weight: 1.0,
        trackKey: state.trackKey,
        speedRate: options.speedRate
      });
    }
    recomputeAutoAdjust();
    emitStateChange();
  }

  function unlockManualOverride() {
    state.lockedByUser = false;
    applyStationBaselineForCurrent();
    evaluateAcousticSync(true);
    emitStateChange();
  }

  function getEffectiveTimes(nowSec, trackStartTs) {
    const startTs = Number(trackStartTs) || 0;
    const now = Number.isFinite(nowSec) ? nowSec : Date.now() / 1000;
    if (!state.enabled) {
      return {
        streamDelaySec: 0,
        autoAdjustSec: 0,
        tReal: startTs > 0 ? now - startTs : 0
      };
    }
    const streamDelaySec = Number(state.streamDelaySec) || 0;
    const autoAdjustSec = state.lockedByUser ? 0 : (Number(state.autoAdjustSec) || 0);
    return {
      streamDelaySec,
      autoAdjustSec,
      tReal: startTs > 0 ? (now - streamDelaySec) - startTs : 0
    };
  }

  function getStatusSnapshot() {
    const key = getStationBucketKey(state.stationKey, state.streamMode, state.clockSource);
    const samples = Array.isArray(state.stationOffsets[key]) ? state.stationOffsets[key] : [];
    const baseline = state.memoResult || computeStationBaseline(samples);
    return {
      enabled: state.enabled,
      streamDelaySec: Number(state.streamDelaySec) || 0,
      autoAdjustSec: state.lockedByUser ? 0 : (Number(state.autoAdjustSec) || 0),
      clockSource: state.clockSource,
      stage: state.stage,
      detail: state.detail,
      lockedByUser: state.lockedByUser,
      acousticActive: state.acousticActive,
      introConfidence: state.introResult ? state.introResult.confidence : 0,
      vocalCorrelation: state.vocalResult ? state.vocalResult.correlation : 0,
      stationKey: state.stationKey,
      streamMode: state.streamMode,
      stationBiasSec: baseline && baseline.hasBaseline ? baseline.offsetSec : null,
      stationSampleCount: baseline ? baseline.sampleCount : 0,
      stationManualCount: baseline ? baseline.manualCount : 0,
      stationAutoCount: baseline ? baseline.autoCount : 0,
      stationSpreadSec: baseline ? baseline.spreadSec : 0,
      outputSampleRate: state.audioCtx && Number.isFinite(state.audioCtx.sampleRate) ? state.audioCtx.sampleRate : 0
    };
  }

  window.SuperFipSyncEngine = {
    STATION_OFFSETS_KEY,
    MAX_STATION_SAMPLES,
    MIN_SAMPLE_OFFSET_SEC,
    MAX_SAMPLE_OFFSET_SEC,
    SAMPLE_INTERVAL_MS,
    MAX_ROLLING_FRAMES,
    BIN_SEC,
    ICECAST_DEFAULT_DELAY_SEC,
    isInstrumentalLyricText,
    buildLrcVocalBarcode,
    computeSpectrumFeatures,
    detectTrackTransition,
    correlateVocalEnvelope,
    normalizeSampleEntry,
    computeWeightedMedian,
    computeStationBaseline,
    readHlsClock,
    init,
    setEnabled,
    isEnabled,
    canUseWebAudio,
    prepareAudioElementForAnalysis,
    attachAudioAnalyser,
    clearAcousticBuffer,
    updateClock,
    setTrackContext,
    evaluateAcousticSync,
    lockManualOverride,
    unlockManualOverride,
    resetStationBias,
    getEffectiveTimes,
    getStatusSnapshot
  };
})();
