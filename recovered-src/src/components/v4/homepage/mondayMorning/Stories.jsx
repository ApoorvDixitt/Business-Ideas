import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { stories } from "../../../../content/v4/stories";
import { useAutoAdvance } from "../../../../hooks/useAutoAdvance";
import { useSound } from "../../../../hooks/useSound";

// Learners of the given stories content (the homepage's by default).
const dataOf = (content) => {
  const learners = content.learners;
  const N = learners.length;
  return { learners, N, at: (k) => learners[((k % N) + N) % N] };
};

// Card tint per learner (optional `tint: [glow, base]`); .st-tint in index.css blends between learners.
const tintVars = (t) => ({ "--st1": t[0], "--st2": t[1] });
// Active name edge: lime, or white on the dark Orchestrator card (`fitPortraits`).
const activeEdge = (white) => (white ? "#fafef1" : "#c4f64a");

const PITCH = 79.8;
const SLOT_Y = -24 + 3 * PITCH;
const BEFORE = 8;
const AFTER = 8;

const SMOOTH = [0.65, 0, 0.35, 1];
const GLIDE = { duration: 0.8, ease: SMOOTH };

const PORTRAIT = {
  initial: { opacity: 0, scale: 1.015 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.8, delay: 0.2, ease: SMOOTH } },
  exit: { opacity: 0, transition: { duration: 0.4, ease: SMOOTH } },
};
const QUOTE = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.25, ease: [0.23, 1, 0.32, 1] } },
  exit: { opacity: 0, y: -4, transition: { duration: 0.25, ease: SMOOTH } },
};
const STILL = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0 } },
  exit: { opacity: 0, transition: { duration: 0 } },
};

const FACE_X = 1000;
const HAIR_TOP = 80;
const CARD_H = 640;

export function Stories({ content = stories }) {
  const stories = content;
  const { learners, N, at } = dataOf(content);
  const fit = !!content.fitPortraits;
  const sound = useSound();
  const cycle = useAutoAdvance({
    count: N,
    durationMs: stories.advanceMs,
    initialIndex: stories.startIndex,
    wrap: false,
    trackProgress: false,
  });
  const { index: active, reducedMotion } = cycle;
  const learner = at(active);
  const glide = reducedMotion ? { duration: 0 } : GLIDE;
  const portraitMotion = reducedMotion ? STILL : PORTRAIT;
  const quoteMotion = reducedMotion ? STILL : QUOTE;

  useEffect(() => {
    new Set(learners.map((l) => l.portrait)).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [learners]);

  const ks = [];
  for (let k = active - BEFORE; k <= active + AFTER; k++) ks.push(k);

  return (
    <div
      {...cycle.hoverProps}
      className={`relative isolate h-[640px] overflow-clip rounded-[12px] border border-white/[.32]${learner.tint ? " st-tint" : ""}`}
      style={learner.tint ? tintVars(learner.tint) : { backgroundImage: "linear-gradient(76.99deg, rgb(26,35,9) 10.615%, rgb(5,7,2) 46.849%, rgb(16,18,20) 89.385%)" }}
    >
      {/* Names list */}
      <div
        role="group"
        aria-label={stories.groupLabel}
        className="absolute inset-y-0 left-[112px] w-[260px] [mask-image:linear-gradient(to_bottom,transparent,#000_96px,#000_calc(100%-96px),transparent)]"
      >
        {ks.map((k) => {
          const on = k === active;
          return (
            <motion.button
              key={k}
              type="button"
              aria-pressed={on}
              onClick={() => {
                if (k !== active) { sound.stageTick(); sound.vibrate(8); }
                cycle.goTo(k);
              }}
              initial={false}
              animate={{
                y: SLOT_Y + (k - active) * PITCH,
                color: on ? "#f5f3ef" : "#d6d7da",
                borderColor: on ? activeEdge(fit) : "rgba(255,255,255,0.32)",
                boxShadow: on ? `0 0 0 0.5px ${activeEdge(fit)}` : "0 0 0 0px rgba(196,246,74,0)",
              }}
              whileHover={on ? undefined : { borderColor: "rgba(255,255,255,0.5)", transition: { duration: 0.2 } }}
              transition={glide}
              className="absolute top-0 left-0 flex cursor-pointer items-center rounded-[8px] border-[1.5px] bg-[rgba(17,19,21,0.72)] p-[16.5px] text-[24px] leading-[120%] font-medium tracking-[-0.48px] whitespace-nowrap"
            >
              {at(k).name}
            </motion.button>
          );
        })}
      </div>

      {/* Quote card */}
      <figure
        aria-live="polite"
        className={`absolute top-[188px] ${fit ? "left-[420px]" : "left-[478px]"} flex w-[421px] flex-col gap-7 overflow-clip rounded-[12px] border border-white/[.32] bg-[rgba(23,25,28,0.92)] p-6 shadow-[0_18px_48px_-10px_rgba(0,0,0,0.54)] backdrop-blur-[14px]`}
      >
        <p className={`text-[20px] leading-none uppercase ${fit ? "text-white/[.64]" : "text-[#c4f64a]"}`}>{stories.label}</p>
        <div className="grid">
          <AnimatePresence initial={false}>
            <motion.div key={active} {...quoteMotion} className="col-start-1 row-start-1 flex flex-col gap-7">
              <blockquote className="w-[373px] text-[24px] leading-[130%] text-[#f5f3ef]">{learner.quote}</blockquote>
              <figcaption className="flex flex-col gap-px whitespace-nowrap">
                <span className="text-[16px] leading-[130%] font-medium tracking-[0.04px] text-[#f5f3ef]">{learner.name}</span>
                <span className="text-[16px] leading-[135%] text-[#a8aaaf]">{learner.role}</span>
              </figcaption>
            </motion.div>
          </AnimatePresence>
        </div>
      </figure>

      {/* Shade on right */}
      <div aria-hidden="true" className="absolute top-[-1px] left-[839px] h-[640px] w-[294px] bg-gradient-to-r from-[rgba(17,19,21,0)] to-[rgba(8,9,10,0.36)]" />

      {/* Portrait */}
      <AnimatePresence initial={false}>
        {fit ? (
          // Whole figure standing on the card's bottom edge, inside its right edge, in front of the quote card.
          <motion.img
            key={active}
            src={learner.portrait}
            alt={learner.name}
            {...portraitMotion}
            style={{ transformOrigin: "50% 100%", objectPosition: "right bottom" }}
            className="pointer-events-none absolute right-0 bottom-0 left-[760px] h-[600px] w-[calc(100%-760px)] max-w-none object-contain"
          />
        ) : learner.portraitFit === "figma" ? (
          <motion.img
            key={active}
            src={learner.portrait}
            alt={learner.name}
            {...portraitMotion}
            style={{ transformOrigin: "50% 100%" }}
            className="pointer-events-none absolute top-2 right-[-211px] h-[630px] w-[607px] max-w-none object-fill"
          />
        ) : (
          <motion.img
            key={active}
            src={learner.portrait}
            alt={learner.name}
            {...portraitMotion}
            style={{
              transformOrigin: "50% 100%",
              left: FACE_X,
              height: (CARD_H - HAIR_TOP) / (1 - (learner.portraitHairTop ?? 0)),
              translate: `${-(learner.portraitFaceX ?? 0.5) * 100}% 0`,
            }}
            className="pointer-events-none absolute bottom-0 w-auto max-w-none"
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---- Mobile (Figma 303:1739, 332×417) ---- */

const M_SLOT_X = 66;
const M_PILL_GAP = 8;
const M_CARD_H = 417;
const M_PORTRAIT = { left: -31, width: 285, height: 269 };
const M_FACE_X = 104;
const M_HAIR_TOP = 160;
const M_PILLS_EACH_SIDE = 6;

const PILL = "flex cursor-pointer items-center justify-center rounded-[8px] border px-4 py-[10px] text-[16px] leading-[135%] font-semibold tracking-[-0.32px] whitespace-nowrap text-white";

function usePillWidths(learners) {
  const ref = useRef(null);
  const [widths, setWidths] = useState(() => learners.map((l) => l.name.length * 9 + 34));
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setWidths(Array.from(el.children, (c) => c.offsetWidth));
    measure();
    document.fonts?.ready.then(measure);
  }, []);
  return { ref, widths };
}

export function StoriesMobile({ content = stories }) {
  const stories = content;
  const { learners, N, at } = dataOf(content);
  const fit = !!content.fitPortraits;
  const right = content.mobileLayout === "portrait-right";
  const sound = useSound();
  const cycle = useAutoAdvance({ count: N, durationMs: stories.advanceMs, initialIndex: stories.startIndex, wrap: false, trackProgress: false });
  const { index: active, reducedMotion } = cycle;
  const learner = at(active);
  const glide = reducedMotion ? { duration: 0 } : GLIDE;
  const portraitMotion = reducedMotion ? STILL : PORTRAIT;
  const quoteMotion = reducedMotion ? STILL : QUOTE;
  const { ref: measureRef, widths } = usePillWidths(learners);

  useEffect(() => {
    new Set(learners.map((l) => l.portrait)).forEach((src) => { const img = new Image(); img.src = src; });
  }, [learners]);

  const w = (k) => widths[((k % N) + N) % N];
  const offset = (k) => {
    let x = 0;
    if (k > active) for (let j = active; j < k; j++) x += w(j) + M_PILL_GAP;
    else for (let j = k; j < active; j++) x -= w(j) + M_PILL_GAP;
    return x;
  };
  const ks = [];
  for (let k = active - M_PILLS_EACH_SIDE; k <= active + M_PILLS_EACH_SIDE; k++) ks.push(k);

  const select = (k) => {
    if (k === active) return;
    sound.stageTick();
    sound.vibrate(8);
    cycle.goTo(k);
  };

  return (
    <div
      {...cycle.hoverProps}
      onPointerDown={() => cycle.setPaused(true)}
      onPointerUp={(e) => e.pointerType !== "mouse" && cycle.setPaused(false)}
      onPointerCancel={() => cycle.setPaused(false)}
      className={`relative isolate overflow-clip rounded-[12px] border border-white/[.32]${learner.tint ? " st-tint m" : ""}`}
      style={learner.tint ? { height: M_CARD_H, ...tintVars(learner.tint) } : { height: M_CARD_H, backgroundImage: "linear-gradient(-37.07deg, rgb(26,35,9) 21.006%, rgb(5,7,2) 46.827%, rgb(16,18,20) 77.139%)" }}
    >
      {/* Hidden row measuring each pill's width */}
      <div ref={measureRef} aria-hidden="true" className="pointer-events-none invisible absolute top-0 left-0 flex">
        {learners.map((l) => <span key={l.name} className={PILL}>{l.name}</span>)}
      </div>

      {/* Pill row: endless, active always at M_SLOT_X */}
      <div role="group" aria-label={stories.groupLabel} className="absolute inset-x-0 top-[25px] h-[44px]">
        {ks.map((k) => {
          const on = k === active;
          return (
            <motion.button
              key={k}
              type="button"
              aria-pressed={on}
              tabIndex={Math.abs(k - active) > 2 ? -1 : 0}
              onClick={() => select(k)}
              initial={false}
              animate={{
                x: M_SLOT_X + offset(k),
                borderColor: on ? activeEdge(fit) : "rgba(255,255,255,0.32)",
                backgroundColor: on ? "#202225" : "rgba(17,19,21,0.72)",
              }}
              transition={glide}
              className={`absolute top-0 left-0 ${PILL}`}
            >
              {at(k).name}
            </motion.button>
          );
        })}
      </div>

      {/* Quote card, flush right */}
      <figure
        aria-live="polite"
        className={`${right ? "absolute top-[99px] left-[37px] w-[320px] [&_blockquote]:max-w-[170px] [&_figcaption]:max-w-[190px] [&_figcaption]:whitespace-normal" : "absolute top-[98px] right-0 w-[218px]"} flex flex-col gap-[15px] overflow-clip rounded-[12px] border border-white/[.32] bg-[rgba(23,25,28,0.92)] p-6 shadow-[0_18px_48px_0_rgba(0,0,0,0.54)] backdrop-blur-[14px]`}
      >
        <p className={`text-[12px] leading-none uppercase ${fit ? "text-white/[.64]" : "text-white"}`}>{stories.label}</p>
        <div className="grid">
          <AnimatePresence initial={false}>
            <motion.div key={active} {...quoteMotion} className="col-start-1 row-start-1 flex flex-col gap-[15px]">
              <blockquote className="text-[16px] leading-[135%] text-white">{learner.quote}</blockquote>
              <figcaption className="flex flex-col gap-px text-[12px] whitespace-nowrap">
                <span className="leading-[130%] font-medium tracking-[0.03px] text-[#f5f3ef]">{learner.name}</span>
                <span className="leading-[135%] text-[#a8aaaf]">{learner.role}</span>
              </figcaption>
            </motion.div>
          </AnimatePresence>
        </div>
      </figure>

      {/* Portrait standing on bottom edge — left-anchored, flipped */}
      <AnimatePresence initial={false}>
        {learner.portraitFit === "figma" ? (
          <motion.div
            key={active} {...portraitMotion}
            style={{ transformOrigin: "50% 100%", position: "absolute", bottom: 0, left: 0, width: M_PORTRAIT.width, height: M_PORTRAIT.height }}
            className="pointer-events-none"
          >
            <img src={learner.portrait} alt={learner.name}
              style={{ width: "100%", height: "100%", objectFit: "fill", transform: "scaleX(-1)", maxWidth: "none" }}
            />
          </motion.div>
        ) : (
          <motion.div
            key={active} {...portraitMotion}
            style={{
              transformOrigin: "50% 100%",
              position: "absolute",
              bottom: 0,
              ...(right ? { right: 0 } : { left: 0 }),
              height: Math.min((M_CARD_H - M_HAIR_TOP) / (1 - (learner.portraitHairTop ?? 0)), right ? 230 : 260),
            }}
            className="pointer-events-none"
          >
            <img src={learner.portrait} alt={learner.name}
              style={{ height: "100%", width: "auto", transform: right ? "none" : "scaleX(-1)", maxWidth: "none", display: "block" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
