import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../../../hooks/useReducedMotion";
import { appendUTMToExternalLink } from "../../../../context/UTM";
import { trackCTAClick } from "../../../../utils/analytics";
import "./GlowButton.css";

const APP_ORIGIN = "https://applications.outskill.com";

const FIRST_DELAY_MS = 1500;
const FIRST_HOLD_MS = 700;

/**
 * Program-page CTA lit from below. Quiet: light and colour change only, no movement.
 * variant="primary" — lime fill; variant="secondary" — white light on glass.
 * Primary surges once ~1.5s after 60% in view; reduced motion skips it.
 */
export function GlowButton({ variant, href, children, id, className = "", onClick, glowLime = false, ...rest }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [first, setFirst] = useState(false);

  const isAppLink = typeof href === "string" && href.startsWith(APP_ORIGIN);
  const resolvedHref = isAppLink ? appendUTMToExternalLink(href) : href;

  function handleClick(e) {
    if (isAppLink) trackCTAClick(e, e.currentTarget?.innerText?.trim().toLowerCase().replace(/\s+/g, "_") || "cta");
    onClick?.(e);
  }

  useEffect(() => {
    const el = ref.current;
    if (variant !== "primary" || reduced || !el) return;
    let t1 = 0;
    let t2 = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        t1 = setTimeout(() => {
          setFirst(true);
          t2 = setTimeout(() => setFirst(false), FIRST_HOLD_MS);
        }, FIRST_DELAY_MS);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [variant, reduced]);

  return (
    <a
      ref={ref}
      id={id}
      href={resolvedHref}
      onClick={handleClick}
      className={`glow ${variant}${glowLime ? " lime-glow" : ""}${first ? " first" : ""} ${className}`}
      {...rest}
    >
      <span className="liquid" aria-hidden="true">
        <i className="pool" />
        <i className="lobe a" />
        <i className="lobe b" />
        <i className="core" />
      </span>
      <span className="sheen" aria-hidden="true" />
      <span className="rim" aria-hidden="true" />
      <span className="edge" aria-hidden="true" />
      <span className="lbl">{children}</span>
    </a>
  );
}
