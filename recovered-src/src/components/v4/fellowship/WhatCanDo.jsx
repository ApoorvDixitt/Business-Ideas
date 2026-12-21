import { useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { playTick } from "../../../lib/v4/sound";

const STEPS = 7;
const R0 = 156;
const R1 = 252;
const GAP = 0.7;
const rad = (a) => (a * Math.PI) / 180;
const pt = (a, r) => [Math.cos(rad(a)) * r, Math.sin(rad(a)) * r];

function sector(a0, a1) {
  a0 += GAP; a1 -= GAP;
  const [x0, y0] = pt(a0, R1); const [x1, y1] = pt(a1, R1);
  const [x2, y2] = pt(a1, R0); const [x3, y3] = pt(a0, R0);
  const L = a1 - a0 > 180 ? 1 : 0;
  return `M${x0},${y0}A${R1},${R1} 0 ${L} 1 ${x1},${y1}L${x2},${y2}A${R0},${R0} 0 ${L} 0 ${x3},${y3}Z`;
}

function labelArc(a0, a1) {
  const m = (a0 + a1) / 2;
  const bot = Math.sin(rad(m)) > 0.1;
  const r = bot ? 280 : 266;
  const s0 = bot ? a1 - 2 : a0 + 2;
  const s1 = bot ? a0 + 2 : a1 - 2;
  const [x0, y0] = pt(s0, r); const [x1, y1] = pt(s1, r);
  return `M${x0},${y0}A${r},${r} 0 0 ${bot ? 0 : 1} ${x1},${y1}`;
}

export function WhatCanDo({ content: c }) {
  const mobile = useIsMobile();
  const reduced = useReducedMotion();
  const secRef = useRef(null);
  const edgeRef = useRef(null);
  const stageRef = useRef(-1);
  const [stage, setStage] = useState(0);
  const [roleIdx, setRoleIdx] = useState(0);
  const [shownCopy, setShownCopy] = useState({ stage: 0, role: 0 });
  const [fading, setFading] = useState(false);
  const angles = useMemo(() => c.wedges.map((_, i) => [-90 + i * 60, -90 + (i + 1) * 60]), [c.wedges]);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const span = sec.offsetHeight - innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / span)) : 0;
      const s = Math.min(STEPS - 1, Math.floor(p * STEPS));
      const sub = p * STEPS - s;
      if (s !== stageRef.current) {
        const first = stageRef.current === -1;
        stageRef.current = s;
        setStage(s);
        if (!first) playTick(s === STEPS - 1 || c.wedges[s]?.kind === "outcome");
      }
      const edge = edgeRef.current;
      if (edge) {
        if (s < STEPS - 1 && !reduced) {
          const [a0, a1] = angles[s];
          const ae = a0 + GAP + (a1 - a0 - 2 * GAP) * Math.min(1, sub * 1.5);
          edge.style.transform = `rotate(${ae}deg)`;
          edge.style.opacity = "1";
        } else edge.style.opacity = "0";
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [angles, c.wedges, reduced]);

  useEffect(() => {
    if (shownCopy.stage === stage && shownCopy.role === roleIdx) return;
    if (reduced) { setShownCopy({ stage, role: roleIdx }); return; }
    setFading(true);
    const id = setTimeout(() => { setShownCopy({ stage, role: roleIdx }); setFading(false); }, 160);
    return () => clearTimeout(id);
  }, [stage, roleIdx, shownCopy, reduced]);

  const jump = (s) => {
    const sec = secRef.current;
    if (!sec) return;
    const span = sec.offsetHeight - innerHeight;
    scrollTo({ top: sec.getBoundingClientRect().top + scrollY + span * ((s + 0.45) / STEPS), behavior: reduced ? "instant" : "smooth" });
  };

  const role = c.roles[shownCopy.role];
  const step = c.steps[shownCopy.stage];
  const outcomeN = c.wedges.slice(0, shownCopy.stage + 1).filter((w) => w.kind === "outcome").length - 1;
  const line = step.line.replace("{expertise}", role.expertise).replace("{outcome}", role.outcomes[outcomeN] ?? "");
  const done = stage === STEPS - 1;
  const easeOut = "cubic-bezier(.19,1,.22,1)";
  const fade = `transition-[opacity,transform] duration-200 motion-reduce:transition-none ${fading ? "translate-y-1 opacity-0" : ""}`;
  const vb = mobile ? "-296 -296 592 592" : "-320 -320 640 640";

  return (
    <section ref={secRef} aria-labelledby="wcd-title" className="wcd relative h-[440vh] bg-v4-ink text-v4-cream mobile:h-[calc(100svh*4.4)] mobile:pt-14">
      <div className="wcd-pin sticky top-0 flex h-dvh items-center overflow-hidden pb-[var(--cta-space,0px)] mobile:h-auto mobile:items-start mobile:pt-6 mobile:pb-0">
        <div className="mx-auto w-full max-w-[1440px] grid grid-cols-12 gap-x-[36px] px-[36px] mobile:grid-cols-6 mobile:gap-x-5 mobile:pl-[max(24px,env(safe-area-inset-left))] mobile:pr-[max(24px,env(safe-area-inset-right))]">
          <div className="col-start-2 col-end-12 min-w-0 mobile:col-span-full grid grid-cols-10 gap-x-[36px] items-center mobile:block">

            {/* Left: header + role chips */}
            <div className="col-span-4">
              <header className="flex flex-col gap-2" style={{ fontFeatureSettings: '"salt" 1' }}>
                <p className="text-[16px] leading-[160%] tracking-[1.75px] uppercase mobile:text-[12px] mobile:tracking-[1.5px]">{c.eyebrow}</p>
                <h2 id="wcd-title" className="text-[40px] leading-[120%] font-medium mobile:text-[28px]">{c.title}</h2>
                <p className="text-[16px] leading-[150%] text-[rgba(255,255,253,.52)] mobile:leading-[140%]">{c.sub}</p>
              </header>

              <div
                role="group"
                aria-label={c.rolesLabel}
                className="mt-8 flex flex-wrap gap-2 mobile:-mx-6 mobile:mt-5 mobile:snap-x mobile:snap-mandatory mobile:scroll-px-6 mobile:flex-nowrap mobile:overflow-x-auto mobile:overscroll-x-contain mobile:px-6 mobile:[scrollbar-width:none] mobile:[&::-webkit-scrollbar]:hidden"
              >
                {c.roles.map((r, i) => (
                  <button
                    key={r.name}
                    type="button"
                    aria-pressed={i === roleIdx}
                    onClick={() => { if (i === roleIdx) return; setRoleIdx(i); jump(0); }}
                    className={`flex-none snap-start rounded-[8px] border px-4 py-2 text-[16px] leading-[120%] transition-[color,background-color,border-color,transform] duration-200 active:scale-[.97] active:duration-100 ${
                      i === roleIdx
                        ? "border-v4-lime bg-v4-lime text-v4-ink"
                        : "border-[rgba(255,255,253,.12)] bg-[rgba(255,255,253,.02)] text-[rgba(255,255,253,.52)] hover-fine:hover:border-[rgba(255,255,253,.28)] hover-fine:hover:text-v4-cream"
                    }`}
                  >
                    {r.name}
                  </button>
                ))}
              </div>

              <div className="mt-8 flex gap-5 text-[12px] leading-[140%] text-[rgba(255,255,253,.52)] mobile:hidden">
                <span className="flex items-center gap-2">
                  <i className="inline-block h-2.5 w-4 rounded-[2px] bg-[rgba(255,255,253,.14)]" />
                  {c.key.skill}
                </span>
                <span className="flex items-center gap-2">
                  <i className="inline-block size-2.5 rounded-[2px] bg-[rgba(196,246,74,.5)]" />
                  {c.key.outcome}
                </span>
              </div>
            </div>

            {/* Right: donut diagram */}
            <div className="col-span-6 flex flex-col items-center mobile:mt-6 mobile:items-stretch">
              <div className="relative aspect-square w-[min(100%,86vh,640px)] mobile:my-1 mobile:w-[min(100%,50svh,calc(100svh-380px))] mobile:self-center">
                <svg viewBox={vb} className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <defs>
                    <radialGradient id="wcd-gr" cx="0" cy="0" r={R1} gradientUnits="userSpaceOnUse">
                      <stop offset=".56" stopColor="#c4f64a" stopOpacity=".03" />
                      <stop offset="1" stopColor="#c4f64a" stopOpacity=".46" />
                    </radialGradient>
                  </defs>
                  <g>
                    {angles.map(([a0, a1], i) => {
                      const w = c.wedges[i];
                      const past = i < stage;
                      const on = i === stage;
                      const lit = on || done || (past && w.kind === "outcome");
                      return (
                        <g key={w.label} className="cursor-pointer" onClick={() => jump(i)}>
                          <path d={sector(a0, a1)} fill={w.kind === "outcome" ? "rgba(196,246,74,.05)" : "rgba(255,255,253,.04)"} />
                          <path
                            d={sector(a0, a1)}
                            fill="url(#wcd-gr)"
                            style={{ opacity: done ? 0.6 : on ? 1 : past ? 0.3 : 0, transition: reduced ? undefined : `opacity 300ms ${easeOut}` }}
                          />
                          <path id={`wcd-lp${i}`} d={labelArc(a0, a1)} fill="none" />
                          <text
                            className={`transition-[fill] duration-300 ${mobile ? "text-[22px]" : "text-[16px]"}`}
                            fill={lit ? "#fffffd" : "rgba(255,255,253,.4)"}
                          >
                            <textPath href={`#wcd-lp${i}`} startOffset="50%" textAnchor="middle">
                              {w.label}
                            </textPath>
                          </text>
                        </g>
                      );
                    })}
                  </g>
                  <circle
                    r={146}
                    fill="none"
                    stroke={done ? "rgba(196,246,74,.5)" : "rgba(255,255,253,.08)"}
                    style={{ transition: reduced ? undefined : `stroke 300ms ${easeOut}` }}
                  />
                </svg>

                {/* Sweeping edge line */}
                <svg
                  ref={edgeRef}
                  viewBox={vb}
                  className="pointer-events-none absolute inset-0 size-full overflow-visible will-change-transform"
                  style={{ opacity: 0 }}
                  aria-hidden="true"
                >
                  <line x1={R0} y1={0} x2={R1} y2={0} stroke="#c4f64a" strokeWidth={2} strokeLinecap="round" />
                </svg>

                {/* Centre text */}
                <div
                  className="pointer-events-none absolute top-1/2 left-1/2 w-[38%] -translate-x-1/2 -translate-y-1/2 text-center mobile:w-[46%]"
                  aria-live="polite"
                >
                  <p className={`text-[12px] leading-[140%] font-medium tracking-[1.5px] text-v4-lime uppercase ${fade}`}>{step.kicker}</p>
                  <p className={`mt-2 text-[32px] leading-[120%] font-medium mobile:text-[20px] ${fade}`}>{step.title}</p>
                  <p className={`mt-2 text-[16px] leading-[140%] text-[rgba(255,255,253,.52)] mobile:hidden ${fade}`}>{line}</p>
                </div>
              </div>

              {/* Mobile line below diagram */}
              <p className={`hidden min-h-11 text-[16px] leading-[140%] mobile:mt-5 mobile:block ${fade}`}>{line}</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

WhatCanDo.propTypes = {
  content: PropTypes.shape({
    eyebrow: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    sub: PropTypes.string,
    key: PropTypes.shape({ skill: PropTypes.string, outcome: PropTypes.string }),
    rolesLabel: PropTypes.string,
    wedges: PropTypes.arrayOf(PropTypes.shape({ kind: PropTypes.string, label: PropTypes.string })).isRequired,
    roles: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string,
      expertise: PropTypes.string,
      outcomes: PropTypes.arrayOf(PropTypes.string),
    })).isRequired,
    steps: PropTypes.arrayOf(PropTypes.shape({
      kicker: PropTypes.string,
      title: PropTypes.string,
      line: PropTypes.string,
    })).isRequired,
  }).isRequired,
};
