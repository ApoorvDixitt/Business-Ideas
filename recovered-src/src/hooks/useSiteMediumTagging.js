import { useEffect } from "react";
import { tagSiteMedium } from "../utils/variant";

/**
 * Safety net for plain <a> links that don't go through the UTM helpers (for example the
 * payment buttons): right before the link is followed, a shared form/payment link gets the
 * old/new utm_medium tag.
 */
export const useSiteMediumTagging = () => {
  useEffect(() => {
    const tagLink = (e) => {
      const anchor = e.target?.closest?.("a[href]");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("https://")) return;
      const tagged = tagSiteMedium(href);
      if (tagged !== href) anchor.setAttribute("href", tagged);
    };
    document.addEventListener("click", tagLink, true);
    document.addEventListener("auxclick", tagLink, true);
    return () => {
      document.removeEventListener("click", tagLink, true);
      document.removeEventListener("auxclick", tagLink, true);
    };
  }, []);
};
