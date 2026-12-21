import { useEffect, useRef, useState, useCallback } from "react";
import { installUnlockListeners, playTick } from "../../../lib/v4/sound";

/* ── Icons ── */
const ICONS = {
  "youtube-logo":   "M164.44,121.34l-48-32A8,8,0,0,0,104,96v64a8,8,0,0,0,12.44,6.66l48-32a8,8,0,0,0,0-13.32ZM120,145.05V111l25.58,17ZM234.33,69.52a24,24,0,0,0-14.49-16.4C185.56,39.88,131,40,128,40s-57.56-.12-91.84,13.12a24,24,0,0,0-14.49,16.4C19.08,79.5,16,97.74,16,128s3.08,48.5,5.67,58.48a24,24,0,0,0,14.49,16.41C69,215.56,120.4,216,127.34,216h1.32c6.94,0,58.37-.44,91.18-13.11a24,24,0,0,0,14.49-16.41c2.59-10,5.67-28.22,5.67-58.48S236.92,79.5,234.33,69.52Zm-15.49,113a8,8,0,0,1-4.77,5.49c-31.65,12.22-85.48,12-86,12H128c-.54,0-54.33.2-86-12a8,8,0,0,1-4.77-5.49C34.8,173.39,32,156.57,32,128s2.8-45.39,5.16-54.47A8,8,0,0,1,41.93,68c30.52-11.79,81.66-12,85.85-12h.27c.54,0,54.38-.18,86,12a8,8,0,0,1,4.77,5.49C221.2,82.61,224,99.43,224,128S221.2,173.39,218.84,182.47Z",
  "envelope-simple":"M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z",
  "linkedin-logo":  "M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z",
  "x-logo":         "M214.75,211.71l-62.6-98.38,61.77-67.95a8,8,0,0,0-11.84-10.76L143.24,99.34,102.75,35.71A8,8,0,0,0,96,32H48a8,8,0,0,0-6.75,12.3l62.6,98.37-61.77,68a8,8,0,1,0,11.84,10.76l58.84-64.72,40.49,63.63A8,8,0,0,0,160,224h48a8,8,0,0,0,6.75-12.29ZM164.39,208,62.57,48h29L193.43,208Z",
  "instagram-logo": "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z",
  "briefcase":      "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,72v41.61A184,184,0,0,1,128,136a184.07,184.07,0,0,1-88-22.38V72Zm0,128H40V131.64A200.19,200.19,0,0,0,128,152a200.25,200.25,0,0,0,88-20.37V200ZM104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112Z",
  "trend-up":       "M240,56v64a8,8,0,0,1-16,0V75.31l-82.34,82.35a8,8,0,0,1-11.32,0L96,123.31,29.66,189.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0L136,140.69,212.69,64H168a8,8,0,0,1,0-16h64A8,8,0,0,1,240,56Z",
  "wallet":         "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z",
  "file-text":      "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z",
  "link":           "M240,88.23a54.43,54.43,0,0,1-16,37L189.25,160a54.27,54.27,0,0,1-38.63,16h-.05A54.63,54.63,0,0,1,96,119.84a8,8,0,0,1,16,.45A38.62,38.62,0,0,0,150.58,160h0a38.39,38.39,0,0,0,27.31-11.31l34.75-34.75a38.63,38.63,0,0,0-54.63-54.63l-11,11A8,8,0,0,1,135.7,59l11-11A54.65,54.65,0,0,1,224,48,54.86,54.86,0,0,1,240,88.23ZM109,185.66l-11,11A38.41,38.41,0,0,1,70.6,208h0a38.63,38.63,0,0,1-27.29-65.94L78,107.31A38.63,38.63,0,0,1,144,135.71a8,8,0,0,0,16,.45A54.86,54.86,0,0,0,144,96a54.65,54.65,0,0,0-77.27,0L32,130.75A54.62,54.62,0,0,0,70.56,224h0a54.28,54.28,0,0,0,38.64-16l11-11A8,8,0,0,0,109,185.66Z",
  "pen-nib":        "M248,92.68a15.86,15.86,0,0,0-4.69-11.31L174.63,12.68a16,16,0,0,0-22.63,0L123.57,41.11l-58,21.77A16.06,16.06,0,0,0,55.35,75.23L32.11,214.68A8,8,0,0,0,40,224a8.4,8.4,0,0,0,1.32-.11l139.44-23.24a16,16,0,0,0,12.35-10.17l21.77-58L243.31,104A15.87,15.87,0,0,0,248,92.68Zm-69.87,92.19L63.32,204l47.37-47.37a28,28,0,1,0-11.32-11.32L52,192.7,71.13,77.86,126,57.29,198.7,130ZM112,132a12,12,0,1,1,12,12A12,12,0,0,1,112,132Zm96-15.32L139.31,48l24-24L232,92.68Z",
  "microphone":     "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z",
};

function Icon({ name, size = 24 }) {
  const d = ICONS[name];
  if (!d) return null;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"
      width={size} height={size} style={{ flexShrink: 0, display: "block" }}>
      <path d={d} />
    </svg>
  );
}

/* ── Data ── */
const HC = ["143 124 247", "242 169 59", "53 194 181", "240 122 98"];
const BG = ["#141414", "#171717", "#1a1a1a", "#1d1d1d"];
const TAB_LEFT = ["4%", "30%", "12%", "52%"];

const CRITERIA = [
  {
    tab: "Platforms", index: "01",
    title: "Where you publish",
    copy: "Any channel where your audience already listens to you.",
    renderVisual: (mob) => (
      <ul style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: mob ? 6 : 8, listStyle: "none" }}>
        {[["youtube-logo","YouTube"],["envelope-simple","Newsletter"],["linkedin-logo","LinkedIn"],["x-logo","X"],["instagram-logo","Instagram"]].map(([ic,lbl]) => (
          <li key={lbl} style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            justifyContent: "center", gap: 8,
            height: mob ? 56 : 88,
            borderRadius: 8, background: "#1a1a1a", border: "1px solid #262626",
            color: "#9a9a9a", fontSize: 12, lineHeight: "150%",
          }}>
            <Icon name={ic} size={24} />
            {!mob && <span>{lbl}</span>}
          </li>
        ))}
      </ul>
    ),
  },
  {
    tab: "Niche", index: "02",
    title: "What you cover",
    copy: "Topics close to careers, work and getting ahead.",
    renderVisual: (mob) => (
      <ul style={{ display: "flex", flexWrap: "wrap", gap: mob ? 6 : 8, listStyle: "none", alignContent: "flex-start" }}>
        {["Tech","AI","Business","Finance","Productivity","Professional development"].map(c => (
          <li key={c} style={{
            fontSize: mob ? 12 : 16, lineHeight: "150%",
            padding: mob ? "4px 10px" : "6px 12px",
            borderRadius: 8, background: "#232323", color: "#fff",
          }}>{c}</li>
        ))}
      </ul>
    ),
  },
  {
    tab: "Audience", index: "03",
    title: "Who follows you",
    copy: "People who invest in their own growth.",
    renderVisual: (mob) => mob ? (
      <ul style={{ display: "grid", gridTemplateColumns: "1fr", gap: 4, listStyle: "none" }}>
        {[["briefcase","Professionals","Mostly 25 and up"],["trend-up","Upskilling-driven","Here to grow their career"],["wallet","Invest in growth","Strong purchasing power"]].map(([ic,a,b]) => (
          <li key={a} style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: "6px 12px", borderRadius: 8, background: "#1a1a1a", border: "1px solid #262626",
            fontSize: 14, lineHeight: "145%", color: "#f5f5f5",
          }}>
            <Icon name={ic} size={20} />
            <span>{a}<small style={{ display: "block", fontSize: 12, lineHeight: "150%", color: "#9a9a9a" }}>{b}</small></span>
          </li>
        ))}
      </ul>
    ) : (
      <ul style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, listStyle: "none" }}>
        {[["briefcase","Professionals","Mostly 25 and up"],["trend-up","Upskilling-driven","Here to grow their career"],["wallet","Invest in growth","Strong purchasing power"]].map(([ic,a,b]) => (
          <li key={a} style={{
            display: "flex", flexDirection: "column", gap: 12,
            padding: 16, borderRadius: 8, background: "#1a1a1a", border: "1px solid #262626",
            fontSize: 16, lineHeight: "150%", color: "#f5f5f5",
          }}>
            <Icon name={ic} size={24} />
            <span>{a}<small style={{ display: "block", fontSize: 12, lineHeight: "150%", color: "#9a9a9a" }}>{b}</small></span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    tab: "Voice", index: "04",
    title: "In your own voice",
    copy: "Promotion that fits your content style, not a script we hand you.",
    renderVisual: (mob) => (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {[
          { label: "We give you", items: [["file-text","Program brief"],["link","Tracking link"]], alt: false },
          { label: "You decide",  items: [["pen-nib","Format and tone"],["microphone","What you say"]], alt: true },
        ].map(({ label, items, alt }) => (
          <div key={label} style={{
            padding: mob ? 12 : 16, borderRadius: 8,
            background: alt ? "#202020" : "#1a1a1a",
            border: alt ? "1px solid rgba(255,255,255,.2)" : "1px solid #262626",
          }}>
            <p style={{ fontSize: 12, lineHeight: "150%", color: "#9a9a9a", letterSpacing: ".06em", textTransform: "uppercase", marginBottom: 12 }}>{label}</p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
              {items.map(([ic, lbl]) => (
                <li key={lbl} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: mob ? 14 : 16, lineHeight: mob ? "145%" : "150%", color: "#f5f5f5" }}>
                  <Icon name={ic} size={20} />
                  {lbl}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    ),
  },
];

const NOISE_BG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const TAB_PATH = "M0 40.5 C14 40.5 14 0.5 30 0.5 L170 0.5 C186 0.5 186 40.5 200 40.5";
const EO = "cubic-bezier(.23,1,.32,1)";
const EI = "cubic-bezier(.77,0,.175,1)";

export function Eligibility() {
  const sectionRef = useRef(null);
  const boxRef     = useRef(null);
  const headerRef  = useRef(null);
  const stickyRef  = useRef(null);
  const tabRefs    = useRef([]);

  const [step, setStep]         = useState(-1);   // -1 = before first, 0-3 = open index
  const ready    = useRef(false);
  const stepRef  = useRef(-1);

  useEffect(() => {
    const cleanup = installUnlockListeners();
    const t = setTimeout(() => { ready.current = true; }, 800);
    return () => { cleanup(); clearTimeout(t); };
  }, []);
  const [openH, setOpenH]       = useState(300);
  const [tabCx, setTabCx]       = useState([0, 0, 0, 0]);
  const [isMobile, setIsMobile] = useState(false);
  const [fallback, setFallback] = useState(false);
  const prefersReduced = typeof window !== "undefined"
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Measure box and compute openH */
  const measure = useCallback(() => {
    if (!boxRef.current) return;
    const mob = window.innerWidth < 900;
    setIsMobile(mob);
    const CLOSED = mob ? 44 : 56;
    const INSET  = mob ? 48 : 56;
    const H = boxRef.current.clientHeight - INSET - 3 * CLOSED;
    setOpenH(Math.max(H, 60));

    /* Check fallback */
    if (stickyRef.current && headerRef.current) {
      const padTop  = mob ? 24 : 48;
      const padBot  = mob ? 16 : 48;
      const avail   = stickyRef.current.getBoundingClientRect().height
                      - padTop - padBot
                      - headerRef.current.getBoundingClientRect().height
                      - (mob ? 24 : 40);
      setFallback(avail < (mob ? 440 : 420));
    }
  }, []);

  /* Recompute tab centres */
  const measureCx = useCallback(() => {
    if (!boxRef.current) return;
    const boxRect = boxRef.current.getBoundingClientRect();
    setTabCx(tabRefs.current.map(el => {
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      return r.left - boxRect.left + r.width / 2;
    }));
  }, []);

  useEffect(() => {
    measure();
    measureCx();
    window.addEventListener("resize", () => { measure(); measureCx(); });
    return () => window.removeEventListener("resize", () => { measure(); measureCx(); });
  }, [measure, measureCx]);

  /* Scroll → step */
  useEffect(() => {
    if (fallback) return;
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const p = Math.max(0, Math.min(1, -el.getBoundingClientRect().top / total));
      const k = p < 0.06 ? -1 : Math.min(3, Math.floor((p - 0.06) / 0.22));
      if (k !== stepRef.current) {
        stepRef.current = k;
        setStep(k);
        if (ready.current && k >= 0) playTick(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [fallback]);

  /* In fallback, show all open */
  const fallbackStep = 3;

  const CLOSED = isMobile ? 44 : 56;

  const layerH = (i, s) => {
    if (fallback) return "auto";
    if (i === s) return openH;
    return CLOSED;
  };

  const bodyOpacity = (i, s) => {
    if (fallback) return 1;
    return i === s ? 1 : 0;
  };

  const spotlightOp = (i, s) => {
    if (i === s) return 1;
    if (i < s)   return 0.35;
    return 0;
  };

  const tabFill = (i, s) => {
    const bg = BG[i];
    const hue = HC[i];
    if (i === s)  return `color-mix(in srgb, rgb(${hue}) 24%, ${bg})`;
    if (i < s)    return `color-mix(in srgb, rgb(${hue}) 10%, ${bg})`;
    return bg;
  };

  const s = fallback ? fallbackStep : step;

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#08090a",
        color: "#fafef1",
        position: "relative",
        height: fallback ? "auto" : "420vh",
        overflow: "clip",
        fontFamily: "'Fira Sans', sans-serif",
      }}
    >
      {/* Sticky wrapper */}
      <div
        ref={stickyRef}
        style={{
          position: fallback ? "relative" : "sticky",
          top: 0,
          height: fallback ? "auto" : "100svh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: isMobile
            ? "16px 0 16px"
            : "48px 0 72px",
          overflow: "clip",
        }}
      >
        {/* Container */}
        <div style={{ maxWidth: 1440, margin: "0 auto", width: "100%", padding: isMobile ? "0 24px" : "0 36px" }}>
          <div style={isMobile ? {} : { gridColumn: "2/12", display: "grid", gridTemplateColumns: "repeat(12,1fr)", columnGap: 36 }}>
            <div style={isMobile ? {} : { gridColumn: "2/12" }}>

              {/* Header */}
              <header ref={headerRef} style={{ display: "flex", flexDirection: "column", gap: 8, fontFeatureSettings: '"salt" 1', marginBottom: isMobile ? 24 : 40 }}>
                <p style={{ fontSize: isMobile ? 12 : 16, lineHeight: "160%", letterSpacing: isMobile ? "1.5px" : "1.75px", textTransform: "uppercase", color: "#fafef1", margin: 0 }}>
                  Eligibility
                </p>
                <h2 style={{ fontSize: isMobile ? 28 : 40, lineHeight: "120%", fontWeight: 500, color: "#fafef1", margin: 0 }}>
                  {"Who we’re looking for"}
                </h2>
                <p style={{ fontSize: 16, lineHeight: isMobile ? "140%" : "150%", color: "rgba(250,254,241,.52)", margin: 0 }}>
                  If your audience is building a career with AI, we should talk.
                </p>
              </header>

              {/* Box */}
              <div
                ref={boxRef}
                style={{
                  position: "relative",
                  isolation: "isolate",
                  height: isMobile ? 500 : 480,
                  background: "#111",
                  border: "1px solid rgba(255,255,255,.08)",
                  borderRadius: 12,
                  color: "#fafef1",
                  overflow: "hidden",
                }}
              >
                {/* Noise overlay */}
                <span aria-hidden="true" style={{
                  position: "absolute", inset: 0, zIndex: 30,
                  pointerEvents: "none", mixBlendMode: "soft-light", opacity: 0.18,
                  backgroundImage: NOISE_BG,
                }} />

                {/* Sheen gradient def */}
                <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
                  <defs>
                    <linearGradient id="gSheen" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#fff" stopOpacity=".08" />
                      <stop offset="1" stopColor="#fff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Layer stack */}
                <div style={{
                  position: "absolute",
                  top: isMobile ? 48 : 56,
                  left: 0, right: 0, bottom: 0,
                  display: "flex",
                  flexDirection: "column",
                }}>
                  {CRITERIA.map((c, i) => {
                    const isOpen = i === s;
                    const isDone = i < s;
                    const hue    = HC[i];
                    const bg     = BG[i];
                    const lH     = layerH(i, s);
                    const bOp    = bodyOpacity(i, s);
                    const spOp   = spotlightOp(i, s);
                    const tFill  = tabFill(i, s);
                    const showSheen = isOpen;
                    /* last layer fills when nothing is open */
                    const isLastAndEmpty = i === 3 && s === -1;

                    return (
                      <div
                        key={c.tab}
                        style={{
                          position: "relative",
                          flex: isLastAndEmpty ? "1 0 auto" : "none",
                          height: isLastAndEmpty ? undefined : lH,
                          background: bg,
                          borderTop: "1px solid rgba(255,255,255,.08)",
                          zIndex: i + 1,
                          transition: prefersReduced ? "none" : `height 700ms ${EI}`,
                          /* NO overflow: hidden here — tabs must show above the layer */
                        }}
                      >
                        {/* Spotlight */}
                        <div aria-hidden="true" style={{
                          position: "absolute", inset: 0,
                          pointerEvents: "none",
                          background: `radial-gradient(56% 120% at ${tabCx[i]}px 0%, rgba(${hue}/.26), rgba(${hue}/.08) 45%, rgba(${hue}/0) 75%)`,
                          opacity: spOp,
                          transition: prefersReduced ? "none" : `opacity 600ms ${EO}`,
                          zIndex: 0,
                        }} />

                        {/* Tab */}
                        <div
                          ref={el => tabRefs.current[i] = el}
                          style={{
                            position: "absolute",
                            bottom: "100%",
                            left: TAB_LEFT[i],
                            height: isMobile ? 36 : 40,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 12,
                            padding: isMobile ? "0 18px" : "0 28px",
                            fontSize: 16, lineHeight: "150%", fontWeight: 500,
                            color: (isOpen || isDone) ? "#fff" : "#9a9a9a",
                            zIndex: 2,
                            transition: prefersReduced ? "none" : `color 400ms ${EO}`,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {/* SVG tab shape */}
                          <svg viewBox="0 0 200 40" preserveAspectRatio="none"
                            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", zIndex: -1 }}>
                            <path d={TAB_PATH}
                              fill={tFill}
                              stroke="rgba(255,255,255,.1)" strokeWidth="1"
                              style={{ transition: prefersReduced ? "none" : `fill 500ms ${EO}` }}
                            />
                            {showSheen && (
                              <path d={TAB_PATH + " Z"} fill="url(#gSheen)"
                                style={{ transition: prefersReduced ? "none" : `opacity 500ms ${EO}` }}
                              />
                            )}
                          </svg>
                          {/* Index */}
                          {!isMobile && (
                            <span style={{
                              fontSize: 12, fontWeight: 400, fontVariantNumeric: "tabular-nums",
                              color: (isOpen || isDone) ? `rgb(${hue})` : "transparent",
                              transition: prefersReduced ? "none" : `color 400ms ${EO}`,
                            }}>{c.index}</span>
                          )}
                          {c.tab}
                        </div>

                        {/* Body */}
                        <div style={{
                          position: "relative", zIndex: 1,
                          padding: isMobile ? "12px 16px 0" : "28px 40px 0",
                          overflow: "hidden",
                          maxHeight: fallback ? "none" : openH - 8,
                          opacity: bOp,
                          transition: prefersReduced ? "none"
                            : bOp === 1
                              ? `opacity 500ms ${EO} 300ms`
                              : "opacity 250ms ease-out",
                        }}
                          aria-hidden={!isOpen && !fallback}
                          {...(!isOpen && !fallback ? { inert: "" } : {})}
                        >
                          {/* 2-col grid */}
                          <div style={isMobile
                            ? { display: "flex", flexDirection: "column", gap: 12 }
                            : { display: "grid", gridTemplateColumns: "minmax(0,4fr) minmax(0,6fr)", gap: 36, alignItems: "start" }
                          }>
                            {/* Left: text */}
                            <div>
                              <p style={{
                                fontSize: 12, lineHeight: "150%",
                                fontVariantNumeric: "tabular-nums",
                                color: `rgb(${hue})`,
                                marginBottom: 8,
                              }}>{c.index} / 04</p>
                              <h3 style={{
                                fontSize: isMobile ? 20 : 24,
                                lineHeight: "120%", fontWeight: 500,
                                color: "#f5f5f5", margin: 0,
                              }}>{c.title}</h3>
                              <p style={{
                                fontSize: isMobile ? 14 : 16,
                                lineHeight: isMobile ? "145%" : "150%",
                                color: "#9a9a9a",
                                margin: isMobile ? "4px 0 0" : "8px 0 0",
                                maxWidth: "48ch",
                              }}>{c.copy}</p>
                            </div>
                            {/* Right: visual */}
                            <div>{c.renderVisual(isMobile)}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
