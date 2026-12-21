import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Container } from "../homepage/shared/Container";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { useReveal } from "../../../hooks/useReveal";
import { playTick, playUi } from "../../../lib/v4/sound";
import { FW_ICONS } from "./framework-icons";
import "./framework.css";

const programTick = (strong = false) => playTick(strong);

/**
 * 06 The 5 Orchestrator Levels. Ported from Sushen's prototype (reference/orchestrator/levels/).
 * The meter at the top of the card is the selector: "Level N of 5", the current segment full
 * lime, earlier ones dark with a lime underline. Below it, the level (number + name) on the
 * left and what it covers on the right, one row per item with a Phosphor icon, staggered in.
 * One glow behind the card steps up with the level.
 * Auto-advances 01 → 05 once in view (3s each) and stops on 05; hovering or pressing the card
 * pauses it, clicking a segment takes over. One tick per change. Reduced motion: level 1,
 * no auto-advance, instant changes.
 */
const STEP = 3000;
const OUT = 120; // old level leaves before the new one arrives

const Icon = ({ name }) => (
  <svg className="fw-ic" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
    <path d={FW_ICONS[name] ?? ""} />
  </svg>
);

export function Framework({ content }) {
  const headRef = useReveal();
  const { levels } = content;
  const n = levels.length;
  const reduced = useReducedMotion();
  const card = useRef(null);
  const btns = useRef([]);
  const [level, setLevel] = useState(0); // 1..n once started; 0 before
  const [shown, setShown] = useState(0); // the level whose content is on screen
  const [out, setOut] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const levelRef = useRef(0);
  const swapT = useRef(0);
  // Auto-advance state: running, the pending timer, time left when paused.
  const A = useRef({ on: false, tid: 0, rem: 0, at: 0, paused: false });

  const go = (to, instant = false) => {
    const from = levelRef.current;
    if (to === from) return;
    levelRef.current = to;
    setLevel(to);
    clearTimeout(swapT.current);
    if (instant || !from) {
      setOut(false);
      setShown(to);
      return;
    }
    setOut(true);
    swapT.current = window.setTimeout(() => {
      setShown(to);
      setOut(false);
    }, OUT);
  };

  const arm = (ms) => {
    const a = A.current;
    a.rem = ms;
    a.at = performance.now();
    clearTimeout(a.tid);
    if (!a.paused) a.tid = window.setTimeout(adv, ms);
  };
  const adv = () => {
    const a = A.current;
    if (!a.on) return;
    const next = levelRef.current + 1;
    go(next);
    programTick(false);
    if (next < n) arm(STEP);
    else a.on = false;
  };
  const pause = () => {
    const a = A.current;
    if (!a.on || a.paused) return;
    a.paused = true;
    clearTimeout(a.tid);
    a.rem = Math.max(400, a.rem - (performance.now() - a.at));
  };
  const resume = () => {
    const a = A.current;
    if (!a.on || !a.paused) return;
    a.paused = false;
    arm(a.rem);
  };
  const take = (to) => {
    A.current.on = false;
    clearTimeout(A.current.tid);
    const from = levelRef.current;
    if (to !== from) {
      go(to, reduced);
      // A level the visitor picks: the Cuelume-style select snap, higher going up, lower going back.
      playUi(to > from ? "stepNext" : "stepPrev");
      navigator.vibrate?.(8);
    }
  };

  // Start once the card is in view: reveal, then level 1 and the auto-advance.
  useEffect(() => {
    const el = card.current;
    if (!el) return;
    if (reduced) {
      setRevealed(true);
      if (!levelRef.current) go(1, true);
      return;
    }
    const T = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setRevealed(true);
        A.current.on = true;
        T.push(
          window.setTimeout(() => {
            if (!A.current.on) return;
            go(1);
            programTick(false);
            arm(STEP);
          }, 700),
        );
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    const a = A.current;
    return () => {
      io.disconnect();
      T.forEach(clearTimeout);
      clearTimeout(a.tid);
      clearTimeout(swapT.current);
      a.on = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  const onKey = (e) => {
    const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let to;
    if (k) to = Math.min(n, Math.max(1, (levelRef.current || 1) + k));
    else if (e.key === "Home") to = 1;
    else if (e.key === "End") to = n;
    else return;
    e.preventDefault();
    take(to);
    btns.current[to - 1]?.focus();
  };

  const lv = levels[Math.max(0, shown - 1)];
  const glow = level ? content.glowSteps[level - 1] : 0;

  return (
    <section id="framework" aria-labelledby="fw-title" className="fw">
      <Container>
        <header ref={headRef} data-reveal="" className="mb-12 flex flex-col gap-2 mobile:mb-8" style={{ fontFeatureSettings: '"salt" 1' }}>
          <p className="text-[16px] uppercase leading-[160%] tracking-[1.75px] mobile:text-[12px] mobile:tracking-[1.5px]">{content.eyebrow}</p>
          <h2 id="fw-title" className="m-0 whitespace-pre-line text-[40px] font-medium leading-[120%] mobile:text-[28px]">
            {content.title}
          </h2>
          {content.sub && <p className="m-0 text-[16px] leading-[150%] text-[rgba(255,255,253,.52)] mobile:leading-[140%]">{content.sub}</p>}
        </header>
        <div
          ref={card}
          className={`fw-card fw-fd${revealed ? " on" : ""}`}
          onPointerEnter={(e) => e.pointerType === "mouse" && pause()}
          onPointerLeave={(e) => e.pointerType === "mouse" && resume()}
          onPointerDown={(e) => e.pointerType !== "mouse" && pause()}
          onPointerUp={(e) => e.pointerType !== "mouse" && resume()}
          onPointerCancel={(e) => e.pointerType !== "mouse" && resume()}
        >
          <div className="fw-glow" aria-hidden="true" style={{ backgroundImage: `url(${content.glow})`, opacity: glow }} />
          <div className="fw-shade" aria-hidden="true" />

          <div className="fw-mtr">
            <p className="fw-mtr-l" aria-live="polite">
              Level {level || 1} of {n}
            </p>
            <div className="fw-segs" role="tablist" aria-label={content.title} onKeyDown={onKey}>
              {levels.map((l, i) => {
                const k = i + 1;
                const sel = k === level;
                return (
                  <button
                    key={l.number}
                    ref={(el) => void (btns.current[i] = el)}
                    type="button"
                    role="tab"
                    id={`fw-t${k}`}
                    aria-selected={sel}
                    aria-controls="fw-p"
                    tabIndex={sel || (!level && k === 1) ? 0 : -1}
                    aria-label={`${l.number} ${l.name}`}
                    className={`fw-sg${sel ? " sel" : ""}${level && k < level ? " done" : ""}`}
                    onClick={() => take(k)}
                  >
                    <i className="fw-hv" />
                    <i className="fw-fs" />
                    <i className="fw-ul" />
                    <span className="fw-lb" aria-hidden="true">
                      <b>{l.number}</b>
                      <span>{l.name}</span>
                    </span>
                    <span className="fw-tk" aria-hidden="true">
                      {Array.from({ length: 7 }, (_, j) => (
                        <i key={j} />
                      ))}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="fw-ends" aria-hidden="true">
            <span>{content.barLabels.from}</span>
            <span>{content.barLabels.to}</span>
          </div>

          <div className="fw-pn" id="fw-p" role="tabpanel" aria-labelledby={`fw-t${shown || 1}`}>
            <div className={`fw-sw${out ? " out" : ""}`}>
              <p className="fw-lv-n">{shown ? lv.number : ""}</p>
              <h3 className="fw-lv-t">{shown ? lv.name : ""}</h3>
            </div>
            {/* Keyed by level so each new list plays its staggered entry. */}
            <ul key={shown} className={`fw-its${shown && !out ? " on" : ""}${out ? " out" : ""}`}>
              {shown > 0 &&
                lv.items.map((it, i) => (
                  <li key={it.word} className="fw-it" style={{ "--d": `${reduced ? 0 : i * 60}ms` }}>
                    <Icon name={it.icon} />
                    <span>{it.word}</span>
                  </li>
                ))}
            </ul>
          </div>
        </div>
        <p className={`fw-foot fw-fd${revealed ? " on" : ""}`}>{content.footnote}</p>
      </Container>
    </section>
  );
}

Icon.propTypes = { name: PropTypes.string.isRequired };
Framework.propTypes = { content: PropTypes.object.isRequired };
