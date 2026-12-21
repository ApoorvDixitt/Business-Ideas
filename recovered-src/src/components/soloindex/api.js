// Solo Index API (the Outskill CMS backend, /api/soloindex). The pass and a device id travel as headers.
const isLocal = typeof window !== "undefined" && ["localhost", "127.0.0.1"].includes(window.location.hostname);
const CMS = (import.meta.env.VITE_CMS_API_URL || "https://payloadcms.stayingahead.ai").replace(/\/+$/, "");

export const API = import.meta.env.VITE_SOLO_API_URL || (isLocal ? "http://localhost:3001/api/soloindex" : `${CMS}/api/soloindex`);

const stored = {
  get(key) {
    try {
      return localStorage.getItem(key) || "";
    } catch {
      return "";
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* storage blocked: the pass lasts until the page closes */
    }
  },
};

/** Remember the workshop pass on this device. */
export const savePass = (pass) => stored.set("solo.pass", String(pass || ""));

function deviceId() {
  let id = stored.get("solo.device");
  if (!/^[0-9a-f-]{36}$/.test(id)) {
    id = crypto.randomUUID();
    stored.set("solo.device", id);
  }
  return id;
}

/** fetch for "/api/..." paths: goes to the CMS and carries the pass and device id as headers. */
export function soloFetch(path, options = {}) {
  const headers = new Headers(options.headers || {});
  const pass = stored.get("solo.pass");
  if (pass) headers.set("X-Solo-Pass", pass);
  headers.set("X-Solo-Device", deviceId());
  return fetch(API + String(path).replace(/^\/api/, ""), { ...options, headers });
}

/** soloFetch with a 15 second limit; resolves { ok, status, data } and never throws on bad JSON. */
export async function fetchJSON(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await soloFetch(url, { cache: "no-store", ...options, signal: controller.signal });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  } finally {
    clearTimeout(timer);
  }
}
