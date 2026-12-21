import { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";

const CHAR_MS = 35;
const STRIKE_DELAY_MS = 80;
const STRIKE_MS = 320;
const ROLL_MS = 750;

export function buildTimeline(segments) {
  const chars = [];
  let t = 0;
  let strikeAt = null;
  segments.forEach((segment, i) => {
    let rest = segment.text;
    const digits = i > 0 && segments[i - 1].strike ? rest.match(/^\d+/)?.[0] : undefined;
    if (digits) {
      for (const char of digits) chars.push({ char, strike: false, roll: true, at: t });
      t += ROLL_MS;
      rest = rest.slice(digits.length);
    }
    for (const char of rest) {
      t += CHAR_MS;
      chars.push({ char, strike: Boolean(segment.strike), roll: false, at: t });
    }
    if (segment.strike) {
      strikeAt = t + STRIKE_DELAY_MS;
      t = strikeAt + STRIKE_MS;
    }
  });
  return { chars, strikeAt, total: t };
}

// Odometer digit — a clipped strip that scrolls to the target value.
function RollingDigit({ digit, order }) {
  const target = Number(digit);
  const spins = 8 + order * 4;
  const strip = Array.from({ length: spins + 1 }, (_, k) => (target - spins + k + 100) % 10);
  return (
    <span className="relative inline-block overflow-hidden align-top" style={{ height: "1lh" }}>
      <span className="invisible">{digit}</span>
      <span
        className="v4-digit-roll absolute inset-x-0 top-0 flex flex-col items-center"
        style={{ "--v4-roll-to": `calc(${-spins} * 1lh)`, "--v4-roll-ms": `${ROLL_MS}ms` }}
      >
        {strip.map((n, k) => (
          <span key={k} className="block" style={{ height: "1lh" }}>
            {n}
          </span>
        ))}
      </span>
    </span>
  );
}

HeroHeadline.propTypes = {
  line1: PropTypes.string.isRequired,
  line2: PropTypes.arrayOf(PropTypes.shape({ text: PropTypes.string, strike: PropTypes.bool })).isRequired,
  phase: PropTypes.oneOf(["exit", "headline", "typing", "enter", "idle"]).isRequired,
  displayKey: PropTypes.number.isRequired,
  reducedMotion: PropTypes.bool.isRequired,
  className: PropTypes.string,
  line1ClassName: PropTypes.string,
  line2ClassName: PropTypes.string,
  still: PropTypes.bool,
};

export default function HeroHeadline({
  line1,
  line2,
  phase,
  displayKey,
  reducedMotion,
  className = "",
  line1ClassName = "",
  line2ClassName = "",
  still = false,
}) {
  const timeline = useMemo(() => buildTimeline(line2), [line2]);
  const [elapsed, setElapsed] = useState(Infinity);

  // `still`: the headline is the same for the next learner, so it stays as it is (no exit, no retyping).
  const typing = phase === "typing" && !still;
  const line2Visible = still || phase === "typing" || phase === "enter" || phase === "idle";

  useEffect(() => {
    if (still) {
      const id = setTimeout(() => setElapsed(Infinity), 0);
      return () => clearTimeout(id);
    }
    if (reducedMotion || !typing) {
      const target =
        !reducedMotion && (phase === "exit" || phase === "headline") ? 0 : Infinity;
      const id = setTimeout(() => setElapsed(target), 0);
      return () => clearTimeout(id);
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      const t = now - start;
      setElapsed(t);
      if (t < timeline.total) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [typing, displayKey, reducedMotion, phase, timeline, still]);

  const visible = timeline.chars.filter((c) => c.at <= elapsed);
  const struck = timeline.strikeAt !== null && elapsed >= timeline.strikeAt;
  const animateRoll = elapsed !== Infinity;

  // Group consecutive struck/unstruck chars so one strike line spans the whole run.
  const runs = [];
  for (const c of visible) {
    const last = runs[runs.length - 1];
    if (last && last.strike === c.strike) last.chars.push(c);
    else runs.push({ strike: c.strike, chars: [c] });
  }
  let rollOrder = 0;

  return (
    <h1 className={className}>
      <span className={`block ${line1ClassName}`}>{line1}</span>

      <span className={line2ClassName} aria-live="polite">
        {line2Visible &&
          runs.map((run, r) => {
            const content = run.chars.map((c, i) =>
              c.roll && animateRoll ? (
                <RollingDigit key={i} digit={c.char} order={rollOrder++} />
              ) : (
                <span key={i}>{c.char}</span>
              ),
            );
            if (!run.strike) return <span key={r}>{content}</span>;
            return (
              <span key={r} className="relative">
                {content}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 right-0 origin-left bg-current transition-transform duration-300 ease-out"
                  style={{
                    top: "0.62em",
                    height: "0.055em",
                    transform: `scaleX(${struck ? 1 : 0})`,
                  }}
                />
              </span>
            );
          })}
        {line2Visible && line2.length > 0 && <span className="v4-caret-blink" aria-hidden="true" />}
      </span>
    </h1>
  );
}
