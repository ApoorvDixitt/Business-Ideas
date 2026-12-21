import { appendUTMToExternalLink } from "../../../context/UTM";
import { trackCTAClick } from "../../../utils/analytics";

const APP_ORIGIN = "https://applications.outskill.com";

function isAppLink(href) {
  return typeof href === "string" && href.startsWith(APP_ORIGIN);
}

/**
 * Drop-in replacement for <a> on CTA buttons.
 * For applications.outskill.com links: appends UTM params and fires trackCTAClick.
 * For other hrefs (mailto:, internal): passes through unchanged.
 */
export function CtaLink({ href, onClick, children, ctaType, ...rest }) {
  const resolvedHref = isAppLink(href) ? appendUTMToExternalLink(href) : href;

  function handleClick(e) {
    if (isAppLink(href)) {
      const label = ctaType ?? (e.currentTarget?.innerText?.trim().toLowerCase().replace(/\s+/g, "_") || "cta");
      trackCTAClick(e, label);
    }
    onClick?.(e);
  }

  return (
    <a href={resolvedHref} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
