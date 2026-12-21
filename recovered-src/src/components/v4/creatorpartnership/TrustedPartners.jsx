import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useIsMobile } from "../../../hooks/useIsMobile";

const IMG = "/images/v4/creator-partnership";

const LOGOS = [
  { name: "Google",      file: `${IMG}/01-google.png`,     w: 85  },
  { name: "Fireflies",   file: `${IMG}/02-fireflies.png`,  w: 106 },
  { name: "Bolt",        file: `${IMG}/03-bolt.png`,       w: 75  },
  { name: "Numerous.ai", file: `${IMG}/04-numerous.webp`,   w: 109 },
  { name: "Writesonic",  file: `${IMG}/05-writesonic.png`, w: 98  },
  { name: "HeyGen",      file: `${IMG}/06-heygen.png`,     w: 61  },
  { name: "Humanic",     file: `${IMG}/07-humanic.png`,    w: 130 },
  { name: "Supergrow",   file: `${IMG}/08-supergrow.png`,  w: 102 },
  { name: "Emergent",    file: `${IMG}/09-emergent.png`,   w: 110 },
];

const EASE = "cubic-bezier(.2,.7,.2,1)";
const SHINE_EASE = "cubic-bezier(.4,0,.2,1)";

export function TrustedPartners() {
  const sectionRef = useRef(null);
  const [triggered, setTriggered] = useState(false);
  const isMobile = useIsMobile();
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduced) { setTriggered(true); return; }
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTriggered(true);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#000",
        padding: isMobile ? "56px 24px" : "80px 153px",
        fontFamily: "'Fira Sans', sans-serif",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: isMobile ? 32 : 48 }}>
        <h2 style={{ font: `500 ${isMobile ? "20px" : "24px"}/130% 'Fira Sans'`, color: "#fff", margin: 0 }}>
          Trusted partners
        </h2>
        <p style={{ font: `400 ${isMobile ? "14px" : "16px"}/${isMobile ? "145%" : "150%"} 'Fira Sans'`, color: "rgba(255,255,255,.52)", margin: 0 }}>
          Outskill collaborates with the world&apos;s most innovative companies and tools.
        </p>
      </div>

      {/* Desktop logo row */}
      {!isMobile && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {LOGOS.map((logo, i) => (
            <LogoItem key={logo.name} logo={logo} index={i} triggered={triggered} reduced={reduced} isMobile={false} />
          ))}
        </div>
      )}

      {/* Mobile 3-col grid */}
      {isMobile && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "28px 16px", alignItems: "center", justifyItems: "center" }}>
          {LOGOS.map((logo, i) => (
            <LogoItem key={logo.name} logo={logo} index={i} triggered={triggered} reduced={reduced} isMobile={true} />
          ))}
        </div>
      )}
    </section>
  );
}

LogoItem.propTypes = {
  logo: PropTypes.shape({
    name: PropTypes.string.isRequired,
    file: PropTypes.string.isRequired,
    w: PropTypes.number.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  triggered: PropTypes.bool.isRequired,
  reduced: PropTypes.bool.isRequired,
  isMobile: PropTypes.bool.isRequired,
};

function LogoItem({ logo, index, triggered, reduced, isMobile }) {
  const [hovered, setHovered] = useState(false);
  const [shineHidden, setShineHidden] = useState(false);

  const col = index % 3;
  const row = Math.floor(index / 3);
  const delay = reduced ? 0 : isMobile ? row * 380 + col * 140 : index * 95;
  const w = isMobile ? Math.round(logo.w * 0.78) : logo.w;

  useEffect(() => {
    if (!triggered || reduced) return;
    const id = setTimeout(() => setShineHidden(true), delay + 800);
    return () => clearTimeout(id);
  }, [triggered, reduced, delay]);

  const opacity = triggered
    ? (hovered ? 1.0 : 0.72)
    : 0.24;

  return (
    <div
      style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Base logo */}
      <img
        src={logo.file}
        alt={logo.name}
        style={{
          width: w,
          height: "auto",
          maxWidth: "100%",
          opacity,
          transition: triggered
            ? `opacity 700ms ${EASE} ${delay}ms`
            : "opacity 200ms ease",
          display: "block",
        }}
      />

      {/* Shine overlay */}
      {!shineHidden && (
        <img
          src={logo.file}
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: w,
            height: "auto",
            maxWidth: "100%",
            opacity: triggered ? 0 : 0,
            WebkitMaskImage: "linear-gradient(100deg, transparent 35%, #000 50%, transparent 65%)",
            maskImage: "linear-gradient(100deg, transparent 35%, #000 50%, transparent 65%)",
            WebkitMaskSize: "300% 100%",
            maskSize: "300% 100%",
            WebkitMaskPosition: triggered ? "0% 0%" : "100% 0%",
            maskPosition: triggered ? "0% 0%" : "100% 0%",
            transition: triggered
              ? `mask-position 700ms ${SHINE_EASE} ${delay}ms, -webkit-mask-position 700ms ${SHINE_EASE} ${delay}ms`
              : "none",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
}
