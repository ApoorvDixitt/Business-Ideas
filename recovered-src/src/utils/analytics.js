import { getVariant, siteVersionForPath } from "./variant";
import { getPostHog } from "./posthogClient";

const STAGING_HOSTS = ["staging.outskill.com", "outskill-website.vercel.app"];
const isStaging = typeof window !== "undefined" && STAGING_HOSTS.includes(window.location.hostname);

// Lazy-load analytics libraries to reduce initial bundle size
// let mixpanelPromise = null; // Commented out - Mixpanel not being used
let analyticsInitialized = false;

// Lazy load PostHog (shared, initialised instance)
const loadPostHog = () => getPostHog();

// Lazy load Mixpanel - COMMENTED OUT (not being used)
// const loadMixpanel = async () => {
//   if (!mixpanelPromise) {
//     mixpanelPromise = import("mixpanel-browser").then((module) => module.default);
//   }
//   return mixpanelPromise;
// };

export const initAnalytics = async () => {
  if (isStaging) return;
  if (analyticsInitialized) return;
  if (typeof window === "undefined") return;

  // Mixpanel commented out - not being used
  // No analytics initialization needed since Mixpanel is disabled
  // PostHog is loaded separately via script tag or lazy-loaded when needed
  
  analyticsInitialized = true;
};

// Commented out - pageview tracking now handled per-page for homepage and /cricket route
// export const trackPageView = () => {
//   if (typeof window === "undefined") return;

//   // ensure initialized before capturing
//   initAnalytics();

//   const pagePath = window.location.pathname;
//   const pageName = pagePath.split("/").pop() || "homepage";

//   const urlParams = new URLSearchParams(window.location.search);
//   const utmSource = urlParams.get("utm_source") || "organic";
//   const utmMedium = urlParams.get("utm_medium") || "website";

//   try {
//     posthog.capture("Page Viewed", {
//       page_name: pageName,
//       page_url: window.location.href,
//       utm_source: utmSource,
//       utm_medium: utmMedium,
//     });
//   } catch {
//     // no-op: avoid console noise in production
//   }
// };

/**
 * Track a PostHog pageview for the current route (old and new site).
 * Sends straight away through the shared PostHog instance. Runs on staging too, so the
 * experiment can be tested there; filter staging hosts out in PostHog's test account filters.
 */
// Track if PostHog pageview has been sent for current pathname to prevent duplicate requests
let lastTrackedPathname = null;

export const trackPostHogPageView = async () => {
  if (typeof window === "undefined") return;

  const currentPathname = window.location.pathname;

  // Prevent duplicate pageview tracking for the same pathname
  // But allow tracking when pathname changes (route navigation)
  if (lastTrackedPathname === currentPathname) return;
  lastTrackedPathname = currentPathname;

  try {
    const posthog = await getPostHog();
    if (!posthog) return;

    const pagePath = currentPathname;
    const pageName = pagePath === "/" ? "homepage" : pagePath.split("/").pop() || "unknown";
    const urlParams = new URLSearchParams(window.location.search);

    posthog.capture("$pageview", {
      page_name: pageName,
      page_url: window.location.href,
      page_path: pagePath,
      utm_source: urlParams.get("utm_source") || "organic",
      utm_medium: urlParams.get("utm_medium") || "website",
      site_version: siteVersionForPath(pagePath),
      site_variant: getVariant(),
    });
  } catch {
    // no-op: avoid console noise in production
  }
};

/**
 * Track CTA button clicks
 * @param {Event} event - The click event
 * @param {string} ctaType - Type of CTA (e.g., 'apply_now', 'buy_now', 'download_brochure')
 * @param {object} additionalProps - Any additional properties to track
 */
export const trackCTAClick = async (event, ctaType, additionalProps = {}) => {
  if (isStaging) return;
  if (typeof window === "undefined") return;

  await initAnalytics();

  const ctaText = event?.currentTarget?.innerText?.trim() || "";

  try {
    // Prefer window.posthog (script tag) for faster access
    const ph = window.posthog || await loadPostHog();
    if (ph && typeof ph.capture === "function") {
      ph.capture("Website CTA Clicked", {
        cta_text: ctaText,
        cta_type: ctaType,
        page_url: window.location.href,
        page_path: window.location.pathname,
        ...additionalProps,
      });
    }
  } catch {
    // no-op
  }
};

/**
 * Track generic events
 * @param {string} eventName - Name of the event
 * @param {object} properties - Event properties
 */
export const trackEvent = async (eventName, properties = {}) => {
  if (isStaging) return;
  if (typeof window === "undefined") return;

  await initAnalytics();

  try {
    const ph = window.posthog || await loadPostHog();
    if (ph && typeof ph.capture === "function") {
      ph.capture(eventName, {
        page_url: window.location.href,
        page_path: window.location.pathname,
        ...properties,
      });
    }
  } catch {
    // no-op
  }
};

/**
 * Track form submissions
 * @param {string} formType - Type of form (e.g., 'fellowship_lead', 'contact_form')
 * @param {object} formData - Form data to track
 */
export const trackFormSubmission = async (formType, formData = {}) => {
  if (isStaging) return;
  if (typeof window === "undefined") return;

  await initAnalytics();

  try {
    const ph = window.posthog || await loadPostHog();
    if (ph && typeof ph.capture === "function") {
      ph.capture(`${formType}_submission`, {
        ...formData,
        page_url: window.location.href,
        page_path: window.location.pathname,
      });
    }
  } catch {
    // no-op
  }
};

export default {
  initAnalytics,
  // trackPageView,
  trackCTAClick,
  trackEvent,
  trackFormSubmission,
};
