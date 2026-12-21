// One PostHog instance for the whole app, started on demand and shared by the experiment
// and the pageviews. It is loaded lazily so it never blocks the first render.
const POSTHOG_KEY = import.meta.env.VITE_POSTHOG_KEY;
const POSTHOG_HOST = import.meta.env.VITE_POSTHOG_HOST || "https://us.i.posthog.com";

let instancePromise = null;

// Resolves to the PostHog instance, or null when it is not configured or fails to load.
export const getPostHog = () => {
  if (typeof window === "undefined" || !POSTHOG_KEY) return Promise.resolve(null);
  if (!instancePromise) {
    instancePromise = import("posthog-js")
      .then(({ default: posthog }) => {
        posthog.init(POSTHOG_KEY, {
          api_host: POSTHOG_HOST,
          // Pageviews are sent by our own tracker (one per route change, both sites).
          capture_pageview: false,
          // Autocapture and session replay stay with the existing GTM-loaded PostHog.
          autocapture: false,
          disable_session_recording: true,
          persistence: "localStorage+cookie",
        });
        return posthog;
      })
      .catch(() => null);
  }
  return instancePromise;
};
