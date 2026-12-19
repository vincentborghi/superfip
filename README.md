# SuperFIP

Standalone web application for listening to all **12 FIP radio stations** (HLS Hi-Fi 192 kbps AAC with automatic Icecast AAC/MP3 fallback), with:

- Low-bandwidth **Hover Peek** (cover, title, artist) on other stations
- **Synced lyrics** (Pop-out + Pin Copy windows) with `EN -> FR` / `FR -> EN` translation
- **Anti-Rap First Aid** automatic genre check and station switch
- **GUI Style Synth** (themes, custom colors, favorites, mixer faders, FX)
- **Local Music Library** (rating, tags, search, JSON/CSV import & export)

The static site in `docs/` runs 100% client-side on GitHub Pages (`https://vincentborghi.github.io/superfip/`).
The optional Cloudflare Worker in `worker/` proxies Gemini requests so your `GEMINI_API_KEY` is never exposed to browsers or GitHub.

## Project Layout

- `docs/` — Static web app published on GitHub Pages (`index.html`, `lyrics.html`, `app.js`, `app.css`, `theme-engine.js`, `lyrics.js`, `web-compat.js`, `config.js`, `icons/`, `vendor/`)
- `worker/` — Cloudflare Worker AI proxy (`src/index.js`, `wrangler.toml`, `package.json`)

## 1. Publish on GitHub Pages

1. Create a **public** GitHub repository named `superfip` under `vincentborghi`.
2. Push this local repository:
   ```bash
   git remote add origin https://github.com/vincentborghi/superfip.git
   git push -u origin main
   ```
3. In GitHub: **Settings -> Pages -> Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **`main`** / folder: **`/docs`**
   - Save. Your site will be live at `https://vincentborghi.github.io/superfip/`.

## 2. Deploy the Cloudflare Worker AI Proxy (Free, No Card Required)

Without the Worker, radio streaming, Hover Peek, synced lyrics, GUI Style Synth, and Library already work for everyone — and any visitor can optionally enter their own Gemini API key in **Settings**.

To enable **Anti-Rap First Aid** and **lyrics translation** for all visitors without exposing your key:

1. Create a free account at https://dash.cloudflare.com/sign-up (Workers Free allows 100,000 requests/day).
2. From the `worker/` folder:
   ```bash
   cd worker
   npm install
   npx wrangler login
   npx wrangler secret put GEMINI_API_KEY
   npx wrangler deploy
   ```
3. Copy the deployed URL (e.g. `https://superfip-ai-proxy.<your-subdomain>.workers.dev`) into `docs/config.js`:
   ```js
   window.SUPERFIP_CONFIG = {
     aiProxyUrl: "https://superfip-ai-proxy.<your-subdomain>.workers.dev"
   };
   ```
4. Commit and push to `main`. GitHub Pages updates automatically.

## Security Notes

- **Never commit** your `GEMINI_API_KEY` anywhere in Git.
- The Worker locks prompts server-side, validates `Origin` against `ALLOWED_ORIGINS`, enforces payload size caps, rate-limits per IP, and shares cached Gemini results across all listeners (`classify` for 7 days, `translate` for 30 days).
- You can verify the Worker status at `<worker-url>/api/health`.

## Local Preview

```bash
cd docs
python -m http.server 8000
```
Open `http://localhost:8000` in your browser.
