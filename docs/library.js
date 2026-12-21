// Standalone Saved Tracks pop-out window for Super FIP (procedural, no classes).

let currentLibrary = [];
let trackModalInstance = null;

function i18nT(key, vars) {
  return window.SuperFipI18n ? window.SuperFipI18n.t(key, vars) : key;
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

function generateSearchLinks(artist, title) {
  const query = encodeURIComponent(((artist || "") + " " + (title || "")).trim());
  return {
    youtube: `https://www.youtube.com/results?search_query=${query}`,
    discogs: `https://www.discogs.com/search/?q=${query}&type=all`,
    spotify: `https://open.spotify.com/search/${query}`,
    wikipedia: `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(artist || "")}`,
    bandcamp: `https://bandcamp.com/search?q=${query}`
  };
}

function setupStarRatingListeners() {
  const container = document.getElementById("modal-star-rating");
  if (!container) return;
  const stars = container.querySelectorAll(".star-item");
  stars.forEach((star) => {
    star.addEventListener("click", () => {
      const val = parseInt(star.getAttribute("data-val"), 10);
      const currentVal = parseInt(container.getAttribute("data-rating"), 10) || 0;
      const newVal = currentVal === val ? 0 : val;
      setStarRating("modal-star-rating", newVal);
    });
  });
}

function setStarRating(containerId, rating) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.setAttribute("data-rating", rating);
  const stars = container.querySelectorAll(".star-item");
  stars.forEach((star) => {
    const val = parseInt(star.getAttribute("data-val"), 10);
    star.classList.toggle("active", val <= rating);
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

function updateLibraryBadge() {
  const badge = document.getElementById("library-count-badge");
  if (badge) {
    badge.textContent = String(currentLibrary.length);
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
  const searchEl = document.getElementById("library-search-input");
  const originEl = document.getElementById("library-filter-origin");
  const ratingEl = document.getElementById("library-filter-rating");
  const tagEl = document.getElementById("library-filter-tag");
  if (!container || !emptyMsg || !searchEl || !originEl || !ratingEl || !tagEl) return;

  const term = searchEl.value.toLowerCase().trim();
  const selectedOrigin = originEl.value;
  const selectedRating = parseInt(ratingEl.value, 10) || 0;
  const selectedTag = tagEl.value;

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

async function loadLibrary() {
  const res = await chrome.storage.local.get({ musicLibrary: [] });
  currentLibrary = Array.isArray(res.musicLibrary) ? res.musicLibrary : [];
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
    createdAt,
    updatedAt
  };

  saveTrackToLibrary(track);

  if (trackModalInstance) {
    trackModalInstance.hide();
  }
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

document.addEventListener("DOMContentLoaded", async () => {
  if (window.SuperFipI18n) {
    await window.SuperFipI18n.loadLang();
    window.SuperFipI18n.subscribeLangChanges();
    document.title = i18nT("lib.popPageTitle");
    window.SuperFipI18n.onLangChange(() => {
      document.title = i18nT("lib.popPageTitle");
      populateTagFilter();
      filterAndRenderLibrary();
    });
  }

  if (window.GuiThemeEngine) {
    await window.GuiThemeEngine.loadGuiThemeConfig();
    window.GuiThemeEngine.subscribeGuiThemeChanges();
  }

  if (window.bootstrap && window.bootstrap.Modal) {
    const modalEl = document.getElementById("trackModal");
    if (modalEl) {
      trackModalInstance = new bootstrap.Modal(modalEl);
    }
  }

  setupStarRatingListeners();

  const searchInput = document.getElementById("library-search-input");
  const filterOrigin = document.getElementById("library-filter-origin");
  const filterRating = document.getElementById("library-filter-rating");
  const filterTag = document.getElementById("library-filter-tag");
  const addBtn = document.getElementById("library-manual-add-btn");
  const dockBackBtn = document.getElementById("library-dock-back-btn");
  const modalSaveBtn = document.getElementById("modal-track-save-btn");
  const exportJsonBtn = document.getElementById("export-json-btn");
  const exportCsvBtn = document.getElementById("export-csv-btn");
  const importInput = document.getElementById("import-json-input");

  let libExplicitReturn = false;
  let libCloseNotified = false;

  const notifyLibraryClosed = () => {
    if (libExplicitReturn || libCloseNotified) return;
    libCloseNotified = true;
    try {
      chrome.storage.local.set({ fipLibraryPopoutClosed: { ts: Date.now() } });
    } catch (_err) {
      // Ignore unload storage errors
    }
  };

  window.addEventListener("pagehide", notifyLibraryClosed);
  window.addEventListener("beforeunload", notifyLibraryClosed);

  if (dockBackBtn) {
    dockBackBtn.addEventListener("click", async () => {
      libExplicitReturn = true;
      await chrome.storage.local.set({
        fipLibraryReturnRequest: { expand: true, ts: Date.now() }
      });
      try {
        if (window.opener && !window.opener.closed) {
          window.opener.focus();
        }
      } catch (_err) {
        // Ignore focus errors
      }
      window.close();
    });
  }

  if (searchInput) searchInput.addEventListener("input", filterAndRenderLibrary);
  if (filterOrigin) filterOrigin.addEventListener("change", filterAndRenderLibrary);
  if (filterRating) filterRating.addEventListener("change", filterAndRenderLibrary);
  if (filterTag) filterTag.addEventListener("change", filterAndRenderLibrary);
  if (addBtn) addBtn.addEventListener("click", () => openTrackModal(null));
  if (modalSaveBtn) modalSaveBtn.addEventListener("click", handleModalSave);
  if (exportJsonBtn) exportJsonBtn.addEventListener("click", exportLibraryAsJson);
  if (exportCsvBtn) exportCsvBtn.addEventListener("click", exportLibraryAsCsv);
  if (importInput) importInput.addEventListener("change", handleImportJson);

  window.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const modalEl = document.getElementById("trackModal");
    if (modalEl && modalEl.classList.contains("show")) return;
    window.close();
  });

  await loadLibrary();

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local" || !changes.musicLibrary) return;
    currentLibrary = Array.isArray(changes.musicLibrary.newValue)
      ? changes.musicLibrary.newValue
      : [];
    updateLibraryBadge();
    populateTagFilter();
    filterAndRenderLibrary();
  });
});
