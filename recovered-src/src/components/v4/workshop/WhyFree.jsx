import PropTypes from "prop-types";
import { Container } from "../homepage/shared/Container";
import { useMemo, useRef } from "react";
import { useReveal } from "../../../hooks/useReveal";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { GlobeCanvas } from "../b2b/Stats";
import { PH } from "../orchestrator/tasks-outcomes-icons";
import "./whyFree.css";

// Role colours, lifted for the dark band: ink for icons, deep for a card's rising tint.
const HUES = {
  blue: { ink: "#a9bfd8", deep: "rgb(24,32,44)" },
  orange: { ink: "#e9a084", deep: "rgb(54,29,20)" },
  green: { ink: "#adc9ad", deep: "rgb(24,36,26)" },
  yellow: { ink: "#dcbb84", deep: "rgb(46,36,20)" },
};
const CARD = "rounded-[12px] border border-white/[.08] bg-[var(--dark-card,#0b0b0b)]";
const MUTED = "text-white/[.64]";
const slot = (i) => ({ "--i": i });
const LIME_RGB = [196, 246, 74];
const hexToRgb = (hex) => (/^#[0-9a-f]{6}$/i.test(hex ?? "") ? [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) : LIME_RGB);

function Glyph({ name, className = "", color }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className} style={color ? { color } : undefined} fill="currentColor" stroke="currentColor" strokeWidth={9} strokeLinejoin="round">
      <path d={PH[name] ?? ""} />
    </svg>
  );
}

/** A line that comes in word by word (blur to sharp) when its reveal group does. */
function Words({ text }) {
  const words = text.split(" ");
  return (
    <span>
      {words.map((w, i) => (
        <span key={i} className="wf-w" style={{ "--w": i }}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

/** A number whose digits roll up from 0 when its reveal group comes into view. */
function Roll({ value }) {
  let n = 0;
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="wf-roll">
        {[...value].map((ch, i) =>
          /\d/.test(ch) ? (
            <span key={i} className="wf-col">
              <span className="wf-stack" style={{ "--d": ch, "--k": n++ }}>
                {"0123456789".split("").map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i} className={ch === "+" ? "wf-plus" : ""}>{ch}</span>
          ),
        )}
      </span>
    </>
  );
}

/** The quiet picture under each stat. */
function Viz({ kind }) {
  if (kind === "goal")
    return (
      <div aria-hidden="true" className="relative h-20 overflow-hidden rounded-[8px] bg-white/[.06] mobile:h-16">
        <div className="wf-grow absolute bottom-0 left-0 flex h-[60%] w-[34%] min-w-12 items-end rounded-[8px] bg-[var(--wf-accent,#c4f64a)] p-2">
          <span className="text-[12px] leading-[100%] font-medium text-v4-ink tabular-nums">20M+</span>
        </div>
        <span className="absolute top-2 right-3 text-[12px] leading-[100%] text-white/[.52] tabular-nums">100M</span>
      </div>
    );
  if (kind === "curve")
    return (
      <div aria-hidden="true" className="relative h-20 mobile:h-16">
        <svg viewBox="0 0 320 80" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          <path className="wf-draw" d="M0 78 C 140 76, 220 70, 270 48 S 312 12, 318 4" fill="none" stroke="var(--wf-accent,#c4f64a)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" pathLength={1} />
        </svg>
        <span className="wf-end absolute top-[4px] right-[2px] size-2 translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--wf-accent,#c4f64a)]" />
      </div>
    );
  // The globe is drawn behind the card (GlobeCard); this only holds its place.
  return <div aria-hidden="true" className="h-20 mobile:h-16" />;
}

/** The B2B stats' corner globe behind a stat card: it spins up when the cards come into view. */
function GlobeCard({ globeRef, style, className, accent, tone, children }) {
  const mobile = useIsMobile();
  return (
    <li style={style} className={`${className} relative isolate overflow-clip`}>
      <GlobeCanvas ref={globeRef} isMobile={mobile} isHorizon compact accent={accent} tone={tone} key={mobile ? "m" : "d"} />
      <div className="relative z-[2] flex flex-col gap-6 mobile:flex-row mobile:items-end mobile:gap-4">{children}</div>
    </li>
  );
}

/**
 * Why we run these sessions for free: the goal beside the title and three stat cards, the hard
 * question and the three choices, what a Simulive session gives you, and how offers are handled.
 * A dark band on the white page. Big lines come in word by word; numbers roll.
 */
export function WhyFree({ content: c }) {
  const rGoal = useReveal();
  const globe = useRef(null);
  const rStats = useReveal({ onReveal: () => globe.current?.play?.() });
  const rQ = useReveal();
  const rChoices = useReveal();
  const rNotes = useReveal();
  const rPerksHd = useReveal();
  const rPerks = useReveal();
  const rOffers = useReveal();
  const rSteps = useReveal();
  const o = c.offers;
  const accentRgb = useMemo(() => hexToRgb(c.accent), [c.accent]);
  return (
    <section id="why-free" aria-labelledby="why-free-title" style={c.accent ? { "--wf-accent": c.accent } : undefined} className="bg-v4-ink py-[120px] text-v4-cream mobile:py-20">
      <Container>
        {/* 1. The goal */}
        <div className="grid grid-cols-10 gap-x-[36px] mobile:flex mobile:flex-col mobile:gap-6">
          <header className="col-span-5 flex flex-col gap-2" style={{ fontFeatureSettings: '"salt" 1' }}>
            <p className="text-[16px] leading-[160%] tracking-[1.75px] uppercase mobile:text-[12px] mobile:tracking-[1.5px]">{c.eyebrow}</p>
            <h2 id="why-free-title" className="text-[40px] leading-[120%] font-medium mobile:text-[28px]">{c.title}</h2>
          </header>
          <div ref={rGoal} data-reveal="" className="col-span-5 flex flex-col gap-4 pt-10 mobile:pt-0">
            <p style={slot(1)} className="text-[24px] leading-[140%] font-medium mobile:text-[20px]">
              <Words text={c.goal} />
            </p>
            {c.context.map((t, i) => (
              <p key={t} style={slot(i + 2)} className={`text-[16px] leading-[150%] ${MUTED}`}>{t}</p>
            ))}
          </div>
        </div>

        <ul ref={rStats} data-reveal="" className="mt-16 grid grid-cols-3 gap-5 mobile:mt-10 mobile:grid-cols-1 mobile:gap-3">
          {c.stats.map((s, i) => {
            const body = (
              <>
              <div className="mobile:min-w-0 mobile:flex-1">
                <p className="flex items-center gap-2 text-[12px] leading-[150%] tracking-[.08em] text-white/[.64] uppercase">
                  <span aria-hidden="true" className="size-[6px] rounded-full bg-[var(--wf-accent,#c4f64a)]" />
                  {s.tag}
                </p>
                <p className="mt-4 text-[48px] leading-[100%] font-medium tracking-[-.02em] tabular-nums mobile:mt-3 mobile:text-[40px]">
                  <Roll value={s.value} />
                </p>
                <p className={`mt-2 text-[16px] leading-[150%] ${MUTED}`}>{s.label}</p>
              </div>
              <div className="mobile:w-[40%] mobile:shrink-0">
                <Viz kind={s.viz} />
              </div>
              </>
            );
            return s.viz === "globe" ? (
              <GlobeCard key={s.value} globeRef={globe} accent={accentRgb} tone={c.globe} style={slot(i)} className={`${CARD} p-6 mobile:p-5`}>{body}</GlobeCard>
            ) : (
              <li key={s.value} style={slot(i)} className={`${CARD} flex flex-col gap-6 p-6 mobile:flex-row mobile:items-end mobile:gap-4 mobile:p-5`}>{body}</li>
            );
          })}
        </ul>

        {/* 2. The hard question and the three choices */}
        <div className="mt-[120px] mobile:mt-20">
          <div ref={rQ} data-reveal="">
            <p style={slot(0)} className={`text-[16px] leading-[150%] ${MUTED}`}>{c.questionLabel}</p>
            <p style={slot(1)} className="mt-2 max-w-[820px] text-[32px] leading-[130%] font-medium mobile:text-[24px]">
              <Words text={c.question} />
            </p>
            <p style={slot(2)} className="mt-8 text-[16px] leading-[150%] font-medium mobile:mt-6">{c.choicesLead}</p>
          </div>
          <ol ref={rChoices} data-reveal="" className="mt-4 grid grid-cols-3 gap-5 mobile:grid-cols-1 mobile:gap-3">
            {c.choices.map((ch, i) => (
              <li
                key={ch.title}
                style={{ ...slot(i), ...(ch.picked ? { "--tint": "color-mix(in srgb, var(--wf-accent, #c4f64a) 12%, transparent)" } : null) }}
                className={`flex flex-col gap-3 rounded-[12px] border p-8 mobile:p-6 ${ch.picked ? "tint-rise border-[color-mix(in_srgb,var(--wf-accent,#c4f64a)_40%,transparent)] bg-[var(--dark-card,#0b0b0b)]" : "border-white/[.08] bg-[var(--dark-card,#0b0b0b)]"}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`flex items-center gap-2 text-[12px] leading-[150%] tracking-[.08em] tabular-nums ${ch.picked ? "text-[color:var(--wf-accent,#c4f64a)]" : "text-white/40"}`}>
                    <span aria-hidden="true" className={`size-[6px] rounded-full ${ch.picked ? "bg-[var(--wf-accent,#c4f64a)]" : "bg-white/[.24]"}`} />
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {ch.picked && <span className="text-[12px] leading-[150%] tracking-[.08em] text-[color:var(--wf-accent,#c4f64a)] uppercase">{c.pickedLabel}</span>}
                </div>
                <h3 className={`text-[20px] leading-[130%] font-medium ${ch.picked ? "text-white" : "text-white/[.64]"}`}>{ch.title}</h3>
                <p className={`text-[16px] leading-[150%] ${ch.picked ? "text-white/[.72]" : "text-white/[.48]"}`}>{ch.text}</p>
              </li>
            ))}
          </ol>
          <div ref={rNotes} data-reveal="" className="mt-8 grid grid-cols-2 gap-x-[36px] gap-y-4 mobile:mt-6 mobile:grid-cols-1">
            {c.pickedNotes.map((t, i) => (
              <p key={t} style={slot(i)} className={`text-[16px] leading-[150%] ${MUTED}`}>{t}</p>
            ))}
          </div>
        </div>

        {/* 3. What a Simulive session gives you */}
        <div className="mt-[120px] mobile:mt-20">
          <div ref={rPerksHd} data-reveal="">
            <h3 className="text-[28px] leading-[130%] font-medium mobile:text-[24px]">{c.perksTitle}</h3>
          </div>
          <ul ref={rPerks} data-reveal="" className="mt-8 grid grid-cols-4 gap-5 mobile:mt-6 mobile:grid-cols-1 mobile:gap-3 min-[900px]:max-[1100px]:grid-cols-2">
            {c.perks.map((p, i) => {
              const h = c.perkHues?.[p.hue] ?? HUES[p.hue];
              return (
                <li key={p.b} style={{ ...slot(i), "--tint": h.deep }} className={`${CARD} tint-rise flex flex-col gap-3 p-6`}>
                  <Glyph name={p.icon} className="mb-2 size-7" color={h.ink} />
                  <h4 className="text-[16px] leading-[140%] font-medium">{p.b}</h4>
                  <p className={`text-[16px] leading-[150%] ${MUTED}`}>{p.t}</p>
                </li>
              );
            })}
          </ul>
        </div>

        {/* 4. How offers are handled */}
        <div ref={rOffers} data-reveal="" className="mt-[120px] mobile:mt-20">
          <div className={`${CARD} grid grid-cols-10 gap-x-[36px] p-12 mobile:flex mobile:flex-col mobile:gap-8 mobile:p-6`}>
            <div className="col-span-4 flex flex-col gap-4">
              <h3 className="text-[28px] leading-[130%] font-medium mobile:text-[24px]">{o.title}</h3>
              {o.intro.map((t) => (
                <p key={t} className={`text-[16px] leading-[150%] ${MUTED}`}>{t}</p>
              ))}
              <div className="mt-6 border-t border-white/[.08] pt-6 mobile:mt-2">
                <p className="text-[48px] leading-[100%] font-medium tracking-[-.02em] text-[color:var(--wf-accent,#c4f64a)] tabular-nums">
                  <Roll value={o.stat.value} />
                </p>
                <p className="mt-2 text-[16px] leading-[150%] font-medium">{o.stat.label}</p>
                <p className={`mt-3 text-[16px] leading-[150%] ${MUTED}`}>{o.statText}</p>
              </div>
            </div>
            <div className="col-span-6 flex flex-col">
              <ol ref={rSteps} data-reveal="" className="flex flex-col">
                {o.steps.map((t, i) => (
                  <li key={t} style={slot(i + 2)} className="flex gap-5 border-b border-white/[.08] py-5 first:pt-0">
                    <span className="pt-[3px] text-[12px] leading-[150%] tracking-[.08em] text-white/40 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <p className="text-[16px] leading-[150%]">{t}</p>
                  </li>
                ))}
              </ol>
              {o.after.map((t) => (
                <p key={t} className={`mt-5 text-[16px] leading-[150%] ${MUTED}`}>{t}</p>
              ))}
              <p className="mt-auto rounded-[8px] bg-white/[.04] p-5 text-[16px] leading-[150%] text-white/[.72] mobile:mt-5">{o.note}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

WhyFree.propTypes = { content: PropTypes.object.isRequired };
