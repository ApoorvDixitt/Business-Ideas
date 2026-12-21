import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Container } from "../homepage/shared/Container";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { playTick, playUi } from "../../../lib/v4/sound";
import { PH } from "./tasks-outcomes-icons";
import "./tasks-outcomes.css";

const programTick = (strong = false) => playTick(strong);

/**
 * 04 Tasks → Outcomes. Ported from Sushen's prototype (reference/orchestrator/tasks-outcomes/,
 * v9): three cards, each a task most people give AI (struck through) and the outcome an
 * orchestrator gives it. Opening a card widens it, runs its three steps down a lime rail
 * (one tick each), then shows the result in the tool that produced it (strong tick).
 * The first card opens once the row has scrolled in; desktop opens on hover (120ms) or
 * click, mobile is an accordion. Nothing loops or auto-advances. Reduced motion: no
 * reveal, steps and result show finished.
 */

const TM = { open: 420, step: 320, win: 120 }; // ms, as in the prototype

const Icon = ({ name }) => (
  <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
    <path d={PH[name] ?? ""} />
  </svg>
);
const Bar = ({ w }) => <i className="b" style={{ width: `${w}%` }} />;

function Tool({ content, id }) {
  const t = content.tools[id];
  if (!t) return null;
  return (
    <span className={`lo${t.crop ? " crop" : ""}`} style={{ background: t.tile }}>
      {t.logo ? (
        <img src={t.logo} alt="" />
      ) : (
        <span style={{ color: t.icon?.color }}>
          <Icon name={t.icon?.name ?? "circle"} />
        </span>
      )}
    </span>
  );
}

function Window({ content, kind }) {
  const w = content.windows;
  if (kind === "gmail") {
    const g = w.gmail;
    const logo = content.tools.gmail?.logo;
    return (
      <div className="win t-gm" aria-hidden="true">
        <div className="tb">
          {logo && <img src={logo} alt="" />}
          {g.title}
          <span className="sp" />
          <span className="ic">
            <Icon name="minus" />
            <Icon name="x" />
          </span>
        </div>
        <div className="bd">
          <div className="fl">
            {g.to}{" "}
            <span className="who">
              <span className="av">{g.toInitial}</span>
              {g.toName}
            </span>
          </div>
          <div className="fl">
            {g.subjectLabel} <b>{g.subject}</b>
          </div>
          <div className="msg">
            <span>{g.greeting}</span>
            <Bar w={92} />
            <Bar w={70} />
            <span className="att">
              <Icon name="file-pdf" />
              {g.attachment}
            </span>
          </div>
          <div className="act">
            <div className="ft gone">
              <span className="send">{g.send}</span>
              <Icon name="text-aa" />
              <Icon name="paperclip" />
            </div>
            <div className="toast pop">
              {g.toast}
              <em>{g.undo}</em>
              <em>{g.view}</em>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (kind === "claudeCode") {
    const c = w.claudeCode;
    const logo = content.tools.claudeCode?.logo;
    return (
      <div className="win t-cc" aria-hidden="true">
        <div className="tb">
          <span className="dots">
            <i style={{ background: "#ff5f57" }} />
            <i style={{ background: "#febc2e" }} />
            <i style={{ background: "#28c840" }} />
          </span>
          <span className="sp" />
          {logo ? <img src={logo} alt="" /> : content.tools.claudeCode?.name}
          <span className="sp" />
          <span style={{ width: 46 }} />
        </div>
        <div className="bd">
          <div className="box">
            <span>›</span>
            {c.prompt}
          </div>
          {c.lines.map(([tool, arg]) => (
            <div className="ln" key={tool}>
              <i>⏺</i>
              <span className="tool">{tool}</span>
              <span className="arg">{arg}</span>
            </div>
          ))}
          <div className="ln live pop">{c.live}</div>
        </div>
      </div>
    );
  }
  const s = w.slack;
  return (
    <div className="win t-sl" aria-hidden="true">
      <div className="bd">
        <div className="side">
          <span className="ws">{s.workspace}</span>
          {s.channels.map((ch) => (
            <span key={ch} className={ch === s.channel ? "on" : undefined}>
              <Icon name="hash" />
              {ch}
            </span>
          ))}
        </div>
        <div className="main">
          <div className="ch">
            <Icon name="hash" />
            {s.channel}
            <span style={{ flex: 1 }} />
            <Icon name="users-three" />
          </div>
          <div className="msg">
            <span className="av">
              <Icon name="robot" />
            </span>
            <div>
              <div className="nm">
                <b>{s.bot}</b>
                <span className="app">{s.app}</span>
                <time>{s.time}</time>
              </div>
              <span>{s.message}</span>
              <span className="file">
                <Icon name="file-pdf" />
                <span>
                  {s.file}
                  <small>{s.fileType}</small>
                </span>
              </span>
            </div>
          </div>
          <div className="sch pop">
            <Icon name="calendar-check" />
            {s.scheduled}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TasksOutcomes({ content }) {
  const c = content;
  const mobile = useIsMobile();
  const reduced = useReducedMotion();
  const root = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [settled, setSettled] = useState(false); // reveal finished: drop the stagger delays
  const [cur, setCur] = useState(-1);
  const [ok, setOk] = useState(0); // steps finished in the open card
  const [done, setDone] = useState(false); // its result is showing
  const curRef = useRef(-1);
  const timers = useRef([]);
  const hover = useRef(0);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  // Opening a card runs its steps in order, then shows the result.
  // Click / Enter on a closed card: the select snap first (never on hover).
  const pick = (i) => {
    if (i !== curRef.current) {
      playUi("stepNext");
      navigator.vibrate?.(8);
    }
    open(i);
  };

  const open = (i) => {
    if (i === curRef.current) return;
    curRef.current = i;
    clear();
    setCur(i);
    const n = c.cards[i].steps.length;
    if (reduced) {
      setOk(n);
      setDone(true);
      return;
    }
    setOk(0);
    setDone(false);
    for (let k = 0; k < n; k++)
      timers.current.push(
        window.setTimeout(() => {
          setOk(k + 1);
          programTick(false);
        }, TM.open + k * TM.step),
      );
    timers.current.push(
      window.setTimeout(
        () => {
          setDone(true);
          programTick(true);
        },
        TM.open + (n - 1) * TM.step + TM.win + 80,
      ),
    );
  };

  // Reveal once the section scrolls in, then open the first card once the row has landed.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (reduced) {
      setRevealed(true);
      if (curRef.current < 0) open(0);
      return;
    }
    let t = 0;
    let t2 = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setRevealed(true);
        t = window.setTimeout(() => curRef.current < 0 && open(0), 800);
        t2 = window.setTimeout(() => setSettled(true), 1400);
      },
      { threshold: 0, rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el.querySelector(".to-row") ?? el);
    return () => {
      io.disconnect();
      clearTimeout(t);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  useEffect(
    () => () => {
      clear();
      clearTimeout(hover.current);
    },
    [],
  );

  // Header items then cards, staggered 70ms (prototype). The delay is dropped once the
  // reveal has played, or it would also hold back the cards' widening.
  const fd = (i) => ({
    transitionDelay: revealed && !settled && !reduced ? `${i * 70}ms` : undefined,
  });
  const inCls = revealed ? " in" : "";

  return (
    <section ref={root} id="tasks-outcomes" aria-labelledby="to-h" className="to">
      <Container>
        <header className="to-hd">
          <div className="to-hd-t">
            <p className={`to-eb fd${inCls}`} style={fd(0)}>
              {c.eyebrow}
            </p>
            <h2 className={`to-h2 fd${inCls}`} id="to-h" style={fd(1)}>
              {c.title}
            </h2>
          </div>
          <p className={`to-sub to-hd-s fd${inCls}`} style={fd(2)}>
            {c.sub}
          </p>
        </header>

        <ul className="to-row">
          {c.cards.map((card, i) => {
            const on = i === cur;
            const style = {
              "--bg": `url(${card.bg})`,
              "--tint": card.tint[0],
              "--tint2": card.tint[1],
              "--acc": card.tint[2],
              ...fd(3 + i),
            };
            return (
              <li
                key={card.kind}
                className={`c fd${inCls}${on ? " on" : ""}${on && done ? " done" : ""}`}
                style={style}
                role="button"
                tabIndex={0}
                aria-expanded={on}
                onClick={() => pick(i)}
                onKeyDown={(e) => {
                  const go = (j) => {
                    e.preventDefault();
                    e.currentTarget.parentElement?.children[j]?.focus();
                  };
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    pick(i);
                  }
                  if (e.key === "ArrowRight" || e.key === "ArrowDown") go((i + 1) % c.cards.length);
                  if (e.key === "ArrowLeft" || e.key === "ArrowUp") go((i - 1 + c.cards.length) % c.cards.length);
                }}
                // Desktop: hover opens after a short pause, so sweeping across the row doesn't flicker.
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse" || mobile) return;
                  clearTimeout(hover.current);
                  hover.current = window.setTimeout(() => open(i), 120);
                }}
                onPointerLeave={() => clearTimeout(hover.current)}
              >
                <div className="bgw" aria-hidden="true">
                  <span className="bgi" />
                </div>
                <div className="top">
                  <span className="kind">
                    <i>
                      <Icon name={card.icon} />
                    </i>
                    <span>{card.kind}</span>
                  </span>
                  <p className="was">
                    <span>{card.task}</span>
                  </p>
                  <h3 className="t">{card.outcome}</h3>
                </div>
                <div className="more">
                  <div className="mi">
                    <ol className="steps">
                      {card.steps.map((s, k) => {
                        const isOk = on && k < ok;
                        const fl = on && k < ok && k < card.steps.length - 1;
                        return (
                          <li key={s.text} className={`${isOk ? "ok" : ""}${fl ? " fl" : ""}`}>
                            <Tool content={c} id={s.tool} />
                            <span>{s.text}</span>
                          </li>
                        );
                      })}
                    </ol>
                    <span className="lead" aria-hidden="true" />
                    <Window content={c} kind={card.window} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

const contentShape = PropTypes.object.isRequired;
Tool.propTypes = { content: contentShape, id: PropTypes.string.isRequired };
Window.propTypes = { content: contentShape, kind: PropTypes.string.isRequired };
Icon.propTypes = { name: PropTypes.string.isRequired };
Bar.propTypes = { w: PropTypes.number.isRequired };
TasksOutcomes.propTypes = { content: contentShape };
