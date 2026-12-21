import { useEffect, useRef, useState } from "react";
import { installUnlockListeners, playTick, playThunk } from "../../../lib/v4/sound";

const IC_USER      = "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z";
const IC_BUILDINGS = "M240,208H224V96a16,16,0,0,0-16-16H144V32a16,16,0,0,0-24.88-13.32L39.12,72A16,16,0,0,0,32,85.34V208H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM208,96V208H144V96ZM48,85.34,128,32V208H48ZM112,112v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm-32,0v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm0,56v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Zm32,0v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Z";
const IC_CHECK     = "M2.5 6.2 5 8.6l4.5-5";

const STEPS = [
  { label: "Onboarding call",   move: "TOGETHER", you: "Tell us about your organisation, your teams and what you want AI to change.", us: "Listen closely, ask the right questions and agree on the outcomes that matter." },
  { label: "Problem deep-dive", move: "TOGETHER", you: "Share a few sample workflows and give us time with key people.", us: "Map each workflow, spot the bottlenecks and find where AI saves the most time." },
  { label: "Training plan",     move: "OUR MOVE", you: "Nothing needed yet — you'll review the plan in the next step.", us: "Build the plan around your team's work, with sessions, tools and use cases for each function." },
  { label: "Plan review",       move: "TOGETHER", you: "Review the plan, suggest changes and sign off.", us: "Walk you through every session and refine it until it fits." },
  { label: "Hands-on training", move: "TOGETHER", you: "Learns.", us: "Train your teams in person, on dates that suit you, and measure what changes." },
];

const INPUTS = [
  { label: "Organisation", value: "Acme Corp" },
  { label: "Team size",    value: "120 people" },
  { label: "Focus areas",  value: "Sales, Marketing, Ops" },
];
const TOTAL_CHARS = INPUTS.reduce((a, e) => a + e.value.length, 0);

const REVIEW_ROWS = [
  { label: "Sales workflows",      at: 0.20 },
  { label: "Marketing workflows",  at: 0.48 },
  { label: "Operations workflows", at: 0.75 },
];

const PLAN_ROWS = [
  { k: "Teams",    v: "3 cohorts",      at: 0.18 },
  { k: "Tools",    v: "12 AI tools",    at: 0.42 },
  { k: "Sessions", v: "8 modules", at: 0.66 },
];

const TICK_PCTS = [12.5, 25, 37.5, 50, 62.5, 75, 87.5];
const NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
const EO = "cubic-bezier(.23,1,.32,1)";

const STYLES = `
.bhiw-ct{position:absolute;inset:0;opacity:0;filter:blur(4px);transform:translateY(8px);transition:opacity .4s ${EO},filter .4s ${EO},transform .5s ${EO};pointer-events:none}
.bhiw-ct.on{opacity:1;filter:none;transform:none;pointer-events:auto}
.bhiw-ct.on .bhiw-row-item{animation:bhiw-rise .5s ${EO} both}
.bhiw-ct.on .bhiw-row-item+.bhiw-row-item{animation-delay:.07s}
@keyframes bhiw-rise{from{opacity:0;transform:translateY(8px)}}
.bhiw-lay{position:absolute;inset:0;opacity:0;transform:translateY(14px);filter:blur(4px);transition:opacity .45s ${EO},transform .55s ${EO},filter .45s ${EO};pointer-events:none}
.bhiw-lay.on{opacity:1;transform:none;filter:none;pointer-events:auto}
.bhiw-lay.gone{transform:translateY(-14px)}
.bhiw-in{height:36px;border-radius:8px;border:1px solid #2c2c2c;background:#141414;display:flex;align-items:center;padding:0 12px;font-size:14px;transition:border-color .25s ease;overflow:hidden;color:#fafef1}
.bhiw-in.typing{border-color:rgba(196,246,74,.55)}
.bhiw-cur{width:1px;height:16px;background:#c4f64a;margin-left:1px;opacity:0}
.bhiw-in.typing .bhiw-cur{opacity:1;animation:bhiw-blink .9s steps(1) infinite}
@keyframes bhiw-blink{50%{opacity:0}}
.bhiw-chk-row{display:flex;align-items:center;justify-content:space-between;height:44px;padding:0 12px;border-radius:8px;background:#141414;border:1px solid #232323;font-size:14px;opacity:.3;transition:opacity .3s ease}
.bhiw-chk-row.on{opacity:1}
.bhiw-chk-row .bhiw-lab{display:flex;align-items:center;gap:10px;color:#fafef1}
.bhiw-ck{width:20px;height:20px;border-radius:6px;border:1px solid #3a3a3a;display:grid;place-items:center;flex:none;transition:background .25s ease,border-color .25s ease}
.bhiw-ck svg{width:12px;height:12px;opacity:0;transform:scale(.5);transition:opacity .2s ease,transform .35s ${EO}}
.bhiw-chk-row.on .bhiw-ck{background:#c4f64a;border-color:#c4f64a}
.bhiw-chk-row.on .bhiw-ck svg{opacity:1;transform:scale(1)}
.bhiw-plan-row{display:flex;align-items:center;justify-content:space-between;height:44px;padding:0 12px;border-radius:8px;background:#141414;border:1px solid #232323;font-size:14px;color:#fafef1}
.bhiw-plan-key{font-size:12px;color:rgba(250,254,241,.48)}
.bhiw-plan-val{opacity:0;transform:translateX(8px);transition:opacity .3s ease,transform .4s ${EO}}
.bhiw-plan-row.on .bhiw-plan-val{opacity:1;transform:none}
.bhiw-pill span{grid-area:1/1;display:flex;align-items:center;justify-content:center;gap:6px;padding:0 10px;white-space:nowrap;transition:opacity .25s ease,transform .4s ${EO}}
.bhiw-pill span:not(.on){opacity:0;transform:translateY(10px)}
.bhiw-pill span.up{transform:translateY(-10px)}
.bhiw-pill[data-k="3"],.bhiw-pill[data-k="4"]{background:rgba(196,246,74,.14)!important;border-color:rgba(196,246,74,.4)!important;color:#c4f64a!important}
.bhiw-pill[data-k="5"]{background:#c4f64a!important;border-color:#c4f64a!important;color:#08090a!important}
.bhiw-dot{width:6px;height:6px;border-radius:50%;background:currentColor;animation:bhiw-dot 1.2s ease-in-out infinite}
@keyframes bhiw-dot{50%{opacity:.25}}
.bhiw-pan{position:relative;background:#1a1a1a;border:1px solid #262626;border-radius:12px;box-shadow:0 1px 0 rgba(255,255,255,.05) inset,0 40px 80px rgba(0,0,0,.55)}
.bhiw-pan.pop{animation:bhiw-pop .6s ${EO}}
@keyframes bhiw-pop{35%{transform:scale(1.025)}}
.bhiw-flash{position:absolute;inset:0;z-index:1;opacity:0;pointer-events:none;background:radial-gradient(50% 60% at 70% 70%,rgba(196,246,74,.26),rgba(0,0,0,0) 70%)}
.bhiw-flash.go{animation:bhiw-flash 1.1s ${EO}}
@keyframes bhiw-flash{18%{opacity:1}100%{opacity:0}}
.bhiw-cta-btn{display:inline-flex;align-items:center;justify-content:center;height:44px;padding:0 20px;border-radius:8px;background:#c4f64a;color:#08090a;font-size:14px;font-weight:600;border:none;cursor:pointer;transition:opacity .2s ease,transform .2s ease}
.bhiw-cta-btn:hover{opacity:.9;transform:scale(1.02)}
`;

function Seg({ label, fillRef, mob }) {
  return (
    <div style={{
      position: "relative", flex: 1, height: "100%",
      borderRadius: 4, overflow: "hidden",
      background: "rgba(255,255,255,.04)", cursor: "pointer",
    }}>
      {!mob && (
        <span style={{
          position: "absolute", top: "50%", left: 10,
          transform: "translateY(-50%)",
          fontSize: 12, fontWeight: 500, whiteSpace: "nowrap",
          color: "rgba(250,254,241,.5)", pointerEvents: "none",
        }}>{label}</span>
      )}
      <span style={{ position: "absolute", inset: "auto 0 0 0", height: 6, pointerEvents: "none" }}>
        {TICK_PCTS.map(p => (
          <i key={p} style={{ position: "absolute", bottom: 0, width: 1, height: 6, background: "rgba(255,255,255,.12)", left: `${p}%` }} />
        ))}
      </span>
      <span ref={fillRef} style={{
        position: "absolute", inset: 0,
        background: "#c4f64a",
        clipPath: "inset(0 100% 0 0)",
        transition: `clip-path 400ms ${EO}`,
        pointerEvents: "none",
      }}>
        {!mob && (
          <span style={{
            position: "absolute", top: "50%", left: 10,
            transform: "translateY(-50%)",
            fontSize: 12, fontWeight: 500, whiteSpace: "nowrap",
            color: "#000",
          }}>{label}</span>
        )}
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
  const scrollWrapRef = useRef(null);
  const stickyRef = useRef(null);

  const flashRef     = useRef(null);
  const countRef     = useRef(null);
  const stepNameRef  = useRef(null);
  const panRef       = useRef(null);
  const ctRefs       = useRef([]);
  const layRefs      = useRef([]);
  const pillRef      = useRef(null);
  const pillSpans    = useRef([]);
  const inpRefs      = useRef([]);
  const txRefs       = useRef([]);
  const chkRowRefs   = useRef([]);
  const planRowRefs  = useRef([]);
  const fillRefs     = useRef([null, null, null, null, null]);

  useEffect(() => {
    const cleanup = installUnlockListeners();
    return cleanup;
  }, []);

  useEffect(() => {
    const upd = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener("resize", upd);
    return () => window.removeEventListener("resize", upd);
  }, []);

  // Scroll-driven step progression on all viewports
  useEffect(() => {
    const onScroll = () => {
      const wrap = scrollWrapRef.current;
      const sticky = stickyRef.current;
      if (!wrap || !sticky) return;
      const wrapRect = wrap.getBoundingClientRect();
      const totalScroll = wrap.offsetHeight - sticky.offsetHeight;
      const scrolled = Math.max(0, -wrapRect.top);
      const pct = Math.min(1, scrolled / totalScroll);
      const newStep = Math.min(STEPS.length - 1, Math.floor(pct * STEPS.length));
      setStep(newStep);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fill bar
  useEffect(() => {
    fillRefs.current.forEach((f, i) => {
      if (!f) return;
      f.style.clipPath = i <= step ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)";
    });
  }, [step]);

  // Step content, panel, sounds, pill
  useEffect(() => {
    const prev = prevStep.current;

    if (prev !== -1) playTick(false);
    if (prev !== -1 && panRef.current) {
      panRef.current.classList.remove("pop");
      void panRef.current.offsetWidth;
      panRef.current.classList.add("pop");
    }
    if (step === 4 && prev === 3 && flashRef.current) {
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

    if (countRef.current)   countRef.current.textContent = `Step ${step + 1} of 5`;
    if (stepNameRef.current) stepNameRef.current.textContent = STEPS[step]?.label ?? "";

    const pillK = step === 4 ? 5 : step;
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

  const mob = isMobile;

  const cardContent = (
        <div style={{ width: "100%", maxWidth: mob ? "100%" : 1134, margin: "0 auto" }}>

          {!mob && (
            <header style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 48, fontFeatureSettings: '"salt" 1' }}>
              <p style={{ fontSize: 16, lineHeight: "160%", letterSpacing: "1.75px", textTransform: "uppercase", color: "#fafef1" }}>How we Engage</p>
              <h2 style={{ fontSize: 40, lineHeight: "120%", fontWeight: 500, color: "#fafef1" }}>Tailored to your business</h2>
              <p style={{ fontSize: 16, lineHeight: "150%", color: "rgba(250,254,241,.52)" }}>We study your workflows, map where AI fits, and design a training structure that solves your organisation's real problems.</p>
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
              height: mob ? "auto" : 500,
              borderRadius: 12,
              overflow: mob ? "visible" : "hidden",
              color: "#fafef1", background: "#0d0d0d",
              outline: "none",
              ...(mob ? { display: "flex", flexDirection: "column", gap: 0 } : {}),
            }}
          >
            {/* Bg radials */}
            <div style={{
              position: "absolute", inset: 0, zIndex: -1, borderRadius: 12,
              background: "radial-gradient(70% 90% at 18% 10%,rgba(40,56,80,.6),rgba(0,0,0,0) 60%), radial-gradient(60% 80% at 85% 0%,rgba(30,52,40,.5),rgba(0,0,0,0) 60%), #0d0d0d",
            }} />
            <div style={{
              position: "absolute", left: "62%", bottom: "-55%",
              width: "90%", aspectRatio: "1", translate: "-50% 0",
              borderRadius: "50%", zIndex: -1,
              background: "radial-gradient(closest-side,rgba(196,246,74,.25),rgba(100,160,60,.08) 45%,rgba(0,0,0,0) 72%)",
              opacity: 0.5,
            }} />
            <div className="bhiw-flash" ref={flashRef} />
            <div style={{
              position: "absolute", inset: 0, zIndex: -1, borderRadius: 12,
              opacity: 0.15, mixBlendMode: "soft-light",
              backgroundImage: NOISE,
            }} />

            {/* Meter */}
            <div style={{
              ...(mob ? {} : { position: "absolute", top: 56, left: 56, right: 56, height: 52 }),
              display: "flex", alignItems: "center",
              flexWrap: mob ? "wrap" : "nowrap",
              gap: 6, rowGap: mob ? 6 : 0,
              padding: 6,
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,.08)",
              background: "rgba(10,10,10,.6)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              ...(mob ? { margin: "12px 12px 0" } : {}),
            }}>
              <p ref={countRef} style={{
                flex: mob ? "1" : "none",
                width: mob ? "auto" : 104,
                paddingLeft: mob ? 6 : 10,
                fontSize: mob ? 13 : 15,
                fontWeight: 500,
                whiteSpace: "nowrap",
                lineHeight: mob ? "28px" : undefined,
                color: "#fafef1",
              }}>Step 1 of 5</p>
              {mob && (
                <span ref={stepNameRef} style={{
                  flex: "none", fontSize: 13, fontWeight: 500,
                  color: "#c4f64a", whiteSpace: "nowrap",
                  lineHeight: "28px", paddingRight: 6,
                }}>{STEPS[0]?.label}</span>
              )}
              <div style={{
                flex: 1,
                order: mob ? 3 : undefined,
                flexBasis: mob ? "100%" : undefined,
                display: "flex", gap: 2,
                height: mob ? 40 : "100%",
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
              ...(mob ? { padding: "14px 12px 16px" } : {
                position: "absolute", top: 112, bottom: 0, left: 56, right: 56,
              }),
              display: mob ? "flex" : "grid",
              flexDirection: mob ? "column" : undefined,
              alignItems: mob ? "stretch" : "center",
              gridTemplateColumns: mob ? undefined : "1fr 420px",
              columnGap: mob ? undefined : 48,
              gap: mob ? 14 : undefined,
            }}>

              {/* Left: step text */}
              <div style={{
                position: "relative",
                height: mob ? 220 : 240,
                order: mob ? 2 : undefined,
                flex: "none",
              }}>
                {STEPS.map((s, i) => (
                  <div
                    key={s.label}
                    ref={el => ctRefs.current[i] = el}
                    className={`bhiw-ct${i === 0 ? " on" : ""}`}
                  >
                    <p style={{ fontSize: 11, lineHeight: "150%", fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(196,246,74,.8)" }}>{s.move}</p>
                    <h3 style={{ marginTop: mob ? 4 : 6, fontSize: mob ? 18 : 22, lineHeight: "130%", fontWeight: 500, color: "#fafef1" }}>{s.label}</h3>
                    <ul style={{ listStyle: "none", marginTop: mob ? 10 : 20, borderTop: "1px solid rgba(255,255,255,.08)" }}>
                      {[
                        { icon: IC_USER,      name: "Your team", line: s.you },
                        { icon: IC_BUILDINGS, name: "Outskill",  line: s.us  },
                      ].map(r => (
                        <li key={r.name} className="bhiw-row-item" style={{
                          display: "flex", gap: mob ? 10 : 14,
                          padding: mob ? "10px 0" : "14px 0",
                          borderBottom: "1px solid rgba(255,255,255,.08)",
                        }}>
                          <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" style={{ width: 18, height: 18, flex: "none", marginTop: 2, color: "#fafef1" }}>
                            <path d={r.icon} />
                          </svg>
                          <div>
                            <b style={{ display: "block", fontSize: mob ? 13 : 15, lineHeight: "140%", fontWeight: 500, color: "#fafef1" }}>{r.name}</b>
                            <span style={{ display: "block", marginTop: 3, fontSize: mob ? 11 : 12, lineHeight: "150%", color: "rgba(255,255,255,.42)" }}>{r.line}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Right: panel */}
              <div ref={panRef} className="bhiw-pan" style={{ order: mob ? 1 : undefined, width: mob ? "100%" : undefined }}>
                <div style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  gap: 12, padding: mob ? "10px 12px" : "12px 16px",
                  borderBottom: "1px solid #262626",
                }}>
                  <div style={{ fontSize: 12, lineHeight: "150%" }}>
                    <b style={{ display: "block", fontWeight: 500, fontSize: mob ? 14 : 15, lineHeight: "130%", color: "#fafef1" }}>Training engagement</b>
                    <i style={{ fontStyle: "normal", color: "rgba(250,254,241,.45)", fontSize: 11 }}>Acme Corp · 120 people</i>
                  </div>
                  <div
                    ref={pillRef}
                    className="bhiw-pill"
                    data-k="0"
                    style={{
                      height: 24, minWidth: 88, borderRadius: 999,
                      border: "1px solid #333", background: "#1e1e1e",
                      fontSize: 11, fontWeight: 500,
                      color: "rgba(250,254,241,.65)",
                      display: "grid", overflow: "hidden",
                      transition: "background .35s ease,border-color .35s ease,color .35s ease",
                    }}
                  >
                    {["Enquiry", "Call booked", "In progress", "Plan ready", "Approved", "Confirmed"].map((lbl, i) => (
                      <span key={lbl} ref={el => pillSpans.current[i] = el} className={i === 0 ? "on" : ""}>
                        {lbl === "Confirmed" && <i className="bhiw-dot" />}
                        {lbl}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ position: "relative", height: mob ? 188 : 216 }}>

                  {/* Layer 0: Onboarding form */}
                  <div ref={el => layRefs.current[0] = el} className="bhiw-lay on" data-l="0"
                    style={{ position: "absolute", inset: 0, padding: mob ? 12 : 16, display: "flex", flexDirection: "column", gap: 0 }}>
                    {INPUTS.map((inp, i) => (
                      <div key={inp.label} style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: i < INPUTS.length - 1 ? (mob ? 8 : 10) : 0 }}>
                        <label style={{ fontSize: 11, lineHeight: "150%", color: "rgba(250,254,241,.45)" }}>{inp.label}</label>
                        <div ref={el => inpRefs.current[i] = el} className="bhiw-in" style={{ height: mob ? 32 : 36 }}>
                          <span ref={el => txRefs.current[i] = el} />
                          <i className="bhiw-cur" />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Layer 1: Deep-dive checks */}
                  <div ref={el => layRefs.current[1] = el} className="bhiw-lay" data-l="1"
                    style={{ position: "absolute", inset: 0, padding: mob ? 12 : 16 }}>
                    {REVIEW_ROWS.map((row, i) => (
                      <div key={row.label}
                        ref={el => chkRowRefs.current[i] = el}
                        className="bhiw-chk-row"
                        style={{ height: mob ? 38 : 44, marginBottom: i < REVIEW_ROWS.length - 1 ? 8 : 0 }}
                      >
                        <span className="bhiw-lab">
                          <i className="bhiw-ck">
                            <svg viewBox="0 0 12 12" fill="none">
                              <path d={IC_CHECK} stroke="#141414" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </i>
                          {row.label}
                        </span>
                      </div>
                    ))}
                    <p style={{ marginTop: 10, fontSize: 11, lineHeight: "150%", color: "rgba(250,254,241,.45)" }}>Identifying highest-impact AI opportunities</p>
                  </div>

                  {/* Layer 2: Training plan rows */}
                  <div ref={el => layRefs.current[2] = el} className="bhiw-lay" data-l="2"
                    style={{ position: "absolute", inset: 0, padding: mob ? 12 : 16 }}>
                    {PLAN_ROWS.map((row, i) => (
                      <div key={row.k}
                        ref={el => planRowRefs.current[i] = el}
                        className="bhiw-plan-row"
                        style={{ height: mob ? 38 : 44, marginBottom: i < PLAN_ROWS.length - 1 ? 8 : 0 }}
                      >
                        <span className="bhiw-plan-key">{row.k}</span>
                        <span className="bhiw-plan-val">{row.v}</span>
                      </div>
                    ))}
                    <p style={{ marginTop: 10, fontSize: 11, lineHeight: "150%", color: "rgba(250,254,241,.45)" }}>Custom-built for your organisation</p>
                  </div>

                  {/* Layer 3: Plan review */}
                  <div ref={el => layRefs.current[3] = el} className="bhiw-lay" data-l="3"
                    style={{ position: "absolute", inset: 0, padding: mob ? 12 : 16 }}>
                    {[
                      { k: "Teams covered", v: "3 cohorts" },
                      { k: "AI tools",      v: "12 tools"  },
                      { k: "Sessions", v: "8 modules" },
                      { k: "Timeline",      v: "10 weeks"  },
                    ].map((row, i) => (
                      <div key={row.k} style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        height: mob ? 32 : 36, padding: "0 12px", marginBottom: i < 3 ? 6 : 0,
                        borderRadius: 8, background: "#141414", border: "1px solid #232323", fontSize: 13,
                      }}>
                        <span style={{ fontSize: 11, color: "rgba(250,254,241,.45)" }}>{row.k}</span>
                        <span style={{ color: "#fafef1" }}>{row.v}</span>
                      </div>
                    ))}
                    <p style={{ marginTop: 10, fontSize: 11, color: "rgba(250,254,241,.45)" }}>Awaiting your sign-off before we begin</p>
                  </div>

                  {/* Layer 4: Hands-on training */}
                  <div ref={el => layRefs.current[4] = el} className="bhiw-lay" data-l="4"
                    style={{ position: "absolute", inset: 0, padding: mob ? 12 : 16 }}>
                    <div style={{
                      height: mob ? 80 : 96, borderRadius: 8,
                      background: "linear-gradient(135deg,#1a2a1a,#0d1a0d)",
                      border: "1px solid rgba(196,246,74,.2)",
                      display: "flex", flexDirection: "column", justifyContent: "center",
                      padding: "0 14px", marginBottom: 10,
                    }}>
                      <p style={{ fontSize: 11, color: "rgba(196,246,74,.7)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: 4 }}>Training</p>
                      <p style={{ fontSize: mob ? 14 : 16, fontWeight: 500, color: "#fafef1" }}>Session 1 of 8 · Leadership</p>
                      <p style={{ fontSize: 11, color: "rgba(250,254,241,.45)", marginTop: 3 }}>In person · 3 hours</p>
                    </div>
                    <a href="#b2b-form" className="bhiw-cta-btn" style={{ width: "100%", textDecoration: "none" }}>
                      Book a Call
                    </a>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>
  );

  if (mob) {
    return (
      <>
        <style>{STYLES}</style>
        <div ref={scrollWrapRef} style={{ background: "#08090a", height: `${STEPS.length * 90}vh` }}>
          <div ref={stickyRef} style={{ position: "sticky", top: 0 }}>
            <header style={{
              display: "flex", flexDirection: "column", gap: 8,
              padding: "32px 24px 16px",
              background: "#08090a",
              fontFamily: "'Fira Sans', sans-serif",
            }}>
              <p style={{ fontSize: 12, lineHeight: "160%", letterSpacing: "1.75px", textTransform: "uppercase", color: "#fafef1" }}>How we Engage</p>
              <h2 style={{ fontSize: 28, lineHeight: "120%", fontWeight: 500, color: "#fafef1" }}>Tailored to your business</h2>
              <p style={{ fontSize: 15, lineHeight: "150%", color: "rgba(250,254,241,.52)" }}>We study your workflows, map where AI fits, and design a training structure that solves your organisation's real problems.</p>
            </header>
            <section style={{ background: "#08090a", padding: "0 16px 48px", fontFamily: "'Fira Sans', sans-serif", fontVariantNumeric: "tabular-nums" }}>
              {cardContent}
            </section>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{STYLES}</style>
      <div ref={scrollWrapRef} style={{ background: "#08090a", height: `${STEPS.length * 90}vh` }}>
        <div ref={stickyRef} style={{ position: "sticky", top: 0 }}>
          <section style={{ background: "#08090a", padding: "80px 36px", fontFamily: "'Fira Sans', sans-serif", fontVariantNumeric: "tabular-nums" }}>
            {cardContent}
          </section>
        </div>
      </div>
    </>
  );
}
