// Standalone lyrics viewer: live-synced mode by default, frozen snapshot mode when ?pinned=<id>.

const urlParams = new URLSearchParams(window.location.search);
const pinnedSnapId = urlParams.get("pinned") || "";
const isPinnedMode = Boolean(pinnedSnapId);

function i18nT(key, vars) {
  return window.SuperFipI18n ? window.SuperFipI18n.t(key, vars) : key;
}

let popLines = [];
let popTrackStartTs = 0;
let popOffsetSec = 0;
let popSpeedRate = 1.0;
let popAutoSyncEnabled = true;
let popClockState = {
  enabled: true,
  streamDelaySec: 0,
  autoAdjustSec: 0,
  clockSource: "wall",
  stage: "hls",
  detail: "",
  lockedByUser: false,
  stationBiasSec: null,
  stationSampleCount: 0,
  stationManualCount: 0,
  stationAutoCount: 0
};
let popTapMode = true;
let popTapPoints = [];
let popAutoScroll = true;
let popTranslateToFr = false;
let popTranslateFrToEn = false;
let popTranslateOther = false;
let popOtherTargetLang = "fr";
let popPinnedTranslateEnabled = false;
let popCurrentState = null;

function normalizePopOtherTargetLang(lang) {
  return lang === "en" ? "en" : "fr";
}

function isPopTranslationEnabled(state) {
  if (isPinnedMode) return popPinnedTranslateEnabled;
  if (!state) return false;
  if (state.lang === "other") return popTranslateOther;
  return state.targetLang === "en" ? popTranslateFrToEn : popTranslateToFr;
}

function resolvePopTranslateLabel(state) {
  if (!state) return "";
  if (state.translateLabel) return state.translateLabel;
  if (state.lang === "fr") return "FR\u2192EN";
  if (state.lang === "en") return "EN\u2192FR";
  return state.targetLang === "en" ? "\u2192EN" : "\u2192FR";
}

function updatePopTargetButtonsUI(isVisible, activeTarget) {
  const targetWrap = document.getElementById("pop-lyrics-target-wrap");
  if (!targetWrap) return;
  targetWrap.classList.toggle("d-none", !isVisible);
  if (!isVisible) return;
  const normTarget = normalizePopOtherTargetLang(activeTarget);
  targetWrap.querySelectorAll("[data-target-lang]").forEach((btn) => {
    const isMatch = btn.getAttribute("data-target-lang") === normTarget;
    btn.classList.toggle("is-active", isMatch);
    btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
  });
}
let popActiveIdx = -1;
let popSyncInterval = null;
let popPinnedCopyCount = 0;

function stopPopSync() {
  if (popSyncInterval) {
    clearInterval(popSyncInterval);
    popSyncInterval = null;
  }
}

function updateOffsetLabel() {
  const el = document.getElementById("pop-lyrics-offset-label");
  if (!el) return;
  const sign = popOffsetSec > 0 ? "+" : "";
  el.textContent = `${sign}${popOffsetSec}s`;
  el.classList.toggle("is-offset", popOffsetSec !== 0);
}

function setPopLyricsOffset(nextSec) {
  popOffsetSec = Math.max(-120, Math.min(120, Math.round(Number(nextSec) || 0)));
  updateOffsetLabel();
  chrome.storage.local.set({ fipLyricsOffsetSec: popOffsetSec });
  updatePopHighlight();
}

function formatPopSignedSec(val) {
  const num = Math.round((Number(val) || 0) * 2) / 2;
  const sign = num >= 0 ? "+" : "";
  return `${sign}${num % 1 === 0 ? num.toFixed(0) : num.toFixed(1)}s`;
}

function updatePopAutoSyncUI() {
  const btn = document.getElementById("pop-lyrics-autosync-btn");
  const statusEl = document.getElementById("pop-lyrics-sync-status");
  const biasResetBtn = document.getElementById("pop-lyrics-bias-reset-btn");
  const enabled = Boolean(popAutoSyncEnabled);
  if (btn) {
    btn.classList.toggle("is-active", enabled);
    btn.setAttribute("aria-pressed", enabled ? "true" : "false");
  }
  const hasBias = Number(popClockState.stationSampleCount) > 0 &&
    popClockState.stationBiasSec !== null &&
    Number.isFinite(Number(popClockState.stationBiasSec));
  if (biasResetBtn) {
    const showBiasReset = enabled && hasBias;
    biasResetBtn.classList.toggle("d-none", !showBiasReset);
    if (showBiasReset) {
      const biasStr = formatPopSignedSec(popClockState.stationBiasSec);
      biasResetBtn.textContent = `\u21ba ${i18nT("lyrics.resetBiasBtn", { bias: biasStr })}`;
      biasResetBtn.title = i18nT("lyrics.resetBiasTitle", {
        bias: biasStr,
        n: popClockState.stationSampleCount,
        manual: popClockState.stationManualCount || 0,
        auto: popClockState.stationAutoCount || 0
      });
    }
  }
  if (!statusEl) return;
  statusEl.classList.remove("d-none", "is-locked", "is-manual", "is-off");
  if (!enabled) {
    statusEl.classList.add("is-off");
    statusEl.textContent = i18nT("lyrics.syncStatusOff");
    statusEl.title = i18nT("lyrics.syncStatusTipOff");
    return;
  }
  const biasTipSuffix = hasBias
    ? `\n${i18nT("lyrics.syncStatusBiasTip", { bias: formatPopSignedSec(popClockState.stationBiasSec), n: popClockState.stationSampleCount })}`
    : "";
  const delayStr = `${Math.round(Number(popClockState.streamDelaySec) || 0)}s`;
  const clockStr = popClockState.clockSource === "hls_pdt" || popClockState.clockSource === "hls_latency"
    ? i18nT("lyrics.syncStatusHls", { delay: delayStr })
    : (popClockState.clockSource === "stream_est" ? i18nT("lyrics.syncStatusStream", { delay: delayStr }) : "HLS 0s");
  if (popClockState.lockedByUser) {
    statusEl.classList.add("is-manual");
    statusEl.textContent = i18nT("lyrics.syncStatusManual");
    statusEl.title = i18nT("lyrics.syncStatusTipManual", { clock: clockStr }) + biasTipSuffix;
    return;
  }
  const adjStr = formatPopSignedSec(popClockState.autoAdjustSec);
  if (popClockState.stage === "vocal") {
    statusEl.classList.add("is-locked");
    statusEl.textContent = i18nT("lyrics.syncStatusVocal", { clock: clockStr, adj: adjStr });
  } else if (popClockState.stage === "intro") {
    statusEl.classList.add("is-locked");
    statusEl.textContent = i18nT("lyrics.syncStatusIntro", { clock: clockStr, adj: adjStr });
  } else if (popClockState.stage === "memo") {
    statusEl.textContent = i18nT("lyrics.syncStatusMemo", { clock: clockStr, adj: adjStr });
  } else if (popClockState.stage === "listening") {
    statusEl.textContent = i18nT("lyrics.syncStatusListening", { clock: clockStr });
  } else {
    statusEl.textContent = clockStr;
  }
  statusEl.title = i18nT("lyrics.autoSyncTitle") + biasTipSuffix;
}

function getPopRealElapsedSec() {
  const delay = popAutoSyncEnabled ? (Number(popClockState.streamDelaySec) || 0) : 0;
  const autoAdj = (popAutoSyncEnabled && !popClockState.lockedByUser)
    ? (Number(popClockState.autoAdjustSec) || 0)
    : 0;
  return {
    streamDelaySec: delay,
    autoAdjustSec: autoAdj,
    tReal: popTrackStartTs > 0 ? ((Date.now() / 1000) - delay) - popTrackStartTs : 0
  };
}

function applyPopManualNudge(deltaSec) {
  const absorbedAuto = (popAutoSyncEnabled && !popClockState.lockedByUser)
    ? (Number(popClockState.autoAdjustSec) || 0)
    : 0;
  popClockState = Object.assign({}, popClockState, { lockedByUser: true, autoAdjustSec: 0 });
  const nextSec = popOffsetSec + Math.round(absorbedAuto) + deltaSec;
  popOffsetSec = Math.max(-120, Math.min(120, Math.round(Number(nextSec) || 0)));
  updateOffsetLabel();
  updatePopAutoSyncUI();
  chrome.storage.local.set({
    fipLyricsOffsetSec: popOffsetSec,
    fipLyricsManualSyncEvent: {
      action: "lock",
      offsetSec: popOffsetSec,
      speedRate: popSpeedRate,
      trackStartTs: popTrackStartTs,
      ts: Date.now()
    }
  });
  updatePopHighlight();
}

function updatePopSpeedLabel() {
  const label = document.getElementById("pop-lyrics-speed-label");
  const statusEl = document.getElementById("pop-lyrics-tap-status");
  const tapBtn = document.getElementById("pop-lyrics-tap-btn");
  const pct = Math.round(popSpeedRate * 100);
  if (label) {
    label.textContent = `${pct}%`;
    label.classList.toggle("is-offset", pct !== 100);
  }
  if (tapBtn) {
    tapBtn.classList.toggle("is-active", popTapMode);
  }
  const bodyEl = document.getElementById("pop-lyrics-body");
  if (bodyEl) {
    bodyEl.classList.toggle("is-tap-sync-mode", popTapMode);
  }
  if (statusEl) {
    const n = popTapPoints.length;
    statusEl.classList.toggle("d-none", !popTapMode && n === 0);
    statusEl.textContent = n === 1 ? i18nT("lyrics.ptsSingular") : i18nT("lyrics.ptsPlural", { n });
  }
}

function computePopLyricsCalibration(points, fallbackRate = 1.0) {
  const clampRate = (r) => Math.max(0.7, Math.min(1.4, Math.round(r * 1000) / 1000));
  const clampOffset = (o) => Math.max(-120, Math.min(120, Math.round(o)));
  if (!Array.isArray(points) || points.length === 0) {
    return { rate: clampRate(fallbackRate), offset: 0 };
  }
  if (points.length === 1) {
    const r = clampRate(fallbackRate);
    return { rate: r, offset: clampOffset(points[0].tLyric - r * points[0].tReal) };
  }
  let minR = Infinity;
  let maxR = -Infinity;
  let minL = Infinity;
  let maxL = -Infinity;
  let sumX = 0;
  let sumY = 0;
  for (const p of points) {
    if (p.tReal < minR) minR = p.tReal;
    if (p.tReal > maxR) maxR = p.tReal;
    if (p.tLyric < minL) minL = p.tLyric;
    if (p.tLyric > maxL) maxL = p.tLyric;
    sumX += p.tReal;
    sumY += p.tLyric;
  }
  if (maxR - minR < 4 || maxL - minL < 3) {
    const r = clampRate(fallbackRate);
    const last = points[points.length - 1];
    return { rate: r, offset: clampOffset(last.tLyric - r * last.tReal) };
  }
  const meanX = sumX / points.length;
  const meanY = sumY / points.length;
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
    return { rate: r, offset: clampOffset(last.tLyric - r * last.tReal) };
  }
  const rate = clampRate(num / den);
  return { rate, offset: clampOffset(meanY - rate * meanX) };
}

function setPopLyricsSpeedRate(nextRate, clearPoints = true) {
  const clamped = Math.max(0.7, Math.min(1.4, Math.round(Number(nextRate) * 100) / 100));
  popSpeedRate = Number.isFinite(clamped) ? clamped : 1.0;
  if (clearPoints) {
    popTapPoints = [];
    const bodyEl = document.getElementById("pop-lyrics-body");
    if (bodyEl) {
      bodyEl.querySelectorAll(".is-tap-anchor").forEach((el) => el.classList.remove("is-tap-anchor"));
    }
  }
  updatePopSpeedLabel();
  chrome.storage.local.set({ fipLyricsSpeedRate: popSpeedRate });
  updatePopHighlight();
}

function scrollPopLyricLineInsideContainer(containerEl, lineEl) {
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

function updatePopHighlight() {
  if (!popLines.length || !popTrackStartTs) return;
  const timing = getPopRealElapsedSec();
  const elapsedSec = timing.tReal * popSpeedRate + timing.autoAdjustSec + popOffsetSec;

  let activeIdx = -1;
  for (let i = 0; i < popLines.length; i++) {
    if (popLines[i].timeSec <= elapsedSec) {
      activeIdx = i;
    } else {
      break;
    }
  }
  if (activeIdx === popActiveIdx) return;
  popActiveIdx = activeIdx;

  const bodyEl = document.getElementById("pop-lyrics-body");
  if (!bodyEl) return;
  const lineEls = bodyEl.querySelectorAll(".fip-lyric-line");
  lineEls.forEach((el, idx) => {
    el.classList.toggle("active", idx === activeIdx);
    el.classList.toggle("past", activeIdx >= 0 && idx < activeIdx);
  });

  if (popAutoScroll && activeIdx >= 0 && lineEls[activeIdx]) {
    scrollPopLyricLineInsideContainer(bodyEl, lineEls[activeIdx]);
  }
}

function isPopInstrumentalText(text) {
  const s = String(text || "").trim();
  if (!s) return true;
  return /^[\u266a\u266b\u2669\u266c\s.,;:!?\-_*~]+$/.test(s);
}

function buildLyricLineEl(origText, frText, showBilingual, options = {}) {
  const div = document.createElement("div");
  const isInst = Boolean(options && options.isInstrumental) || isPopInstrumentalText(origText);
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

function hasNonEmptyTranslations(snap) {
  return Boolean(
    snap &&
    Array.isArray(snap.translations) &&
    snap.translations.some((t) => String(t || "").trim().length > 0)
  );
}

function formatBroadcastDateTime(tsMs) {
  const numeric = Number(tsMs);
  if (!Number.isFinite(numeric) || numeric <= 0) return "";
  const d = new Date(numeric);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function buildLyricsMetaLine(snap) {
  if (!snap) return "";
  const parts = [];
  if (snap.stationName) parts.push(snap.stationName);
  const dt = formatBroadcastDateTime(snap.broadcastAt || snap.pinnedAt);
  if (dt) parts.push(dt);
  return parts.join(" \u00b7 ");
}

function buildLyricsCopyText(snap, includeTranslation) {
  if (!snap || typeof snap.plainText !== "string") return "";
  const headerLines = [];
  const headline = [snap.title || "Lyrics", snap.artist || ""].filter(Boolean).join(" - ");
  if (headline) headerLines.push(headline);
  const albumParts = [snap.album || "", snap.year || ""].filter(Boolean).join(" ");
  if (albumParts) headerLines.push("Album: " + albumParts);
  const metaLine = buildLyricsMetaLine(snap);
  if (metaLine) headerLines.push("Broadcast: " + metaLine);

  const sections = [headerLines.join("\n")];
  const canIncludeTrans = Boolean(includeTranslation && hasNonEmptyTranslations(snap));
  if (canIncludeTrans) {
    sections.push("--- Original Lyrics ---\n" + snap.plainText);
    const transHeading = snap.translateLabel ? `Translation (${snap.translateLabel})` : "Translation";
    sections.push(`--- ${transHeading} ---\n` + snap.translations.join("\n"));
  } else {
    sections.push(snap.plainText);
  }
  return sections.filter(Boolean).join("\n\n");
}

function buildLyricsEmailPayload(snap) {
  const title = (snap && snap.title) || "Lyrics";
  const artist = (snap && snap.artist) || "";
  const subject = `[Super FIP] ${title}${artist ? " - " + artist : ""}`;

  const infoLines = [];
  infoLines.push("Title: " + title);
  if (artist) infoLines.push("Artist: " + artist);
  if (snap && snap.album) infoLines.push("Album: " + snap.album);
  if (snap && snap.year) infoLines.push("Year: " + snap.year);
  if (snap && snap.genre) infoLines.push("Genre: " + snap.genre);
  if (snap && snap.stationName) infoLines.push("Station: " + snap.stationName);
  const dt = snap ? formatBroadcastDateTime(snap.broadcastAt || snap.pinnedAt) : "";
  if (dt) infoLines.push("Broadcast: " + dt);

  const sections = [infoLines.join("\n")];
  if (snap && typeof snap.plainText === "string" && snap.plainText.trim()) {
    sections.push("--- Original Lyrics ---\n" + snap.plainText);
  }
  if (hasNonEmptyTranslations(snap)) {
    const transLabel = snap.translateLabel ? `Translated Lyrics (${snap.translateLabel})` : "Translated Lyrics";
    sections.push(`--- ${transLabel} ---\n` + snap.translations.join("\n"));
  }

  return {
    subject,
    body: sections.join("\n\n")
  };
}

function buildSafeMailtoHref(subject, fullBody, maxUriLen = 1900) {
  const prefix = "mailto:?subject=" + encodeURIComponent(String(subject || "")) + "&body=";
  const fullHref = prefix + encodeURIComponent(String(fullBody || ""));
  if (fullHref.length <= maxUriLen) {
    return { href: fullHref, truncated: false };
  }

  const notice = i18nT("pop.truncNotice");
  const budget = Math.max(0, maxUriLen - prefix.length);
  const bodyStr = String(fullBody || "");
  let low = 0;
  let high = bodyStr.length;
  let best = "";

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const candidate = bodyStr.slice(0, mid).trimEnd() + notice;
    if (encodeURIComponent(candidate).length <= budget) {
      best = candidate;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  const finalBody = best || notice.trim();
  return {
    href: prefix + encodeURIComponent(finalBody),
    truncated: true
  };
}

async function copyTextToClipboard(text) {
  if (!text) return false;
  try {
    if (navigator && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_err) {
    // Fallback below
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return Boolean(ok);
  } catch (_err) {
    return false;
  }
}

function flashActionBtn(btnEl, tempText, origText, durationMs = 1500) {
  if (!btnEl) return;
  btnEl.textContent = tempText;
  btnEl.classList.add("fip-btn-primary");
  clearTimeout(btnEl._actionFlashTimer);
  btnEl._actionFlashTimer = setTimeout(() => {
    btnEl.textContent = origText;
    btnEl.classList.remove("fip-btn-primary");
  }, durationMs);
}

function renderFrozenPinnedState(snap) {
  stopPopSync();
  popLines = [];
  popActiveIdx = -1;

  const titleEl = document.getElementById("pop-lyrics-title");
  const artistEl = document.getElementById("pop-lyrics-artist");
  const metaEl = document.getElementById("pop-lyrics-meta");
  const badgeEl = document.getElementById("pop-lyrics-badge");
  const syncControls = document.getElementById("pop-lyrics-sync-controls");
  const autoScrollWrap = document.getElementById("pop-lyrics-autoscroll-wrap");
  const translateWrap = document.getElementById("pop-lyrics-translate-wrap");
  const pinnedActions = document.getElementById("pop-lyrics-pinned-actions");
  const bodyEl = document.getElementById("pop-lyrics-body");
  if (!bodyEl) return;

  if (syncControls) syncControls.classList.add("d-none");
  if (autoScrollWrap) autoScrollWrap.classList.add("d-none");

  if (!snap || typeof snap.plainText !== "string") {
    document.title = "\ud83d\udccc " + i18nT("pop.pinnedTitle");
    if (titleEl) titleEl.textContent = i18nT("pop.pinnedTitle");
    if (artistEl) artistEl.textContent = "";
    if (metaEl) {
      metaEl.textContent = "";
      metaEl.classList.add("d-none");
    }
    if (badgeEl) badgeEl.textContent = "";
    if (translateWrap) translateWrap.classList.add("d-none");
    updatePopTargetButtonsUI(false, "");
    if (pinnedActions) pinnedActions.classList.add("d-none");
    bodyEl.innerHTML = `<div class="text-center text-muted py-4">${escapePopHtml(i18nT("pop.pinnedUnavailable"))}</div>`;
    return;
  }

  document.title = snap.title ? `\ud83d\udccc ${i18nT("pop.heading")} - ${snap.title}` : `\ud83d\udccc ${i18nT("pop.pinnedTitle")}`;
  if (titleEl) titleEl.textContent = snap.title || i18nT("pop.heading");
  if (artistEl) artistEl.textContent = snap.artist || "";
  if (metaEl) {
    const metaLine = buildLyricsMetaLine(snap);
    metaEl.textContent = metaLine;
    metaEl.classList.toggle("d-none", !metaLine);
  }
  if (badgeEl) badgeEl.textContent = snap.modeLabel || i18nT("pop.savedSnapshot");
  if (pinnedActions) pinnedActions.classList.toggle("d-none", !snap.plainText.trim());

  const translations = Array.isArray(snap.translations) ? snap.translations : [];
  const hasTranslations = Boolean((snap.canTranslate || snap.isEnglish) && hasNonEmptyTranslations(snap));
  const translateLabel = document.getElementById("pop-lyrics-translate-label");
  if (translateWrap) translateWrap.classList.toggle("d-none", !hasTranslations);
  updatePopTargetButtonsUI(false, "");
  if (translateLabel) translateLabel.textContent = resolvePopTranslateLabel(snap);

  const showBilingual = hasTranslations && popPinnedTranslateEnabled;
  bodyEl.innerHTML = "";
  const plainLines = snap.plainText.split(/\r?\n/);
  plainLines.forEach((line, idx) => {
    bodyEl.appendChild(buildLyricLineEl(line || " ", translations[idx], showBilingual));
  });
}

let popLyricsFindState = { query: "", matches: [], activeIndex: -1 };

function findPopLyricsMatchRanges(text, query) {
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

function scrollPopLyricsMarkIntoView(bodyEl, markEl) {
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

function updatePopLyricsFindControlsUI() {
  const countEl = document.getElementById("pop-lyrics-find-count");
  const prevBtn = document.getElementById("pop-lyrics-find-prev");
  const nextBtn = document.getElementById("pop-lyrics-find-next");
  const clearBtn = document.getElementById("pop-lyrics-find-clear");
  const hasQuery = String(popLyricsFindState.query || "").trim().length > 0;
  const total = popLyricsFindState.matches.length;

  if (countEl) {
    countEl.classList.toggle("d-none", !hasQuery);
    countEl.classList.toggle("is-empty", hasQuery && total === 0);
    countEl.textContent = total > 0 ? `${popLyricsFindState.activeIndex + 1}/${total}` : "0";
  }
  if (prevBtn) prevBtn.classList.toggle("d-none", total === 0);
  if (nextBtn) nextBtn.classList.toggle("d-none", total === 0);
  if (clearBtn) clearBtn.classList.toggle("d-none", !hasQuery);
}

function applyPopLyricsFindHighlights(query, options = {}) {
  const bodyEl = document.getElementById("pop-lyrics-body");
  const trimmed = String(query || "").trim();
  const prevIdx = popLyricsFindState.activeIndex;
  popLyricsFindState.query = String(query || "");
  popLyricsFindState.matches = [];
  popLyricsFindState.activeIndex = -1;

  if (!bodyEl) {
    updatePopLyricsFindControlsUI();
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
      const ranges = findPopLyricsMatchRanges(raw, trimmed);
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
  popLyricsFindState.matches = marks;
  if (marks.length > 0) {
    popLyricsFindState.activeIndex = (options.preserveIndex && prevIdx >= 0 && prevIdx < marks.length)
      ? prevIdx
      : 0;
    marks[popLyricsFindState.activeIndex].classList.add("is-current");
    if (options.scrollToMatch) {
      scrollPopLyricsMarkIntoView(bodyEl, marks[popLyricsFindState.activeIndex]);
    }
  }
  updatePopLyricsFindControlsUI();
}

function stepPopLyricsFindMatch(delta) {
  const bodyEl = document.getElementById("pop-lyrics-body");
  const marks = popLyricsFindState.matches;
  if (!bodyEl || marks.length === 0) return;
  if (popLyricsFindState.activeIndex >= 0 && marks[popLyricsFindState.activeIndex]) {
    marks[popLyricsFindState.activeIndex].classList.remove("is-current");
  }
  popLyricsFindState.activeIndex = (popLyricsFindState.activeIndex + delta + marks.length) % marks.length;
  const activeMark = marks[popLyricsFindState.activeIndex];
  activeMark.classList.add("is-current");
  scrollPopLyricsMarkIntoView(bodyEl, activeMark);
  updatePopLyricsFindControlsUI();
}

function clearPopLyricsFind() {
  const inputEl = document.getElementById("pop-lyrics-find-input");
  if (inputEl) inputEl.value = "";
  applyPopLyricsFindHighlights("", { scrollToMatch: false });
}

function setupPopLyricsFindControls() {
  const inputEl = document.getElementById("pop-lyrics-find-input");
  const prevBtn = document.getElementById("pop-lyrics-find-prev");
  const nextBtn = document.getElementById("pop-lyrics-find-next");
  const clearBtn = document.getElementById("pop-lyrics-find-clear");
  if (!inputEl) return;

  inputEl.addEventListener("input", () => {
    applyPopLyricsFindHighlights(inputEl.value, { scrollToMatch: true });
  });
  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      stepPopLyricsFindMatch(e.shiftKey ? -1 : 1);
    } else if (e.key === "Escape") {
      e.preventDefault();
      clearPopLyricsFind();
    }
  });
  if (prevBtn) prevBtn.addEventListener("click", () => stepPopLyricsFindMatch(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepPopLyricsFindMatch(1));
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      clearPopLyricsFind();
      inputEl.focus();
    });
  }
}

function renderPopLyricsState(state) {
  const prevSig = popCurrentState ? `${popCurrentState.title || ""}|${popCurrentState.artist || ""}` : "";
  const nextSig = state ? `${state.title || ""}|${state.artist || ""}` : "";
  if (prevSig && prevSig !== nextSig) {
    clearPopLyricsFind();
  }
  popCurrentState = state;
  const titleEl = document.getElementById("pop-lyrics-title");
  const artistEl = document.getElementById("pop-lyrics-artist");
  const badgeEl = document.getElementById("pop-lyrics-badge");
  const syncControls = document.getElementById("pop-lyrics-sync-controls");
  const speedControls = document.getElementById("pop-lyrics-speed-controls");
  const autoScrollWrap = document.getElementById("pop-lyrics-autoscroll-wrap");
  const translateWrap = document.getElementById("pop-lyrics-translate-wrap");
  const bodyEl = document.getElementById("pop-lyrics-body");
  if (!bodyEl) return;

  stopPopSync();
  popLines = [];
  popActiveIdx = -1;

  if (!state || (!Array.isArray(state.syncedLines) && !state.plainText)) {
    if (titleEl) titleEl.textContent = i18nT("pop.heading");
    if (artistEl) artistEl.textContent = i18nT("pop.waitingFipLive");
    if (badgeEl) badgeEl.textContent = "";
    if (syncControls) syncControls.classList.add("d-none");
    if (speedControls) speedControls.classList.add("d-none");
    if (autoScrollWrap) autoScrollWrap.classList.add("d-none");
    if (translateWrap) translateWrap.classList.add("d-none");
    updatePopTargetButtonsUI(false, "");
    bodyEl.innerHTML = `<div class="text-center text-muted py-4">${escapePopHtml(i18nT("pop.noLyricsLoaded"))}</div>`;
    return;
  }

  document.title = state.title ? `${i18nT("pop.heading")} - ${state.title}` : i18nT("pop.pageTitle");
  if (titleEl) titleEl.textContent = state.title || i18nT("pop.heading");
  if (artistEl) artistEl.textContent = state.artist || "";
  if (badgeEl) badgeEl.textContent = state.modeLabel || "";
  popTrackStartTs = Number(state.trackStartTs) || 0;

  const canTranslate = Boolean(state.canTranslate || state.isEnglish);
  const translateLabel = document.getElementById("pop-lyrics-translate-label");
  const translateToggle = document.getElementById("pop-lyrics-translate-toggle");
  const transEnabled = isPopTranslationEnabled(state);
  const isOther = canTranslate && state.lang === "other";
  const effectiveTarget = isOther
    ? normalizePopOtherTargetLang(state.targetLang || popOtherTargetLang)
    : (state.targetLang || "");
  if (translateWrap) translateWrap.classList.toggle("d-none", !canTranslate);
  updatePopTargetButtonsUI(isOther, effectiveTarget);
  if (translateLabel) translateLabel.textContent = isOther ? "\u2192" : resolvePopTranslateLabel(state);
  if (translateToggle) translateToggle.checked = transEnabled;

  const translations = Array.isArray(state.translations) ? state.translations : [];
  const showBilingual = canTranslate && transEnabled && translations.length > 0;

  bodyEl.innerHTML = "";
  const syncedLines = Array.isArray(state.syncedLines) ? state.syncedLines : [];

  if (syncedLines.length > 0 && popTrackStartTs > 0) {
    popLines = syncedLines;
    if (syncControls) syncControls.classList.remove("d-none");
    if (speedControls) speedControls.classList.remove("d-none");
    if (autoScrollWrap) autoScrollWrap.classList.remove("d-none");

    syncedLines.forEach((line, idx) => {
      const el = buildLyricLineEl(line.text || "\u266a", translations[idx], showBilingual, {
        isInstrumental: Boolean(line.isInstrumental),
        durationSec: Number(line.durationSec) || 0
      });
      if (!line.isSynthetic) {
        el.setAttribute("data-line-time-sec", String(line.timeSec));
      }
      if (!line.isSynthetic && popTapPoints.some((p) => Math.abs(p.tLyric - line.timeSec) < 0.25)) {
        el.classList.add("is-tap-anchor");
      }
      bodyEl.appendChild(el);
    });
    updatePopSpeedLabel();
    updatePopHighlight();
    popSyncInterval = setInterval(updatePopHighlight, 300);
  } else {
    if (syncControls) syncControls.classList.add("d-none");
    if (speedControls) speedControls.classList.add("d-none");
    if (autoScrollWrap) autoScrollWrap.classList.add("d-none");
    const plainLines = (state.plainText || syncedLines.map((l) => l.text).join("\n")).split(/\r?\n/);
    plainLines.forEach((line, idx) => {
      bodyEl.appendChild(buildLyricLineEl(line || " ", translations[idx], showBilingual));
    });
  }
  if (popLyricsFindState.query.trim()) {
    applyPopLyricsFindHighlights(popLyricsFindState.query, { scrollToMatch: false, preserveIndex: true });
  } else {
    popLyricsFindState.matches = [];
    popLyricsFindState.activeIndex = -1;
    updatePopLyricsFindControlsUI();
  }
}

function escapePopHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderPopAltPanel(data) {
  const panel = document.getElementById("pop-lyrics-alt-panel");
  if (!panel || !data) return;
  panel.classList.remove("d-none");
  panel.innerHTML = "";

  const header = document.createElement("div");
  header.className = "d-flex justify-content-between align-items-center mb-1";
  const lbl = document.createElement("span");
  lbl.className = "small fw-bold";
  const items = Array.isArray(data.items) ? data.items : [];
  lbl.textContent = data.loading
    ? i18nT("lyrics.altSearching")
    : (items.length > 0 ? i18nT("lyrics.altVersionsFound", { count: items.length }) : i18nT("lyrics.altNoneFound"));
  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "btn btn-sm fip-btn py-0 px-1";
  closeBtn.style.fontSize = "0.66rem";
  closeBtn.textContent = "\u00d7";
  closeBtn.addEventListener("click", () => panel.classList.add("d-none"));
  header.appendChild(lbl);
  header.appendChild(closeBtn);
  panel.appendChild(header);

  items.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `fip-lyrics-alt-item${item.id && item.id === data.selectedId ? " is-selected" : ""}`;
    const meta = document.createElement("div");
    meta.className = "fip-lyrics-alt-meta";
    const t = document.createElement("div");
    t.className = "fip-lyrics-alt-title";
    t.textContent = `#${item.idx + 1} ${item.title}`;
    const sub = document.createElement("div");
    sub.className = "fip-lyrics-alt-sub";
    sub.textContent = item.sub;
    meta.appendChild(t);
    meta.appendChild(sub);
    const badge = document.createElement("span");
    badge.className = item.isSynced
      ? "badge bg-success-subtle text-success border border-success-subtle"
      : "badge bg-light text-secondary border";
    badge.textContent = item.isSynced ? i18nT("lyrics.altSynced") : i18nT("lyrics.altText");
    btn.appendChild(meta);
    btn.appendChild(badge);
    btn.addEventListener("click", () => {
      chrome.storage.local.set({ fipPopoutAltRequest: { action: "select", idx: item.idx, ts: Date.now() } });
      panel.classList.add("d-none");
    });
    panel.appendChild(btn);
  });
}

function setupPopAltLyrics() {
  const altBtn = document.getElementById("pop-lyrics-alt-btn");
  const panel = document.getElementById("pop-lyrics-alt-panel");
  if (!altBtn || !panel) return;
  altBtn.addEventListener("click", () => {
    if (!panel.classList.contains("d-none")) {
      panel.classList.add("d-none");
      return;
    }
    renderPopAltPanel({ loading: true, items: [], selectedId: "" });
    chrome.storage.local.set({ fipPopoutAltRequest: { action: "search", ts: Date.now() } });
  });
}

async function openPinnedCopyFromPopout(pinBtn) {
  const state = popCurrentState;
  if (!state) return;

  const syncedLines = Array.isArray(state.syncedLines) ? state.syncedLines : [];
  const plainText = syncedLines.length > 0
    ? syncedLines.map((l) => l.text || "\u266a").join("\n")
    : (state.plainText || "");
  if (!plainText) return;

  const snapId = `snap_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const snapshot = {
    id: snapId,
    pinnedAt: Date.now(),
    broadcastAt: Number(state.broadcastAt) || Date.now(),
    stationName: state.stationName || "FIP",
    album: state.album || "",
    year: state.year || "",
    genre: state.genre || "",
    title: state.title || "Lyrics",
    artist: state.artist || "",
    modeLabel: state.modeLabel || "",
    plainText,
    lang: state.lang || "unknown",
    canTranslate: Boolean(state.canTranslate || state.isEnglish),
    targetLang: state.targetLang || "",
    translateLabel: state.translateLabel || "",
    isEnglish: Boolean(state.isEnglish),
    translations: Array.isArray(state.translations) ? state.translations.slice() : [],
    translateEnabled: isPopTranslationEnabled(state)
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

  const cascade = 28 + (popPinnedCopyCount % 5) * 24;
  popPinnedCopyCount += 1;
  await chrome.windows.create({
    url: chrome.runtime.getURL(`lyrics.html?pinned=${encodeURIComponent(snapId)}`),
    type: "popup",
    width: Math.max(360, Math.round(window.outerWidth || 440)),
    height: Math.max(460, Math.round(window.outerHeight || 600)),
    left: Math.round(window.screenX + cascade),
    top: Math.round(Math.max(0, window.screenY + cascade))
  });

  if (pinBtn) {
    pinBtn.textContent = i18nT("lyrics.pinnedCopy");
    pinBtn.classList.add("fip-btn-primary");
    clearTimeout(pinBtn._pinFlashTimer);
    pinBtn._pinFlashTimer = setTimeout(() => {
      pinBtn.textContent = i18nT("lyrics.pinCopy");
      pinBtn.classList.remove("fip-btn-primary");
    }, 1300);
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  if (window.SuperFipI18n) {
    await window.SuperFipI18n.loadLang();
    window.SuperFipI18n.subscribeLangChanges();
    window.SuperFipI18n.onLangChange(() => {
      if (isPinnedMode) {
        renderFrozenPinnedState(popCurrentState);
      } else {
        updatePopSpeedLabel();
        updatePopAutoSyncUI();
        renderPopLyricsState(popCurrentState);
      }
    });
  }
  if (window.GuiThemeEngine) {
    await window.GuiThemeEngine.loadGuiThemeConfig();
    window.GuiThemeEngine.subscribeGuiThemeChanges();
  }

  const minus3Btn = document.getElementById("pop-lyrics-offset-minus3");
  const minusBtn = document.getElementById("pop-lyrics-offset-minus");
  const offsetResetBtn = document.getElementById("pop-lyrics-offset-label");
  const plusBtn = document.getElementById("pop-lyrics-offset-plus");
  const plus3Btn = document.getElementById("pop-lyrics-offset-plus3");
  const autoScrollToggle = document.getElementById("pop-lyrics-autoscroll-toggle");
  const translateToggle = document.getElementById("pop-lyrics-translate-toggle");
  const pinBtn = document.getElementById("pop-lyrics-pin-btn");
  const pinnedBadge = document.getElementById("pop-lyrics-pinned-badge");
  const dockGroup = document.getElementById("pop-lyrics-dock-group");
  const dockInlineBtn = document.getElementById("pop-lyrics-dock-inline-btn");
  const dockLeftBtn = document.getElementById("pop-lyrics-dock-left-btn");
  const dockRightBtn = document.getElementById("pop-lyrics-dock-right-btn");

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") window.close();
  });

  if (isPinnedMode) {
    if (pinBtn) pinBtn.classList.add("d-none");
    if (dockGroup) dockGroup.classList.add("d-none");
    const altBtnPinned = document.getElementById("pop-lyrics-alt-btn");
    if (altBtnPinned) altBtnPinned.classList.add("d-none");
    if (pinnedBadge) pinnedBadge.classList.remove("d-none");

    const copyBtn = document.getElementById("pop-lyrics-copy-btn");
    const emailBtn = document.getElementById("pop-lyrics-email-btn");

    const res = await chrome.storage.local.get({ fipPinnedLyricsSnapshots: {} });
    const snaps = res.fipPinnedLyricsSnapshots && typeof res.fipPinnedLyricsSnapshots === "object"
      ? res.fipPinnedLyricsSnapshots
      : {};
    const snap = snaps[pinnedSnapId] || null;
    popCurrentState = snap;
    popPinnedTranslateEnabled = Boolean(snap && snap.translateEnabled);

    if (translateToggle) {
      translateToggle.checked = popPinnedTranslateEnabled;
      translateToggle.addEventListener("change", (e) => {
        popPinnedTranslateEnabled = e.target.checked;
        renderFrozenPinnedState(popCurrentState);
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const text = buildLyricsCopyText(popCurrentState, popPinnedTranslateEnabled);
        const ok = await copyTextToClipboard(text);
        flashActionBtn(copyBtn, ok ? i18nT("pop.copied") : i18nT("pop.copyFailed"), i18nT("pop.copy"), 1500);
      });
    }

    if (emailBtn) {
      emailBtn.addEventListener("click", async () => {
        if (!popCurrentState) return;
        const payload = buildLyricsEmailPayload(popCurrentState);
        const mailto = buildSafeMailtoHref(payload.subject, payload.body, 1900);
        if (mailto.truncated) {
          await copyTextToClipboard(payload.body);
        }
        const a = document.createElement("a");
        a.href = mailto.href;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        flashActionBtn(
          emailBtn,
          mailto.truncated ? i18nT("pop.mailOpenedCopied") : i18nT("pop.mailOpened"),
          i18nT("pop.emailLyrics"),
          2400
        );
      });
    }

    renderFrozenPinnedState(snap);

    window.addEventListener("beforeunload", () => {
      chrome.storage.local.get({ fipPinnedLyricsSnapshots: {} }, (latestRes) => {
        const latest = latestRes.fipPinnedLyricsSnapshots;
        if (latest && latest[pinnedSnapId]) {
          delete latest[pinnedSnapId];
          chrome.storage.local.set({ fipPinnedLyricsSnapshots: latest });
        }
      });
    });
    return;
  }

  const res = await chrome.storage.local.get({
    fipPopoutLyricsState: null,
    fipLyricsOffsetSec: 0,
    fipLyricsSpeedRate: 1.0,
    fipLyricsAutoSyncEnabled: true,
    fipLyricsClockState: null,
    fipLyricsAutoScroll: true,
    fipLyricsTranslateEnToFr: false,
    fipLyricsTranslateFrToEn: false,
    fipLyricsTranslateOther: null,
    fipLyricsOtherTargetLang: "fr",
    fipIsStopped: false
  });
  popOffsetSec = Number(res.fipLyricsOffsetSec) || 0;
  popSpeedRate = Number(res.fipLyricsSpeedRate) >= 0.7 && Number(res.fipLyricsSpeedRate) <= 1.4
    ? Number(res.fipLyricsSpeedRate)
    : 1.0;
  popAutoSyncEnabled = res.fipLyricsAutoSyncEnabled !== false;
  if (res.fipLyricsClockState && typeof res.fipLyricsClockState === "object") {
    popClockState = Object.assign({}, popClockState, res.fipLyricsClockState);
  }
  popAutoScroll = res.fipLyricsAutoScroll !== false;
  popTranslateToFr = Boolean(res.fipLyricsTranslateEnToFr);
  popTranslateFrToEn = Boolean(res.fipLyricsTranslateFrToEn);
  popTranslateOther = typeof res.fipLyricsTranslateOther === "boolean"
    ? res.fipLyricsTranslateOther
    : popTranslateToFr;
  popOtherTargetLang = normalizePopOtherTargetLang(res.fipLyricsOtherTargetLang);
  const initialStopped = Boolean(res.fipIsStopped);

  let popExplicitReturn = false;
  let popCloseNotified = false;

  const returnLyricsToMainWindow = async (targetMode) => {
    popExplicitReturn = true;
    await chrome.storage.local.set({
      fipLyricsReturnRequest: { mode: targetMode, ts: Date.now() }
    });
    try {
      if (window.opener && !window.opener.closed) {
        window.opener.focus();
      }
    } catch (_err) {
      // Ignore focus errors
    }
    window.close();
  };

  const notifyPopoutClosed = () => {
    if (popExplicitReturn || popCloseNotified) return;
    popCloseNotified = true;
    try {
      chrome.storage.local.set({ fipLyricsPopoutClosed: { ts: Date.now() } });
    } catch (_err) {
      // Ignore unload storage errors
    }
  };

  window.addEventListener("pagehide", notifyPopoutClosed);
  window.addEventListener("beforeunload", notifyPopoutClosed);
  chrome.storage.local.set({ fipLyricsPopoutAlive: { ts: Date.now() } });

  if (pinBtn) {
    pinBtn.addEventListener("click", () => {
      openPinnedCopyFromPopout(pinBtn);
    });
  }
  if (dockInlineBtn) {
    dockInlineBtn.addEventListener("click", () => returnLyricsToMainWindow("inline"));
  }
  if (dockLeftBtn) {
    dockLeftBtn.addEventListener("click", () => returnLyricsToMainWindow("left"));
  }
  if (dockRightBtn) {
    dockRightBtn.addEventListener("click", () => returnLyricsToMainWindow("right"));
  }
  setupPopAltLyrics();
  setupPopLyricsFindControls();
  updateOffsetLabel();
  updatePopAutoSyncUI();
  const popAutoSyncBtn = document.getElementById("pop-lyrics-autosync-btn");
  if (popAutoSyncBtn) {
    popAutoSyncBtn.addEventListener("click", () => {
      popAutoSyncEnabled = !popAutoSyncEnabled;
      updatePopAutoSyncUI();
      chrome.storage.local.set({ fipLyricsAutoSyncEnabled: popAutoSyncEnabled });
      updatePopHighlight();
    });
  }
  const popBiasResetBtn = document.getElementById("pop-lyrics-bias-reset-btn");
  if (popBiasResetBtn) {
    popBiasResetBtn.addEventListener("click", () => {
      const nextPatch = {
        stationBiasSec: null,
        stationSampleCount: 0,
        stationManualCount: 0,
        stationAutoCount: 0
      };
      if (popClockState.stage === "memo") {
        nextPatch.autoAdjustSec = 0;
        nextPatch.stage = "hls";
      }
      popClockState = Object.assign({}, popClockState, nextPatch);
      updatePopAutoSyncUI();
      updatePopHighlight();
      chrome.storage.local.set({
        fipLyricsManualSyncEvent: {
          action: "reset_bias",
          trackStartTs: popTrackStartTs,
          ts: Date.now()
        }
      });
    });
  }
  if (autoScrollToggle) {
    autoScrollToggle.checked = popAutoScroll;
    autoScrollToggle.addEventListener("change", (e) => {
      popAutoScroll = e.target.checked;
      chrome.storage.local.set({ fipLyricsAutoScroll: popAutoScroll });
    });
  }
  if (translateToggle) {
    translateToggle.addEventListener("change", (e) => {
      const checked = Boolean(e.target.checked);
      if (popCurrentState && popCurrentState.lang === "other") {
        popTranslateOther = checked;
        chrome.storage.local.set({ fipLyricsTranslateOther: checked });
      } else if (popCurrentState && popCurrentState.targetLang === "en") {
        popTranslateFrToEn = checked;
        chrome.storage.local.set({ fipLyricsTranslateFrToEn: checked });
      } else {
        popTranslateToFr = checked;
        chrome.storage.local.set({ fipLyricsTranslateEnToFr: checked });
      }
    });
  }

  const popTargetWrap = document.getElementById("pop-lyrics-target-wrap");
  if (popTargetWrap) {
    popTargetWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-target-lang]");
      if (!btn) return;
      popOtherTargetLang = normalizePopOtherTargetLang(btn.getAttribute("data-target-lang"));
      chrome.storage.local.set({ fipLyricsOtherTargetLang: popOtherTargetLang });
      updatePopTargetButtonsUI(true, popOtherTargetLang);
    });
  }

  if (minus3Btn) {
    minus3Btn.addEventListener("click", () => {
      applyPopManualNudge(-3);
    });
  }
  if (minusBtn) {
    minusBtn.addEventListener("click", () => {
      applyPopManualNudge(-1);
    });
  }
  if (offsetResetBtn) {
    offsetResetBtn.addEventListener("click", () => {
      popOffsetSec = 0;
      popClockState = Object.assign({}, popClockState, { lockedByUser: false });
      updateOffsetLabel();
      updatePopAutoSyncUI();
      chrome.storage.local.set({
        fipLyricsOffsetSec: 0,
        fipLyricsManualSyncEvent: {
          action: "unlock",
          offsetSec: 0,
          trackStartTs: popTrackStartTs,
          ts: Date.now()
        }
      });
      updatePopHighlight();
    });
  }
  if (plusBtn) {
    plusBtn.addEventListener("click", () => {
      applyPopManualNudge(1);
    });
  }
  if (plus3Btn) {
    plus3Btn.addEventListener("click", () => {
      applyPopManualNudge(3);
    });
  }
  const popSpeedMinus = document.getElementById("pop-lyrics-speed-minus");
  const popSpeedReset = document.getElementById("pop-lyrics-speed-label");
  const popSpeedPlus = document.getElementById("pop-lyrics-speed-plus");
  const popTapBtn = document.getElementById("pop-lyrics-tap-btn");
  const popBodyEl = document.getElementById("pop-lyrics-body");
  updatePopSpeedLabel();
  if (popSpeedMinus) popSpeedMinus.addEventListener("click", () => setPopLyricsSpeedRate(popSpeedRate - 0.02, true));
  if (popSpeedReset) popSpeedReset.addEventListener("click", () => setPopLyricsSpeedRate(1.0, true));
  if (popSpeedPlus) popSpeedPlus.addEventListener("click", () => setPopLyricsSpeedRate(popSpeedRate + 0.02, true));
  if (popTapBtn) {
    popTapBtn.addEventListener("click", () => {
      popTapMode = !popTapMode;
      updatePopSpeedLabel();
    });
  }
  if (popBodyEl) {
    popBodyEl.addEventListener("click", (e) => {
      if (!popTapMode || !popTrackStartTs) return;
      const lineEl = e.target.closest(".fip-lyric-line[data-line-time-sec]");
      if (!lineEl) return;
      const tLyric = Number(lineEl.getAttribute("data-line-time-sec"));
      if (!Number.isFinite(tLyric)) return;
      const tReal = getPopRealElapsedSec().tReal;
      const idx = popTapPoints.findIndex((p) => Math.abs(p.tLyric - tLyric) < 0.25);
      if (idx >= 0) popTapPoints[idx] = { tReal, tLyric };
      else popTapPoints.push({ tReal, tLyric });
      if (popTapPoints.length > 8) popTapPoints.shift();
      const cal = computePopLyricsCalibration(popTapPoints, popSpeedRate);
      popSpeedRate = cal.rate;
      popOffsetSec = cal.offset;
      popClockState = Object.assign({}, popClockState, { lockedByUser: true, autoAdjustSec: 0 });
      lineEl.classList.add("is-tap-anchor");
      updateOffsetLabel();
      updatePopSpeedLabel();
      updatePopAutoSyncUI();
      chrome.storage.local.set({
        fipLyricsOffsetSec: popOffsetSec,
        fipLyricsSpeedRate: popSpeedRate,
        fipLyricsManualSyncEvent: {
          action: "tap",
          offsetSec: popOffsetSec,
          speedRate: popSpeedRate,
          trackStartTs: popTrackStartTs,
          ts: Date.now()
        }
      });
      updatePopHighlight();
    });
  }

  renderPopLyricsState(res.fipPopoutLyricsState);
  if (initialStopped) {
    stopPopSync();
  }

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") return;
    if (changes.fipLyricsAutoSyncEnabled) {
      popAutoSyncEnabled = changes.fipLyricsAutoSyncEnabled.newValue !== false;
      updatePopAutoSyncUI();
      updatePopHighlight();
    }
    if (changes.fipLyricsClockState && changes.fipLyricsClockState.newValue) {
      popClockState = Object.assign({}, popClockState, changes.fipLyricsClockState.newValue);
      updatePopAutoSyncUI();
      updatePopHighlight();
    }
    if (changes.fipLyricsOffsetSec) {
      popOffsetSec = Number(changes.fipLyricsOffsetSec.newValue) || 0;
      updateOffsetLabel();
      updatePopHighlight();
    }
    if (changes.fipLyricsSpeedRate) {
      const nextRate = Number(changes.fipLyricsSpeedRate.newValue);
      if (Number.isFinite(nextRate) && nextRate >= 0.7 && nextRate <= 1.4) {
        popSpeedRate = nextRate;
        updatePopSpeedLabel();
        updatePopHighlight();
      }
    }
    if (changes.fipLyricsAutoScroll) {
      popAutoScroll = changes.fipLyricsAutoScroll.newValue !== false;
      if (autoScrollToggle) autoScrollToggle.checked = popAutoScroll;
    }
    if (changes.fipLyricsTranslateEnToFr) {
      popTranslateToFr = Boolean(changes.fipLyricsTranslateEnToFr.newValue);
      renderPopLyricsState(popCurrentState);
    }
    if (changes.fipLyricsTranslateFrToEn) {
      popTranslateFrToEn = Boolean(changes.fipLyricsTranslateFrToEn.newValue);
      renderPopLyricsState(popCurrentState);
    }
    if (changes.fipLyricsTranslateOther) {
      popTranslateOther = Boolean(changes.fipLyricsTranslateOther.newValue);
      renderPopLyricsState(popCurrentState);
    }
    if (changes.fipLyricsOtherTargetLang) {
      popOtherTargetLang = normalizePopOtherTargetLang(changes.fipLyricsOtherTargetLang.newValue);
      renderPopLyricsState(popCurrentState);
    }
    if (changes.fipIsStopped) {
      if (changes.fipIsStopped.newValue) {
        stopPopSync();
      } else if (popLines.length > 0 && popTrackStartTs > 0 && !popSyncInterval) {
        updatePopHighlight();
        popSyncInterval = setInterval(updatePopHighlight, 300);
      }
    }
    if (changes.fipPopoutAltCandidates) {
      renderPopAltPanel(changes.fipPopoutAltCandidates.newValue);
    }
    if (changes.fipPopoutLyricsState) {
      renderPopLyricsState(changes.fipPopoutLyricsState.newValue);
    }
  });
});
