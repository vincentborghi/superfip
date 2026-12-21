// Browser compatibility layer for standalone SuperFIP web app.
// Provides chrome.storage.local, chrome.storage.onChanged, chrome.runtime.getURL,
// and chrome.windows.create/update backed by localStorage, BroadcastChannel, and window.open.
// Procedural style, no classes.
(function initSuperFipWebCompat() {
  if (typeof window === "undefined") return;
  if (window.chrome && window.chrome.storage && window.chrome.storage.local) {
    return;
  }

  const STORAGE_PREFIX = "superfip:";
  const CHANNEL_NAME = "superfip-storage-sync";
  const storageListeners = [];
  const openedWindows = new Map();
  let nextWindowId = 1;
  let broadcastChannel = null;

  try {
    if (typeof BroadcastChannel === "function") {
      broadcastChannel = new BroadcastChannel(CHANNEL_NAME);
      broadcastChannel.onmessage = (event) => {
        const payload = event && event.data;
        if (payload && payload.changes && typeof payload.changes === "object") {
          emitStorageChanges(payload.changes, "local");
        }
      };
    }
  } catch (_err) {
    broadcastChannel = null;
  }

  function storageKey(key) {
    return STORAGE_PREFIX + String(key);
  }

  function readRawValue(key) {
    try {
      const raw = window.localStorage.getItem(storageKey(key));
      if (raw === null) return undefined;
      return JSON.parse(raw);
    } catch (_err) {
      return undefined;
    }
  }

  function writeRawValue(key, value) {
    try {
      if (value === undefined) {
        window.localStorage.removeItem(storageKey(key));
      } else {
        window.localStorage.setItem(storageKey(key), JSON.stringify(value));
      }
    } catch (err) {
      console.warn("SuperFIP storage write error:", err);
    }
  }

  function cloneValue(val) {
    if (val === undefined) return undefined;
    try {
      return JSON.parse(JSON.stringify(val));
    } catch (_err) {
      return val;
    }
  }

  function emitStorageChanges(changes, areaName) {
    if (!changes || Object.keys(changes).length === 0) return;
    storageListeners.slice().forEach((listener) => {
      try {
        listener(changes, areaName || "local");
      } catch (err) {
        console.warn("SuperFIP storage listener error:", err);
      }
    });
  }

  function notifyOtherWindows(changes) {
    if (!broadcastChannel) return;
    try {
      broadcastChannel.postMessage({ changes });
    } catch (_err) {
      // Ignore BroadcastChannel post failures
    }
  }

  window.addEventListener("storage", (event) => {
    if (!event || !event.key || !event.key.startsWith(STORAGE_PREFIX)) return;
    // BroadcastChannel handles modern cross-window sync; fallback here only if unavailable
    if (broadcastChannel) return;
    const key = event.key.slice(STORAGE_PREFIX.length);
    let oldValue;
    let newValue;
    try {
      oldValue = event.oldValue === null ? undefined : JSON.parse(event.oldValue);
    } catch (_err) {
      oldValue = undefined;
    }
    try {
      newValue = event.newValue === null ? undefined : JSON.parse(event.newValue);
    } catch (_err) {
      newValue = undefined;
    }
    emitStorageChanges({ [key]: { oldValue, newValue } }, "local");
  });

  function resolveGetResult(keysOrDefaults) {
    const result = {};
    if (keysOrDefaults === null || keysOrDefaults === undefined) {
      try {
        for (let i = 0; i < window.localStorage.length; i++) {
          const fullKey = window.localStorage.key(i);
          if (fullKey && fullKey.startsWith(STORAGE_PREFIX)) {
            const k = fullKey.slice(STORAGE_PREFIX.length);
            result[k] = readRawValue(k);
          }
        }
      } catch (_err) {
        // Ignore storage enumeration failure
      }
      return result;
    }
    if (typeof keysOrDefaults === "string") {
      const val = readRawValue(keysOrDefaults);
      if (val !== undefined) result[keysOrDefaults] = val;
      return result;
    }
    if (Array.isArray(keysOrDefaults)) {
      keysOrDefaults.forEach((k) => {
        const val = readRawValue(k);
        if (val !== undefined) result[k] = val;
      });
      return result;
    }
    if (typeof keysOrDefaults === "object") {
      Object.keys(keysOrDefaults).forEach((k) => {
        const val = readRawValue(k);
        result[k] = val !== undefined ? val : cloneValue(keysOrDefaults[k]);
      });
    }
    return result;
  }

  function storageGet(keysOrDefaults, callback) {
    const result = resolveGetResult(keysOrDefaults);
    if (typeof callback === "function") {
      Promise.resolve().then(() => callback(result));
      return;
    }
    return Promise.resolve(result);
  }

  function storageSet(items, callback) {
    const changes = {};
    if (items && typeof items === "object") {
      Object.keys(items).forEach((k) => {
        const oldValue = readRawValue(k);
        const newValue = cloneValue(items[k]);
        writeRawValue(k, newValue);
        changes[k] = { oldValue, newValue };
      });
    }
    if (Object.keys(changes).length > 0) {
      emitStorageChanges(changes, "local");
      notifyOtherWindows(changes);
    }
    if (typeof callback === "function") {
      Promise.resolve().then(() => callback());
      return;
    }
    return Promise.resolve();
  }

  function storageRemove(keys, callback) {
    const keyList = Array.isArray(keys) ? keys : [keys];
    const changes = {};
    keyList.forEach((k) => {
      if (typeof k !== "string") return;
      const oldValue = readRawValue(k);
      if (oldValue !== undefined) {
        writeRawValue(k, undefined);
        changes[k] = { oldValue, newValue: undefined };
      }
    });
    if (Object.keys(changes).length > 0) {
      emitStorageChanges(changes, "local");
      notifyOtherWindows(changes);
    }
    if (typeof callback === "function") {
      Promise.resolve().then(() => callback());
      return;
    }
    return Promise.resolve();
  }

  function normalizeWebUrl(relPath) {
    const raw = String(relPath || "").trim();
    if (/^https?:\/\//i.test(raw) || raw.startsWith("./") || raw.startsWith("/")) {
      return raw;
    }
    if (raw.startsWith("popup/")) {
      return "./" + raw.slice("popup/".length);
    }
    return "./" + raw.replace(/^\/+/, "");
  }

  function windowsCreate(options) {
    const opts = options && typeof options === "object" ? options : {};
    const url = normalizeWebUrl(opts.url || "./lyrics.html");
    const width = Math.max(300, Math.round(Number(opts.width) || 460));
    const height = Math.max(260, Math.round(Number(opts.height) || 640));
    const hasLeft = Number.isFinite(Number(opts.left));
    const hasTop = Number.isFinite(Number(opts.top));
    const features = [
      "popup=yes",
      "resizable=yes",
      "scrollbars=yes",
      `width=${width}`,
      `height=${height}`,
      hasLeft ? `left=${Math.round(Number(opts.left))}` : "",
      hasTop ? `top=${Math.round(Number(opts.top))}` : ""
    ].filter(Boolean).join(",");

    const isPinned = url.includes("pinned=");
    const isLibrary = url.includes("library.html");
    const winName = isPinned
      ? `superfip_pin_${Date.now()}_${nextWindowId}`
      : (isLibrary ? "superfip_library_live" : "superfip_lyrics_live");
    const win = window.open(url, winName, features);
    if (!win) {
      return Promise.reject(new Error("Popup blocked by browser. Please allow pop-ups for this site."));
    }
    const id = nextWindowId++;
    openedWindows.set(id, win);
    try {
      win.focus();
    } catch (_err) {
      // Ignore focus errors
    }
    return Promise.resolve({ id });
  }

  function windowsUpdate(windowId, updateInfo) {
    const win = openedWindows.get(windowId);
    if (!win || win.closed) {
      openedWindows.delete(windowId);
      return Promise.reject(new Error("Window closed"));
    }
    if (updateInfo && updateInfo.focused) {
      try {
        win.focus();
      } catch (_err) {
        return Promise.reject(new Error("Unable to focus window"));
      }
    }
    return Promise.resolve({ id: windowId });
  }

  function windowsRemove(windowId) {
    const win = openedWindows.get(windowId);
    openedWindows.delete(windowId);
    if (win && !win.closed) {
      try {
        win.close();
      } catch (_err) {
        // Ignore cross-window close restrictions
      }
    }
    return Promise.resolve();
  }

  window.chrome = {
    storage: {
      local: {
        get: storageGet,
        set: storageSet,
        remove: storageRemove
      },
      onChanged: {
        addListener(fn) {
          if (typeof fn === "function" && !storageListeners.includes(fn)) {
            storageListeners.push(fn);
          }
        },
        removeListener(fn) {
          const idx = storageListeners.indexOf(fn);
          if (idx >= 0) storageListeners.splice(idx, 1);
        }
      }
    },
    runtime: {
      getURL: normalizeWebUrl
    },
    windows: {
      create: windowsCreate,
      update: windowsUpdate,
      remove: windowsRemove
    }
  };
})();
