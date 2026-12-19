// Shared GUI theme and synth effects engine for My Extras (procedural, no classes).
(function () {
  const STORAGE_KEY = "guiThemeConfig";
  const FAVORITES_STORAGE_KEY = "guiThemeFavorites";
  const LAST_CUSTOM_STORAGE_KEY = "guiThemeLastCustom";
  const MAX_FAVORITES = 16;

  const FONT_STACKS = {
    system: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    serif: 'Georgia, "Palatino Linotype", "Book Antiqua", Palatino, serif',
    mono: 'ui-monospace, "Cascadia Code", "SFMono-Regular", Menlo, Consolas, monospace',
    rounded: '"Trebuchet MS", "Segoe UI", Verdana, sans-serif',
    geometric: '"Century Gothic", "Avenir Next", Futura, "Segoe UI", sans-serif',
    poster: '"Arial Narrow", "Impact", "Segoe UI", sans-serif'
  };

  const FONT_LABELS = {
    system: "System Sans",
    serif: "Editorial Serif",
    mono: "Studio Mono",
    rounded: "Soft Rounded",
    geometric: "Geometric",
    poster: "Poster Display"
  };

  const FX_KEYS = [
    "crt",
    "boing",
    "disco",
    "grid",
    "pop3d",
    "neon",
    "glitch",
    "matrix",
    "wave",
    "invert"
  ];

  const THEME_PRESETS = [
    {
      id: "default",
      name: "Classic",
      swatches: ["#edf2f7", "#ffffff", "#4f46e5"],
      defaults: {
        bg: "#edf2f7",
        surface: "#ffffff",
        surfaceAlt: "#f8fafc",
        text: "#1e293b",
        textMuted: "#64748b",
        border: "#b8c4d4",
        borderStrong: "#8fa1b8",
        accent: "#4f46e5",
        font: "system",
        borderWidth: 2,
        radius: 10,
        fx: { crt: false, boing: false, disco: false, grid: false, pop3d: false }
      }
    },
    {
      id: "warm-paper",
      name: "Editorial",
      swatches: ["#efe7d8", "#fffcf6", "#b84233"],
      defaults: {
        bg: "#efe7d8",
        surface: "#fffcf6",
        surfaceAlt: "#f5ede0",
        text: "#2b2118",
        textMuted: "#6f6052",
        border: "#c5b39b",
        borderStrong: "#9d876c",
        accent: "#b84233",
        font: "serif",
        borderWidth: 2,
        radius: 8,
        fx: { crt: false, boing: false, disco: false, grid: false, pop3d: false }
      }
    },
    {
      id: "midnight",
      name: "Midnight",
      swatches: ["#0f172a", "#1e293b", "#f59e0b"],
      defaults: {
        bg: "#0f172a",
        surface: "#1e293b",
        surfaceAlt: "#273449",
        text: "#f1f5f9",
        textMuted: "#94a3b8",
        border: "#475569",
        borderStrong: "#64748b",
        accent: "#f59e0b",
        font: "system",
        borderWidth: 2,
        radius: 10,
        fx: { crt: false, boing: false, disco: false, grid: false, pop3d: false }
      }
    },
    {
      id: "neobrutalist",
      name: "Zine Pop",
      swatches: ["#fef08a", "#ffffff", "#ec4899"],
      defaults: {
        bg: "#fef08a",
        surface: "#ffffff",
        surfaceAlt: "#fef9c3",
        text: "#09090b",
        textMuted: "#3f3f46",
        border: "#09090b",
        borderStrong: "#09090b",
        accent: "#ec4899",
        font: "geometric",
        borderWidth: 3,
        radius: 2,
        fx: { crt: false, boing: false, disco: false, grid: false, pop3d: true }
      }
    },
    {
      id: "synthwave",
      name: "Synth 84",
      swatches: ["#140a28", "#211142", "#00f5d4"],
      defaults: {
        bg: "#140a28",
        surface: "#211142",
        surfaceAlt: "#2d1759",
        text: "#f5e8ff",
        textMuted: "#c0a3e8",
        border: "#ff2a85",
        borderStrong: "#00f5d4",
        accent: "#00f5d4",
        font: "mono",
        borderWidth: 2,
        radius: 6,
        fx: { crt: false, boing: false, disco: false, grid: true, pop3d: false }
      }
    },
    {
      id: "terminal",
      name: "Phosphor",
      swatches: ["#050c07", "#0a190f", "#22c55e"],
      defaults: {
        bg: "#050c07",
        surface: "#0a190f",
        surfaceAlt: "#102618",
        text: "#4ade80",
        textMuted: "#22a855",
        border: "#22c55e",
        borderStrong: "#4ade80",
        accent: "#22c55e",
        font: "mono",
        borderWidth: 2,
        radius: 0,
        fx: { crt: true, boing: false, disco: false, grid: false, pop3d: false }
      }
    },
    {
      id: "bauhaus",
      name: "Bauhaus",
      swatches: ["#f2ede2", "#ffffff", "#d62828"],
      defaults: {
        bg: "#f2ede2",
        surface: "#ffffff",
        surfaceAlt: "#e8e1d1",
        text: "#141414",
        textMuted: "#525252",
        border: "#141414",
        borderStrong: "#141414",
        accent: "#d62828",
        font: "geometric",
        borderWidth: 2.5,
        radius: 0,
        fx: { crt: false, boing: false, disco: false, grid: false, pop3d: false }
      }
    },
    {
      id: "botanical",
      name: "Matcha",
      swatches: ["#e2ece2", "#f7faf5", "#2f6f4e"],
      defaults: {
        bg: "#e2ece2",
        surface: "#f7faf5",
        surfaceAlt: "#ebf3ea",
        text: "#1b3022",
        textMuted: "#4d6b56",
        border: "#7fa38c",
        borderStrong: "#4c7a5d",
        accent: "#2f6f4e",
        font: "rounded",
        borderWidth: 2,
        radius: 16,
        fx: { crt: false, boing: false, disco: false, grid: false, pop3d: false }
      }
    }
  ];

  const DEFAULT_CONFIG = buildConfigFromPreset("default");
  let saveTimer = null;

  function clamp(num, min, max, fallback) {
    const n = Number(num);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function isValidHex(value) {
    return typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value.trim());
  }

  function normalizeHex(value, fallback) {
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed.toLowerCase();
      if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
        const r = trimmed[1];
        const g = trimmed[2];
        const b = trimmed[3];
        return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
      }
    }
    return fallback;
  }

  function hexToRgb(hex) {
    const safe = normalizeHex(hex, "#000000").slice(1);
    return {
      r: parseInt(safe.slice(0, 2), 16),
      g: parseInt(safe.slice(2, 4), 16),
      b: parseInt(safe.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    const toByte = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
    return `#${toByte(r)}${toByte(g)}${toByte(b)}`;
  }

  function hslToHex(h, s, l) {
    const hue = ((h % 360) + 360) % 360;
    const sat = clamp(s, 0, 100, 50) / 100;
    const lig = clamp(l, 0, 100, 50) / 100;
    const c = (1 - Math.abs(2 * lig - 1)) * sat;
    const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
    const m = lig - c / 2;
    let r = 0;
    let g = 0;
    let b = 0;
    if (hue < 60) {
      r = c; g = x; b = 0;
    } else if (hue < 120) {
      r = x; g = c; b = 0;
    } else if (hue < 180) {
      r = 0; g = c; b = x;
    } else if (hue < 240) {
      r = 0; g = x; b = c;
    } else if (hue < 300) {
      r = x; g = 0; b = c;
    } else {
      r = c; g = 0; b = x;
    }
    return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
  }

  function getLuminance(hex) {
    const rgb = hexToRgb(hex);
    const channel = (c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b);
  }

  function isDarkColor(hex) {
    return getLuminance(hex) < 0.42;
  }

  function getContrastText(hex) {
    return isDarkColor(hex) ? "#ffffff" : "#111827";
  }

  function shadeHex(hex, percent) {
    const rgb = hexToRgb(hex);
    const p = clamp(percent, -100, 100, 0) / 100;
    if (p < 0) {
      const factor = 1 + p;
      return rgbToHex(rgb.r * factor, rgb.g * factor, rgb.b * factor);
    }
    return rgbToHex(
      rgb.r + (255 - rgb.r) * p,
      rgb.g + (255 - rgb.g) * p,
      rgb.b + (255 - rgb.b) * p
    );
  }

  function mixHex(hexA, hexB, weight) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    const w = clamp(weight, 0, 1, 0.5);
    return rgbToHex(
      a.r * (1 - w) + b.r * w,
      a.g * (1 - w) + b.g * w,
      a.b * (1 - w) + b.b * w
    );
  }

  function findPresetById(id) {
    return THEME_PRESETS.find((p) => p.id === id) || THEME_PRESETS[0];
  }

  function buildConfigFromPreset(presetId) {
    const preset = findPresetById(presetId);
    const d = preset.defaults;
    return {
      theme: preset.id,
      customColors: false,
      bg: d.bg,
      surface: d.surface,
      surfaceAlt: d.surfaceAlt,
      text: d.text,
      textMuted: d.textMuted,
      border: d.border,
      borderStrong: d.borderStrong,
      accent: d.accent,
      font: d.font,
      borderWidth: d.borderWidth,
      radius: d.radius,
      hue: 0,
      saturation: 100,
      warp: 0,
      fx: buildFxMap(d.fx)
    };
  }

  function buildFxMap(sourceFx, fallbackFx) {
    const src = sourceFx && typeof sourceFx === "object" ? sourceFx : {};
    const fb = fallbackFx && typeof fallbackFx === "object" ? fallbackFx : {};
    const map = {};
    FX_KEYS.forEach((key) => {
      map[key] = src[key] !== undefined ? Boolean(src[key]) : Boolean(fb[key]);
    });
    return map;
  }

  function deriveCompanions(config) {
    const surfaceDark = isDarkColor(config.surface);
    const surfaceAlt = isValidHex(config.surfaceAlt)
      ? normalizeHex(config.surfaceAlt, config.surface)
      : shadeHex(config.surface, surfaceDark ? 10 : -5);
    const borderStrong = isValidHex(config.borderStrong)
      ? normalizeHex(config.borderStrong, config.border)
      : shadeHex(config.border, surfaceDark ? 20 : -22);
    const textMuted = isValidHex(config.textMuted)
      ? normalizeHex(config.textMuted, config.text)
      : mixHex(config.text, config.surface, 0.38);
    return { surfaceAlt, borderStrong, textMuted };
  }

  function normalizeConfig(raw) {
    const input = raw && typeof raw === "object" ? raw : {};
    const preset = findPresetById(input.theme);
    const d = preset.defaults;
    const fxRaw = input.fx && typeof input.fx === "object" ? input.fx : {};
    const base = {
      theme: preset.id,
      customColors: Boolean(input.customColors),
      bg: normalizeHex(input.bg, d.bg),
      surface: normalizeHex(input.surface, d.surface),
      surfaceAlt: normalizeHex(input.surfaceAlt, d.surfaceAlt),
      text: normalizeHex(input.text, d.text),
      textMuted: normalizeHex(input.textMuted, d.textMuted),
      border: normalizeHex(input.border, d.border),
      borderStrong: normalizeHex(input.borderStrong, d.borderStrong),
      accent: normalizeHex(input.accent, d.accent),
      font: FONT_STACKS[input.font] ? input.font : d.font,
      borderWidth: Math.round(clamp(input.borderWidth, 1, 5, d.borderWidth) * 2) / 2,
      radius: Math.round(clamp(input.radius, 0, 24, d.radius)),
      hue: Math.round(clamp(input.hue, 0, 360, 0)),
      saturation: Math.round(clamp(input.saturation, 0, 240, 100)),
      warp: Math.round(clamp(input.warp, 0, 10, 0)),
      fx: buildFxMap(fxRaw, d.fx)
    };
    if (base.customColors) {
      if (!isValidHex(input.surfaceAlt)) {
        base.surfaceAlt = shadeHex(base.surface, isDarkColor(base.surface) ? 10 : -5);
      }
      if (!isValidHex(input.borderStrong)) {
        base.borderStrong = shadeHex(base.border, isDarkColor(base.surface) ? 20 : -22);
      }
      if (!isValidHex(input.textMuted)) {
        base.textMuted = mixHex(base.text, base.surface, 0.38);
      }
    }
    return base;
  }

  function applyGuiTheme(config) {
    const cfg = normalizeConfig(config);
    const root = document.documentElement;
    if (!root) return cfg;

    const surfaceDark = isDarkColor(cfg.surface);
    const bgDark = isDarkColor(cfg.bg);
    const accentDark = isDarkColor(cfg.accent);
    const accentHover = shadeHex(cfg.accent, accentDark ? 12 : -14);
    const accentContrast = getContrastText(cfg.accent);
    const bgContrast = getContrastText(cfg.bg);
    const companions = deriveCompanions(cfg);
    const customized = cfg.theme !== "default" || cfg.customColors;

    root.setAttribute("data-ui-theme", cfg.theme);
    root.setAttribute("data-ui-dark", surfaceDark ? "true" : "false");
    root.setAttribute("data-ui-bg-dark", bgDark ? "true" : "false");
    root.setAttribute("data-ui-customized", customized ? "true" : "false");
    FX_KEYS.forEach((key) => {
      root.setAttribute(`data-fx-${key}`, cfg.fx[key] ? "true" : "false");
    });
    root.setAttribute("data-synth-warped", cfg.warp > 0 ? "true" : "false");

    const s = root.style;
    s.setProperty("--synth-invert", cfg.fx.invert ? "1" : "0");
    s.setProperty("--ui-bg", cfg.bg);
    s.setProperty("--ui-surface", cfg.surface);
    s.setProperty("--ui-surface-alt", companions.surfaceAlt);
    s.setProperty("--ui-text", cfg.text);
    s.setProperty("--ui-text-muted", companions.textMuted);
    s.setProperty("--ui-border", cfg.border);
    s.setProperty("--ui-border-strong", companions.borderStrong);
    s.setProperty("--ui-accent", cfg.accent);
    s.setProperty("--ui-accent-hover", accentHover);
    s.setProperty("--ui-accent-contrast", accentContrast);
    s.setProperty("--ui-bg-contrast", bgContrast);
    s.setProperty("--ui-font", FONT_STACKS[cfg.font] || FONT_STACKS.system);
    s.setProperty("--ui-border-width", `${cfg.borderWidth}px`);
    s.setProperty("--ui-radius", `${cfg.radius}px`);
    s.setProperty("--synth-hue", `${cfg.hue}deg`);
    s.setProperty("--synth-sat", `${cfg.saturation}%`);
    s.setProperty("--synth-warp", String(cfg.warp));

    return cfg;
  }

  function readFromLocalStorage() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writeToLocalStorage(cfg) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    } catch (e) {
      // Ignore storage quota errors in fallback mode.
    }
  }

  function hasChromeStorage() {
    return typeof chrome !== "undefined" && Boolean(chrome.storage && chrome.storage.local);
  }

  async function loadGuiThemeConfig() {
    let raw = null;
    if (hasChromeStorage()) {
      try {
        const res = await chrome.storage.local.get({ [STORAGE_KEY]: null });
        raw = res ? res[STORAGE_KEY] : null;
      } catch (e) {
        raw = readFromLocalStorage();
      }
    } else {
      raw = readFromLocalStorage();
    }
    const cfg = normalizeConfig(raw);
    applyGuiTheme(cfg);
    return cfg;
  }

  function persistNow(cfg) {
    if (hasChromeStorage()) {
      try {
        chrome.storage.local.set({ [STORAGE_KEY]: cfg });
      } catch (e) {
        writeToLocalStorage(cfg);
      }
    } else {
      writeToLocalStorage(cfg);
    }
  }

  function saveGuiThemeConfig(config, immediate = false) {
    const cfg = applyGuiTheme(config);
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    if (immediate) {
      persistNow(cfg);
    } else {
      saveTimer = setTimeout(() => {
        saveTimer = null;
        persistNow(cfg);
      }, 120);
    }
    return cfg;
  }

  function subscribeGuiThemeChanges(callback) {
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== "local" || !changes[STORAGE_KEY]) return;
        const cfg = normalizeConfig(changes[STORAGE_KEY].newValue);
        applyGuiTheme(cfg);
        if (typeof callback === "function") {
          callback(cfg);
        }
      });
    }
  }

  function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function generateRandomConfig() {
    const fontKeys = Object.keys(FONT_STACKS);
    const fx = buildFxMap({}, {});
    const randomPool = FX_KEYS.filter((k) => k !== "invert" || Math.random() < 0.25);

    // Activate 1 or 2 playful FX pads.
    const fxCount = Math.random() < 0.45 ? 2 : 1;
    const shuffledFx = randomPool.slice().sort(() => Math.random() - 0.5);
    for (let i = 0; i < fxCount; i++) {
      fx[shuffledFx[i]] = true;
    }

    const borderWidths = [2, 2.5, 3, 3.5, 4];
    const radii = [0, 2, 6, 10, 14, 18, 22];

    if (Math.random() < 0.45) {
      const preset = pickRandom(THEME_PRESETS);
      const base = buildConfigFromPreset(preset.id);
      return normalizeConfig({
        theme: base.theme,
        customColors: false,
        bg: base.bg,
        surface: base.surface,
        surfaceAlt: base.surfaceAlt,
        text: base.text,
        textMuted: base.textMuted,
        border: base.border,
        borderStrong: base.borderStrong,
        accent: base.accent,
        font: pickRandom(fontKeys),
        borderWidth: pickRandom(borderWidths),
        radius: pickRandom(radii),
        hue: Math.floor(Math.random() * 12) * 30,
        saturation: 90 + Math.floor(Math.random() * 10) * 10,
        warp: Math.random() < 0.35 ? 1 + Math.floor(Math.random() * 5) : 0,
        fx: fx
      });
    }

    // Coherent random HSL palette with guaranteed readable contrast.
    const baseHue = Math.floor(Math.random() * 360);
    const accentHue = (baseHue + 130 + Math.floor(Math.random() * 90)) % 360;
    const darkMode = Math.random() < 0.5;
    const bg = hslToHex(baseHue, darkMode ? 38 : 48, darkMode ? 10 : 89);
    const surface = hslToHex(baseHue, darkMode ? 34 : 30, darkMode ? 17 : 98);
    const surfaceAlt = hslToHex(baseHue, darkMode ? 32 : 34, darkMode ? 23 : 93);
    const text = darkMode ? hslToHex(baseHue, 24, 93) : hslToHex(baseHue, 32, 14);
    const textMuted = darkMode ? hslToHex(baseHue, 18, 70) : hslToHex(baseHue, 18, 39);
    const border = hslToHex(accentHue, darkMode ? 55 : 42, darkMode ? 48 : 34);
    const borderStrong = hslToHex(accentHue, darkMode ? 70 : 52, darkMode ? 62 : 20);
    const accent = hslToHex(accentHue, darkMode ? 88 : 78, darkMode ? 60 : 44);

    return normalizeConfig({
      theme: "default",
      customColors: true,
      bg: bg,
      surface: surface,
      surfaceAlt: surfaceAlt,
      text: text,
      textMuted: textMuted,
      border: border,
      borderStrong: borderStrong,
      accent: accent,
      font: pickRandom(fontKeys),
      borderWidth: pickRandom(borderWidths),
      radius: pickRandom(radii),
      hue: 0,
      saturation: 100 + Math.floor(Math.random() * 6) * 10,
      warp: Math.random() < 0.3 ? 1 + Math.floor(Math.random() * 4) : 0,
      fx: fx
    });
  }

  function normalizeFavoriteItem(raw) {
    if (!raw || typeof raw !== "object" || typeof raw.id !== "string" || !raw.id) return null;
    const name = typeof raw.name === "string" ? raw.name.trim().slice(0, 24) : "";
    if (!name) return null;
    return {
      id: raw.id,
      name: name,
      savedAt: Number(raw.savedAt) || Date.now(),
      config: normalizeConfig(raw.config)
    };
  }

  function configsEqual(cfgA, cfgB) {
    const a = normalizeConfig(cfgA);
    const b = normalizeConfig(cfgB);
    const scalarKeys = [
      "theme", "customColors", "bg", "surface", "surfaceAlt",
      "text", "textMuted", "border", "borderStrong", "accent",
      "font", "borderWidth", "radius", "hue", "saturation", "warp"
    ];
    for (let i = 0; i < scalarKeys.length; i++) {
      const k = scalarKeys[i];
      if (a[k] !== b[k]) return false;
    }
    for (let i = 0; i < FX_KEYS.length; i++) {
      const fk = FX_KEYS[i];
      if (Boolean(a.fx[fk]) !== Boolean(b.fx[fk])) return false;
    }
    return true;
  }

  function readFavoritesFromLocalStorage() {
    try {
      const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function writeFavoritesToLocalStorage(list) {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      // Ignore storage quota errors in fallback mode.
    }
  }

  async function loadFavoriteStyles() {
    let rawList = [];
    if (hasChromeStorage()) {
      try {
        const res = await chrome.storage.local.get({ [FAVORITES_STORAGE_KEY]: [] });
        rawList = Array.isArray(res[FAVORITES_STORAGE_KEY]) ? res[FAVORITES_STORAGE_KEY] : [];
      } catch (e) {
        rawList = readFavoritesFromLocalStorage();
      }
    } else {
      rawList = readFavoritesFromLocalStorage();
    }
    return rawList.map(normalizeFavoriteItem).filter(Boolean).slice(0, MAX_FAVORITES);
  }

  async function persistFavoriteStyles(list) {
    const cleanList = (Array.isArray(list) ? list : [])
      .map(normalizeFavoriteItem)
      .filter(Boolean)
      .slice(0, MAX_FAVORITES);
    if (hasChromeStorage()) {
      try {
        await chrome.storage.local.set({ [FAVORITES_STORAGE_KEY]: cleanList });
      } catch (e) {
        writeFavoritesToLocalStorage(cleanList);
      }
    } else {
      writeFavoritesToLocalStorage(cleanList);
    }
    return cleanList;
  }

  function buildAutoFavoriteName(existingList) {
    const taken = new Set(existingList.map((item) => item.name.toLowerCase()));
    let n = 1;
    while (taken.has(`my style ${n}`)) {
      n += 1;
    }
    return `My Style ${n}`;
  }

  async function saveFavoriteStyle(rawName, config) {
    const list = await loadFavoriteStyles();
    const normCfg = normalizeConfig(config);
    const trimmed = typeof rawName === "string" ? rawName.trim().slice(0, 24) : "";
    const name = trimmed || buildAutoFavoriteName(list);
    const lowerName = name.toLowerCase();
    const existingIdx = list.findIndex((item) => item.name.toLowerCase() === lowerName);
    const now = Date.now();
    let savedItem = null;

    if (existingIdx >= 0) {
      savedItem = {
        id: list[existingIdx].id,
        name: name,
        savedAt: now,
        config: normCfg
      };
      list[existingIdx] = savedItem;
    } else {
      savedItem = {
        id: `fav_${now}_${Math.random().toString(36).slice(2, 6)}`,
        name: name,
        savedAt: now,
        config: normCfg
      };
      list.push(savedItem);
      if (list.length > MAX_FAVORITES) {
        const sorted = list.slice().sort((a, b) => b.savedAt - a.savedAt).slice(0, MAX_FAVORITES);
        const keepIds = new Set(sorted.map((it) => it.id));
        const trimmedList = list.filter((it) => keepIds.has(it.id));
        const persisted = await persistFavoriteStyles(trimmedList);
        return { favorites: persisted, savedItem: savedItem };
      }
    }

    const persisted = await persistFavoriteStyles(list);
    return { favorites: persisted, savedItem: savedItem };
  }

  async function deleteFavoriteStyle(favId) {
    const list = await loadFavoriteStyles();
    const filtered = list.filter((item) => item.id !== favId);
    return persistFavoriteStyles(filtered);
  }

  function subscribeFavoriteChanges(callback) {
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== "local" || !changes[FAVORITES_STORAGE_KEY]) return;
        const raw = Array.isArray(changes[FAVORITES_STORAGE_KEY].newValue)
          ? changes[FAVORITES_STORAGE_KEY].newValue
          : [];
        const clean = raw.map(normalizeFavoriteItem).filter(Boolean).slice(0, MAX_FAVORITES);
        if (typeof callback === "function") {
          callback(clean);
        }
      });
    }
  }

  async function loadLastCustomStyle() {
    let raw = null;
    if (hasChromeStorage()) {
      try {
        const res = await chrome.storage.local.get({ [LAST_CUSTOM_STORAGE_KEY]: null });
        raw = res ? res[LAST_CUSTOM_STORAGE_KEY] : null;
      } catch (e) {
        raw = null;
      }
    } else {
      try {
        const str = window.localStorage.getItem(LAST_CUSTOM_STORAGE_KEY);
        raw = str ? JSON.parse(str) : null;
      } catch (e) {
        raw = null;
      }
    }
    if (!raw || typeof raw !== "object") return null;
    return normalizeConfig(Object.assign({}, raw, { customColors: true }));
  }

  function saveLastCustomStyle(config) {
    const clean = normalizeConfig(Object.assign({}, config, { customColors: true }));
    if (hasChromeStorage()) {
      try {
        chrome.storage.local.set({ [LAST_CUSTOM_STORAGE_KEY]: clean });
      } catch (e) {
        try {
          window.localStorage.setItem(LAST_CUSTOM_STORAGE_KEY, JSON.stringify(clean));
        } catch (err) {
          // Ignore storage quota errors in fallback mode.
        }
      }
    } else {
      try {
        window.localStorage.setItem(LAST_CUSTOM_STORAGE_KEY, JSON.stringify(clean));
      } catch (e) {
        // Ignore storage quota errors in fallback mode.
      }
    }
    return clean;
  }

  window.GuiThemeEngine = {
    STORAGE_KEY: STORAGE_KEY,
    FAVORITES_STORAGE_KEY: FAVORITES_STORAGE_KEY,
    LAST_CUSTOM_STORAGE_KEY: LAST_CUSTOM_STORAGE_KEY,
    FX_KEYS: FX_KEYS,
    FONT_STACKS: FONT_STACKS,
    FONT_LABELS: FONT_LABELS,
    THEME_PRESETS: THEME_PRESETS,
    DEFAULT_CONFIG: DEFAULT_CONFIG,
    buildConfigFromPreset: buildConfigFromPreset,
    normalizeConfig: normalizeConfig,
    configsEqual: configsEqual,
    applyGuiTheme: applyGuiTheme,
    loadGuiThemeConfig: loadGuiThemeConfig,
    saveGuiThemeConfig: saveGuiThemeConfig,
    subscribeGuiThemeChanges: subscribeGuiThemeChanges,
    loadFavoriteStyles: loadFavoriteStyles,
    saveFavoriteStyle: saveFavoriteStyle,
    deleteFavoriteStyle: deleteFavoriteStyle,
    subscribeFavoriteChanges: subscribeFavoriteChanges,
    loadLastCustomStyle: loadLastCustomStyle,
    saveLastCustomStyle: saveLastCustomStyle,
    generateRandomConfig: generateRandomConfig,
    shadeHex: shadeHex,
    mixHex: mixHex,
    isDarkColor: isDarkColor,
    getLuminance: getLuminance,
    getContrastText: getContrastText
  };
})();
