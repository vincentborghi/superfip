// Standalone lyrics viewer: live-synced mode by default, frozen snapshot mode when ?pinned=<id>.

const urlParams = new URLSearchParams(window.location.search);
const pinnedSnapId = urlParams.get("pinned") || "";
const isPinnedMode = Boolean(pinnedSnapId);

let popLines = [];
let popTrackStartTs = 0;
let popOffsetSec = 0;
let popAutoScroll = true;
let popTranslateToFr = false;
let popTranslateFrToEn = false;
let popPinnedTranslateEnabled = false;
let popCurrentState = null;

function isPopTranslationEnabled(state) {
  if (isPinnedMode) return popPinnedTranslateEnabled;
  if (!state) return false;
  return state.targetLang === "en" ? popTranslateFrToEn : popTranslateToFr;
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
  popOffsetSec = Math.max(-60, Math.min(60, Math.round(Number(nextSec) || 0)));
  updateOffsetLabel();
  chrome.storage.local.set({ fipLyricsOffsetSec: popOffsetSec });
  updatePopHighlight();
}

function updatePopHighlight() {
  if (!popLines.length || !popTrackStartTs) return;
  const elapsedSec = (Date.now() / 1000) - popTrackStartTs + popOffsetSec;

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
    lineEls[activeIdx].scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function buildLyricLineEl(origText, frText, showBilingual) {
  const div = document.createElement("div");
  if (showBilingual && frText !== null && frText !== undefined) {
    div.className = "fip-lyric-line bilingual";
    const origSpan = document.createElement("span");
    origSpan.className = "fip-lyric-orig";
    origSpan.textContent = origText || "\u266a";
    const frSpan = document.createElement("span");
    frSpan.className = "fip-lyric-fr";
    frSpan.textContent = frText || "";
    div.appendChild(origSpan);
    div.appendChild(frSpan);
  } else {
    div.className = "fip-lyric-line";
    div.textContent = origText || " ";
  }
  return div;
}

function renderFrozenPinnedState(snap) {
  stopPopSync();
  popLines = [];
  popActiveIdx = -1;

  const titleEl = document.getElementById("pop-lyrics-title");
  const artistEl = document.getElementById("pop-lyrics-artist");
  const badgeEl = document.getElementById("pop-lyrics-badge");
  const syncControls = document.getElementById("pop-lyrics-sync-controls");
  const autoScrollWrap = document.getElementById("pop-lyrics-autoscroll-wrap");
  const translateWrap = document.getElementById("pop-lyrics-translate-wrap");
  const bodyEl = document.getElementById("pop-lyrics-body");
  if (!bodyEl) return;

  if (syncControls) syncControls.classList.add("d-none");
  if (autoScrollWrap) autoScrollWrap.classList.add("d-none");

  if (!snap || typeof snap.plainText !== "string") {
    document.title = "\ud83d\udccc Pinned Lyrics";
    if (titleEl) titleEl.textContent = "Pinned Lyrics";
    if (artistEl) artistEl.textContent = "";
    if (badgeEl) badgeEl.textContent = "";
    if (translateWrap) translateWrap.classList.add("d-none");
    bodyEl.innerHTML = `<div class="text-center text-muted py-4">Pinned lyrics snapshot is no longer available.</div>`;
    return;
  }

  document.title = snap.title ? `\ud83d\udccc Lyrics - ${snap.title}` : "\ud83d\udccc Pinned Lyrics";
  if (titleEl) titleEl.textContent = snap.title || "Lyrics";
  if (artistEl) artistEl.textContent = snap.artist || "";
  if (badgeEl) badgeEl.textContent = snap.modeLabel || "Saved snapshot";

  const translations = Array.isArray(snap.translations) ? snap.translations : [];
  const hasTranslations = Boolean((snap.canTranslate || snap.isEnglish) && translations.length > 0);
  const translateLabel = document.getElementById("pop-lyrics-translate-label");
  if (translateWrap) translateWrap.classList.toggle("d-none", !hasTranslations);
  if (translateLabel && snap.translateLabel) translateLabel.textContent = snap.translateLabel;

  const showBilingual = hasTranslations && popPinnedTranslateEnabled;
  bodyEl.innerHTML = "";
  const plainLines = snap.plainText.split(/\r?\n/);
  plainLines.forEach((line, idx) => {
    bodyEl.appendChild(buildLyricLineEl(line || " ", translations[idx], showBilingual));
  });
}

function renderPopLyricsState(state) {
  popCurrentState = state;
  const titleEl = document.getElementById("pop-lyrics-title");
  const artistEl = document.getElementById("pop-lyrics-artist");
  const badgeEl = document.getElementById("pop-lyrics-badge");
  const syncControls = document.getElementById("pop-lyrics-sync-controls");
  const autoScrollWrap = document.getElementById("pop-lyrics-autoscroll-wrap");
  const translateWrap = document.getElementById("pop-lyrics-translate-wrap");
  const bodyEl = document.getElementById("pop-lyrics-body");
  if (!bodyEl) return;

  stopPopSync();
  popLines = [];
  popActiveIdx = -1;

  if (!state || (!Array.isArray(state.syncedLines) && !state.plainText)) {
    if (titleEl) titleEl.textContent = "Lyrics";
    if (artistEl) artistEl.textContent = "Waiting for lyrics from FIP Live...";
    if (badgeEl) badgeEl.textContent = "";
    if (syncControls) syncControls.classList.add("d-none");
    if (autoScrollWrap) autoScrollWrap.classList.add("d-none");
    if (translateWrap) translateWrap.classList.add("d-none");
    bodyEl.innerHTML = `<div class="text-center text-muted py-4">No lyrics currently loaded.</div>`;
    return;
  }

  document.title = state.title ? `Lyrics - ${state.title}` : "FIP Lyrics";
  if (titleEl) titleEl.textContent = state.title || "Lyrics";
  if (artistEl) artistEl.textContent = state.artist || "";
  if (badgeEl) badgeEl.textContent = state.modeLabel || "";
  popTrackStartTs = Number(state.trackStartTs) || 0;

  const canTranslate = Boolean(state.canTranslate || state.isEnglish);
  const translateLabel = document.getElementById("pop-lyrics-translate-label");
  const translateToggle = document.getElementById("pop-lyrics-translate-toggle");
  const transEnabled = isPopTranslationEnabled(state);
  if (translateWrap) translateWrap.classList.toggle("d-none", !canTranslate);
  if (translateLabel && state.translateLabel) translateLabel.textContent = state.translateLabel;
  if (translateToggle) translateToggle.checked = transEnabled;

  const translations = Array.isArray(state.translations) ? state.translations : [];
  const showBilingual = canTranslate && transEnabled && translations.length > 0;

  bodyEl.innerHTML = "";
  const syncedLines = Array.isArray(state.syncedLines) ? state.syncedLines : [];

  if (syncedLines.length > 0 && popTrackStartTs > 0) {
    popLines = syncedLines;
    if (syncControls) syncControls.classList.remove("d-none");
    if (autoScrollWrap) autoScrollWrap.classList.remove("d-none");

    syncedLines.forEach((line, idx) => {
      bodyEl.appendChild(buildLyricLineEl(line.text || "\u266a", translations[idx], showBilingual));
    });
    updatePopHighlight();
    popSyncInterval = setInterval(updatePopHighlight, 300);
  } else {
    if (syncControls) syncControls.classList.add("d-none");
    if (autoScrollWrap) autoScrollWrap.classList.add("d-none");
    const plainLines = (state.plainText || syncedLines.map((l) => l.text).join("\n")).split(/\r?\n/);
    plainLines.forEach((line, idx) => {
      bodyEl.appendChild(buildLyricLineEl(line || " ", translations[idx], showBilingual));
    });
  }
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
    pinBtn.textContent = "\u2713 Pinned copy";
    pinBtn.classList.add("fip-btn-primary");
    clearTimeout(pinBtn._pinFlashTimer);
    pinBtn._pinFlashTimer = setTimeout(() => {
      pinBtn.textContent = "\ud83d\udccc Pin Copy";
      pinBtn.classList.remove("fip-btn-primary");
    }, 1300);
  }
}

document.addEventListener("DOMContentLoaded", async () => {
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

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") window.close();
  });

  if (isPinnedMode) {
    if (pinBtn) pinBtn.classList.add("d-none");
    if (pinnedBadge) pinnedBadge.classList.remove("d-none");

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
    fipLyricsAutoScroll: true,
    fipLyricsTranslateEnToFr: false,
    fipLyricsTranslateFrToEn: false,
    fipIsStopped: false
  });
  popOffsetSec = Number(res.fipLyricsOffsetSec) || 0;
  popAutoScroll = res.fipLyricsAutoScroll !== false;
  popTranslateToFr = Boolean(res.fipLyricsTranslateEnToFr);
  popTranslateFrToEn = Boolean(res.fipLyricsTranslateFrToEn);
  const initialStopped = Boolean(res.fipIsStopped);

  if (pinBtn) {
    pinBtn.addEventListener("click", () => {
      openPinnedCopyFromPopout(pinBtn);
    });
  }
  updateOffsetLabel();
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
      if (popCurrentState && popCurrentState.targetLang === "en") {
        popTranslateFrToEn = checked;
        chrome.storage.local.set({ fipLyricsTranslateFrToEn: checked });
      } else {
        popTranslateToFr = checked;
        chrome.storage.local.set({ fipLyricsTranslateEnToFr: checked });
      }
    });
  }

  if (minus3Btn) {
    minus3Btn.addEventListener("click", () => {
      setPopLyricsOffset(popOffsetSec - 3);
    });
  }
  if (minusBtn) {
    minusBtn.addEventListener("click", () => {
      setPopLyricsOffset(popOffsetSec - 1);
    });
  }
  if (offsetResetBtn) {
    offsetResetBtn.addEventListener("click", () => {
      setPopLyricsOffset(0);
    });
  }
  if (plusBtn) {
    plusBtn.addEventListener("click", () => {
      setPopLyricsOffset(popOffsetSec + 1);
    });
  }
  if (plus3Btn) {
    plus3Btn.addEventListener("click", () => {
      setPopLyricsOffset(popOffsetSec + 3);
    });
  }

  renderPopLyricsState(res.fipPopoutLyricsState);
  if (initialStopped) {
    stopPopSync();
  }

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") return;
    if (changes.fipLyricsOffsetSec) {
      popOffsetSec = Number(changes.fipLyricsOffsetSec.newValue) || 0;
      updateOffsetLabel();
      updatePopHighlight();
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
    if (changes.fipIsStopped) {
      if (changes.fipIsStopped.newValue) {
        stopPopSync();
      } else if (popLines.length > 0 && popTrackStartTs > 0 && !popSyncInterval) {
        updatePopHighlight();
        popSyncInterval = setInterval(updatePopHighlight, 300);
      }
    }
    if (changes.fipPopoutLyricsState) {
      renderPopLyricsState(changes.fipPopoutLyricsState.newValue);
    }
  });
});
