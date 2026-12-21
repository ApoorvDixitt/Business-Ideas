/**
 * Utility functions for sticky components
 * Shared functions for scroll detection, CTA handling, and popup management
 */

import { trackCTAClick } from "./analytics";
import { getISTTime } from "./time";
import { appendUTMToExternalLink } from "../context/UTM";

/**
 * Hook-like function to handle scroll detection for sticky visibility
 * Returns cleanup function for useEffect
 * @param {Object} config - Configuration object
 * @param {number} config.scrollThreshold - Scroll threshold for showing sticky (default: 300)
 * @param {Function} setShowSticky - State setter function
 * @returns {Function} Cleanup function
 */
export const setupStickyVisibility = (config, setShowSticky) => {
  const scrollThreshold = config.scrollThreshold || 300;
  const sentinel =
    document.getElementById("sticky-sentinel") ||
    document.querySelector('[data-sticky-trigger="first-section-end"]');

  const section =
    document.querySelector('[data-sticky-trigger="first-section"]') ||
    document.getElementById("first-section") ||
    document.getElementById("hero-section") ||
    document.querySelector(".hero-section");

  // 1) Preferred: sentinel at the END of section -> show when sentinel ENTERS viewport
  if (sentinel && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      ([entry]) => {
        setShowSticky(entry.isIntersecting);
      },
      { root: null, threshold: 0, rootMargin: "0px 0px -100% 0px" },
    );
    io.observe(sentinel);
    return () => io.disconnect();
  }

  // 2) Fallback: observe the section itself -> show when section is NO LONGER intersecting
  if (section && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      ([entry]) => {
        setShowSticky(!entry.isIntersecting);
      },
      { root: null, threshold: 0 },
    );
    io.observe(section);
    return () => io.disconnect();
  }

  // 3) Last resort: simple scroll position threshold
  const onScroll = () => setShowSticky(window.scrollY > scrollThreshold);
  onScroll(); // initialize
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
};

/**
 * Handle CTA click based on type
 * @param {Object} config - Configuration object
 * @param {string} config.type - Type of CTA: "scroll-to-pricing" | "popup" | "external-link"
 * @param {string} config.analyticsEvent - Analytics event name
 * @param {string} pathname - Current route pathname
 * @param {Object} handlers - Handler functions
 * @param {Function} handlers.onPopupOpen - Function to open popup
 * @param {Function} handlers.onExternalLink - Function to handle external link
 */
export const handleCTAClick = (
  config,
  pathname,
  currency,
  handlers = {}
) => {
  const { onPopupOpen, onExternalLink, onLearningPopupOpen } = handlers;

  trackCTAClick(null, config.analyticsEvent || "cta_click", {
    page: pathname,
    timestamp: getISTTime(),
  });

  if (config.type === "learning-popup") {
    if (onLearningPopupOpen) {
      onLearningPopupOpen();
    }
  } else if (config.type === "scroll-to-pricing") {
    const pricingSection = document.getElementById("pricing-section");
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth" });
    }
  } else if (config.type === "popup") {
    if (onPopupOpen) {
      onPopupOpen();
    }
  } else if (config.type === "external-link") {
    if (onExternalLink) {
      const link = config.links?.[currency] || config.links?.INR;
      if (link) {
        onExternalLink(link);
      }
    } else {
      // Fallback: handle external link directly
      const link = config.links?.[currency] || config.links?.INR;
      if (link) {
        const linkWithUTM = appendUTMToExternalLink(link);
        setTimeout(() => {
          window.location.href = linkWithUTM;
        }, 200);
      }
    }
  }
};

/**
 * Format CTA text with price if needed
 * @param {string} ctaText - CTA text template
 * @param {string} price - Price to insert
 * @returns {string} Formatted CTA text
 */
export const formatCTAText = (ctaText, price) => {
  if (ctaText?.includes("{price}") && price) {
    return ctaText.replace("{price}", price);
  }
  return ctaText || "";
};

/**
 * Format time for countdown display
 * @param {number} n - Number to format
 * @returns {string} Formatted time string
 */
export const formatTime = (n) => String(n).padStart(2, "0");
