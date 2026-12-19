// Runtime configuration for standalone SuperFIP web app.
// Paste your deployed Cloudflare Worker URL below to enable shared AI features
// (Anti-Rap First Aid and EN<->FR lyrics translation) without exposing any API key.
// Example: aiProxyUrl: "https://superfip-ai-proxy.your-subdomain.workers.dev"
window.SUPERFIP_CONFIG = {
  aiProxyUrl: "https://superfip-ai-proxy.vincentborghi.workers.dev"
};
