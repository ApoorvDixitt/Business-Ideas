import { useContext, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, animate, motion } from "framer-motion";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { arrangeLearners, hero } from "../../../content/v4/hero";
import { getRegion, resolveRegion } from "../../../utils/visitorRegion";

import { useAutoAdvance } from "../../../hooks/useAutoAdvance";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { bindUiSounds } from "../../../lib/v4/sound";
import HeroHeadline, { buildTimeline } from "./hero/HeroHeadline";
import LearnerFrame from "./hero/LearnerFrame";
import { HeroMobile } from "./hero/HeroMobile";
import { LeadButton } from "./shared/LeadButton";

const CANVAS_W = 1440;
const CANVAS_H = 784;
const PHOTO_H = 808;
// Every learner photo puts the face at this share of its width: a taller canvas crops the photo about it,
// so the face never moves sideways.
const FACE_X = 2020 / 2880;

/** The window's height, kept current. */
function useViewportHeight() {
  const [vh, setVh] = useState(() => window.innerHeight);
  useEffect(() => {
    const on = () => setVh(window.innerHeight);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return vh;
}

const learners = hero.learners;
// Visitors outside India start on the first learner (the order puts their lineup first); in India a random one.
const initialIndex = () => (getRegion() === "out" ? 0 : Math.floor(Math.random() * learners.length));

// Desktop is a fixed 1440x784 canvas that scales as one unit below 1440 and is capped at 1 (centred) above
// it. It always fills the first screen: on a window taller than the design the canvas grows to the window's
// height, the photo covers it (held at the face, so faces stay put) and the copy and frame move down by half
// the extra, which keeps every face centred in the frame.
function useCanvasScale(designWidth) {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      if (width <= 0) return;
      const next = Math.min(width / designWidth, 1);
      setScale(next);
      setOffsetX(Math.max(0, (width - designWidth * next) / 2));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [designWidth]);
  return { ref, scale, offsetX };
}

// Preloads every learner photo; cycle waits for the next one.
function usePreloaded() {
  const [loaded, setLoaded] = useState(() => learners.map(() => false));
  useEffect(() => {
    let cancelled = false;
    learners.forEach((l, i) => {
      const img = new Image();
      const done = () =>
        !cancelled &&
        setLoaded((prev) => {
          if (prev[i]) return prev;
          const next = [...prev];
          next[i] = true;
          return next;
        });
      img.onload = done;
      img.onerror = done;
      img.src = l.img;
    });
    return () => { cancelled = true; };
  }, []);
  return loaded;
}

/** Two learners carry the same headline (it's fixed for everyone today). */
function sameHeadline(a, b) {
  const key = (l) => `${l.line1}|${l.line2.map((seg) => `${seg.strike ? "~" : ""}${seg.text}`).join("")}`;
  return key(a) === key(b);
}

function useHeroOrchestration() {
  const [startIndex] = useState(initialIndex);
  const loaded = usePreloaded();
  const loadedRef = useRef(loaded);
  useEffect(() => { loadedRef.current = loaded; }, [loaded]);

  const cycle = useAutoAdvance({
    count: learners.length,
    durationMs: hero.slideDurationMs,
    isReady: (i) => loadedRef.current[i],
    initialIndex: startIndex,
  });
  const { reducedMotion } = cycle;
  const [displayIndex, setDisplayIndex] = useState(cycle.index);
  const [phase, setPhase] = useState("headline");
  const [typingMs, setTypingMs] = useState(() => buildTimeline(learners[cycle.index].line2).total);
  const [sweepKey, setSweepKey] = useState(0);
  const prevIndexRef = useRef(cycle.index);
  const timersRef = useRef([]);

  // Initial reveal on mount.
  useEffect(() => {
    if (reducedMotion) {
      const id = setTimeout(() => setPhase("idle"), 0);
      return () => clearTimeout(id);
    }
    const duration = buildTimeline(learners[prevIndexRef.current].line2).total;
    timersRef.current = [
      setTimeout(() => setPhase("typing"), 700),
      setTimeout(() => setPhase("enter"), 700 + duration),
      setTimeout(() => setPhase("idle"), 700 + duration + 300),
    ];
    return () => timersRef.current.forEach(clearTimeout);
  }, [reducedMotion]);

  // Slide change.
  useEffect(() => {
    if (cycle.index === prevIndexRef.current) return;
    const prevIndex = prevIndexRef.current;
    prevIndexRef.current = cycle.index;
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    const nextIndex = cycle.index;
    if (reducedMotion) {
      const id = setTimeout(() => { setDisplayIndex(nextIndex); setPhase("idle"); }, 0);
      timersRef.current = [id];
      return () => timersRef.current.forEach(clearTimeout);
    }

    // The same headline for the next learner isn't retyped, so nothing waits on it.
    const typingDuration = sameHeadline(learners[prevIndex], learners[nextIndex]) ? 0 : buildTimeline(learners[nextIndex].line2).total;
    timersRef.current = [
      setTimeout(() => {
        setPhase("exit");
        setTypingMs(typingDuration);
        setSweepKey((k) => k + 1);
      }, 0),
      setTimeout(() => { setDisplayIndex(nextIndex); setPhase("headline"); }, 200),
      setTimeout(() => setPhase("typing"), 200 + 300),
      setTimeout(() => setPhase("enter"), 200 + 300 + typingDuration),
      setTimeout(() => setPhase("idle"), 200 + 300 + typingDuration + 300),
    ];
    return () => timersRef.current.forEach(clearTimeout);
  }, [cycle.index, reducedMotion]);

  useEffect(() => () => timersRef.current.forEach(clearTimeout), []);

  // Once the first reveal has played, a headline shared with the next learner stays put.
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    if (phase === "idle" && !revealed) setRevealed(true);
  }, [phase, revealed]);
  const headlineStill = revealed && sameHeadline(learners[displayIndex], learners[cycle.index]);

  return { cycle, reducedMotion, displayIndex, phase, typingMs, sweepKey, headlineStill };
}

// Subline — fades with each slide.
function Subline({ text, displayKey, reducedMotion }) {
  return (
    <div className="mt-3 h-[38px] w-[436px] text-[14px] leading-[135%] text-white/[.52]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={displayKey}
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.3, ease: "easeOut" }}
        >
          {text}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

// Decorative glow ellipses (pre-blurred SVG from Figma).
function GlowEllipses({ clip = true, left = 0 }) {
  const glow = "pointer-events-none absolute max-w-none opacity-60 mix-blend-overlay";
  return (
    <div
      className={`pointer-events-none absolute top-0 ${clip ? "inset-0 overflow-hidden" : ""}`}
      aria-hidden="true"
      style={clip ? undefined : { left, width: CANVAS_W, height: CANVAS_H }}
    >
      <img
        src="/images/v4/homepage/hero/glow-ellipse-desktop.svg"
        alt=""
        className={glow}
        style={{ left: -112.94, top: -446.79, width: 1490.5, height: 1377.12, transform: "rotate(26.85deg)" }}
      />
      <img
        src="/images/v4/homepage/hero/glow-ellipse-desktop.svg"
        alt=""
        className={glow}
        style={{ left: -255.95, top: -590.79, width: 1490.5, height: 1377.12, transform: "rotate(26.85deg)" }}
      />
    </div>
  );
}

const GRADED = "grayscale(0.85) brightness(0.74) contrast(0.96)";
const COLOUR = "grayscale(0) brightness(1) contrast(1)";
const gradeTransition = (graded, bloomMs) =>
  graded
    ? { duration: 0.35, ease: "easeOut" }
    : { duration: Math.max(0.9, bloomMs / 1000 + 0.25), ease: [0.33, 0, 0.2, 1] };

// Above 1440 the canvas stays at native size (scaling it up blurred the photo and pushed the content off the
// page grid). The background still runs edge to edge: the photo's outer EDGE_PX columns are stretched across
// each side margin and softened, so the colour carries on from the photo's own edge.
const EDGE_PX = 8;
// The photo's depth layer is scaled 1.03 about its centre, so the column at the canvas edge is this far in
// from the image's own edge.
const DEPTH_INSET = (CANVAS_W * (1 - 1 / 1.03)) / 2;
// The photo fades out over its last FEATHER px on each side, onto the strips, which run that far into the
// canvas, so there's no seam where they meet.
const FEATHER = 80;
const FEATHER_MASK = `linear-gradient(to right, transparent, #000 ${FEATHER}px, #000 calc(100% - ${FEATHER}px), transparent)`;

function HeroBleed({ index, reducedMotion, graded, bloomMs, margin, height, photoH }) {
  const strip = margin + FEATHER;
  // The strip's image overhangs the page edge and top by OVERHANG so the blur never pulls in the dark page
  // background at the edges.
  const OVERHANG = 40;
  // The painted layer runs OVERHANG past both ends of its strip (clipped), so the blur never fades to
  // transparent at the page edge or at the photo.
  const layer = strip + 2 * OVERHANG;
  // Magnification that maps EDGE_PX canvas columns onto the layer.
  const mag = layer / EDGE_PX;
  // A taller photo is wider too, cropped about the face: start from the crop's edge columns.
  const photoW = CANVAS_W * (photoH / PHOTO_H);
  const stretched = photoW * mag;
  const insetLeft = -(DEPTH_INSET + FACE_X * (photoW - CANVAS_W)) * mag;
  const insetRight = -(DEPTH_INSET + (1 - FACE_X) * (photoW - CANVAS_W)) * mag;
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden"
      style={{ height }}
      initial={false}
      animate={{ filter: graded && !reducedMotion ? GRADED : COLOUR }}
      transition={gradeTransition(graded, bloomMs)}
    >
      {learners.map((l, i) => (
        <div
          key={l.img}
          className="absolute inset-0"
          style={{ opacity: i === index ? 1 : 0, transition: reducedMotion ? "none" : `opacity ${WIPE_S}s ease` }}
        >
          {["left", "right"].map((side) => (
            // A background (not a giant <img>) so only the visible strip is painted.
            <div key={side} className="absolute top-0 overflow-hidden" style={{ [side]: 0, width: strip, height: photoH }}>
              <div
                className="absolute blur-[16px]"
                style={{
                  [side]: -OVERHANG,
                  top: -OVERHANG,
                  width: layer,
                  height: photoH + OVERHANG,
                  backgroundImage: `url(${l.img})`,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: `${stretched}px ${photoH + OVERHANG}px`,
                  backgroundPosition: side === "left" ? `${insetLeft}px 0` : `right ${insetRight}px top 0`,
                }}
              />
            </div>
          ))}
        </div>
      ))}
    </motion.div>
  );
}

// Next photo is revealed by a soft diagonal wipe with a faint sheen riding just behind its edge, settling
// from a touch of scale as it arrives; the previous photo stays underneath until it ends. On-screen
// movement, so an ease-in-out, kept gentle; the wide edge reads as light moving, not a curtain.
const WIPE_S = 1.1;
const WIPE_EASE = [0.6, 0, 0.3, 1];
const WIPE_MASK = "linear-gradient(100deg, #000 calc(var(--wipe) - 32%), transparent var(--wipe))";
const WIPE_LIGHT =
  "linear-gradient(100deg, transparent calc(var(--wipe) - 48%), rgba(255,255,255,0.1) calc(var(--wipe) - 28%), transparent calc(var(--wipe) - 6%))";

// Main photo layer with diagonal wipe transition. `feather` fades the side edges onto the HeroBleed strips
// (wider than 1440); `photoH` is the photo's height (taller than the design on a tall window).
function HeroBackground({ index, reducedMotion, graded, bloomMs, feather, photoH }) {
  return (
    <div
      className="absolute inset-x-0 top-0 overflow-hidden"
      style={{ height: photoH, ...(feather && { maskImage: FEATHER_MASK, WebkitMaskImage: FEATHER_MASK }) }}
    >
      {/* Farthest depth layer, oversized slightly so its drift never reveals an edge. */}
      <div data-depth={10} data-depth-scale={1.03} className="absolute inset-0 will-change-transform">
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={{ filter: graded && !reducedMotion ? GRADED : COLOUR }}
          transition={gradeTransition(graded, bloomMs)}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={index}
              className="absolute inset-0"
              initial={reducedMotion ? { opacity: 0 } : { "--wipe": "-20%", zIndex: 1 }}
              animate={reducedMotion ? { opacity: 1 } : { "--wipe": "140%", zIndex: 1 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { zIndex: 0, opacity: 0, transition: { opacity: { delay: WIPE_S, duration: 0.01 } } }
              }
              transition={{ duration: reducedMotion ? 0.2 : WIPE_S, ease: WIPE_EASE }}
              style={reducedMotion ? undefined : { maskImage: WIPE_MASK, WebkitMaskImage: WIPE_MASK }}
            >
              <motion.img
                src={learners[index].img}
                alt={[learners[index].name, learners[index].program].filter(Boolean).join(", ")}
                className="absolute inset-0 size-full max-w-none object-cover"
                style={{ objectPosition: `${FACE_X * 100}% 0`, transformOrigin: `${FACE_X * 100}% 50%` }}
                // The new photo settles into place as it's revealed (about the face, so the face holds still-ish).
                initial={reducedMotion ? false : { scale: 1.03 }}
                animate={{ scale: 1 }}
                transition={{ duration: WIPE_S + 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
              {!reducedMotion && (
                <div className="pointer-events-none absolute inset-0 mix-blend-screen" style={{ background: WIPE_LIGHT }} />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

// Depth parallax on fine-pointer devices.
const POWER3_OUT = [0.215, 0.61, 0.355, 1];
function useDepthParallax(rootRef, disabled) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || disabled || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const layers = Array.from(root.querySelectorAll("[data-depth]")).map((el) => {
      const scale = Number(el.dataset.depthScale ?? 1);
      if (scale !== 1) el.style.scale = String(scale);
      return { el, depth: Number(el.dataset.depth) };
    });
    const apply = (nx, ny) =>
      layers.forEach((l) => {
        animate(l.el, { x: -nx * l.depth, y: -ny * l.depth }, { duration: 1.1, ease: POWER3_OUT });
      });
    const onMove = (e) =>
      apply((e.clientX / window.innerWidth - 0.5) * 2, (e.clientY / window.innerHeight - 0.5) * 2);
    const onLeave = () => apply(0, 0);
    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      layers.forEach((l) => { l.el.style.transform = ""; l.el.style.scale = ""; });
    };
  }, [rootRef, disabled]);
}

export function Hero() {
  const isMobile = useIsMobile();
  useEffect(() => bindUiSounds(), []);
  // The learner order depends on where the visitor is (their IP, asked once per session), so the hero
  // renders once that is known: at once when it is already known, otherwise after a moment (1.5s at most).
  const [ready, setReady] = useState(() => {
    const known = getRegion();
    if (known) arrangeLearners(known);
    return !!known;
  });
  useEffect(() => {
    if (ready) return undefined;
    let live = true;
    resolveRegion().then((region) => {
      if (!live) return;
      arrangeLearners(region);
      setReady(true);
    });
    return () => {
      live = false;
    };
  }, [ready]);
  if (!ready) return <div id="v4-hero" aria-hidden="true" className="w-full bg-v4-ink" style={{ height: "100svh" }} />;
  return isMobile ? <HeroMobile /> : <HeroDesktop />;
}

function HeroDesktop() {
  const { cycle, reducedMotion, displayIndex, phase, typingMs, sweepKey, headlineStill } = useHeroOrchestration();
  const rootRef = useRef(null);
  const displaySlide = learners[displayIndex];
  // The grey "before" grade belongs to a headline being retyped; a headline that stays put skips it.
  const graded = !headlineStill && (phase === "exit" || phase === "headline");
  useDepthParallax(rootRef, reducedMotion);
  const { currency } = useContext(CurrencyContext);
  const isUSD = currency === "USD";
  const startTime = isUSD ? "11 AM EST" : hero.startTime;

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") cycle.prev();
    if (e.key === "ArrowRight") cycle.next();
  };

  const { ref: scaleRef, scale, offsetX } = useCanvasScale(CANVAS_W);
  // Fill the first screen: the canvas grows to the window's height, the content centred in it.
  const vh = useViewportHeight();
  const H = Math.max(CANVAS_H, Math.ceil(vh / scale));
  const dy = Math.round((H - CANVAS_H) / 2);
  const photoH = H + (PHOTO_H - CANVAS_H);

  return (
    <div
      id="v4-hero"
      ref={rootRef}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="relative w-full outline-none font-fira-sans"
      aria-roledescription="carousel"
    >
      <div ref={scaleRef} className="relative w-full overflow-hidden bg-v4-ink" style={{ height: H * scale }}>
        {offsetX > 0 && (
          <HeroBleed
            index={cycle.index}
            reducedMotion={reducedMotion}
            graded={graded}
            bloomMs={typingMs}
            margin={offsetX}
            height={H}
            photoH={photoH}
          />
        )}
        <section
          aria-label="Learner stories"
          className="absolute top-0 left-0 overflow-hidden"
          style={{
            width: CANVAS_W,
            height: H,
            transform: `translateX(${offsetX}px) scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <HeroBackground
            index={cycle.index}
            reducedMotion={reducedMotion}
            graded={graded}
            bloomMs={typingMs}
            feather={offsetX > 0}
            photoH={photoH}
          />

          {/* The design's 784px of content, centred in a taller canvas. */}
          <div className="absolute inset-x-0" style={{ top: dy, height: CANVAS_H }}>
            {/* Left copy block */}
            <div className="absolute w-[459px]" style={{ left: 153, top: 247 }}>
              <HeroHeadline
                phase={phase}
                displayKey={displayIndex}
                reducedMotion={reducedMotion}
                still={headlineStill}
                line1={displaySlide.line1}
                line2={displaySlide.line2}
                className="[font-feature-settings:'salt'_1]"
                line1ClassName="text-[46px] font-medium leading-[110%] tracking-[-0.92px] text-white"
                line2ClassName="text-[46px] font-medium leading-[110%] tracking-[-0.92px] text-white"
              />
              <Subline text="Create AI assistants, apps, and automations for the work you already do. Start with the free, hands-on Gen AI Training." displayKey={0} reducedMotion={reducedMotion} />

              <div className="mt-8 flex items-start gap-9">
                <div className="flex flex-col gap-1 text-[14px] whitespace-nowrap">
                  <span className="leading-[140%] text-white/[.52]">{hero.labels.startDate}</span>
                  <span className="leading-[120%] font-medium text-white tabular-nums">{hero.startDate}</span>
                </div>
                <div className="flex flex-col gap-1 text-[14px] whitespace-nowrap">
                  <span className="leading-[140%] text-white/[.52]">{hero.labels.startTime}</span>
                  <span className="leading-[120%] font-medium text-white tabular-nums">{startTime}</span>
                </div>
                <LeadButton
                  glowLime
                  id="v4-hero-cta"
                  className="!h-[41px] !w-[230px] !text-[14px] !tracking-[0.2px]"
                >
                  {hero.cta.label}
                </LeadButton>
              </div>
            </div>

            <LearnerFrame
              displaySlide={displaySlide}
              displayIndex={displayIndex}
              phase={phase}
              progress={cycle.progress}
              reducedMotion={reducedMotion}
              sweepKey={sweepKey}
              onPauseChange={cycle.setPaused}
              onPrev={cycle.prev}
              onNext={cycle.next}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

Subline.propTypes = {
  text: PropTypes.string.isRequired,
  displayKey: PropTypes.number.isRequired,
  reducedMotion: PropTypes.bool.isRequired,
};

GlowEllipses.propTypes = {
  clip: PropTypes.bool,
  left: PropTypes.number,
};

HeroBleed.propTypes = {
  index: PropTypes.number.isRequired,
  reducedMotion: PropTypes.bool.isRequired,
  graded: PropTypes.bool.isRequired,
  bloomMs: PropTypes.number.isRequired,
  margin: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
  photoH: PropTypes.number.isRequired,
};

HeroBackground.propTypes = {
  index: PropTypes.number.isRequired,
  reducedMotion: PropTypes.bool.isRequired,
  graded: PropTypes.bool.isRequired,
  bloomMs: PropTypes.number.isRequired,
  feather: PropTypes.bool.isRequired,
  photoH: PropTypes.number.isRequired,
};
