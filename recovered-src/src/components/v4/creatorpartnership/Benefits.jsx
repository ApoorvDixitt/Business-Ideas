import { useEffect, useRef, useState } from "react";

/* ─── Copy / data ─── */
const COPY = {
  eyebrow: "Partner benefits",
  title: "What you get as a partner",
  sub: "More than a fee. Training, tools and a team behind every campaign.",
};

const SESSIONS = [
  { date: "SAT 10", past: true },
  { date: "SUN 11", past: true },
  { date: "MON 12", past: true },
  { date: "TUE 13", past: true },
  { date: "WED 14", past: true, session: true, title: "Saving tokens", meta: "Recorded" },
  { date: "THU 15", past: true },
  { date: "FRI 16", past: true },
  { date: "SAT 17", past: true, session: true, title: "Codex", meta: "Recorded" },
  { date: "SUN 18", past: true },
  { date: "MON 19", past: true },
  { date: "TUE 20 OCT", today: true, title: "Top Claude skills" },
  { date: "WED 21" },
  { date: "THU 22" },
  { date: "FRI 23" },
  { date: "SAT 24", session: true, next: true, title: "Claude certification", meta: "Sat, 11 AM" },
  { date: "SUN 25" },
  { date: "MON 26" },
  { date: "TUE 27", session: true, next: true, title: "Weekly AI update", meta: "Tue, 7 PM" },
  { date: "WED 28" },
  { date: "THU 29" },
  { date: "FRI 30", session: true, next: true, title: "OpenClaw", meta: "Fri, 11 AM" },
];

const TOOLS = [
  { name: "Perplexity", img: "/images/v4/creator-partnership/perplexity.png", pad: "14px" },
  { name: "HeyGen",     img: "/images/v4/creator-partnership/heygen.webp",     pad: "10px" },
  { name: "Fireflies",  img: "/images/v4/accelerator/curriculum/logos/fireflies.webp", pad: "0" },
  { name: "Bolt",       img: "/images/v4/accelerator/curriculum/logos/bolt.webp",      pad: "0" },
  { name: "Vapi",       img: "/images/v4/accelerator/curriculum/logos/vapi.webp",      pad: "0" },
  { name: "More soon",  img: null },
];

const BARS = [
  { d: "Mon", v: 56, pct: 24 },
  { d: "Tue", v: 80, pct: 34 },
  { d: "Wed", v: 70, pct: 30 },
  { d: "Thu", v: 99, pct: 42 },
  { d: "Fri", v: 108, pct: 46 },
  { d: "Sat", v: 236, pct: 100, peak: true },
  { d: "Sun", v: 151, pct: 64 },
];

const HOOKS = [
  "My weekly report is now one AI agent",
  "The 3 tools I use before every client call",
];

/* ─── Shared styles ─── */
const EO = "cubic-bezier(.23,1,.32,1)";
const prefersReduced =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const NOISE_BG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

/* ─── Card wrapper ─── */
function Card({ children, style, iStyle, cardIdx }) {
  return (
    <article
      style={{
        position: "relative",
        isolation: "isolate",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        borderRadius: 12,
        border: "1px solid rgba(255,255,255,.08)",
        background: "#141414",
        padding: 8,
        transition: "border-color 300ms ease",
        opacity: 0,
        transform: "translateY(32px)",
        ...style,
      }}
      className={`benefit-card benefit-card-${cardIdx}`}
    >
      {/* Noise overlay */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute", inset: 0, zIndex: -1,
          pointerEvents: "none", opacity: 0.18,
          mixBlendMode: "soft-light",
          backgroundImage: NOISE_BG,
        }}
      />
      {children}
    </article>
  );
}

/* ─── Stage container ─── */
function Stage({ children, style, glowColor }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "relative",
        height: 344,
        overflow: "hidden",
        borderRadius: 8,
        background: "#0c0c0c",
        border: "1px solid rgba(255,255,255,.05)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        ...style,
      }}
    >
      {glowColor && (
        <div style={{
          position: "absolute", left: "50%", top: "50%",
          width: 640, height: 460, marginTop: -230, marginLeft: -320,
          pointerEvents: "none", borderRadius: "50%",
          background: `radial-gradient(closest-side, ${glowColor} 0%, rgba(0,0,0,0) 65%)`,
        }} />
      )}
      {children}
    </div>
  );
}

/* ─── Card text block ─── */
function CardText({ cadence, title, copy }) {
  return (
    <div style={{ padding: "24px 24px 28px" }} className="mobile:!px-4 mobile:!pt-5 mobile:!pb-6">
      <p style={{ fontSize: 16, lineHeight: "150%", fontWeight: 500, color: "rgba(255,255,255,.52)", margin: 0 }} className="mobile:!text-[14px] mobile:!leading-[145%]">
        {cadence}
      </p>
      <h3 style={{ fontSize: 24, lineHeight: "120%", fontWeight: 500, color: "#f5f5f5", margin: "8px 0 0" }} className="mobile:!text-[20px]">
        {title}
      </h3>
      <p style={{ fontSize: 16, lineHeight: "150%", color: "#9a9a9a", margin: "8px 0 0", maxWidth: "48ch" }} className="mobile:!text-[14px] mobile:!leading-[145%]">
        {copy}
      </p>
    </div>
  );
}

/* ─── Card 1: Training (lit calendar) ─── */
function TrainingCard({ cardIdx, isOn, isMobile }) {
  return (
    <Card cardIdx={cardIdx} style={{ gridColumn: "span 6" }} className="mobile:col-span-full">
      <Stage style={{ background: "#050505", display: "block" }}>
        {/* Beam */}
        <div style={{
          position: "absolute", left: "50%", top: "50%",
          width: 640, height: 520, marginTop: -260, marginLeft: -320,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(196,246,74,.55), rgba(196,246,74,.16) 45%, rgba(196,246,74,0))",
          opacity: isOn ? 0.9 : 0,
          transform: `scale(${isOn ? 1 : 0.7})`,
          transition: prefersReduced ? "none" : `opacity 900ms ${EO}, transform 1200ms ${EO}`,
        }} />
        {/* 7×3 grid */}
        <div style={{
          position: "absolute", left: "50%", top: "50%",
          width: 920, transform: "translate(-50%, -50%)",
          display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 10,
          ...(isMobile ? { scale: "0.68" } : {}),
        }}>
          {SESSIONS.map((s, i) => {
            const isToday = !!s.today;
            const isPast = !!s.past;
            const isNext = !!s.next;
            const hasSession = !!s.session;
            let bg = "linear-gradient(180deg, #121212, #0b0b0b)";
            if (isNext) bg = "linear-gradient(180deg, #121212 30%, rgba(196,246,74,.16))";
            if (isToday) bg = "linear-gradient(170deg, #c4f64a, rgba(196,246,74,.45))";

            return (
              <div key={i} style={{
                position: "relative",
                height: 120,
                borderRadius: 16,
                background: bg,
                padding: isToday ? "10px 12px" : "10px 12px",
                display: "flex",
                flexDirection: "column",
                justifyContent: isToday ? "flex-start" : "flex-end",
                gap: 2,
                opacity: isPast ? 0.55 : 1,
                ...(isToday ? {
                  zIndex: 2,
                  boxShadow: "0 0 0 1px rgba(255,255,255,.6), 0 18px 40px rgba(0,0,0,.45), 0 0 60px rgba(196,246,74,.35)",
                  transform: isOn ? "translateY(0) scale(1.06)" : "translateY(10px) scale(.96)",
                  transition: prefersReduced ? "none" : `transform 700ms ${EO} 200ms`,
                } : {}),
              }}>
                <span style={{
                  position: "absolute", top: 10, left: 12,
                  fontSize: 12, lineHeight: "130%", letterSpacing: ".08em",
                  color: isToday ? "rgba(10,10,10,.5)" : "rgba(255,255,255,.36)",
                }}>
                  {s.date}
                </span>
                {isToday && (
                  <>
                    <span style={{ marginTop: 20, fontSize: 40, lineHeight: "100%", fontWeight: 400, color: "#0a0a0a", marginBottom: "auto" }}>20</span>
                    <b style={{ fontSize: 12, lineHeight: "140%", fontWeight: 500, color: "#1a1a1a" }}>{s.title}</b>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, lineHeight: "140%", color: "#3d3d3d", marginTop: 2 }}>
                      <i style={{ width: 6, height: 6, borderRadius: "50%", background: "#5c8a00", flexShrink: 0 }} />
                      Live today
                    </span>
                  </>
                )}
                {hasSession && !isToday && (
                  <>
                    <b style={{ fontSize: 12, lineHeight: "140%", fontWeight: 500, color: "#e6e6e6" }}>{s.title}</b>
                    <span style={{ fontSize: 12, lineHeight: "140%", color: "#8a8a8a" }}>{s.meta}</span>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </Stage>
      <CardText cadence="Worth $10,000+" title="Premium AI training" copy="Every training and course we run, current and upcoming, for you and your team." />
    </Card>
  );
}

/* ─── Card 2: Tools ─── */
function ToolsCard({ cardIdx, isOn }) {
  return (
    <Card cardIdx={cardIdx} style={{ gridColumn: "span 4" }}>
      <Stage glowColor="rgba(196,246,74,.22)">
        <div style={{ position: "relative" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(3, auto)",
            gap: "16px 20px",
          }}>
            {TOOLS.map((t, i) => {
              const delay = 200 + i * 60;
              return (
                <div key={t.name} style={{
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                  opacity: isOn ? 1 : 0,
                  transform: isOn ? "none" : "translateY(12px)",
                  transition: prefersReduced ? "none" : `opacity 400ms ${EO} ${delay}ms, transform 500ms ${EO} ${delay}ms`,
                }}>
                  <span style={{
                    position: "relative",
                    width: 56, height: 56, borderRadius: 8,
                    border: "1px solid #262626", background: "#1a1a1a",
                    overflow: "hidden",
                    display: "grid", placeItems: "center",
                  }}>
                    {t.img ? (
                      <img src={t.img} alt={t.name} style={{
                        position: "absolute",
                        inset: t.pad,
                        width: `calc(100% - ${t.pad} - ${t.pad})`,
                        height: `calc(100% - ${t.pad} - ${t.pad})`,
                        objectFit: "contain",
                      }} />
                    ) : (
                      <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" style={{ width: 20, height: 20, color: "#fff" }}>
                        <path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/>
                      </svg>
                    )}
                  </span>
                  <span style={{ fontSize: 12, lineHeight: "133%", whiteSpace: "nowrap", color: "#cfcfcf" }}>{t.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Stage>
      <CardText cadence="Free for partners" title="Premium AI tools" copy="Perplexity, HeyGen, Fireflies, Bolt, Vapi and more, with new tools added regularly." />
    </Card>
  );
}

/* ─── Card 3: Manager ─── */
function ManagerCard({ cardIdx, isOn, hooks }) {
  return (
    <Card cardIdx={cardIdx} style={{ gridColumn: "span 4" }}>
      <Stage style={{
        background: "#0c0c0c",
        border: "1px solid rgba(255,255,255,.05)",
        alignItems: "flex-start",
        justifyContent: "center",
      }}>
        {/* Green top glow */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "radial-gradient(ellipse 55% 50% at 50% 0%, rgba(196,246,74,.18), rgba(196,246,74,0) 70%)",
        }} />

        {/* Content panel */}
        <div style={{
          width: 300, marginTop: 22,
          display: "flex", flexDirection: "column", alignItems: "center",
          color: "#f5f5f5", position: "relative", zIndex: 1,
          opacity: isOn ? 1 : 0,
          transform: isOn ? "translateY(0)" : "translateY(14px)",
          filter: isOn ? "none" : "blur(4px)",
          transition: prefersReduced ? "none" : `opacity 600ms ${EO} 260ms, transform 800ms ${EO} 260ms, filter 600ms ${EO} 260ms`,
        }}>
          {/* Manager mark */}
          <span style={{
            display: "grid", placeItems: "center",
            width: 36, height: 36, borderRadius: "50%",
            background: "#c4f64a", color: "#0a0a0a",
            fontSize: 12, fontWeight: 600,
            boxShadow: "0 6px 20px rgba(196,246,74,.18)",
          }}>RK</span>

          {/* Completed row */}
          <div style={{
            marginTop: 16, width: "100%",
            display: "flex", alignItems: "center", gap: 8,
            height: 40, padding: "0 14px",
            borderRadius: 8, background: "#1a1a1a",
            boxShadow: "0 0 0 1px #262626, 0 12px 28px rgba(0,0,0,.4)",
            fontSize: 12, fontWeight: 500,
          }}>
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="#c4f64a" style={{ width: 14, height: 14, flexShrink: 0 }}>
              <path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/>
            </svg>
            <span>Campaign brief</span>
            <span style={{ marginLeft: "auto", color: "#9a9a9a", fontWeight: 400 }}>Shared Mon</span>
          </div>

          {/* Step card */}
          <div style={{
            marginTop: 12, width: "100%", padding: 14,
            borderRadius: 8, background: "#1a1a1a",
            border: "1px solid #262626",
            boxShadow: "0 24px 48px rgba(0,0,0,.4)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 600 }}>
              <span style={{
                display: "grid", placeItems: "center",
                width: 18, height: 18, borderRadius: "50%",
                background: "#333", color: "#fafef1", fontSize: 12, lineHeight: 1,
                transform: "scale(.85)",
              }}>2</span>
              Posting plan
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 12, marginTop: 12 }}>
              <div>
                <p style={{ fontSize: 11, letterSpacing: ".06em", color: "#9a9a9a", textTransform: "uppercase", transform: "scale(.85)", transformOrigin: "0 50%", whiteSpace: "nowrap" }}>PLATFORM</p>
                <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
                  {["YouTube", "LinkedIn", "X"].map((c) => (
                    <span key={c} style={{
                      height: 26, padding: "0 8px",
                      display: "inline-flex", alignItems: "center",
                      borderRadius: 6, fontSize: 12, cursor: "default",
                      background: c === "YouTube" ? "#1a1a1a" : "#232323",
                      boxShadow: c === "YouTube" ? "inset 0 0 0 1.5px #f5f5f5" : "none",
                      color: c === "YouTube" ? "#f5f5f5" : "#9a9a9a",
                    }}>{c}</span>
                  ))}
                </div>
              </div>
              <div>
                <p style={{ fontSize: 11, letterSpacing: ".06em", color: "#9a9a9a", textTransform: "uppercase", transform: "scale(.85)", transformOrigin: "0 50%", whiteSpace: "nowrap" }}>SLOT</p>
                <div style={{ marginTop: 4, height: 26, display: "flex", alignItems: "center", padding: "0 8px", borderRadius: 6, border: "1px solid #333", fontSize: 12, color: "#f5f5f5" }}>Sat, 9 AM</div>
              </div>
            </div>

            <p style={{ fontSize: 11, letterSpacing: ".06em", color: "#9a9a9a", textTransform: "uppercase", marginTop: 14, transform: "scale(.85)", transformOrigin: "0 50%" }}>HOOKS THAT WORKED IN YOUR NICHE</p>
            <ol style={{ listStyle: "none", marginTop: 6, display: "flex", flexDirection: "column", gap: 6 }}>
              {HOOKS.map((h, i) => (
                <li key={i} style={{
                  display: "flex", gap: 8, fontSize: 12, lineHeight: "145%", color: "#cfcfcf",
                  opacity: hooks > i ? 1 : 0,
                  transform: hooks > i ? "none" : "translateY(8px)",
                  transition: prefersReduced ? "none" : `opacity 400ms ${EO}, transform 400ms ${EO}`,
                }}>
                  <span style={{
                    display: "grid", placeItems: "center", flexShrink: 0,
                    width: 18, height: 18, borderRadius: "50%",
                    background: "#232323", color: "#9a9a9a", fontSize: 12,
                    transform: "scale(.85)",
                  }}>{i + 1}</span>
                  {h}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Stage>
      <CardText cadence="One point of contact" title="A dedicated manager" copy="One person who owns your partnership and helps it perform." />
    </Card>
  );
}

/* ─── Card 4: Analytics ─── */
function AnalyticsCard({ cardIdx, isOn, noteOn, tooltip, onBarEnter, onBarLeave, barsAnimated }) {
  return (
    <Card cardIdx={cardIdx} style={{ gridColumn: "span 6" }}>
      <Stage glowColor="rgba(196,246,74,.22)">
        <div style={{
          width: 460, padding: "18px 20px",
          borderRadius: 8, border: "1px solid #262626",
          background: "#1a1a1a",
          boxShadow: "0 24px 48px rgba(0,0,0,.4)",
          position: "relative",
          opacity: isOn ? 1 : 0,
          transform: isOn ? "none" : "translateY(14px) scale(.97)",
          filter: isOn ? "none" : "blur(4px)",
          transition: prefersReduced ? "none" : `opacity 600ms ${EO} 260ms, transform 800ms ${EO} 260ms, filter 600ms ${EO} 260ms`,
        }} className="mobile:!w-[340px]">
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <b style={{ fontSize: 16, fontWeight: 500, color: "#f5f5f5" }}>Campaign report</b>
            <span style={{ fontSize: 12, color: "#9a9a9a" }}>Last 7 days</span>
          </div>
          {/* KPIs */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 16 }}>
            {[["Reach", "1.2L"], ["Clicks", "8,450"], ["Sign-ups", "1,180"]].map(([label, val]) => (
              <div key={label}>
                <p style={{ fontSize: 12, color: "#9a9a9a" }}>{label}</p>
                <p style={{ fontSize: 24, lineHeight: "120%", fontWeight: 500, color: "#f5f5f5", marginTop: 2, fontVariantNumeric: "tabular-nums" }}>{val}</p>
              </div>
            ))}
          </div>
          {/* Bar chart */}
          <div style={{ position: "relative", marginTop: 40, height: 60, display: "flex", alignItems: "flex-end", gap: 8, borderBottom: "1px solid #262626" }}>
            {/* Tooltip */}
            {tooltip && (
              <div style={{
                position: "absolute", bottom: "calc(100% + 6px)",
                left: tooltip.left, transform: "translateX(-50%)",
                padding: "6px 10px", borderRadius: 8,
                background: "#2a2a2a", color: "#fafef1",
                fontSize: 12, lineHeight: "130%", whiteSpace: "nowrap",
                pointerEvents: "none", zIndex: 10,
              }}>
                <b style={{ fontWeight: 600 }}>{tooltip.v}</b> sign-ups, {tooltip.d}
              </div>
            )}
            {BARS.map((b, i) => (
              <div
                key={b.d}
                data-d={b.d} data-v={b.v}
                onMouseEnter={(e) => onBarEnter(b, e.currentTarget)}
                onMouseLeave={onBarLeave}
                style={{
                  flex: 1,
                  height: `${b.pct}%`,
                  borderRadius: "4px 4px 0 0",
                  background: tooltip?.d === b.d ? (b.peak ? "#c4f64a" : "rgba(255,255,255,.72)")
                    : b.peak ? "#c4f64a" : "#2a2a2a",
                  transformOrigin: "bottom",
                  transform: isOn ? "scaleY(1)" : "scaleY(.05)",
                  transition: prefersReduced ? "none"
                    : isOn && !barsAnimated
                      ? `transform 900ms ${EO} ${i * 60}ms, background-color 150ms ease`
                      : "background-color 150ms ease",
                  cursor: "crosshair",
                }}
              />
            ))}
          </div>
          {/* Note */}
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            marginTop: 14, padding: "8px 12px",
            borderRadius: 8, background: "#141414", border: "1px solid #262626",
            opacity: noteOn ? 1 : 0,
            transform: noteOn ? "none" : "translateY(8px)",
            transition: prefersReduced ? "none" : `opacity 400ms ${EO}, transform 400ms ${EO}`,
          }}>
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="#c4f64a" style={{ width: 16, height: 16, flexShrink: 0 }}>
              <path d="M240,56v64a8,8,0,0,1-16,0V75.31l-82.34,82.35a8,8,0,0,1-11.32,0L96,123.31,29.66,189.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0L136,140.69,212.69,64H168a8,8,0,0,1,0-16h64A8,8,0,0,1,240,56Z"/>
            </svg>
            <span style={{ fontSize: 12, color: "#9a9a9a" }}>Our note: your Saturday post drove 40% of sign-ups. Post again Saturday morning.</span>
          </div>
        </div>
      </Stage>
      <CardText cadence="After every campaign" title="Performance analytics" copy="Clear reporting on how your campaigns perform, with our input on what to improve." />
    </Card>
  );
}

/* ─── Main export ─── */
export function Benefits() {
  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  // per-card "on" state for one-shot plays
  const [on, setOn] = useState([false, false, false, false]);
  const [hooks, setHooks] = useState(0);
  const [noteOn, setNoteOn] = useState(false);
  const [barsAnimated, setBarsAnimated] = useState(false);
  const [tooltip, setTooltip] = useState(null);
  const isMobile = typeof window !== "undefined" && window.innerWidth < 900;
  const cardObservers = useRef([]);

  // Header reveal
  useEffect(() => {
    if (prefersReduced) { setRevealed(true); return; }
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setRevealed(true); io.disconnect(); }
    }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Card entry animation via CSS class toggling
  useEffect(() => {
    if (!revealed) return;
    const cards = sectionRef.current?.querySelectorAll(".benefit-card");
    if (!cards) return;
    cards.forEach((card, i) => {
      setTimeout(() => {
        card.style.opacity = "1";
        card.style.transform = "none";
        card.style.transition = prefersReduced
          ? "none"
          : `opacity 700ms ${EO} ${i * 110}ms, transform 900ms ${EO} ${i * 110}ms, border-color 300ms ease`;
      }, prefersReduced ? 0 : i * 110);
    });
  }, [revealed]);

  // Per-card IntersectionObserver for one-shot plays
  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll(".benefit-card");
    if (!cards) return;

    const observers = [];
    cards.forEach((card, i) => {
      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setOn(prev => { const n = [...prev]; n[i] = true; return n; });
          io.disconnect();

          if (i === 2) {
            // Manager hooks stagger
            const t1 = setTimeout(() => setHooks(1), prefersReduced ? 0 : 1500);
            const t2 = setTimeout(() => setHooks(2), prefersReduced ? 0 : 1900);
          }
          if (i === 3) {
            // Analytics note
            const t = setTimeout(() => {
              setNoteOn(true);
              setTimeout(() => setBarsAnimated(true), prefersReduced ? 0 : 1400);
            }, prefersReduced ? 0 : 1500);
          }
        }
      }, { threshold: 0.4 });
      io.observe(card);
      observers.push(io);
    });

    return () => observers.forEach(io => io.disconnect());
  }, [revealed]);

  const handleBarEnter = (bar, el) => {
    if (!barsAnimated) return;
    const rect = el.parentElement.getBoundingClientRect();
    const barRect = el.getBoundingClientRect();
    setTooltip({ d: bar.d, v: bar.v, left: barRect.left - rect.left + barRect.width / 2 });
  };
  const handleBarLeave = () => setTooltip(null);

  const hdr = (delay) => ({
    opacity: revealed ? 1 : 0,
    transform: revealed ? "none" : "translateY(24px)",
    transition: prefersReduced ? "none" : `opacity 600ms ${EO} ${delay}ms, transform 800ms ${EO} ${delay}ms`,
  });

  return (
    <section
      ref={sectionRef}
      style={{ background: "#0a0a0a", padding: "120px 0", fontFamily: "'Fira Sans', sans-serif", color: "#fafef1" }}
      className="mobile:!py-16"
    >
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 36px" }} className="mobile:!px-6">
        <div style={{ margin: "0 calc((100% - 396px) / 12 + 36px)" }} className="mobile:!mx-0">

          {/* Header */}
          <header style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 56, fontFeatureSettings: '"salt" 1' }} className="mobile:!mb-8">
            <p style={{ fontSize: 16, lineHeight: "160%", letterSpacing: "1.75px", textTransform: "uppercase", margin: 0, ...hdr(0) }}>
              {COPY.eyebrow}
            </p>
            <h2 style={{ fontSize: 40, lineHeight: "120%", fontWeight: 500, margin: 0, ...hdr(80) }} className="mobile:!text-[28px]">
              {COPY.title}
            </h2>
            <p style={{ fontSize: 16, lineHeight: "150%", color: "rgba(255,255,253,.52)", margin: 0, ...hdr(160) }} className="mobile:!leading-[140%]">
              {COPY.sub}
            </p>
          </header>

          {/* Card grid */}
          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(10, minmax(0, 1fr))", gap: 36 }}
            className="mobile:!flex mobile:!flex-col mobile:!gap-4"
          >
            <TrainingCard cardIdx={0} isOn={on[0]} isMobile={isMobile} />
            <ToolsCard cardIdx={1} isOn={on[1]} />
            <ManagerCard cardIdx={2} isOn={on[2]} hooks={hooks} />
            <AnalyticsCard
              cardIdx={3}
              isOn={on[3]}
              noteOn={noteOn}
              barsAnimated={barsAnimated}
              tooltip={tooltip}
              onBarEnter={handleBarEnter}
              onBarLeave={handleBarLeave}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
