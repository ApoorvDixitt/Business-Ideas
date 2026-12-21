import { getPostHog } from "./posthogClient";

// Which site the visitor is on: "A" = old site, "B" = new site.
// PostHog's experiment decides on the first visit; the cookie then remembers it.
export const VARIANT_COOKIE = "site_variant";
// PostHog experiment flag: variant "test" = new site (B), anything else = old site (A).
export const EXPERIMENT_FLAG = import.meta.env.VITE_EXPERIMENT_FLAG;
const FLAG_TIMEOUT_MS = 3000;

export const getVariant = () => {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${VARIANT_COOKIE}=([^;]*)`));
  const value = match ? decodeURIComponent(match[1]) : null;
  return value === "A" || value === "B" ? value : null;
};

// Every PostHog event from this browser carries site_variant (A = old site, B = new site),
// so clicks and form events can be split by site, not only pageviews.
let registeredVariant = null;
const registerVariant = (variant) => {
  if (registeredVariant === variant) return;
  registeredVariant = variant;
  getPostHog().then((posthog) => posthog?.register({ site_variant: variant }));
};

// Remember which site the visitor is on (1 year, whole site).
export const setVariant = (variant) => {
  if (typeof document === "undefined") return;
  document.cookie = `${VARIANT_COOKIE}=${variant}; path=/; max-age=31536000; SameSite=Lax`;
  registerVariant(variant);
};

// Which site a URL belongs to, for analytics ("old" | "new" | "shared").
const NEW_SITE_EXACT = new Set(["/for-business", "/about", "/careers"]);
const NEW_SITE_PREFIXES = ["/courses/", "/workshops/"];
const OLD_SITE_EXACT = new Set([
  "/ai-accelerator",
  "/engineering-accelerator",
  "/6-month-ai-generalist-fellowship",
  "/6-month-ai-engineering",
  "/6-month-ai-engineering-fellowship",
  "/ai-generalist-bootcamp",
  "/ai-tools-deepdive",
  "/3-day-generative-ai-bootcamp",
  "/b2b",
]);

// Shared addresses that show a different page per site (the homepage and the creator page).
// A visitor must be assigned a site before these can render.
export const VARIANT_DEPENDENT_PATHS = new Set(["/", "/creator-partnerships"]);

export const siteVersionForPath = (pathname) => {
  if (NEW_SITE_EXACT.has(pathname) || NEW_SITE_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return "new";
  if (OLD_SITE_EXACT.has(pathname)) return "old";
  return "shared";
};

// Form and payment links that are used by BOTH sites. Only these get the old/new tag.
const SHARED_LINKS = new Set([
  "https://applications.outskill.com/1426/16721",
  "https://applications.outskill.com/1426/16820",
  "https://applications.outskill.com/2021/16754",
  "https://applications.outskill.com/2021/16755",
  "https://payments.outskill.com/pay/00c0b432-e1a2-4e92-87dc-328923f776f1/USD",
  "https://payments.outskill.com/pay/2983dc16-0b9d-49b6-a7dd-8aabe2cffc06/USD",
  "https://payments.outskill.com/pay/3af00132-c9b1-4980-9d1b-2f6d55fc2557/USD",
  "https://payments.outskill.com/pay/6a2704b5-1178-412a-bb40-47bbfac71691/INR",
  "https://payments.outskill.com/pay/82e89a22-acdb-4d9d-8f8b-3a210b44d6c5/INR",
  "https://payments.outskill.com/pay/f2423142-4aa4-4c01-9b6b-cefa57d06eee/INR",
]);

// "old" or "new" for the page the visitor is on. Shared pages follow the visitor's cookie
// (B = new); no cookie means old.
const currentSite = () => {
  const site = siteVersionForPath(window.location.pathname);
  if (site === "shared") return getVariant() === "B" ? "new" : "old";
  return site;
};

// utm_medium becomes "old_<original>" / "new_<original>" ("old" / "new" when there was none).
// Any existing old_/new_ prefix is replaced, so tagging twice never doubles it.
export const tagSiteMedium = (url) => {
  if (typeof window === "undefined" || typeof url !== "string") return url;
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return url;
  }
  if (!SHARED_LINKS.has(parsed.origin + parsed.pathname)) return url;
  // The link's own medium wins; otherwise use the one the visitor arrived with.
  const incoming =
    parsed.searchParams.get("utm_medium") ?? new URLSearchParams(window.location.search).get("utm_medium") ?? "";
  const original = incoming.replace(/^(old|new)(_|$)/, "");
  const site = currentSite();
  parsed.searchParams.set("utm_medium", original ? `${site}_${original}` : site);
  return parsed.toString();
};

// Old page <-> new page that cover the same thing. Used to send a first-time visitor
// to the equivalent page of the site PostHog picked for them.
const EQUIVALENT_PAGES = [
  ["/ai-accelerator", "/courses/ai-generalist-accelerator"],
  ["/engineering-accelerator", "/courses/ai-engineering-accelerator"],
  ["/6-month-ai-generalist-fellowship", "/courses/ai-generalist-fellowship"],
  ["/6-month-ai-engineering-fellowship", "/courses/ai-engineering-fellowship"],
  // ["/ai-generalist-bootcamp", "/courses/ai-generalist-bootcamp"],
  ["/ai-tools-deepdive", "/courses/ai-tools-mastery"],
  ["/3-day-generative-ai-bootcamp", "/workshops/generative-ai-bootcamp"],
  ["/b2b", "/for-business"],
];

// Where to send someone who landed on the other site's page: the equivalent page if there
// is one, otherwise their own homepage.
export const equivalentPathFor = (pathname, variant) => {
  const pair = EQUIVALENT_PAGES.find(([oldPath, newPath]) => (variant === "B" ? oldPath : newPath) === pathname);
  if (pair) return variant === "B" ? pair[1] : pair[0];
  return "/";
};

// Crawlers and link previews always get the new site (B) and never take part in the experiment, so a
// search engine stays on the page it asked for instead of being sent to the old site's equivalent.
const isBot = () =>
  typeof navigator !== "undefined" &&
  /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|whatsapp|telegram|lighthouse/i.test(navigator.userAgent || "");

// For testing only: ?site_variant=A or ?site_variant=B forces a site on localhost and staging.
const QA_HOSTS = ["localhost", "127.0.0.1", "staging.outskill.com", "outskill-website.vercel.app"];
export const applyQaOverride = () => {
  if (typeof window === "undefined" || !QA_HOSTS.includes(window.location.hostname)) return;
  const forced = new URLSearchParams(window.location.search).get(VARIANT_COOKIE);
  if (forced === "A" || forced === "B") setVariant(forced);
};

// The visitor's site. A cookie answers at once. Otherwise PostHog decides (3 second limit,
// any failure means the old site) and the answer is saved in the cookie. Crawlers get the new site.
let pendingVariant = null;
export const resolveVariant = () => {
  const saved = getVariant();
  if (saved) {
    registerVariant(saved);
    return Promise.resolve(saved);
  }
  if (!pendingVariant) {
    pendingVariant = (async () => {
      let variant = isBot() ? "B" : "A";
      if (!isBot()) {
        const posthog = await getPostHog();
        if (posthog) {
          variant = await new Promise((resolve) => {
            let settled = false;
            const finish = (value) => {
              if (settled) return;
              settled = true;
              resolve(value);
            };
            // Reading the flag is what records the experiment exposure in PostHog.
            posthog.onFeatureFlags(() => finish(posthog.getFeatureFlag(EXPERIMENT_FLAG) === "test" ? "B" : "A"));
            setTimeout(() => finish("A"), FLAG_TIMEOUT_MS);
          });
        }
      }
      setVariant(variant);
      return variant;
    })();
  }
  return pendingVariant;
};
