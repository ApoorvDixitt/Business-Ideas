import { useEffect, useRef, useState, useCallback } from "react";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { installUnlockListeners, playTick } from "../../../lib/v4/sound";

/* ─── Inline SVGs matching Phosphor Regular from reference ─── */
const ICONS = {
  flat: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 256 256" fill="currentColor">
      <path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>
    </svg>
  ),
  hybrid: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 256 256" fill="currentColor">
      <path d="M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z"/>
    </svg>
  ),
  cpm: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 256 256" fill="currentColor">
      <path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/>
    </svg>
  ),
  affiliate: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 256 256" fill="currentColor">
      <path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>
    </svg>
  ),
};

const Checkmark = () => (
  <span style={{
    width: 16, height: 16, borderRadius: "50%", background: "#fff8ef",
    display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
  }}>
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <path d="M2 5.2 4.1 7.2 8 3" stroke="#08090a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </span>
);

const MODELS = [
  {
    key: "flat",
    title: "Flat fee",
    sub: "A guaranteed fee per campaign.",
    label: "Where most partners start",
    bg: "#1c1c1c",
    art: [
      { color: "#ffdf9d", opacity: 0.55, left: "-10%", top: "50%", width: "70%", height: "80%" },
      { color: "#9f282a", opacity: 0.5, left: "55%", top: "-25%", width: "60%", height: "70%" },
    ],
    bar: { solid: 48, open: 0 },
  },
  {
    key: "hybrid",
    title: "Hybrid",
    sub: "A guaranteed base plus performance upside.",
    label: null,
    bg: "#0b0c0d",
    art: [
      { color: "rgb(128,210,101)", opacity: 0.35, left: "30%", top: "45%", width: "80%", height: "70%" },
      { color: "#2a5a6a", opacity: 0.6, left: "-20%", top: "-10%", width: "70%", height: "60%" },
    ],
    bar: { solid: 30, open: 44 },
  },
  {
    key: "cpm",
    title: "CPM",
    sub: "Earn on impressions and reach.",
    label: null,
    bg: "#24110d",
    art: [
      { color: "#e0a07e", opacity: 0.6, left: "-15%", top: "45%", width: "75%", height: "85%" },
      { color: "#c0392b", opacity: 0.6, left: "50%", top: "-20%", width: "65%", height: "75%" },
    ],
    bar: { solid: 0, open: 82 },
  },
  {
    key: "affiliate",
    title: "Affiliate",
    sub: "Commission for every learner you bring.",
    label: null,
    bg: "#08090a",
    art: [
      { color: "rgb(182,61,24)", opacity: 0.6, left: "35%", top: "40%", width: "80%", height: "80%" },
      { color: "#3a2a6a", opacity: 0.45, left: "-25%", top: "-15%", width: "60%", height: "60%" },
    ],
    bar: { solid: 0, open: 100 },
  },
];

/* ─── Screen content per model ─── */
function ScreenBody({ modelKey }) {
  if (modelKey === "flat") {
    return (
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {[["Fee agreed", "Pre-launch"], ["Goes live", "Day 1"], ["Paid in full", "On delivery"]].map(([a, b]) => (
          <li key={a} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#fff8ef" }}>
            <Checkmark />
            <span>{a}</span>
            <span style={{ marginLeft: "auto", color: "rgba(255,248,239,.64)" }}>{b}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (modelKey === "hybrid") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {[
          { label: "Base", sub: "Locked in", w: "100%", style: { background: "#fff8ef" } },
          { label: "Bonus", sub: "Per sign-up", w: "62%", style: { boxShadow: "inset 0 0 0 1px rgba(255,248,239,.64)" } },
        ].map(({ label, sub, w, style }) => (
          <div key={label}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#fff8ef", marginBottom: 6 }}>
              <span>{label}</span>
              <span style={{ color: "rgba(255,248,239,.64)" }}>{sub}</span>
            </div>
            <div style={{ height: 4, borderRadius: 4, background: "rgba(255,255,255,.1)", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: w, borderRadius: 4, ...style }} />
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (modelKey === "cpm") {
    const heights = [22, 34, 41, 55, 63, 78, 92];
    return (
      <div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 74 }}>
          {heights.map((h, i) => (
            <div key={i} style={{
              flex: 1, borderRadius: "3px 3px 2px 2px",
              height: `${h}%`,
              background: i === heights.length - 1 ? "#fff8ef" : "rgba(255,255,255,.24)",
            }} />
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 12, color: "rgba(255,248,239,.64)" }}>
          <span>Day 1</span><span>Day 7</span>
        </div>
      </div>
    );
  }
  // affiliate
  return (
    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 6 }}>
      {[["Via your link", null], ["12 min ago", null], ["1 hr ago", null]].map(([time], i) => (
        <li key={i} style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "4px 8px", borderRadius: 4,
          background: "rgba(255,255,255,.08)", fontSize: 12, color: "#fff8ef",
        }}>
          <span style={{ width: 16, height: 16, borderRadius: "50%", background: "rgba(255,255,255,.32)", flexShrink: 0 }} />
          <span style={{ color: "rgba(255,248,239,.64)" }}>{time}</span>
          <span style={{ marginLeft: "auto", fontWeight: 500 }}>+1</span>
        </li>
      ))}
    </ul>
  );
}

/* ─── Payout comparison rows ─── */
function ComparisonRows({ activeKey, isCardOn }) {
  return (
    <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,.16)" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {MODELS.map((m) => {
          const isMe = m.key === activeKey;
          const totalW = m.bar.solid + m.bar.open;
          return (
            <div key={m.key} style={{
              display: "grid", gridTemplateColumns: "64px 1fr", alignItems: "center", gap: 12,
              color: isMe ? "#fff8ef" : "rgba(255,248,239,.4)",
              fontWeight: isMe ? 500 : 400,
              fontSize: 12,
            }}>
              <span style={{ whiteSpace: "nowrap" }}>{m.title}</span>
              <div style={{ position: "relative", height: 6, borderRadius: 4, background: "rgba(255,255,255,.08)", overflow: "hidden", opacity: isMe ? 1 : 0.4 }}>
                {m.bar.solid > 0 && (
                  <div style={{
                    position: "absolute", left: 0, top: 0, bottom: 0,
                    width: `${m.bar.solid}%`,
                    borderRadius: 4, background: "#fff8ef",
                    transformOrigin: "left center",
                    transform: isMe && isCardOn ? "scaleX(1)" : isMe ? "scaleX(0.001)" : "scaleX(1)",
                    transition: isMe && isCardOn ? "transform 600ms cubic-bezier(.23,1,.32,1) 250ms" : "none",
                  }} />
                )}
                {m.bar.open > 0 && (
                  <div style={{
                    position: "absolute",
                    left: `${m.bar.solid}%`, top: 0, bottom: 0,
                    width: `${m.bar.open}%`,
                    borderRadius: 4,
                    boxShadow: "inset 0 0 0 1px rgba(255,248,239,.64)",
                    transformOrigin: "left center",
                    transform: isMe && isCardOn ? "scaleX(1)" : isMe ? "scaleX(0.001)" : "scaleX(1)",
                    transition: isMe && isCardOn ? "transform 600ms cubic-bezier(.23,1,.32,1) 250ms" : "none",
                  }} />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Glass screen ─── */
function GlassScreen({ model, isOn }) {
  return (
    <div style={{
      width: "100%", maxWidth: 440,
      borderRadius: 8, padding: 20,
      fontSize: 12, lineHeight: "150%", color: "#fff8ef",
      background: "rgba(8,9,10,.36)",
      border: "1px solid rgba(255,255,255,.16)",
      backdropFilter: "blur(17px)",
      WebkitBackdropFilter: "blur(17px)",
      fontFamily: "'Fira Sans', sans-serif",
    }} aria-hidden="true">
      <div style={{ height: 100 }}>
        <ScreenBody modelKey={model.key} />
      </div>
      <ComparisonRows activeKey={model.key} isCardOn={isOn} />
    </div>
  );
}

const EO = "cubic-bezier(.23,1,.32,1)";
const prefersReduced =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function PartnershipModels() {
  const sectionRef = useRef(null);
  const isMobile = useIsMobile();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [openMobile, setOpenMobile] = useState(0);
  const [onceOn, setOnceOn] = useState({ flat: true, hybrid: false, cpm: false, affiliate: false });
  const selectedIdxRef = useRef(0);
  const openMobileRef = useRef(0);

  useEffect(() => { selectedIdxRef.current = selectedIdx; }, [selectedIdx]);
  useEffect(() => { openMobileRef.current = openMobile; }, [openMobile]);
  useEffect(() => { return installUnlockListeners(); }, []);

  // Mobile: scroll-trigger open state (layout unchanged)
  useEffect(() => {
    if (!isMobile || prefersReduced) return;
    const section = sectionRef.current;
    if (!section) return;
    let raf = 0;
    const frame = () => {
      raf = 0;
      const r = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(1, Math.max(0, -r.top / total));
      const idx = Math.min(MODELS.length - 1, Math.floor(p * MODELS.length));
      const cur = openMobileRef.current;
      if (idx !== cur) {
        setOpenMobile(idx);
        playTick(false);
        openMobileRef.current = idx;
      }
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(frame); };
    window.addEventListener("scroll", req, { passive: true });
    req();
    return () => {
      window.removeEventListener("scroll", req);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [isMobile]);

  // Desktop: scroll-trigger card advancement
  useEffect(() => {
    if (isMobile || prefersReduced) { setRevealed(true); return; }
    const section = sectionRef.current;
    if (!section) return;
    let raf = 0;
    const frame = () => {
      raf = 0;
      const r = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(1, Math.max(0, -r.top / total));
      if (r.top < window.innerHeight) setRevealed(true);
      const idx = Math.min(MODELS.length - 1, Math.floor(p * MODELS.length));
      const cur = selectedIdxRef.current;
      if (idx !== cur) {
        setPrevIdx(cur);
        setSelectedIdx(idx);
        playTick(false);
        setOnceOn(o => ({ ...o, [MODELS[idx].key]: true }));
        selectedIdxRef.current = idx;
      }
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(frame); };
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);
    req();
    return () => {
      window.removeEventListener("scroll", req);
      window.removeEventListener("resize", req);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [isMobile]);

  const handleSelect = useCallback((idx) => {
    if (idx === selectedIdx) return;
    setPrevIdx(selectedIdx);
    setSelectedIdx(idx);
    playTick(false);
    const key = MODELS[idx].key;
    setOnceOn(prev => ({ ...prev, [key]: true }));
  }, [selectedIdx]);

  const handleKeyDown = useCallback((e) => {
    const map = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (map[e.key] !== undefined) {
      e.preventDefault();
      handleSelect((selectedIdx + map[e.key] + MODELS.length) % MODELS.length);
    }
    if (e.key === "Home") { e.preventDefault(); handleSelect(0); }
    if (e.key === "End") { e.preventDefault(); handleSelect(MODELS.length - 1); }
  }, [selectedIdx, handleSelect]);

  const goingDown = selectedIdx > prevIdx;

  const hdr = (delay) => ({
    opacity: revealed ? 1 : 0,
    transform: revealed ? "none" : "translateY(24px)",
    transition: prefersReduced ? "none" : `opacity 600ms ${EO} ${delay}ms, transform 800ms ${EO} ${delay}ms`,
  });

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#08090a", color: "#fafef1",
        fontFamily: "'Fira Sans', sans-serif",
        position: "relative",
        height: isMobile ? `calc(100vh + ${(MODELS.length - 1) * 55}vh)` : `calc(100vh + ${(MODELS.length - 1) * 70}vh)`,
      }}
    >
      <div style={{
        position: "sticky",
        top: 0,
        height: isMobile ? "auto" : "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: isMobile ? "48px 24px" : "0",
      }}>
      <div style={{ width: "100%", maxWidth: 1440, marginLeft: "auto", marginRight: "auto", padding: isMobile ? "0" : "0 36px" }}>
        <div style={{ margin: isMobile ? "0" : "0 calc((100% - 396px) / 12 + 36px)" }}>

        {/* Header */}
        <header style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: isMobile ? 28 : 32 }}>
            <p style={{ fontSize: isMobile ? 12 : 16, lineHeight: "160%", letterSpacing: "1.75px", textTransform: "uppercase", margin: 0, color: "#fafef1", ...hdr(0) }}>
              Partnership models
            </p>
            <h2 style={{ fontSize: isMobile ? 28 : 40, lineHeight: "120%", fontWeight: 500, margin: 0, ...hdr(90) }}>
              Choose how you want to work with us
            </h2>
            <p style={{ fontSize: isMobile ? 14 : 16, lineHeight: "150%", color: "rgba(250,254,241,.52)", maxWidth: 684, margin: 0, ...hdr(180) }}>
              Most partners start with a flat-fee test campaign. If it works for both sides, we lock in a 3–6 month deal.
            </p>
          </header>

          {/* Desktop: list + stage */}
          {!isMobile && <div
            style={{
              display: "grid", gridTemplateColumns: "repeat(10, minmax(0, 1fr))", gap: 36,
              alignItems: "start",
              opacity: revealed ? 1 : 0,
              transition: prefersReduced ? "none" : `opacity 600ms ${EO} 270ms`,
            }}
            onKeyDown={handleKeyDown}
          >
            {/* List */}
            <div
              role="tablist"
              aria-label="Partnership models"
              aria-orientation="vertical"
              style={{ gridColumn: "span 4", display: "flex", flexDirection: "column", gap: 14.4, height: 440 }}
            >
              {MODELS.map((m, i) => {
                const isOn = i === selectedIdx;
                return (
                  <button
                    key={m.key}
                    role="tab"
                    aria-selected={isOn}
                    tabIndex={isOn ? 0 : -1}
                    onClick={() => handleSelect(i)}
                    style={{
                      flex: "1 1 0", display: "flex", alignItems: "center", gap: 16,
                      padding: 16, borderRadius: 8, border: "none", outline: "none",
                      cursor: isOn ? "default" : "pointer", textAlign: "left",
                      background: isOn ? "rgba(255,255,255,.1)" : "rgba(255,255,255,.04)",
                      boxShadow: isOn ? "inset 0 0 0 1px rgba(255,255,255,.2)" : "inset 0 0 0 1px rgba(255,255,255,.1)",
                      color: "#fafef1",
                      transition: "background 200ms ease, box-shadow 200ms ease, color 200ms ease, transform 160ms ease",
                      fontFamily: "'Fira Sans', sans-serif",
                    }}
                    onMouseEnter={(e) => { if (!isOn) e.currentTarget.style.background = "rgba(255,255,255,.08)"; }}
                    onMouseLeave={(e) => { if (!isOn) e.currentTarget.style.background = "rgba(255,255,255,.04)"; }}
                    onMouseDown={(e) => { e.currentTarget.style.transform = "scale(.97)"; }}
                    onMouseUp={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
                  >
                    {/* Icon */}
                    <span style={{ flexShrink: 0, display: "block", width: 20, height: 20 }}>
                      {ICONS[m.key]}
                    </span>
                    {/* Text */}
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8, rowGap: 4, fontSize: 16, lineHeight: "140%", fontWeight: 500 }}>
                        <span>{m.title}</span>
                        {m.label && (
                          <span style={{
                            display: "inline-flex", alignItems: "center", height: 22,
                            padding: "0 7px", borderRadius: 4, whiteSpace: "nowrap",
                            fontSize: 11, fontWeight: 500, lineHeight: 1,
                            border: "1px solid rgba(250,254,241,.3)",
                            color: "rgba(250,254,241,.7)",
                          }}>
                            {m.label}
                          </span>
                        )}
                      </span>
                      <p style={{ margin: "4px 0 0", fontSize: 12, lineHeight: "150%", color: "rgba(250,254,241,.52)" }}>
                        {m.sub}
                      </p>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Stage: all 4 cards stacked, one visible */}
            <div style={{ gridColumn: "span 6", position: "relative", height: 440 }}>
              {MODELS.map((m, i) => {
                const isOn = i === selectedIdx;
                const wasSelected = i === prevIdx;
                const shift = goingDown ? (isOn ? 10 : -10) : (isOn ? -10 : 10);

                return (
                  <div
                    key={m.key}
                    style={{
                      position: "absolute", inset: 0,
                      borderRadius: 12, overflow: "hidden",
                      background: m.bg,
                      opacity: isOn ? 1 : 0,
                      transform: isOn ? "translateY(0)" : `translateY(${shift}px)`,
                      filter: isOn ? "blur(0)" : "blur(4px)",
                      pointerEvents: isOn ? "auto" : "none",
                      transition: prefersReduced
                        ? "none"
                        : isOn
                          ? `opacity 300ms ${EO} 100ms, transform 300ms ${EO} 100ms, filter 300ms ${EO} 100ms`
                          : `opacity 130ms ${EO}, transform 130ms ${EO}, filter 130ms ${EO}`,
                    }}
                    aria-hidden="true"
                  >
                    {/* Art fields */}
                    {m.art.map((f, fi) => (
                      <div key={fi} style={{
                        position: "absolute", left: f.left, top: f.top,
                        width: f.width, height: f.height,
                        background: f.color, opacity: f.opacity,
                        filter: "blur(56px)", borderRadius: "50%", pointerEvents: "none",
                      }} />
                    ))}
                    {/* Glass screen centered */}
                    <div style={{
                      position: "absolute", inset: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      padding: "32px 48px",
                    }}>
                      <GlassScreen model={m} isOn={onceOn[m.key]} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>}

          {/* Mobile: tap-to-open stacked cards */}
          {isMobile && <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 0 }}>
            {MODELS.map((m, i) => {
              const isOpen = openMobile === i;
              return (
                <div
                  key={m.key}
                  style={{ borderRadius: 12, overflow: "hidden", background: m.bg, position: "relative" }}
                >
                  {/* Art + glass */}
                  <div
                    style={{
                      position: "relative",
                      height: isOpen ? 340 : 64,
                      overflow: "hidden",
                      transition: "height 600ms cubic-bezier(.23,1,.32,1)",
                    }}
                    aria-hidden="true"
                  >
                    {m.art.map((f, fi) => (
                      <div key={fi} style={{
                        position: "absolute", left: f.left,
                        top: "50%", transform: "translateY(-50%)",
                        width: f.width, height: "max(100%, 320px)",
                        background: f.color, opacity: f.opacity,
                        filter: "blur(56px)", borderRadius: "50%",
                      }} />
                    ))}
                    {/* Scrim */}
                    <div style={{
                      position: "absolute", inset: 0,
                      background: isOpen ? "transparent" : "rgba(8,8,8,.16)",
                      transition: "background 400ms ease",
                      zIndex: 1,
                    }} />
                    {/* Glass screen */}
                    <div style={{
                      position: "absolute", inset: "12px 12px auto",
                      zIndex: 2,
                      opacity: isOpen ? 1 : 0,
                      transform: isOpen ? "none" : "translateY(10px) scale(.98)",
                      transition: isOpen ? "opacity 400ms ease 220ms, transform 600ms cubic-bezier(.23,1,.32,1) 220ms" : "none",
                    }}>
                      <GlassScreen model={m} isOn={isOpen} />
                    </div>
                  </div>

                  {/* Bottom panel */}
                  <div style={{
                    padding: isOpen ? "16px 16px 16px 16px" : "12px 12px 12px 16px",
                    background: isOpen ? "rgba(16,16,16,.9)" : "transparent",
                    backdropFilter: isOpen ? "blur(16px)" : "none",
                    WebkitBackdropFilter: isOpen ? "blur(16px)" : "none",
                    border: isOpen ? "1px solid rgba(255,255,255,.06)" : "none",
                    borderTop: "none",
                    transition: "background 400ms ease, padding 400ms cubic-bezier(.23,1,.32,1)",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16, minHeight: 28 }}>
                      <span style={{ color: "#fafef1", width: 20, height: 20, flexShrink: 0 }}>{ICONS[m.key]}</span>
                      <span style={{ fontSize: 16, fontWeight: 500, lineHeight: "140%", color: "#fafef1", whiteSpace: "nowrap" }}>{m.title}</span>
                      {m.label && (
                        <span style={{
                          marginLeft: "auto", display: "inline-flex", alignItems: "center", height: 24,
                          padding: "0 8px", borderRadius: 4, whiteSpace: "nowrap",
                          fontSize: 12, fontWeight: 500,
                          border: "1px solid rgba(250,254,241,.3)", color: "rgba(250,254,241,.8)",
                        }}>{m.label}</span>
                      )}
                    </div>
                    {isOpen && (
                      <p style={{ margin: "6px 0 0 36px", fontSize: 12, lineHeight: "150%", color: "rgba(250,254,241,.64)" }}>
                        {m.sub}
                      </p>
                    )}
                  </div>

                  {/* Tap target (closed only) */}
                  {!isOpen && (
                    <button
                      onClick={() => setOpenMobile(i)}
                      aria-label={`Show ${m.title}`}
                      style={{
                        position: "absolute", inset: 0, zIndex: 4,
                        border: 0, background: "none", cursor: "pointer", borderRadius: 12,
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>}

        </div>
      </div>
      </div>
    </section>
  );
}
