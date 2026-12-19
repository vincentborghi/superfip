// Cloudflare Worker AI proxy for SuperFIP.
// Keeps GEMINI_API_KEY strictly server-side as a Cloudflare secret.
// Locks prompts server-side, enforces Origin allowlist, rate limits per IP,
// and caches responses across all listeners using Cloudflare Cache API.
// Procedural style, no classes.

const CANDIDATE_MODELS = [
  "gemini-2.5-flash-lite",
  "gemini-2.5-flash",
  "gemini-2.0-flash"
];

const CLASSIFY_CACHE_TTL_SEC = 7 * 24 * 60 * 60;
const TRANSLATE_CACHE_TTL_SEC = 30 * 24 * 60 * 60;
const MAX_TRANSLATE_LINES = 140;
const MAX_LINE_LENGTH = 240;
const MAX_TOTAL_CHARS = 14000;

const rateLimitBuckets = new Map();

function parseAllowedOrigins(env) {
  const raw = String((env && env.ALLOWED_ORIGINS) || "https://vincentborghi.github.io");
  return raw
    .split(",")
    .map((s) => s.trim().replace(/\/+$/, ""))
    .filter(Boolean);
}

function getCorsHeaders(requestOrigin, allowedOrigins) {
  const normalized = String(requestOrigin || "").trim().replace(/\/+$/, "");
  const headers = {
    "Vary": "Origin",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400"
  };
  if (normalized && allowedOrigins.includes(normalized)) {
    headers["Access-Control-Allow-Origin"] = normalized;
  }
  return headers;
}

function isOriginAllowed(requestOrigin, allowedOrigins) {
  const normalized = String(requestOrigin || "").trim().replace(/\/+$/, "");
  return Boolean(normalized && allowedOrigins.includes(normalized));
}

function jsonResponse(payload, status, extraHeaders) {
  const headers = Object.assign(
    { "Content-Type": "application/json; charset=utf-8" },
    extraHeaders || {}
  );
  return new Response(JSON.stringify(payload), { status, headers });
}

function checkRateLimit(request, env) {
  const maxReqs = Math.max(1, Number((env && env.RATE_LIMIT_MAX) || 30));
  const windowSec = Math.max(10, Number((env && env.RATE_LIMIT_WINDOW_SEC) || 600));
  const windowMs = windowSec * 1000;
  const now = Date.now();
  const ip = request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For") || "unknown";

  if (rateLimitBuckets.size > 5000) {
    for (const [k, entry] of rateLimitBuckets.entries()) {
      if (now >= entry.resetAt) rateLimitBuckets.delete(k);
    }
  }

  let bucket = rateLimitBuckets.get(ip);
  if (!bucket || now >= bucket.resetAt) {
    bucket = { count: 0, resetAt: now + windowMs };
    rateLimitBuckets.set(ip, bucket);
  }
  bucket.count += 1;

  if (bucket.count > maxReqs) {
    const retryAfterSec = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
    return { allowed: false, retryAfterSec };
  }
  return { allowed: true, retryAfterSec: 0 };
}

function normalizeTrackPart(value, maxLen) {
  return String(value || "").trim().replace(/\s+/g, " ").slice(0, maxLen);
}

async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function buildCacheRequest(cachePath) {
  return new Request("https://superfip-cache.internal/" + cachePath, { method: "GET" });
}

async function readFromCache(cacheKey) {
  if (typeof caches === "undefined" || !caches.default) return null;
  try {
    const match = await caches.default.match(buildCacheRequest(cacheKey));
    if (!match) return null;
    return await match.json();
  } catch (_err) {
    return null;
  }
}

async function writeToCache(cacheKey, payload, ttlSec, ctx) {
  if (typeof caches === "undefined" || !caches.default) return;
  const resp = new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=" + ttlSec
    }
  });
  const putPromise = caches.default.put(buildCacheRequest(cacheKey), resp).catch(() => {});
  if (ctx && typeof ctx.waitUntil === "function") {
    ctx.waitUntil(putPromise);
  } else {
    await putPromise;
  }
}

async function callGeminiJson(apiKey, promptText, maxOutputTokens, timeoutMs) {
  for (const cleanModel of CANDIDATE_MODELS) {
    const url = "https://generativelanguage.googleapis.com/v1beta/models/" + cleanModel + ":generateContent?key=" + encodeURIComponent(apiKey);
    const generationConfig = {
      responseMimeType: "application/json",
      temperature: 0.1,
      maxOutputTokens
    };
    if (cleanModel.includes("2.5") && cleanModel.includes("flash")) {
      generationConfig.thinkingConfig = { thinkingBudget: 0 };
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: promptText }] }],
          generationConfig
        })
      });
      if (!resp.ok) {
        if (resp.status === 401 || resp.status === 403) {
          return { error: "upstream_auth", status: resp.status };
        }
        continue;
      }
      const json = await resp.json();
      const rawText = json && json.candidates && json.candidates[0] &&
        json.candidates[0].content && json.candidates[0].content.parts &&
        json.candidates[0].content.parts[0] && json.candidates[0].content.parts[0].text;
      if (!rawText) continue;
      const cleaned = String(rawText).replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
      const parsed = JSON.parse(cleaned);
      return { parsed, model: cleanModel };
    } catch (_err) {
      // Try next candidate model
    } finally {
      clearTimeout(timer);
    }
  }
  return { error: "upstream_failed", status: 502 };
}

async function handleClassify(request, env, ctx, corsHeaders) {
  let body;
  try {
    body = await request.json();
  } catch (_err) {
    return jsonResponse({ error: "invalid_json" }, 400, corsHeaders);
  }

  const artist = normalizeTrackPart(body && body.artist, 140);
  const title = normalizeTrackPart(body && body.title, 180);
  const album = normalizeTrackPart(body && body.album, 160);
  const year = normalizeTrackPart(body && body.year, 16);

  if (!artist && !title) {
    return jsonResponse({ error: "missing_track" }, 400, corsHeaders);
  }

  const normKey = (artist + "::" + title).toLowerCase();
  const cacheHash = await sha256Hex(normKey);
  const cacheKey = "classify/" + cacheHash;

  const cached = await readFromCache(cacheKey);
  if (cached && typeof cached.isRap === "boolean") {
    return jsonResponse(
      Object.assign({}, cached, { cached: true }),
      200,
      Object.assign({}, corsHeaders, { "X-Cache": "HIT" })
    );
  }

  if (!env || !env.GEMINI_API_KEY) {
    return jsonResponse({ error: "not_configured" }, 503, corsHeaders);
  }

  const limit = checkRateLimit(request, env);
  if (!limit.allowed) {
    return jsonResponse(
      { error: "rate_limited" },
      429,
      Object.assign({}, corsHeaders, { "Retry-After": String(limit.retryAfterSec) })
    );
  }

  const prompt = [
    "Classify this music track.",
    "Artist: " + (artist || "Unknown"),
    "Title: " + (title || "Unknown"),
    album ? "Album: " + album : "",
    year ? "Year: " + year : "",
    'Reply JSON only: {"isRap": true|false, "isChanson": true|false, "genre": "short genre"}.',
    "isRap=true for rap, hip-hop, trap, drill, boom bap, French rap, cloud rap, grime.",
    "isChanson=true for French chanson, variete francaise, or lyric-focused French songs."
  ].filter(Boolean).join("\n");

  const ai = await callGeminiJson(env.GEMINI_API_KEY, prompt, 64, 9000);
  if (ai.error || !ai.parsed || typeof ai.parsed !== "object") {
    return jsonResponse({ error: ai.error || "upstream_failed" }, ai.status || 502, corsHeaders);
  }

  const payload = {
    isRap: Boolean(ai.parsed.isRap),
    isChanson: Boolean(ai.parsed.isChanson),
    genre: String(ai.parsed.genre || (ai.parsed.isRap ? "Rap/Hip-Hop" : "Non-rap")).slice(0, 40),
    model: ai.model
  };

  await writeToCache(cacheKey, payload, CLASSIFY_CACHE_TTL_SEC, ctx);

  return jsonResponse(
    Object.assign({}, payload, { cached: false }),
    200,
    Object.assign({}, corsHeaders, { "X-Cache": "MISS" })
  );
}

async function handleTranslate(request, env, ctx, corsHeaders) {
  let body;
  try {
    body = await request.json();
  } catch (_err) {
    return jsonResponse({ error: "invalid_json" }, 400, corsHeaders);
  }

  const targetLang = body && body.targetLang === "en" ? "en" : (body && body.targetLang === "fr" ? "fr" : "");
  const rawLines = body && Array.isArray(body.lines) ? body.lines : null;
  if (!targetLang || !rawLines || rawLines.length === 0 || rawLines.length > MAX_TRANSLATE_LINES) {
    return jsonResponse({ error: "invalid_payload" }, 400, corsHeaders);
  }

  let totalChars = 0;
  const lines = [];
  for (let i = 0; i < rawLines.length; i++) {
    const line = String(rawLines[i] === null || rawLines[i] === undefined ? "" : rawLines[i]).slice(0, MAX_LINE_LENGTH);
    totalChars += line.length;
    if (totalChars > MAX_TOTAL_CHARS) {
      return jsonResponse({ error: "payload_too_large" }, 400, corsHeaders);
    }
    lines.push(line);
  }

  const cacheHash = await sha256Hex(targetLang + "\n" + JSON.stringify(lines));
  const cacheKey = "translate/" + cacheHash;

  const cached = await readFromCache(cacheKey);
  if (cached && Array.isArray(cached.translations) && cached.translations.length === lines.length) {
    return jsonResponse(
      Object.assign({}, cached, { cached: true }),
      200,
      Object.assign({}, corsHeaders, { "X-Cache": "HIT" })
    );
  }

  if (!env || !env.GEMINI_API_KEY) {
    return jsonResponse({ error: "not_configured" }, 503, corsHeaders);
  }

  const limit = checkRateLimit(request, env);
  if (!limit.allowed) {
    return jsonResponse(
      { error: "rate_limited" },
      429,
      Object.assign({}, corsHeaders, { "Retry-After": String(limit.retryAfterSec) })
    );
  }

  const instruction = targetLang === "en"
    ? "Translate each French song lyric line into natural English."
    : "Translate each song lyric line (from English or any other language) into natural French.";

  const prompt = [
    instruction,
    "Return ONLY a JSON array of strings with EXACTLY " + lines.length + ' items, keeping the same order and leaving empty or symbol-only lines (like "\\u266a") unchanged.',
    "Input JSON array:",
    JSON.stringify(lines)
  ].join("\n");

  const maxTokens = Math.min(4096, Math.max(512, lines.length * 40));
  const ai = await callGeminiJson(env.GEMINI_API_KEY, prompt, maxTokens, 20000);
  if (ai.error || !Array.isArray(ai.parsed) || Math.abs(ai.parsed.length - lines.length) > 2) {
    return jsonResponse({ error: ai.error || "upstream_failed" }, ai.status || 502, corsHeaders);
  }

  const aligned = ai.parsed.slice(0, lines.length).map((s) => String(s === null || s === undefined ? "" : s));
  while (aligned.length < lines.length) {
    aligned.push("");
  }

  const payload = {
    translations: aligned,
    model: ai.model
  };

  await writeToCache(cacheKey, payload, TRANSLATE_CACHE_TTL_SEC, ctx);

  return jsonResponse(
    Object.assign({}, payload, { cached: false }),
    200,
    Object.assign({}, corsHeaders, { "X-Cache": "MISS" })
  );
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const allowedOrigins = parseAllowedOrigins(env);
    const requestOrigin = request.headers.get("Origin") || "";
    const corsHeaders = getCorsHeaders(requestOrigin, allowedOrigins);

    if (request.method === "OPTIONS") {
      if (!isOriginAllowed(requestOrigin, allowedOrigins)) {
        return new Response(null, { status: 403, headers: { "Vary": "Origin" } });
      }
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method === "GET" && url.pathname === "/api/health") {
      return jsonResponse(
        { ok: true, configured: Boolean(env && env.GEMINI_API_KEY) },
        200,
        corsHeaders
      );
    }

    if (request.method === "POST" && (url.pathname === "/api/classify" || url.pathname === "/api/translate")) {
      if (!isOriginAllowed(requestOrigin, allowedOrigins)) {
        return jsonResponse({ error: "origin_forbidden" }, 403, corsHeaders);
      }
      if (url.pathname === "/api/classify") {
        return handleClassify(request, env, ctx, corsHeaders);
      }
      return handleTranslate(request, env, ctx, corsHeaders);
    }

    return jsonResponse({ error: "not_found" }, 404, corsHeaders);
  }
};
