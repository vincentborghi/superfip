const FIP_STATIONS = {
  fip: {
    id: 'fip',
    name: 'FIP Direct',
    stationId: 7,
    hlsUrl: 'https://stream.radiofrance.fr/fip/fip_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fip-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fip-midfi.mp3',
    pullId: 7,
    tag: 'fip',
    webUrl: 'https://www.radiofrance.fr/fip'
  },
  fip_nouveautes: {
    id: 'fip_nouveautes',
    name: 'FIP Nouveautes',
    stationId: 70,
    hlsUrl: 'https://stream.radiofrance.fr/fipnouveautes/fipnouveautes_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fipnouveautes-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fipnouveautes-midfi.mp3',
    pullId: 70,
    tag: 'fip-nouveautes',
    webUrl: 'https://www.radiofrance.fr/fip/radio-nouveautes'
  },
  fip_cultes: {
    id: 'fip_cultes',
    name: 'FIP Cultes',
    stationId: 709,
    hlsUrl: 'https://stream.radiofrance.fr/fipcultes/fipcultes_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fipcultes-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fipculte-midfi.mp3',
    pullId: null,
    tag: 'fip-culte',
    webUrl: 'https://www.radiofrance.fr/fip/radio-cultes'
  },
  fip_sacre_francais: {
    id: 'fip_sacre_francais',
    name: 'FIP Sacre Francais',
    stationId: 96,
    hlsUrl: 'https://stream.radiofrance.fr/fipsacrefrancais/fipsacrefrancais_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fipsacrefrancais-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fipsacrefrancais-midfi.mp3',
    pullId: null,
    tag: 'fip-sacre-francais',
    webUrl: 'https://www.radiofrance.fr/fip/radio-sacre-francais'
  },
  fip_monde: {
    id: 'fip_monde',
    name: 'FIP Monde',
    stationId: 69,
    hlsUrl: 'https://stream.radiofrance.fr/fipworld/fipworld_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fipworld-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fipworld-midfi.mp3',
    pullId: 69,
    tag: 'fip-monde',
    webUrl: 'https://www.radiofrance.fr/fip/radio-monde'
  },
  fip_jazz: {
    id: 'fip_jazz',
    name: 'FIP Jazz',
    stationId: 65,
    hlsUrl: 'https://stream.radiofrance.fr/fipjazz/fipjazz_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fipjazz-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fipjazz-midfi.mp3',
    pullId: 65,
    tag: 'fip-jazz',
    webUrl: 'https://www.radiofrance.fr/fip/radio-jazz'
  },
  fip_latines: {
    id: 'fip_latines',
    name: 'FIP Latines',
    stationId: 712,
    hlsUrl: 'https://stream.radiofrance.fr/fiplatines/fiplatines_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fiplatines-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fiplatines-midfi.mp3',
    pullId: null,
    tag: 'fip-latines',
    webUrl: 'https://www.radiofrance.fr/fip/radio-latines'
  },
  fip_rock: {
    id: 'fip_rock',
    name: 'FIP Rock',
    stationId: 64,
    hlsUrl: 'https://stream.radiofrance.fr/fiprock/fiprock_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fiprock-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fiprock-midfi.mp3',
    pullId: 64,
    tag: 'fip-rock',
    webUrl: 'https://www.radiofrance.fr/fip/radio-rock'
  },
  fip_reggae: {
    id: 'fip_reggae',
    name: 'FIP Reggae',
    stationId: 71,
    hlsUrl: 'https://stream.radiofrance.fr/fipreggae/fipreggae_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fipreggae-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fipreggae-midfi.mp3',
    pullId: 71,
    tag: 'fip-reggae',
    webUrl: 'https://www.radiofrance.fr/fip/radio-reggae'
  },
  fip_groove: {
    id: 'fip_groove',
    name: 'FIP Groove',
    stationId: 66,
    hlsUrl: 'https://stream.radiofrance.fr/fipgroove/fipgroove_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fipgroove-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fipgroove-midfi.mp3',
    pullId: 66,
    tag: 'fip-groove',
    webUrl: 'https://www.radiofrance.fr/fip/radio-groove'
  },
  fip_pop: {
    id: 'fip_pop',
    name: 'FIP Pop',
    stationId: 78,
    hlsUrl: 'https://stream.radiofrance.fr/fippop/fippop_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fippop-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fippop-midfi.mp3',
    pullId: null,
    tag: 'fip-pop',
    webUrl: 'https://www.radiofrance.fr/fip/radio-pop'
  },
  fip_metal: {
    id: 'fip_metal',
    name: 'FIP Metal',
    stationId: 77,
    hlsUrl: 'https://stream.radiofrance.fr/fipmetal/fipmetal_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fipmetal-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fipmetal-midfi.mp3',
    pullId: 77,
    tag: 'fip-metal',
    webUrl: 'https://www.radiofrance.fr/fip/radio-metal'
  },
  fip_hip_hop: {
    id: 'fip_hip_hop',
    name: 'FIP Hip-Hop',
    stationId: 95,
    hlsUrl: 'https://stream.radiofrance.fr/fiphiphop/fiphiphop_hifi.m3u8',
    streamUrl: 'https://icecast.radiofrance.fr/fiphiphop-hifi.aac',
    fallbackStreamUrl: 'https://icecast.radiofrance.fr/fiphiphop-midfi.mp3',
    pullId: null,
    tag: 'fip-hip-hop',
    webUrl: 'https://www.radiofrance.fr/fip/radio-hip-hop'
  }
};

// The one station where rap is expected: selecting it triggers the Danger Zone prompt
const FIP_DANGER_STATION_KEY = 'fip_hip_hop';

// Centralized HLS + Icecast fallback audio state (procedural helpers)
let fipHlsInstance = null;
let fipAudioIsPlaying = false; // user intent: a stream is supposed to be playing
let fipAudioStarting = false; // true from start request until the audio element fires "playing"
let fipPlaybackSessionId = 0;
let fipActiveStreamMode = "";

function isFipAudioPlaying(audioEl) {
  if (fipAudioStarting) return true;
  if (audioEl) return Boolean(fipAudioIsPlaying && !audioEl.paused);
  return fipAudioIsPlaying;
}

// Called when playback stopped without the user pressing Stop (Bluetooth loss, OS audio focus, headset key...)
function handleExternalFipAudioStop(audioEl) {
  if (!audioEl) return;
  stopFipPreview(false);
  stopFipAudioStream(audioEl);
  clearFipAutoCheckTimer();
  setFipPlayButtonState(false);
  setFipStoppedState(true);
  updateFipStationButtonsUI();
}

function setupFipAudioLifecycleListeners(audioEl) {
  if (!audioEl) return;
  audioEl.addEventListener("playing", () => {
    fipAudioStarting = false;
    fipAudioIsPlaying = true;
    if (window.SuperFipSyncEngine) {
      window.SuperFipSyncEngine.attachAudioAnalyser(audioEl);
    }
  });
  const onExternalPause = () => {
    if (!fipAudioIsPlaying || fipAudioStarting || fipIsSwitching) return;
    console.warn("FIP audio stopped externally (pause/ended), syncing UI to Stopped");
    handleExternalFipAudioStop(audioEl);
  };
  audioEl.addEventListener("pause", onExternalPause);
  audioEl.addEventListener("ended", onExternalPause);
  try {
    if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) {
      navigator.mediaDevices.addEventListener("devicechange", () => {
        setTimeout(() => {
          if (fipAudioIsPlaying && !fipAudioStarting && !fipIsSwitching && audioEl.paused) {
            handleExternalFipAudioStop(audioEl);
          }
        }, 400);
      });
    }
  } catch (err) {
    console.warn("devicechange listener unavailable:", err);
  }
  try {
    if ("mediaSession" in navigator) {
      navigator.mediaSession.setActionHandler("pause", () => handleExternalFipAudioStop(audioEl));
      navigator.mediaSession.setActionHandler("stop", () => handleExternalFipAudioStop(audioEl));
      navigator.mediaSession.setActionHandler("play", () => {
        const btn = document.getElementById("fip-play-btn");
        if (btn && !isFipAudioPlaying(audioEl)) btn.click();
      });
    }
  } catch (err) {
    console.warn("mediaSession handlers unavailable:", err);
  }
}

function destroyFipHlsInstance() {
  if (fipHlsInstance) {
    try {
      fipHlsInstance.destroy();
    } catch (err) {
      console.warn("HLS destroy error:", err);
    }
    fipHlsInstance = null;
  }
}

const ADTS_SAMPLE_RATES = [96000, 88200, 64000, 48000, 44100, 32000, 24000, 22050, 16000, 12000, 11025, 8000, 7350];

let fipStreamAudioInfo = {
  mode: "",
  codec: "",
  sampleRateHz: 0,
  outputSampleRateHz: 0,
  channels: 0,
  bitrateKbps: 0,
  degraded: false
};

function toUint8View(bufferLike) {
  if (!bufferLike) return null;
  if (bufferLike instanceof Uint8Array) return bufferLike;
  if (bufferLike instanceof ArrayBuffer) return new Uint8Array(bufferLike);
  if (ArrayBuffer.isView(bufferLike)) {
    return new Uint8Array(bufferLike.buffer, bufferLike.byteOffset, bufferLike.byteLength);
  }
  return null;
}

function parseAdtsAudioInfo(bufferLike) {
  const buf = toUint8View(bufferLike);
  if (!buf || buf.length < 7) return null;
  for (let i = 0; i <= buf.length - 7; i++) {
    if (buf[i] === 0xff && (buf[i + 1] & 0xf6) === 0xf0) {
      const profile = ((buf[i + 2] >> 6) & 3) + 1;
      const srIdx = (buf[i + 2] >> 2) & 15;
      const channels = ((buf[i + 2] & 1) << 2) | ((buf[i + 3] >> 6) & 3);
      const frameLen = ((buf[i + 3] & 3) << 11) | (buf[i + 4] << 3) | ((buf[i + 5] >> 5) & 7);
      if (srIdx <= 12 && channels >= 1 && channels <= 6 && frameLen >= 7 && frameLen <= 8192) {
        return {
          sampleRate: ADTS_SAMPLE_RATES[srIdx],
          channels,
          codecLabel: profile === 5 ? "HE-AAC" : "AAC-LC"
        };
      }
    }
  }
  return null;
}

function parseMp4InitAudioInfo(initSegment) {
  const buf = toUint8View(initSegment);
  if (!buf || buf.length < 34) return null;
  for (let i = 0; i <= buf.length - 34; i++) {
    const isMp4a = buf[i] === 0x6d && buf[i + 1] === 0x70 && buf[i + 2] === 0x34 && buf[i + 3] === 0x61;
    const isMp3 = buf[i] === 0x2e && buf[i + 1] === 0x6d && buf[i + 2] === 0x70 && buf[i + 3] === 0x33;
    if (isMp4a || isMp3) {
      // hls.js audioStsd places channelCount at +17 and 16-bit samplerate at +24 after box payload start (4CC + 4 bytes)
      const channels = buf[i + 21];
      const sampleRate = (buf[i + 28] << 8) | buf[i + 29];
      if (sampleRate >= 7350 && sampleRate <= 65535) {
        return {
          sampleRate,
          channels: channels >= 1 && channels <= 6 ? channels : 2,
          codecLabel: isMp3 ? "MP3" : "AAC"
        };
      }
    }
  }
  return null;
}

function formatSampleRateKhz(hz) {
  const num = Number(hz);
  if (!Number.isFinite(num) || num <= 0) return "";
  const khz = num / 1000;
  return Number.isInteger(khz) ? `${khz} kHz` : `${khz.toFixed(1)} kHz`;
}

function resetFipStreamAudioInfo() {
  fipStreamAudioInfo = {
    mode: "",
    codec: "",
    sampleRateHz: 0,
    outputSampleRateHz: 0,
    channels: 0,
    bitrateKbps: 0,
    degraded: false
  };
  updateFipStreamQualityUI();
}

function updateFipStreamQualityUI() {
  const badgeEl = document.getElementById("fip-stream-quality-badge");
  if (!badgeEl) return;
  if (!fipAudioIsPlaying || !fipActiveStreamMode) {
    badgeEl.classList.add("d-none");
    badgeEl.classList.remove("is-fallback", "is-degraded");
    badgeEl.textContent = "";
    badgeEl.title = "";
    return;
  }

  if (window.SuperFipSyncEngine) {
    const snap = window.SuperFipSyncEngine.getStatusSnapshot();
    const outSr = Number(snap && snap.outputSampleRate) || 0;
    if (outSr > 0) {
      fipStreamAudioInfo.outputSampleRateHz = outSr;
    }
  }

  const mode = fipStreamAudioInfo.mode || fipActiveStreamMode;
  let modeLabel = "HLS AAC";
  let isFallback = false;
  let isDegraded = Boolean(fipStreamAudioInfo.degraded);
  let bitrateStr = "";

  if (mode === "hls") {
    modeLabel = `HLS ${fipStreamAudioInfo.codec || "AAC"}`;
    bitrateStr = fipStreamAudioInfo.bitrateKbps > 0 ? `${fipStreamAudioInfo.bitrateKbps} kbps` : "";
  } else if (mode === "aac") {
    modeLabel = "Icecast AAC";
    isFallback = true;
    bitrateStr = "192 kbps";
  } else if (mode === "mp3") {
    modeLabel = "MP3 Mid-Fi";
    isDegraded = true;
    bitrateStr = "128 kbps";
  }

  const streamSr = Number(fipStreamAudioInfo.sampleRateHz) || 0;
  const outSr = Number(fipStreamAudioInfo.outputSampleRateHz) || 0;
  if ((streamSr > 0 && streamSr < 44100) || (outSr > 0 && outSr < 44100)) {
    isDegraded = true;
  }

  const displaySrHz = streamSr > 0 ? streamSr : outSr;
  const srStr = formatSampleRateKhz(displaySrHz);
  const parts = [modeLabel, srStr, bitrateStr].filter(Boolean);
  const prefix = isDegraded ? "\u26a0 " : "";

  badgeEl.classList.remove("d-none", "is-fallback", "is-degraded");
  if (isDegraded) badgeEl.classList.add("is-degraded");
  else if (isFallback) badgeEl.classList.add("is-fallback");
  badgeEl.textContent = prefix + parts.join(" \u00b7 ");

  const chanLabel = fipStreamAudioInfo.channels === 1
    ? i18nT("deck.streamChannelsMono")
    : i18nT("deck.streamChannelsStereo");
  const tipSr = displaySrHz > 0 ? `${displaySrHz} Hz (${srStr})` : i18nT("deck.streamQualitySrUnknown");
  let tip = i18nT("deck.streamQualityTip", {
    mode: modeLabel,
    sr: tipSr,
    channels: chanLabel,
    bitrate: bitrateStr || "?"
  });
  if (outSr > 0 && streamSr > 0 && outSr !== streamSr) {
    tip += `\n${i18nT("deck.streamQualityOutputDiff", { outSr: `${outSr} Hz (${formatSampleRateKhz(outSr)})` })}`;
  }
  badgeEl.title = tip;
}

function stopFipAudioStream(audioEl) {
  fipPlaybackSessionId += 1;
  fipAudioIsPlaying = false;
  fipAudioStarting = false;
  fipActiveStreamMode = "";
  resetFipStreamAudioInfo();
  clearPendingFipTrack();
  destroyFipHlsInstance();
  if (window.SuperFipSyncEngine) {
    window.SuperFipSyncEngine.clearAcousticBuffer();
  }
  if (!audioEl) return;
  audioEl.onerror = null;
  audioEl.pause();
  audioEl.removeAttribute("src");
  audioEl.load();
}

function playDirectFipStream(audioEl, url, fallbackUrl, sessionId, modeLabel) {
  if (!audioEl || !url || sessionId !== fipPlaybackSessionId) return;
  destroyFipHlsInstance();
  fipActiveStreamMode = modeLabel || "aac";
  fipStreamAudioInfo = {
    mode: fipActiveStreamMode,
    codec: fipActiveStreamMode === "mp3" ? "MP3" : "AAC",
    sampleRateHz: 0,
    outputSampleRateHz: fipStreamAudioInfo.outputSampleRateHz || 0,
    channels: 2,
    bitrateKbps: fipActiveStreamMode === "mp3" ? 128 : 192,
    degraded: fipActiveStreamMode === "mp3"
  };
  updateFipStreamQualityUI();

  audioEl.onerror = () => {
    if (sessionId !== fipPlaybackSessionId) return;
    if (fallbackUrl && fallbackUrl !== url) {
      console.warn(`FIP ${fipActiveStreamMode} stream failed, falling back to mp3:`, fallbackUrl);
      playDirectFipStream(audioEl, fallbackUrl, "", sessionId, "mp3");
    } else {
      console.warn(`FIP ${fipActiveStreamMode} stream failed with no fallback:`, url);
      handleExternalFipAudioStop(audioEl);
    }
  };

  audioEl.src = url;
  if (window.SuperFipSyncEngine) {
    window.SuperFipSyncEngine.prepareAudioElementForAnalysis(audioEl);
    window.SuperFipSyncEngine.clearAcousticBuffer();
  }
  applyFipMuteToAudio(audioEl);
  const playPromise = audioEl.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch((err) => {
      if (err && err.name === "AbortError") return;
      console.warn(`Audio ${fipActiveStreamMode} play error:`, err);
      if (sessionId === fipPlaybackSessionId) handleExternalFipAudioStop(audioEl);
    });
  }
}

let fipIsMuted = false;

function syncFipMuteUI() {
  const muteBtn = document.getElementById("fip-mute-btn");
  const muteIcon = document.getElementById("fip-mute-icon");
  const muteLabel = document.getElementById("fip-mute-label");
  const banner = document.getElementById("fip-muted-banner");
  const deckCard = document.querySelector("#tab-fip .fip-deck-card");

  if (muteBtn) {
    muteBtn.classList.toggle("is-muted", fipIsMuted);
    muteBtn.setAttribute("aria-pressed", fipIsMuted ? "true" : "false");
    muteBtn.setAttribute("aria-label", i18nT(fipIsMuted ? "deck.unmute" : "deck.mute"));
    muteBtn.title = i18nT(fipIsMuted ? "deck.unmuteTitle" : "deck.muteTitle");
  }
  if (muteIcon) {
    muteIcon.textContent = fipIsMuted ? "\ud83d\udd07" : "\ud83d\udd0a";
  }
  if (muteLabel) {
    muteLabel.textContent = i18nT(fipIsMuted ? "deck.unmute" : "deck.mute");
  }
  if (banner) {
    banner.classList.toggle("d-none", !fipIsMuted);
  }
  if (deckCard) {
    deckCard.classList.toggle("is-muted", fipIsMuted);
  }
}

function applyFipMuteToAudio(audioEl) {
  if (!audioEl) return;
  audioEl.muted = fipIsMuted;
  audioEl.volume = fipIsMuted ? 0 : 1;
}

function setFipMuted(muted) {
  fipIsMuted = Boolean(muted);
  const audioEl = document.getElementById("fip-audio-element");
  applyFipMuteToAudio(audioEl);
  syncFipMuteUI();
}

function startFipAudioStream(audioEl, station) {
  if (!audioEl || !station) return;
  applyFipMuteToAudio(audioEl);
  const sessionId = ++fipPlaybackSessionId;
  fipAudioIsPlaying = true;
  fipAudioStarting = true;
  destroyFipHlsInstance();
  if (window.SuperFipSyncEngine) {
    window.SuperFipSyncEngine.prepareAudioElementForAnalysis(audioEl);
    window.SuperFipSyncEngine.clearAcousticBuffer();
  }
  audioEl.onerror = null;

  if (station.hlsUrl && typeof window.Hls === "function" && window.Hls.isSupported()) {
    fipActiveStreamMode = "hls";
    fipStreamAudioInfo = {
      mode: "hls",
      codec: "AAC",
      sampleRateHz: 0,
      outputSampleRateHz: fipStreamAudioInfo.outputSampleRateHz || 0,
      channels: 0,
      bitrateKbps: 0,
      degraded: false
    };
    updateFipStreamQualityUI();
    const hls = new window.Hls({
      enableWorker: false,
      lowLatencyMode: false,
      liveSyncDurationCount: 2,
      liveMaxLatencyDurationCount: 5,
      maxBufferLength: 16,
      maxMaxBufferLength: 30,
      backBufferLength: 10,
      manifestLoadingTimeOut: 8000,
      fragLoadingTimeOut: 10000
    });
    fipHlsInstance = hls;

    let retriedNetwork = false;
    let retriedMedia = false;
    let didInitialLiveSeek = false;

    hls.on(window.Hls.Events.MANIFEST_PARSED, () => {
      if (sessionId !== fipPlaybackSessionId || fipHlsInstance !== hls) return;
      applyFipMuteToAudio(audioEl);
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch((err) => {
          if (err && err.name === "AbortError") return;
          console.warn("Audio HLS play error:", err);
          if (sessionId === fipPlaybackSessionId) handleExternalFipAudioStop(audioEl);
        });
      }
    });

    hls.on(window.Hls.Events.FRAG_LOADED, (_event, data) => {
      if (sessionId !== fipPlaybackSessionId || fipHlsInstance !== hls) return;
      let changed = false;
      if (data && data.payload) {
        const adts = parseAdtsAudioInfo(data.payload);
        if (adts) {
          if (adts.sampleRate !== fipStreamAudioInfo.sampleRateHz || adts.channels !== fipStreamAudioInfo.channels || adts.codecLabel !== fipStreamAudioInfo.codec) {
            fipStreamAudioInfo.sampleRateHz = adts.sampleRate;
            fipStreamAudioInfo.channels = adts.channels;
            fipStreamAudioInfo.codec = adts.codecLabel;
            changed = true;
          }
        }
        const bytes = Number(data.payload.byteLength) || 0;
        const dur = Number(data.frag && data.frag.duration) || 0;
        if (dur >= 1 && dur <= 15 && bytes > 1000) {
          const rawKbps = (bytes * 8 * 0.94) / (dur * 1000);
          const prev = Number(fipStreamAudioInfo.bitrateKbps) || 0;
          const nextKbps = prev > 0 ? Math.round(prev * 0.7 + rawKbps * 0.3) : Math.round(rawKbps);
          if (Math.abs(nextKbps - prev) >= 1) {
            fipStreamAudioInfo.bitrateKbps = nextKbps;
            changed = true;
          }
        }
      }
      if (changed) {
        updateFipStreamQualityUI();
      }
    });

    hls.on(window.Hls.Events.FRAG_PARSING_INIT_SEGMENT, (_event, data) => {
      if (sessionId !== fipPlaybackSessionId || fipHlsInstance !== hls) return;
      if (!fipStreamAudioInfo.sampleRateHz && data && data.tracks && data.tracks.audio && data.tracks.audio.initSegment) {
        const info = parseMp4InitAudioInfo(data.tracks.audio.initSegment);
        if (info) {
          fipStreamAudioInfo.sampleRateHz = info.sampleRate;
          fipStreamAudioInfo.channels = info.channels;
          fipStreamAudioInfo.codec = info.codecLabel;
          updateFipStreamQualityUI();
        }
      }
    });

    // Override #EXT-X-START:TIME-OFFSET=0 so playback joins near the live edge
    hls.on(window.Hls.Events.FRAG_BUFFERED, () => {
      if (didInitialLiveSeek || sessionId !== fipPlaybackSessionId || fipHlsInstance !== hls) return;
      if (
        Number.isFinite(hls.liveSyncPosition) &&
        hls.liveSyncPosition > 0 &&
        audioEl.currentTime < hls.liveSyncPosition - 6
      ) {
        didInitialLiveSeek = true;
        audioEl.currentTime = hls.liveSyncPosition;
      }
    });

    hls.on(window.Hls.Events.ERROR, (_event, data) => {
      if (!data || !data.fatal) return;
      if (sessionId !== fipPlaybackSessionId || fipHlsInstance !== hls) return;

      if (data.type === window.Hls.ErrorTypes.NETWORK_ERROR && !retriedNetwork) {
        retriedNetwork = true;
        console.warn("FIP HLS network error, retrying once:", data.details || "");
        hls.startLoad();
        return;
      }
      if (data.type === window.Hls.ErrorTypes.MEDIA_ERROR && !retriedMedia) {
        retriedMedia = true;
        console.warn("FIP HLS media error, recovering once:", data.details || "");
        hls.recoverMediaError();
        return;
      }

      console.warn("FIP HLS fatal error, falling back to Icecast AAC:", data.type, data.details || "");
      playDirectFipStream(audioEl, station.streamUrl, station.fallbackStreamUrl, sessionId, "aac");
    });

    hls.loadSource(station.hlsUrl);
    hls.attachMedia(audioEl);
    return;
  }

  if (station.hlsUrl && audioEl.canPlayType && audioEl.canPlayType("application/vnd.apple.mpegurl")) {
    playDirectFipStream(audioEl, station.hlsUrl, station.streamUrl, sessionId, "hls");
    return;
  }

  playDirectFipStream(audioEl, station.streamUrl, station.fallbackStreamUrl, sessionId, "aac");
}

window.addEventListener("pagehide", () => {
  destroyFipHlsInstance();
  if (typeof hideFipStationPeek === "function") {
    hideFipStationPeek(true);
  }
});

let currentStationKey = 'fip';

function getActiveStation() {
  return FIP_STATIONS[currentStationKey] || FIP_STATIONS.fip;
}

let currentFipTrack = null;
let fipAntiRapEnabled = true;
let fipDangerZoneDisarmed = false;
let fipAutoCheckTimer = null;
let fipIsSwitching = false;
let fipLastSkippedTrack = null;
let fipLastSkippedFromStation = null;
let fipCheckSequence = 0;
let fipPreviewInterval = null;
let fipPreviewStationKey = null;
let fipPreviewRemainingSec = 0;
let fipPreviewWasPlaying = false;
let fipLyricsSyncInterval = null;
let fipLyricsParsedLines = [];
let fipLyricsTrackStartTs = 0;
let fipLyricsOffsetSec = 0;
let fipLyricsSpeedRate = 1.0;
let fipLyricsAutoSyncEnabled = true;
let fipLastPublishedClockJson = "";
let fipManualOffsetSaveTimer = null;
let fipLyricsTapMode = true;
let fipLyricsTapPoints = [];
let fipLyricsCurrentCandidates = [];
let fipLyricsSelectedCandidateId = "";
let fipLyricsAutoScroll = true;
let fipLyricsSearchMode = "chanson";
let fipLyricsTranslateEnToFr = false;
let fipLyricsTranslateFrToEn = false;
let fipLyricsTranslateOther = false;
let fipLyricsOtherTargetLang = "fr";

function normalizeFipOtherTargetLang(lang) {
  return lang === "en" ? "en" : "fr";
}
let fipLyricsDockMode = "inline";
let fipLyricsEffectiveDocked = false;
let fipLyricsSidebarWidth = 400;
const FIP_LYRICS_SIDEBAR_DEFAULT_WIDTH = 400;
const FIP_LYRICS_SIDEBAR_MIN_WIDTH = 240;
const FIP_LYRICS_SIDEBAR_MAX_WIDTH = 1500;
const FIP_MAIN_PANEL_MIN_WIDTH = 320;
const FIP_SPLITTER_WIDTH = 14;
const FIP_LYRICS_SIDEBAR_BREAKPOINT = 600;

function isFipLyricsEffectivelyDocked(mode = fipLyricsDockMode) {
  return mode !== "inline" && window.innerWidth >= FIP_LYRICS_SIDEBAR_BREAKPOINT;
}
let fipLastLyricsRenderData = null;
let fipLyricsActiveIndex = -1;
const FIP_TRANS_CACHE_LIMIT = 100;
const FIP_PLAY_HISTORY_LIMIT = 50;
const FIP_LYRICS_CACHE_LIMIT = 50;
let fipPlayHistory = [];
let fipLyricsCache = {};
let fipHistoryFilterText = "";
let fipHistoryLyricsOnly = false;
const FIP_STRIKE_STATIONS = [
  "fip",
  "fip_nouveautes",
  "fip_cultes",
  "fip_sacre_francais",
  "fip_monde"
];
const FIP_STRIKE_HISTORY_LIMIT = 50;
const FIP_RAP_REJECTIONS_LIMIT = 500;
let fipRapRejections = [];
let fipRapDetailsExpanded = true;
let fipRapShowUnblocked = true;
let fipStrikeHistory = [];
let strikeHelpModalInstance = null;
let strikeHistoryModalInstance = null;
let fipStartupMode = "preview_all";
let previewAllModalInstance = null;
let startupModalInstance = null;
let previewAllAbortController = null;
let previewAllFetchSeq = 0;
let startupPreviewAbortController = null;
let fipLyricsCurrentTrackKey = "";
let fipLyricsLoadingTrackKey = "";
let fipLyricsRequestSeq = 0;
const FIP_PREVIEW_SECONDS = 10;
const FIP_RAP_CACHE_LIMIT = 500;
let currentLibrary = [];
let trackModalInstance = null;
let parametersModalInstance = null;


function getEffectiveAiProxyUrl(savedOverride) {
  const override = String(savedOverride || "").trim();
  const globalCfg = (window.SUPERFIP_CONFIG && window.SUPERFIP_CONFIG.aiProxyUrl)
    ? String(window.SUPERFIP_CONFIG.aiProxyUrl).trim()
    : "";
  const chosen = override || globalCfg;
  return chosen ? chosen.replace(/\/+$/, "") : "";
}

async function callAiProxyClassify(proxyUrl, track, timeoutMs = 10000) {
  if (!proxyUrl || !track) return { error: "no_proxy" };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const startTime = performance.now();
  try {
    const resp = await fetch(proxyUrl + "/api/classify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        artist: track.artist || "",
        title: track.title || "",
        album: track.album || "",
        year: track.year || ""
      })
    });
    const elapsedMs = Math.round(performance.now() - startTime);
    if (resp.status === 429) {
      return { error: "rate_limited" };
    }
    if (!resp.ok) {
      console.warn("[SuperFIP Proxy] Classify HTTP " + resp.status);
      return { error: "api_error" };
    }
    const data = await resp.json();
    if (typeof data.isRap !== "boolean") {
      return { error: "parse_error" };
    }
    return {
      isRap: Boolean(data.isRap),
      isChanson: Boolean(data.isChanson),
      genre: (data.genre || (data.isRap ? "Rap/Hip-Hop" : "Non-rap")).toString().slice(0, 40),
      elapsedMs,
      model: data.model || "proxy",
      proxyCached: Boolean(data.cached)
    };
  } catch (err) {
    console.warn("[SuperFIP Proxy] Classify failed:", err && err.name === "AbortError" ? "timeout" : err);
    return { error: "api_error" };
  } finally {
    clearTimeout(timer);
  }
}

async function callAiProxyTranslate(proxyUrl, lineTexts, targetLang, timeoutMs = 22000) {
  if (!proxyUrl || !Array.isArray(lineTexts) || lineTexts.length === 0) return [];
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(proxyUrl + "/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        lines: lineTexts,
        targetLang: targetLang === "en" ? "en" : "fr"
      })
    });
    if (!resp.ok) {
      console.warn("[SuperFIP Proxy] Translate HTTP " + resp.status);
      return [];
    }
    const data = await resp.json();
    if (Array.isArray(data.translations) && data.translations.length === lineTexts.length) {
      return data.translations;
    }
    return [];
  } catch (err) {
    console.warn("[SuperFIP Proxy] Translate failed:", err && err.name === "AbortError" ? "timeout" : err);
    return [];
  } finally {
    clearTimeout(timer);
  }
}

function i18nT(key, vars) {
  return window.SuperFipI18n ? window.SuperFipI18n.t(key, vars) : key;
}

let refreshGuiTunerI18n = null;
let refreshSettingsI18n = null;
let fipLastGenreArgs = null;

function refreshDynamicI18nUI() {
  const audioEl = document.getElementById("fip-audio-element");
  setFipPlayButtonState(isFipAudioPlaying(audioEl));
  syncFipMuteUI();

  if (!currentFipTrack) {
    const titleEl = document.getElementById("fip-title");
    const artistEl = document.getElementById("fip-artist");
    if (titleEl) titleEl.textContent = i18nT("deck.stopped");
    if (artistEl) artistEl.textContent = i18nT("deck.pressPlayToListen");
  }

  updateFipLyricsSidebarTrackMeta(currentFipTrack);
  updateFipLyricsSpeedLabel();
  syncFipLyricsPlacementUI();
  syncFipLibraryPopoutUI();
  updateFipPreviewButtonsUI();
  updateFipStationButtonsUI();
  updateFipStreamQualityUI();
  updateFipStrikeHistoryBadge();

  if (fipLastGenreArgs) {
    setFipGenreBadge(
      fipLastGenreArgs.text,
      fipLastGenreArgs.extraClass,
      fipLastGenreArgs.tooltip,
      fipLastGenreArgs.phase
    );
  }

  const strikeHistEl = document.getElementById("strikeHistoryModal");
  if (strikeHistEl && strikeHistEl.classList.contains("show")) {
    renderFipStrikeHistoryModal();
  }

  renderFipPlayHistoryList();
  populateTagFilter();
  filterAndRenderLibrary();

  if (typeof refreshGuiTunerI18n === "function") refreshGuiTunerI18n();
  if (typeof refreshSettingsI18n === "function") refreshSettingsI18n();
  if (typeof updateFipLyricsAutoSyncUI === "function") updateFipLyricsAutoSyncUI();
}

function setupLanguageToggle() {
  const frBtn = document.getElementById("btn-lang-fr");
  const enBtn = document.getElementById("btn-lang-en");
  if (frBtn) {
    frBtn.addEventListener("click", () => {
      if (window.SuperFipI18n) window.SuperFipI18n.setLang("fr", true);
    });
  }
  if (enBtn) {
    enBtn.addEventListener("click", () => {
      if (window.SuperFipI18n) window.SuperFipI18n.setLang("en", true);
    });
  }
  if (window.SuperFipI18n) {
    window.SuperFipI18n.onLangChange(() => refreshDynamicI18nUI());
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  if (window.SuperFipI18n) {
    await window.SuperFipI18n.loadLang();
    window.SuperFipI18n.subscribeLangChanges();
  }
  const initialThemeCfg = window.GuiThemeEngine
    ? await window.GuiThemeEngine.loadGuiThemeConfig()
    : null;
  setupNavigation();
  setupStarRatingListeners();
  await setupFipModule();
  setupLibraryModule();
  setupParametersModule();
  setupGuiTunerModule(initialThemeCfg);
  setupLanguageToggle();

  if (window.bootstrap && window.bootstrap.Modal) {
    const modalEl = document.getElementById("trackModal");
    if (modalEl) {
      trackModalInstance = new bootstrap.Modal(modalEl);
    }
    const paramsModalEl = document.getElementById("parametersModal");
    if (paramsModalEl) {
      parametersModalInstance = new bootstrap.Modal(paramsModalEl);
    }
    const previewAllEl = document.getElementById("previewAllModal");
    if (previewAllEl) {
      previewAllModalInstance = new bootstrap.Modal(previewAllEl);
    }
    const startupEl = document.getElementById("startupModal");
    if (startupEl) {
      startupModalInstance = new bootstrap.Modal(startupEl);
    }
    const strikeHelpEl = document.getElementById("strikeHelpModal");
    if (strikeHelpEl) {
      strikeHelpModalInstance = new bootstrap.Modal(strikeHelpEl);
    }
    const strikeHistoryEl = document.getElementById("strikeHistoryModal");
    if (strikeHistoryEl) {
      strikeHistoryModalInstance = new bootstrap.Modal(strikeHistoryEl);
    }
  }

  setupPreviewAllAndStartupModals();
  setupStrikeHelpAndHistoryModals();
  await loadLibrary();
  openStartupPromptModal();
});

function scrollExpandedIntoView(targetEl) {
  if (!targetEl || targetEl.closest("#fip-lyrics-sidebar")) return;
  requestAnimationFrame(() => {
    const elRect = targetEl.getBoundingClientRect();
    if (elRect.height === 0) return;

    const mainView = targetEl.closest(".main-view") || document.querySelector(".main-view");
    const mainViewScrolls = Boolean(
      mainView &&
      typeof window.getComputedStyle === "function" &&
      window.getComputedStyle(mainView).overflowY !== "visible" &&
      mainView.scrollHeight > mainView.clientHeight + 2
    );

    const viewTop = mainViewScrolls ? mainView.getBoundingClientRect().top : 0;
    const viewBottom = mainViewScrolls ? mainView.getBoundingClientRect().bottom : window.innerHeight;
    const viewHeight = mainViewScrolls ? mainView.clientHeight : window.innerHeight;
    const curScrollTop = mainViewScrolls
      ? mainView.scrollTop
      : (window.scrollY || document.documentElement.scrollTop || 0);

    const pad = 16;
    const desiredVisibleHeight = Math.min(elRect.height, Math.round(viewHeight * 0.72));
    const neededBottom = elRect.top + desiredVisibleHeight + pad;
    let targetTop = null;

    if (neededBottom > viewBottom) {
      const shiftDown = neededBottom - viewBottom;
      const maxShiftKeepTop = Math.max(0, (elRect.top - viewTop) - pad);
      const shift = Math.min(shiftDown, maxShiftKeepTop);
      if (shift > 4) {
        targetTop = curScrollTop + shift;
      }
    } else if (elRect.top - pad < viewTop) {
      targetTop = curScrollTop + (elRect.top - viewTop) - pad;
    }

    if (targetTop === null) return;
    const nextTop = Math.max(0, targetTop);
    if (mainViewScrolls) {
      mainView.scrollTo({ top: nextTop, behavior: "smooth" });
    } else {
      window.scrollTo({ top: nextTop, behavior: "smooth" });
    }
  });
}

function updateGuiTunerTabAvailability(_activeTabTarget) {
  const toggleBtn = document.getElementById("btn-toggle-gui-tuner");
  if (toggleBtn) toggleBtn.classList.remove("d-none");
}

function setupNavigation() {
  updateGuiTunerTabAvailability('#tab-fip');

  document.addEventListener('shown.bs.collapse', (e) => {
    if (e.target && e.target.closest('.main-view')) {
      scrollExpandedIntoView(e.target);
    }
  });
}

// STAR RATING COMPONENT
function setupStarRatingListeners() {
  const setupWidget = (containerId) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    const stars = container.querySelectorAll(".star-item");
    stars.forEach((star) => {
      star.addEventListener("click", () => {
        const val = parseInt(star.getAttribute("data-val"), 10);
        const currentVal = parseInt(container.getAttribute("data-rating"), 10) || 0;
        const newVal = currentVal === val ? 0 : val;
        setStarRating(containerId, newVal);
      });
    });
  };

  setupWidget("fip-star-rating");
  setupWidget("modal-star-rating");
}

function setStarRating(containerId, rating) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.setAttribute("data-rating", rating);
  const stars = container.querySelectorAll(".star-item");
  stars.forEach((star) => {
    const val = parseInt(star.getAttribute("data-val"), 10);
    if (val <= rating) {
      star.classList.add("active");
    } else {
      star.classList.remove("active");
    }
  });
}

function renderStarDisplay(rating) {
  let starsHtml = "";
  for (let i = 1; i <= 5; i++) {
    const activeClass = i <= rating ? "active text-warning" : "text-muted opacity-25";
    starsHtml += `<span class="${activeClass}">&#9733;</span>`;
  }
  return `<span class="star-rating d-inline-flex gap-0" style="font-size:0.9rem;">${starsHtml}</span>`;
}

// 1. FIP LIVE MODULE
// Low-bandwidth Station Hover Peek (zero polling, debounced, abortable, endTime + next cache)
const FIP_PEEK_HOVER_DELAY_MS = 220;
const FIP_PEEK_CACHED_DELAY_MS = 90;
const FIP_PEEK_HIDE_DELAY_MS = 120;
const FIP_PEEK_FALLBACK_TTL_MS = 25000;
const fipStationPeekCache = new Map();
let fipPeekHoverTimer = null;
let fipPeekHideTimer = null;
let fipPeekActiveStationKey = null;
let fipPeekAbortController = null;
let fipPeekRequestSeq = 0;

function parseFipTransistorPeekItem(item, station) {
  if (!item || !station) return null;
  const secondLine = (item.secondLine || "").trim();
  let artist = "";
  let title = "";
  if (secondLine.includes(" \u2022 ")) {
    const parts = secondLine.split(" \u2022 ");
    artist = parts[0].trim();
    title = parts.slice(1).join(" \u2022 ").trim();
  } else if (secondLine.includes(" - ")) {
    const parts = secondLine.split(" - ");
    artist = parts[0].trim();
    title = parts.slice(1).join(" - ").trim();
  } else {
    title = secondLine || station.name;
    artist = (item.firstLine || station.name).trim();
  }

  const coverUuid = (item.cover || "").trim();
  const coverUrl = coverUuid
    ? "https://www.radiofrance.fr/pikapi/images/" + coverUuid + "/120x120"
    : "./icons/superfip-logo.svg";

  const start = Number(item.startTime) || 0;
  const end = Number(item.endTime) || 0;
  const hasTiming = start > 0 && end > start;

  return {
    stationKey: station.id,
    stationName: station.name,
    title: title || station.name,
    artist: artist || station.name,
    coverUrl,
    start,
    end,
    hasTiming
  };
}

function getCachedFipPeekTrack(stationKey, nowMs = Date.now()) {
  const entry = fipStationPeekCache.get(stationKey);
  if (!entry) return null;
  const nowSec = Math.floor(nowMs / 1000);

  if (entry.now) {
    if (entry.now.hasTiming) {
      if (nowSec < entry.now.end - 1) return entry.now;
    } else if (nowMs - entry.fetchedAtMs < FIP_PEEK_FALLBACK_TTL_MS) {
      return entry.now;
    }
  }

  if (entry.next && entry.next.hasTiming && nowSec >= entry.next.start - 2 && nowSec < entry.next.end - 1) {
    return entry.next;
  }

  return null;
}

function seedFipPeekCacheFromTrack(stationKey, track) {
  if (!stationKey || !track || !track.title) return;
  const station = FIP_STATIONS[stationKey];
  if (!station) return;

  const nowMs = Date.now();
  const nowSec = Math.floor(nowMs / 1000);
  const start = Number(track.start) || 0;
  const end = Number(track.end) || 0;
  const hasTiming = start > 0 && end > start;
  if (hasTiming && nowSec >= end - 1) return;

  const existing = fipStationPeekCache.get(stationKey);
  const preservedNext = (existing && existing.next && existing.next.hasTiming && nowSec < existing.next.end - 1)
    ? existing.next
    : null;

  fipStationPeekCache.set(stationKey, {
    now: {
      stationKey: station.id,
      stationName: station.name,
      title: track.title,
      artist: track.artist || station.name,
      coverUrl: track.coverUrl || "./icons/superfip-logo.svg",
      start,
      end,
      hasTiming
    },
    next: preservedNext,
    fetchedAtMs: nowMs
  });
}

async function fetchFipStationPeekTrack(stationKey, signal) {
  const station = FIP_STATIONS[stationKey];
  if (!station) return null;

  const liveUrl = "https://api.radiofrance.fr/livemeta/live/" + station.stationId + "/transistor_musical_player";
  const resp = await fetch(liveUrl, { signal });
  if (!resp.ok) {
    throw new Error("HTTP " + resp.status);
  }
  const liveData = await resp.json();
  const parsedNow = parseFipTransistorPeekItem(liveData && liveData.now, station);
  const rawNext = liveData && Array.isArray(liveData.next) ? liveData.next[0] : null;
  const parsedNext = parseFipTransistorPeekItem(rawNext, station);
  const validNext = (parsedNext && parsedNext.hasTiming) ? parsedNext : null;

  fipStationPeekCache.set(stationKey, {
    now: parsedNow,
    next: validNext,
    fetchedAtMs: Date.now()
  });

  return parsedNow;
}

function positionFipStationPeek(anchorEl) {
  const peekEl = document.getElementById("fip-station-peek");
  if (!peekEl || !anchorEl) return;
  const deckEl = peekEl.closest(".fip-tuner-deck");
  if (!deckEl) return;

  const deckRect = deckEl.getBoundingClientRect();
  const anchorRect = anchorEl.getBoundingClientRect();
  if (!deckRect.width) return;

  const peekWidth = peekEl.offsetWidth || Math.min(292, deckRect.width);
  const desiredLeft = (anchorRect.left - deckRect.left) + (anchorRect.width / 2) - (peekWidth / 2);
  const maxLeft = Math.max(0, deckRect.width - peekWidth);
  const clampedLeft = Math.max(0, Math.min(maxLeft, desiredLeft));
  peekEl.style.left = Math.round(clampedLeft) + "px";
}

function renderFipStationPeek(track, station, isLoading, isError) {
  const peekEl = document.getElementById("fip-station-peek");
  const coverEl = document.getElementById("fip-peek-cover");
  const stationEl = document.getElementById("fip-peek-station");
  const ctaEl = document.getElementById("fip-peek-cta");
  const titleEl = document.getElementById("fip-peek-title");
  const artistEl = document.getElementById("fip-peek-artist");
  if (!peekEl || !station) return;

  if (stationEl) stationEl.textContent = station.name;
  if (ctaEl) {
    const audioEl = document.getElementById("fip-audio-element");
    ctaEl.textContent = isFipAudioPlaying(audioEl) ? i18nT("deck.clickToSwitchPlay") : i18nT("deck.clickToSelect");
  }

  if (isLoading) {
    if (titleEl) titleEl.textContent = i18nT("deck.checkingLiveTrack");
    if (artistEl) artistEl.textContent = "";
    if (coverEl) {
      coverEl.onerror = null;
      coverEl.classList.add("is-loading");
      coverEl.src = "./icons/superfip-logo.svg";
    }
  } else if (isError || !track) {
    if (titleEl) titleEl.textContent = i18nT("deck.unavailableNow");
    if (artistEl) artistEl.textContent = "";
    if (coverEl) {
      coverEl.onerror = null;
      coverEl.classList.remove("is-loading");
      coverEl.src = "./icons/superfip-logo.svg";
    }
  } else {
    if (titleEl) titleEl.textContent = track.title || station.name;
    if (artistEl) artistEl.textContent = track.artist || "";
    if (coverEl) {
      coverEl.classList.remove("is-loading");
      const nextSrc = track.coverUrl || "./icons/superfip-logo.svg";
      coverEl.onerror = () => {
        coverEl.onerror = null;
        coverEl.src = "./icons/superfip-logo.svg";
      };
      if (coverEl.getAttribute("src") !== nextSrc) {
        coverEl.src = nextSrc;
      }
    }
  }

  peekEl.classList.remove("d-none");
  peekEl.setAttribute("aria-hidden", "false");
}

function hideFipStationPeek(abortInFlight = true) {
  if (fipPeekHoverTimer) {
    clearTimeout(fipPeekHoverTimer);
    fipPeekHoverTimer = null;
  }
  if (fipPeekHideTimer) {
    clearTimeout(fipPeekHideTimer);
    fipPeekHideTimer = null;
  }
  fipPeekActiveStationKey = null;
  if (abortInFlight && fipPeekAbortController) {
    fipPeekAbortController.abort();
    fipPeekAbortController = null;
  }
  const peekEl = document.getElementById("fip-station-peek");
  if (peekEl) {
    peekEl.classList.add("d-none");
    peekEl.setAttribute("aria-hidden", "true");
  }
}

function scheduleFipStationPeek(stationKey, anchorEl) {
  if (fipPeekHideTimer) {
    clearTimeout(fipPeekHideTimer);
    fipPeekHideTimer = null;
  }
  if (fipPeekHoverTimer) {
    clearTimeout(fipPeekHoverTimer);
    fipPeekHoverTimer = null;
  }

  if (!stationKey || stationKey === currentStationKey || !FIP_STATIONS[stationKey]) {
    hideFipStationPeek(true);
    return;
  }

  if (stationKey === fipPeekActiveStationKey) {
    positionFipStationPeek(anchorEl);
    return;
  }

  const cached = getCachedFipPeekTrack(stationKey);
  const delayMs = cached ? FIP_PEEK_CACHED_DELAY_MS : FIP_PEEK_HOVER_DELAY_MS;

  fipPeekHoverTimer = setTimeout(async () => {
    fipPeekHoverTimer = null;
    if (stationKey === currentStationKey || !FIP_STATIONS[stationKey]) {
      hideFipStationPeek(true);
      return;
    }

    const station = FIP_STATIONS[stationKey];
    fipPeekActiveStationKey = stationKey;
    const reqSeq = ++fipPeekRequestSeq;

    const hit = getCachedFipPeekTrack(stationKey);
    if (hit) {
      renderFipStationPeek(hit, station, false, false);
      positionFipStationPeek(anchorEl);
      return;
    }

    if (fipPeekAbortController) {
      fipPeekAbortController.abort();
      fipPeekAbortController = null;
    }
    const controller = new AbortController();
    fipPeekAbortController = controller;

    renderFipStationPeek(null, station, true, false);
    positionFipStationPeek(anchorEl);

    try {
      const peekTrack = await fetchFipStationPeekTrack(stationKey, controller.signal);
      if (fipPeekAbortController === controller) {
        fipPeekAbortController = null;
      }
      if (reqSeq !== fipPeekRequestSeq || fipPeekActiveStationKey !== stationKey) {
        return;
      }
      renderFipStationPeek(peekTrack, station, false, false);
      positionFipStationPeek(anchorEl);
    } catch (err) {
      if (fipPeekAbortController === controller) {
        fipPeekAbortController = null;
      }
      if (err && err.name === "AbortError") return;
      if (reqSeq !== fipPeekRequestSeq || fipPeekActiveStationKey !== stationKey) return;
      renderFipStationPeek(null, station, false, true);
      positionFipStationPeek(anchorEl);
    }
  }, delayMs);
}

function scheduleHideFipStationPeek() {
  if (fipPeekHoverTimer) {
    clearTimeout(fipPeekHoverTimer);
    fipPeekHoverTimer = null;
  }
  if (fipPeekHideTimer) {
    clearTimeout(fipPeekHideTimer);
  }
  fipPeekHideTimer = setTimeout(() => {
    fipPeekHideTimer = null;
    hideFipStationPeek(true);
  }, FIP_PEEK_HIDE_DELAY_MS);
}

function updateFipStationButtonsUI() {
  const buttons = document.querySelectorAll("#fip-station-selector .fip-station-btn");
  const radios = document.querySelectorAll("#fip-station-selector .fip-radio-input");
  const audioEl = document.getElementById("fip-audio-element");
  const isPlaying = isFipAudioPlaying(audioEl);
  const activeStation = getActiveStation();
  const activeNameEl = document.getElementById("fip-active-station-name");
  if (activeNameEl && activeStation) {
    activeNameEl.textContent = activeStation.name;
  }
  const nowStationEl = document.getElementById("fip-now-station-name");
  if (nowStationEl && activeStation) {
    nowStationEl.textContent = activeStation.name;
  }

  radios.forEach((radio) => {
    radio.checked = radio.value === currentStationKey;
  });

  buttons.forEach((btn) => {
    const key = btn.getAttribute("data-station");
    btn.classList.toggle("active", key === currentStationKey);
    btn.classList.toggle("is-playing", key === currentStationKey && isPlaying && !fipPreviewStationKey);
    btn.classList.toggle("previewing", key === fipPreviewStationKey);
    btn.title = key === currentStationKey
      ? (FIP_STATIONS[key] ? FIP_STATIONS[key].name : "")
      : i18nT("deck.stationHoverPeekTitle");
  });
}

function updateFipPreviewButtonsUI() {
  const container = document.getElementById("fip-antirap-preview-btns");
  if (!container) return;
  const btns = container.querySelectorAll("[data-preview-station]");
  btns.forEach((btn) => {
    const key = btn.getAttribute("data-preview-station");
    const st = FIP_STATIONS[key];
    const shortName = st ? st.name : key;
    if (key === fipPreviewStationKey) {
      btn.className = "btn btn-sm btn-warning py-0 px-2 fw-semibold";
      btn.textContent = i18nT("antirap.stopPreview", { sec: fipPreviewRemainingSec });
    } else {
      btn.className = "btn btn-sm btn-outline-dark py-0 px-2";
      btn.textContent = i18nT("antirap.checkStation", { station: shortName, sec: FIP_PREVIEW_SECONDS });
    }
  });
}

function setFipStoppedState(isStopped) {
  const contentEl = document.getElementById("fip-content");
  if (contentEl) {
    contentEl.classList.toggle("fip-stopped", isStopped);
  }
  if (isStopped) {
    clearFipAutoCheckTimer();
    stopFipLyricsSync();
  }
  chrome.storage.local.set({ fipIsStopped: isStopped });
}

function setFipPlayButtonState(isPlaying) {
  const playBtn = document.getElementById("fip-play-btn");
  if (!playBtn) return;
  if (isPlaying) {
    playBtn.innerHTML = `<span class="fip-key-icon">&#9632;</span><span class="fip-key-label">${escapeHtml(i18nT("deck.stop"))}</span>`;
    playBtn.setAttribute("aria-label", i18nT("deck.stop"));
    playBtn.classList.remove("fip-btn-play");
    playBtn.classList.add("fip-btn-stop");
  } else {
    playBtn.innerHTML = `<span class="fip-key-icon">&#9654;</span><span class="fip-key-label">${escapeHtml(i18nT("deck.play"))}</span>`;
    playBtn.setAttribute("aria-label", i18nT("deck.play"));
    playBtn.classList.remove("fip-btn-stop");
    playBtn.classList.add("fip-btn-play");
  }
}

function stopFipPreview(restoreAudio = true) {
  if (fipPreviewInterval) {
    clearInterval(fipPreviewInterval);
    fipPreviewInterval = null;
  }
  const hadPreview = Boolean(fipPreviewStationKey);
  const wasPlaying = fipPreviewWasPlaying;
  fipPreviewStationKey = null;
  fipPreviewRemainingSec = 0;
  fipPreviewWasPlaying = false;

  if (hadPreview && restoreAudio) {
    const audioEl = document.getElementById("fip-audio-element");
    const station = getActiveStation();
    if (audioEl) {
      if (wasPlaying) {
        startFipAudioStream(audioEl, station);
        setFipPlayButtonState(true);
        setFipStoppedState(false);
        if (fipLyricsParsedLines.length > 0 && fipLyricsTrackStartTs > 0 && !fipLyricsSyncInterval) {
          updateFipLyricsHighlight();
          fipLyricsSyncInterval = setInterval(updateFipLyricsHighlight, 300);
        }
      } else {
        stopFipAudioStream(audioEl);
        setFipPlayButtonState(false);
        setFipStoppedState(true);
      }
    }
  }
  updateFipPreviewButtonsUI();
  updateFipStationButtonsUI();
}

function toggleFipPreview(stationKey) {
  const targetStation = FIP_STATIONS[stationKey];
  if (!targetStation) return;

  if (fipPreviewStationKey === stationKey) {
    stopFipPreview(true);
    return;
  }

  const audioEl = document.getElementById("fip-audio-element");
  const playBtn = document.getElementById("fip-play-btn");
  if (!audioEl) return;

  const preserveWasPlaying = fipPreviewStationKey ? fipPreviewWasPlaying : isFipAudioPlaying(audioEl);
  stopFipPreview(false);

  fipPreviewStationKey = stationKey;
  fipPreviewRemainingSec = FIP_PREVIEW_SECONDS;
  fipPreviewWasPlaying = preserveWasPlaying;

  startFipAudioStream(audioEl, targetStation);
  setFipPlayButtonState(true);

  updateFipPreviewButtonsUI();
  updateFipStationButtonsUI();

  fipPreviewInterval = setInterval(() => {
    fipPreviewRemainingSec -= 1;
    if (fipPreviewRemainingSec <= 0) {
      stopFipPreview(true);
    } else {
      updateFipPreviewButtonsUI();
    }
  }, 1000);
}

async function setupFipModule() {
  const stationRadios = document.querySelectorAll("#fip-station-selector .fip-radio-input");
  const refreshBtn = document.getElementById("fip-refresh-btn");
  const saveBtn = document.getElementById("fip-save-library-btn");
  const playBtn = document.getElementById("fip-play-btn");
  const audioEl = document.getElementById("fip-audio-element");
  const antiRapToggle = document.getElementById("fip-antirap-toggle");
  const antiRapDismissBtn = document.getElementById("fip-antirap-dismiss-btn");
  const antiRapWhitelistBtn = document.getElementById("fip-antirap-whitelist-btn");
  const antiRapParamsBtn = document.getElementById("fip-antirap-params-btn");
  const antiRapCopyEmailBtn = document.getElementById("fip-antirap-copy-email-btn");

  // Load saved station and anti-rap preferences
  const savedFipRes = await chrome.storage.local.get({
    selectedFipStation: "fip",
    fipLyricsOffsetSec: 0,
    fipLyricsAutoSyncEnabled: true,
    fipLyricsAutoScroll: true,
    fipLyricsSearchMode: "chanson",
    fipLyricsTranslateEnToFr: false,
    fipLyricsTranslateFrToEn: false,
    fipLyricsTranslateOther: null,
    fipLyricsOtherTargetLang: "fr",
    fipLyricsDockMode: "inline",
    fipLyricsSidebarWidth: FIP_LYRICS_SIDEBAR_DEFAULT_WIDTH,
    fipSaveCardCollapsed: false,
    fipStartupMode: "preview_all"
  });
  if (savedFipRes.selectedFipStation && FIP_STATIONS[savedFipRes.selectedFipStation]) {
    currentStationKey = savedFipRes.selectedFipStation;
  }
  fipStartupMode = normalizeStartupMode(savedFipRes.fipStartupMode);
  // Anti-Rap is always armed at launch (can be switched off during the session)
  fipAntiRapEnabled = true;
  fipDangerZoneDisarmed = false;
  setupFipAudioLifecycleListeners(audioEl);
  fipLyricsOffsetSec = 0;
  fipLyricsSpeedRate = 1.0;
  fipLyricsTapMode = true;
  fipLyricsTapPoints = [];
  chrome.storage.local.set({ fipLyricsOffsetSec: 0, fipLyricsSpeedRate: 1.0 });
  fipLyricsAutoScroll = savedFipRes.fipLyricsAutoScroll !== false;
  fipLyricsAutoSyncEnabled = savedFipRes.fipLyricsAutoSyncEnabled !== false;
  if (window.SuperFipSyncEngine) {
    window.SuperFipSyncEngine.init({
      onStateChange: () => {
        updateFipLyricsAutoSyncUI();
        updateFipLyricsHighlight();
        updateFipStreamQualityUI();
      }
    });
    window.SuperFipSyncEngine.setEnabled(fipLyricsAutoSyncEnabled);
  }
  fipLyricsSearchMode = savedFipRes.fipLyricsSearchMode === "always" ? "always" : "chanson";
  fipLyricsTranslateEnToFr = Boolean(savedFipRes.fipLyricsTranslateEnToFr);
  fipLyricsTranslateFrToEn = Boolean(savedFipRes.fipLyricsTranslateFrToEn);
  fipLyricsTranslateOther = typeof savedFipRes.fipLyricsTranslateOther === "boolean"
    ? savedFipRes.fipLyricsTranslateOther
    : fipLyricsTranslateEnToFr;
  fipLyricsOtherTargetLang = normalizeFipOtherTargetLang(savedFipRes.fipLyricsOtherTargetLang);
  fipLyricsSidebarWidth = clampFipSidebarWidth(savedFipRes.fipLyricsSidebarWidth);
  applyFipSidebarWidth(fipLyricsSidebarWidth);
  await loadFipPlayHistoryAndLyricsCache();
  await loadFipStrikeHistory();
  setupFipPlayHistoryControls();
  setupFipSearchLaunchpad();

  const safetyBox = document.getElementById("fip-safety-box");
  const antiRapCluster = document.getElementById("fip-antirap-cluster");
  const positionFipSafetyTooltip = () => {
    const tooltip = document.getElementById("fip-safety-tooltip");
    if (!tooltip) return;
    tooltip.style.setProperty("--fip-tip-shift", "0px");
    tooltip.classList.remove("is-flipped-up");
    const deckCard = tooltip.closest(".fip-deck-card");
    const cardRect = deckCard ? deckCard.getBoundingClientRect() : null;
    const boundLeft = cardRect ? Math.max(8, cardRect.left + 8) : 8;
    const boundRight = cardRect ? Math.min(window.innerWidth - 8, cardRect.right - 8) : window.innerWidth - 8;
    const tipRect = tooltip.getBoundingClientRect();
    let dx = 0;
    if (tipRect.right > boundRight) {
      dx = boundRight - tipRect.right;
    }
    if (tipRect.left + dx < boundLeft) {
      dx = boundLeft - tipRect.left;
    }
    tooltip.style.setProperty("--fip-tip-shift", `${Math.round(dx)}px`);
    if (tipRect.bottom > window.innerHeight - 10 && tipRect.top > tipRect.height + 16) {
      tooltip.classList.add("is-flipped-up");
    }
  };
  if (safetyBox) {
    safetyBox.addEventListener("mouseenter", positionFipSafetyTooltip);
    safetyBox.addEventListener("focusin", positionFipSafetyTooltip);
  }
  const updateAntiRapBoxUI = (enabled) => {
    if (safetyBox) {
      safetyBox.classList.toggle("is-active", Boolean(enabled));
    }
    if (antiRapCluster) {
      antiRapCluster.classList.toggle("is-active", Boolean(enabled));
    }
  };
  if (antiRapToggle) {
    antiRapToggle.checked = fipAntiRapEnabled;
  }
  updateAntiRapBoxUI(fipAntiRapEnabled);

  // Collapsible Save to Music Library card (expanded by default)
  const saveHeader = document.getElementById("fip-save-header");
  const saveCollapseBtn = document.getElementById("fip-save-collapse-btn");
  const saveCardBody = document.getElementById("fip-save-card-body");
  let fipSaveCardCollapsed = Boolean(savedFipRes.fipSaveCardCollapsed);
  const setFipSaveCardCollapsed = (collapsed) => {
    fipSaveCardCollapsed = Boolean(collapsed);
    if (saveCardBody) {
      saveCardBody.classList.toggle("d-none", fipSaveCardCollapsed);
    }
    if (saveCollapseBtn) {
      saveCollapseBtn.classList.toggle("is-collapsed", fipSaveCardCollapsed);
      saveCollapseBtn.setAttribute("aria-expanded", fipSaveCardCollapsed ? "false" : "true");
    }
  };
  const toggleFipSaveCard = () => {
    setFipSaveCardCollapsed(!fipSaveCardCollapsed);
    chrome.storage.local.set({ fipSaveCardCollapsed });
    if (!fipSaveCardCollapsed) {
      scrollExpandedIntoView(document.getElementById("fip-save-card"));
    }
  };
  setFipSaveCardCollapsed(fipSaveCardCollapsed);
  if (saveCollapseBtn) {
    saveCollapseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFipSaveCard();
    });
  }
  if (saveHeader) {
    saveHeader.addEventListener("click", (e) => {
      if (e.target.closest("#fip-save-collapse-btn")) return;
      toggleFipSaveCard();
    });
  }

  setupFipLyricsControls();
  setupFipNotesAutocomplete();
  const initialDockMode = savedFipRes.fipLyricsDockMode === "left" || savedFipRes.fipLyricsDockMode === "right"
    ? savedFipRes.fipLyricsDockMode
    : "inline";
  if (initialDockMode !== "inline") {
    setFipLyricsDockMode(initialDockMode, {
      persist: false,
      ensureLoaded: false
    });
  }

  const websiteLink = document.getElementById("fip-link-website");
  const updateWebsiteLink = (st) => {
    if (websiteLink) {
      websiteLink.href = (st && st.webUrl) ? st.webUrl : "https://www.radiofrance.fr/fip";
    }
  };
  updateWebsiteLink(getActiveStation());
  updateFipStationButtonsUI();

  if (antiRapToggle) {
    antiRapToggle.addEventListener("change", async (e) => {
      if (!e.target.checked) {
        antiRapToggle.checked = true;
        const confirmed = await askFipDisableAntiRap();
        if (!confirmed) {
          syncFipAntiRapUI();
          return;
        }
        fipAntiRapEnabled = false;
        fipDangerZoneDisarmed = false;
        syncFipAntiRapUI();
        await chrome.storage.local.set({ fipAntiRapEnabled: false });
        stopFipPreview(true);
        hideFipAntiRapAlert();
        return;
      }
      fipAntiRapEnabled = true;
      fipDangerZoneDisarmed = false;
      updateAntiRapBoxUI(true);
      await chrome.storage.local.set({ fipAntiRapEnabled: true });
      if (isFipAudioPlaying(audioEl)) {
        await refreshFipLive();
      }
    });
  }

  if (antiRapDismissBtn) {
    antiRapDismissBtn.addEventListener("click", () => {
      stopFipPreview(true);
      hideFipAntiRapAlert();
    });
  }

  if (antiRapParamsBtn) {
    antiRapParamsBtn.addEventListener("click", openParametersModal);
  }

  if (antiRapCopyEmailBtn) {
    antiRapCopyEmailBtn.addEventListener("click", async () => {
      const emailEl = document.getElementById("fip-antirap-email-text");
      if (!emailEl || !emailEl.value) return;
      try {
        await navigator.clipboard.writeText(emailEl.value);
      } catch (err) {
        emailEl.select();
        document.execCommand("copy");
      }
      const prevText = antiRapCopyEmailBtn.textContent;
      antiRapCopyEmailBtn.textContent = i18nT("antirap.copied");
      setTimeout(() => {
        antiRapCopyEmailBtn.textContent = i18nT("antirap.copyEmail") || prevText;
      }, 2000);
    });
  }

  if (antiRapWhitelistBtn) {
    antiRapWhitelistBtn.addEventListener("click", async () => {
      if (!fipLastSkippedTrack) return;
      const shouldPlay = Boolean(fipPreviewStationKey ? fipPreviewWasPlaying : isFipAudioPlaying(audioEl));
      stopFipPreview(false);

      const skippedTrack = fipLastSkippedTrack;
      const revertStationKey = fipLastSkippedFromStation;
      const cacheKey = getFipTrackCacheKey(skippedTrack.artist, skippedTrack.title);
      await saveFipRapCacheEntry(cacheKey, {
        isRap: false,
        genre: i18nT("antirap.manualNonRapGenre"),
        userOverride: true,
        ts: Date.now()
      });
      await markFipRapRejectionUnblocked(skippedTrack, revertStationKey);
      const label = formatFipTrackLabel(skippedTrack);
      fipLastSkippedTrack = null;
      fipLastSkippedFromStation = null;

      if (revertStationKey && FIP_STATIONS[revertStationKey]) {
        await switchFipStation(revertStationKey, shouldPlay);
        await refreshFipLive();
      }
      showFipAntiRapAlert(
        "alert-success",
        "OK",
        i18nT("antirap.whitelisted", { label }),
        false,
        false,
        []
      );
    });
  }

  const stationSelectorEl = document.getElementById("fip-station-selector");
  const stationButtons = document.querySelectorAll("#fip-station-selector .fip-station-btn");

  stationButtons.forEach((btn) => {
    const key = btn.getAttribute("data-station");
    btn.addEventListener("mouseenter", () => scheduleFipStationPeek(key, btn));
    btn.addEventListener("mouseleave", () => scheduleHideFipStationPeek());
    btn.addEventListener("mousedown", () => hideFipStationPeek(true));
  });

  if (stationSelectorEl) {
    stationSelectorEl.addEventListener("mouseleave", () => scheduleHideFipStationPeek());
  }

  stationRadios.forEach((radio) => {
    radio.addEventListener("focus", () => {
      let isKeyboardFocus = false;
      try {
        isKeyboardFocus = radio.matches(":focus-visible");
      } catch (_err) {
        isKeyboardFocus = false;
      }
      if (!isKeyboardFocus) return;
      const labelEl = document.querySelector(`#fip-station-selector .fip-station-btn[data-station="${radio.value}"]`);
      if (labelEl) {
        scheduleFipStationPeek(radio.value, labelEl);
      }
    });
    radio.addEventListener("blur", () => scheduleHideFipStationPeek());

    radio.addEventListener("change", async () => {
      hideFipStationPeek(true);
      if (!radio.checked) return;
      const selectedKey = radio.value;
      if (!selectedKey || !FIP_STATIONS[selectedKey]) return;
      const proceed = await askFipDangerZone(selectedKey);
      if (!proceed) {
        updateFipStationButtonsUI();
        return;
      }
      const shouldPlay = Boolean(fipPreviewStationKey ? fipPreviewWasPlaying : isFipAudioPlaying(audioEl));
      stopFipPreview(false);

      currentStationKey = selectedKey;
      restoreFipAntiRapAfterDangerZone();
      await chrome.storage.local.set({ selectedFipStation: currentStationKey });
      const station = getActiveStation();
      updateWebsiteLink(station);
      clearFipAutoCheckTimer();
      hideFipAntiRapAlert();
      setFipGenreBadge("");

      if (audioEl && shouldPlay) {
        startFipAudioStream(audioEl, station);
        setFipPlayButtonState(true);
        setFipStoppedState(false);
        updateFipStationButtonsUI();
        await refreshFipLive();
      } else {
        setFipPlayButtonState(false);
        setFipStoppedState(true);
        updateFipStationButtonsUI();
      }
    });
  });

  if (refreshBtn) {
    refreshBtn.addEventListener("click", () => refreshFipLive(false));
  }

  const titleEl = document.getElementById("fip-title");
  const artistEl = document.getElementById("fip-artist");
  const albumEl = document.getElementById("fip-album");
  if (!currentFipTrack) {
    if (titleEl) titleEl.textContent = i18nT("deck.stopped");
    if (artistEl) artistEl.textContent = i18nT("deck.pressPlayToListen");
    if (albumEl) albumEl.textContent = "";
  }
  syncFipMuteUI();
  const muteBtn = document.getElementById("fip-mute-btn");
  const mutedBanner = document.getElementById("fip-muted-banner");
  const unmuteBannerBtn = document.getElementById("fip-unmute-banner-btn");
  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      setFipMuted(!fipIsMuted);
    });
  }
  if (unmuteBannerBtn) {
    unmuteBannerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setFipMuted(false);
    });
  }
  if (mutedBanner) {
    mutedBanner.addEventListener("click", () => {
      setFipMuted(false);
    });
  }

  if (playBtn && audioEl) {
    setFipPlayButtonState(false);
    setFipStoppedState(true);

    playBtn.addEventListener("click", async () => {
      if (fipPreviewStationKey) {
        stopFipPreview(false);
        stopFipAudioStream(audioEl);
        setFipPlayButtonState(false);
        setFipStoppedState(true);
        updateFipStationButtonsUI();
        return;
      }

      const station = getActiveStation();
      if (!isFipAudioPlaying(audioEl)) {
        startFipAudioStream(audioEl, station);
        setFipPlayButtonState(true);
        setFipStoppedState(false);
        updateFipStationButtonsUI();
        await refreshFipLive();
      } else {
        stopFipAudioStream(audioEl);
        setFipPlayButtonState(false);
        setFipStoppedState(true);
        updateFipStationButtonsUI();
      }
    });
  }

  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      if (!currentFipTrack) return;
      const rating = parseInt(document.getElementById("fip-star-rating").getAttribute("data-rating"), 10) || 0;
      const tagsRaw = document.getElementById("fip-input-tags").value;
      const notes = document.getElementById("fip-input-notes").value.trim();

      const tags = tagsRaw
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter((t) => t.length > 0);

      if (!tags.includes("fip")) {
        tags.unshift("fip");
      }
      if (currentFipTrack.stationTag && !tags.includes(currentFipTrack.stationTag)) {
        tags.push(currentFipTrack.stationTag);
      }

      const genreEl = document.getElementById("fip-input-genre");
      const genre = genreEl ? genreEl.value.trim() : "";

      const trackToSave = {
        id: "trk_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
        title: currentFipTrack.title || "Unknown Title",
        artist: currentFipTrack.artist || "Unknown Artist",
        album: currentFipTrack.album || "",
        year: currentFipTrack.year || "",
        genre: genre,
        origin: currentFipTrack.origin || "FIP",
        tags: tags,
        rating: rating,
        notes: notes,
        coverUrl: currentFipTrack.coverUrl || "",
        links: currentFipTrack.links || {},
        createdAt: Date.now(),
        updatedAt: Date.now()
      };

      saveTrackToLibrary(trackToSave);

      const notesEl = document.getElementById("fip-input-notes");
      if (notesEl) notesEl.value = "";
      const notesMenuEl = document.getElementById("fip-notes-menu");
      if (notesMenuEl) notesMenuEl.classList.add("d-none");

      const alertEl = document.getElementById("fip-save-alert");
      if (alertEl) {
        alertEl.classList.remove("d-none");
        setTimeout(() => alertEl.classList.add("d-none"), 3000);
      }
    });
  }
}

function clearFipAutoCheckTimer() {
  if (fipAutoCheckTimer) {
    clearTimeout(fipAutoCheckTimer);
    fipAutoCheckTimer = null;
  }
}

function isFipAntiRapMonitoredStation(stationKey) {
  return FIP_STRIKE_STATIONS.includes(stationKey) || stationKey === FIP_DANGER_STATION_KEY;
}

function syncFipAntiRapUI() {
  const toggle = document.getElementById("fip-antirap-toggle");
  if (toggle) toggle.checked = fipAntiRapEnabled;
  const box = document.getElementById("fip-safety-box");
  if (box) box.classList.toggle("is-active", Boolean(fipAntiRapEnabled));
  const cluster = document.getElementById("fip-antirap-cluster");
  if (cluster) cluster.classList.toggle("is-active", Boolean(fipAntiRapEnabled));
}

// Re-arm Anti-Rap after a one-time Danger Zone disarm, once we left the Hip-Hop station
function restoreFipAntiRapAfterDangerZone() {
  if (!fipDangerZoneDisarmed || currentStationKey === FIP_DANGER_STATION_KEY) return;
  fipDangerZoneDisarmed = false;
  fipAntiRapEnabled = true;
  syncFipAntiRapUI();
}

// Ironic Danger Zone prompt shown when entering FIP Hip-Hop with Anti-Rap armed
function askFipDangerZone(stationKey) {
  if (stationKey !== FIP_DANGER_STATION_KEY || !fipAntiRapEnabled) return Promise.resolve(true);
  const modalEl = document.getElementById("dangerZoneModal");
  if (!modalEl || !window.bootstrap || !window.bootstrap.Modal) {
    const proceed = window.confirm(i18nT("danger.confirmFallback"));
    return Promise.resolve(proceed);
  }
  return new Promise((resolve) => {
    const instance = bootstrap.Modal.getOrCreateInstance(modalEl);
    const cancelBtn = document.getElementById("danger-cancel-btn");
    const keepBtn = document.getElementById("danger-keep-btn");
    const disarmBtn = document.getElementById("danger-disarm-btn");
    let choice = "cancel";
    const onCancel = () => { choice = "cancel"; instance.hide(); };
    const onKeep = () => { choice = "keep"; instance.hide(); };
    const onDisarm = () => { choice = "disarm"; instance.hide(); };
    const onHidden = () => {
      if (cancelBtn) cancelBtn.removeEventListener("click", onCancel);
      if (keepBtn) keepBtn.removeEventListener("click", onKeep);
      if (disarmBtn) disarmBtn.removeEventListener("click", onDisarm);
      modalEl.removeEventListener("hidden.bs.modal", onHidden);
      if (choice === "cancel") {
        resolve(false);
        return;
      }
      if (choice === "disarm") {
        fipAntiRapEnabled = false;
        fipDangerZoneDisarmed = true;
        syncFipAntiRapUI();
        hideFipAntiRapAlert();
      }
      resolve(true);
    };
    if (cancelBtn) cancelBtn.addEventListener("click", onCancel);
    if (keepBtn) keepBtn.addEventListener("click", onKeep);
    if (disarmBtn) disarmBtn.addEventListener("click", onDisarm);
    modalEl.addEventListener("hidden.bs.modal", onHidden);
    instance.show();
  });
}

let fipAntiRapDisablePromptOpen = false;

// Humorous confirmation modal shown when the user switches Anti-Rap First Aid off
function askFipDisableAntiRap() {
  if (fipAntiRapDisablePromptOpen) return Promise.resolve(false);
  const modalEl = document.getElementById("antiRapDisableModal");
  if (!modalEl || !window.bootstrap || !window.bootstrap.Modal) {
    return Promise.resolve(window.confirm(i18nT("antiRapOff.confirmFallback")));
  }
  fipAntiRapDisablePromptOpen = true;
  return new Promise((resolve) => {
    const instance = bootstrap.Modal.getOrCreateInstance(modalEl);
    const cancelBtn = document.getElementById("antirap-disable-cancel-btn");
    const confirmBtn = document.getElementById("antirap-disable-confirm-btn");
    let confirmed = false;
    const onCancel = () => { confirmed = false; instance.hide(); };
    const onConfirm = () => { confirmed = true; instance.hide(); };
    const onHidden = () => {
      if (cancelBtn) cancelBtn.removeEventListener("click", onCancel);
      if (confirmBtn) confirmBtn.removeEventListener("click", onConfirm);
      modalEl.removeEventListener("hidden.bs.modal", onHidden);
      fipAntiRapDisablePromptOpen = false;
      resolve(confirmed);
    };
    if (cancelBtn) cancelBtn.addEventListener("click", onCancel);
    if (confirmBtn) confirmBtn.addEventListener("click", onConfirm);
    modalEl.addEventListener("hidden.bs.modal", onHidden);
    instance.show();
  });
}

const FIP_STATION_ORDER = Object.keys(FIP_STATIONS);

function getFipStrikeTier(rapCount, totalCount = FIP_STRIKE_STATIONS.length) {
  const n = Number(rapCount) || 0;
  const total = Math.max(1, Number(totalCount) || FIP_STRIKE_STATIONS.length);
  if (n >= total) {
    return { tier: "strike", label: `STRIKE! (${n}/${total})`, shortLabel: `STRIKE!`, isStrike: true };
  }
  if (n === 4) {
    return { tier: "quadruple", label: `Quadruple Bonus (${n}/${total})`, shortLabel: "Quadruple Bonus", isStrike: false };
  }
  if (n === 3) {
    return { tier: "triple", label: `Triple Bonus (${n}/${total})`, shortLabel: "Triple Bonus", isStrike: false };
  }
  if (n === 2) {
    return { tier: "double", label: `Double Bonus (${n}/${total})`, shortLabel: "Double Bonus", isStrike: false };
  }
  return null;
}

function getRapRejectionTrackKey(rec) {
  if (!rec) return "";
  if (rec.artist || rec.title) {
    return getFipTrackCacheKey(rec.artist || "", rec.title || "");
  }
  const raw = String(rec.trackLabel || "").trim();
  const sepIdx = raw.indexOf(" - ");
  if (sepIdx > 0) {
    return getFipTrackCacheKey(raw.slice(0, sepIdx), raw.slice(sepIdx + 3));
  }
  return getFipTrackCacheKey("", raw);
}

function syncRapRejectionsWithWhitelistCache(rapCache) {
  if (!rapCache || typeof rapCache !== "object") return false;
  let changed = false;
  fipRapRejections.forEach((r) => {
    if (!r || r.unblocked) return;
    const key = getRapRejectionTrackKey(r);
    const entry = key ? rapCache[key] : null;
    if (entry && entry.userOverride === true && entry.isRap === false) {
      r.unblocked = true;
      r.unblockedAt = Number(r.unblockedAt || entry.ts || 0);
      changed = true;
    }
  });
  return changed;
}

async function markFipRapRejectionUnblocked(track, stationKey) {
  if (!track) return;
  const nowMs = Date.now();
  const targetKey = getFipTrackCacheKey(track.artist, track.title);
  const targetLabel = formatFipTrackLabel(track);
  let matched = false;

  fipRapRejections.forEach((r) => {
    if (!r) return;
    if (getRapRejectionTrackKey(r) === targetKey || (targetLabel && r.trackLabel === targetLabel)) {
      r.unblocked = true;
      r.unblockedAt = nowMs;
      matched = true;
    }
  });

  if (!matched) {
    const stKey = stationKey || "";
    const stName = stKey && FIP_STATIONS[stKey] ? FIP_STATIONS[stKey].name : (track.origin || "");
    fipRapRejections.unshift({
      ts: nowMs,
      stationKey: stKey,
      stationName: stName,
      trackLabel: targetLabel,
      artist: track.artist || "",
      title: track.title || "",
      genre: track.genre || "Rap",
      switchedTo: "",
      unblocked: true,
      unblockedAt: nowMs
    });
    if (fipRapRejections.length > FIP_RAP_REJECTIONS_LIMIT) {
      fipRapRejections = fipRapRejections.slice(0, FIP_RAP_REJECTIONS_LIMIT);
    }
  }

  updateFipStrikeHistoryBadge();
  await chrome.storage.local.set({ fipRapRejections });

  const histModalEl = document.getElementById("strikeHistoryModal");
  if (histModalEl && histModalEl.classList.contains("show")) {
    renderFipStrikeHistoryModal();
  }
}

async function whitelistRapRejectionRetroactively(rec) {
  if (!rec) return;
  let artist = String(rec.artist || "").trim();
  let title = String(rec.title || "").trim();
  if (!artist && !title) {
    const raw = String(rec.trackLabel || "").trim();
    const sepIdx = raw.indexOf(" - ");
    if (sepIdx > 0) {
      artist = raw.slice(0, sepIdx).trim();
      title = raw.slice(sepIdx + 3).trim();
    } else {
      title = raw;
    }
  }
  const cacheKey = getRapRejectionTrackKey(rec) || getFipTrackCacheKey(artist, title);
  if (!cacheKey) return;

  const manualGenre = i18nT("antirap.manualNonRapGenre");
  await saveFipRapCacheEntry(cacheKey, {
    isRap: false,
    genre: manualGenre,
    userOverride: true,
    ts: Date.now()
  });
  await markFipRapRejectionUnblocked(
    {
      artist,
      title,
      trackLabel: rec.trackLabel || "",
      genre: rec.genre || "Rap",
      origin: rec.stationName || ""
    },
    rec.stationKey || ""
  );
  updateFipPlayHistoryGenre(cacheKey, { isRap: false, genre: manualGenre });
}

function updateFipStrikeHistoryBadge() {
  const countEl = document.getElementById("fip-strike-history-count");
  const btnEl = document.getElementById("fip-strike-history-btn");
  const activeBlocked = fipRapRejections.filter((r) => !r.unblocked).length;
  const unblockedCount = fipRapRejections.length - activeBlocked;
  const strikeCount = fipStrikeHistory.length;
  const displayCount = activeBlocked > 0 ? activeBlocked : (strikeCount > 0 ? strikeCount : 0);
  if (countEl) countEl.textContent = String(displayCount);
  if (btnEl) {
    btnEl.classList.toggle("has-strikes", activeBlocked > 0 || strikeCount > 0);
    btnEl.title = unblockedCount > 0
      ? i18nT("strikeHist.badgeTooltipWithUnblocked", { active: activeBlocked, unblocked: unblockedCount, strikes: strikeCount })
      : i18nT("strikeHist.badgeTooltip", { active: activeBlocked, strikes: strikeCount });
  }
}

async function loadFipStrikeHistory() {
  const resRej = await chrome.storage.local.get({ fipRapRejections: [], fipRapCache: {} });
  fipRapRejections = Array.isArray(resRej.fipRapRejections) ? resRej.fipRapRejections : [];
  if (syncRapRejectionsWithWhitelistCache(resRej.fipRapCache)) {
    chrome.storage.local.set({ fipRapRejections });
  }
  const res = await chrome.storage.local.get({ fipStrikeHistory: [] });
  const raw = Array.isArray(res.fipStrikeHistory) ? res.fipStrikeHistory : [];
  fipStrikeHistory = raw
    .filter((entry) => entry && entry.tier && Array.isArray(entry.entries))
    .slice(0, FIP_STRIKE_HISTORY_LIMIT);
  updateFipStrikeHistoryBadge();
}

async function recordFipStrikeEvent(tierInfo, skippedEntries, safeStationName, emailText) {
  if (!tierInfo || !Array.isArray(skippedEntries) || skippedEntries.length < 2) return;
  const nowMs = Date.now();
  const signature = [
    tierInfo.tier,
    ...skippedEntries.map((e) => `${e.stationName}::${e.trackLabel}`).sort()
  ].join("|");

  const dupIdx = fipStrikeHistory.findIndex((item) => item && item.signature === signature && nowMs - Number(item.ts || 0) < 5 * 60 * 1000);
  if (dupIdx >= 0) return;

  fipStrikeHistory.unshift({
    id: `stk_${nowMs}_${Math.random().toString(36).slice(2, 6)}`,
    ts: nowMs,
    tier: tierInfo.tier,
    label: tierInfo.label,
    shortLabel: tierInfo.shortLabel,
    isStrike: Boolean(tierInfo.isStrike),
    count: skippedEntries.length,
    total: FIP_STRIKE_STATIONS.length,
    safeStationName: safeStationName || "",
    entries: skippedEntries.map((e) => ({ stationName: e.stationName || "", trackLabel: e.trackLabel || "" })),
    emailText: emailText || "",
    signature
  });
  if (fipStrikeHistory.length > FIP_STRIKE_HISTORY_LIMIT) {
    fipStrikeHistory = fipStrikeHistory.slice(0, FIP_STRIKE_HISTORY_LIMIT);
  }
  updateFipStrikeHistoryBadge();
  await chrome.storage.local.set({ fipStrikeHistory });
}

async function deleteFipStrikeHistoryEvent(ev) {
  if (!ev) return;
  let idx = -1;
  if (ev.id) {
    idx = fipStrikeHistory.findIndex((item) => item && item.id === ev.id);
  }
  if (idx === -1) {
    idx = fipStrikeHistory.indexOf(ev);
  }
  if (idx === -1) {
    idx = fipStrikeHistory.findIndex(
      (item) => item && item.ts === ev.ts && item.signature === ev.signature
    );
  }
  if (idx === -1) return;
  fipStrikeHistory.splice(idx, 1);
  updateFipStrikeHistoryBadge();
  await chrome.storage.local.set({ fipStrikeHistory });
  renderFipStrikeHistoryModal();
}

async function deleteFipRapRejectionEntry(rec) {
  if (!rec) return;
  let idx = fipRapRejections.indexOf(rec);
  if (idx === -1) {
    idx = fipRapRejections.findIndex(
      (item) => item && item.ts === rec.ts && item.stationKey === rec.stationKey && item.trackLabel === rec.trackLabel
    );
  }
  if (idx === -1) return;
  fipRapRejections.splice(idx, 1);
  updateFipStrikeHistoryBadge();
  await chrome.storage.local.set({ fipRapRejections });
  renderFipStrikeHistoryModal();
}

async function copyTextToClipboard(text) {
  const value = String(text || "");
  if (!value) return false;
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch (_err) {
    try {
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return Boolean(ok);
    } catch (_err2) {
      return false;
    }
  }
}

function formatFullDateTime(tsMs) {
  const numeric = Number(tsMs);
  if (!Number.isFinite(numeric) || numeric <= 0) return "";
  const d = new Date(numeric);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function formatRapRejectionLine(r) {
  const dt = formatFullDateTime(r.ts);
  const st = r.stationName || (FIP_STATIONS[r.stationKey] ? FIP_STATIONS[r.stationKey].name : r.stationKey) || "Unknown station";
  const track = r.trackLabel || [r.artist, r.title].filter(Boolean).join(" - ") || "Unknown Track";
  const genrePart = r.genre ? ` (${r.genre})` : "";
  const switchPart = r.switchedTo ? ` -> ${r.switchedTo}` : "";
  const unblockPart = r.unblocked
    ? ` [Manually unblocked${r.unblockedAt ? " " + formatFullDateTime(r.unblockedAt) : ""}]`
    : "";
  return `[${dt || "unknown time"}] ${st} | ${track}${genrePart}${switchPart}${unblockPart}`;
}

// Log every rap track that Anti-Rap rejected (one record per station + track, deduplicated)
async function recordFipRapRejections(entries, switchedToLabel = "") {
  if (!Array.isArray(entries) || entries.length === 0) return;
  const nowMs = Date.now();
  let changed = false;
  entries.forEach((e) => {
    if (!e || !e.stationKey) return;
    const dup = fipRapRejections.some((r) => r.stationKey === e.stationKey && r.trackLabel === e.trackLabel && nowMs - Number(r.ts || 0) < 15 * 60 * 1000);
    if (dup) return;
    fipRapRejections.unshift({
      ts: nowMs,
      stationKey: e.stationKey,
      stationName: e.stationName || "",
      trackLabel: e.trackLabel || "",
      artist: e.artist || "",
      title: e.title || "",
      genre: e.genre || "",
      switchedTo: e.switchedTo || switchedToLabel || ""
    });
    changed = true;
  });
  if (!changed) return;
  if (fipRapRejections.length > FIP_RAP_REJECTIONS_LIMIT) {
    fipRapRejections = fipRapRejections.slice(0, FIP_RAP_REJECTIONS_LIMIT);
  }
  updateFipStrikeHistoryBadge();
  await chrome.storage.local.set({ fipRapRejections });
}

function renderFipRapRejectionSummary() {
  const box = document.getElementById("rap-rejection-summary");
  if (!box) return;
  box.innerHTML = "";

  const activeCount = fipRapRejections.filter((r) => !r.unblocked).length;
  const unblockedCount = fipRapRejections.length - activeCount;
  const visibleRejections = fipRapShowUnblocked
    ? fipRapRejections
    : fipRapRejections.filter((r) => !r.unblocked);

  // Row 1: Fun arcade stat cards (adapts cleanly to long FR labels)
  const statsGrid = document.createElement("div");
  statsGrid.className = "rap-stats-grid";

  const makeStatCard = (variantClass, iconText, valueNum, labelText) => {
    const card = document.createElement("div");
    card.className = `rap-stat-card ${variantClass}`;
    const top = document.createElement("div");
    top.className = "rap-stat-top";
    const icon = document.createElement("span");
    icon.className = "rap-stat-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = iconText;
    const val = document.createElement("span");
    val.className = "rap-stat-value";
    val.textContent = String(valueNum);
    top.appendChild(icon);
    top.appendChild(val);
    const lbl = document.createElement("div");
    lbl.className = "rap-stat-label";
    lbl.textContent = labelText;
    card.appendChild(top);
    card.appendChild(lbl);
    return card;
  };

  statsGrid.appendChild(makeStatCard("is-blocked", "\ud83e\udd22", activeCount, i18nT("strikeHist.statBlocked")));
  if (unblockedCount > 0) {
    statsGrid.appendChild(makeStatCard("is-unblocked", "\u2713", unblockedCount, i18nT("strikeHist.statUnblocked")));
  }
  statsGrid.appendChild(makeStatCard("is-strikes", "\ud83c\udfb3", fipStrikeHistory.length, i18nT("strikeHist.statStrikes")));
  box.appendChild(statsGrid);

  if (fipRapRejections.length === 0) {
    const none = document.createElement("div");
    none.className = "superfip-modal-muted small text-center py-2";
    none.textContent = i18nT("strikeHist.noneYet");
    box.appendChild(none);
    return;
  }

  // Row 2: Dedicated action toolbar (never cramps French labels)
  const toolbar = document.createElement("div");
  toolbar.className = "rap-toolbar-row";

  const leftTools = document.createElement("div");
  leftTools.className = "d-inline-flex align-items-center flex-wrap gap-2";
  if (unblockedCount > 0) {
    const unblockedToggleWrap = document.createElement("div");
    unblockedToggleWrap.className = "form-check form-switch mb-0 d-inline-flex align-items-center gap-1";
    const unblockedChk = document.createElement("input");
    unblockedChk.type = "checkbox";
    unblockedChk.role = "switch";
    unblockedChk.className = "form-check-input mt-0";
    unblockedChk.id = "rap-rej-show-unblocked-toggle";
    unblockedChk.checked = fipRapShowUnblocked;
    unblockedChk.style.cursor = "pointer";
    const unblockedLbl = document.createElement("label");
    unblockedLbl.className = "form-check-label small fw-semibold";
    unblockedLbl.htmlFor = "rap-rej-show-unblocked-toggle";
    unblockedLbl.style.cursor = "pointer";
    unblockedLbl.style.fontSize = "0.74rem";
    unblockedLbl.textContent = i18nT("strikeHist.showUnblocked", { count: unblockedCount });
    unblockedChk.addEventListener("change", () => {
      fipRapShowUnblocked = Boolean(unblockedChk.checked);
      renderFipRapRejectionSummary();
    });
    unblockedToggleWrap.appendChild(unblockedChk);
    unblockedToggleWrap.appendChild(unblockedLbl);
    leftTools.appendChild(unblockedToggleWrap);
  }
  toolbar.appendChild(leftTools);

  const rightTools = document.createElement("div");
  rightTools.className = "d-inline-flex align-items-center flex-wrap gap-2";

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "btn btn-sm superfip-modal-secondary-btn py-1 px-2";
  toggleBtn.textContent = fipRapDetailsExpanded ? i18nT("strikeHist.hideDetails") : i18nT("strikeHist.showDetails");

  const copyAllBtn = document.createElement("button");
  copyAllBtn.type = "button";
  copyAllBtn.className = "btn btn-sm superfip-modal-primary-btn py-1 px-2";
  copyAllBtn.style.fontSize = "0.76rem";
  copyAllBtn.textContent = i18nT("strikeHist.copyAll");
  copyAllBtn.disabled = visibleRejections.length === 0;
  copyAllBtn.addEventListener("click", async () => {
    const lines = visibleRejections.map(formatRapRejectionLine);
    const ok = await copyTextToClipboard(lines.join("\n"));
    const prev = copyAllBtn.textContent;
    copyAllBtn.textContent = ok ? i18nT("strikeHist.copied") : i18nT("strikeHist.copyFailed");
    setTimeout(() => {
      copyAllBtn.textContent = prev;
    }, 1500);
  });

  rightTools.appendChild(toggleBtn);
  rightTools.appendChild(copyAllBtn);
  toolbar.appendChild(rightTools);
  box.appendChild(toolbar);

  if (visibleRejections.length === 0 && unblockedCount > 0) {
    const hiddenMsg = document.createElement("div");
    hiddenMsg.className = "superfip-modal-muted small mt-1 text-center py-2";
    hiddenMsg.textContent = i18nT("strikeHist.allUnblockedHidden");
    box.appendChild(hiddenMsg);
    return;
  }

  // Row 3: Proportional bar chart by station
  const counts = {};
  visibleRejections.forEach((r) => {
    counts[r.stationKey] = (counts[r.stationKey] || 0) + 1;
  });
  const sortedKeys = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
  const maxCount = sortedKeys.length > 0 ? counts[sortedKeys[0]] : 1;

  const barsCaption = document.createElement("div");
  barsCaption.className = "rap-section-caption mb-1";
  barsCaption.textContent = i18nT("strikeHist.byStation");
  box.appendChild(barsCaption);

  const barsWrap = document.createElement("div");
  barsWrap.className = "rap-station-bars";
  sortedKeys.forEach((key) => {
    const row = document.createElement("div");
    row.className = "rap-station-bar-row";
    const name = document.createElement("span");
    name.className = "rap-station-bar-name text-truncate";
    name.textContent = FIP_STATIONS[key] ? FIP_STATIONS[key].name : key;

    const track = document.createElement("div");
    track.className = "rap-station-bar-track";
    const fill = document.createElement("div");
    fill.className = "rap-station-bar-fill";
    const pct = Math.max(10, Math.round((counts[key] / maxCount) * 100));
    fill.style.width = `${pct}%`;
    track.appendChild(fill);

    const num = document.createElement("span");
    num.className = "rap-station-bar-count";
    num.textContent = String(counts[key]);

    row.appendChild(name);
    row.appendChild(track);
    row.appendChild(num);
    barsWrap.appendChild(row);
  });
  box.appendChild(barsWrap);

  // Row 4: Clean track detail cards
  const detailsList = document.createElement("div");
  detailsList.className = `rap-rej-details-list${fipRapDetailsExpanded ? "" : " d-none"}`;

  visibleRejections.forEach((r) => {
    const item = document.createElement("div");
    item.className = `rap-rej-detail-row${r.unblocked ? " is-unblocked" : ""}`;

    const main = document.createElement("div");
    main.className = "rap-rej-detail-main";

    const metaLine = document.createElement("div");
    metaLine.className = "rap-rej-meta-line";
    const timeSpan = document.createElement("span");
    timeSpan.className = "rap-rej-time";
    timeSpan.textContent = formatFullDateTime(r.ts) || i18nT("strikeHist.unknownTime");
    const stationSpan = document.createElement("span");
    stationSpan.className = "rap-rej-station-pill";
    stationSpan.textContent = r.stationName || (FIP_STATIONS[r.stationKey] ? FIP_STATIONS[r.stationKey].name : r.stationKey) || i18nT("deck.unknownTrack");
    metaLine.appendChild(timeSpan);
    metaLine.appendChild(stationSpan);

    if (r.unblocked) {
      const unblockedBadge = document.createElement("span");
      unblockedBadge.className = "rap-rej-unblocked-badge";
      unblockedBadge.textContent = r.unblockedAt
        ? i18nT("strikeHist.unblockedManualAt", { date: formatFullDateTime(r.unblockedAt) })
        : i18nT("strikeHist.unblockedManual");
      metaLine.appendChild(unblockedBadge);
    }

    const trackLine = document.createElement("div");
    trackLine.className = "rap-rej-track";
    trackLine.textContent = r.trackLabel || [r.artist, r.title].filter(Boolean).join(" - ") || i18nT("deck.unknownTrack");

    main.appendChild(metaLine);
    main.appendChild(trackLine);

    if (r.genre || r.switchedTo) {
      const chipsRow = document.createElement("div");
      chipsRow.className = "rap-rej-chips-row";
      if (r.genre) {
        const gChip = document.createElement("span");
        gChip.className = "rap-rej-chip";
        gChip.textContent = r.genre;
        chipsRow.appendChild(gChip);
      }
      if (r.switchedTo) {
        const sChip = document.createElement("span");
        sChip.className = "rap-rej-chip is-switch";
        sChip.textContent = `\u21aa ${r.switchedTo}`;
        chipsRow.appendChild(sChip);
      }
      main.appendChild(chipsRow);
    }

    const actionsWrap = document.createElement("div");
    actionsWrap.className = "rap-rej-actions";

    if (!r.unblocked) {
      const notRapBtn = document.createElement("button");
      notRapBtn.type = "button";
      notRapBtn.className = "btn btn-sm superfip-modal-secondary-btn rap-rej-notrap-btn";
      notRapBtn.textContent = i18nT("strikeHist.notRapBtn");
      notRapBtn.title = i18nT("strikeHist.notRapTitle");
      notRapBtn.addEventListener("click", async () => {
        notRapBtn.disabled = true;
        await whitelistRapRejectionRetroactively(r);
      });
      actionsWrap.appendChild(notRapBtn);
    }

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn btn-sm superfip-modal-secondary-btn rap-rej-copy-btn";
    copyBtn.textContent = i18nT("strikeHist.copy");
    copyBtn.title = i18nT("strikeHist.copyTitle");
    copyBtn.addEventListener("click", async () => {
      const ok = await copyTextToClipboard(formatRapRejectionLine(r));
      const prev = copyBtn.textContent;
      copyBtn.textContent = ok ? "\u2713" : "Err";
      setTimeout(() => {
        copyBtn.textContent = prev;
      }, 1400);
    });

    actionsWrap.appendChild(copyBtn);

    const forgetBtn = document.createElement("button");
    forgetBtn.type = "button";
    forgetBtn.className = "btn btn-sm superfip-modal-secondary-btn rap-rej-forget-btn";
    forgetBtn.textContent = "\u00d7";
    forgetBtn.title = i18nT("strikeHist.forgetEntryTitle");
    forgetBtn.setAttribute("aria-label", i18nT("strikeHist.forgetEntryTitle"));
    forgetBtn.addEventListener("click", async () => {
      forgetBtn.disabled = true;
      await deleteFipRapRejectionEntry(r);
    });
    actionsWrap.appendChild(forgetBtn);

    item.appendChild(main);
    item.appendChild(actionsWrap);
    detailsList.appendChild(item);
  });

  toggleBtn.addEventListener("click", () => {
    fipRapDetailsExpanded = !fipRapDetailsExpanded;
    detailsList.classList.toggle("d-none", !fipRapDetailsExpanded);
    toggleBtn.textContent = fipRapDetailsExpanded ? i18nT("strikeHist.hideDetails") : i18nT("strikeHist.showDetails");
  });

  box.appendChild(detailsList);
}

function renderFipStrikeHistoryModal() {
  renderFipRapRejectionSummary();
  const clearBtn = document.getElementById("strike-history-clear-btn");
  const confirmBox = document.getElementById("strike-clear-confirm-box");
  const isAllEmpty = fipRapRejections.length === 0 && fipStrikeHistory.length === 0;
  if (clearBtn) clearBtn.disabled = isAllEmpty;
  if (isAllEmpty && confirmBox) confirmBox.classList.add("d-none");
  const listEl = document.getElementById("strike-history-list");
  const emptyEl = document.getElementById("strike-history-empty");
  if (!listEl) return;

  listEl.innerHTML = "";
  if (emptyEl) emptyEl.classList.toggle("d-none", fipStrikeHistory.length > 0);

  const unblockedKeys = new Set();
  const unblockedLabels = new Set();
  fipRapRejections.forEach((r) => {
    if (!r || !r.unblocked) return;
    const k = getRapRejectionTrackKey(r);
    if (k) unblockedKeys.add(k);
    if (r.trackLabel) unblockedLabels.add(r.trackLabel);
  });

  fipStrikeHistory.forEach((ev) => {
    const card = document.createElement("div");
    card.className = `strike-history-card${ev.isStrike ? " is-strike" : ""}`;

    const header = document.createElement("div");
    header.className = "d-flex justify-content-between align-items-center flex-wrap gap-2 mb-1";

    const left = document.createElement("div");
    left.className = "d-inline-flex align-items-center gap-2";

    const badge = document.createElement("span");
    badge.className = ev.isStrike
      ? "badge bg-dark text-white"
      : (ev.tier === "quadruple" ? "badge bg-danger text-white" : "badge bg-warning text-dark");
    badge.textContent = ev.label || ev.shortLabel || "Bonus";
    left.appendChild(badge);

    const timeEl = document.createElement("span");
    timeEl.className = "small superfip-modal-muted";
    timeEl.textContent = formatHistoryTime(ev.ts);
    left.appendChild(timeEl);

    const rightActions = document.createElement("div");
    rightActions.className = "d-inline-flex align-items-center gap-1";

    const emailToggleBtn = document.createElement("button");
    emailToggleBtn.type = "button";
    emailToggleBtn.className = "btn btn-sm superfip-modal-secondary-btn py-0 px-2";
    emailToggleBtn.textContent = i18nT("strikeHist.showEmail");
    rightActions.appendChild(emailToggleBtn);

    const forgetStrikeBtn = document.createElement("button");
    forgetStrikeBtn.type = "button";
    forgetStrikeBtn.className = "btn btn-sm superfip-modal-secondary-btn py-0 px-2 strike-forget-btn";
    forgetStrikeBtn.textContent = `\u00d7 ${i18nT("strikeHist.forgetBtn")}`;
    forgetStrikeBtn.title = i18nT("strikeHist.forgetStrikeTitle");
    forgetStrikeBtn.addEventListener("click", async () => {
      forgetStrikeBtn.disabled = true;
      await deleteFipStrikeHistoryEvent(ev);
    });
    rightActions.appendChild(forgetStrikeBtn);

    header.appendChild(left);
    header.appendChild(rightActions);

    const ul = document.createElement("div");
    ul.className = "small";
    (ev.entries || []).forEach((item) => {
      const line = document.createElement("div");
      line.textContent = `\u2022 ${item.stationName}: ${item.trackLabel}`;
      const itemKey = getRapRejectionTrackKey({ trackLabel: item.trackLabel });
      if ((itemKey && unblockedKeys.has(itemKey)) || (item.trackLabel && unblockedLabels.has(item.trackLabel))) {
        const uBadge = document.createElement("span");
        uBadge.className = "rap-rej-unblocked-badge ms-1";
        uBadge.textContent = i18nT("strikeHist.unblockedShort");
        line.appendChild(uBadge);
      }
      ul.appendChild(line);
    });

    if (ev.safeStationName) {
      const safeEl = document.createElement("div");
      safeEl.className = "small superfip-modal-muted mt-1";
      safeEl.textContent = i18nT("strikeHist.switchedTo", { station: ev.safeStationName });
      ul.appendChild(safeEl);
    }

    const emailBox = document.createElement("div");
    emailBox.className = "strike-email-box d-none";
    const emailToolbar = document.createElement("div");
    emailToolbar.className = "d-flex justify-content-between align-items-center mb-1";
    const emailLbl = document.createElement("span");
    emailLbl.className = "small fw-semibold";
    emailLbl.textContent = i18nT("strikeHist.readyEmail");
    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn btn-sm superfip-modal-primary-btn py-0 px-2";
    copyBtn.textContent = i18nT("strikeHist.copyEmail");
    emailToolbar.appendChild(emailLbl);
    emailToolbar.appendChild(copyBtn);

    const textarea = document.createElement("textarea");
    textarea.className = "form-control form-control-sm";
    textarea.rows = 6;
    textarea.readOnly = true;
    textarea.value = ev.emailText || "";
    textarea.style.fontSize = "0.72rem";
    textarea.style.userSelect = "text";

    emailBox.appendChild(emailToolbar);
    emailBox.appendChild(textarea);

    emailToggleBtn.addEventListener("click", () => {
      const willShow = emailBox.classList.contains("d-none");
      emailBox.classList.toggle("d-none", !willShow);
      emailToggleBtn.textContent = willShow ? i18nT("strikeHist.hideEmail") : i18nT("strikeHist.showEmail");
    });

    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(textarea.value);
      } catch (_err) {
        textarea.select();
        document.execCommand("copy");
      }
      const prev = copyBtn.textContent;
      copyBtn.textContent = i18nT("strikeHist.copied");
      setTimeout(() => {
        copyBtn.textContent = prev;
      }, 1600);
    });

    card.appendChild(header);
    card.appendChild(ul);
    card.appendChild(emailBox);
    listEl.appendChild(card);
  });
}

function setupStrikeHelpAndHistoryModals() {
  const helpBtn = document.getElementById("fip-strike-help-btn");
  const histBtn = document.getElementById("fip-strike-history-btn");
  const helpEl = document.getElementById("strikeHelpModal");
  const histEl = document.getElementById("strikeHistoryModal");
  const openHistFromHelpBtn = document.getElementById("strike-help-open-history-btn");
  const rulesFromHistBtn = document.getElementById("strike-history-rules-btn");
  const clearHistBtn = document.getElementById("strike-history-clear-btn");

  const openHelp = () => {
    if (!helpEl) return;
    if (!strikeHelpModalInstance && window.bootstrap && window.bootstrap.Modal) {
      strikeHelpModalInstance = bootstrap.Modal.getOrCreateInstance(helpEl);
    }
    if (strikeHelpModalInstance) strikeHelpModalInstance.show();
  };

  const openHistory = () => {
    if (!histEl) return;
    renderFipStrikeHistoryModal();
    if (!strikeHistoryModalInstance && window.bootstrap && window.bootstrap.Modal) {
      strikeHistoryModalInstance = bootstrap.Modal.getOrCreateInstance(histEl);
    }
    if (strikeHistoryModalInstance) strikeHistoryModalInstance.show();
  };

  if (helpBtn) helpBtn.addEventListener("click", openHelp);
  if (histBtn) histBtn.addEventListener("click", openHistory);

  if (openHistFromHelpBtn) {
    openHistFromHelpBtn.addEventListener("click", () => {
      if (helpEl && strikeHelpModalInstance) {
        const onHidden = () => {
          helpEl.removeEventListener("hidden.bs.modal", onHidden);
          openHistory();
        };
        helpEl.addEventListener("hidden.bs.modal", onHidden);
        strikeHelpModalInstance.hide();
      } else {
        openHistory();
      }
    });
  }

  if (rulesFromHistBtn) {
    rulesFromHistBtn.addEventListener("click", () => {
      if (histEl && strikeHistoryModalInstance) {
        const onHidden = () => {
          histEl.removeEventListener("hidden.bs.modal", onHidden);
          openHelp();
        };
        histEl.addEventListener("hidden.bs.modal", onHidden);
        strikeHistoryModalInstance.hide();
      } else {
        openHelp();
      }
    });
  }

  const clearConfirmBox = document.getElementById("strike-clear-confirm-box");
  const clearConfirmText = document.getElementById("strike-clear-confirm-text");
  const clearConfirmBtn = document.getElementById("strike-clear-confirm-btn");
  const clearCancelBtn = document.getElementById("strike-clear-cancel-btn");

  const hideClearConfirm = () => {
    if (clearConfirmBox) clearConfirmBox.classList.add("d-none");
  };

  if (histEl) {
    histEl.addEventListener("hidden.bs.modal", hideClearConfirm);
  }

  if (clearHistBtn) {
    clearHistBtn.addEventListener("click", () => {
      if (fipRapRejections.length === 0 && fipStrikeHistory.length === 0) return;
      if (clearConfirmText) {
        clearConfirmText.textContent = i18nT("strikeHist.clearConfirmBody", {
          blocked: fipRapRejections.length,
          strikes: fipStrikeHistory.length
        });
      }
      if (clearConfirmBox) {
        clearConfirmBox.classList.remove("d-none");
      }
    });
  }

  if (clearCancelBtn) {
    clearCancelBtn.addEventListener("click", hideClearConfirm);
  }

  if (clearConfirmBtn) {
    clearConfirmBtn.addEventListener("click", async () => {
      fipStrikeHistory = [];
      fipRapRejections = [];
      hideClearConfirm();
      updateFipStrikeHistoryBadge();
      renderFipStrikeHistoryModal();
      await chrome.storage.local.set({ fipStrikeHistory: [], fipRapRejections: [] });
    });
  }

  updateFipStrikeHistoryBadge();
}

function getFipTrackCacheKey(artist, title) {
  return `${(artist || "").trim().toLowerCase()}::${(title || "").trim().toLowerCase()}`;
}

function formatFipTrackLabel(track) {
  if (!track) return "Unknown Track";
  const parts = [track.artist, track.title].filter(Boolean);
  return parts.length > 0 ? parts.join(" - ") : "Unknown Track";
}

function formatGenreBadgeParts(text, phase = "") {
  const raw = String(text || "").trim();
  if (!raw) return null;

  let resolvedPhase = phase;
  if (!resolvedPhase) {
    if (/^(checking|trying)/i.test(raw)) {
      resolvedPhase = "detecting";
    } else if (/^(ai not set|genre unknown|switched)/i.test(raw)) {
      resolvedPhase = "info";
    } else {
      resolvedPhase = "detected";
    }
  }

  if (resolvedPhase === "detecting") {
    const cleanTarget = raw.replace(/^checking\s+/i, "").replace(/\.+$/, "").trim();
    const isGeneric = !cleanTarget || /^genre$/i.test(cleanTarget) || /^trying to detect genre$/i.test(raw.replace(/\.+$/, ""));
    return {
      phase: "detecting",
      prefix: i18nT("deck.genreDetecting"),
      badgeText: isGeneric ? "" : cleanTarget
    };
  }
  if (resolvedPhase === "info") {
    let infoText = raw;
    if (/^ai not set$/i.test(raw)) infoText = i18nT("deck.aiNotSet");
    else if (/^genre unknown$/i.test(raw)) infoText = i18nT("deck.genreUnknown");
    else if (/^switched$/i.test(raw)) infoText = i18nT("deck.switched");
    return {
      phase: "info",
      prefix: i18nT("deck.genrePrefix"),
      badgeText: infoText
    };
  }
  return {
    phase: "detected",
    prefix: i18nT("deck.genreDetected"),
    badgeText: raw
  };
}

function setFipGenreBadge(text, extraClass = "bg-light text-secondary border", tooltip = "", phase = "") {
  const rowEl = document.getElementById("fip-genre-row");
  const prefixEl = document.getElementById("fip-genre-prefix");
  const badge = document.getElementById("fip-genre-badge");
  if (!badge) return;

  fipLastGenreArgs = text ? { text, extraClass, tooltip, phase } : null;

  const parts = formatGenreBadgeParts(text, phase);
  if (!parts) {
    if (rowEl) rowEl.classList.add("d-none");
    if (prefixEl) {
      prefixEl.textContent = "";
      prefixEl.classList.remove("is-detecting");
    }
    badge.className = "badge fip-genre-pill bg-light text-secondary border fw-normal d-none";
    badge.textContent = "";
    badge.title = "";
    return;
  }

  if (rowEl) rowEl.classList.remove("d-none");
  if (prefixEl) {
    prefixEl.textContent = parts.prefix;
    prefixEl.classList.toggle("is-detecting", parts.phase === "detecting");
  }
  if (!parts.badgeText) {
    badge.className = "badge fip-genre-pill bg-light text-secondary border fw-normal d-none";
    badge.textContent = "";
    badge.title = tooltip;
    return;
  }
  badge.className = `badge fip-genre-pill fw-normal ${extraClass}`;
  badge.textContent = parts.badgeText;
  badge.title = tooltip;
}

function normalizeStartupMode(mode) {
  return mode === "prompt_last" ? "prompt_last" : "preview_all";
}

function syncStartupModeControls() {
  const selectEl = document.getElementById("startup-mode-select");
  const previewToggle = document.getElementById("preview-all-startup-toggle");
  const startupToggle = document.getElementById("startup-prefer-preview-toggle");
  const isPreviewAll = fipStartupMode === "preview_all";
  if (selectEl) selectEl.value = fipStartupMode;
  if (previewToggle) previewToggle.checked = isPreviewAll;
  if (startupToggle) startupToggle.checked = isPreviewAll;
}

async function setFipStartupMode(nextMode, showSettingsFeedback = false) {
  fipStartupMode = normalizeStartupMode(nextMode);
  syncStartupModeControls();
  await chrome.storage.local.set({ fipStartupMode });
  if (showSettingsFeedback) {
    const savedMsg = document.getElementById("startup-mode-saved-msg");
    if (savedMsg) {
      savedMsg.classList.remove("d-none");
      setTimeout(() => savedMsg.classList.add("d-none"), 1800);
    }
  }
}

function ensureFipTabActive() {
  const fipPane = document.getElementById("tab-fip");
  if (fipPane) {
    fipPane.classList.add("show", "active");
  }
}

async function selectAndPlayFipStation(stationKey) {
  if (!stationKey || !FIP_STATIONS[stationKey]) return;
  hideFipStationPeek(true);
  const proceed = await askFipDangerZone(stationKey);
  if (!proceed) {
    updateFipStationButtonsUI();
    return;
  }
  stopFipPreview(false);
  ensureFipTabActive();

  currentStationKey = stationKey;
  restoreFipAntiRapAfterDangerZone();
  await chrome.storage.local.set({ selectedFipStation: currentStationKey });
  const station = getActiveStation();
  const websiteLink = document.getElementById("fip-link-website");
  if (websiteLink) {
    websiteLink.href = (station && station.webUrl) ? station.webUrl : "https://www.radiofrance.fr/fip";
  }

  clearFipAutoCheckTimer();
  hideFipAntiRapAlert();
  setFipGenreBadge("");

  const audioEl = document.getElementById("fip-audio-element");
  if (audioEl) {
    startFipAudioStream(audioEl, station);
  }
  setFipPlayButtonState(true);
  setFipStoppedState(false);
  updateFipStationButtonsUI();
  await refreshFipLive();
}

function buildPreviewAllCardHtml(station, track, isLoading, isError) {
  const isCurrent = station.id === currentStationKey;
  const audioEl = document.getElementById("fip-audio-element");
  const isPlayingCurrent = isCurrent && isFipAudioPlaying(audioEl);
  const coverUrl = (!isLoading && !isError && track && track.coverUrl)
    ? track.coverUrl
    : "./icons/superfip-logo.svg";
  const titleText = isLoading
    ? i18nT("preview.cardLoading")
    : (isError || !track ? i18nT("preview.cardUnavailable") : (track.title || station.name));
  const artistText = isLoading
    ? ""
    : (isError || !track ? "" : (track.artist || ""));
  const badgeHtml = isCurrent
    ? `<span class="preview-all-badge${isPlayingCurrent ? " is-playing" : ""}">${escapeHtml(isPlayingCurrent ? i18nT("preview.badgePlaying") : i18nT("preview.badgeSelected"))}</span>`
    : "";
  const stationDisplay = station.id === "fip_hip_hop"
    ? `${escapeHtml(station.name)} \ud83e\udd22`
    : escapeHtml(station.name);

  return `<button type="button" class="preview-all-card${isCurrent ? " is-active" : ""}" data-station-key="${escapeHtml(station.id)}">
    <img class="preview-all-cover${isLoading ? " is-loading" : ""}" src="${escapeHtml(coverUrl)}" alt="${escapeHtml(station.name)} cover" width="52" height="52">
    <div class="preview-all-body">
      <div class="preview-all-top">
        <span class="preview-all-station">${stationDisplay}</span>
        ${badgeHtml}
      </div>
      <div class="preview-all-title">${escapeHtml(titleText)}</div>
      <div class="preview-all-artist">${escapeHtml(artistText)}</div>
    </div>
  </button>`;
}

function updatePreviewAllCard(stationKey, track, isLoading, isError, targetGridId = "preview-all-grid") {
  const grid = document.getElementById(targetGridId);
  const station = FIP_STATIONS[stationKey];
  if (!grid || !station) return;
  const existing = grid.querySelector(`[data-station-key="${stationKey}"]`);
  const wrapper = document.createElement("div");
  wrapper.innerHTML = buildPreviewAllCardHtml(station, track, isLoading, isError);
  const nextCard = wrapper.firstElementChild;
  if (!nextCard) return;
  const img = nextCard.querySelector("img");
  if (img) {
    img.onerror = () => {
      img.onerror = null;
      img.src = "./icons/superfip-logo.svg";
    };
  }
  if (existing && existing.parentNode) {
    existing.parentNode.replaceChild(nextCard, existing);
  } else {
    grid.appendChild(nextCard);
  }
}

async function populateStationMosaicGrid(gridId, statusId, forceRefresh, signal, isStillCurrent) {
  const gridEl = document.getElementById(gridId);
  const statusEl = document.getElementById(statusId);
  if (!gridEl) return;

  gridEl.innerHTML = "";
  const toFetch = [];

  for (const key of FIP_STATION_ORDER) {
    const station = FIP_STATIONS[key];
    if (!station) continue;
    const cached = forceRefresh ? null : getCachedFipPeekTrack(key);
    if (cached) {
      updatePreviewAllCard(key, cached, false, false, gridId);
    } else {
      updatePreviewAllCard(key, null, true, false, gridId);
      toFetch.push(key);
    }
  }

  if (statusEl) {
    statusEl.textContent = toFetch.length > 0
      ? i18nT("preview.loadingAll", { count: toFetch.length, total: FIP_STATION_ORDER.length })
      : i18nT("preview.liveAll");
  }

  if (toFetch.length === 0) return;

  let doneCount = 0;
  await Promise.allSettled(toFetch.map(async (key) => {
    try {
      const track = await fetchFipStationPeekTrack(key, signal);
      if (!isStillCurrent()) return;
      updatePreviewAllCard(key, track, false, false, gridId);
      if (key === currentStationKey && gridId === "startup-preview-grid") {
        updateStartupFeaturedCard(FIP_STATIONS[key], track);
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
      if (!isStillCurrent()) return;
      updatePreviewAllCard(key, null, false, true, gridId);
    } finally {
      doneCount += 1;
      if (isStillCurrent() && statusEl && doneCount === toFetch.length) {
        statusEl.textContent = i18nT("preview.liveAll");
      }
    }
  }));
}

function updateStartupFeaturedCard(station, track) {
  const coverEl = document.getElementById("startup-cover");
  const titleEl = document.getElementById("startup-track-title");
  const artistEl = document.getElementById("startup-track-artist");
  if (!station) return;
  if (titleEl) titleEl.textContent = (track && track.title) ? track.title : station.name;
  if (artistEl) artistEl.textContent = (track && track.artist) ? track.artist : "";
  if (coverEl) {
    coverEl.onerror = () => {
      coverEl.onerror = null;
      coverEl.src = "./icons/superfip-logo.svg";
    };
    coverEl.src = (track && track.coverUrl) ? track.coverUrl : "./icons/superfip-logo.svg";
  }
}

async function openPreviewAllModal(forceRefresh = false) {
  const modalEl = document.getElementById("previewAllModal");
  if (!modalEl) return;

  syncStartupModeControls();
  if (!previewAllModalInstance && window.bootstrap && window.bootstrap.Modal) {
    previewAllModalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
  }
  if (previewAllModalInstance) {
    previewAllModalInstance.show();
  }

  if (previewAllAbortController) {
    previewAllAbortController.abort();
    previewAllAbortController = null;
  }
  const controller = new AbortController();
  previewAllAbortController = controller;
  const seq = ++previewAllFetchSeq;

  await populateStationMosaicGrid(
    "preview-all-grid",
    "preview-all-status",
    forceRefresh,
    controller.signal,
    () => seq === previewAllFetchSeq
  );

  if (previewAllAbortController === controller) {
    previewAllAbortController = null;
  }
}

async function loadStartupMosaic(forceRefresh = false) {
  const mosaicSection = document.getElementById("startup-mosaic-section");
  const expandWrap = document.getElementById("startup-expand-mosaic-wrap");
  if (mosaicSection) mosaicSection.classList.remove("d-none");
  if (expandWrap) expandWrap.classList.add("d-none");

  if (startupPreviewAbortController) {
    startupPreviewAbortController.abort();
    startupPreviewAbortController = null;
  }
  const controller = new AbortController();
  startupPreviewAbortController = controller;
  const seq = ++previewAllFetchSeq;

  await populateStationMosaicGrid(
    "startup-preview-grid",
    "startup-mosaic-status",
    forceRefresh,
    controller.signal,
    () => seq === previewAllFetchSeq
  );

  if (startupPreviewAbortController === controller) {
    startupPreviewAbortController = null;
  }
}

async function openStartupPromptModal() {
  const modalEl = document.getElementById("startupModal");
  const nameEl = document.getElementById("startup-station-name");
  const playBtn = document.getElementById("startup-play-btn");
  const mosaicSection = document.getElementById("startup-mosaic-section");
  const expandWrap = document.getElementById("startup-expand-mosaic-wrap");
  if (!modalEl) return;

  const station = getActiveStation();
  syncStartupModeControls();

  if (nameEl) nameEl.textContent = station.name;
  if (playBtn) playBtn.innerHTML = `&#9654; Play ${escapeHtml(station.name)}`;

  const cached = getCachedFipPeekTrack(station.id);
  if (cached) {
    updateStartupFeaturedCard(station, cached);
  } else {
    const titleEl = document.getElementById("startup-track-title");
    const artistEl = document.getElementById("startup-track-artist");
    const coverEl = document.getElementById("startup-cover");
    if (titleEl) titleEl.textContent = "Checking what is playing...";
    if (artistEl) artistEl.textContent = "";
    if (coverEl) {
      coverEl.onerror = null;
      coverEl.src = "./icons/superfip-logo.svg";
    }
  }

  if (!startupModalInstance && window.bootstrap && window.bootstrap.Modal) {
    startupModalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
  }
  if (startupModalInstance) {
    startupModalInstance.show();
  }

  if (fipStartupMode === "preview_all") {
    await loadStartupMosaic(false);
    return;
  }

  // Compact mode: show expand button, only fetch the last station preview
  if (mosaicSection) mosaicSection.classList.add("d-none");
  if (expandWrap) expandWrap.classList.remove("d-none");

  if (!cached) {
    if (startupPreviewAbortController) {
      startupPreviewAbortController.abort();
      startupPreviewAbortController = null;
    }
    const controller = new AbortController();
    startupPreviewAbortController = controller;
    try {
      const liveTrack = await fetchFipStationPeekTrack(station.id, controller.signal);
      if (startupPreviewAbortController !== controller) return;
      updateStartupFeaturedCard(station, liveTrack);
    } catch (err) {
      if (err && err.name === "AbortError") return;
      updateStartupFeaturedCard(station, { title: "Ready to play " + station.name, artist: "" });
    } finally {
      if (startupPreviewAbortController === controller) {
        startupPreviewAbortController = null;
      }
    }
  }
}

function setupPreviewAllAndStartupModals() {
  const openBtn = document.getElementById("fip-preview-all-btn");
  const refreshBtn = document.getElementById("preview-all-refresh-btn");
  const gridEl = document.getElementById("preview-all-grid");
  const previewModalEl = document.getElementById("previewAllModal");
  const previewStartupToggle = document.getElementById("preview-all-startup-toggle");

  const startupModalEl = document.getElementById("startupModal");
  const startupPlayBtn = document.getElementById("startup-play-btn");
  const startupRefreshBtn = document.getElementById("startup-refresh-btn");
  const startupGridEl = document.getElementById("startup-preview-grid");
  const startupExpandBtn = document.getElementById("startup-expand-mosaic-btn");
  const startupPreferToggle = document.getElementById("startup-prefer-preview-toggle");

  if (openBtn) {
    openBtn.addEventListener("click", () => openPreviewAllModal(false));
  }
  if (refreshBtn) {
    refreshBtn.addEventListener("click", () => openPreviewAllModal(true));
  }
  if (gridEl) {
    gridEl.addEventListener("click", async (e) => {
      const card = e.target.closest(".preview-all-card");
      if (!card) return;
      const key = card.getAttribute("data-station-key");
      if (!key || !FIP_STATIONS[key]) return;
      if (previewAllModalInstance) {
        previewAllModalInstance.hide();
      }
      await selectAndPlayFipStation(key);
    });
  }
  if (previewModalEl) {
    previewModalEl.addEventListener("hidden.bs.modal", () => {
      if (previewAllAbortController) {
        previewAllAbortController.abort();
        previewAllAbortController = null;
      }
    });
  }
  if (previewStartupToggle) {
    previewStartupToggle.addEventListener("change", (e) => {
      setFipStartupMode(e.target.checked ? "preview_all" : "prompt_last", false);
    });
  }

  if (startupModalEl) {
    startupModalEl.addEventListener("hidden.bs.modal", () => {
      if (startupPreviewAbortController) {
        startupPreviewAbortController.abort();
        startupPreviewAbortController = null;
      }
    });
  }
  if (startupPlayBtn) {
    startupPlayBtn.addEventListener("click", async () => {
      if (startupModalInstance) {
        startupModalInstance.hide();
      }
      await selectAndPlayFipStation(currentStationKey);
    });
  }
  if (startupRefreshBtn) {
    startupRefreshBtn.addEventListener("click", () => loadStartupMosaic(true));
  }
  if (startupExpandBtn) {
    startupExpandBtn.addEventListener("click", () => loadStartupMosaic(false));
  }
  if (startupGridEl) {
    startupGridEl.addEventListener("click", async (e) => {
      const card = e.target.closest(".preview-all-card");
      if (!card) return;
      const key = card.getAttribute("data-station-key");
      if (!key || !FIP_STATIONS[key]) return;
      if (startupModalInstance) {
        startupModalInstance.hide();
      }
      await selectAndPlayFipStation(key);
    });
  }
  if (startupPreferToggle) {
    startupPreferToggle.addEventListener("change", (e) => {
      setFipStartupMode(e.target.checked ? "preview_all" : "prompt_last", false);
    });
  }

  syncStartupModeControls();
}

function buildFipComplaintEmail(skippedEntries, isStrike, safeStationName = "", tierInfo = null) {
  const now = new Date();
  const dateStr = now.toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  const timeStr = now.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit"
  }).replace(":", "h");

  const stationLines = skippedEntries
    .map((entry) => `- ${entry.stationName} : "${entry.trackLabel}"`)
    .join("\n");

  const totalStations = FIP_STRIKE_STATIONS.length;
  const resolvedTier = tierInfo || getFipStrikeTier(skippedEntries.length, totalStations);
  const tierName = resolvedTier ? resolvedTier.shortLabel : `${skippedEntries.length}/${totalStations}`;
  const subject = isStrike
    ? `Objet : Avis de sinistre musical total sur FIP (${tierName} ${skippedEntries.length}/${totalStations} !)`
    : `Objet : ${tierName} rap sur FIP (${skippedEntries.length}/${totalStations} chaines touchees)`;

  const intro = isStrike
    ? `Bonjour chere equipe de FIP,\n\nJe me permets de vous ecrire ce ${dateStr} a ${timeStr} pour declarer un sinistre musical exceptionnel (${tierName}) : les ${totalStations} chaines generalistes de l'univers FIP que je surveille (Direct, Nouveautes, Sacre Francais, Cultes et Monde) ont reussi l'exploit de diffuser du rap simultanement.`
    : `Bonjour chere equipe de FIP,\n\nJe vous ecris ce ${dateStr} a ${timeStr} en toute amitie (et avec un leger sourire crispe) : en zappant pour echapper au rap parmi les ${totalStations} chaines generalistes de FIP, je viens d'enregistrer un ${tierName} (${skippedEntries.length}/${totalStations} antennes touchees au meme moment).`;

  const closing = isStrike
    ? `En l'absence d'abri musical sur vos ondes generalistes, j'ai du me resoudre a couper le poste dans l'attente d'une accalmie.\n\nJe vous rassure, je vous aime toujours autant... mais s'il vous plait, laissez-nous au moins un petit refuge jazz, soul, chanson ou musiques du monde en cas de coup dur !`
    : `Heureusement, ${safeStationName || "une autre antenne FIP"} veillait au grain et a sauve mes oreilles.\n\nJe reste evidemment un auditeur fidele, mais avouez que la coincidence meritait un petit clin d'oeil (legerement raleur) !`;

  return `${subject}\n\n${intro}\n\nConstat d'huissier amateur :\n${stationLines}\n\n${closing}\n\nMusicalement votre,\nUn auditeur fidele (et un peu taquin)`;
}

function showFipAntiRapAlert(alertClass, emoji, message, showWhitelistBtn = false, showParamsBtn = false, previewStationKeys = [], complaintEmailText = "") {
  const alertEl = document.getElementById("fip-antirap-alert");
  const emojiEl = document.getElementById("fip-antirap-emoji");
  const msgEl = document.getElementById("fip-antirap-message");
  const whitelistBtn = document.getElementById("fip-antirap-whitelist-btn");
  const paramsBtn = document.getElementById("fip-antirap-params-btn");
  const previewContainer = document.getElementById("fip-antirap-preview-btns");
  const emailWrap = document.getElementById("fip-antirap-email-wrap");
  const emailTextEl = document.getElementById("fip-antirap-email-text");
  if (!alertEl || !emojiEl || !msgEl) return;

  alertEl.className = `alert ${alertClass} py-2 px-2 mt-3 mb-0 small`;
  emojiEl.textContent = emoji;
  msgEl.textContent = message;
  if (whitelistBtn) {
    whitelistBtn.classList.toggle("d-none", !showWhitelistBtn);
  }
  if (paramsBtn) {
    paramsBtn.classList.toggle("d-none", !showParamsBtn);
  }
  if (emailWrap && emailTextEl) {
    if (complaintEmailText) {
      emailTextEl.value = complaintEmailText;
      emailWrap.classList.remove("d-none");
    } else {
      emailTextEl.value = "";
      emailWrap.classList.add("d-none");
    }
  }
  if (previewContainer) {
    previewContainer.innerHTML = "";
    previewStationKeys.forEach((key) => {
      const st = FIP_STATIONS[key];
      if (!st) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-preview-station", key);
      btn.style.fontSize = "0.72rem";
      btn.className = "btn btn-sm btn-outline-dark py-0 px-2";
      btn.textContent = `Check ${st.name} (${FIP_PREVIEW_SECONDS}s)`;
      btn.title = `Listen temporarily to ${st.name} for ${FIP_PREVIEW_SECONDS} seconds to verify`;
      btn.addEventListener("click", () => toggleFipPreview(key));
      previewContainer.appendChild(btn);
    });
    updateFipPreviewButtonsUI();
  }
}

function hideFipAntiRapAlert() {
  const alertEl = document.getElementById("fip-antirap-alert");
  if (alertEl) {
    alertEl.classList.add("d-none");
  }
}

async function saveFipRapCacheEntry(cacheKey, entry) {
  if (!cacheKey || cacheKey === "::") return;
  const res = await chrome.storage.local.get({ fipRapCache: {} });
  const cache = res.fipRapCache || {};
  cache[cacheKey] = entry;

  const keys = Object.keys(cache);
  if (keys.length > FIP_RAP_CACHE_LIMIT) {
    keys.sort((a, b) => (cache[a].ts || 0) - (cache[b].ts || 0));
    const toDelete = keys.slice(0, keys.length - FIP_RAP_CACHE_LIMIT);
    for (const k of toDelete) {
      delete cache[k];
    }
  }
  await chrome.storage.local.set({ fipRapCache: cache });
}

async function switchFipStation(targetKey, autoPlay = true) {
  const targetStation = FIP_STATIONS[targetKey];
  if (!targetStation) return;

  currentStationKey = targetKey;
  clearPendingFipTrack();
  restoreFipAntiRapAfterDangerZone();
  await chrome.storage.local.set({ selectedFipStation: currentStationKey });

  const websiteLink = document.getElementById("fip-link-website");
  if (websiteLink) {
    websiteLink.href = targetStation.webUrl || "https://www.radiofrance.fr/fip";
  }

  const audioEl = document.getElementById("fip-audio-element");
  const playBtn = document.getElementById("fip-play-btn");
  if (audioEl && autoPlay) {
    startFipAudioStream(audioEl, targetStation);
    setFipPlayButtonState(true);
  }
  updateFipStationButtonsUI();
}

let fipBoundaryRetryCount = 0;
let fipLastRenderedTrackKey = "";
let fipLastRenderedStationKey = "";
let fipPendingNextTrack = null;
let fipPendingCommitTimer = null;
let fipPendingSeq = 0;
let fipLyricsStationKey = "";

function computeEffectivePlaybackDelaySec(snap, isPlaying, activeStreamMode) {
  if (!isPlaying) return 0;
  let baseDelay = 0;
  const rawDelay = snap ? Number(snap.streamDelaySec) : 0;
  if (Number.isFinite(rawDelay) && rawDelay > 0) {
    baseDelay = rawDelay;
  } else if (activeStreamMode === "hls") {
    baseDelay = 14;
  } else if (activeStreamMode === "aac" || activeStreamMode === "mp3") {
    baseDelay = 4.5;
  }
  let netDelay = baseDelay;
  if (
    snap &&
    snap.enabled &&
    Number(snap.stationSampleCount) > 0 &&
    snap.stationBiasSec !== null &&
    Number.isFinite(Number(snap.stationBiasSec))
  ) {
    netDelay = baseDelay - Number(snap.stationBiasSec);
  }
  return Math.round(Math.max(0, Math.min(45, netDelay)) * 10) / 10;
}

function getCurrentFipPlaybackDelaySec() {
  const audioEl = document.getElementById("fip-audio-element");
  const isPlaying = isFipAudioPlaying(audioEl);
  if (!isPlaying) return 0;
  let snap = null;
  if (window.SuperFipSyncEngine) {
    window.SuperFipSyncEngine.updateClock(fipHlsInstance, audioEl, fipActiveStreamMode);
    snap = window.SuperFipSyncEngine.getStatusSnapshot();
  }
  return computeEffectivePlaybackDelaySec(snap, isPlaying, fipActiveStreamMode);
}

function computePendingTransitionWaitSec(nextTrack, currentTrack, nowSec, netDelaySec) {
  if (!Number.isFinite(nowSec) || !Number.isFinite(netDelaySec) || netDelaySec <= 0.5) {
    return 0;
  }
  let targetWallSec = 0;
  if (Number(nextTrack && nextTrack.start) > 0) {
    targetWallSec = Number(nextTrack.start) + netDelaySec;
  } else if (Number(currentTrack && currentTrack.end) > 0) {
    targetWallSec = Number(currentTrack.end) + netDelaySec;
  } else {
    return 0;
  }
  const rawWait = (targetWallSec - 0.5) - nowSec;
  if (!Number.isFinite(rawWait) || rawWait < 1.5) return 0;
  const maxWait = Math.min(35, Math.max(netDelaySec + 4, 15));
  return Math.round(Math.min(rawWait, maxWait) * 10) / 10;
}

function clearPendingFipTrack() {
  fipPendingSeq += 1;
  if (fipPendingCommitTimer) {
    clearTimeout(fipPendingCommitTimer);
    fipPendingCommitTimer = null;
  }
  fipPendingNextTrack = null;
}

async function prefetchStagedFipTrack(pending) {
  if (!pending || !pending.track) return;
  const expectedSeq = pending.seq;
  try {
    const verdict = await classifyFipTrackWithGemini(pending.track);
    if (!fipPendingNextTrack || fipPendingNextTrack.seq !== expectedSeq) return;
    pending.prefetchedVerdict = verdict;
    if (verdict && verdict.isRap) {
      return;
    }
    const shouldAuto = fipLyricsSearchMode === "always" || isChansonGenre(verdict, pending.stationKey);
    if (!shouldAuto) {
      return;
    }
    const targetDurSec = (Number(pending.track.end) > Number(pending.track.start))
      ? Number(pending.track.end) - Number(pending.track.start)
      : 0;
    const data = await fetchLyricsFromLrclib(pending.track.artist, pending.track.title, targetDurSec);
    if (!fipPendingNextTrack || fipPendingNextTrack.seq !== expectedSeq) return;
    pending.prefetchedLyrics = data;
    pending.prefetchedLyricsDone = true;
  } catch (err) {
    console.warn("Pending track prefetch failed:", err);
  }
}

function stagePendingFipTrack(nextTrack, station, stationKey, waitSec) {
  if (!nextTrack || !station) return;
  const nextKey = getFipTrackCacheKey(nextTrack.artist, nextTrack.title);
  if (
    fipPendingNextTrack &&
    fipPendingNextTrack.trackKey === nextKey &&
    fipPendingNextTrack.stationKey === stationKey
  ) {
    return;
  }
  clearPendingFipTrack();
  clearFipAutoCheckTimer();
  const pendingSeq = ++fipPendingSeq;
  const waitMs = Math.max(500, Math.round(waitSec * 1000));
  const pending = {
    seq: pendingSeq,
    track: nextTrack,
    station,
    stationKey,
    trackKey: nextKey,
    commitAtMs: Date.now() + waitMs,
    prefetchedLyrics: null,
    prefetchedLyricsDone: false,
    prefetchedVerdict: null
  };
  fipPendingNextTrack = pending;
  prefetchStagedFipTrack(pending);
  fipPendingCommitTimer = setTimeout(() => {
    commitPendingFipTrack(pendingSeq);
  }, waitMs);
}

function commitPendingFipTrack(expectedSeq) {
  if (!fipPendingNextTrack || fipPendingNextTrack.seq !== expectedSeq) return;
  const pending = fipPendingNextTrack;
  fipPendingNextTrack = null;
  fipPendingCommitTimer = null;

  if (pending.stationKey !== currentStationKey) return;
  const audioEl = document.getElementById("fip-audio-element");
  if (!isFipAudioPlaying(audioEl)) return;

  const seq = ++fipCheckSequence;
  fipLastRenderedTrackKey = pending.trackKey;
  fipLastRenderedStationKey = pending.stationKey;
  fipBoundaryRetryCount = 0;
  renderFipTrackUI(pending.track, pending.station);
  seedFipPeekCacheFromTrack(pending.station.id, pending.track);
  evaluateAntiRapForTrack(pending.track, pending.stationKey, seq, {
    hasPrefetchedLyrics: pending.prefetchedLyricsDone,
    prefetchedLyrics: pending.prefetchedLyrics
  });
}

function scheduleNextFipCheck(trackEndTs) {
  clearFipAutoCheckTimer();
  const audioEl = document.getElementById("fip-audio-element");
  if (!isFipAudioPlaying(audioEl)) {
    return;
  }

  const nowTs = Math.floor(Date.now() / 1000);
  const netDelaySec = getCurrentFipPlaybackDelaySec();
  let delaySeconds = 10;
  if (trackEndTs) {
    const effectiveEndTs = trackEndTs + netDelaySec;
    const prefetchLead = netDelaySec >= 6 ? Math.min(8, Math.round(netDelaySec * 0.45)) : 0;
    const targetPollTs = effectiveEndTs - prefetchLead;
    if (targetPollTs > nowTs + 1) {
      delaySeconds = Math.max(2, Math.min(180, Math.ceil(targetPollTs - nowTs)));
      fipBoundaryRetryCount = 0;
    } else if (effectiveEndTs > nowTs + 1) {
      delaySeconds = Math.max(2, Math.min(6, Math.ceil((effectiveEndTs - nowTs) / 2)));
      fipBoundaryRetryCount = 0;
    } else {
      // API rollover lag past heard end: retry fast every 3s for up to 6 attempts, then 10s
      fipBoundaryRetryCount += 1;
      delaySeconds = fipBoundaryRetryCount <= 6 ? 3 : 10;
    }
  } else {
    fipBoundaryRetryCount += 1;
    delaySeconds = fipBoundaryRetryCount <= 6 ? 3 : 10;
  }

  fipAutoCheckTimer = setTimeout(() => {
    refreshFipLive(true);
  }, delaySeconds * 1000);
}

async function callGeminiQuickJson(apiKey, modelName, promptText, timeoutMs = 8000) {
  const cleanModel = modelName.replace(/^models\//, "");
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:generateContent?key=${apiKey}`;

  const generationConfig = {
    responseMimeType: "application/json",
    temperature: 0,
    maxOutputTokens: 64
  };
  // Disable thinking tokens on Gemini 2.5 Flash so trivial genre classification stays fast
  if (cleanModel.includes("2.5") && cleanModel.includes("flash")) {
    generationConfig.thinkingConfig = { thinkingBudget: 0 };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const startTime = performance.now();

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: promptText }] }],
        generationConfig
      })
    });
    const elapsed = Math.round(performance.now() - startTime);
    if (!response.ok) {
      console.warn(`[FIP Anti-Rap] ${cleanModel} HTTP ${response.status} in ${elapsed}ms`);
      return null;
    }
    const json = await response.json();
    const textContent = json.candidates?.[0]?.content?.parts?.[0]?.text;
    if (textContent) {
      console.log(`[FIP Anti-Rap] ${cleanModel} OK in ${elapsed}ms`);
      return { text: textContent.trim(), elapsedMs: elapsed, model: cleanModel };
    }
    return null;
  } catch (err) {
    console.warn(`[FIP Anti-Rap] ${cleanModel} failed:`, err.name === "AbortError" ? `timeout (${timeoutMs}ms)` : err);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function isChansonGenre(verdict, stationKey) {
  if (!verdict) return false;
  if (verdict.isChanson === true) return true;
  const g = (verdict.genre || "").toLowerCase();
  if (/chanson|vari[e\u00e9]t[e\u00e9]|french pop|nova chanson|singer-songwriter/.test(g)) return true;
  if (stationKey === "fip_sacre_francais" && !verdict.isRap) return true;
  return false;
}

function updateFipLyricsButtonVisibility(_show) {
  // Lyrics expand/collapse is unified in the Lyrics card header.
}

function updateFipLyricsOffsetLabel() {
  const label = document.getElementById("fip-lyrics-offset-label");
  if (label) {
    const sign = fipLyricsOffsetSec > 0 ? "+" : "";
    label.textContent = `${sign}${fipLyricsOffsetSec}s`;
    label.classList.toggle("is-offset", fipLyricsOffsetSec !== 0);
  }
}

function formatSyncSignedSec(val) {
  const num = Math.round((Number(val) || 0) * 2) / 2;
  const sign = num >= 0 ? "+" : "";
  return `${sign}${num % 1 === 0 ? num.toFixed(0) : num.toFixed(1)}s`;
}

function formatFipSyncStatusText(snap) {
  if (!snap || !snap.enabled) {
    return { text: i18nT("lyrics.syncStatusOff"), cls: "is-off", tip: i18nT("lyrics.syncStatusTipOff") };
  }
  const delayStr = `${Math.round(Number(snap.streamDelaySec) || 0)}s`;
  const clockStr = snap.clockSource === "hls_pdt" || snap.clockSource === "hls_latency"
    ? i18nT("lyrics.syncStatusHls", { delay: delayStr })
    : (snap.clockSource === "stream_est" ? i18nT("lyrics.syncStatusStream", { delay: delayStr }) : "HLS 0s");
  const hasBias = Number(snap.stationSampleCount) > 0 && snap.stationBiasSec !== null && Number.isFinite(Number(snap.stationBiasSec));
  const biasTipSuffix = hasBias
    ? `\n${i18nT("lyrics.syncStatusBiasTip", { bias: formatSyncSignedSec(snap.stationBiasSec), n: snap.stationSampleCount })}`
    : "";
  if (snap.lockedByUser) {
    return {
      text: i18nT("lyrics.syncStatusManual"),
      cls: "is-manual",
      tip: i18nT("lyrics.syncStatusTipManual", { clock: clockStr }) + biasTipSuffix
    };
  }
  const adjStr = formatSyncSignedSec(snap.autoAdjustSec);
  if (snap.stage === "vocal") {
    return { text: i18nT("lyrics.syncStatusVocal", { clock: clockStr, adj: adjStr }), cls: "is-locked", tip: i18nT("lyrics.autoSyncTitle") + biasTipSuffix };
  }
  if (snap.stage === "intro") {
    return { text: i18nT("lyrics.syncStatusIntro", { clock: clockStr, adj: adjStr }), cls: "is-locked", tip: i18nT("lyrics.autoSyncTitle") + biasTipSuffix };
  }
  if (snap.stage === "memo") {
    return { text: i18nT("lyrics.syncStatusMemo", { clock: clockStr, adj: adjStr }), cls: "", tip: i18nT("lyrics.autoSyncTitle") + biasTipSuffix };
  }
  if (snap.stage === "listening") {
    return { text: i18nT("lyrics.syncStatusListening", { clock: clockStr }), cls: "", tip: i18nT("lyrics.autoSyncTitle") + biasTipSuffix };
  }
  return { text: clockStr, cls: "", tip: i18nT("lyrics.autoSyncTitle") + biasTipSuffix };
}

function publishFipLyricsClockState(snap) {
  if (!snap) return;
  const roundedDelay = Math.round((Number(snap.streamDelaySec) || 0) * 2) / 2;
  const payload = {
    enabled: Boolean(snap.enabled),
    streamDelaySec: roundedDelay,
    autoAdjustSec: Number(snap.autoAdjustSec) || 0,
    clockSource: snap.clockSource || "wall",
    stage: snap.stage || "hls",
    detail: snap.detail || "",
    lockedByUser: Boolean(snap.lockedByUser),
    stationBiasSec: snap.stationBiasSec !== null && Number.isFinite(Number(snap.stationBiasSec))
      ? Number(snap.stationBiasSec)
      : null,
    stationSampleCount: Number(snap.stationSampleCount) || 0,
    stationManualCount: Number(snap.stationManualCount) || 0,
    stationAutoCount: Number(snap.stationAutoCount) || 0
  };
  const json = JSON.stringify(payload);
  if (json === fipLastPublishedClockJson) return;
  fipLastPublishedClockJson = json;
  chrome.storage.local.set({ fipLyricsClockState: payload });
}

function updateFipLyricsAutoSyncUI() {
  const btn = document.getElementById("fip-lyrics-autosync-btn");
  const statusEl = document.getElementById("fip-lyrics-sync-status");
  const biasResetBtn = document.getElementById("fip-lyrics-bias-reset-btn");
  const snap = window.SuperFipSyncEngine
    ? window.SuperFipSyncEngine.getStatusSnapshot()
    : {
      enabled: fipLyricsAutoSyncEnabled,
      streamDelaySec: 0,
      autoAdjustSec: 0,
      clockSource: "wall",
      stage: fipLyricsAutoSyncEnabled ? "hls" : "off",
      detail: "",
      lockedByUser: false,
      stationBiasSec: null,
      stationSampleCount: 0,
      stationManualCount: 0,
      stationAutoCount: 0
    };

  if (btn) {
    btn.classList.toggle("is-active", Boolean(snap.enabled));
    btn.setAttribute("aria-pressed", snap.enabled ? "true" : "false");
  }
  if (statusEl) {
    const info = formatFipSyncStatusText(snap);
    statusEl.classList.remove("d-none", "is-locked", "is-manual", "is-off");
    if (info.cls) statusEl.classList.add(info.cls);
    statusEl.textContent = info.text;
    statusEl.title = info.tip;
  }
  if (biasResetBtn) {
    const showBiasReset = Boolean(
      snap.enabled &&
      Number(snap.stationSampleCount) > 0 &&
      snap.stationBiasSec !== null &&
      Number.isFinite(Number(snap.stationBiasSec))
    );
    biasResetBtn.classList.toggle("d-none", !showBiasReset);
    if (showBiasReset) {
      const biasStr = formatSyncSignedSec(snap.stationBiasSec);
      biasResetBtn.textContent = `\u21ba ${i18nT("lyrics.resetBiasBtn", { bias: biasStr })}`;
      biasResetBtn.title = i18nT("lyrics.resetBiasTitle", {
        bias: biasStr,
        n: snap.stationSampleCount,
        manual: snap.stationManualCount || 0,
        auto: snap.stationAutoCount || 0
      });
    }
  }
  publishFipLyricsClockState(snap);
}

function getFipLyricsRealElapsedSec() {
  const audioEl = document.getElementById("fip-audio-element");
  const nowSec = Date.now() / 1000;
  if (window.SuperFipSyncEngine) {
    window.SuperFipSyncEngine.updateClock(fipHlsInstance, audioEl, fipActiveStreamMode);
    return window.SuperFipSyncEngine.getEffectiveTimes(nowSec, fipLyricsTrackStartTs);
  }
  return {
    streamDelaySec: 0,
    autoAdjustSec: 0,
    tReal: fipLyricsTrackStartTs > 0 ? nowSec - fipLyricsTrackStartTs : 0
  };
}

function clearFipManualOffsetSaveTimer() {
  if (fipManualOffsetSaveTimer) {
    clearTimeout(fipManualOffsetSaveTimer);
    fipManualOffsetSaveTimer = null;
  }
}

function scheduleFipManualOffsetSave(residualSec, speedRate = 1.0) {
  clearFipManualOffsetSaveTimer();
  const trackKeyAtClick = fipLyricsCurrentTrackKey;
  fipManualOffsetSaveTimer = setTimeout(() => {
    fipManualOffsetSaveTimer = null;
    if (!trackKeyAtClick || fipLyricsCurrentTrackKey !== trackKeyAtClick) return;
    if (window.SuperFipSyncEngine) {
      window.SuperFipSyncEngine.lockManualOverride(true, residualSec, { speedRate });
    }
  }, 5000);
}

function applyManualLyricsNudge(deltaSec) {
  let absorbedAuto = 0;
  if (window.SuperFipSyncEngine) {
    const snap = window.SuperFipSyncEngine.getStatusSnapshot();
    if (snap.enabled && !snap.lockedByUser) {
      absorbedAuto = Number(snap.autoAdjustSec) || 0;
    }
  }
  const nextOffset = fipLyricsOffsetSec + Math.round(absorbedAuto) + deltaSec;
  setFipLyricsOffset(nextOffset);
  if (window.SuperFipSyncEngine) {
    window.SuperFipSyncEngine.lockManualOverride(false, 0);
  }
  scheduleFipManualOffsetSave(fipLyricsOffsetSec, fipLyricsSpeedRate);
  updateFipLyricsAutoSyncUI();
}

function updateFipLyricsSpeedLabel() {
  const label = document.getElementById("fip-lyrics-speed-label");
  const statusEl = document.getElementById("fip-lyrics-tap-status");
  const tapBtn = document.getElementById("fip-lyrics-tap-btn");
  const pct = Math.round(fipLyricsSpeedRate * 100);
  if (label) {
    label.textContent = `${pct}%`;
    label.classList.toggle("is-offset", pct !== 100);
  }
  if (tapBtn) {
    tapBtn.classList.toggle("is-active", fipLyricsTapMode);
  }
  const bodyEl = document.getElementById("fip-lyrics-body");
  if (bodyEl) {
    bodyEl.classList.toggle("is-tap-sync-mode", fipLyricsTapMode);
  }
  if (statusEl) {
    const n = fipLyricsTapPoints.length;
    statusEl.classList.toggle("d-none", !fipLyricsTapMode && n === 0);
    statusEl.textContent = n === 1 ? i18nT("lyrics.ptsSingular") : i18nT("lyrics.ptsPlural", { n });
  }
}

function computeLyricsCalibration(points, fallbackRate = 1.0) {
  const clampRate = (r) => Math.max(0.7, Math.min(1.4, Math.round(r * 1000) / 1000));
  const clampOffset = (o) => Math.max(-120, Math.min(120, Math.round(o)));

  if (!Array.isArray(points) || points.length === 0) {
    return { rate: clampRate(fallbackRate), offset: 0, usedRegression: false };
  }
  if (points.length === 1) {
    const r = clampRate(fallbackRate);
    const p = points[0];
    return { rate: r, offset: clampOffset(p.tLyric - r * p.tReal), usedRegression: false };
  }

  let minReal = Infinity;
  let maxReal = -Infinity;
  let minLyric = Infinity;
  let maxLyric = -Infinity;
  let sumX = 0;
  let sumY = 0;
  for (const p of points) {
    if (p.tReal < minReal) minReal = p.tReal;
    if (p.tReal > maxReal) maxReal = p.tReal;
    if (p.tLyric < minLyric) minLyric = p.tLyric;
    if (p.tLyric > maxLyric) maxLyric = p.tLyric;
    sumX += p.tReal;
    sumY += p.tLyric;
  }

  if (maxReal - minReal < 4 || maxLyric - minLyric < 3) {
    const r = clampRate(fallbackRate);
    const last = points[points.length - 1];
    return { rate: r, offset: clampOffset(last.tLyric - r * last.tReal), usedRegression: false };
  }

  const n = points.length;
  const meanX = sumX / n;
  const meanY = sumY / n;
  let num = 0;
  let den = 0;
  for (const p of points) {
    const dx = p.tReal - meanX;
    num += dx * (p.tLyric - meanY);
    den += dx * dx;
  }
  if (den <= 0.0001) {
    const r = clampRate(fallbackRate);
    const last = points[points.length - 1];
    return { rate: r, offset: clampOffset(last.tLyric - r * last.tReal), usedRegression: false };
  }

  const rawRate = num / den;
  const rate = clampRate(rawRate);
  const offset = clampOffset(meanY - rate * meanX);
  return { rate, offset, usedRegression: true };
}

function setFipLyricsSpeedRate(nextRate, clearPoints = true) {
  const clamped = Math.max(0.7, Math.min(1.4, Math.round(Number(nextRate) * 100) / 100));
  fipLyricsSpeedRate = Number.isFinite(clamped) ? clamped : 1.0;
  if (clearPoints) {
    fipLyricsTapPoints = [];
    const bodyEl = document.getElementById("fip-lyrics-body");
    if (bodyEl) {
      bodyEl.querySelectorAll(".is-tap-anchor").forEach((el) => el.classList.remove("is-tap-anchor"));
    }
  }
  updateFipLyricsSpeedLabel();
  chrome.storage.local.set({ fipLyricsSpeedRate });
  updateFipLyricsHighlight();
}

function resetFipLyricsTiming() {
  clearFipManualOffsetSaveTimer();
  fipLyricsOffsetSec = 0;
  fipLyricsSpeedRate = 1.0;
  fipLyricsTapMode = true;
  fipLyricsTapPoints = [];
  updateFipLyricsOffsetLabel();
  updateFipLyricsSpeedLabel();
  chrome.storage.local.set({ fipLyricsOffsetSec: 0, fipLyricsSpeedRate: 1.0 });
}

function setFipLyricsOffset(nextSec) {
  const clamped = Math.max(-60, Math.min(60, Math.round(Number(nextSec) || 0)));
  fipLyricsOffsetSec = clamped;
  updateFipLyricsOffsetLabel();
  chrome.storage.local.set({ fipLyricsOffsetSec });
  updateFipLyricsHighlight();
}

function stopFipLyricsSync() {
  if (fipLyricsSyncInterval) {
    clearInterval(fipLyricsSyncInterval);
    fipLyricsSyncInterval = null;
  }
}

function updateFipLyricsToggleLabel() {
  const collapseBtn = document.getElementById("fip-lyrics-collapse-btn");
  const collapseBody = document.getElementById("fip-lyrics-collapse-body");
  if (!collapseBtn) return;
  const isOpen = Boolean(collapseBody && !collapseBody.classList.contains("d-none"));
  collapseBtn.classList.toggle("is-collapsed", !isOpen);
  collapseBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
}

function clampFipSidebarWidth(widthPx) {
  const num = Number(widthPx);
  if (!Number.isFinite(num)) return FIP_LYRICS_SIDEBAR_DEFAULT_WIDTH;
  return Math.max(FIP_LYRICS_SIDEBAR_MIN_WIDTH, Math.min(FIP_LYRICS_SIDEBAR_MAX_WIDTH, Math.round(num)));
}

function applyFipSidebarWidth(widthPx, updatePreferred = true) {
  const clamped = clampFipSidebarWidth(widthPx);
  const workspace = document.getElementById("app-workspace");
  const sidebar = document.getElementById("fip-lyrics-sidebar");
  const wsWidth = workspace ? workspace.getBoundingClientRect().width : 0;
  const availableWidth = wsWidth > 0 ? wsWidth : Math.min(window.innerWidth, 1840);
  const maxByWorkspace = window.innerWidth >= FIP_LYRICS_SIDEBAR_BREAKPOINT
    ? Math.max(FIP_LYRICS_SIDEBAR_MIN_WIDTH, Math.round(availableWidth - FIP_MAIN_PANEL_MIN_WIDTH - FIP_SPLITTER_WIDTH))
    : clamped;
  const effective = Math.min(clamped, maxByWorkspace);
  if (updatePreferred) {
    fipLyricsSidebarWidth = effective;
  }
  if (workspace) {
    workspace.style.setProperty("--lyrics-sidebar-width", `${effective}px`);
  }
  if (sidebar) {
    sidebar.style.setProperty("--lyrics-sidebar-width", `${effective}px`);
  }
  return effective;
}

function updateFipLyricsSidebarTrackMeta(track) {
  const titleEl = document.getElementById("fip-lyrics-sidebar-title");
  const artistEl = document.getElementById("fip-lyrics-sidebar-artist");
  if (!titleEl || !artistEl) return;
  if (track && (track.title || track.artist)) {
    titleEl.textContent = track.title || i18nT("deck.unknownTrack");
    artistEl.textContent = track.artist || "";
  } else {
    titleEl.textContent = i18nT("lyrics.noTrackLoaded");
    artistEl.textContent = i18nT("lyrics.pressPlaySuperFip");
  }
}

function renderDockedLyricsPlaceholder(reason) {
  const collapseBody = document.getElementById("fip-lyrics-collapse-body");
  const toolbar = document.getElementById("fip-lyrics-toolbar");
  const bodyEl = document.getElementById("fip-lyrics-body");
  if (!collapseBody || !bodyEl) return;

  collapseBody.classList.remove("d-none");
  if (toolbar) toolbar.classList.add("d-none");
  bodyEl.classList.add("fip-lyrics-compact");
  updateFipLyricsSidebarTrackMeta(currentFipTrack);

  const message = reason || (
    currentFipTrack
      ? i18nT("lyrics.notLoadedTrack")
      : i18nT("lyrics.waitingTrack")
  );

  bodyEl.innerHTML = "";
  const row = document.createElement("div");
  row.className = "fip-lyrics-empty-row flex-column align-items-start gap-2";
  const msgSpan = document.createElement("span");
  msgSpan.textContent = message;
  row.appendChild(msgSpan);

  if (currentFipTrack) {
    const searchBtn = document.createElement("button");
    searchBtn.type = "button";
    searchBtn.id = "fip-lyrics-manual-search-btn";
    searchBtn.className = "btn btn-sm fip-btn fip-btn-primary py-1 px-2";
    searchBtn.textContent = i18nT("lyrics.searchNow");
    searchBtn.addEventListener("click", () => {
      if (currentFipTrack) {
        openFipLyricsForTrack(currentFipTrack);
      }
    });
    row.appendChild(searchBtn);
  }
  bodyEl.appendChild(row);
  updateFipLyricsToggleLabel();
}

let fipLyricsPoppedOut = false;
let fipLyricsPrePopoutMode = "inline";

function closeLyricsPopoutWindowIfOpen() {
  if (fipLyricsPopoutWindowId !== null && chrome.windows && typeof chrome.windows.remove === "function") {
    const wid = fipLyricsPopoutWindowId;
    fipLyricsPopoutWindowId = null;
    chrome.windows.remove(wid).catch(() => {});
  } else {
    fipLyricsPopoutWindowId = null;
  }
  fipLyricsPoppedOut = false;
}

function syncFipLyricsPlacementUI() {
  const isDocked = !fipLyricsPoppedOut && isFipLyricsEffectivelyDocked(fipLyricsDockMode);
  const mode = fipLyricsDockMode;
  const dockLeftBtn = document.getElementById("fip-lyrics-dock-left-btn");
  const dockRightBtn = document.getElementById("fip-lyrics-dock-right-btn");
  const undockBtn = document.getElementById("fip-lyrics-undock-btn");
  const popoutBtn = document.getElementById("fip-lyrics-popout-btn");
  const poppedBadge = document.getElementById("fip-lyrics-popped-badge");

  if (undockBtn) {
    const active = !fipLyricsPoppedOut && !isDocked;
    undockBtn.classList.toggle("is-active", active);
    undockBtn.setAttribute("aria-pressed", active ? "true" : "false");
  }
  if (dockLeftBtn) {
    const active = !fipLyricsPoppedOut && isDocked && mode === "left";
    dockLeftBtn.classList.toggle("is-active", active);
    dockLeftBtn.setAttribute("aria-pressed", active ? "true" : "false");
  }
  if (dockRightBtn) {
    const active = !fipLyricsPoppedOut && isDocked && mode === "right";
    dockRightBtn.classList.toggle("is-active", active);
    dockRightBtn.setAttribute("aria-pressed", active ? "true" : "false");
  }
  if (popoutBtn) {
    popoutBtn.classList.toggle("is-active", fipLyricsPoppedOut);
    popoutBtn.setAttribute("aria-pressed", fipLyricsPoppedOut ? "true" : "false");
    popoutBtn.title = i18nT(fipLyricsPoppedOut ? "lyrics.popOutActiveTitle" : "lyrics.popOutTitle");
  }
  if (poppedBadge) {
    poppedBadge.classList.toggle("d-none", !fipLyricsPoppedOut);
  }
}

function setFipLyricsDockMode(nextMode, options = {}) {
  if (!options.keepPopoutOpen && fipLyricsPoppedOut) {
    closeLyricsPopoutWindowIfOpen();
  }

  const mode = nextMode === "left" || nextMode === "right" ? nextMode : "inline";
  const isDocked = isFipLyricsEffectivelyDocked(mode);
  const effectiveMode = isDocked ? mode : "inline";

  const workspace = document.getElementById("app-workspace");
  const splitter = document.getElementById("fip-lyrics-splitter");
  const sidebar = document.getElementById("fip-lyrics-sidebar");
  const lyricsCard = document.getElementById("fip-lyrics-card");
  const saveCard = document.getElementById("fip-save-card");
  const collapseBody = document.getElementById("fip-lyrics-collapse-body");
  const collapseBtn = document.getElementById("fip-lyrics-collapse-btn");
  const stripe = lyricsCard ? lyricsCard.querySelector(".fip-lyrics-sidebar-stripe") : null;
  const trackMeta = document.getElementById("fip-lyrics-sidebar-track");

  fipLyricsDockMode = mode;
  fipLyricsEffectiveDocked = isDocked;

  if (workspace) {
    workspace.setAttribute("data-lyrics-dock", effectiveMode);
  }
  document.body.classList.toggle("lyrics-docked", isDocked);

  if (splitter) splitter.classList.toggle("d-none", !isDocked);
  if (sidebar) sidebar.classList.toggle("d-none", !isDocked);
  if (stripe) stripe.classList.toggle("d-none", !isDocked);
  if (trackMeta) trackMeta.classList.toggle("d-none", !isDocked);
  if (collapseBtn) collapseBtn.classList.toggle("d-none", isDocked);

  syncFipLyricsPlacementUI();

  if (lyricsCard) {
    if (isDocked && sidebar) {
      if (lyricsCard.parentElement !== sidebar) {
        sidebar.appendChild(lyricsCard);
      }
    } else if (saveCard && saveCard.parentNode) {
      if (lyricsCard.parentNode !== saveCard.parentNode || lyricsCard.nextElementSibling !== saveCard) {
        saveCard.parentNode.insertBefore(lyricsCard, saveCard);
      }
    }
  }

  applyFipSidebarWidth(fipLyricsSidebarWidth, false);

  if (isDocked) {
    if (collapseBody) collapseBody.classList.remove("d-none");
    updateFipLyricsSidebarTrackMeta(currentFipTrack);
    const curKey = currentFipTrack ? getFipTrackCacheKey(currentFipTrack.artist, currentFipTrack.title) : "";
    const hasMatchingState = Boolean(fipLastLyricsRenderData && fipLyricsCurrentTrackKey === curKey);
    const isLoadingCurrent = Boolean(curKey && fipLyricsLoadingTrackKey === curKey);

    if (options.ensureLoaded !== false) {
      if (hasMatchingState) {
        renderInlineLyricsFromState(fipLastLyricsRenderData);
      } else if (!isLoadingCurrent && currentFipTrack && options.triggerFetch) {
        openFipLyricsForTrack(currentFipTrack);
      } else if (!isLoadingCurrent) {
        renderDockedLyricsPlaceholder();
      }
    } else if (!hasMatchingState && !isLoadingCurrent) {
      renderDockedLyricsPlaceholder();
    }
  } else {
    const curKey = currentFipTrack ? getFipTrackCacheKey(currentFipTrack.artist, currentFipTrack.title) : "";
    const hasMatchingState = Boolean(fipLastLyricsRenderData && fipLyricsCurrentTrackKey === curKey);
    if (options.collapseInline || !hasMatchingState) {
      closeFipLyricsCard();
    } else {
      if (collapseBody) collapseBody.classList.remove("d-none");
      updateFipLyricsToggleLabel();
    }
  }

  if (options.persist !== false) {
    chrome.storage.local.set({ fipLyricsDockMode: mode });
  }
}

function setupFipLyricsSplitter() {
  const splitter = document.getElementById("fip-lyrics-splitter");
  if (!splitter) return;

  splitter.addEventListener("dblclick", () => {
    const resetWidth = applyFipSidebarWidth(FIP_LYRICS_SIDEBAR_DEFAULT_WIDTH, true);
    chrome.storage.local.set({ fipLyricsSidebarWidth: resetWidth });
  });

  splitter.addEventListener("mousedown", (e) => {
    if (e.button !== 0 || !isFipLyricsEffectivelyDocked()) return;
    e.preventDefault();

    const sidebar = document.getElementById("fip-lyrics-sidebar");
    const startX = e.clientX;
    const startWidth = sidebar ? sidebar.getBoundingClientRect().width : fipLyricsSidebarWidth;
    const dockSide = fipLyricsDockMode;

    document.body.classList.add("is-resizing-sidebar");
    splitter.classList.add("is-dragging");

    const onMouseMove = (moveEvent) => {
      const dx = moveEvent.clientX - startX;
      const nextWidth = dockSide === "left" ? startWidth + dx : startWidth - dx;
      applyFipSidebarWidth(nextWidth, true);
    };

    const onMouseUp = () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
      document.body.classList.remove("is-resizing-sidebar");
      splitter.classList.remove("is-dragging");
      chrome.storage.local.set({ fipLyricsSidebarWidth });
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  });

  window.addEventListener("resize", () => {
    if (fipLyricsDockMode === "inline") return;
    const shouldBeDocked = isFipLyricsEffectivelyDocked();
    if (shouldBeDocked !== fipLyricsEffectiveDocked) {
      setFipLyricsDockMode(fipLyricsDockMode, {
        persist: false,
        ensureLoaded: false
      });
    } else if (shouldBeDocked) {
      applyFipSidebarWidth(fipLyricsSidebarWidth, false);
    }
  });
}

function closeFipLyricsCard(reason = "") {
  stopFipLyricsSync();
  if (isFipLyricsEffectivelyDocked()) {
    renderDockedLyricsPlaceholder(reason);
    return;
  }
  const collapseBody = document.getElementById("fip-lyrics-collapse-body");
  if (collapseBody) collapseBody.classList.add("d-none");
  updateFipLyricsToggleLabel();
}

let fipLyricsPopoutWindowId = null;
let fipPinnedCopyCount = 0;

function computeLyricsSideWindowBounds(popWidth, popHeight, cascadeOffset = 0) {
  const availLeft = typeof window.screen.availLeft === "number" ? window.screen.availLeft : 0;
  const availWidth = typeof window.screen.availWidth === "number" ? window.screen.availWidth : 1920;
  const rightCandidate = window.screenX + window.outerWidth + 12;
  let left = rightCandidate;
  if (rightCandidate + popWidth > availLeft + availWidth) {
    left = Math.max(availLeft, window.screenX - popWidth - 12);
  }
  const top = Math.max(0, window.screenY + cascadeOffset);
  return {
    left: Math.round(left + cascadeOffset),
    top: Math.round(top)
  };
}

function flashPinCopyFeedback(btnEl) {
  if (!btnEl) return;
  btnEl.textContent = i18nT("lyrics.pinnedCopy");
  btnEl.classList.add("fip-btn-primary");
  clearTimeout(btnEl._pinFlashTimer);
  btnEl._pinFlashTimer = setTimeout(() => {
    btnEl.textContent = i18nT("lyrics.pinCopy");
    btnEl.classList.remove("fip-btn-primary");
  }, 1300);
}

async function openLyricsPopoutWindow() {
  if (fipLyricsPopoutWindowId !== null) {
    try {
      await chrome.windows.update(fipLyricsPopoutWindowId, { focused: true });
      fipLyricsPoppedOut = true;
      syncFipLyricsPlacementUI();
      return;
    } catch (_err) {
      fipLyricsPopoutWindowId = null;
      fipLyricsPoppedOut = false;
    }
  }

  fipLyricsPrePopoutMode = fipLyricsDockMode;
  const popWidth = 460;
  const popHeight = Math.min(720, Math.max(520, Math.round(window.outerHeight || 640)));
  const pos = computeLyricsSideWindowBounds(popWidth, popHeight, 0);

  // Move main view to collapsed inline while detached, preserving saved dock preference
  setFipLyricsDockMode("inline", {
    persist: false,
    collapseInline: true,
    keepPopoutOpen: true
  });

  try {
    const created = await chrome.windows.create({
      url: chrome.runtime.getURL("lyrics.html"),
      type: "popup",
      width: popWidth,
      height: popHeight,
      left: pos.left,
      top: pos.top
    });
    if (created && created.id !== undefined) {
      fipLyricsPopoutWindowId = created.id;
    }
    fipLyricsPoppedOut = true;
    syncFipLyricsPlacementUI();
  } catch (_err) {
    fipLyricsPoppedOut = false;
    fipLyricsPopoutWindowId = null;
    setFipLyricsDockMode(fipLyricsPrePopoutMode, {
      persist: false,
      ensureLoaded: true
    });
    alert(i18nT("pop.popupBlocked"));
  }
}

function buildLyricsSnapshotFromRenderData(state) {
  if (!state) return null;
  const lines = state.isSynced
    ? (state.syncedLines || []).map((l) => l.text || "\u266a")
    : (state.plainLines || []);
  const plainText = typeof state.plainText === "string" ? state.plainText : lines.join("\n");
  if (!plainText.trim()) return null;

  const title = (state.track && state.track.title) || state.title || "Lyrics";
  const artist = (state.track && state.track.artist) || state.artist || "";
  const album = (state.track && state.track.album) || state.album || "";
  const year = (state.track && state.track.year) || state.year || "";
  const genre = (state.track && state.track.genre) || state.genre || "";
  const activeSt = (typeof getActiveStation === "function") ? getActiveStation() : null;
  const stationName = (state.track && state.track.origin) || state.stationName || (activeSt && activeSt.name) || "FIP";
  const trackStartSec = state.track && Number(state.track.start) > 0 ? Number(state.track.start) : 0;
  const broadcastAt = trackStartSec > 0 ? trackStartSec * 1000 : (Number(state.broadcastAt) || Number(state.playedAt) || Date.now());
  const trackKey = state.trackKey || getFipTrackCacheKey(artist, title);

  return {
    trackKey,
    playedAt: Number(state.playedAt) || Date.now(),
    broadcastAt,
    stationName,
    album,
    year,
    genre,
    title,
    artist,
    modeLabel: state.modeLabel || "",
    plainText,
    lang: state.lang || "unknown",
    canTranslate: Boolean(state.canTranslate),
    targetLang: state.targetLang || "",
    translateLabel: state.translateLabel || "",
    isEnglish: state.lang === "en",
    translations: Array.isArray(state.translations) ? state.translations.slice() : [],
    translateEnabled: typeof state.translateEnabled === "boolean"
      ? state.translateEnabled
      : isTranslationEnabledForState(state)
  };
}

function formatHistoryTime(tsMs) {
  const numeric = Number(tsMs);
  if (!Number.isFinite(numeric) || numeric <= 0) return "";
  const d = new Date(numeric);
  if (Number.isNaN(d.getTime())) return "";
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const timeStr = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const sameDay = d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
  if (sameDay) return timeStr;
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)} ${timeStr}`;
}

function hasCachedTranslation(entry) {
  return Boolean(
    entry &&
    Array.isArray(entry.translations) &&
    entry.translations.some((t) => String(t || "").trim().length > 0)
  );
}

async function persistFipPlayHistory() {
  if (fipPlayHistory.length > FIP_PLAY_HISTORY_LIMIT) {
    fipPlayHistory = fipPlayHistory.slice(0, FIP_PLAY_HISTORY_LIMIT);
  }
  await chrome.storage.local.set({ fipPlayHistory });
}

async function persistFipLyricsCache() {
  const keys = Object.keys(fipLyricsCache);
  if (keys.length > FIP_LYRICS_CACHE_LIMIT) {
    keys.sort((a, b) => Number((fipLyricsCache[a] && fipLyricsCache[a].cachedAt) || 0) - Number((fipLyricsCache[b] && fipLyricsCache[b].cachedAt) || 0));
    const toRemove = keys.slice(0, keys.length - FIP_LYRICS_CACHE_LIMIT);
    toRemove.forEach((k) => {
      delete fipLyricsCache[k];
    });
  }
  await chrome.storage.local.set({ fipLyricsCache });
}

async function loadFipPlayHistoryAndLyricsCache() {
  const res = await chrome.storage.local.get({ fipPlayHistory: [], fipLyricsCache: {} });
  const rawHist = Array.isArray(res.fipPlayHistory) ? res.fipPlayHistory : [];
  fipPlayHistory = rawHist
    .filter((entry) => entry && entry.trackKey && entry.title)
    .slice(0, FIP_PLAY_HISTORY_LIMIT);
  fipLyricsCache = (res.fipLyricsCache && typeof res.fipLyricsCache === "object" && !Array.isArray(res.fipLyricsCache))
    ? res.fipLyricsCache
    : {};
  renderFipPlayHistoryList();
}

function recordFipPlayHistoryTrack(track, station) {
  if (!track || (!track.title && !track.artist)) return;
  if (track.title === "Unknown Track" && track.artist === "Unknown Artist") return;

  const trackKey = getFipTrackCacheKey(track.artist, track.title);
  if (!trackKey || trackKey === "::") return;

  const nowMs = Date.now();
  const stationKey = (station && station.id) || currentStationKey;
  const stationName = (station && station.name) || track.origin || "FIP";
  const broadcastAt = Number(track.start) > 0 ? Number(track.start) * 1000 : nowMs;
  const cachedLyrics = fipLyricsCache[trackKey];
  const initialLyricsStatus = cachedLyrics ? "cached" : "not_checked";
  const initialHasTrans = hasCachedTranslation(cachedLyrics);

  const recentWindowMs = 15 * 60 * 1000;
  const existingIdx = fipPlayHistory.findIndex((item) => {
    if (!item || item.trackKey !== trackKey) return false;
    if (fipPlayHistory[0] === item) return true;
    return Math.abs(nowMs - Number(item.broadcastAt || item.recordedAt || 0)) < recentWindowMs;
  });

  if (existingIdx >= 0) {
    const prev = fipPlayHistory[existingIdx];
    const merged = {
      ...prev,
      title: track.title || prev.title,
      artist: track.artist || prev.artist,
      album: track.album || prev.album || "",
      year: track.year || prev.year || "",
      coverUrl: track.coverUrl || prev.coverUrl || "./icons/superfip-logo.svg",
      stationKey,
      stationName,
      broadcastAt: Number(track.start) > 0 ? Number(track.start) * 1000 : (prev.broadcastAt || nowMs),
      recordedAt: nowMs,
      genre: track.genre || prev.genre || "",
      isRap: typeof prev.isRap === "boolean" ? prev.isRap : false,
      lyricsStatus: cachedLyrics ? "cached" : (prev.lyricsStatus || "not_checked"),
      hasTranslation: initialHasTrans || Boolean(prev.hasTranslation)
    };
    fipPlayHistory.splice(existingIdx, 1);
    fipPlayHistory.unshift(merged);
  } else {
    fipPlayHistory.unshift({
      trackKey,
      title: track.title || "Untitled",
      artist: track.artist || "",
      album: track.album || "",
      year: track.year || "",
      coverUrl: track.coverUrl || "./icons/superfip-logo.svg",
      stationKey,
      stationName,
      broadcastAt,
      recordedAt: nowMs,
      genre: track.genre || "",
      isRap: false,
      lyricsStatus: initialLyricsStatus,
      hasTranslation: initialHasTrans
    });
  }

  if (fipPlayHistory.length > FIP_PLAY_HISTORY_LIMIT) {
    fipPlayHistory = fipPlayHistory.slice(0, FIP_PLAY_HISTORY_LIMIT);
  }
  renderFipPlayHistoryList();
  persistFipPlayHistory();
}

function updateFipPlayHistoryGenre(trackKey, verdict) {
  if (!trackKey || !verdict || verdict.error) return;
  let changed = false;
  for (let i = 0; i < fipPlayHistory.length; i++) {
    const item = fipPlayHistory[i];
    if (item && item.trackKey === trackKey) {
      item.genre = String(verdict.genre || item.genre || "").slice(0, 40);
      item.isRap = Boolean(verdict.isRap);
      changed = true;
    }
  }
  if (changed) {
    renderFipPlayHistoryList();
    persistFipPlayHistory();
  }
}

async function saveFipLyricsCacheAndMarkHistory(renderData) {
  const entry = buildLyricsSnapshotFromRenderData(renderData);
  if (!entry || !entry.trackKey || entry.trackKey === "::") return;

  const prev = fipLyricsCache[entry.trackKey];
  if (
    prev &&
    entry.translations.length === 0 &&
    Array.isArray(prev.translations) &&
    prev.translations.length > 0 &&
    (!prev.targetLang || !entry.targetLang || prev.targetLang === entry.targetLang)
  ) {
    entry.translations = prev.translations.slice();
  }
  entry.cachedAt = Date.now();
  fipLyricsCache[entry.trackKey] = entry;
  const hasTrans = hasCachedTranslation(entry);

  for (let i = 0; i < fipPlayHistory.length; i++) {
    const item = fipPlayHistory[i];
    if (item && item.trackKey === entry.trackKey) {
      item.lyricsStatus = "cached";
      item.hasTranslation = hasTrans;
      if (entry.genre && !item.genre) item.genre = entry.genre;
    }
  }

  renderFipPlayHistoryList();
  await Promise.all([persistFipLyricsCache(), persistFipPlayHistory()]);
}

function markFipPlayHistoryLyricsNotFound(trackKey) {
  if (!trackKey || fipLyricsCache[trackKey]) return;
  let changed = false;
  for (let i = 0; i < fipPlayHistory.length; i++) {
    const item = fipPlayHistory[i];
    if (item && item.trackKey === trackKey && item.lyricsStatus !== "cached") {
      item.lyricsStatus = "not_found";
      changed = true;
    }
  }
  if (changed) {
    renderFipPlayHistoryList();
    persistFipPlayHistory();
  }
}

function renderFipPlayHistoryList() {
  const badge = document.getElementById("fip-history-count-badge");
  const listEl = document.getElementById("fip-history-list");
  const emptyEl = document.getElementById("fip-history-empty");
  if (badge) {
    badge.textContent = String(fipPlayHistory.length);
  }
  if (!listEl) return;

  const query = fipHistoryFilterText.trim().toLowerCase();
  const filtered = fipPlayHistory.filter((item) => {
    if (fipHistoryLyricsOnly && item.lyricsStatus !== "cached") return false;
    if (!query) return true;
    const haystack = [item.title, item.artist, item.genre, item.stationName].join(" ").toLowerCase();
    return haystack.includes(query);
  });

  listEl.innerHTML = "";
  if (emptyEl) {
    emptyEl.classList.toggle("d-none", filtered.length > 0);
    emptyEl.textContent = fipPlayHistory.length === 0
      ? i18nT("hist.emptyNoTracks")
      : i18nT("hist.emptyNoMatch");
  }

  filtered.forEach((item) => {
    const row = document.createElement("div");
    row.className = "fip-history-row";

    const cover = document.createElement("img");
    cover.className = "fip-history-cover";
    cover.loading = "lazy";
    cover.alt = item.title || "Cover";
    cover.src = item.coverUrl || "./icons/superfip-logo.svg";
    cover.onerror = () => {
      cover.onerror = null;
      cover.src = "./icons/superfip-logo.svg";
    };

    const main = document.createElement("div");
    main.className = "fip-history-main";

    const titleLine = document.createElement("div");
    titleLine.className = "fip-history-title-line";
    titleLine.textContent = item.title || i18nT("hist.untitled");
    if (item.artist) {
      const sep = document.createElement("span");
      sep.className = "fip-history-artist";
      sep.textContent = " - " + item.artist;
      titleLine.appendChild(sep);
    }
    titleLine.title = [item.title, item.artist].filter(Boolean).join(" - ");

    const metaRow = document.createElement("div");
    metaRow.className = "fip-history-meta-row";

    const timeStation = document.createElement("span");
    const tsLabel = formatHistoryTime(item.broadcastAt || item.recordedAt);
    timeStation.textContent = [tsLabel, item.stationName || "FIP"].filter(Boolean).join(" \u00b7 ");
    metaRow.appendChild(timeStation);

    const genreChip = document.createElement("span");
    if (item.genre) {
      genreChip.className = `fip-history-chip ${item.isRap ? "is-rap" : "is-genre"}`;
      genreChip.textContent = item.isRap ? `\ud83e\udd22 ${item.genre}` : item.genre;
    } else {
      genreChip.className = "fip-history-chip";
      genreChip.textContent = i18nT("hist.genreDash");
    }
    metaRow.appendChild(genreChip);

    const lyricsChip = document.createElement("span");
    if (item.lyricsStatus === "cached") {
      lyricsChip.className = "fip-history-chip is-lyrics-cached";
      lyricsChip.textContent = i18nT("hist.lyricsCached");
    } else if (item.lyricsStatus === "not_found") {
      lyricsChip.className = "fip-history-chip is-lyrics-none";
      lyricsChip.textContent = i18nT("hist.noLyrics");
    } else {
      lyricsChip.className = "fip-history-chip is-lyrics-unchecked";
      lyricsChip.textContent = i18nT("hist.lyricsNotChecked");
    }
    metaRow.appendChild(lyricsChip);

    if (item.lyricsStatus === "cached" && item.hasTranslation) {
      const transChip = document.createElement("span");
      transChip.className = "fip-history-chip is-trans";
      transChip.textContent = i18nT("hist.translated");
      metaRow.appendChild(transChip);
    }

    main.appendChild(titleLine);
    main.appendChild(metaRow);
    row.appendChild(cover);
    row.appendChild(main);

    if (item.lyricsStatus === "cached" && fipLyricsCache[item.trackKey]) {
      const pinBtn = document.createElement("button");
      pinBtn.type = "button";
      pinBtn.className = "btn btn-sm fip-btn fip-history-pin-btn";
      pinBtn.setAttribute("data-history-pin-key", item.trackKey);
      pinBtn.setAttribute("data-history-ts", String(item.broadcastAt || item.recordedAt || Date.now()));
      pinBtn.title = i18nT("hist.pinCachedTitle");
      pinBtn.textContent = i18nT("hist.pinCached");
      row.appendChild(pinBtn);
    } else if (item.lyricsStatus === "not_checked") {
      const fetchPinBtn = document.createElement("button");
      fetchPinBtn.type = "button";
      fetchPinBtn.className = "btn btn-sm fip-btn fip-history-pin-btn";
      fetchPinBtn.setAttribute("data-history-fetch-key", item.trackKey);
      fetchPinBtn.setAttribute("data-history-ts", String(item.broadcastAt || item.recordedAt || Date.now()));
      fetchPinBtn.title = i18nT("hist.pinFetchTitle");
      fetchPinBtn.textContent = i18nT("hist.pinFetch");
      row.appendChild(fetchPinBtn);
    }

    listEl.appendChild(row);
  });
}

async function pinFromHistoryRow(trackKey, broadcastAtMs, btnEl, fetchIfMissing) {
  const histItem = fipPlayHistory.find((it) => it && it.trackKey === trackKey);
  if (!histItem) return;

  let cached = fipLyricsCache[trackKey];
  if (!cached && fetchIfMissing) {
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = "...";
    }
    try {
      const data = await fetchLyricsFromLrclib(histItem.artist, histItem.title);
      if (!data) {
        markFipPlayHistoryLyricsNotFound(trackKey);
        return;
      }
      const parsed = data.syncedLyrics ? parseLrcLyrics(data.syncedLyrics, Number(data.duration) || 0) : [];
      const plainText = data.plainLyrics || parsed.map((l) => l.text).join("\n");
      const lang = detectLyricsLanguage(plainText);
      const transMeta = getLyricsTranslationMeta(lang, fipLyricsOtherTargetLang);
      let translations = [];
      if (transMeta.canTranslate) {
        const transCacheKey = getLyricsTransCacheKey(trackKey, transMeta.targetLang);
        const transRes = await chrome.storage.local.get({ fipLyricsTransCache: {} });
        const tHit = transRes.fipLyricsTransCache && transRes.fipLyricsTransCache[transCacheKey];
        if (tHit && Array.isArray(tHit.translations)) {
          translations = tHit.translations.slice();
        }
      }
      const built = {
        trackKey,
        title: histItem.title,
        artist: histItem.artist,
        album: histItem.album || "",
        year: histItem.year || "",
        genre: histItem.genre || "",
        stationName: histItem.stationName || "FIP",
        broadcastAt: Number(broadcastAtMs) || histItem.broadcastAt || Date.now(),
        modeLabel: `${data.source || "LRCLIB"} \u00b7 saved`,
        plainText,
        lang,
        canTranslate: transMeta.canTranslate,
        targetLang: transMeta.targetLang,
        translateLabel: transMeta.label,
        translations,
        translateEnabled: translations.length > 0
      };
      await saveFipLyricsCacheAndMarkHistory(built);
      cached = fipLyricsCache[trackKey];
    } finally {
      if (btnEl && btnEl.isConnected) {
        btnEl.disabled = false;
      }
    }
  }

  if (!cached) return;
  const merged = {
    ...cached,
    stationName: histItem.stationName || cached.stationName || "FIP",
    album: histItem.album || cached.album || "",
    year: histItem.year || cached.year || "",
    genre: histItem.genre || cached.genre || "",
    broadcastAt: Number(broadcastAtMs) || histItem.broadcastAt || cached.broadcastAt || Date.now()
  };
  await openPinnedLyricsCopyFromData(merged, btnEl);
}

function setupFipPlayHistoryControls() {
  const header = document.getElementById("fip-history-header");
  const collapseBtn = document.getElementById("fip-history-collapse-btn");
  const bodyEl = document.getElementById("fip-history-card-body");
  const filterInput = document.getElementById("fip-history-filter-input");
  const lyricsOnlyToggle = document.getElementById("fip-history-lyrics-only");
  const clearBtn = document.getElementById("fip-history-clear-btn");
  const listEl = document.getElementById("fip-history-list");

  let isCollapsed = true;
  const applyCollapsed = (collapsed) => {
    isCollapsed = Boolean(collapsed);
    if (bodyEl) bodyEl.classList.toggle("d-none", isCollapsed);
    if (collapseBtn) {
      collapseBtn.classList.toggle("is-collapsed", isCollapsed);
      collapseBtn.setAttribute("aria-expanded", isCollapsed ? "false" : "true");
    }
  };
  const toggleHistoryCard = () => {
    applyCollapsed(!isCollapsed);
    if (!isCollapsed) {
      renderFipPlayHistoryList();
      scrollExpandedIntoView(document.getElementById("fip-history-card"));
    }
  };

  if (collapseBtn) {
    collapseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleHistoryCard();
    });
  }
  if (header) {
    header.addEventListener("click", (e) => {
      if (e.target.closest("#fip-history-collapse-btn")) return;
      toggleHistoryCard();
    });
  }
  if (filterInput) {
    filterInput.addEventListener("input", (e) => {
      fipHistoryFilterText = e.target.value || "";
      renderFipPlayHistoryList();
    });
  }
  if (lyricsOnlyToggle) {
    lyricsOnlyToggle.addEventListener("change", (e) => {
      fipHistoryLyricsOnly = Boolean(e.target.checked);
      renderFipPlayHistoryList();
    });
  }
  if (clearBtn) {
    clearBtn.addEventListener("click", async () => {
      fipPlayHistory = [];
      renderFipPlayHistoryList();
      await persistFipPlayHistory();
    });
  }
  if (listEl) {
    listEl.addEventListener("click", async (e) => {
      const cachedBtn = e.target.closest("[data-history-pin-key]");
      if (cachedBtn) {
        await pinFromHistoryRow(
          cachedBtn.getAttribute("data-history-pin-key"),
          cachedBtn.getAttribute("data-history-ts"),
          cachedBtn,
          false
        );
        return;
      }
      const fetchBtn = e.target.closest("[data-history-fetch-key]");
      if (fetchBtn) {
        await pinFromHistoryRow(
          fetchBtn.getAttribute("data-history-fetch-key"),
          fetchBtn.getAttribute("data-history-ts"),
          fetchBtn,
          true
        );
      }
    });
  }
}

async function openPinnedLyricsCopyFromData(sourceData, feedbackBtnEl) {
  const base = buildLyricsSnapshotFromRenderData(sourceData);
  if (!base) return;

  const snapId = `snap_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const lines = base.plainText.split("\n");
  let translations = Array.isArray(base.translations) ? base.translations.slice() : [];
  if (base.canTranslate && translations.length === 0 && base.trackKey) {
    const cacheKey = getLyricsTransCacheKey(base.trackKey, base.targetLang);
    const cacheRes = await chrome.storage.local.get({ fipLyricsTransCache: {} });
    const cached = cacheRes.fipLyricsTransCache && cacheRes.fipLyricsTransCache[cacheKey];
    if (cached && Array.isArray(cached.translations) && cached.translations.length === lines.length) {
      translations = cached.translations.slice();
    }
  }

  const snapshot = {
    id: snapId,
    pinnedAt: Date.now(),
    broadcastAt: Number(base.broadcastAt) || Number(base.playedAt) || Date.now(),
    stationName: base.stationName || "FIP",
    album: base.album || "",
    year: base.year || "",
    genre: base.genre || "",
    title: base.title || "Lyrics",
    artist: base.artist || "",
    modeLabel: base.modeLabel || "",
    plainText: base.plainText,
    lang: base.lang || "unknown",
    canTranslate: Boolean(base.canTranslate),
    targetLang: base.targetLang || "",
    translateLabel: base.translateLabel || "",
    isEnglish: base.lang === "en",
    translations,
    translateEnabled: Boolean(base.translateEnabled)
  };

  const res = await chrome.storage.local.get({ fipPinnedLyricsSnapshots: {} });
  const rawSnaps = res.fipPinnedLyricsSnapshots && typeof res.fipPinnedLyricsSnapshots === "object"
    ? res.fipPinnedLyricsSnapshots
    : {};
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  const entries = Object.entries(rawSnaps)
    .filter(([, val]) => val && Number(val.pinnedAt) >= cutoff)
    .sort((a, b) => Number(b[1].pinnedAt) - Number(a[1].pinnedAt))
    .slice(0, 11);

  const nextSnaps = {};
  entries.forEach(([k, v]) => {
    nextSnaps[k] = v;
  });
  nextSnaps[snapId] = snapshot;
  await chrome.storage.local.set({ fipPinnedLyricsSnapshots: nextSnaps });

  const popWidth = 440;
  const popHeight = Math.min(720, Math.max(500, Math.round(window.outerHeight || 620)));
  const cascade = (fipPinnedCopyCount % 5) * 26;
  const pos = computeLyricsSideWindowBounds(popWidth, popHeight, cascade);
  fipPinnedCopyCount += 1;

  await chrome.windows.create({
    url: chrome.runtime.getURL(`lyrics.html?pinned=${encodeURIComponent(snapId)}`),
    type: "popup",
    width: popWidth,
    height: popHeight,
    left: pos.left,
    top: pos.top
  });

  if (feedbackBtnEl) {
    flashPinCopyFeedback(feedbackBtnEl);
  }
}

async function openPinnedLyricsCopyWindow() {
  if (!fipLastLyricsRenderData) return;
  await openPinnedLyricsCopyFromData(
    fipLastLyricsRenderData,
    document.getElementById("fip-lyrics-pin-btn")
  );
}

function setupFipLyricsControls() {
  const lyricsHeader = document.getElementById("fip-lyrics-header");
  const collapseBtn = document.getElementById("fip-lyrics-collapse-btn");
  const popoutBtn = document.getElementById("fip-lyrics-popout-btn");
  const pinBtn = document.getElementById("fip-lyrics-pin-btn");
  const dockLeftBtn = document.getElementById("fip-lyrics-dock-left-btn");
  const dockRightBtn = document.getElementById("fip-lyrics-dock-right-btn");
  const undockBtn = document.getElementById("fip-lyrics-undock-btn");
  const altBtn = document.getElementById("fip-lyrics-alt-btn");
  const altPanel = document.getElementById("fip-lyrics-alt-panel");
  const lyricsModeSelect = document.getElementById("fip-lyrics-mode-select");
  const autoScrollToggle = document.getElementById("fip-lyrics-autoscroll-toggle");
  const translateToggle = document.getElementById("fip-lyrics-translate-toggle");
  const minus3Btn = document.getElementById("fip-lyrics-offset-minus3");
  const minusBtn = document.getElementById("fip-lyrics-offset-minus");
  const offsetResetBtn = document.getElementById("fip-lyrics-offset-label");
  const plusBtn = document.getElementById("fip-lyrics-offset-plus");
  const plus3Btn = document.getElementById("fip-lyrics-offset-plus3");
  const autoSyncBtn = document.getElementById("fip-lyrics-autosync-btn");
  const speedMinusBtn = document.getElementById("fip-lyrics-speed-minus");
  const speedResetBtn = document.getElementById("fip-lyrics-speed-label");
  const speedPlusBtn = document.getElementById("fip-lyrics-speed-plus");
  const tapBtn = document.getElementById("fip-lyrics-tap-btn");
  const lyricsBodyEl = document.getElementById("fip-lyrics-body");

  const toggleLyricsCollapse = () => {
    const collapseBody = document.getElementById("fip-lyrics-collapse-body");
    const bodyEl = document.getElementById("fip-lyrics-body");
    const isOpen = Boolean(collapseBody && !collapseBody.classList.contains("d-none"));
    if (isOpen) {
      closeFipLyricsCard();
      return;
    }

    const curKey = currentFipTrack ? getFipTrackCacheKey(currentFipTrack.artist, currentFipTrack.title) : "";
    const hasMatchingState = Boolean(
      fipLastLyricsRenderData && fipLyricsCurrentTrackKey === curKey
    );
    if (hasMatchingState) {
      if (collapseBody) collapseBody.classList.remove("d-none");
      updateFipLyricsToggleLabel();
      renderInlineLyricsFromState(fipLastLyricsRenderData);
      scrollExpandedIntoView(document.getElementById("fip-lyrics-card"));
      if (
        fipLastLyricsRenderData.canTranslate &&
        isTranslationEnabledForState(fipLastLyricsRenderData) &&
        (!fipLastLyricsRenderData.translations || fipLastLyricsRenderData.translations.length === 0)
      ) {
        applyCurrentLyricsTranslationAndRender();
      }
    } else if (currentFipTrack) {
      openFipLyricsForTrack(currentFipTrack, { scrollIntoView: true });
    } else if (collapseBody && bodyEl) {
      collapseBody.classList.remove("d-none");
      bodyEl.classList.add("fip-lyrics-compact");
      bodyEl.innerHTML = `<div class="fip-lyrics-empty-row"><span>Waiting for track...</span></div>`;
      updateFipLyricsToggleLabel();
      scrollExpandedIntoView(document.getElementById("fip-lyrics-card"));
    }
  };

  if (lyricsModeSelect) {
    lyricsModeSelect.value = fipLyricsSearchMode;
    lyricsModeSelect.addEventListener("change", () => {
      fipLyricsSearchMode = lyricsModeSelect.value === "always" ? "always" : "chanson";
      chrome.storage.local.set({ fipLyricsSearchMode });
      refreshFipLive();
    });
  }
  setupFipLyricsFindControls();

  if (translateToggle) {
    translateToggle.checked = fipLyricsTranslateEnToFr;
    translateToggle.addEventListener("change", async (e) => {
      const checked = Boolean(e.target.checked);
      const state = fipLastLyricsRenderData;
      if (state && state.lang === "other") {
        fipLyricsTranslateOther = checked;
        await chrome.storage.local.set({ fipLyricsTranslateOther });
      } else if (state && state.targetLang === "en") {
        fipLyricsTranslateFrToEn = checked;
        await chrome.storage.local.set({ fipLyricsTranslateFrToEn });
      } else {
        fipLyricsTranslateEnToFr = checked;
        await chrome.storage.local.set({ fipLyricsTranslateEnToFr });
      }
      await applyCurrentLyricsTranslationAndRender();
    });
  }

  const targetWrapEl = document.getElementById("fip-lyrics-target-wrap");
  if (targetWrapEl) {
    targetWrapEl.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-target-lang]");
      if (!btn) return;
      await setFipOtherTargetLang(btn.getAttribute("data-target-lang"));
    });
  }

  if (autoScrollToggle) {
    autoScrollToggle.checked = fipLyricsAutoScroll;
    autoScrollToggle.addEventListener("change", (e) => {
      fipLyricsAutoScroll = e.target.checked;
      chrome.storage.local.set({ fipLyricsAutoScroll });
    });
  }
  updateFipLyricsOffsetLabel();
  updateFipLyricsSpeedLabel();
  updateFipLyricsAutoSyncUI();

  if (autoSyncBtn) {
    autoSyncBtn.addEventListener("click", () => {
      fipLyricsAutoSyncEnabled = !fipLyricsAutoSyncEnabled;
      chrome.storage.local.set({ fipLyricsAutoSyncEnabled });
      if (window.SuperFipSyncEngine) {
        window.SuperFipSyncEngine.setEnabled(fipLyricsAutoSyncEnabled);
      }
      updateFipLyricsAutoSyncUI();
      updateFipLyricsHighlight();
    });
  }

  const biasResetBtn = document.getElementById("fip-lyrics-bias-reset-btn");
  if (biasResetBtn) {
    biasResetBtn.addEventListener("click", () => {
      clearFipManualOffsetSaveTimer();
      if (window.SuperFipSyncEngine) {
        window.SuperFipSyncEngine.resetStationBias();
      }
      updateFipLyricsAutoSyncUI();
      updateFipLyricsHighlight();
    });
  }

  if (minus3Btn) {
    minus3Btn.addEventListener("click", () => {
      applyManualLyricsNudge(-3);
    });
  }
  if (minusBtn) {
    minusBtn.addEventListener("click", () => {
      applyManualLyricsNudge(-1);
    });
  }
  if (offsetResetBtn) {
    offsetResetBtn.addEventListener("click", () => {
      clearFipManualOffsetSaveTimer();
      setFipLyricsOffset(0);
      if (window.SuperFipSyncEngine) {
        window.SuperFipSyncEngine.unlockManualOverride();
      }
      updateFipLyricsAutoSyncUI();
      updateFipLyricsHighlight();
    });
  }
  if (plusBtn) {
    plusBtn.addEventListener("click", () => {
      applyManualLyricsNudge(1);
    });
  }
  if (plus3Btn) {
    plus3Btn.addEventListener("click", () => {
      applyManualLyricsNudge(3);
    });
  }
  if (speedMinusBtn) {
    speedMinusBtn.addEventListener("click", () => {
      setFipLyricsSpeedRate(fipLyricsSpeedRate - 0.02, true);
    });
  }
  if (speedResetBtn) {
    speedResetBtn.addEventListener("click", () => {
      setFipLyricsSpeedRate(1.0, true);
    });
  }
  if (speedPlusBtn) {
    speedPlusBtn.addEventListener("click", () => {
      setFipLyricsSpeedRate(fipLyricsSpeedRate + 0.02, true);
    });
  }
  if (tapBtn) {
    tapBtn.addEventListener("click", () => {
      fipLyricsTapMode = !fipLyricsTapMode;
      updateFipLyricsSpeedLabel();
    });
  }
  if (lyricsBodyEl) {
    lyricsBodyEl.addEventListener("click", (e) => {
      if (!fipLyricsTapMode || !fipLyricsTrackStartTs) return;
      const lineEl = e.target.closest(".fip-lyric-line[data-line-time-sec]");
      if (!lineEl) return;
      const tLyric = Number(lineEl.getAttribute("data-line-time-sec"));
      if (!Number.isFinite(tLyric)) return;
      const tReal = getFipLyricsRealElapsedSec().tReal;
      const idx = fipLyricsTapPoints.findIndex((p) => Math.abs(p.tLyric - tLyric) < 0.25);
      if (idx >= 0) {
        fipLyricsTapPoints[idx] = { tReal, tLyric };
      } else {
        fipLyricsTapPoints.push({ tReal, tLyric });
      }
      if (fipLyricsTapPoints.length > 8) {
        fipLyricsTapPoints.shift();
      }
      const cal = computeLyricsCalibration(fipLyricsTapPoints, fipLyricsSpeedRate);
      fipLyricsSpeedRate = cal.rate;
      fipLyricsOffsetSec = cal.offset;
      clearFipManualOffsetSaveTimer();
      if (window.SuperFipSyncEngine) {
        window.SuperFipSyncEngine.lockManualOverride(true, cal.offset, { speedRate: cal.rate });
      }
      lineEl.classList.add("is-tap-anchor");
      updateFipLyricsOffsetLabel();
      updateFipLyricsSpeedLabel();
      updateFipLyricsAutoSyncUI();
      chrome.storage.local.set({ fipLyricsOffsetSec, fipLyricsSpeedRate });
      updateFipLyricsHighlight();
    });
  }
  if (altBtn && altPanel) {
    // Remote control from the pop-out lyrics window (search / select an alternate version)
    chrome.storage.onChanged.addListener(async (changes, areaName) => {
      if (areaName !== "local" || !changes.fipPopoutAltRequest) return;
      const req = changes.fipPopoutAltRequest.newValue;
      if (!req || !currentFipTrack) return;
      if (req.action === "search") {
        const candidates = await searchAlternateLyricsForCurrentTrack();
        publishAlternateLyricsToPopout(candidates, currentFipTrack, false);
      } else if (req.action === "select") {
        const cand = fipLyricsCurrentCandidates[Number(req.idx)];
        if (!cand) return;
        await applyLyricsCandidate(currentFipTrack, cand, { scrollIntoView: false, resetTiming: true });
        publishAlternateLyricsToPopout(fipLyricsCurrentCandidates, currentFipTrack, false);
      }
    });
    altBtn.addEventListener("click", async () => {
      const isOpen = !altPanel.classList.contains("d-none");
      if (isOpen) {
        altPanel.classList.add("d-none");
        return;
      }
      if (!currentFipTrack) return;
      altPanel.classList.remove("d-none");
      altPanel.innerHTML = `<div class="small text-muted py-1"><span class="spinner-border spinner-border-sm me-2"></span>${escapeHtml(i18nT("lyrics.altSearching"))}</div>`;
      const candidates = await searchAlternateLyricsForCurrentTrack();
      renderAlternateLyricsPanel(candidates, currentFipTrack, altPanel);
    });
    altPanel.addEventListener("click", async (e) => {
      const itemBtn = e.target.closest("[data-alt-idx]");
      if (!itemBtn || !currentFipTrack) return;
      const idx = Number(itemBtn.getAttribute("data-alt-idx"));
      const cand = fipLyricsCurrentCandidates[idx];
      if (!cand) return;
      altPanel.classList.add("d-none");
      await applyLyricsCandidate(currentFipTrack, cand, { scrollIntoView: false, resetTiming: true });
    });
  }
  if (popoutBtn) {
    popoutBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openLyricsPopoutWindow();
    });
  }
  if (pinBtn) {
    pinBtn.addEventListener("click", openPinnedLyricsCopyWindow);
  }
  if (dockLeftBtn) {
    dockLeftBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setFipLyricsDockMode("left", { triggerFetch: true });
    });
  }
  if (dockRightBtn) {
    dockRightBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setFipLyricsDockMode("right", { triggerFetch: true });
    });
  }
  if (undockBtn) {
    undockBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const wasPopped = fipLyricsPoppedOut;
      const wasSidebar = fipLyricsDockMode !== "inline";
      setFipLyricsDockMode("inline", { triggerFetch: wasPopped || wasSidebar });
      if (!wasPopped && !wasSidebar && currentFipTrack) {
        const curKey = getFipTrackCacheKey(currentFipTrack.artist, currentFipTrack.title);
        if (fipLastLyricsRenderData && fipLyricsCurrentTrackKey === curKey && collapseBody) {
          collapseBody.classList.remove("d-none");
          updateFipLyricsToggleLabel();
        } else {
          openFipLyricsForTrack(currentFipTrack, { scrollIntoView: true });
        }
      }
    });
  }
  setupFipLyricsSplitter();
  syncFipLyricsPlacementUI();
  if (collapseBtn) {
    collapseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleLyricsCollapse();
    });
  }
  if (lyricsHeader) {
    lyricsHeader.addEventListener("click", (e) => {
      if (isFipLyricsEffectivelyDocked()) return;
      if (
        e.target.closest("#fip-lyrics-mode-select") ||
        e.target.closest("label[for='fip-lyrics-mode-select']") ||
        e.target.closest("#fip-lyrics-collapse-btn") ||
        e.target.closest(".fip-lyrics-dock-group")
      ) {
        return;
      }
      toggleLyricsCollapse();
    });
  }
  updateFipLyricsToggleLabel();

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") return;
    if (changes.fipLyricsReturnRequest && changes.fipLyricsReturnRequest.newValue) {
      const req = changes.fipLyricsReturnRequest.newValue;
      const targetMode = req.mode === "left" || req.mode === "right" ? req.mode : "inline";
      fipLyricsPopoutWindowId = null;
      fipLyricsPoppedOut = false;
      setFipLyricsDockMode(targetMode, {
        persist: true,
        triggerFetch: true,
        keepPopoutOpen: true
      });
      if (targetMode === "inline" && currentFipTrack) {
        const curKey = getFipTrackCacheKey(currentFipTrack.artist, currentFipTrack.title);
        if (fipLastLyricsRenderData && fipLyricsCurrentTrackKey === curKey && collapseBody) {
          collapseBody.classList.remove("d-none");
          updateFipLyricsToggleLabel();
        }
      }
    }
    if (changes.fipLyricsPopoutClosed && changes.fipLyricsPopoutClosed.newValue) {
      if (fipLyricsPoppedOut) {
        fipLyricsPopoutWindowId = null;
        fipLyricsPoppedOut = false;
        const restoreMode = fipLyricsPrePopoutMode || "inline";
        setFipLyricsDockMode(restoreMode, {
          persist: false,
          ensureLoaded: true,
          keepPopoutOpen: true
        });
      }
    }
    if (changes.fipLyricsDockMode) {
      const rawMode = changes.fipLyricsDockMode.newValue;
      const nextMode = rawMode === "left" || rawMode === "right" ? rawMode : "inline";
      if (!fipLyricsPoppedOut && nextMode !== fipLyricsDockMode) {
        setFipLyricsDockMode(nextMode, {
          persist: false,
          triggerFetch: false
        });
      }
    }
    if (changes.fipLyricsSidebarWidth) {
      const nextWidth = clampFipSidebarWidth(changes.fipLyricsSidebarWidth.newValue);
      if (nextWidth !== fipLyricsSidebarWidth) {
        applyFipSidebarWidth(nextWidth, true);
      }
    }
    if (changes.fipLyricsAutoSyncEnabled) {
      fipLyricsAutoSyncEnabled = changes.fipLyricsAutoSyncEnabled.newValue !== false;
      if (window.SuperFipSyncEngine) {
        window.SuperFipSyncEngine.setEnabled(fipLyricsAutoSyncEnabled);
      }
      updateFipLyricsAutoSyncUI();
      updateFipLyricsHighlight();
    }
    if (changes.fipLyricsManualSyncEvent && changes.fipLyricsManualSyncEvent.newValue) {
      const ev = changes.fipLyricsManualSyncEvent.newValue;
      if (window.SuperFipSyncEngine && ev.action === "reset_bias") {
        clearFipManualOffsetSaveTimer();
        window.SuperFipSyncEngine.resetStationBias();
        updateFipLyricsAutoSyncUI();
        updateFipLyricsHighlight();
      } else if (window.SuperFipSyncEngine && Number(ev.trackStartTs) === fipLyricsTrackStartTs) {
        if (ev.action === "unlock") {
          clearFipManualOffsetSaveTimer();
          window.SuperFipSyncEngine.unlockManualOverride();
        } else if (ev.action === "tap") {
          clearFipManualOffsetSaveTimer();
          window.SuperFipSyncEngine.lockManualOverride(true, Number(ev.offsetSec), {
            speedRate: Number(ev.speedRate) || 1.0
          });
        } else if (ev.action === "lock") {
          window.SuperFipSyncEngine.lockManualOverride(false, 0);
          scheduleFipManualOffsetSave(Number(ev.offsetSec), Number(ev.speedRate) || 1.0);
        }
        updateFipLyricsAutoSyncUI();
        updateFipLyricsHighlight();
      }
    }
    if (changes.fipLyricsOffsetSec) {
      fipLyricsOffsetSec = Number(changes.fipLyricsOffsetSec.newValue) || 0;
      updateFipLyricsOffsetLabel();
      updateFipLyricsHighlight();
    }
    if (changes.fipLyricsSpeedRate) {
      const nextRate = Number(changes.fipLyricsSpeedRate.newValue);
      if (Number.isFinite(nextRate) && nextRate >= 0.7 && nextRate <= 1.4) {
        fipLyricsSpeedRate = nextRate;
        updateFipLyricsSpeedLabel();
        updateFipLyricsHighlight();
      }
    }
    if (changes.fipLyricsAutoScroll) {
      fipLyricsAutoScroll = changes.fipLyricsAutoScroll.newValue !== false;
      if (autoScrollToggle) autoScrollToggle.checked = fipLyricsAutoScroll;
    }
    if (changes.fipLyricsTranslateEnToFr) {
      const nextVal = Boolean(changes.fipLyricsTranslateEnToFr.newValue);
      if (nextVal !== fipLyricsTranslateEnToFr) {
        fipLyricsTranslateEnToFr = nextVal;
        if (translateToggle && (!fipLastLyricsRenderData || fipLastLyricsRenderData.lang === "en")) {
          translateToggle.checked = fipLyricsTranslateEnToFr;
        }
        applyCurrentLyricsTranslationAndRender();
      }
    }
    if (changes.fipLyricsTranslateFrToEn) {
      const nextVal = Boolean(changes.fipLyricsTranslateFrToEn.newValue);
      if (nextVal !== fipLyricsTranslateFrToEn) {
        fipLyricsTranslateFrToEn = nextVal;
        if (translateToggle && fipLastLyricsRenderData && fipLastLyricsRenderData.lang === "fr") {
          translateToggle.checked = fipLyricsTranslateFrToEn;
        }
        applyCurrentLyricsTranslationAndRender();
      }
    }
    if (changes.fipLyricsTranslateOther) {
      const nextVal = Boolean(changes.fipLyricsTranslateOther.newValue);
      if (nextVal !== fipLyricsTranslateOther) {
        fipLyricsTranslateOther = nextVal;
        if (translateToggle && fipLastLyricsRenderData && fipLastLyricsRenderData.lang === "other") {
          translateToggle.checked = fipLyricsTranslateOther;
        }
        applyCurrentLyricsTranslationAndRender();
      }
    }
    if (changes.fipLyricsOtherTargetLang) {
      const nextTarget = normalizeFipOtherTargetLang(changes.fipLyricsOtherTargetLang.newValue);
      if (nextTarget !== fipLyricsOtherTargetLang) {
        fipLyricsOtherTargetLang = nextTarget;
        applyOtherTargetLangToCurrentState();
      }
    }
  });
}

function detectLyricsLanguage(fullText) {
  if (!fullText || fullText.trim().length < 20) return "unknown";
  const allLetters = fullText.match(/\p{L}/gu) || [];
  const totalLetters = allLetters.length;
  if (totalLetters < 12) return "unknown";
  const latinLetters = (fullText.match(/\p{Script=Latin}/gu) || []).length;
  const nonLatinRatio = (totalLetters - latinLetters) / totalLetters;
  if (nonLatinRatio >= 0.3) return "other";

  const normalized = fullText
    .replace(/\u2019/g, "'")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const words = normalized.match(/[a-z']+/g) || [];
  if (words.length < 6) {
    return totalLetters >= 20 ? "other" : "unknown";
  }

  const enStop = new Set([
    "the", "and", "you", "your", "i", "i'm", "i'll", "i've", "it's", "you're",
    "we're", "don't", "can't", "won't", "gonna", "wanna", "that", "this", "with",
    "from", "have", "what", "when", "where", "they", "love", "like", "know",
    "just", "all", "are", "was", "were", "for", "not", "but", "out", "my",
    "we", "our", "she", "he", "his", "her", "there", "never", "always", "heart",
    "night", "away", "down", "back", "into", "over", "through", "about",
    "because", "could", "would", "should"
  ]);
  const frStop = new Set([
    "le", "la", "les", "des", "une", "que", "qui", "dans", "pour", "pas", "plus",
    "avec", "sur", "tout", "mais", "nous", "vous", "ils", "elles", "sont", "est",
    "mon", "ton", "son", "mes", "tes", "ses", "cette", "ces", "rien", "toujours",
    "jamais", "quand", "sans", "comme", "moi", "toi", "lui", "etre", "avoir",
    "et", "ou", "ca", "etait", "tres", "meme", "chez", "suis", "veux", "fais",
    "sais", "dire", "tous", "toute", "encore", "alors", "notre", "votre", "leurs",
    "aussi", "bien", "fait", "peux", "trop", "c'est", "j'ai", "qu'on", "qu'il",
    "d'un", "l'amour"
  ]);
  const otherStop = new Set([
    "del", "los", "las", "una", "uno", "para", "pero", "porque", "como", "todo",
    "todos", "esta", "este", "estas", "estos", "estoy", "eres", "soy", "ella",
    "ellos", "ellas", "muy", "mas", "nunca", "siempre", "quiero", "tengo",
    "tienes", "puede", "puedo", "nada", "ahora", "donde", "cuando", "quien",
    "algo", "alma", "corazon", "amor", "noche", "vida",
    "sono", "sei", "che", "gli", "delle", "della", "nella", "perche", "sempre",
    "tutto", "tutti", "voglio", "voglia", "amore", "cuore", "notte", "vita",
    "mia", "mio", "tuo", "tua", "suo", "sua", "siamo", "hanno", "questa",
    "questo", "voce",
    "nao", "voces", "meu", "minha", "seu", "com", "uma", "umas", "uns", "muito",
    "tudo", "agora", "noite", "coracao", "saudade", "estou", "tenho", "quero",
    "pode", "posso", "ela", "eles", "elas", "quem", "onde", "quando",
    "der", "das", "den", "und", "ist", "nicht", "ich", "ein", "eine", "wir",
    "sie", "auf", "mit", "mir", "dir", "dich", "mich", "sind", "noch", "nach",
    "bei", "mein", "dein", "sein",
    "niet", "maar", "voor", "jij", "ik", "wij", "mijn", "zijn", "hebben",
    "naar", "ook", "nog", "altijd", "nooit", "liefde", "hart", "echt", "geen",
    "alleen"
  ]);

  let enCount = 0;
  let frCount = 0;
  let otherCount = 0;
  for (const w of words) {
    if (enStop.has(w)) enCount++;
    if (frStop.has(w)) frCount++;
    if (otherStop.has(w)) otherCount++;
  }
  const enRatio = enCount / words.length;
  const frRatio = frCount / words.length;
  if (otherCount >= 4 && otherCount >= enCount && otherCount >= frCount) return "other";
  if (frCount >= 4 && frRatio >= 0.06 && frCount > enCount * 1.4 && frCount > otherCount * 1.5) return "fr";
  if (enCount >= 4 && enRatio >= 0.06 && enCount > frCount * 1.4 && enCount > otherCount * 1.5) return "en";
  return "other";
}

function getLyricsTranslationMeta(lang, preferredOtherTarget) {
  if (lang === "fr") {
    return { canTranslate: true, targetLang: "en", label: "FR\u2192EN" };
  }
  if (lang === "en") {
    return { canTranslate: true, targetLang: "fr", label: "EN\u2192FR" };
  }
  if (lang === "other") {
    const target = normalizeFipOtherTargetLang(preferredOtherTarget || fipLyricsOtherTargetLang);
    return { canTranslate: true, targetLang: target, label: target === "en" ? "\u2192EN" : "\u2192FR" };
  }
  return { canTranslate: false, targetLang: "", label: "" };
}

function resolveEffectiveTranslateLabel(state) {
  if (!state) return "";
  if (state.translateLabel) return state.translateLabel;
  const meta = getLyricsTranslationMeta(state.lang, state.targetLang);
  if (meta.label) return meta.label;
  return state.targetLang === "en" ? "\u2192EN" : "\u2192FR";
}

function getLyricsTransCacheKey(trackKey, targetLang) {
  return targetLang === "en" ? `${trackKey}::to_en` : trackKey;
}

function isTranslationEnabledForState(state) {
  if (!state || !state.canTranslate) return false;
  if (state.lang === "other") return fipLyricsTranslateOther;
  return state.targetLang === "en" ? fipLyricsTranslateFrToEn : fipLyricsTranslateEnToFr;
}

async function applyOtherTargetLangToCurrentState() {
  const state = fipLastLyricsRenderData;
  if (!state || state.lang !== "other") return;
  const transMeta = getLyricsTranslationMeta("other", fipLyricsOtherTargetLang);
  if (state.targetLang !== transMeta.targetLang) {
    state.targetLang = transMeta.targetLang;
    state.translateLabel = transMeta.label;
    state.translations = [];
    await applyCurrentLyricsTranslationAndRender();
    return;
  }
  renderInlineLyricsFromState(state);
}

async function setFipOtherTargetLang(nextTarget) {
  const normalized = normalizeFipOtherTargetLang(nextTarget);
  fipLyricsOtherTargetLang = normalized;
  await chrome.storage.local.set({ fipLyricsOtherTargetLang: normalized });
  await applyOtherTargetLangToCurrentState();
}

async function saveFipTransCacheEntry(cacheKey, translations) {
  if (!cacheKey || !Array.isArray(translations)) return;
  const res = await chrome.storage.local.get({ fipLyricsTransCache: {} });
  const cache = res.fipLyricsTransCache || {};
  cache[cacheKey] = { translations, ts: Date.now() };
  const keys = Object.keys(cache);
  if (keys.length > FIP_TRANS_CACHE_LIMIT) {
    keys.sort((a, b) => (cache[a].ts || 0) - (cache[b].ts || 0));
    keys.slice(0, keys.length - FIP_TRANS_CACHE_LIMIT).forEach((k) => delete cache[k]);
  }
  await chrome.storage.local.set({ fipLyricsTransCache: cache });
}

async function translateLyricsLines(trackKey, lineTexts, targetLang = "fr") {
  if (!Array.isArray(lineTexts) || lineTexts.length === 0) return [];
  const cacheKey = getLyricsTransCacheKey(trackKey, targetLang);
  const res = await chrome.storage.local.get({
    fipLyricsTransCache: {},
    geminiApiKey: "",
    superfipAiProxyUrl: "",
    fipFastGeminiModel: "",
    lastWorkingGeminiModel: ""
  });
  const cached = res.fipLyricsTransCache && res.fipLyricsTransCache[cacheKey];
  if (cached && Array.isArray(cached.translations) && cached.translations.length === lineTexts.length) {
    return cached.translations;
  }

  const apiKey = (res.geminiApiKey || "").trim();
  const proxyUrl = getEffectiveAiProxyUrl(res.superfipAiProxyUrl);
  if (!apiKey) {
    if (!proxyUrl) return [];
    const proxied = await callAiProxyTranslate(proxyUrl, lineTexts, targetLang);
    if (proxied.length === lineTexts.length) {
      await saveFipTransCacheEntry(cacheKey, proxied);
    }
    return proxied;
  }

  const preferredCandidates = [
    res.fipFastGeminiModel,
    res.lastWorkingGeminiModel,
    "gemini-2.5-flash-lite",
    "gemini-2.5-flash",
    "gemini-2.0-flash"
  ]
    .filter(Boolean)
    .map((m) => String(m).replace(/^models\//, "").trim())
    .filter(Boolean);
  const candidateModels = [...new Set(preferredCandidates)].slice(0, 3);

  const instruction = targetLang === "en"
    ? "Translate each song lyric line (from French or any other language) into natural English."
    : "Translate each song lyric line (from English or any other language) into natural French.";

  const prompt = [
    instruction,
    `Return ONLY a JSON array of strings with EXACTLY ${lineTexts.length} items, keeping the same order and leaving empty or symbol-only lines (like "\u266a" or "\u266a \u266a \u266a") unchanged.`,
    "Input JSON array:",
    JSON.stringify(lineTexts)
  ].join("\n");

  const baseMaxTokens = Math.min(4096, Math.max(512, lineTexts.length * 40));

  for (const cleanModel of candidateModels) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:generateContent?key=${apiKey}`;
    const generationConfig = {
      responseMimeType: "application/json",
      temperature: 0.1,
      maxOutputTokens: baseMaxTokens
    };
    if (cleanModel.includes("2.5") && cleanModel.includes("flash")) {
      generationConfig.thinkingConfig = { thinkingBudget: 0 };
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig
        })
      });
      if (!resp.ok) {
        console.warn(`[FIP Lyrics] Translation HTTP ${resp.status} on ${cleanModel}`);
        if (resp.status === 401 || resp.status === 403) {
          break;
        }
        continue;
      }
      const json = await resp.json();
      const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) continue;
      const cleaned = rawText.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
      const parsed = JSON.parse(cleaned);
      if (Array.isArray(parsed) && parsed.length > 0 && Math.abs(parsed.length - lineTexts.length) <= 2) {
        const aligned = parsed.slice(0, lineTexts.length);
        while (aligned.length < lineTexts.length) {
          aligned.push("");
        }
        await saveFipTransCacheEntry(cacheKey, aligned);
        if (cleanModel !== (res.fipFastGeminiModel || "").replace(/^models\//, "")) {
          chrome.storage.local.set({ fipFastGeminiModel: cleanModel });
        }
        return aligned;
      }
    } catch (err) {
      console.warn(`[FIP Lyrics] Translation error on ${cleanModel}:`, err);
    } finally {
      clearTimeout(timer);
    }
  }
  return [];
}

function buildInlineLyricLineEl(origText, frText, showBilingual, options = {}) {
  const div = document.createElement("div");
  const isInst = Boolean(options && options.isInstrumental) || isInstrumentalLrcText(origText);
  const instDur = Number(options && options.durationSec) || 0;
  if (showBilingual && frText !== null && frText !== undefined) {
    div.className = isInst ? "fip-lyric-line bilingual fip-lyric-instrumental" : "fip-lyric-line bilingual";
    const origSpan = document.createElement("span");
    origSpan.className = "fip-lyric-orig";
    origSpan.textContent = origText || "\u266a";
    const frSpan = document.createElement("span");
    frSpan.className = "fip-lyric-fr";
    frSpan.textContent = isInst ? "" : (frText || "");
    div.appendChild(origSpan);
    div.appendChild(frSpan);
  } else {
    div.className = isInst ? "fip-lyric-line fip-lyric-instrumental" : "fip-lyric-line";
    div.textContent = origText || " ";
  }
  if (isInst && instDur >= 1) {
    div.title = i18nT("lyrics.instrumentalTip", { sec: Math.round(instDur) });
  }
  return div;
}

let fipLyricsFindState = { query: "", matches: [], activeIndex: -1 };

function findLyricsMatchRanges(text, query) {
  const foldedQuery = String(query || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
  if (!foldedQuery || !text) return [];

  const src = String(text);
  let foldedText = "";
  const origStart = [];
  const origEnd = [];
  for (let i = 0; i < src.length; i++) {
    const piece = src[i]
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    for (let j = 0; j < piece.length; j++) {
      foldedText += piece[j];
      origStart.push(i);
      origEnd.push(i + 1);
    }
  }

  const ranges = [];
  let pos = 0;
  while (pos <= foldedText.length - foldedQuery.length) {
    const hit = foldedText.indexOf(foldedQuery, pos);
    if (hit === -1) break;
    ranges.push({
      start: origStart[hit],
      end: origEnd[hit + foldedQuery.length - 1]
    });
    pos = hit + foldedQuery.length;
  }
  return ranges;
}

function scrollLyricsMarkIntoView(bodyEl, markEl) {
  if (!bodyEl || !markEl) return;
  const containerRect = bodyEl.getBoundingClientRect();
  const markRect = markEl.getBoundingClientRect();
  if (containerRect.height <= 0 || markRect.height <= 0) return;
  const pad = 16;
  if (markRect.top >= containerRect.top + pad && markRect.bottom <= containerRect.bottom - pad) {
    return;
  }
  const topInContent = bodyEl.scrollTop + (markRect.top - containerRect.top);
  const desiredTop = topInContent - (bodyEl.clientHeight * 0.35);
  const maxScrollTop = Math.max(0, bodyEl.scrollHeight - bodyEl.clientHeight);
  const clampedTop = Math.max(0, Math.min(maxScrollTop, desiredTop));
  if (typeof bodyEl.scrollTo === "function") {
    bodyEl.scrollTo({ top: clampedTop, behavior: "smooth" });
  } else {
    bodyEl.scrollTop = clampedTop;
  }
}

function updateFipLyricsFindControlsUI() {
  const countEl = document.getElementById("fip-lyrics-find-count");
  const prevBtn = document.getElementById("fip-lyrics-find-prev");
  const nextBtn = document.getElementById("fip-lyrics-find-next");
  const clearBtn = document.getElementById("fip-lyrics-find-clear");
  const hasQuery = String(fipLyricsFindState.query || "").trim().length > 0;
  const total = fipLyricsFindState.matches.length;

  if (countEl) {
    countEl.classList.toggle("d-none", !hasQuery);
    countEl.classList.toggle("is-empty", hasQuery && total === 0);
    countEl.textContent = total > 0 ? `${fipLyricsFindState.activeIndex + 1}/${total}` : "0";
  }
  if (prevBtn) prevBtn.classList.toggle("d-none", total === 0);
  if (nextBtn) nextBtn.classList.toggle("d-none", total === 0);
  if (clearBtn) clearBtn.classList.toggle("d-none", !hasQuery);
}

function applyFipLyricsFindHighlights(query, options = {}) {
  const bodyEl = document.getElementById("fip-lyrics-body");
  const trimmed = String(query || "").trim();
  const prevIdx = fipLyricsFindState.activeIndex;
  fipLyricsFindState.query = String(query || "");
  fipLyricsFindState.matches = [];
  fipLyricsFindState.activeIndex = -1;

  if (!bodyEl) {
    updateFipLyricsFindControlsUI();
    return;
  }

  const lines = bodyEl.querySelectorAll(".fip-lyric-line");
  lines.forEach((lineEl) => {
    const origSpan = lineEl.querySelector(".fip-lyric-orig");
    const frSpan = lineEl.querySelector(".fip-lyric-fr");
    const leaves = (origSpan || frSpan) ? [origSpan, frSpan].filter(Boolean) : [lineEl];
    leaves.forEach((leaf) => {
      const raw = leaf.dataset.rawText !== undefined
        ? leaf.dataset.rawText
        : (leaf.dataset.rawText = leaf.textContent || "");
      const hasMarks = Boolean(leaf.querySelector("mark.fip-lyric-match"));
      if (!trimmed) {
        if (hasMarks) leaf.textContent = raw;
        return;
      }
      const ranges = findLyricsMatchRanges(raw, trimmed);
      if (ranges.length === 0) {
        if (hasMarks) leaf.textContent = raw;
        return;
      }
      const frag = document.createDocumentFragment();
      let cursor = 0;
      ranges.forEach((r) => {
        if (r.start > cursor) {
          frag.appendChild(document.createTextNode(raw.slice(cursor, r.start)));
        }
        const mark = document.createElement("mark");
        mark.className = "fip-lyric-match";
        mark.textContent = raw.slice(r.start, r.end);
        frag.appendChild(mark);
        cursor = r.end;
      });
      if (cursor < raw.length) {
        frag.appendChild(document.createTextNode(raw.slice(cursor)));
      }
      leaf.textContent = "";
      leaf.appendChild(frag);
    });
  });

  const marks = Array.from(bodyEl.querySelectorAll("mark.fip-lyric-match"));
  fipLyricsFindState.matches = marks;
  if (marks.length > 0) {
    fipLyricsFindState.activeIndex = (options.preserveIndex && prevIdx >= 0 && prevIdx < marks.length)
      ? prevIdx
      : 0;
    marks[fipLyricsFindState.activeIndex].classList.add("is-current");
    if (options.scrollToMatch) {
      scrollLyricsMarkIntoView(bodyEl, marks[fipLyricsFindState.activeIndex]);
    }
  }
  updateFipLyricsFindControlsUI();
}

function stepFipLyricsFindMatch(delta) {
  const bodyEl = document.getElementById("fip-lyrics-body");
  const marks = fipLyricsFindState.matches;
  if (!bodyEl || marks.length === 0) return;
  if (fipLyricsFindState.activeIndex >= 0 && marks[fipLyricsFindState.activeIndex]) {
    marks[fipLyricsFindState.activeIndex].classList.remove("is-current");
  }
  fipLyricsFindState.activeIndex = (fipLyricsFindState.activeIndex + delta + marks.length) % marks.length;
  const activeMark = marks[fipLyricsFindState.activeIndex];
  activeMark.classList.add("is-current");
  scrollLyricsMarkIntoView(bodyEl, activeMark);
  updateFipLyricsFindControlsUI();
}

function clearFipLyricsFind() {
  const inputEl = document.getElementById("fip-lyrics-find-input");
  if (inputEl) inputEl.value = "";
  applyFipLyricsFindHighlights("", { scrollToMatch: false });
}

function setupFipLyricsFindControls() {
  const inputEl = document.getElementById("fip-lyrics-find-input");
  const prevBtn = document.getElementById("fip-lyrics-find-prev");
  const nextBtn = document.getElementById("fip-lyrics-find-next");
  const clearBtn = document.getElementById("fip-lyrics-find-clear");
  if (!inputEl) return;

  inputEl.addEventListener("input", () => {
    applyFipLyricsFindHighlights(inputEl.value, { scrollToMatch: true });
  });
  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      stepFipLyricsFindMatch(e.shiftKey ? -1 : 1);
    } else if (e.key === "Escape") {
      e.preventDefault();
      clearFipLyricsFind();
    }
  });
  if (prevBtn) prevBtn.addEventListener("click", () => stepFipLyricsFindMatch(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepFipLyricsFindMatch(1));
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      clearFipLyricsFind();
      inputEl.focus();
    });
  }
}

function renderInlineLyricsFromState(state) {
  const bodyEl = document.getElementById("fip-lyrics-body");
  const modeBadge = document.getElementById("fip-lyrics-mode-badge");
  const syncControls = document.getElementById("fip-lyrics-sync-controls");
  const speedControls = document.getElementById("fip-lyrics-speed-controls");
  const autoScrollWrap = document.getElementById("fip-lyrics-autoscroll-wrap");
  const translateWrap = document.getElementById("fip-lyrics-translate-wrap");
  if (!bodyEl || !state) return;

  stopFipLyricsSync();
  fipLyricsParsedLines = [];
  fipLyricsActiveIndex = -1;

  const translateLabel = document.getElementById("fip-lyrics-translate-label");
  const translateToggle = document.getElementById("fip-lyrics-translate-toggle");
  const targetWrap = document.getElementById("fip-lyrics-target-wrap");
  const canTranslate = Boolean(state.canTranslate);
  const transEnabled = isTranslationEnabledForState(state);
  const effectiveLabel = resolveEffectiveTranslateLabel(state);
  const isOtherLang = canTranslate && state.lang === "other";
  if (translateWrap) translateWrap.classList.toggle("d-none", !canTranslate);
  if (targetWrap) {
    targetWrap.classList.toggle("d-none", !isOtherLang);
    const activeTarget = state.targetLang === "en" ? "en" : "fr";
    targetWrap.querySelectorAll("[data-target-lang]").forEach((btn) => {
      const isMatch = btn.getAttribute("data-target-lang") === activeTarget;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });
  }
  if (translateLabel) translateLabel.textContent = isOtherLang ? "\u2192" : effectiveLabel;
  if (translateToggle) translateToggle.checked = transEnabled;
  const translations = Array.isArray(state.translations) ? state.translations : [];
  const showBilingual = canTranslate && transEnabled && translations.length > 0;
  const suffix = showBilingual ? ` \u00b7 ${effectiveLabel}` : "";
  if (modeBadge) modeBadge.textContent = `${state.modeLabel}${suffix}`;

  bodyEl.innerHTML = "";
  if (state.isSynced) {
    fipLyricsParsedLines = state.syncedLines;
    if (syncControls) syncControls.classList.remove("d-none");
    if (speedControls) speedControls.classList.remove("d-none");
    if (autoScrollWrap) autoScrollWrap.classList.remove("d-none");
    state.syncedLines.forEach((line, idx) => {
      const el = buildInlineLyricLineEl(line.text, translations[idx], showBilingual, {
        isInstrumental: Boolean(line.isInstrumental),
        durationSec: Number(line.durationSec) || 0
      });
      if (!line.isSynthetic) {
        el.setAttribute("data-line-time-sec", String(line.timeSec));
      }
      if (!line.isSynthetic && fipLyricsTapPoints.some((p) => Math.abs(p.tLyric - line.timeSec) < 0.25)) {
        el.classList.add("is-tap-anchor");
      }
      bodyEl.appendChild(el);
    });
    updateFipLyricsSpeedLabel();
    updateFipLyricsHighlight();
    fipLyricsSyncInterval = setInterval(updateFipLyricsHighlight, 300);
  } else {
    if (syncControls) syncControls.classList.add("d-none");
    if (speedControls) speedControls.classList.add("d-none");
    if (autoScrollWrap) autoScrollWrap.classList.add("d-none");
    state.plainLines.forEach((line, idx) => {
      bodyEl.appendChild(buildInlineLyricLineEl(line, translations[idx], showBilingual));
    });
  }

  if (fipLyricsFindState.query.trim()) {
    applyFipLyricsFindHighlights(fipLyricsFindState.query, { scrollToMatch: false, preserveIndex: true });
  } else {
    fipLyricsFindState.matches = [];
    fipLyricsFindState.activeIndex = -1;
    updateFipLyricsFindControlsUI();
  }

  chrome.storage.local.set({
    fipPopoutLyricsState: {
      title: state.track.title || "Lyrics",
      artist: state.track.artist || "",
      album: state.track.album || "",
      year: state.track.year || "",
      genre: state.track.genre || "",
      stationName: state.track.origin || (getActiveStation() && getActiveStation().name) || "FIP",
      broadcastAt: Number(state.track.start) > 0 ? Number(state.track.start) * 1000 : Date.now(),
      modeLabel: `${state.modeLabel}${suffix}`,
      trackStartTs: state.isSynced ? fipLyricsTrackStartTs : 0,
      syncedLines: state.isSynced ? state.syncedLines : [],
      plainText: state.isSynced ? "" : state.plainLines.join("\n"),
      lang: state.lang || "unknown",
      canTranslate,
      targetLang: state.targetLang || "",
      translateLabel: effectiveLabel,
      isEnglish: state.lang === "en",
      translations: canTranslate ? translations : []
    }
  });
}

async function applyCurrentLyricsTranslationAndRender() {
  if (!fipLastLyricsRenderData) return;
  const state = fipLastLyricsRenderData;
  const modeBadge = document.getElementById("fip-lyrics-mode-badge");
  const transLabel = resolveEffectiveTranslateLabel(state);
  const requestedTargetLang = state.targetLang || "fr";

  if (state.canTranslate && isTranslationEnabledForState(state) && (!state.translations || state.translations.length === 0)) {
    if (state._translationPromise && state._translationTargetLang === requestedTargetLang) {
      if (modeBadge) modeBadge.textContent = `Translating ${transLabel}...`;
      await state._translationPromise;
      if (fipLastLyricsRenderData === state) {
        renderInlineLyricsFromState(state);
      }
      return;
    }

    if (modeBadge) modeBadge.textContent = `Translating ${transLabel}...`;
    const sourceLines = state.isSynced
      ? state.syncedLines.map((l) => l.text)
      : state.plainLines;
    const trackKey = getFipTrackCacheKey(state.track.artist, state.track.title);
    const promise = translateLyricsLines(trackKey, sourceLines, requestedTargetLang);
    state._translationPromise = promise;
    state._translationTargetLang = requestedTargetLang;
    try {
      const translated = await promise;
      if (
        Array.isArray(translated) &&
        translated.length > 0 &&
        fipLastLyricsRenderData === state &&
        state.targetLang === requestedTargetLang
      ) {
        state.translations = translated;
        saveFipLyricsCacheAndMarkHistory(state);
      }
    } finally {
      if (state._translationPromise === promise) {
        state._translationPromise = null;
        state._translationTargetLang = "";
      }
    }
    if (fipLastLyricsRenderData !== state) return;
  }
  renderInlineLyricsFromState(state);
}

function isInstrumentalLrcText(text) {
  const s = String(text || "").trim();
  if (!s) return true;
  return /^[\u266a\u266b\u2669\u266c\s.,;:!?\-_*~]+$/.test(s);
}

function estimateSungLineDurationSec(text) {
  const nonSpaceChars = String(text || "").replace(/\s+/g, "").length;
  return Math.max(1.5, Math.min(6.5, nonSpaceChars / 13.0));
}

function computeInstrumentalNoteCount(durationSec, allDurations) {
  if (!Number.isFinite(durationSec) || durationSec <= 0) return 1;
  const toBaseCount = (d) => Math.max(1, Math.min(7, Math.round(1 + Math.log(Math.max(d, 4.0) / 4.0) / Math.log(1.6))));
  let count = toBaseCount(durationSec);
  if (Array.isArray(allDurations) && allDurations.length >= 2) {
    const valid = allDurations.filter((d) => Number.isFinite(d) && d > 0);
    if (valid.length >= 2) {
      const minD = Math.min(...valid);
      const maxD = Math.max(...valid);
      if (maxD >= 6 && maxD >= minD * 1.4) {
        const firstBase = toBaseCount(valid[0]);
        const allSameBase = valid.every((d) => toBaseCount(d) === firstBase);
        if (allSameBase) {
          const rel = (durationSec - minD) / (maxD - minD);
          if (rel >= 0.65 && count < 7) {
            count += 1;
          }
        }
      }
    }
  }
  return count;
}

function formatInstrumentalNotes(count) {
  const n = Math.max(1, Math.min(7, Math.round(Number(count) || 1)));
  return Array(n).fill("\u266a").join(" ");
}

function parseLrcLyrics(lrcText, totalDurationSec = 0) {
  if (!lrcText) return [];
  const rawEntries = [];
  const lineRegex = /\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\](.*)/;
  for (const rawLine of lrcText.split(/\r?\n/)) {
    const match = rawLine.match(lineRegex);
    if (!match) continue;
    const mins = parseInt(match[1], 10) || 0;
    const secs = parseInt(match[2], 10) || 0;
    const fracStr = match[3] || "0";
    const frac = parseInt(fracStr, 10) / Math.pow(10, fracStr.length);
    const rawText = (match[4] || "").trim();
    rawEntries.push({
      timeSec: mins * 60 + secs + frac,
      rawText,
      isInstrumental: isInstrumentalLrcText(rawText),
      isSynthetic: false
    });
  }
  rawEntries.sort((a, b) => a.timeSec - b.timeSec);

  const enriched = [];
  if (rawEntries.length > 0 && !rawEntries[0].isInstrumental && rawEntries[0].timeSec >= 8) {
    enriched.push({
      timeSec: 0,
      rawText: "",
      isInstrumental: true,
      isSynthetic: true
    });
  }

  for (let i = 0; i < rawEntries.length; i++) {
    const cur = rawEntries[i];
    enriched.push(cur);
    if (i + 1 < rawEntries.length) {
      const next = rawEntries[i + 1];
      if (!cur.isInstrumental && !next.isInstrumental) {
        const estSing = estimateSungLineDurationSec(cur.rawText);
        const silentGap = (next.timeSec - cur.timeSec) - estSing;
        if (silentGap >= 10) {
          enriched.push({
            timeSec: Math.round((cur.timeSec + estSing) * 100) / 100,
            rawText: "",
            isInstrumental: true,
            isSynthetic: true
          });
        }
      }
    }
  }

  if (rawEntries.length > 0 && Number.isFinite(totalDurationSec) && totalDurationSec > 0) {
    const last = rawEntries[rawEntries.length - 1];
    if (!last.isInstrumental) {
      const estSing = estimateSungLineDurationSec(last.rawText);
      const outroStart = last.timeSec + estSing;
      if (totalDurationSec - outroStart >= 12) {
        enriched.push({
          timeSec: Math.round(outroStart * 100) / 100,
          rawText: "",
          isInstrumental: true,
          isSynthetic: true
        });
      }
    }
  }

  for (let i = 0; i < enriched.length; i++) {
    const entry = enriched[i];
    if (!entry.isInstrumental) continue;
    let dur = 0;
    if (i + 1 < enriched.length) {
      dur = Math.max(0, enriched[i + 1].timeSec - entry.timeSec);
    } else if (Number.isFinite(totalDurationSec) && totalDurationSec > entry.timeSec) {
      dur = totalDurationSec - entry.timeSec;
    }
    entry.durationSec = Math.round(dur * 10) / 10;
  }

  const allInstDurs = enriched
    .filter((entry) => entry.isInstrumental && entry.durationSec > 0)
    .map((entry) => entry.durationSec);

  return enriched.map((entry) => {
    if (entry.isInstrumental) {
      const noteCount = computeInstrumentalNoteCount(entry.durationSec, allInstDurs);
      return {
        timeSec: entry.timeSec,
        text: formatInstrumentalNotes(noteCount),
        isInstrumental: true,
        durationSec: entry.durationSec,
        noteCount,
        isSynthetic: Boolean(entry.isSynthetic)
      };
    }
    return {
      timeSec: entry.timeSec,
      text: entry.rawText,
      isInstrumental: false
    };
  });
}

async function fetchJsonWithTimeout(url, timeoutMs = 5000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, { signal: controller.signal });
    if (!resp.ok) return null;
    return await resp.json();
  } catch (err) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function cleanTrackPartForLyrics(text) {
  return (text || "")
    .replace(/\s*\([^)]*\)/g, " ")
    .replace(/\s*\[[^\]]*\]/g, " ")
    .replace(/\s+(feat\.?|ft\.?|avec)\s+.*/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function primaryArtistName(artist) {
  return cleanTrackPartForLyrics(artist)
    .split(/\s*(?:,|&|\/|\bet\b)\s*/i)[0]
    .trim();
}

function formatDurationShort(sec) {
  const n = Math.round(Number(sec) || 0);
  if (n <= 0) return "";
  const m = Math.floor(n / 60);
  const s = n % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function scoreLyricsCandidate(candidate, targetDurationSec) {
  if (!candidate) return -9999;
  const plain = String(candidate.plainLyrics || candidate.syncedLyrics || "").trim();
  const lineCount = plain ? plain.split(/\r?\n/).filter((l) => l.trim()).length : 0;
  let score = 0;
  if (candidate.syncedLyrics) score += 100;
  if (lineCount < 5) score -= 90;
  else score += Math.min(20, lineCount * 0.5);
  const dur = Number(candidate.duration) || 0;
  const targetDur = Number(targetDurationSec) || 0;
  if (dur > 0 && targetDur > 0) {
    score += Math.max(0, 80 - Math.abs(dur - targetDur) * 2);
  }
  return score;
}

function normalizeLyricsCandidate(raw, source) {
  if (!raw || (!raw.syncedLyrics && !raw.plainLyrics)) return null;
  const syncedLyrics = String(raw.syncedLyrics || "").trim();
  const plainLyrics = String(raw.plainLyrics || "").trim();
  const textForCount = plainLyrics || syncedLyrics;
  const lineCount = textForCount ? textForCount.split(/\r?\n/).filter((l) => l.trim()).length : 0;
  const id = String(raw.id || `${source}:${raw.artistName || ""}:${raw.trackName || ""}:${raw.duration || 0}:${lineCount}`);
  return {
    id,
    source: source || "LRCLIB",
    syncedLyrics,
    plainLyrics,
    duration: Number(raw.duration) || 0,
    albumName: String(raw.albumName || "").trim(),
    artistName: String(raw.artistName || "").trim(),
    trackName: String(raw.trackName || "").trim(),
    lineCount,
    isSynced: Boolean(syncedLyrics)
  };
}

function normalizeTitleForMatch(s) {
  return String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

// Fallback: search by title only (covers, wrong artist credit). Results by another artist are flagged.
async function fetchTitleOnlyLyricsCandidates(artist, title) {
  const cleanTitle = cleanTrackPartForLyrics(title) || title;
  const wanted = normalizeTitleForMatch(cleanTitle);
  if (!wanted) return [];
  const q = new URLSearchParams({ track_name: cleanTitle });
  const res = await fetchJsonWithTimeout(`https://lrclib.net/api/search?${q.toString()}`, 5000);
  if (!Array.isArray(res)) return [];
  const wantedArtist = normalizeTitleForMatch(primaryArtistName(artist) || artist);
  const out = [];
  res.forEach((r) => {
    const cand = normalizeLyricsCandidate(r, "LRCLIB");
    if (!cand) return;
    if (normalizeTitleForMatch(cand.trackName) !== wanted) return;
    const candArtist = normalizeTitleForMatch(cand.artistName);
    const sameArtist = Boolean(wantedArtist) && (candArtist.includes(wantedArtist) || wantedArtist.includes(candArtist));
    cand.isOtherArtist = !sameArtist;
    out.push(cand);
  });
  return out;
}

async function fetchAlternateLyricsCandidates(artist, title, targetDurationSec = 0, options = {}) {
  const includeTitleOnly = Boolean(options && options.includeTitleOnly);
  const cleanArtist = (artist || "").trim();
  const cleanTitle = (title || "").trim();
  if (!cleanArtist && !cleanTitle) return [];

  const queries = [];
  const rawQuery = `${cleanArtist} ${cleanTitle}`.trim();
  if (rawQuery) queries.push(rawQuery);
  const simplifiedQuery = `${primaryArtistName(cleanArtist)} ${cleanTrackPartForLyrics(cleanTitle)}`.trim();
  if (simplifiedQuery && simplifiedQuery.toLowerCase() !== rawQuery.toLowerCase()) {
    queries.push(simplifiedQuery);
  }

  const tasks = queries.map((qText) => {
    const q = new URLSearchParams({ q: qText });
    return fetchJsonWithTimeout(`https://lrclib.net/api/search?${q.toString()}`, 5000)
      .then((res) => (Array.isArray(res) ? res.map((r) => normalizeLyricsCandidate(r, "LRCLIB")).filter(Boolean) : []));
  });

  const ovhArtist = primaryArtistName(cleanArtist) || cleanArtist;
  const ovhTitle = cleanTrackPartForLyrics(cleanTitle) || cleanTitle;
  if (ovhArtist && ovhTitle) {
    const ovhUrl = `https://api.lyrics.ovh/v1/${encodeURIComponent(ovhArtist)}/${encodeURIComponent(ovhTitle)}`;
    tasks.push(
      fetchJsonWithTimeout(ovhUrl, 5000).then((ovhData) => {
        if (ovhData && typeof ovhData.lyrics === "string" && ovhData.lyrics.trim().length > 20) {
          const c = normalizeLyricsCandidate({
            plainLyrics: ovhData.lyrics.trim(),
            syncedLyrics: "",
            artistName: ovhArtist,
            trackName: ovhTitle
          }, "lyrics.ovh");
          return c ? [c] : [];
        }
        return [];
      })
    );
  }

  const groups = await Promise.all(tasks);
  let flat = groups.flat();
  if (cleanTitle && (includeTitleOnly || flat.length === 0)) {
    const titleOnly = await fetchTitleOnlyLyricsCandidates(cleanArtist, cleanTitle);
    flat = flat.concat(titleOnly);
  }
  const seen = new Set();
  const deduped = [];
  for (const cand of flat) {
    const sig = `${cand.source}|${cand.isSynced ? "s" : "p"}|${Math.round(cand.duration)}|${cand.lineCount}|${(cand.plainLyrics || cand.syncedLyrics).slice(0, 80)}`;
    if (seen.has(sig)) continue;
    seen.add(sig);
    cand._score = scoreLyricsCandidate(cand, targetDurationSec) - (cand.isOtherArtist ? 60 : 0);
    deduped.push(cand);
  }

  deduped.sort((a, b) => b._score - a._score);
  return deduped.slice(0, 10);
}

async function searchAlternateLyricsForCurrentTrack() {
  const track = currentFipTrack;
  if (!track) return [];
  const targetDur = (Number(track.end) > Number(track.start))
    ? Number(track.end) - Number(track.start)
    : 0;
  const candidates = await fetchAlternateLyricsCandidates(track.artist, track.title, targetDur, { includeTitleOnly: true });
  fipLyricsCurrentCandidates = candidates;
  return candidates;
}

// Share the list of alternate versions with the pop-out lyrics window
function publishAlternateLyricsToPopout(candidates, track, loading) {
  const items = (candidates || []).map((cand, idx) => {
    const parts = [cand.source];
    if (cand.isOtherArtist) parts.push("by " + (cand.artistName || "other artist"));
    if (cand.albumName) parts.push(cand.albumName);
    if (cand.duration > 0) parts.push(formatDurationShort(cand.duration));
    parts.push(`${cand.lineCount} lines`);
    return {
      idx,
      id: cand.id || "",
      title: [cand.trackName || track.title, cand.artistName || track.artist].filter(Boolean).join(" - "),
      sub: parts.join(" \u00b7 "),
      isSynced: Boolean(cand.isSynced)
    };
  });
  chrome.storage.local.set({
    fipPopoutAltCandidates: {
      loading: Boolean(loading),
      selectedId: fipLyricsSelectedCandidateId,
      items,
      ts: Date.now()
    }
  });
}

function renderAlternateLyricsPanel(candidates, track, panelEl) {
  if (!panelEl) return;
  panelEl.innerHTML = "";

  const header = document.createElement("div");
  header.className = "d-flex justify-content-between align-items-center mb-1";
  const lbl = document.createElement("span");
  lbl.className = "small fw-bold";
  lbl.textContent = candidates.length > 0
    ? i18nT("lyrics.altVersionsFound", { count: candidates.length })
    : i18nT("lyrics.altNoneFound");
  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "btn btn-sm fip-btn py-0 px-1";
  closeBtn.style.fontSize = "0.66rem";
  closeBtn.textContent = "\u00d7";
  closeBtn.addEventListener("click", () => panelEl.classList.add("d-none"));
  header.appendChild(lbl);
  header.appendChild(closeBtn);
  panelEl.appendChild(header);

  candidates.forEach((cand, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `fip-lyrics-alt-item${cand.id === fipLyricsSelectedCandidateId ? " is-selected" : ""}`;
    btn.setAttribute("data-alt-idx", String(idx));

    const meta = document.createElement("div");
    meta.className = "fip-lyrics-alt-meta";
    const t = document.createElement("div");
    t.className = "fip-lyrics-alt-title";
    t.textContent = `#${idx + 1} ` + [cand.trackName || track.title, cand.artistName || track.artist].filter(Boolean).join(" - ");
    const sub = document.createElement("div");
    sub.className = "fip-lyrics-alt-sub";
    const parts = [cand.source];
    if (cand.isOtherArtist) parts.push(i18nT("lyrics.altBy", { artist: cand.artistName || i18nT("lyrics.otherArtist") }));
    if (cand.albumName) parts.push(cand.albumName);
    if (cand.duration > 0) parts.push(formatDurationShort(cand.duration));
    parts.push(i18nT("lyrics.altLines", { count: cand.lineCount }));
    sub.textContent = parts.join(" \u00b7 ");
    meta.appendChild(t);
    meta.appendChild(sub);

    const badge = document.createElement("span");
    badge.className = cand.isSynced
      ? "badge bg-success-subtle text-success border border-success-subtle"
      : "badge bg-light text-secondary border";
    badge.textContent = cand.isSynced ? i18nT("lyrics.altSynced") : i18nT("lyrics.altText");

    btn.appendChild(meta);
    btn.appendChild(badge);
    panelEl.appendChild(btn);
  });

  const footer = document.createElement("div");
  footer.className = "d-flex justify-content-end gap-2 mt-2 pt-1 border-top";
  const q = encodeURIComponent(`${(track && track.artist) || ""} ${(track && track.title) || ""} lyrics`.trim());
  const gLink = document.createElement("a");
  gLink.href = `https://www.google.com/search?q=${q}`;
  gLink.target = "_blank";
  gLink.className = "small text-muted";
  gLink.textContent = i18nT("lyrics.searchGoogleShort");
  footer.appendChild(gLink);
  panelEl.appendChild(footer);
}

async function fetchLyricsFromLrclib(artist, title, targetDurationSec = 0) {
  const cleanArtist = (artist || "").trim();
  const cleanTitle = (title || "").trim();
  if (!cleanArtist && !cleanTitle) return null;

  const candidates = await fetchAlternateLyricsCandidates(cleanArtist, cleanTitle, targetDurationSec);
  if (candidates.length > 0) {
    return candidates[0];
  }

  // Exact lookup fallback
  const exactParams = new URLSearchParams({
    artist_name: cleanArtist,
    track_name: cleanTitle
  });
  const exactData = await fetchJsonWithTimeout(`https://lrclib.net/api/get?${exactParams.toString()}`, 5000);
  if (exactData && (exactData.syncedLyrics || exactData.plainLyrics)) {
    return normalizeLyricsCandidate(exactData, "LRCLIB");
  }
  return null;
}

function scrollLyricLineInsideContainer(containerEl, lineEl) {
  if (!containerEl || !lineEl) return;
  const containerRect = containerEl.getBoundingClientRect();
  const lineRect = lineEl.getBoundingClientRect();
  if (containerRect.height <= 0 || lineRect.height <= 0) return;

  const pad = 4;
  const isAlreadyVisible =
    lineRect.top >= containerRect.top + pad &&
    lineRect.bottom <= containerRect.bottom - pad;
  if (isAlreadyVisible) return;

  const lineTopInContent = containerEl.scrollTop + (lineRect.top - containerRect.top);
  const anchorRatio = lineRect.bottom > containerRect.bottom - pad ? 0.28 : 0.35;
  const desiredTop = lineTopInContent - (containerEl.clientHeight * anchorRatio);
  const maxScrollTop = Math.max(0, containerEl.scrollHeight - containerEl.clientHeight);
  const clampedTop = Math.max(0, Math.min(maxScrollTop, desiredTop));

  if (typeof containerEl.scrollTo === "function") {
    containerEl.scrollTo({ top: clampedTop, behavior: "smooth" });
  } else {
    containerEl.scrollTop = clampedTop;
  }
}

function updateFipLyricsHighlight() {
  if (!fipLyricsParsedLines.length || !fipLyricsTrackStartTs) return;
  const timing = getFipLyricsRealElapsedSec();
  if (window.SuperFipSyncEngine) {
    window.SuperFipSyncEngine.evaluateAcousticSync(false);
  }
  const elapsedSec = timing.tReal * fipLyricsSpeedRate + timing.autoAdjustSec + fipLyricsOffsetSec;

  let activeIdx = -1;
  for (let i = 0; i < fipLyricsParsedLines.length; i++) {
    if (fipLyricsParsedLines[i].timeSec <= elapsedSec) {
      activeIdx = i;
    } else {
      break;
    }
  }
  if (activeIdx === fipLyricsActiveIndex) return;
  fipLyricsActiveIndex = activeIdx;

  const bodyEl = document.getElementById("fip-lyrics-body");
  if (!bodyEl) return;
  const lineEls = bodyEl.querySelectorAll(".fip-lyric-line");
  lineEls.forEach((el, idx) => {
    el.classList.toggle("active", idx === activeIdx);
    el.classList.toggle("past", activeIdx >= 0 && idx < activeIdx);
  });

  if (fipLyricsAutoScroll && activeIdx >= 0 && lineEls[activeIdx]) {
    scrollLyricLineInsideContainer(bodyEl, lineEls[activeIdx]);
  }
}

async function applyLyricsCandidate(track, data, options = {}) {
  if (!track || !data) return;
  const shouldScroll = Boolean(options && options.scrollIntoView);
  const resetTiming = Boolean(options && options.resetTiming);
  const autoPick = Boolean(options && options.autoPick);
  const nextTrackKey = getFipTrackCacheKey(track.artist, track.title);
  const bodyEl = document.getElementById("fip-lyrics-body");
  const toolbar = document.getElementById("fip-lyrics-toolbar");
  const popoutBtn = document.getElementById("fip-lyrics-popout-btn");
  const pinBtn = document.getElementById("fip-lyrics-pin-btn");
  const altBtn = document.getElementById("fip-lyrics-alt-btn");
  if (!bodyEl) return;

  if (resetTiming) {
    resetFipLyricsTiming();
  }
  const prevTrackKey = fipLyricsCurrentTrackKey;
  if (prevTrackKey && prevTrackKey !== nextTrackKey) {
    clearFipLyricsFind();
  }
  fipLyricsSelectedCandidateId = data.id || "";
  fipLyricsTrackStartTs = Number(track.start) || 0;
  fipLyricsCurrentTrackKey = nextTrackKey;
  fipLyricsStationKey = currentStationKey;
  updateFipLyricsSidebarTrackMeta(track);

  // Lyrics found under another artist (cover): timestamps only trustworthy when durations match.
  // Auto-picked far-off versions are shown as plain text (no auto-scroll); manual picks stay synced
  // so Sync / Speed / Tap line can calibrate them.
  const trackDurSec = (Number(track.end) > Number(track.start)) ? Number(track.end) - Number(track.start) : 0;
  const durationClose = data.duration > 0 && trackDurSec > 0 && Math.abs(data.duration - trackDurSec) <= 8;
  const downgradeToText = Boolean(data.isOtherArtist && autoPick && !durationClose);
  const totalDurSec = Number(data.duration) > 0 ? Number(data.duration) : trackDurSec;
  const parsed = (data.syncedLyrics && !downgradeToText) ? parseLrcLyrics(data.syncedLyrics, totalDurSec) : [];
  const sourceLabelBase = data.source || "LRCLIB";
  const versionIdx = fipLyricsCurrentCandidates.findIndex((c) => c.id && c.id === data.id);
  const sourceLabel = [
    sourceLabelBase,
    data.isOtherArtist ? `by ${data.artistName || "other artist"}` : "",
    versionIdx >= 0 ? `#${versionIdx + 1}` : "",
    data.duration > 0 ? formatDurationShort(data.duration) : ""
  ].filter(Boolean).join(" \u00b7 ");
  const isSynced = parsed.length > 0 && fipLyricsTrackStartTs > 0;
  const plainLines = (data.plainLyrics || parseLrcLyrics(data.syncedLyrics || "", totalDurSec).map((l) => l.text).join("\n")).split(/\r?\n/);
  const sampleText = isSynced ? parsed.map((l) => l.text).join(" ") : plainLines.join(" ");
  const lang = detectLyricsLanguage(sampleText);
  const transMeta = getLyricsTranslationMeta(lang, fipLyricsOtherTargetLang);
  const sourceLines = isSynced ? parsed.map((l) => l.text) : plainLines;
  const dirEnabled = isTranslationEnabledForState({
    canTranslate: transMeta.canTranslate,
    lang,
    targetLang: transMeta.targetLang
  });

  let initialTranslations = [];
  if (dirEnabled) {
    const cacheKey = getLyricsTransCacheKey(nextTrackKey, transMeta.targetLang);
    const cacheRes = await chrome.storage.local.get({ fipLyricsTransCache: {} });
    const cached = cacheRes.fipLyricsTransCache && cacheRes.fipLyricsTransCache[cacheKey];
    if (cached && Array.isArray(cached.translations) && cached.translations.length === sourceLines.length) {
      initialTranslations = cached.translations;
    }
  }

  fipLastLyricsRenderData = {
    track,
    modeLabel: isSynced ? `${sourceLabel} \u00b7 synced` : `${sourceLabel} \u00b7 full text`,
    isSynced,
    lang,
    canTranslate: transMeta.canTranslate,
    targetLang: transMeta.targetLang,
    translateLabel: transMeta.label,
    isEnglish: lang === "en",
    syncedLines: isSynced ? parsed : [],
    plainLines: isSynced ? [] : plainLines,
    translations: initialTranslations,
    _translationPromise: null,
    _translationTargetLang: ""
  };

  bodyEl.classList.remove("fip-lyrics-compact");
  if (toolbar) toolbar.classList.remove("d-none");
  if (altBtn) altBtn.classList.remove("d-none");
  if (pinBtn) pinBtn.classList.remove("d-none");
  renderInlineLyricsFromState(fipLastLyricsRenderData);
  if (isSynced && window.SuperFipSyncEngine) {
    window.SuperFipSyncEngine.setTrackContext({
      trackKey: nextTrackKey,
      trackStartTs: fipLyricsTrackStartTs,
      stationKey: currentStationKey,
      streamMode: fipActiveStreamMode || "hls",
      isOtherArtist: Boolean(data.isOtherArtist),
      parsedLines: parsed
    });
    updateFipLyricsAutoSyncUI();
  }
  saveFipLyricsCacheAndMarkHistory(fipLastLyricsRenderData);
  if (shouldScroll) {
    scrollExpandedIntoView(document.getElementById("fip-lyrics-card"));
  }

  if (dirEnabled && fipLastLyricsRenderData.translations.length === 0) {
    await applyCurrentLyricsTranslationAndRender();
  }
}

function renderFipLyricsNotFoundState(track, nextTrackKey, shouldScroll) {
  const bodyEl = document.getElementById("fip-lyrics-body");
  const modeBadge = document.getElementById("fip-lyrics-mode-badge");
  const toolbar = document.getElementById("fip-lyrics-toolbar");
  const syncControls = document.getElementById("fip-lyrics-sync-controls");
  const speedControls = document.getElementById("fip-lyrics-speed-controls");
  const autoScrollWrap = document.getElementById("fip-lyrics-autoscroll-wrap");
  const translateWrap = document.getElementById("fip-lyrics-translate-wrap");
  const pinBtn = document.getElementById("fip-lyrics-pin-btn");
  const altBtn = document.getElementById("fip-lyrics-alt-btn");
  const altPanel = document.getElementById("fip-lyrics-alt-panel");
  if (!bodyEl) return;

  stopFipLyricsSync();
  fipLyricsParsedLines = [];
  fipLyricsActiveIndex = -1;
  resetFipLyricsTiming();
  fipLyricsCurrentCandidates = [];
  fipLyricsSelectedCandidateId = "";
  fipLyricsTrackStartTs = Number(track && track.start) || 0;
  fipLyricsCurrentTrackKey = nextTrackKey;
  fipLyricsStationKey = currentStationKey;
  fipLastLyricsRenderData = null;
  clearFipLyricsFind();
  updateFipLyricsSidebarTrackMeta(track);
  if (altPanel) altPanel.classList.add("d-none");
  if (altBtn) altBtn.classList.add("d-none");
  if (toolbar) toolbar.classList.add("d-none");
  if (syncControls) syncControls.classList.add("d-none");
  if (speedControls) speedControls.classList.add("d-none");
  if (autoScrollWrap) autoScrollWrap.classList.add("d-none");
  if (translateWrap) translateWrap.classList.add("d-none");
  if (pinBtn) pinBtn.classList.add("d-none");
  if (modeBadge) {
    modeBadge.classList.remove("d-none");
    modeBadge.textContent = i18nT("lyrics.notFound");
  }
  markFipPlayHistoryLyricsNotFound(nextTrackKey);
  chrome.storage.local.set({ fipPopoutLyricsState: null });
  const searchQuery = encodeURIComponent(`${(track && track.artist) || ""} ${(track && track.title) || ""} paroles lyrics`.trim());
  bodyEl.classList.add("fip-lyrics-compact");
  bodyEl.innerHTML = `<div class="fip-lyrics-empty-row"><span>${escapeHtml(i18nT("lyrics.notFoundDetail"))}</span><a href="https://www.google.com/search?q=${searchQuery}" target="_blank" class="btn btn-sm fip-btn">${escapeHtml(i18nT("lyrics.searchGoogle"))}</a></div>`;
  if (shouldScroll) {
    scrollExpandedIntoView(document.getElementById("fip-lyrics-card"));
  }
}

async function openFipLyricsForTrack(track, options = {}) {
  const shouldScroll = Boolean(options && options.scrollIntoView);
  const hasPrefetchedData = Boolean(options && options.hasPrefetchedData);
  const prefetchedData = options ? options.prefetchedData : null;
  const collapseBody = document.getElementById("fip-lyrics-collapse-body");
  const toolbar = document.getElementById("fip-lyrics-toolbar");
  const bodyEl = document.getElementById("fip-lyrics-body");
  const modeBadge = document.getElementById("fip-lyrics-mode-badge");
  const syncControls = document.getElementById("fip-lyrics-sync-controls");
  const autoScrollWrap = document.getElementById("fip-lyrics-autoscroll-wrap");
  if (!collapseBody || !bodyEl) return;

  const nextTrackKey = getFipTrackCacheKey(track.artist, track.title);
  if (nextTrackKey === fipLyricsCurrentTrackKey && fipLyricsLoadingTrackKey === nextTrackKey) {
    collapseBody.classList.remove("d-none");
    updateFipLyricsToggleLabel();
    if (shouldScroll) {
      scrollExpandedIntoView(document.getElementById("fip-lyrics-card"));
    }
    return;
  }

  if (hasPrefetchedData) {
    collapseBody.classList.remove("d-none");
    updateFipLyricsToggleLabel();
    if (prefetchedData) {
      fipLyricsCurrentCandidates = [];
      fipLyricsSelectedCandidateId = "";
      const altPanelEl = document.getElementById("fip-lyrics-alt-panel");
      if (altPanelEl) altPanelEl.classList.add("d-none");
      await applyLyricsCandidate(track, prefetchedData, { scrollIntoView: shouldScroll, resetTiming: true, autoPick: true });
    } else {
      renderFipLyricsNotFoundState(track, nextTrackKey, shouldScroll);
    }
    return;
  }

  const keepExisting = Boolean(
    options &&
    options.keepExistingWhileSearching &&
    fipLastLyricsRenderData &&
    fipLyricsStationKey === currentStationKey
  );

  const reqSeq = ++fipLyricsRequestSeq;
  fipLyricsLoadingTrackKey = nextTrackKey;

  if (keepExisting) {
    collapseBody.classList.remove("d-none");
    updateFipLyricsToggleLabel();
    if (modeBadge) {
      modeBadge.classList.remove("d-none");
      modeBadge.textContent = i18nT("lyrics.searching");
    }
  } else {
    stopFipLyricsSync();
    fipLyricsParsedLines = [];
    fipLyricsActiveIndex = -1;
    if (nextTrackKey !== fipLyricsCurrentTrackKey) {
      resetFipLyricsTiming();
    }
    fipLyricsCurrentCandidates = [];
    fipLyricsSelectedCandidateId = "";
    const altPanelEl = document.getElementById("fip-lyrics-alt-panel");
    if (altPanelEl) altPanelEl.classList.add("d-none");
    const altBtnEl = document.getElementById("fip-lyrics-alt-btn");
    if (altBtnEl) altBtnEl.classList.add("d-none");
    fipLyricsTrackStartTs = Number(track.start) || 0;
    fipLyricsCurrentTrackKey = nextTrackKey;
    fipLyricsStationKey = currentStationKey;
    updateFipLyricsSidebarTrackMeta(track);

    collapseBody.classList.remove("d-none");
    const pinBtn = document.getElementById("fip-lyrics-pin-btn");
    const translateWrap = document.getElementById("fip-lyrics-translate-wrap");
    fipLastLyricsRenderData = null;
    updateFipLyricsToggleLabel();
    if (modeBadge) {
      modeBadge.classList.remove("d-none");
      modeBadge.textContent = i18nT("lyrics.searching");
    }
    if (toolbar) toolbar.classList.add("d-none");
    if (syncControls) syncControls.classList.add("d-none");
    if (autoScrollWrap) autoScrollWrap.classList.add("d-none");
    if (translateWrap) translateWrap.classList.add("d-none");
    if (pinBtn) pinBtn.classList.add("d-none");
    bodyEl.classList.add("fip-lyrics-compact");
    bodyEl.innerHTML = `<div class="fip-lyrics-empty-row"><span><span class="spinner-border spinner-border-sm me-2"></span>${escapeHtml(i18nT("lyrics.searchingProviders"))}</span></div>`;
    if (shouldScroll) {
      scrollExpandedIntoView(document.getElementById("fip-lyrics-card"));
    }
  }

  let data = null;
  const targetDurSec = (Number(track.end) > Number(track.start)) ? Number(track.end) - Number(track.start) : 0;
  try {
    data = await fetchLyricsFromLrclib(track.artist, track.title, targetDurSec);
  } finally {
    if (reqSeq === fipLyricsRequestSeq) {
      fipLyricsLoadingTrackKey = "";
    }
  }
  if (reqSeq !== fipLyricsRequestSeq) {
    return;
  }
  if (keepExisting && currentFipTrack && getFipTrackCacheKey(currentFipTrack.artist, currentFipTrack.title) !== nextTrackKey) {
    return;
  }
  if (!keepExisting && fipLyricsCurrentTrackKey !== nextTrackKey) {
    return;
  }

  if (!data) {
    renderFipLyricsNotFoundState(track, nextTrackKey, shouldScroll);
    return;
  }

  if (keepExisting) {
    fipLyricsCurrentCandidates = [];
    fipLyricsSelectedCandidateId = "";
    const altPanelEl = document.getElementById("fip-lyrics-alt-panel");
    if (altPanelEl) altPanelEl.classList.add("d-none");
  }
  await applyLyricsCandidate(track, data, { scrollIntoView: shouldScroll, resetTiming: keepExisting, autoPick: true });
}

async function classifyFipTrackWithGemini(track) {
  if (!track || (!track.title && !track.artist)) {
    return { error: "empty_track" };
  }
  if (track.title === "Unknown Track" && track.artist === "Unknown Artist") {
    return { error: "unknown_track" };
  }

  const cacheKey = getFipTrackCacheKey(track.artist, track.title);
  const res = await chrome.storage.local.get({
    fipRapCache: {},
    geminiApiKey: "",
    superfipAiProxyUrl: "",
    fipFastGeminiModel: "",
    lastWorkingGeminiModel: ""
  });
  const cache = res.fipRapCache || {};
  if (cache[cacheKey] && typeof cache[cacheKey].isRap === "boolean") {
    return {
      isRap: cache[cacheKey].isRap,
      isChanson: Boolean(cache[cacheKey].isChanson),
      genre: cache[cacheKey].genre || (cache[cacheKey].isRap ? "Rap/Hip-Hop" : "Non-rap"),
      cached: true,
      userOverride: Boolean(cache[cacheKey].userOverride)
    };
  }

  const apiKey = (res.geminiApiKey || "").trim();
  const proxyUrl = getEffectiveAiProxyUrl(res.superfipAiProxyUrl);
  if (!apiKey) {
    if (!proxyUrl) {
      return { error: "no_key" };
    }
    const proxied = await callAiProxyClassify(proxyUrl, track);
    if (proxied && !proxied.error) {
      const entry = {
        isRap: Boolean(proxied.isRap),
        isChanson: Boolean(proxied.isChanson),
        genre: proxied.genre,
        ts: Date.now()
      };
      await saveFipRapCacheEntry(cacheKey, entry);
      return {
        ...entry,
        cached: Boolean(proxied.proxyCached),
        elapsedMs: proxied.elapsedMs,
        model: proxied.model
      };
    }
    return proxied || { error: "api_error" };
  }

  const prompt = [
    "Classify this music track.",
    `Artist: ${track.artist || "Unknown"}`,
    `Title: ${track.title || "Unknown"}`,
    track.album ? `Album: ${track.album}` : "",
    track.year ? `Year: ${track.year}` : "",
    'Reply JSON only: {"isRap": true|false, "isChanson": true|false, "genre": "short genre"}.',
    "isRap=true for rap, hip-hop, trap, drill, boom bap, French rap, cloud rap, grime.",
    "isChanson=true for French chanson, variete francaise, or lyric-focused French songs."
  ].filter(Boolean).join("\n");

  let result = null;
  const preferredModel = res.fipFastGeminiModel || res.lastWorkingGeminiModel || "";

  if (preferredModel) {
    result = await callGeminiQuickJson(apiKey, preferredModel, prompt, 8000);
  }

  if (!result) {
    let candidateModels = await getAllAvailableGeminiModels(apiKey);
    if (candidateModels.length === 0) {
      candidateModels = ["gemini-2.5-flash-lite", "gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"];
    } else {
      // Sort flash-lite models first for lowest latency
      candidateModels.sort((a, b) => {
        const aScore = a.includes("flash-lite") ? 0 : (a.includes("flash") ? 1 : 2);
        const bScore = b.includes("flash-lite") ? 0 : (b.includes("flash") ? 1 : 2);
        return aScore - bScore;
      });
    }
    for (const model of candidateModels.slice(0, 4)) {
      if (model === preferredModel) continue;
      result = await callGeminiQuickJson(apiKey, model, prompt, 8000);
      if (result) break;
    }
  }

  if (!result) {
    return { error: "api_error" };
  }

  if (result.model && result.model !== res.fipFastGeminiModel) {
    chrome.storage.local.set({ fipFastGeminiModel: result.model });
  }

  try {
    const cleaned = result.text.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
    const parsed = JSON.parse(cleaned);
    const entry = {
      isRap: Boolean(parsed.isRap),
      isChanson: Boolean(parsed.isChanson),
      genre: (parsed.genre || (parsed.isRap ? "Rap/Hip-Hop" : "Non-rap")).toString().slice(0, 40),
      ts: Date.now()
    };
    await saveFipRapCacheEntry(cacheKey, entry);
    return { ...entry, cached: false, elapsedMs: result.elapsedMs, model: result.model };
  } catch (parseErr) {
    console.warn("Could not parse Gemini rap classification:", parseErr, result.text);
    return { error: "parse_error" };
  }
}

function normalizeFipStationLabel(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function sanitizeFipAlbumName(rawAlbum, station) {
  const str = typeof rawAlbum === "string" ? rawAlbum.trim() : "";
  if (!str) return "";
  const norm = normalizeFipStationLabel(str);
  if (!norm) return "";

  const blocked = new Set([
    "fip",
    "fip direct",
    "fip live",
    "fip radio",
    "fip world",
    "fip monde",
    "fip electro",
    "fip nouveautes",
    "fip culte",
    "fip cultes",
    "fip sacre francais",
    "fip hip hop",
    "fip hiphop",
    "radio france"
  ]);
  const addStationLabels = (st) => {
    if (!st) return;
    if (st.name) blocked.add(normalizeFipStationLabel(st.name));
    if (st.tag) blocked.add(normalizeFipStationLabel(st.tag));
    if (st.id) blocked.add(normalizeFipStationLabel(st.id));
  };
  if (typeof FIP_STATIONS === "object" && FIP_STATIONS) {
    Object.values(FIP_STATIONS).forEach(addStationLabels);
  }
  addStationLabels(station);

  if (blocked.has(norm)) return "";
  return str;
}

function buildTrackObjectFromPullSong(songData, station) {
  if (!songData) return null;
  const title = (songData.title || songData.name || "").trim();
  const artist = (songData.authors || songData.performers || (songData.highlightedArtists && songData.highlightedArtists[0]) || songData.artist || "").trim();
  if (!title || !artist) return null;
  const album = sanitizeFipAlbumName(songData.titreAlbum || songData.album?.title || songData.album || "", station);
  const year = songData.anneeEditionMusique || songData.releaseYear || songData.year || "";
  const label = songData.label || "";
  const cover = songData.visual || songData.coverUrl || songData.cover?.src || "./icons/superfip-logo.svg";
  const start = Number(songData.start) || 0;
  const end = Number(songData.end) || 0;
  return {
    title,
    artist,
    album,
    year,
    label,
    start,
    end,
    origin: station.name,
    stationTag: station.tag,
    coverUrl: cover,
    links: generateSearchLinks(artist, title)
  };
}

async function fetchStationLiveTrack(station, options = {}) {
  const heardDelaySec = (options && Number.isFinite(options.heardDelaySec) && options.heardDelaySec > 0)
    ? options.heardDelaySec
    : 0;
  let title = "";
  let artist = "";
  let album = "";
  let year = "";
  let label = "";
  let cover = "";
  let start = 0;
  let end = 0;
  let upcomingTrack = null;

  // 1. Try pullId first if available (provides rich metadata: album, year, label, start/end)
  if (station.pullId) {
    try {
      const pullUrl = "https://api.radiofrance.fr/livemeta/pull/" + station.pullId + "?ts=" + Date.now();
      const pullResp = await fetch(pullUrl);
      if (pullResp.ok) {
        const pullData = await pullResp.json();
        const wallNowTs = Math.floor(Date.now() / 1000);
        const lookupTs = heardDelaySec > 0 ? Math.floor(Date.now() / 1000 - heardDelaySec) : wallNowTs;
        const steps = Object.values(pullData.steps || {});
        // Strictly prefer song steps that have already started at heard playback time
        let songs = steps.filter((s) => s && s.embedType === "song");
        if (songs.length === 0) {
          songs = steps.filter((s) => s && s.title && (Number(s.start) || 0) <= lookupTs && ((Number(s.end) || 0) - (Number(s.start) || 0)) < 1200);
        }
        const startedSongs = songs.filter((s) => (Number(s.start) || 0) <= lookupTs);
        let songData = startedSongs.find((s) => s.start <= lookupTs && lookupTs <= s.end);
        if (!songData && startedSongs.length > 0) {
          startedSongs.sort((a, b) => (b.start || 0) - (a.start || 0));
          songData = startedSongs[0];
        }
        if (songData) {
          title = songData.title || songData.name || "";
          artist = songData.authors || songData.performers || (songData.highlightedArtists && songData.highlightedArtists[0]) || songData.artist || "";
          album = songData.titreAlbum || songData.album?.title || songData.album || "";
          year = songData.anneeEditionMusique || songData.releaseYear || songData.year || "";
          label = songData.label || "";
          cover = songData.visual || songData.coverUrl || songData.cover?.src || "";
          start = Number(songData.start) || 0;
          end = Number(songData.end) || 0;

          if (heardDelaySec > 0) {
            const upcomingCandidates = songs
              .filter((s) => (Number(s.start) || 0) > start && (Number(s.start) || 0) <= wallNowTs + 2)
              .sort((a, b) => (Number(a.start) || 0) - (Number(b.start) || 0));
            if (upcomingCandidates.length > 0) {
              const builtNext = buildTrackObjectFromPullSong(upcomingCandidates[0], station);
              if (builtNext && getFipTrackCacheKey(builtNext.artist, builtNext.title) !== getFipTrackCacheKey(artist, title)) {
                upcomingTrack = builtNext;
              }
            }
          }
        }
      }
    } catch (pullErr) {
      console.warn("Pull fetch failed, falling back to live endpoint:", pullErr);
    }
  }

  // 2. If no song from pull, fetch transistor live endpoint
  if (!title || !artist) {
    const liveUrl = "https://api.radiofrance.fr/livemeta/live/" + station.stationId + "/transistor_musical_player?ts=" + Date.now();
    const liveResp = await fetch(liveUrl);
    if (liveResp.ok) {
      const liveData = await liveResp.json();
      const now = liveData.now || {};
      const secondLine = (now.secondLine || "").trim();
      if (secondLine.includes(" \u2022 ")) {
        const parts = secondLine.split(" \u2022 ");
        artist = parts[0].trim();
        title = parts.slice(1).join(" \u2022 ").trim();
      } else if (secondLine.includes(" - ")) {
        const parts = secondLine.split(" - ");
        artist = parts[0].trim();
        title = parts.slice(1).join(" - ").trim();
      } else if (secondLine) {
        title = secondLine;
        artist = now.firstLine || station.name;
      }

      if (!cover && now.cover) {
        cover = "https://www.radiofrance.fr/pikapi/images/" + now.cover + "/400x400";
      }

      if (!start && now.startTime) {
        start = Number(now.startTime) || 0;
      }

      if (!end && now.endTime) {
        end = Number(now.endTime) || 0;
      }
    }
  }

  title = title || "Unknown Track";
  artist = artist || "Unknown Artist";
  album = sanitizeFipAlbumName(album, station);
  cover = cover || "./icons/superfip-logo.svg";

  const resultTrack = {
    title,
    artist,
    album,
    year,
    label,
    start,
    end,
    origin: station.name,
    stationTag: station.tag,
    coverUrl: cover,
    links: generateSearchLinks(artist, title)
  };
  seedFipPeekCacheFromTrack(station.id, resultTrack);
  if (upcomingTrack) {
    resultTrack._upcomingTrack = upcomingTrack;
  }
  return resultTrack;
}

function renderFipTrackUI(track, station) {
  const titleEl = document.getElementById("fip-title");
  const artistEl = document.getElementById("fip-artist");
  const albumEl = document.getElementById("fip-album");
  const nowStationEl = document.getElementById("fip-now-station-name");
  const coverEl = document.getElementById("fip-cover");

  currentFipTrack = track;
  titleEl.textContent = track.title;
  artistEl.textContent = track.artist;
  const cleanAlbum = sanitizeFipAlbumName(track.album, station);
  const albumText = [cleanAlbum, track.year].filter(Boolean).join(" - ");
  if (albumEl) {
    albumEl.textContent = albumText;
    albumEl.classList.toggle("d-none", !albumText);
  }
  if (nowStationEl && station) {
    nowStationEl.textContent = station.name;
  }
  coverEl.src = track.coverUrl;
  updateSearchLinks("fip-link-", track.links);
  updateFipLyricsSidebarTrackMeta(track);
  recordFipPlayHistoryTrack(track, station);
}

async function evaluateAntiRapForTrack(track, stationKey, seq, options = {}) {
  if (fipIsSwitching) {
    return;
  }

  const monitorAntiRap = fipAntiRapEnabled && isFipAntiRapMonitoredStation(stationKey);
  setFipGenreBadge("Checking genre...", "bg-light text-secondary border");
  updateFipLyricsButtonVisibility(false);

  const verdict = await classifyFipTrackWithGemini(track);
  if (seq !== fipCheckSequence) return;

  if (verdict.error === "no_key") {
    setFipGenreBadge("AI not set", "bg-light text-muted border", i18nT("deck.aiNotSetTip"));
    if (monitorAntiRap) {
      showFipAntiRapAlert(
        "alert-warning",
        "!",
        i18nT("antirap.noKeyAlert"),
        false,
        true
      );
    }
    return;
  }

  if (verdict.error) {
    setFipGenreBadge("Genre unknown", "bg-light text-muted border");
    if (stationKey === "fip_sacre_francais") {
      updateFipLyricsButtonVisibility(true);
    }
    scheduleNextFipCheck(track.end);
    return;
  }

  const tip = verdict.cached
    ? i18nT("deck.cachedClassification")
    : `${verdict.model || "Gemini"} (${verdict.elapsedMs || "?"}ms)`;

  // Pre-populate the editable Genre input in Save to Music Library (only if not manually edited for this track)
  const genreInput = document.getElementById("fip-input-genre");
  const trackKey = getFipTrackCacheKey(track.artist, track.title);
  if (genreInput && verdict.genre) {
    if (genreInput.getAttribute("data-track-key") !== trackKey || !genreInput.value.trim()) {
      genreInput.value = verdict.genre;
      genreInput.setAttribute("data-track-key", trackKey);
    }
  }
  if (currentFipTrack && getFipTrackCacheKey(currentFipTrack.artist, currentFipTrack.title) === trackKey) {
    currentFipTrack.genre = verdict.genre || "";
  }
  updateFipPlayHistoryGenre(trackKey, verdict);

  // Auto-open and load lyrics based on preference
  const shouldAutoSearchLyrics = fipLyricsSearchMode === "always" || isChansonGenre(verdict, stationKey);
  const currentKey = getFipTrackCacheKey(track.artist, track.title);
  if (shouldAutoSearchLyrics) {
    if (fipLyricsCurrentTrackKey === currentKey && (fipLyricsLoadingTrackKey === currentKey || fipLastLyricsRenderData)) {
      if (
        fipLastLyricsRenderData &&
        fipLastLyricsRenderData.canTranslate &&
        isTranslationEnabledForState(fipLastLyricsRenderData) &&
        (!fipLastLyricsRenderData.translations || fipLastLyricsRenderData.translations.length === 0)
      ) {
        applyCurrentLyricsTranslationAndRender();
      }
    } else {
      openFipLyricsForTrack(track, {
        keepExistingWhileSearching: stationKey === fipLyricsStationKey && Boolean(fipLastLyricsRenderData),
        hasPrefetchedData: Boolean(options && options.hasPrefetchedLyrics),
        prefetchedData: options ? options.prefetchedLyrics : null
      });
    }
  } else {
    if (fipLyricsCurrentTrackKey && fipLyricsCurrentTrackKey !== currentKey) {
      closeFipLyricsCard(i18nT("lyrics.chansonOnlyHint"));
      fipLastLyricsRenderData = null;
      fipLyricsCurrentTrackKey = "";
      const toolbar = document.getElementById("fip-lyrics-toolbar");
      const modeBadge = document.getElementById("fip-lyrics-mode-badge");
      if (toolbar) toolbar.classList.add("d-none");
      if (modeBadge) {
        modeBadge.textContent = "";
        modeBadge.classList.add("d-none");
      }
    }
  }

  if (!verdict.isRap) {
    setFipGenreBadge(verdict.genre, "bg-success-subtle text-success border border-success-subtle", tip);
    scheduleNextFipCheck(track.end);
    return;
  }

  // Track is rap: always display badge, only auto-switch if enabled on FIP / FIP Nouveautes
  setFipGenreBadge(`\ud83e\udd22 ${verdict.genre}`, "bg-danger-subtle text-danger border border-danger-subtle", tip);
  if (!monitorAntiRap) {
    scheduleNextFipCheck(track.end);
    return;
  }

  // Rap detected on monitored station!
  const currentStation = FIP_STATIONS[stationKey];
  const currentLabel = formatFipTrackLabel(track);

  const audioEl = document.getElementById("fip-audio-element");
  const isPlaying = isFipAudioPlaying(audioEl);
  if (!isPlaying) {
    showFipAntiRapAlert(
      "alert-warning",
      "\ud83e\udd22",
      i18nT("antirap.detectedStopped", { station: currentStation.name, track: currentLabel, genre: verdict.genre || "Rap" }),
      true,
      false,
      [stationKey]
    );
    fipLastSkippedTrack = track;
    fipLastSkippedFromStation = stationKey;
    return;
  }

  // Switch automatically across the 5 Strike-monitored core FIP stations
  fipIsSwitching = true;
  try {
    // Hip-Hop (non-core) starts the search from the first core station
    const startIdx = FIP_STRIKE_STATIONS.indexOf(stationKey);
    const isCoreOrigin = startIdx >= 0;
    const skippedKeys = [stationKey];
    const skippedEntries = [{
      stationKey,
      stationName: currentStation.name,
      trackLabel: currentLabel,
      artist: track.artist || "",
      title: track.title || "",
      genre: verdict.genre || "Rap",
      isCore: isCoreOrigin
    }];
    const skippedSummaries = [`${currentStation.name} ("${currentLabel}", genre: ${verdict.genre || "Rap"})`];
    fipLastSkippedTrack = track;
    fipLastSkippedFromStation = stationKey;

    let safeKey = null;
    let safeTrack = null;
    let safeVerdict = null;

    const maxStep = isCoreOrigin ? FIP_STRIKE_STATIONS.length - 1 : FIP_STRIKE_STATIONS.length;
    for (let step = 1; step <= maxStep; step++) {
      const candidateKey = FIP_STRIKE_STATIONS[(startIdx + step) % FIP_STRIKE_STATIONS.length];
      const candidateStation = FIP_STATIONS[candidateKey];
      if (!candidateStation) continue;

      setFipGenreBadge(`Checking ${candidateStation.name}...`, "bg-warning-subtle text-dark border border-warning");
      const candidateTrack = await fetchStationLiveTrack(candidateStation);
      const candidateVerdict = await classifyFipTrackWithGemini(candidateTrack);

      if (candidateVerdict && candidateVerdict.isRap === true) {
        const candidateLabel = formatFipTrackLabel(candidateTrack);
        skippedKeys.push(candidateKey);
        skippedEntries.push({
          stationKey: candidateKey,
          stationName: candidateStation.name,
          trackLabel: candidateLabel,
          artist: candidateTrack.artist || "",
          title: candidateTrack.title || "",
          genre: candidateVerdict.genre || "Rap",
          isCore: true
        });
        skippedSummaries.push(`${candidateStation.name} ("${candidateLabel}", genre: ${candidateVerdict.genre || "Rap"})`);
      } else {
        safeKey = candidateKey;
        safeTrack = candidateTrack;
        safeVerdict = candidateVerdict;
        break;
      }
    }

    const totalStations = FIP_STRIKE_STATIONS.length;
    const coreSkippedCount = skippedKeys.filter((k) => FIP_STRIKE_STATIONS.includes(k)).length;
    const tierInfo = getFipStrikeTier(coreSkippedCount, totalStations);
    // Only core stations count toward complaint emails and history (Hip-Hop never does)
    const coreEntries = skippedEntries.filter((e) => e.isCore);
    const switchedToLabel = safeKey && FIP_STATIONS[safeKey] ? FIP_STATIONS[safeKey].name : i18nT("antirap.pausedStrike");
    await recordFipRapRejections(skippedEntries, switchedToLabel);

    if (!safeKey) {
      // ALL 5 core FIP stations are playing rap at the same time: STRIKE!
      clearFipAutoCheckTimer();
      stopFipAudioStream(audioEl);
      setFipPlayButtonState(false);
      setFipStoppedState(true);
      updateFipStationButtonsUI();
      setFipGenreBadge(`STRIKE! ${totalStations}/${totalStations} rap`, "bg-danger text-white");
      const complaintEmail = buildFipComplaintEmail(coreEntries, true, "", tierInfo);
      await recordFipStrikeEvent(tierInfo, coreEntries, "", complaintEmail);
      showFipAntiRapAlert(
        "alert-danger",
        "\ud83c\udfb3\ud83e\udd22",
        i18nT("antirap.strikeAlert", { total: totalStations, summaries: skippedSummaries.join(" \u00b7 ") }),
        true,
        false,
        skippedKeys,
        complaintEmail
      );
    } else {
      const safeStation = FIP_STATIONS[safeKey];
      await switchFipStation(safeKey, true);
      renderFipTrackUI(safeTrack, safeStation);
      if (safeVerdict && !safeVerdict.error && !safeVerdict.isRap) {
        const safeTip = safeVerdict.cached
          ? i18nT("deck.cachedClassification")
          : `${safeVerdict.model || "Gemini"} (${safeVerdict.elapsedMs || "?"}ms)`;
        setFipGenreBadge(safeVerdict.genre, "bg-success-subtle text-success border border-success-subtle", safeTip);
        updateFipPlayHistoryGenre(getFipTrackCacheKey(safeTrack.artist, safeTrack.title), safeVerdict);
      } else {
        setFipGenreBadge("Switched", "bg-warning-subtle text-dark border border-warning");
      }

      const isMultiSkip = skippedKeys.length > 1;
      const emoji = isMultiSkip ? "\ud83e\udd22".repeat(Math.min(skippedKeys.length, 3)) : "\ud83e\udd22";
      const alertClass = isMultiSkip ? "alert-danger" : "alert-warning";
      const msg = isMultiSkip && tierInfo
        ? i18nT("antirap.multiSkipAlert", { tier: tierInfo.label, summaries: skippedSummaries.join(" \u00b7 "), safe: safeStation.name })
        : i18nT("antirap.singleSkipAlert", { station: currentStation.name, track: currentLabel, genre: verdict.genre || "Rap", safe: safeStation.name });
      const isCoreMulti = coreEntries.length > 1;
      const complaintEmail = isCoreMulti
        ? buildFipComplaintEmail(coreEntries, false, safeStation.name, tierInfo)
        : "";
      if (isCoreMulti && tierInfo) {
        await recordFipStrikeEvent(tierInfo, coreEntries, safeStation.name, complaintEmail);
      }

      showFipAntiRapAlert(alertClass, emoji, msg, true, false, skippedKeys, complaintEmail);
      scheduleNextFipCheck(safeTrack.end);
    }
  } finally {
    fipIsSwitching = false;
  }
}

async function refreshFipLive(isAutoPoll = false) {
  const loadingEl = document.getElementById("fip-loading");
  const loadingTextEl = document.getElementById("fip-loading-text");
  const contentEl = document.getElementById("fip-content");
  const titleEl = document.getElementById("fip-title");
  const artistEl = document.getElementById("fip-artist");
  const albumEl = document.getElementById("fip-album");
  const coverEl = document.getElementById("fip-cover");

  const stationKey = currentStationKey;
  const station = getActiveStation();
  const seq = ++fipCheckSequence;

  if (!isAutoPoll && loadingTextEl) {
    loadingTextEl.textContent = i18nT("deck.fetchingFromStation", { station: station.name });
  }

  let track = null;
  const netDelaySec = getCurrentFipPlaybackDelaySec();
  if (!isAutoPoll) {
    clearPendingFipTrack();
  }
  try {
    if (!isAutoPoll) {
      loadingEl.classList.remove("d-none");
      contentEl.classList.add("opacity-50");
    }

    track = await fetchStationLiveTrack(station, { heardDelaySec: netDelaySec });
    if (seq !== fipCheckSequence) return;

    const newTrackKey = getFipTrackCacheKey(track.artist, track.title);
    const sameTrackAsBefore = (
      isAutoPoll &&
      newTrackKey === fipLastRenderedTrackKey &&
      stationKey === fipLastRenderedStationKey
    );

    if (sameTrackAsBefore) {
      if (track._upcomingTrack) {
        const waitSec = computePendingTransitionWaitSec(
          track._upcomingTrack,
          currentFipTrack || track,
          Date.now() / 1000,
          netDelaySec
        );
        if (waitSec >= 1.5) {
          stagePendingFipTrack(track._upcomingTrack, station, stationKey, waitSec);
          return;
        }
      }
      // Avoid flickering, re-calling Gemini, or re-fetching lyrics during boundary fast-polling
      scheduleNextFipCheck(track.end);
      return;
    }

    const audioEl = document.getElementById("fip-audio-element");
    const canStage = (
      isAutoPoll &&
      Boolean(fipLastRenderedTrackKey) &&
      stationKey === fipLastRenderedStationKey &&
      isFipAudioPlaying(audioEl)
    );
    if (canStage) {
      const waitSec = computePendingTransitionWaitSec(
        track,
        currentFipTrack,
        Date.now() / 1000,
        netDelaySec
      );
      if (waitSec >= 1.5) {
        stagePendingFipTrack(track, station, stationKey, waitSec);
        return;
      }
    }

    const prevStationKey = fipLastRenderedStationKey;
    clearPendingFipTrack();
    fipLastRenderedTrackKey = newTrackKey;
    fipLastRenderedStationKey = stationKey;
    fipBoundaryRetryCount = 0;
    renderFipTrackUI(track, station);
    seedFipPeekCacheFromTrack(station.id, track);

    // Only clear lyrics card immediately when switching to a different station;
    // on the same station, keep current lyrics visible until the next track's lyrics resolve.
    if (fipLyricsCurrentTrackKey && newTrackKey !== fipLyricsCurrentTrackKey && prevStationKey && stationKey !== prevStationKey) {
      resetFipLyricsTiming();
      closeFipLyricsCard(i18nT("lyrics.checkingNewTrack"));
    }
  } catch (err) {
    console.warn("Could not fetch FIP live directly:", err);
    if (!isAutoPoll) {
      titleEl.textContent = station.name + " Live";
      artistEl.textContent = "Radio France";
      albumEl.textContent = i18nT("deck.clickRefreshOrWeb");
      coverEl.src = "./icons/superfip-logo.svg";
    } else {
      scheduleNextFipCheck(0);
      return;
    }
  } finally {
    loadingEl.classList.add("d-none");
    contentEl.classList.remove("opacity-50");
  }

  // Run genre check on all FIP stations after hiding the spinner so the UI stays responsive
  if (track) {
    evaluateAntiRapForTrack(track, stationKey, seq);
  }
}

function generateSearchLinks(artist, title) {
  const query = encodeURIComponent((artist + " " + title).trim());
  return {
    youtube: `https://www.youtube.com/results?search_query=${query}`,
    discogs: `https://www.discogs.com/search/?q=${query}&type=all`,
    spotify: `https://open.spotify.com/search/${query}`,
    wikipedia: `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(artist)}`,
    bandcamp: `https://bandcamp.com/search?q=${query}`
  };
}

function setupFipSearchLaunchpad() {
  const wrap = document.getElementById("fip-links-container");
  const triggerBtn = document.getElementById("fip-search-trigger-btn");
  const tray = document.getElementById("fip-search-tray");
  if (!wrap || !triggerBtn || !tray) return;

  const positionTray = () => {
    tray.style.setProperty("--fip-tray-shift", "0px");
    tray.classList.remove("is-flipped-up");
    const deckCard = tray.closest(".fip-deck-card");
    const cardRect = deckCard ? deckCard.getBoundingClientRect() : null;
    const boundLeft = cardRect ? Math.max(8, cardRect.left + 8) : 8;
    const boundRight = cardRect ? Math.min(window.innerWidth - 8, cardRect.right - 8) : window.innerWidth - 8;
    const rect = tray.getBoundingClientRect();
    let dx = 0;
    if (rect.right > boundRight) dx = boundRight - rect.right;
    if (rect.left + dx < boundLeft) dx = boundLeft - rect.left;
    tray.style.setProperty("--fip-tray-shift", `${Math.round(dx)}px`);
    if (rect.bottom > window.innerHeight - 10 && rect.top > rect.height + 16) {
      tray.classList.add("is-flipped-up");
    }
  };

  const setOpen = (open) => {
    const isOpen = Boolean(open);
    tray.classList.toggle("is-open", isOpen);
    tray.setAttribute("aria-hidden", isOpen ? "false" : "true");
    triggerBtn.classList.toggle("is-open", isOpen);
    triggerBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    if (isOpen) {
      positionTray();
    }
  };

  triggerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!tray.classList.contains("is-open"));
  });

  tray.addEventListener("click", (e) => {
    if (e.target.closest(".fip-search-tile")) {
      setOpen(false);
    }
  });

  document.addEventListener("click", (e) => {
    if (!tray.classList.contains("is-open")) return;
    if (!wrap.contains(e.target)) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && tray.classList.contains("is-open")) {
      setOpen(false);
      triggerBtn.focus();
    }
  });
}

function updateSearchLinks(prefix, links) {
  const yt = document.getElementById(prefix + "yt");
  const discogs = document.getElementById(prefix + "discogs");
  const spotify = document.getElementById(prefix + "spotify");
  const wiki = document.getElementById(prefix + "wiki");
  const bandcamp = document.getElementById(prefix + "bandcamp");

  if (yt && links.youtube) yt.href = links.youtube;
  if (discogs && links.discogs) discogs.href = links.discogs;
  if (spotify && links.spotify) spotify.href = links.spotify;
  if (wiki && links.wikipedia) wiki.href = links.wikipedia;
  if (bandcamp && links.bandcamp) bandcamp.href = links.bandcamp;
}

function getUniqueLibraryNotes() {
  const seen = new Set();
  const sorted = currentLibrary
    .slice()
    .sort((a, b) => Number(b.updatedAt || b.createdAt || 0) - Number(a.updatedAt || a.createdAt || 0));
  const out = [];
  sorted.forEach((t) => {
    const raw = String((t && t.notes) || "").trim();
    if (!raw) return;
    const key = raw.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    out.push(raw);
  });
  return out;
}

function renderFipNotesMenu(filterText = "") {
  const menuEl = document.getElementById("fip-notes-menu");
  const inputEl = document.getElementById("fip-input-notes");
  if (!menuEl || !inputEl) return;

  const q = String(filterText || "").trim().toLowerCase();
  const allNotes = getUniqueLibraryNotes();
  const matches = q ? allNotes.filter((n) => n.toLowerCase().includes(q)) : allNotes;

  if (matches.length === 0) {
    menuEl.classList.add("d-none");
    menuEl.innerHTML = "";
    return;
  }

  menuEl.innerHTML = "";
  matches.slice(0, 20).forEach((note) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "fip-notes-menu-item";
    btn.setAttribute("role", "option");
    btn.textContent = note;
    btn.title = note;
    btn.addEventListener("mousedown", (e) => {
      e.preventDefault();
      inputEl.value = note;
      menuEl.classList.add("d-none");
      inputEl.focus();
    });
    menuEl.appendChild(btn);
  });
  menuEl.classList.remove("d-none");
}

function setupFipNotesAutocomplete() {
  const inputEl = document.getElementById("fip-input-notes");
  const menuEl = document.getElementById("fip-notes-menu");
  if (!inputEl || !menuEl) return;

  inputEl.addEventListener("focus", () => renderFipNotesMenu(inputEl.value));
  inputEl.addEventListener("click", () => renderFipNotesMenu(inputEl.value));
  inputEl.addEventListener("input", () => renderFipNotesMenu(inputEl.value));
  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      menuEl.classList.add("d-none");
    }
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".fip-notes-combobox")) {
      menuEl.classList.add("d-none");
    }
  });
}

// 2. GLOBAL MUSIC LIBRARY MODULE
let fipLibraryPopoutWindowId = null;
let fipLibraryPoppedOut = false;
let fipSavedTracksExpanded = false;

function closeLibraryPopoutWindowIfOpen() {
  if (fipLibraryPopoutWindowId !== null && chrome.windows && typeof chrome.windows.remove === "function") {
    const wid = fipLibraryPopoutWindowId;
    fipLibraryPopoutWindowId = null;
    chrome.windows.remove(wid).catch(() => {});
  } else {
    fipLibraryPopoutWindowId = null;
  }
  fipLibraryPoppedOut = false;
  syncFipLibraryPopoutUI();
}

function syncFipLibraryPopoutUI() {
  const popoutBtn = document.getElementById("library-popout-btn");
  const poppedBadge = document.getElementById("library-popped-badge");
  if (popoutBtn) {
    popoutBtn.classList.toggle("is-active", fipLibraryPoppedOut);
    popoutBtn.setAttribute("aria-pressed", fipLibraryPoppedOut ? "true" : "false");
    popoutBtn.title = i18nT(fipLibraryPoppedOut ? "lib.popOutActiveTitle" : "lib.popOutTitle");
  }
  if (poppedBadge) {
    poppedBadge.classList.toggle("d-none", !fipLibraryPoppedOut);
  }
}

function setFipSavedTracksExpanded(expanded, options = {}) {
  if (expanded && fipLibraryPoppedOut && !options.keepPopoutOpen) {
    closeLibraryPopoutWindowIfOpen();
  }
  fipSavedTracksExpanded = Boolean(expanded);
  const bodyEl = document.getElementById("fip-saved-tracks-body");
  const collapseBtn = document.getElementById("library-saved-collapse-btn");
  if (bodyEl) {
    bodyEl.classList.toggle("d-none", !fipSavedTracksExpanded);
  }
  if (collapseBtn) {
    collapseBtn.classList.toggle("is-collapsed", !fipSavedTracksExpanded);
    collapseBtn.setAttribute("aria-expanded", fipSavedTracksExpanded ? "true" : "false");
  }
  if (fipSavedTracksExpanded && bodyEl) {
    scrollExpandedIntoView(bodyEl.closest(".card") || bodyEl);
  }
}

async function openLibraryPopoutWindow() {
  if (fipLibraryPopoutWindowId !== null) {
    try {
      await chrome.windows.update(fipLibraryPopoutWindowId, { focused: true });
      fipLibraryPoppedOut = true;
      syncFipLibraryPopoutUI();
      return;
    } catch (_err) {
      fipLibraryPopoutWindowId = null;
      fipLibraryPoppedOut = false;
    }
  }

  const popWidth = 520;
  const popHeight = Math.min(760, Math.max(540, Math.round(window.outerHeight || 680)));
  const pos = computeLyricsSideWindowBounds(popWidth, popHeight, 16);

  try {
    const created = await chrome.windows.create({
      url: chrome.runtime.getURL("library.html"),
      type: "popup",
      width: popWidth,
      height: popHeight,
      left: pos.left,
      top: pos.top
    });
    if (created && created.id !== undefined) {
      fipLibraryPopoutWindowId = created.id;
    }
    fipLibraryPoppedOut = true;
    setFipSavedTracksExpanded(false, { keepPopoutOpen: true });
    syncFipLibraryPopoutUI();
  } catch (_err) {
    fipLibraryPoppedOut = false;
    fipLibraryPopoutWindowId = null;
    syncFipLibraryPopoutUI();
    alert(i18nT("pop.popupBlocked"));
  }
}

function setupLibraryModule() {
  const savedHeader = document.getElementById("fip-saved-tracks-header");
  const savedCollapseBtn = document.getElementById("library-saved-collapse-btn");
  const popoutBtn = document.getElementById("library-popout-btn");
  const searchInput = document.getElementById("library-search-input");
  const filterOrigin = document.getElementById("library-filter-origin");
  const filterRating = document.getElementById("library-filter-rating");
  const filterTag = document.getElementById("library-filter-tag");
  const addBtn = document.getElementById("library-manual-add-btn");
  const modalSaveBtn = document.getElementById("modal-track-save-btn");

  const exportJsonBtn = document.getElementById("export-json-btn");
  const exportCsvBtn = document.getElementById("export-csv-btn");
  const importInput = document.getElementById("import-json-input");

  setFipSavedTracksExpanded(false);
  syncFipLibraryPopoutUI();

  if (savedCollapseBtn) {
    savedCollapseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setFipSavedTracksExpanded(!fipSavedTracksExpanded);
    });
  }
  if (savedHeader) {
    savedHeader.addEventListener("click", (e) => {
      if (e.target.closest("#library-popout-btn") || e.target.closest("#library-saved-collapse-btn")) return;
      setFipSavedTracksExpanded(!fipSavedTracksExpanded);
    });
  }
  if (popoutBtn) {
    popoutBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openLibraryPopoutWindow();
    });
  }

  searchInput.addEventListener("input", filterAndRenderLibrary);
  filterOrigin.addEventListener("change", filterAndRenderLibrary);
  filterRating.addEventListener("change", filterAndRenderLibrary);
  filterTag.addEventListener("change", filterAndRenderLibrary);

  addBtn.addEventListener("click", () => openTrackModal(null));
  modalSaveBtn.addEventListener("click", handleModalSave);

  exportJsonBtn.addEventListener("click", exportLibraryAsJson);
  exportCsvBtn.addEventListener("click", exportLibraryAsCsv);
  importInput.addEventListener("change", handleImportJson);

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") return;
    if (changes.fipLibraryReturnRequest && changes.fipLibraryReturnRequest.newValue) {
      fipLibraryPopoutWindowId = null;
      fipLibraryPoppedOut = false;
      syncFipLibraryPopoutUI();
      const saveBody = document.getElementById("fip-save-card-body");
      const saveBtn = document.getElementById("fip-save-collapse-btn");
      if (saveBody && saveBody.classList.contains("d-none")) {
        saveBody.classList.remove("d-none");
        if (saveBtn) {
          saveBtn.classList.remove("is-collapsed");
          saveBtn.setAttribute("aria-expanded", "true");
        }
        chrome.storage.local.set({ fipSaveCardCollapsed: false });
      }
      setFipSavedTracksExpanded(true, { keepPopoutOpen: true });
    }
    if (changes.fipLibraryPopoutClosed && changes.fipLibraryPopoutClosed.newValue) {
      fipLibraryPopoutWindowId = null;
      fipLibraryPoppedOut = false;
      syncFipLibraryPopoutUI();
    }
    if (changes.musicLibrary) {
      currentLibrary = Array.isArray(changes.musicLibrary.newValue)
        ? changes.musicLibrary.newValue
        : [];
      updateLibraryBadge();
      populateTagFilter();
      filterAndRenderLibrary();
    }
  });
}

async function loadLibrary() {
  const res = await chrome.storage.local.get({ musicLibrary: [] });
  currentLibrary = res.musicLibrary || [];
  updateLibraryBadge();
  populateTagFilter();
  filterAndRenderLibrary();
}

async function saveTrackToLibrary(track) {
  const existingIndex = currentLibrary.findIndex((t) => t.id === track.id);
  if (existingIndex >= 0) {
    currentLibrary[existingIndex] = track;
  } else {
    currentLibrary.unshift(track);
  }
  await chrome.storage.local.set({ musicLibrary: currentLibrary });
  updateLibraryBadge();
  populateTagFilter();
  filterAndRenderLibrary();
}

async function deleteTrackFromLibrary(trackId) {
  currentLibrary = currentLibrary.filter((t) => t.id !== trackId);
  await chrome.storage.local.set({ musicLibrary: currentLibrary });
  updateLibraryBadge();
  populateTagFilter();
  filterAndRenderLibrary();
}

function updateLibraryBadge() {
  const badge = document.getElementById("library-count-badge");
  if (badge) {
    badge.textContent = currentLibrary.length;
  }
  const savedBadge = document.getElementById("library-saved-count-badge");
  if (savedBadge) {
    savedBadge.textContent = currentLibrary.length;
  }
}

function populateTagFilter() {
  const tagSelect = document.getElementById("library-filter-tag");
  if (!tagSelect) return;

  const currentSelection = tagSelect.value;
  const tagSet = new Set();
  currentLibrary.forEach((t) => {
    (t.tags || []).forEach((tag) => tagSet.add(tag));
  });

  tagSelect.innerHTML = `<option value="">${escapeHtml(i18nT("lib.allTags"))}</option>`;
  Array.from(tagSet).sort().forEach((tag) => {
    const opt = document.createElement("option");
    opt.value = tag;
    opt.textContent = tag;
    if (tag === currentSelection) opt.selected = true;
    tagSelect.appendChild(opt);
  });
}

function filterAndRenderLibrary() {
  const container = document.getElementById("library-tracks-container");
  const emptyMsg = document.getElementById("library-empty-msg");
  const term = document.getElementById("library-search-input").value.toLowerCase().trim();
  const selectedOrigin = document.getElementById("library-filter-origin").value;
  const selectedRating = parseInt(document.getElementById("library-filter-rating").value, 10) || 0;
  const selectedTag = document.getElementById("library-filter-tag").value;

  const filtered = currentLibrary.filter((track) => {
    if (selectedOrigin && track.origin !== selectedOrigin) return false;
    if (selectedRating && (track.rating || 0) < selectedRating) return false;
    if (selectedTag && !(track.tags || []).includes(selectedTag)) return false;

    if (term) {
      const matchTitle = (track.title || "").toLowerCase().includes(term);
      const matchArtist = (track.artist || "").toLowerCase().includes(term);
      const matchAlbum = (track.album || "").toLowerCase().includes(term);
      const matchNotes = (track.notes || "").toLowerCase().includes(term);
      const matchTags = (track.tags || []).some((tg) => tg.toLowerCase().includes(term));
      if (!matchTitle && !matchArtist && !matchAlbum && !matchNotes && !matchTags) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = "";
    emptyMsg.classList.remove("d-none");
    return;
  }

  emptyMsg.classList.add("d-none");
  container.innerHTML = "";

  filtered.forEach((track) => {
    const card = document.createElement("div");
    card.className = "card shadow-sm p-2 track-card fip-lib-track-card";

    const tagBadges = (track.tags || [])
      .map((tag) => `<span class="tag-badge">#${escapeHtml(tag)}</span>`)
      .join(" ");

    const links = track.links || generateSearchLinks(track.artist, track.title);
    const createdStr = track.createdAt ? new Date(track.createdAt).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" }) : "";
    const updatedStr = (track.updatedAt && track.updatedAt !== track.createdAt) ? new Date(track.updatedAt).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" }) : "";

    card.innerHTML = `
      <div class="d-flex justify-content-between align-items-start mb-1">
        <div class="min-w-0 flex-grow-1 me-2">
          <div class="fip-lib-track-title text-truncate">${escapeHtml(track.title)}</div>
          <div class="small fip-lib-track-meta text-truncate">${escapeHtml(track.artist)} ${track.album ? `\u2022 <em>${escapeHtml(track.album)}</em>` : ""} ${track.year ? `(${escapeHtml(track.year)})` : ""}</div>
        </div>
        <div class="text-end flex-shrink-0">
          <span class="badge bg-secondary origin-badge">${escapeHtml(track.origin || "Manual")}</span>
          <div>${renderStarDisplay(track.rating || 0)}</div>
        </div>
      </div>
      ${track.notes ? `<div class="small fip-lib-track-meta mb-1 fst-italic">"${escapeHtml(track.notes)}"</div>` : ""}
      <div class="d-flex justify-content-between align-items-center fip-lib-track-meta mb-1" style="font-size:0.7rem;">
        <span>${createdStr ? escapeHtml(i18nT("lib.addedPrefix", { date: createdStr })) : ""}</span>
        ${updatedStr ? `<span>${escapeHtml(i18nT("lib.modPrefix", { date: updatedStr }))}</span>` : ""}
      </div>
      <div class="d-flex flex-wrap gap-1 align-items-center justify-content-between mt-1 pt-1 border-top fip-divider">
        <div class="d-flex flex-wrap gap-1 align-items-center">
          ${tagBadges}
        </div>
        <div class="d-flex gap-1 align-items-center">
          <a href="${links.youtube}" target="_blank" class="badge bg-danger text-decoration-none py-1">YT</a>
          <a href="${links.discogs}" target="_blank" class="badge bg-dark text-decoration-none py-1">Discogs</a>
          <a href="${links.spotify}" target="_blank" class="badge bg-success text-decoration-none py-1">Spotify</a>
          <button class="btn btn-sm btn-outline-secondary py-0 px-2 btn-edit-track" title="${escapeHtml(i18nT("lib.editTitle"))}" style="font-size:0.75rem;">${escapeHtml(i18nT("lib.edit"))}</button>
          <button class="btn btn-sm btn-outline-danger py-0 px-2 btn-delete-track" title="${escapeHtml(i18nT("lib.delTitle"))}" style="font-size:0.75rem;">${escapeHtml(i18nT("lib.del"))}</button>
        </div>
      </div>
    `;

    card.querySelector(".btn-edit-track").addEventListener("click", () => openTrackModal(track));
    card.querySelector(".btn-delete-track").addEventListener("click", () => {
      if (confirm(i18nT("lib.confirmRemove", { title: track.title }))) {
        deleteTrackFromLibrary(track.id);
      }
    });

    container.appendChild(card);
  });
}

function openTrackModal(track) {
  const modalIdEl = document.getElementById("modal-track-id");
  const modalTitleEl = document.getElementById("modal-track-title");
  const modalArtistEl = document.getElementById("modal-track-artist");
  const modalAlbumEl = document.getElementById("modal-track-album");
  const modalYearEl = document.getElementById("modal-track-year");
  const modalOriginEl = document.getElementById("modal-track-origin");
  const modalTagsEl = document.getElementById("modal-track-tags");
  const modalNotesEl = document.getElementById("modal-track-notes");
  const modalLabel = document.getElementById("trackModalLabel");

  if (track) {
    modalLabel.textContent = i18nT("modal.editTrack");
    modalIdEl.value = track.id;
    modalTitleEl.value = track.title || "";
    modalArtistEl.value = track.artist || "";
    modalAlbumEl.value = track.album || "";
    modalYearEl.value = track.year || "";
    modalOriginEl.value = track.origin || "Manual";
    modalTagsEl.value = (track.tags || []).join(", ");
    modalNotesEl.value = track.notes || "";
    setStarRating("modal-star-rating", track.rating || 0);
  } else {
    modalLabel.textContent = i18nT("modal.addNewTrack");
    modalIdEl.value = "";
    modalTitleEl.value = "";
    modalArtistEl.value = "";
    modalAlbumEl.value = "";
    modalYearEl.value = "";
    modalOriginEl.value = "Manual";
    modalTagsEl.value = "";
    modalNotesEl.value = "";
    setStarRating("modal-star-rating", 0);
  }

  if (trackModalInstance) {
    trackModalInstance.show();
  }
}

function handleModalSave() {
  const title = document.getElementById("modal-track-title").value.trim();
  const artist = document.getElementById("modal-track-artist").value.trim();
  if (!title || !artist) {
    alert(i18nT("modal.titleArtistRequired"));
    return;
  }

  const existingId = document.getElementById("modal-track-id").value;
  const existingTrack = existingId ? currentLibrary.find((t) => t.id === existingId) : null;
  const id = existingId || ("trk_" + Date.now() + "_" + Math.floor(Math.random() * 1000));
  const createdAt = existingTrack?.createdAt || Date.now();
  const updatedAt = Date.now();

  const album = document.getElementById("modal-track-album").value.trim();
  const year = document.getElementById("modal-track-year").value.trim();
  const origin = document.getElementById("modal-track-origin").value.trim() || "Manual";
  const tags = document.getElementById("modal-track-tags").value
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
  const notes = document.getElementById("modal-track-notes").value.trim();
  const rating = parseInt(document.getElementById("modal-star-rating").getAttribute("data-rating"), 10) || 0;

  const track = {
    id,
    title,
    artist,
    album,
    year,
    origin,
    tags,
    rating,
    notes,
    links: generateSearchLinks(artist, title),
    createdAt: createdAt,
    updatedAt: updatedAt
  };

  saveTrackToLibrary(track);

  if (trackModalInstance) {
    trackModalInstance.hide();
  }
}

function exportLibraryAsJson() {
  const jsonStr = JSON.stringify(currentLibrary, null, 2);
  downloadBlob(jsonStr, "music_library.json", "application/json");
}

function exportLibraryAsCsv() {
  const headers = ["ID", "Title", "Artist", "Album", "Year", "Origin", "Rating", "Tags", "Notes", "CreatedAt", "UpdatedAt"];
  const rows = currentLibrary.map((t) => [
    t.id,
    `"${(t.title || "").replace(/"/g, '""')}"`,
    `"${(t.artist || "").replace(/"/g, '""')}"`,
    `"${(t.album || "").replace(/"/g, '""')}"`,
    t.year || "",
    `"${(t.origin || "").replace(/"/g, '""')}"`,
    t.rating || 0,
    `"${(t.tags || []).join(",")}"`,
    `"${(t.notes || "").replace(/"/g, '""')}"`,
    t.createdAt ? `"${new Date(t.createdAt).toISOString()}"` : "",
    t.updatedAt ? `"${new Date(t.updatedAt).toISOString()}"` : (t.createdAt ? `"${new Date(t.createdAt).toISOString()}"` : "")
  ]);

  const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  downloadBlob(csvContent, "music_library.csv", "text/csv");
}

function handleImportJson(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async (e) => {
    try {
      const imported = JSON.parse(e.target.result);
      if (!Array.isArray(imported)) {
        throw new Error(i18nT("lib.invalidJsonFormat"));
      }

      let addedCount = 0;
      imported.forEach((item) => {
        if (item.title && item.artist) {
          const itemKey = (item.artist + " - " + item.title).toLowerCase();
          const exists = currentLibrary.some(
            (t) => t.id === item.id || (t.artist + " - " + t.title).toLowerCase() === itemKey
          );
          if (!exists) {
            if (!item.id) item.id = "trk_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
            if (!item.createdAt) item.createdAt = Date.now();
            if (!item.updatedAt) item.updatedAt = item.createdAt;
            currentLibrary.push(item);
            addedCount++;
          }
        }
      });

      await chrome.storage.local.set({ musicLibrary: currentLibrary });
      alert(i18nT("lib.importComplete", { count: addedCount }));
      updateLibraryBadge();
      populateTagFilter();
      filterAndRenderLibrary();
    } catch (err) {
      alert(i18nT("lib.importError", { error: err.message }));
    }
  };
  reader.readAsText(file);
}

function downloadBlob(content, filename, contentType) {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// 0. GLOBAL PARAMETERS MODULE
function setupGuiTunerModule(initialCfg) {
  const engine = window.GuiThemeEngine;
  if (!engine) return;

  const panel = document.getElementById("gui-tuner-panel");
  const toggleBtn = document.getElementById("btn-toggle-gui-tuner");
  const closeBtn = document.getElementById("tuner-close-btn");
  const paramsOpenBtn = document.getElementById("params-open-tuner-btn");
  const presetsGrid = document.getElementById("tuner-presets-grid");
  const favoritesGrid = document.getElementById("tuner-favorites-grid");
  const favNameInput = document.getElementById("tuner-fav-name-input");
  const favSaveBtn = document.getElementById("tuner-fav-save-btn");
  const randomBtn = document.getElementById("tuner-random-btn");
  const resetBtn = document.getElementById("tuner-reset-btn");
  const fontSelect = document.getElementById("tuner-font-select");
  const colorInputs = {
    bg: document.getElementById("tuner-color-bg"),
    surface: document.getElementById("tuner-color-surface"),
    accent: document.getElementById("tuner-color-accent"),
    text: document.getElementById("tuner-color-text"),
    border: document.getElementById("tuner-color-border")
  };
  const faders = Array.from(document.querySelectorAll("#gui-tuner-panel .mixer-fader"));
  const resetFaderBtns = Array.from(document.querySelectorAll("#gui-tuner-panel .mixer-reset-btn"));
  const pads = Array.from(document.querySelectorAll("#gui-tuner-panel .synth-pad"));
  const fxBurstTimers = {};
  const GUI_TUNER_IDLE_CLOSE_MS = 30000;
  let tunerIdleTimer = null;

  let currentCfg = engine.normalizeConfig(initialCfg || engine.DEFAULT_CONFIG);
  let lastCustomCfg = currentCfg.customColors ? engine.normalizeConfig(currentCfg) : null;
  let savedFavorites = [];

  function rememberCustomConfig(cfg, persist = true) {
    if (!cfg) return;
    lastCustomCfg = engine.normalizeConfig(Object.assign({}, cfg, { customColors: true }));
    if (persist && engine.saveLastCustomStyle) {
      engine.saveLastCustomStyle(lastCustomCfg);
    }
    syncCustomPresetButtonUI();
  }

  function syncCustomPresetButtonUI() {
    const customBtn = document.getElementById("tuner-preset-custom-btn");
    if (!customBtn) return;
    const dots = customBtn.querySelectorAll(".tuner-swatch-dot");
    if (!lastCustomCfg) {
      customBtn.disabled = true;
      customBtn.classList.remove("is-active");
      customBtn.title = i18nT("tuner.customEmptyTitle");
      const placeholders = ["#334155", "#475569", "#64748b"];
      dots.forEach((dot, idx) => {
        dot.style.backgroundColor = placeholders[idx] || "#475569";
      });
      return;
    }

    customBtn.disabled = false;
    customBtn.title = i18nT("tuner.customRestoreTitle");
    const swatches = [lastCustomCfg.bg, lastCustomCfg.surface, lastCustomCfg.accent];
    dots.forEach((dot, idx) => {
      dot.style.backgroundColor = swatches[idx] || lastCustomCfg.accent;
    });
    const isActive = Boolean(
      currentCfg.customColors || (engine.configsEqual && engine.configsEqual(currentCfg, lastCustomCfg))
    );
    customBtn.classList.toggle("is-active", isActive);
  }

  function updateGuiTunerBridge() {
    if (!panel || !toggleBtn || panel.classList.contains("d-none")) return;
    const btnRect = toggleBtn.getBoundingClientRect();
    const panelRect = panel.getBoundingClientRect();
    const isDirectlyAbove = btnRect.right > panelRect.left && btnRect.left < panelRect.right && panelRect.top >= btnRect.bottom - 2;
    if (!isDirectlyAbove) {
      toggleBtn.classList.add("no-bridge");
      return;
    }
    toggleBtn.classList.remove("no-bridge");
    const gapPx = Math.max(4, Math.round(panelRect.top - btnRect.bottom + 3));
    toggleBtn.style.setProperty("--tuner-bridge-h", `${gapPx}px`);
  }

  function clearTunerIdleTimer() {
    if (tunerIdleTimer) {
      clearTimeout(tunerIdleTimer);
      tunerIdleTimer = null;
    }
  }

  function resetTunerIdleTimer() {
    clearTunerIdleTimer();
    if (!panel || panel.classList.contains("d-none")) return;
    tunerIdleTimer = setTimeout(() => {
      tunerIdleTimer = null;
      if (panel && !panel.classList.contains("d-none")) {
        setPanelOpen(false);
      }
    }, GUI_TUNER_IDLE_CLOSE_MS);
  }

  function setPanelOpen(isOpen) {
    if (!panel) return;
    panel.classList.toggle("d-none", !isOpen);
    const appContainer = document.querySelector(".app-container");
    if (appContainer) {
      appContainer.classList.toggle("gui-tuner-open", isOpen);
    }
    if (toggleBtn) {
      toggleBtn.classList.toggle("is-open", isOpen);
      toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }
    if (isOpen) {
      requestAnimationFrame(updateGuiTunerBridge);
      resetTunerIdleTimer();
    } else {
      clearTunerIdleTimer();
    }
  }

  if (panel) {
    ["pointerdown", "click", "input", "change", "keydown", "wheel", "focusin"].forEach((evtName) => {
      panel.addEventListener(evtName, () => {
        if (!panel.classList.contains("d-none")) {
          resetTunerIdleTimer();
        }
      });
    });
  }

  window.addEventListener("resize", () => {
    if (panel && !panel.classList.contains("d-none")) {
      updateGuiTunerBridge();
    }
  });

  function formatFaderValue(key, val) {
    if (key === "borderWidth" || key === "radius") return `${val}px`;
    if (key === "hue") return `${val}\u00b0`;
    if (key === "saturation") return `${val}%`;
    return String(val);
  }

  function syncFaderUI(faderEl, value) {
    const key = faderEl.getAttribute("data-fader");
    const defaultVal = Number(faderEl.getAttribute("data-default"));
    faderEl.value = String(value);
    const readout = document.getElementById(`fader-val-${key}`);
    if (readout) {
      readout.textContent = formatFaderValue(key, value);
    }
    const resetBtnEl = resetFaderBtns.find((btn) => btn.getAttribute("data-reset-fader") === key);
    if (resetBtnEl) {
      resetBtnEl.classList.toggle("is-modified", Number(value) !== defaultVal);
    }
  }

  function triggerFxBurst(className, durationMs) {
    const root = document.documentElement;
    if (!root) return;
    if (fxBurstTimers[className]) {
      clearTimeout(fxBurstTimers[className]);
    }
    root.classList.remove(className);
    void root.offsetWidth;
    root.classList.add(className);
    fxBurstTimers[className] = setTimeout(() => {
      root.classList.remove(className);
      delete fxBurstTimers[className];
    }, durationMs);
  }

  function syncControlsFromConfig(cfg) {
    if (colorInputs.bg) colorInputs.bg.value = cfg.bg;
    if (colorInputs.surface) colorInputs.surface.value = cfg.surface;
    if (colorInputs.accent) colorInputs.accent.value = cfg.accent;
    if (colorInputs.text) colorInputs.text.value = cfg.text;
    if (colorInputs.border) colorInputs.border.value = cfg.border;
    if (fontSelect) fontSelect.value = cfg.font;

    if (presetsGrid) {
      const presetBtns = presetsGrid.querySelectorAll(".tuner-preset-btn:not(.tuner-preset-custom)");
      presetBtns.forEach((btn) => {
        const isActive = !cfg.customColors && btn.getAttribute("data-preset") === cfg.theme;
        btn.classList.toggle("is-active", isActive);
      });
    }

    syncCustomPresetButtonUI();

    faders.forEach((faderEl) => {
      const key = faderEl.getAttribute("data-fader");
      if (key && cfg[key] !== undefined) {
        syncFaderUI(faderEl, Number(cfg[key]));
      }
    });

    pads.forEach((padEl) => {
      const fxKey = padEl.getAttribute("data-fx");
      const active = Boolean(cfg.fx && cfg.fx[fxKey]);
      padEl.classList.toggle("is-on", active);
      padEl.setAttribute("aria-pressed", active ? "true" : "false");
    });

    syncFavoriteActiveState();
  }

  function syncFavoriteActiveState() {
    if (!favoritesGrid || !engine.configsEqual) return;
    const pills = favoritesGrid.querySelectorAll(".tuner-fav-pill");
    pills.forEach((pill) => {
      const favId = pill.getAttribute("data-fav-id");
      const fav = savedFavorites.find((item) => item.id === favId);
      pill.classList.toggle("is-active", Boolean(fav && engine.configsEqual(fav.config, currentCfg)));
    });
  }

  function renderFavoriteButtons() {
    if (!favoritesGrid) return;
    favoritesGrid.innerHTML = "";
    if (!savedFavorites || savedFavorites.length === 0) {
      const empty = document.createElement("span");
      empty.className = "tuner-fav-empty";
      empty.textContent = i18nT("tuner.favEmpty");
      favoritesGrid.appendChild(empty);
      return;
    }

    savedFavorites.forEach((fav) => {
      const pill = document.createElement("div");
      pill.className = "tuner-fav-pill";
      pill.setAttribute("role", "button");
      pill.setAttribute("tabindex", "0");
      pill.setAttribute("data-fav-id", fav.id);
      pill.title = i18nT("tuner.favApplyTitle", { name: fav.name });

      const swatches = document.createElement("span");
      swatches.className = "tuner-swatches";
      [fav.config.bg, fav.config.surface, fav.config.accent].forEach((hex) => {
        const dot = document.createElement("span");
        dot.className = "tuner-swatch-dot";
        dot.style.backgroundColor = hex;
        swatches.appendChild(dot);
      });

      const label = document.createElement("span");
      label.textContent = fav.name;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "tuner-fav-delete";
      delBtn.title = i18nT("tuner.favDeleteTitle", { name: fav.name });
      delBtn.setAttribute("aria-label", i18nT("tuner.favDeleteTitle", { name: fav.name }));
      delBtn.innerHTML = "&times;";
      delBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        savedFavorites = await engine.deleteFavoriteStyle(fav.id);
        renderFavoriteButtons();
      });

      pill.addEventListener("click", () => {
        applyAndSave(fav.config, true);
      });
      pill.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          applyAndSave(fav.config, true);
        }
      });

      pill.appendChild(swatches);
      pill.appendChild(label);
      pill.appendChild(delBtn);
      favoritesGrid.appendChild(pill);
    });

    syncFavoriteActiveState();
  }

  async function handleSaveFavorite() {
    if (!engine.saveFavoriteStyle) return;
    const rawName = favNameInput ? favNameInput.value : "";
    const result = await engine.saveFavoriteStyle(rawName, currentCfg);
    savedFavorites = result.favorites || [];
    if (favNameInput) favNameInput.value = "";
    renderFavoriteButtons();

    if (favSaveBtn) {
      favSaveBtn.textContent = i18nT("tuner.favSaved");
      clearTimeout(favSaveBtn._savedTimer);
      favSaveBtn._savedTimer = setTimeout(() => {
        favSaveBtn.textContent = i18nT("tuner.favSave");
      }, 1200);
    }
  }

  function applyAndSave(nextCfg, immediate) {
    currentCfg = engine.saveGuiThemeConfig(nextCfg, Boolean(immediate));
    if (currentCfg.customColors) {
      rememberCustomConfig(currentCfg, Boolean(immediate));
    }
    syncControlsFromConfig(currentCfg);
    resetTunerIdleTimer();
  }

  function renderPresetButtons() {
    if (!presetsGrid) return;
    presetsGrid.innerHTML = "";
    engine.THEME_PRESETS.forEach((preset) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tuner-preset-btn";
      btn.setAttribute("data-preset", preset.id);
      btn.title = i18nT("tuner.presetApplyTitle", { name: preset.name });

      const swatches = document.createElement("span");
      swatches.className = "tuner-swatches";
      preset.swatches.forEach((hex) => {
        const dot = document.createElement("span");
        dot.className = "tuner-swatch-dot";
        dot.style.backgroundColor = hex;
        swatches.appendChild(dot);
      });

      const label = document.createElement("span");
      label.textContent = preset.name;
      btn.appendChild(swatches);
      btn.appendChild(label);

      btn.addEventListener("click", () => {
        if (currentCfg.customColors) {
          rememberCustomConfig(currentCfg, true);
        }
        const nextCfg = engine.buildConfigFromPreset(preset.id);
        applyAndSave(nextCfg, true);
      });

      presetsGrid.appendChild(btn);
    });

    const customBtn = document.createElement("button");
    customBtn.type = "button";
    customBtn.id = "tuner-preset-custom-btn";
    customBtn.className = "tuner-preset-btn tuner-preset-custom";
    const customSwatches = document.createElement("span");
    customSwatches.className = "tuner-swatches";
    for (let i = 0; i < 3; i++) {
      const dot = document.createElement("span");
      dot.className = "tuner-swatch-dot";
      customSwatches.appendChild(dot);
    }
    const customLabel = document.createElement("span");
    customLabel.textContent = i18nT("tuner.custom");
    customBtn.appendChild(customSwatches);
    customBtn.appendChild(customLabel);
    customBtn.addEventListener("click", () => {
      if (!lastCustomCfg) return;
      applyAndSave(lastCustomCfg, true);
    });
    presetsGrid.appendChild(customBtn);
    syncCustomPresetButtonUI();
  }

  function updateColorField(field, hexValue) {
    const nextCfg = Object.assign({}, currentCfg, {
      customColors: true,
      [field]: hexValue
    });
    if (field === "surface") {
      nextCfg.surfaceAlt = engine.shadeHex(hexValue, engine.isDarkColor(hexValue) ? 10 : -5);
      nextCfg.textMuted = engine.mixHex(nextCfg.text, hexValue, 0.38);
    } else if (field === "border") {
      nextCfg.borderStrong = engine.shadeHex(hexValue, engine.isDarkColor(nextCfg.surface) ? 20 : -22);
    } else if (field === "text") {
      nextCfg.textMuted = engine.mixHex(hexValue, nextCfg.surface, 0.38);
    }
    applyAndSave(nextCfg, false);
    rememberCustomConfig(currentCfg, false);
  }

  function setFaderValue(faderEl, rawVal, immediate) {
    const key = faderEl.getAttribute("data-fader");
    const min = Number(faderEl.getAttribute("min"));
    const max = Number(faderEl.getAttribute("max"));
    const step = Number(faderEl.getAttribute("step")) || 1;
    const snapped = Math.round(rawVal / step) * step;
    const clamped = Math.min(max, Math.max(min, Math.round(snapped * 100) / 100));
    const nextCfg = Object.assign({}, currentCfg, { [key]: clamped });
    applyAndSave(nextCfg, immediate);
  }

  function bindFader(faderEl) {
    const step = Number(faderEl.getAttribute("step")) || 1;
    const defaultVal = Number(faderEl.getAttribute("data-default"));
    const key = faderEl.getAttribute("data-fader");

    faderEl.addEventListener("input", () => {
      setFaderValue(faderEl, Number(faderEl.value), false);
    });

    faderEl.addEventListener("change", () => {
      setFaderValue(faderEl, Number(faderEl.value), true);
    });

    faderEl.addEventListener("wheel", (e) => {
      e.preventDefault();
      const dir = e.deltaY < 0 ? 1 : -1;
      setFaderValue(faderEl, Number(currentCfg[key]) + dir * step, false);
    }, { passive: false });

    faderEl.addEventListener("dblclick", () => {
      setFaderValue(faderEl, defaultVal, true);
    });
  }

  renderPresetButtons();
  renderFavoriteButtons();
  syncControlsFromConfig(currentCfg);

  if (engine.loadLastCustomStyle) {
    engine.loadLastCustomStyle().then((loaded) => {
      if (loaded && !lastCustomCfg) {
        lastCustomCfg = loaded;
        syncCustomPresetButtonUI();
      }
    });
  }

  if (engine.loadFavoriteStyles) {
    engine.loadFavoriteStyles().then((list) => {
      savedFavorites = list;
      renderFavoriteButtons();
    });
  }

  if (favSaveBtn) {
    favSaveBtn.addEventListener("click", handleSaveFavorite);
  }
  if (favNameInput) {
    favNameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleSaveFavorite();
      }
    });
  }

  if (engine.subscribeFavoriteChanges) {
    engine.subscribeFavoriteChanges((updatedList) => {
      savedFavorites = updatedList;
      renderFavoriteButtons();
    });
  }

  if (toggleBtn && panel) {
    toggleBtn.addEventListener("click", () => {
      setPanelOpen(panel.classList.contains("d-none"));
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => setPanelOpen(false));
  }

  if (paramsOpenBtn) {
    paramsOpenBtn.addEventListener("click", () => {
      if (parametersModalInstance) {
        parametersModalInstance.hide();
      }
      setPanelOpen(true);
    });
  }

  Object.keys(colorInputs).forEach((field) => {
    const inputEl = colorInputs[field];
    if (!inputEl) return;
    inputEl.addEventListener("input", () => {
      updateColorField(field, inputEl.value);
    });
    inputEl.addEventListener("change", () => {
      updateColorField(field, inputEl.value);
      engine.saveGuiThemeConfig(currentCfg, true);
      rememberCustomConfig(currentCfg, true);
    });
  });

  if (fontSelect) {
    fontSelect.addEventListener("change", () => {
      const nextCfg = Object.assign({}, currentCfg, { font: fontSelect.value });
      applyAndSave(nextCfg, true);
    });
  }

  faders.forEach(bindFader);

  resetFaderBtns.forEach((btnEl) => {
    btnEl.addEventListener("click", () => {
      const key = btnEl.getAttribute("data-reset-fader");
      const faderEl = faders.find((el) => el.getAttribute("data-fader") === key);
      if (!faderEl) return;
      setFaderValue(faderEl, Number(faderEl.getAttribute("data-default")), true);
    });
  });

  pads.forEach((padEl) => {
    padEl.addEventListener("click", () => {
      const fxKey = padEl.getAttribute("data-fx");
      if (!fxKey) return;
      const nextState = !Boolean(currentCfg.fx && currentCfg.fx[fxKey]);
      const nextFx = Object.assign({}, currentCfg.fx, { [fxKey]: nextState });
      const nextCfg = Object.assign({}, currentCfg, { fx: nextFx });
      applyAndSave(nextCfg, true);
      if (nextState && fxKey === "boing") {
        triggerFxBurst("fx-boing-burst", 800);
      } else if (nextState && fxKey === "glitch") {
        triggerFxBurst("fx-glitch-burst", 500);
      }
    });
  });

  if (randomBtn) {
    randomBtn.addEventListener("click", () => {
      applyAndSave(engine.generateRandomConfig(), true);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (currentCfg.customColors) {
        rememberCustomConfig(currentCfg, true);
      }
      applyAndSave(engine.buildConfigFromPreset("default"), true);
    });
  }

  engine.subscribeGuiThemeChanges((updatedCfg) => {
    currentCfg = updatedCfg;
    syncControlsFromConfig(currentCfg);
  });

  refreshGuiTunerI18n = () => {
    renderPresetButtons();
    renderFavoriteButtons();
    syncControlsFromConfig(currentCfg);
  };
}

function openParametersModal() {
  if (!parametersModalInstance && window.bootstrap && window.bootstrap.Modal) {
    const paramsModalEl = document.getElementById("parametersModal");
    if (paramsModalEl) {
      parametersModalInstance = new bootstrap.Modal(paramsModalEl);
    }
  }
  if (parametersModalInstance) {
    parametersModalInstance.show();
    setTimeout(() => {
      const keyInput = document.getElementById("gemini-api-key-input");
      if (keyInput) keyInput.focus();
    }, 150);
  }
}

function setupParametersModule() {
  const openBtn = document.getElementById("btn-open-parameters");
  const startupModeSelect = document.getElementById("startup-mode-select");
  if (startupModeSelect) {
    startupModeSelect.value = fipStartupMode;
    startupModeSelect.addEventListener("change", (e) => {
      setFipStartupMode(e.target.value, true);
    });
  }
  const geminiKeyInput = document.getElementById("gemini-api-key-input");
  const geminiSaveKeyBtn = document.getElementById("gemini-save-key-btn");
  const geminiSavedMsg = document.getElementById("gemini-key-saved-msg");
  const proxyUrlInput = document.getElementById("ai-proxy-url-input");
  const proxySaveBtn = document.getElementById("ai-proxy-save-btn");
  const proxySavedMsg = document.getElementById("ai-proxy-saved-msg");
  const proxyNoteEl = document.getElementById("ai-proxy-effective-note");

  function refreshProxyNote(savedOverride) {
    if (!proxyNoteEl) return;
    const effective = getEffectiveAiProxyUrl(savedOverride);
    const defaultCfg = (window.SUPERFIP_CONFIG && window.SUPERFIP_CONFIG.aiProxyUrl)
      ? String(window.SUPERFIP_CONFIG.aiProxyUrl).trim()
      : "";
    if (savedOverride && savedOverride.trim()) {
      proxyNoteEl.textContent = i18nT("settings.proxyCustomActive");
    } else if (defaultCfg) {
      proxyNoteEl.textContent = i18nT("settings.proxyDefaultActive", { url: defaultCfg });
    } else {
      proxyNoteEl.textContent = i18nT("settings.proxyNone");
    }
    return effective;
  }

  refreshSettingsI18n = () => {
    const keyVal = geminiKeyInput ? geminiKeyInput.value.trim() : "";
    const proxyVal = proxyUrlInput ? proxyUrlInput.value.trim() : "";
    const effective = refreshProxyNote(proxyVal);
    updateGeminiStatusBadge(keyVal, effective);
  };

  if (openBtn) {
    openBtn.addEventListener("click", openParametersModal);
  }

  chrome.storage.local.get({ geminiApiKey: "", superfipAiProxyUrl: "" }, (res) => {
    const key = res.geminiApiKey || "";
    const proxyOverride = res.superfipAiProxyUrl || "";
    if (geminiKeyInput) geminiKeyInput.value = key;
    if (proxyUrlInput) proxyUrlInput.value = proxyOverride;
    const effectiveProxy = refreshProxyNote(proxyOverride);
    updateGeminiStatusBadge(key, effectiveProxy);
  });

  if (geminiSaveKeyBtn) {
    geminiSaveKeyBtn.addEventListener("click", () => {
      const keyVal = geminiKeyInput ? geminiKeyInput.value.trim() : "";
      chrome.storage.local.get({ superfipAiProxyUrl: "" }, (existing) => {
        chrome.storage.local.set({ geminiApiKey: keyVal }, () => {
          updateGeminiStatusBadge(keyVal, getEffectiveAiProxyUrl(existing.superfipAiProxyUrl));
          geminiSaveKeyBtn.textContent = i18nT("settings.saved");
          geminiSaveKeyBtn.classList.replace("btn-outline-primary", "btn-success");
          if (geminiSavedMsg) geminiSavedMsg.classList.remove("d-none");
          if (keyVal && fipAntiRapEnabled && isFipAntiRapMonitoredStation(currentStationKey)) {
            refreshFipLive();
          }
          setTimeout(() => {
            geminiSaveKeyBtn.textContent = i18nT("settings.save");
            geminiSaveKeyBtn.classList.replace("btn-success", "btn-outline-primary");
            if (geminiSavedMsg) geminiSavedMsg.classList.add("d-none");
          }, 2000);
        });
      });
    });
  }

  if (proxySaveBtn) {
    proxySaveBtn.addEventListener("click", () => {
      const proxyVal = proxyUrlInput ? proxyUrlInput.value.trim().replace(/\/+$/, "") : "";
      if (proxyVal && !/^https?:\/\//i.test(proxyVal)) {
        if (proxyNoteEl) proxyNoteEl.textContent = i18nT("settings.proxyBadUrl");
        return;
      }
      chrome.storage.local.get({ geminiApiKey: "" }, (existing) => {
        chrome.storage.local.set({ superfipAiProxyUrl: proxyVal }, () => {
          const effectiveProxy = refreshProxyNote(proxyVal);
          updateGeminiStatusBadge(existing.geminiApiKey || "", effectiveProxy);
          proxySaveBtn.textContent = i18nT("settings.saved");
          proxySaveBtn.classList.replace("btn-outline-secondary", "btn-success");
          if (proxySavedMsg) proxySavedMsg.classList.remove("d-none");
          if (effectiveProxy) {
            refreshFipLive();
          }
          setTimeout(() => {
            proxySaveBtn.textContent = i18nT("settings.save");
            proxySaveBtn.classList.replace("btn-success", "btn-outline-secondary");
            if (proxySavedMsg) proxySavedMsg.classList.add("d-none");
          }, 2000);
        });
      });
    });
  }

  if (geminiKeyInput) {
    geminiKeyInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        if (geminiSaveKeyBtn) geminiSaveKeyBtn.click();
      }
    });
  }

  if (proxyUrlInput) {
    proxyUrlInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        if (proxySaveBtn) proxySaveBtn.click();
      }
    });
  }
}

function updateGeminiStatusBadge(key, proxyUrl) {
  const badge = document.getElementById("gemini-status-badge");
  if (!badge) return;
  if (key && key.length > 5) {
    badge.textContent = i18nT("settings.statusPersonal");
    badge.className = "badge bg-success";
  } else if (proxyUrl && /^https?:\/\//i.test(proxyUrl)) {
    badge.textContent = i18nT("settings.statusShared");
    badge.className = "badge bg-primary";
  } else {
    badge.textContent = i18nT("settings.statusOptional");
    badge.className = "badge bg-secondary";
  }
}

async function getAllAvailableGeminiModels(apiKey) {
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    if (!res.ok) return [];
    const data = await res.json();
    const models = data.models || [];
    
    // Filter for generateContent models and exclude TTS/audio/embeddings/robotics
    const contentModels = models.filter((m) => {
      const name = (m.name || "").toLowerCase();
      const isSupported = Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes("generateContent");
      const isSpecialized = name.includes("tts") || name.includes("embedding") || name.includes("imagen") || name.includes("aqa") || name.includes("robotics");
      return isSupported && !isSpecialized;
    });

    // Sort: flash models first, then general models
    const flashList = contentModels
      .filter((m) => m.name.toLowerCase().includes("flash"))
      .map((m) => m.name.replace(/^models\//, ""));

    const otherList = contentModels
      .filter((m) => !m.name.toLowerCase().includes("flash"))
      .map((m) => m.name.replace(/^models\//, ""));

    return [...flashList, ...otherList];
  } catch (e) {
    return [];
  }
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

