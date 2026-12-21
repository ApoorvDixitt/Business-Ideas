import { useEffect, useRef, useState } from "react";
import { installUnlockListeners, playTick } from "../../../lib/v4/sound";

const IC_USER      = "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z";
const IC_BUILDINGS = "M240,208H224V96a16,16,0,0,0-16-16H144V32a16,16,0,0,0-24.88-13.32L39.12,72A16,16,0,0,0,32,85.34V208H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM208,96V208H144V96ZM48,85.34,128,32V208H48ZM112,112v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm-32,0v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm0,56v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Zm32,0v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Z";
const IC_CIRCLE    = "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z";
const IC_CHECK     = "M2.5 6.2 5 8.6l4.5-5";

const STEPS = [
  { label: "Apply",   move: "YOUR MOVE",  you: "Share your details and your content channels.",           us: "Read every application." },
  { label: "Review",  move: "OUR MOVE",   you: "Nothing to do.",                                          us: "Check audience fit and reply within 24–48 hours." },
  { label: "Plan",    move: "TOGETHER",   you: "One call with your partnership manager.",                 us: "Shape the model, format and timing with you." },
  { label: "Go live", move: "TOGETHER",   you: "Post in your own style.",                                 us: "Send custom assets and track every sign‑up." },
];

const INPUTS = [
  { label: "Channel",  value: "@yourchannel" },
  { label: "Platform", value: "YouTube, LinkedIn" },
  { label: "Audience", value: "Tech and AI professionals" },
];
const TOTAL_CHARS = INPUTS.reduce((a, e) => a + e.value.length, 0);

const REVIEW_ROWS = [
  { label: "Audience fit",   at: 0.20 },
  { label: "Content style",  at: 0.45 },
  { label: "Platform reach", at: 0.70 },
];

const PLAN_ROWS = [
  { k: "Model",  v: "Flat fee",    at: 0.18 },
  { k: "Format", v: "Integration", at: 0.42 },
  { k: "Timing", v: "Your call",   at: 0.66 },
];

const TICK_PCTS = [12.5, 25, 37.5, 50, 62.5, 75, 87.5];
const NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
const EO = "cubic-bezier(.23,1,.32,1)";

const STYLES = `
.hiw-ct{position:absolute;inset:0;opacity:0;filter:blur(4px);transform:translateY(8px);transition:opacity .4s ${EO},filter .4s ${EO},transform .5s ${EO};pointer-events:none}
.hiw-ct.on{opacity:1;filter:none;transform:none;pointer-events:auto}
.hiw-ct.on .hiw-row-item{animation:hiw-rise .5s ${EO} both}
.hiw-ct.on .hiw-row-item+.hiw-row-item{animation-delay:.07s}
@keyframes hiw-rise{from{opacity:0;transform:translateY(8px)}}
.hiw-lay{position:absolute;inset:0;padding:16px;opacity:0;transform:translateY(14px);filter:blur(4px);transition:opacity .45s ${EO},transform .55s ${EO},filter .45s ${EO};pointer-events:none}
.hiw-lay.on{opacity:1;transform:none;filter:none;pointer-events:auto}
.hiw-lay.gone{transform:translateY(-14px)}
.hiw-in{height:36px;border-radius:8px;border:1px solid #2c2c2c;background:#141414;display:flex;align-items:center;padding:0 12px;font-size:16px;transition:border-color .25s ease;overflow:hidden;color:#fafef1}
.hiw-in.typing{border-color:rgba(250,254,241,.32)}
.hiw-cur{width:1px;height:16px;background:#fafef1;margin-left:1px;opacity:0}
.hiw-in.typing .hiw-cur{opacity:1;animation:hiw-blink .9s steps(1) infinite}
@keyframes hiw-blink{50%{opacity:0}}
.hiw-chk-row{display:flex;align-items:center;justify-content:space-between;height:44px;padding:0 12px;border-radius:8px;background:#141414;border:1px solid #232323;font-size:16px;opacity:.36;transition:opacity .3s ease}
.hiw-chk-row.on{opacity:1}
.hiw-chk-row .hiw-lab{display:flex;align-items:center;gap:10px;color:#fafef1}
.hiw-ck{width:20px;height:20px;border-radius:6px;border:1px solid #3a3a3a;display:grid;place-items:center;flex:none;transition:background .25s ease,border-color .25s ease}
.hiw-ck svg{width:12px;height:12px;opacity:0;transform:scale(.5);transition:opacity .2s ease,transform .35s ${EO}}
.hiw-chk-row.on .hiw-ck{background:#fafef1;border-color:#fafef1}
.hiw-chk-row.on .hiw-ck svg{opacity:1;transform:scale(1)}
.hiw-plan-row{display:flex;align-items:center;justify-content:space-between;height:44px;padding:0 12px;border-radius:8px;background:#141414;border:1px solid #232323;font-size:16px;color:#fafef1;opacity:.36;transition:opacity .3s ease}
.hiw-plan-row.on{opacity:1}
.hiw-plan-val{opacity:0;transform:translateX(8px);transition:opacity .3s ease,transform .4s ${EO}}
.hiw-plan-row.on .hiw-plan-val{opacity:1;transform:none}
.hiw-pill span{grid-area:1/1;display:flex;align-items:center;justify-content:center;gap:6px;padding:0 10px;white-space:nowrap;transition:opacity .25s ease,transform .4s ${EO}}
.hiw-pill span:not(.on){opacity:0;transform:translateY(10px)}
.hiw-pill span.up{transform:translateY(-10px)}
.hiw-pill[data-k="2"],.hiw-pill[data-k="3"]{background:#f4f4f0!important;border-color:#f4f4f0!important;color:#141414!important}
.hiw-pill[data-k="4"]{background:rgba(196,246,74,.14)!important;border-color:rgba(196,246,74,.4)!important;color:#c4f64a!important}
.hiw-dot{width:6px;height:6px;border-radius:50%;background:currentColor;animation:hiw-dot 1.2s ease-in-out infinite}
@keyframes hiw-dot{50%{opacity:.25}}
.hiw-thumb{height:104px;border-radius:8px;overflow:hidden;background:radial-gradient(80% 70% at 30% 20%,#3a4a2a,#151a12 70%);transform:scale(.9);opacity:0;transition:transform .6s ${EO},opacity .4s ease;position:relative}
.hiw-thumb::after{content:"";position:absolute;left:50%;top:50%;width:28px;height:28px;translate:-50% -50%;border-radius:50%;background:rgba(255,255,255,.9) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M9 7l8 5-8 5z' fill='%23141414'/%3E%3C/svg%3E") center/16px no-repeat}
.hiw-lay.on .hiw-thumb{transform:scale(1);opacity:1}
.hiw-pan{position:relative;background:#1a1a1a;border:1px solid #262626;border-radius:12px;box-shadow:0 1px 0 rgba(255,255,255,.05) inset,0 40px 80px rgba(0,0,0,.55)}
.hiw-pan.pop{animation:hiw-pop .6s ${EO}}
@keyframes hiw-pop{35%{transform:scale(1.025)}}
.hiw-flash{position:absolute;inset:0;z-index:1;opacity:0;pointer-events:none;background:radial-gradient(50% 60% at 70% 70%,rgba(196,246,74,.26),rgba(0,0,0,0) 70%)}
.hiw-flash.go{animation:hiw-flash 1.1s ${EO}}
@keyframes hiw-flash{18%{opacity:1}100%{opacity:0}}
`;

function Seg({ label, fillRef, mob }) {
  return (
    <div style={{
      position: "relative", flex: 1, height: "100%",
      borderRadius: 4, overflow: "hidden",
      background: "rgba(255,255,255,.04)", cursor: "pointer",
    }}>
      <span style={{
        position: "absolute", top: "50%", left: mob ? 8 : 12,
        transform: "translateY(-50%)",
        fontSize: mob ? 12 : 13, fontWeight: 500, whiteSpace: "nowrap",
        color: "rgba(250,254,241,.55)", pointerEvents: "none",
      }}>{label}</span>
      <span style={{ position: "absolute", inset: "auto 0 0 0", height: 6, pointerEvents: "none" }}>
        {TICK_PCTS.map(p => (
          <i key={p} style={{ position: "absolute", bottom: 0, width: 1, height: 6, background: "rgba(255,255,255,.14)", left: `${p}%` }} />
        ))}
      </span>
      <span ref={fillRef} style={{
        position: "absolute", inset: 0,
        background: "#c4f64a",
        clipPath: "inset(0 100% 0 0)",
        transition: `clip-path 400ms ${EO}`,
        pointerEvents: "none",
      }}>
        <span style={{
          position: "absolute", top: "50%", left: mob ? 8 : 12,
          transform: "translateY(-50%)",
          fontSize: mob ? 12 : 13, fontWeight: 500, whiteSpace: "nowrap",
          color: "#000",
        }}>{label}</span>
        <span style={{ position: "absolute", inset: "auto 0 0 0", height: 6 }}>
          {TICK_PCTS.map(p => (
            <i key={p} style={{ position: "absolute", bottom: 0, width: 1, height: 6, background: "rgba(0,0,0,.18)", left: `${p}%` }} />
          ))}
        </span>
      </span>
    </div>
  );
}

export function HowItWorks() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < 900
  );
  const [step, setStep] = useState(0);
  const prevStep = useRef(-1);

  const flashRef     = useRef(null);
  const countRef     = useRef(null);
  const panRef       = useRef(null);
  const ctRefs       = useRef([]);
  const layRefs      = useRef([]);
  const pillRef      = useRef(null);
  const pillSpans    = useRef([]);
  const inpRefs      = useRef([]);
  const txRefs       = useRef([]);
  const chkRowRefs   = useRef([]);
  const planRowRefs  = useRef([]);
  const spRef        = useRef(null);
  const spLen        = useRef(0);
  const fillRefs     = useRef([null, null, null, null]);

  useEffect(() => {
    const cleanup = installUnlockListeners();
    return cleanup;
  }, []);

  useEffect(() => {
    const upd = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener("resize", upd);
    return () => window.removeEventListener("resize", upd);
  }, []);

  // Init sparkline dash
  useEffect(() => {
    const sp = spRef.current;
    if (!sp) return;
    const len = sp.getTotalLength();
    spLen.current = len;
    sp.style.strokeDasharray = len;
    sp.style.strokeDashoffset = len;
  }, []);

  // Fill bar
  useEffect(() => {
    fillRefs.current.forEach((f, i) => {
      if (!f) return;
      f.style.clipPath = i <= step ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)";
    });
  }, [step]);

  // Step content, panel pop, sounds, pill
  useEffect(() => {
    const prev = prevStep.current;

    if (prev !== -1) playTick(false);
    if (prev !== -1 && panRef.current) {
      panRef.current.classList.remove("pop");
      void panRef.current.offsetWidth;
      panRef.current.classList.add("pop");
    }
    if (step === 3 && prev === 2 && flashRef.current) {
      flashRef.current.classList.remove("go");
      void flashRef.current.offsetWidth;
      flashRef.current.classList.add("go");
    }

    ctRefs.current.forEach((c, i) => c && c.classList.toggle("on", i === step));
    layRefs.current.forEach((l, i) => {
      if (!l) return;
      l.classList.toggle("on",   i === step);
      l.classList.toggle("gone", i < step);
    });

    if (countRef.current) countRef.current.textContent = `Step ${step + 1} of 4`;

    // step 0→k=0, step 1→k=1, step 2→k=2, step 3→k=4 (Live)
    const pillK = step === 3 ? 4 : step;
    pillSpans.current.forEach((sp, i) => {
      if (!sp) return;
      sp.classList.toggle("on", i === pillK);
      sp.classList.toggle("up", i < pillK);
    });
    if (pillRef.current) pillRef.current.dataset.k = pillK;

    prevStep.current = step;
  }, [step]);

  // Typing animation (step 0)
  useEffect(() => {
    if (step !== 0) {
      inpRefs.current.forEach((inp, idx) => {
        if (!inp) return;
        if (txRefs.current[idx]) txRefs.current[idx].textContent = INPUTS[idx].value;
        inp.classList.remove("typing");
      });
      return;
    }
    inpRefs.current.forEach((inp, idx) => {
      if (!inp) return;
      if (txRefs.current[idx]) txRefs.current[idx].textContent = "";
      inp.classList.add("typing");
    });
    let charCount = 0;
    const intervalMs = 1200 / TOTAL_CHARS;
    const timer = setInterval(() => {
      charCount++;
      let left = charCount;
      inpRefs.current.forEach((inp, idx) => {
        if (!inp) return;
        const full = INPUTS[idx].value;
        const n = Math.max(0, Math.min(full.length, left));
        left -= full.length;
        if (txRefs.current[idx]) txRefs.current[idx].textContent = full.slice(0, n);
        inp.classList.toggle("typing", n > 0 && n < full.length);
      });
      if (charCount >= TOTAL_CHARS) clearInterval(timer);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [step]);

  // Check rows (step 1)
  useEffect(() => {
    const timers = [];
    chkRowRefs.current.forEach((row, i) => {
      if (!row) return;
      if (step > 1) { row.classList.add("on"); return; }
      if (step < 1) { row.classList.remove("on"); return; }
      row.classList.remove("on");
      timers.push(setTimeout(() => row.classList.add("on"), REVIEW_ROWS[i].at * 900));
    });
    return () => timers.forEach(clearTimeout);
  }, [step]);

  // Plan rows (step 2)
  useEffect(() => {
    const timers = [];
    planRowRefs.current.forEach((row, i) => {
      if (!row) return;
      if (step > 2) { row.classList.add("on"); return; }
      if (step < 2) { row.classList.remove("on"); return; }
      row.classList.remove("on");
      timers.push(setTimeout(() => row.classList.add("on"), PLAN_ROWS[i].at * 900));
    });
    return () => timers.forEach(clearTimeout);
  }, [step]);

  // Sparkline animation (step 3)
  useEffect(() => {
    const sp = spRef.current;
    if (!sp) return;
    if (step !== 3) {
      sp.style.strokeDashoffset = spLen.current;
      return;
    }
    let start = null;
    let rafId;
    const duration = 900;
    const animate = (ts) => {
      if (!start) start = ts;
      const progress = Math.min(1, (ts - start) / duration);
      sp.style.strokeDashoffset = spLen.current * (1 - progress);
      if (progress < 1) rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [step]);

  const mob = isMobile;

  return (
    <>
      <style>{STYLES}</style>

      {mob && (
        <header style={{
          display: "flex", flexDirection: "column", gap: 8,
          padding: "16px 24px", background: "#08090a",
          fontFeatureSettings: '"salt" 1', fontFamily: "'Fira Sans', sans-serif",
        }}>
          <p style={{ fontSize: 12, lineHeight: "160%", letterSpacing: "1.5px", textTransform: "uppercase", color: "#fafef1" }}>How it works</p>
          <h2 style={{ fontSize: 28, lineHeight: "120%", fontWeight: 500, color: "#fafef1" }}>Four steps to go live</h2>
          <p style={{ fontSize: 16, lineHeight: "140%", color: "rgba(250,254,241,.52)" }}>You share your channels. We handle the review, the plan and the creatives.</p>
        </header>
      )}

      <section
        style={{
          background: "#08090a",
          padding: mob ? "0 24px 48px" : "80px 36px",
          fontFamily: "'Fira Sans', sans-serif",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        <div style={{ width: "100%", maxWidth: mob ? "100%" : 1134, margin: "0 auto" }}>

          {!mob && (
            <header style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 56, fontFeatureSettings: '"salt" 1' }}>
              <p style={{ fontSize: 16, lineHeight: "160%", letterSpacing: "1.75px", textTransform: "uppercase", color: "#fafef1" }}>How it works</p>
              <h2 style={{ fontSize: 40, lineHeight: "120%", fontWeight: 500, color: "#fafef1" }}>Four steps to go live</h2>
              <p style={{ fontSize: 16, lineHeight: "150%", color: "rgba(250,254,241,.52)" }}>You share your channels. We handle the review, the plan and the creatives.</p>
            </header>
          )}

          {/* Card */}
          <div
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") setStep(s => Math.min(STEPS.length - 1, s + 1));
              if (e.key === "ArrowLeft")  setStep(s => Math.max(0, s - 1));
            }}
            style={{
              position: "relative", isolation: "isolate",
              height: mob ? "auto" : 520,
              borderRadius: 12,
              overflow: mob ? "visible" : "hidden",
              color: "#fafef1", background: "#0c0d0f",
              outline: "none",
              ...(mob ? { display: "flex", flexDirection: "column", gap: 0 } : {}),
            }}
          >
            {/* Bg radials */}
            <div style={{
              position: "absolute", inset: 0, zIndex: -1, borderRadius: 12,
              background: "radial-gradient(70% 90% at 18% 10%,rgba(56,48,92,.55),rgba(0,0,0,0) 60%), radial-gradient(60% 80% at 85% 0%,rgba(52,92,120,.45),rgba(0,0,0,0) 60%), #0c0d0f",
            }} />
            <div style={{
              position: "absolute", left: "62%", bottom: "-55%",
              width: "90%", aspectRatio: "1", translate: "-50% 0",
              borderRadius: "50%", zIndex: -1,
              background: "radial-gradient(closest-side,rgba(196,246,74,.30),rgba(120,190,90,.10) 45%,rgba(0,0,0,0) 72%)",
              opacity: 0.2,
            }} />
            <div className="hiw-flash" ref={flashRef} />
            <div style={{
              position: "absolute", inset: 0, zIndex: -1, borderRadius: 12,
              opacity: 0.2, mixBlendMode: "soft-light",
              backgroundImage: NOISE,
            }} />

            {/* Meter */}
            <div style={{
              ...(mob ? {} : { position: "absolute", top: 64, left: 60, right: 60, height: 56 }),
              display: "flex", alignItems: "center",
              flexWrap: mob ? "wrap" : "nowrap",
              gap: 6, rowGap: mob ? 6 : 0,
              padding: 6,
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,.08)",
              background: "rgba(14,12,20,.55)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              ...(mob ? { margin: "12px 0 0" } : {}),
            }}>
              <p ref={countRef} style={{
                flex: mob ? "1" : "none",
                width: mob ? "auto" : 112,
                paddingLeft: mob ? 6 : 12,
                fontSize: mob ? 14 : 16,
                fontWeight: 500,
                whiteSpace: "nowrap",
                lineHeight: mob ? "28px" : undefined,
                color: "#fafef1",
              }}>Step 1 of 4</p>
              {mob && <span style={{ flex: "none", width: 6 }} />}
              <div style={{
                flex: 1,
                order: mob ? 3 : undefined,
                flexBasis: mob ? "100%" : undefined,
                display: "flex", gap: 2,
                height: mob ? 44 : "100%",
                minWidth: 0,
              }}>
                {STEPS.map((s, i) => (
                  <div key={s.label} onClick={() => setStep(i)} style={{ flex: 1 }}>
                    <Seg label={s.label} fillRef={el => fillRefs.current[i] = el} mob={mob} />
                  </div>
                ))}
              </div>
              <span style={{ flex: "none", width: mob ? 0 : 6 }} />
            </div>

            {/* Body */}
            <div style={{
              ...(mob ? { padding: "14px 0 16px" } : {
                position: "absolute", top: 120, bottom: 0, left: 60, right: 60,
              }),
              display: mob ? "flex" : "grid",
              flexDirection: mob ? "column" : undefined,
              alignItems: mob ? "stretch" : "center",
              gridTemplateColumns: mob ? undefined : "1fr 440px",
              columnGap: mob ? undefined : 48,
              gap: mob ? 16 : undefined,
            }}>

              {/* Left: step text */}
              <div style={{
                position: "relative",
                height: mob ? 230 : 240,
                order: mob ? 2 : undefined,
                flex: "none",
                margin: mob ? "0 4px" : undefined,
              }}>
                {STEPS.map((s, i) => (
                  <div
                    key={s.label}
                    ref={el => ctRefs.current[i] = el}
                    className={`hiw-ct${i === 0 ? " on" : ""}`}
                  >
                    <p style={{ fontSize: 12, lineHeight: "150%", fontWeight: 500, letterSpacing: "0.2px", color: "#fafef1" }}>{s.move}</p>
                    <h3 style={{ marginTop: mob ? 4 : 8, fontSize: mob ? 20 : 24, lineHeight: "130%", fontWeight: 500, color: "#fafef1" }}>{s.label}</h3>
                    <ul style={{ listStyle: "none", marginTop: mob ? 12 : 24, borderTop: "1px solid rgba(255,255,255,.08)" }}>
                      {[
                        { icon: IC_USER,      name: "You",      line: s.you },
                        { icon: IC_BUILDINGS, name: "Outskill", line: s.us  },
                      ].map(r => (
                        <li key={r.name} className="hiw-row-item" style={{
                          display: "flex", gap: mob ? 12 : 16,
                          padding: mob ? "10px 0" : "16px 0",
                          borderBottom: "1px solid rgba(255,255,255,.08)",
                        }}>
                          <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"
                            style={{ width: 20, height: 20, flex: "none", marginTop: 2, color: "#fff" }}>
                            <path d={r.icon} />
                          </svg>
                          <div>
                            <b style={{ display: "block", fontSize: mob ? 14 : 16, lineHeight: "140%", fontWeight: 500, color: "#fafef1" }}>{r.name}</b>
                            <span style={{ display: "block", marginTop: 4, fontSize: 12, lineHeight: "150%", color: "rgba(255,255,255,.44)" }}>{r.line}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Right: panel */}
              <div ref={panRef} className="hiw-pan" aria-hidden="true"
                style={{ order: mob ? 1 : undefined, width: mob ? "100%" : undefined }}>

                {/* Panel header */}
                <div style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  gap: 12, padding: mob ? "10px 12px" : "14px 16px",
                  borderBottom: "1px solid #262626",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12, lineHeight: "150%" }}>
                    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"
                      style={{ width: 20, height: 20, color: "#fff", flexShrink: 0 }}>
                      <path d={IC_CIRCLE} />
                    </svg>
                    <span>
                      <b style={{ display: "block", fontWeight: 500, fontSize: 16, lineHeight: "130%", color: "#fafef1" }}>Partnership</b>
                      <i style={{ fontStyle: "normal", color: "rgba(250,254,241,.48)" }}>@yourchannel</i>
                    </span>
                  </div>
                  <div
                    ref={pillRef}
                    className="hiw-pill"
                    data-k="0"
                    style={{
                      height: 24, minWidth: 96, borderRadius: 999,
                      border: "1px solid #333", background: "#222",
                      fontSize: 12, fontWeight: 500,
                      color: "rgba(250,254,241,.72)",
                      display: "grid", overflow: "hidden",
                      transition: "background .35s ease,border-color .35s ease,color .35s ease",
                    }}
                  >
                    {["Draft", "In review", "Approved", "Plan ready", "Live"].map((lbl, i) => (
                      <span key={lbl} ref={el => pillSpans.current[i] = el} className={i === 0 ? "on" : ""}>
                        {lbl === "Live" && <i className="hiw-dot" />}
                        {lbl}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Panel body */}
                <div style={{ position: "relative", height: mob ? 204 : 232 }}>

                  {/* Layer 0: Apply form */}
                  <div ref={el => layRefs.current[0] = el} className="hiw-lay on" data-l="0"
                    style={{ position: "absolute", inset: 0, padding: mob ? 12 : 16, display: "flex", flexDirection: "column", gap: 0 }}>
                    {INPUTS.map((inp, i) => (
                      <div key={inp.label} style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: i < INPUTS.length - 1 ? (mob ? 8 : 10) : 0 }}>
                        <label style={{ fontSize: 12, lineHeight: "150%", color: "rgba(250,254,241,.48)" }}>{inp.label}</label>
                        <div ref={el => inpRefs.current[i] = el} className="hiw-in"
                          style={{ height: mob ? 32 : 36, fontSize: mob ? 14 : 16 }}>
                          <span ref={el => txRefs.current[i] = el} />
                          <i className="hiw-cur" />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Layer 1: Review checks */}
                  <div ref={el => layRefs.current[1] = el} className="hiw-lay" data-l="1"
                    style={{ position: "absolute", inset: 0, padding: mob ? 12 : 16 }}>
                    {REVIEW_ROWS.map((row, i) => (
                      <div key={row.label}
                        ref={el => chkRowRefs.current[i] = el}
                        className="hiw-chk-row"
                        style={{ height: mob ? 40 : 44, fontSize: mob ? 14 : 16, marginBottom: i < REVIEW_ROWS.length - 1 ? 8 : 0 }}
                      >
                        <span className="hiw-lab">
                          <i className="hiw-ck">
                            <svg viewBox="0 0 12 12" fill="none">
                              <path d={IC_CHECK} stroke="#141414" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </i>
                          {row.label}
                        </span>
                      </div>
                    ))}
                    <p style={{ marginTop: 12, fontSize: 12, lineHeight: "150%", color: "rgba(250,254,241,.48)" }}>Reply within 24–48 hours</p>
                  </div>

                  {/* Layer 2: Plan rows */}
                  <div ref={el => layRefs.current[2] = el} className="hiw-lay" data-l="2"
                    style={{ position: "absolute", inset: 0, padding: mob ? 12 : 16 }}>
                    {PLAN_ROWS.map((row, i) => (
                      <div key={row.k}
                        ref={el => planRowRefs.current[i] = el}
                        className="hiw-plan-row"
                        style={{ height: mob ? 40 : 44, marginBottom: i < PLAN_ROWS.length - 1 ? 8 : 0 }}
                      >
                        <span style={{ color: "rgba(250,254,241,.48)", fontSize: 12 }}>{row.k}</span>
                        <span className="hiw-plan-val">{row.v}</span>
                      </div>
                    ))}
                    <p style={{ marginTop: 12, fontSize: 12, lineHeight: "150%", color: "rgba(250,254,241,.48)" }}>Planned with your partnership manager</p>
                  </div>

                  {/* Layer 3: Go live */}
                  <div ref={el => layRefs.current[3] = el} className="hiw-lay" data-l="3"
                    style={{ position: "absolute", inset: 0, padding: mob ? 12 : 16 }}>
                    <div style={{ display: "grid", gridTemplateColumns: mob ? "84px 1fr" : "104px 1fr", gap: mob ? 10 : 12 }}>
                      <div className="hiw-thumb" style={{ height: mob ? 84 : 104 }} />
                      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", fontSize: 12, lineHeight: "150%", color: "rgba(250,254,241,.48)" }}>
                        <div>
                          <b style={{ display: "block", fontSize: mob ? 14 : 16, lineHeight: "130%", fontWeight: 500, color: "#fafef1", marginBottom: 4 }}>Your integration</b>
                          Custom assets from Outskill
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 28, padding: "0 10px", borderRadius: 6, background: "#141414", border: "1px solid #232323", color: "#fafef1" }}>
                          <span>outskill.com/p/you</span>
                          {!mob && <em style={{ fontStyle: "normal", color: "rgba(250,254,241,.48)" }}>Tracking</em>}
                        </div>
                      </div>
                    </div>
                    <div style={{ marginTop: 12, height: mob ? 68 : 76, borderRadius: 8, background: "#141414", border: "1px solid #232323", padding: "10px 12px", position: "relative" }}>
                      <p style={{ fontSize: 12, lineHeight: "150%", color: "rgba(250,254,241,.48)" }}>Sign-ups from your link</p>
                      <svg viewBox="0 0 320 40" preserveAspectRatio="none"
                        style={{ position: "absolute", left: 12, bottom: 10, width: "calc(100% - 24px)", height: 40, overflow: "visible" }}>
                        <path
                          ref={spRef}
                          d="M0 38 C30 37 50 34 80 31 S130 28 160 22 S220 15 250 9 S300 3 320 2"
                          stroke="#c4f64a" strokeWidth="2" fill="none" strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}
