import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import { chipPosition } from "../../../../content/v4/hero";
import { roundedRectClockwisePath } from "./roundedRectPath";
import { ArrowCircleIcon } from "./ArrowCircleIcon";

const BORDER_WIDTH = 1.5;
const RADIUS = 24;

LearnerFrame.propTypes = {
  displaySlide: PropTypes.shape({
    name: PropTypes.string,
    program: PropTypes.string,
    quote: PropTypes.string,
    chips: PropTypes.arrayOf(PropTypes.string),
    arrowColor: PropTypes.string,
    cardTint: PropTypes.string,
  }).isRequired,
  displayIndex: PropTypes.number.isRequired,
  phase: PropTypes.oneOf(["exit", "headline", "typing", "enter", "idle"]).isRequired,
  progress: PropTypes.number.isRequired,
  reducedMotion: PropTypes.bool.isRequired,
  sweepKey: PropTypes.number.isRequired,
  onPauseChange: PropTypes.func.isRequired,
  onPrev: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
};

export default function LearnerFrame({
  displaySlide,
  displayIndex,
  phase,
  progress,
  reducedMotion,
  sweepKey,
  onPauseChange,
  onPrev,
  onNext,
}) {
  const containerRef = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const box = entry.contentRect;
      setSize({ width: box.width, height: box.height });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const path =
    size.width && size.height
      ? roundedRectClockwisePath(size.width, size.height, RADIUS, BORDER_WIDTH / 2)
      : "";
  const contentVisible = phase === "idle" || phase === "enter";

  return (
    <div
      ref={containerRef}
      data-depth={16}
      className="absolute rounded-[24px] will-change-transform"
      style={{ left: "calc(50% + 85px)", top: 191, width: 429, height: 488 }}
      onPointerEnter={() => onPauseChange(true)}
      onPointerLeave={() => onPauseChange(false)}
    >
      {size.width > 0 && (
        <svg
          className="pointer-events-none absolute inset-0 overflow-visible"
          width={size.width}
          height={size.height}
          viewBox={`0 0 ${size.width} ${size.height}`}
        >
          {/* Static border track */}
          <path
            d={path}
            pathLength={1}
            fill="none"
            stroke="white"
            strokeOpacity={0.28}
            strokeWidth={BORDER_WIDTH}
          />
          {/* Progress fill */}
          <path
            d={path}
            pathLength={1}
            fill="none"
            stroke="white"
            strokeWidth={BORDER_WIDTH}
            strokeDasharray={1}
            strokeDashoffset={reducedMotion ? 0 : 1 - progress}
            style={{ transition: reducedMotion ? "stroke-dashoffset 0.2s linear" : undefined }}
          />
          {/* Glint: a short soft dash that runs once around the border on each slide change: a quiet sheen, not a flash. */}
          {!reducedMotion && sweepKey > 0 && (
            <motion.path
              key={sweepKey}
              d={path}
              pathLength={1}
              fill="none"
              stroke="white"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeDasharray="0.12 0.88"
              initial={{ strokeDashoffset: 0.12, opacity: 0 }}
              animate={{ strokeDashoffset: -0.88, opacity: [0, 0.6, 0.6, 0] }}
              transition={{
                duration: 1.4,
                ease: [0.45, 0, 0.25, 1],
                opacity: { duration: 1.4, times: [0, 0.15, 0.65, 1] },
              }}
              style={{ filter: "drop-shadow(0 0 4px rgba(255,255,255,0.55))" }}
            />
          )}
        </svg>
      )}

      {/* Prev / Next arrows */}
      {[
        { label: "Previous story", onClick: onPrev, left: 0, flip: true, sound: "stepPrev" },
        { label: "Next story", onClick: onNext, left: "100%", flip: false, sound: "stepNext" },
      ].map((arrow) => (
        <div
          key={arrow.label}
          className="absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
          style={{ left: arrow.left }}
        >
          <motion.button
            type="button"
            aria-label={arrow.label}
            onClick={arrow.onClick}
            // One quiet snap per press: a touch higher going forward, lower going back.
            data-sound-press={arrow.sound}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.88 }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full"
          >
            <ArrowCircleIcon
              color={displaySlide.arrowColor}
              className={`${arrow.flip ? "rotate-180 scale-y-[-1] " : ""}drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]`}
            />
          </motion.button>
        </div>
      ))}

      {/* Outcome chips — nearest depth layer */}
      <div data-depth={10} className="pointer-events-none absolute inset-0 will-change-transform">
        <AnimatePresence>
          {contentVisible &&
            displaySlide.chips.map((chip, i) => {
              const pos = chipPosition(displayIndex, i, displaySlide.chips.length);
              return (
                <motion.div
                  key={`${displayIndex}-${i}`}
                  // A short blur bridges the swap, so it reads as one change, not two chips crossing.
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.96, filter: "blur(4px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: 6, filter: "blur(4px)" }}
                  whileHover={{ scale: 1.06, backgroundColor: "rgba(255,255,255,0.12)", transition: { duration: 0.15 } }}
                  transition={{
                    duration: reducedMotion ? 0.15 : 0.25,
                    delay: phase === "enter" && !reducedMotion ? i * 0.06 : i * 0.04,
                    ease: "easeOut",
                  }}
                  className="pointer-events-auto absolute flex w-max items-center gap-[3px] rounded-[8px] border border-white bg-white/5 py-[5px] pr-[7px] pl-1 whitespace-nowrap backdrop-blur-[18px]"
                  style={{ top: `${pos.top}%`, left: `${pos.left}%` }}
                >
                  <img src="/images/v4/homepage/hero/check.svg" alt="" width={15} height={15} />
                  <span className="text-[14px] leading-none font-medium text-white">{chip}</span>
                </motion.div>
              );
            })}
        </AnimatePresence>
      </div>

      {/* Name card */}
      <div data-depth={6} className="pointer-events-none absolute inset-0 will-change-transform">
        <AnimatePresence>
          {contentVisible && (
            <motion.div
              key={displayIndex}
              // Side by side: name and role, a hairline, the outcome in their words. Tinted glass in
              // the learner's own wall colour (cardTint, sampled from the photo), so the photo shows
              // through softly and the card belongs to each picture; dark type keeps it calm beside
              // the lime CTA. A short blur bridges the swap.
              initial={reducedMotion ? false : { opacity: 0, y: 8, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reducedMotion ? undefined : { opacity: 0, y: 6, filter: "blur(4px)" }}
              whileHover={{ y: -3, transition: { duration: 0.2, ease: "easeOut" } }}
              transition={{
                duration: reducedMotion ? 0.15 : 0.45,
                delay:
                  phase === "enter" && !reducedMotion
                    ? displaySlide.chips.length * 0.06 + 0.05
                    : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pointer-events-auto absolute flex h-[71px] w-[409px] items-center overflow-hidden rounded-[12px] border border-white/45 backdrop-blur-[18px] backdrop-saturate-[1.3]"
              style={{
                left: 11,
                top: 406,
                background: `linear-gradient(160deg, color-mix(in oklch, ${displaySlide.cardTint} 88%, white) 0%, color-mix(in oklch, ${displaySlide.cardTint} 78%, transparent) 100%)`,
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.55), 0 10px 28px rgba(0,0,0,0.18)",
              }}
            >
              <div className="flex flex-col gap-px px-3.5 text-[#2b2b2b] uppercase">
                <span className="text-[15.7px] leading-[130%] font-semibold tracking-[0.04px]">
                  {displaySlide.name}
                </span>
                {displaySlide.program && (
                  <span className="w-[140px] text-[11.4px] leading-[135%] text-[#2b2b2b]/75">{displaySlide.program}</span>
                )}
              </div>
              <div className="mx-3.5 h-[47px] w-px bg-white/70" />
              <p className="m-0 w-[199px] pr-4 text-[15px] leading-[120%] text-[#2b2b2b]">
                {displaySlide.quote}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
