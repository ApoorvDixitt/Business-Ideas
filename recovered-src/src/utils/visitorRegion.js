/**
 * Where the visitor is, from their IP address: "in" (India) or "out" (anywhere else).
 * The form backend works the country out from the IP (GET /forms/form returns countryCode), so we ask it
 * once per session, with the same form and program as the homepage lead form (program 1426, form 16721).
 * If the answer is slow or fails, the visitor is treated as in India (the normal hero).
 */
const API = String(import.meta.env.VITE_FORM_API_URL || "").replace(/\/+$/, "");
const PROGRAM_ID = 1426;
const FORM_ID = 16721;
const KEY = "outskill.region";
const TIMEOUT_MS = 1500;
// For testing only: ?country=US (or IN) forces a region on localhost and staging.
const QA_HOSTS = ["localhost", "127.0.0.1", "staging.outskill.com", "outskill-website.vercel.app"];

const toRegion = (countryCode) => (String(countryCode || "").toUpperCase() === "IN" ? "in" : "out");

const forced = () => {
  try {
    if (!QA_HOSTS.includes(window.location.hostname)) return null;
    const c = new URLSearchParams(window.location.search).get("country");
    return c ? toRegion(c) : null;
  } catch {
    return null;
  }
};

const stored = () => {
  try {
    const v = sessionStorage.getItem(KEY);
    return v === "in" || v === "out" ? v : null;
  } catch {
    return null;
  }
};

let region = forced() || stored();
let pending = null;

/** The region if it is already known (this session, or forced for testing), otherwise null. */
export const getRegion = () => region;

/** Resolves to "in" or "out". Never rejects. */
export function resolveRegion() {
  if (region) return Promise.resolve(region);
  if (!API) return Promise.resolve("in");
  if (!pending) {
    pending = (async () => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
      try {
        const res = await fetch(`${API}/forms/form?programId=${PROGRAM_ID}&form_id=${FORM_ID}`, { signal: controller.signal });
        if (!res.ok) throw new Error(`status ${res.status}`);
        const data = await res.json();
        region = toRegion(data && data.countryCode);
        try {
          sessionStorage.setItem(KEY, region);
        } catch {
          /* storage blocked: asked again next visit */
        }
      } catch {
        region = "in"; // slow or failed: the normal hero (not stored, so the next visit asks again)
      } finally {
        clearTimeout(timer);
      }
      return region;
    })();
  }
  return pending;
}
