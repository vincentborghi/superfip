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

  const notice = "\n\n[Truncated for email link limit - full lyrics copied to clipboard, press Ctrl+V]";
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
    document.title = "\ud83d\udccc Pinned Lyrics";
    if (titleEl) titleEl.textContent = "Pinned Lyrics";
    if (artistEl) artistEl.textContent = "";
    if (metaEl) {
      metaEl.textContent = "";
      metaEl.classList.add("d-none");
    }
    if (badgeEl) badgeEl.textContent = "";
    if (translateWrap) translateWrap.classList.add("d-none");
    if (pinnedActions) pinnedActions.classList.add("d-none");
    bodyEl.innerHTML = `<div class="text-center text-muted py-4">Pinned lyrics snapshot is no longer available.</div>`;
    return;
  }

  document.title = snap.title ? `\ud83d\udccc Lyrics - ${snap.title}` : "\ud83d\udccc Pinned Lyrics";
  if (titleEl) titleEl.textContent = snap.title || "Lyrics";
  if (artistEl) artistEl.textContent = snap.artist || "";
  if (metaEl) {
    const metaLine = buildLyricsMetaLine(snap);
    metaEl.textContent = metaLine;
    metaEl.classList.toggle("d-none", !metaLine);
  }
  if (badgeEl) badgeEl.textContent = snap.modeLabel || "Saved snapshot";
  if (pinnedActions) pinnedActions.classList.toggle("d-none", !snap.plainText.trim());

  const translations = Array.isArray(snap.translations) ? snap.translations : [];
  const hasTranslations = Boolean((snap.canTranslate || snap.isEnglish) && hasNonEmptyTranslations(snap));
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
        flashActionBtn(copyBtn, ok ? "\u2713 Copied!" : "Copy failed", "\ud83d\udccb Copy", 1500);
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
          mailto.truncated ? "\u2713 Mail opened (full copied)" : "\u2713 Mail opened",
          "\u2709 Email lyrics",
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
