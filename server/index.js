// Zero-dependency server: static client bundle + local Solo Index API.
// The bundle talks to http://localhost:3001/api/soloindex when served from localhost.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(here, "..", "public");
const PORT = Number(process.env.PORT || 3001);
const readJSON = (f) => JSON.parse(fs.readFileSync(path.join(here, "data", f), "utf8"));
const catalog = readJSON("catalog.json");
const ideas = readJSON("ideas.json");

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".avif": "image/avif", ".gif": "image/gif", ".ico": "image/x-icon", ".mp4": "video/mp4",
  ".webm": "video/webm", ".woff": "font/woff", ".woff2": "font/woff2", ".ttf": "font/ttf", ".mp3": "audio/mpeg", ".txt": "text/plain",
};

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "Content-Type, Authorization, X-Solo-Pass, X-Solo-Device",
  "access-control-allow-methods": "GET, POST, OPTIONS",
};

// Content-Security-Policy: the browser enforces this, so the byte-identical bundle can stay
// untouched while nothing is sent to Outskill's analytics or any other tracker.
// connect-src 'self' blocks PostHog, Google Analytics, DoubleClick, Taboola and every other
// beacon. script-src 'self' blocks third-party scripts (GTM, Clarity, LinkedIn). The CDN
// allowlists only cover content the pages display: fonts, CloudFront images, Gumlet videos.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://use.typekit.net",
  "font-src 'self' https://fonts.gstatic.com https://use.typekit.net",
  "img-src 'self' data: https://d31bwppm8yl9g2.cloudfront.net https://lh3.googleusercontent.com",
  "media-src 'self' https://video.gumlet.io https://play.gumlet.io",
  "connect-src 'self'",
  "frame-src https://player.vimeo.com https://play.gumlet.io https://calendly.com https://embeds.beehiiv.com",
  "worker-src 'self' blob:",
  "form-action 'self'",
  "base-uri 'self'",
].join("; ");
const send = (res, status, body, headers = {}) => {
  const data = typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body);
  res.writeHead(status, { "content-type": "application/json", ...CORS, "content-security-policy": CSP, ...headers });
  res.end(data);
};

function api(req, res, pathname) {
  if (req.method === "OPTIONS") return send(res, 204, "");
  const route = pathname.replace(/^\/api\/soloindex/, "");
  if (route === "/catalog" && req.method === "GET") return send(res, 200, catalog);
  const idea = route.match(/^\/idea\/(\d+)$/);
  if (idea && req.method === "GET") {
    const found = ideas[idea[1]];
    return found ? send(res, 200, found) : send(res, 404, { error: "Playbook not found" });
  }
  // The full index is already unlocked in this clone, so any pass is accepted.
  if (route === "/redeem" && req.method === "POST") return send(res, 200, { ok: true, pass: "local-clone" });
  // Profile import needs the original backend (third-party scraping); the UI falls back to paste mode.
  if (route === "/profile-import" && req.method === "POST") return send(res, 200, { ok: false, reason: "unavailable" });
  return send(res, 404, { error: "Not found" });
}

function serveFile(res, file) {
  const type = TYPES[path.extname(file).toLowerCase()] || "application/octet-stream";
  const cache = file.includes(`${path.sep}assets${path.sep}`) ? "public, max-age=31536000, immutable" : "no-cache";
  res.writeHead(200, { "content-type": type, "cache-control": cache, "content-security-policy": CSP });
  fs.createReadStream(file).pipe(res);
}

http
  .createServer((req, res) => {
    const { pathname } = new URL(req.url, "http://localhost");
    if (pathname.startsWith("/api/soloindex")) return api(req, res, pathname);
    let decoded;
    try {
      decoded = decodeURIComponent(pathname);
    } catch {
      return send(res, 400, "Bad request", { "content-type": "text/plain" });
    }
    const file = path.normalize(path.join(PUBLIC, decoded));
    if (file.startsWith(PUBLIC + path.sep) && fs.existsSync(file) && fs.statSync(file).isFile()) return serveFile(res, file);
    // SPA fallback (client-side routes such as /soloindex)
    serveFile(res, path.join(PUBLIC, "index.html"));
  })
  .listen(PORT, () => console.log(`Outskill Solo Index clone: http://localhost:${PORT}/soloindex#/index`));
