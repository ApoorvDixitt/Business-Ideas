import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { Container } from "../homepage/shared/Container";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { playTick } from "../../../lib/v4/sound";
import { useLoopGate } from "./useLoopGate";
import "./why-now.css";

const programTick = (strong = false) => playTick(strong);

/**
 * 03 Why AI, why now. Ported from Sushen's prototype (reference/orchestrator/why-now/,
 * option 1 "Bento"): four stat cards, each with its own visual, played once when the
 * section scrolls in, with the prototype's timings and ticks. The people field drifts
 * gently once settled; the drift runs only through useLoopGate (on screen, not hovered
 * or pressed, motion allowed). Reduced motion: every card shows its end state.
 */

// Icons (Phosphor fill, as in the prototype).
const SPARK =
  "M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z";
const CHECK_FILL =
  "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z";
const CIRCLE =
  "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Z";
const EV = {
  cam: "M192,72V184a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V72A16,16,0,0,1,32,56H176A16,16,0,0,1,192,72Zm58,.25a8.23,8.23,0,0,0-6.63,1.22L209.78,95.86A4,4,0,0,0,208,99.19v57.62a4,4,0,0,0,1.78,3.33l33.78,22.52a8,8,0,0,0,8.58.19,8.33,8.33,0,0,0,3.86-7.17V80A8,8,0,0,0,250,72.25Z",
  head: "M232,128v80a40,40,0,0,1-40,40H136a8,8,0,0,1,0-16h56a24,24,0,0,0,24-24H192a24,24,0,0,1-24-24V144a24,24,0,0,1,24-24h23.65A88,88,0,0,0,66,65.54,87.29,87.29,0,0,0,40.36,120H64a24,24,0,0,1,24,24v40a24,24,0,0,1-24,24H48a24,24,0,0,1-24-24V128A104.11,104.11,0,0,1,201.89,54.66,103.41,103.41,0,0,1,232,128Z",
  cal: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM169.66,133.66l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L116,164.69l42.34-42.35a8,8,0,0,1,11.32,11.32ZM48,80V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80Z",
  cast: "M168,128a40,40,0,1,1-40-40A40,40,0,0,1,168,128Zm40,0a79.74,79.74,0,0,0-20.37-53.33,8,8,0,1,0-11.92,10.67,64,64,0,0,1,0,85.33,8,8,0,0,0,11.92,10.67A79.79,79.79,0,0,0,208,128ZM80.29,85.34A8,8,0,1,0,68.37,74.67a79.94,79.94,0,0,0,0,106.67,8,8,0,0,0,11.92-10.67,63.95,63.95,0,0,1,0-85.33Zm158.28-4A119.48,119.48,0,0,0,213.71,44a8,8,0,1,0-11.42,11.2,103.9,103.9,0,0,1,0,145.56A8,8,0,1,0,213.71,212,120.12,120.12,0,0,0,238.57,81.29ZM32.17,168.48A103.9,103.9,0,0,1,53.71,55.22,8,8,0,1,0,42.29,44a119.87,119.87,0,0,0,0,168,8,8,0,1,0,11.42-11.2A103.61,103.61,0,0,1,32.17,168.48Z",
  bolt: "M213.85,125.46l-112,120a8,8,0,0,1-13.69-7l14.66-73.33L45.19,143.49a8,8,0,0,1-3-13l112-120a8,8,0,0,1,13.69,7L153.18,90.9l57.63,21.61a8,8,0,0,1,3,12.95Z",
};
const ICON = {
  bag: "M152,112a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,112Zm80-40V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V72A16,16,0,0,1,40,56H80V48a24,24,0,0,1,24-24h48a24,24,0,0,1,24,24v8h40A16,16,0,0,1,232,72ZM96,56h64V48a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8Zm120,57.61V72H40v41.61A184,184,0,0,0,128,136,184,184,0,0,0,216,113.61Z",
  cv: "M210.78,39.25l-130.25-23A16,16,0,0,0,62,29.23l-29.75,169a16,16,0,0,0,13,18.53l130.25,23a16,16,0,0,0,18.54-13l29.75-169A16,16,0,0,0,210.78,39.25ZM135.5,131.56a8,8,0,0,1-7.87,6.61,8.27,8.27,0,0,1-1.4-.12l-41.5-7.33A8,8,0,0,1,87.52,115L129,122.29A8,8,0,0,1,135.5,131.56Zm47-24.18a8,8,0,0,1-7.86,6.61,7.55,7.55,0,0,1-1.41-.13l-83-14.65a8,8,0,0,1,2.790-15.76l83,14.66A8,8,0,0,1,182.53,107.38Zm5.55-31.52a8,8,0,0,1-7.87,6.61,8.36,8.36,0,0,1-1.4-.12l-83-14.66a8,8,0,1,1,2.78-15.75l83,14.65A8,8,0,0,1,188.080,75.86Z",
  deal: "M254.3,107.91,228.78,56.85a16,16,0,0,0-21.47-7.15L182.44,62.13,130.05,48.27a8.14,8.14,0,0,0-4.1,0L73.56,62.13,48.69,49.7a16,16,0,0,0-21.47,7.15L1.7,107.9a16,16,0,0,0,7.15,21.47l27,13.51,55.49,39.63a8.060,8.060,0,0,0,2.71,1.25l64,16a8,8,0,0,0,7.6-2.1l40-40,15.08-15.08,26.42-13.21a16,16,0,0,0,7.15-21.46Zm-54.89,33.37L165,113.72a8,8,0,0,0-10.68.61C136.51,132.27,116.66,130,104,122L147.24,80h31.81l27.21,54.41Zm-41.87,41.86L99.42,168.61l-49.2-35.14,28-56L128,64.28l9.8,2.59-45,43.68-.08.09a16,16,0,0,0,2.72,24.81c20.56,13.13,45.37,11,64.91-5L188,152.66Zm-25.72,34.8a8,8,0,0,1-7.75,6.06,8.130,8.130,0,0,1-1.95-.24L80.41,213.33a7.89,7.89,0,0,1-2.71-1.25L51.35,193.26a8,8,0,0,1,9.3-13l25.11,17.94L126,208.24A8,8,0,0,1,131.82,217.940Z",
};
const Svg = ({ d, className }) => (
  <svg
    className={className}
    viewBox="0 0 256 256"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

/* People field, from the prototype: [cx, cy, diameter, person 1–7, kind] in a reference
   frame (desktop: the 666px card; mobile: the 327px field). c = chosen (centre),
   a = has AI skills, x = passed over. Laid out in container units so it scales. */
const FIELD = {
  d: {
    w: 666,
    c: [
      [466, 236, 208, 1, "c"],
      [292, 272, 64, 2, "a"],
      [612, 96, 112, 3, "a"],
      [566, 424, 92, 4, "a"],
      [330, 92, 96, 5, "x"],
      [636, 318, 88, 6, "x"],
      [356, 404, 80, 7, "x"],
    ],
    pill: [512, 316],
    bd: [
      [452, 72, 40, "bag", "on", 280],
      [628, 206, 40, "cv", "on", 420],
      [460, 392, 40, "deal", "set", 160],
    ],
  },
  m: {
    w: 327,
    c: [
      [164, 150, 152, 1, "c"],
      [34, 168, 48, 2, "a"],
      [284, 56, 76, 3, "a"],
      [238, 284, 64, 4, "a"],
      [52, 58, 72, 5, "x"],
      [298, 212, 64, 6, "x"],
      [76, 266, 64, 7, "x"],
    ],
    pill: [196, 196],
    bd: [
      [186, 28, 32, "bag", "on", 280],
      [290, 134, 32, "cv", "on", 420],
      [156, 290, 32, "deal", "set", 160],
    ],
  },
};

function People({ content, mobile }) {
  const F = FIELD[mobile ? "m" : "d"];
  const u = (px) => `${((px / F.w) * 100).toFixed(3)}cqw`;
  const [ccx, ccy] = F.c[0];
  return (
    <div className="pf" role="img" aria-label={content.hire.alt}>
      {F.c.map(([x, y, d, p, k], i) => {
        const person = content.people[p - 1];
        const style = {
          left: u(x - d / 2),
          top: u(y - d / 2),
          width: u(d),
          height: u(d),
          "--d": `${Math.round(Math.hypot(x - ccx, y - ccy) * 0.9)}ms`,
          "--d2": `${i * 90}ms`,
        };
        return (
          <div key={p} className={`cc ${k}`} style={style}>
            <div
              className="fl"
              style={
                {
                  "--fd": `${(5 + i * 0.7).toFixed(1)}s`,
                  "--fo": `${(-i * 1.3).toFixed(1)}s`,
                }
              }
            >
              <img
                className="im"
                src={person.src}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        );
      })}
      {F.bd.map(([x, y, d, k, ph, dl], i) => (
        <div
          key={k}
          className={`bd p-${ph}`}
          style={
            {
              left: u(x - d / 2),
              top: u(y - d / 2),
              width: u(d),
              height: u(d),
              "--d": `${dl}ms`,
            }
          }
        >
          <div
            className="fl bi"
            style={
              {
                "--fd": `${(6 + i * 0.9).toFixed(1)}s`,
                "--fo": `${(-i * 1.7 - 0.6).toFixed(1)}s`,
              }
            }
          >
            <Svg d={ICON[k]} />
          </div>
        </div>
      ))}
      <div
        className="ai-pill"
        style={{ left: u(F.pill[0]), top: u(F.pill[1]) }}
      >
        <Svg d={SPARK} />
        {content.hire.pill}
      </div>
    </div>
  );
}

function Stat({ s }) {
  const pct = s.unit === "%";
  return (
    <div className="txt">
      <p
        className="num"
        aria-label={`${s.value}${pct ? "%" : ` ${s.unit ?? ""}`}`}
      >
        {s.value}
        {s.unit && (
          <span className={`u${pct ? "" : " w"}`} aria-hidden="true">
            {s.unit}
          </span>
        )}
      </p>
      <p className="ln">{s.line.split("\n").map((t, i) => (i ? [<br key={i} />, t] : t))}</p>
    </div>
  );
}

const Src = ({ s }) => (
  <p className="src">Source: {s.source}</p>
);
const Sky = ({ bg }) => (
  <>
    <div
      className="sky"
      aria-hidden="true"
      style={{ "--bg": `url(${bg})` }}
    />
    <div className="sky-sh" aria-hidden="true" />
  </>
);

export function WhyNow({ content }) {
  const c = content;
  const mobile = useIsMobile();
  const reduced = useReducedMotion();
  const root = useRef(null);
  const hireRef = useRef(null);
  const gate = useLoopGate(hireRef);
  const played = useRef(false);

  // Play once when the cards scroll in (prototype timings), or jump to the end state.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = (s) => [...el.querySelectorAll(s)];
    const add = (e, ...cls) =>
      e?.classList.add(...cls);
    const finish = () => {
      q(".fd,.pf,.sky,.vb,.jbs,.ov").forEach((e) => add(e, "on"));
      q(".card").forEach((e) => add(e, "rdy"));
      q(".pf,.vb,.jbs").forEach((e) => add(e, "set", "done"));
      q(".ov").forEach((e) => add(e, "set", "done"));
    };
    if (played.current) return finish(); // re-render (e.g. crossing the breakpoint): keep the end state
    if (reduced) {
      played.current = true;
      return finish();
    }
    const T = [];
    const at = (ms, f) => T.push(window.setTimeout(f, ms));
    const play = () => {
      played.current = true;
      q(".wn-hd .fd").forEach((e, i) => at(i * 80, () => add(e, "on")));
      q(".wn-bento>.card").forEach((card, i) => {
        const t0 = 300 + i * 90;
        at(t0, () => add(card, "on"));
        at(t0 + 950, () => add(card, "rdy"));
        const t = t0 + 280 + i * 110;
        const sky = card.querySelector(".sky");
        at(Math.max(0, t - 420), () => add(sky, "on"));
        const pf = card.querySelector(".pf");
        if (pf) {
          at(t, () => add(pf, "on"));
          at(t + 1200, () => (add(pf, "set"), programTick(true)));
          at(t + 2900, () => add(pf, "done"));
        }
        const vb = card.querySelector(".vb");
        if (vb) {
          at(t, () => (add(vb, "on"), programTick()));
          at(t + 900, () => (add(vb, "set"), programTick(true)));
          at(t + 2200, () => add(vb, "done"));
        }
        const jb = card.querySelector(".jbs");
        if (jb) {
          at(t, () => (add(jb, "on"), programTick()));
          at(t + 1100, () => (add(jb, "set"), programTick(true)));
          at(t + 2200, () => add(jb, "done"));
        }
        const ov = card.querySelector(".ov");
        if (ov) {
          at(t, () => (add(ov, "on"), programTick()));
          at(t + 1100, () => add(ov, "set", "done"));
        }
      });
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        play();
      },
      { threshold: 0, rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el.querySelector(".wn-bento") ?? el);
    return () => {
      io.disconnect();
      T.forEach(clearTimeout);
      if (played.current) finish();
    };
  }, [reduced, mobile]);

  // Drift on/off straight on the element: a className prop would wipe the played classes.
  useEffect(() => {
    hireRef.current?.querySelector(".pf")?.classList.toggle("run", gate);
  }, [gate, mobile]);

  const [pa, pb] = [c.people[5], c.people[1]];

  return (
    <section ref={root} id="why-now" aria-labelledby="wn-h" className="wn">
      <Container>
        <header className="wn-hd">
          <div className="wn-hd-t">
            <p className="wn-eb fd">{c.eyebrow}</p>
            <h2 className="wn-h2 fd" id="wn-h">
              {c.title}
            </h2>
          </div>
          {c.sub && <p className="wn-sub wn-hd-s fd">{c.sub}</p>}
        </header>

        <div className="wn-bento">
          <article ref={hireRef} className="card c-hire fd">
            <Sky bg={mobile ? c.backgrounds.hireMobile : c.backgrounds.hire} />
            <Stat s={c.hire} />
            <People content={c} mobile={mobile} />
            <Src s={c.hire} />
          </article>

          <article className="card c-pay fd">
            <Sky bg={c.backgrounds.pay} />
            <Stat s={c.pay} />
            <div className="viz">
              <div className="vb" role="img" aria-label={c.pay.alt}>
                <div className="vb-plot" aria-hidden="true">
                  <div className="vb-col c0">
                    <span className="vb-v">{c.pay.base}</span>
                    <div className="vb-bar">
                      <i className="base" />
                    </div>
                  </div>
                  <div className="vb-col c1">
                    <span className="vb-v">{c.pay.premium}</span>
                    <div className="vb-bar">
                      <i className="prem">
                        <b>{c.pay.badge}</b>
                      </i>
                      <i className="base" />
                    </div>
                  </div>
                </div>
                <div className="vb-x" aria-hidden="true">
                  <span>{c.pay.without}</span>
                  <span>{c.pay.with}</span>
                </div>
              </div>
            </div>
            <Src s={c.pay} />
          </article>

          <article className="card c-pick fd">
            <Sky bg={c.backgrounds.pick} />
            <Stat s={c.pick} />
            <div className="viz">
              <div className="jbs" role="img" aria-label={c.pick.alt}>
                <div
                  className="jb ja"
                  style={{ "--d": "0ms" }}
                  aria-hidden="true"
                >
                  <img
                    className="jb-av"
                    src={pa.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="jb-t">
                    <span className="jb-n">{c.pick.a.name}</span>
                    <span className="jb-s">{c.pick.a.meta}</span>
                  </div>
                  <span className="jb-st">
                    <span className="s-rev">{c.pick.review}</span>
                    <span className="s-out">{c.pick.a.status}</span>
                  </span>
                </div>
                <div
                  className="jb jbb"
                  style={{ "--d": "120ms" }}
                  aria-hidden="true"
                >
                  <img
                    className="jb-av"
                    src={pb.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="jb-t">
                    <span className="jb-n">{c.pick.b.name}</span>
                    <span className="jb-s">
                      {c.pick.b.meta}
                      <i className="jb-tag">
                        <Svg d={SPARK} />
                        {c.pick.b.tag}
                      </i>
                    </span>
                  </div>
                  <span className="jb-st">
                    <span className="s-rev">{c.pick.review}</span>
                    <span className="s-out">
                      <Svg d={CHECK_FILL} />
                      {c.pick.b.status}
                    </span>
                  </span>
                </div>
              </div>
            </div>
            <Src s={c.pick} />
          </article>

          <article className="card c-year fd">
            <Sky bg={c.backgrounds.year} />
            <Stat s={c.year} />
            <div className="viz">
              <div className="ov ev" role="img" aria-label={c.year.alt}>
                {c.year.rows.map((r, i) => (
                  <div key={r.name} className={`ev-r ${i ? "ev-b" : "ev-a"} rv`} style={{ "--i": i }} aria-hidden="true">
                    <span className="ev-ic"><Svg d={EV[r.icon]} /></span>
                    <span className="ev-n">{r.name}</span>
                    <span className="ev-p">{r.pill}</span>
                    {r.chips && (
                      <span className="ev-c">
                        {r.chips.map((ch, j) => (
                          <i key={ch.text} style={{ "--j": j }}><Svg d={EV[ch.icon]} />{ch.text}</i>
                        ))}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <Src s={c.year} />
          </article>
        </div>
      </Container>
    </section>
  );
}

const statShape = PropTypes.shape({
  value: PropTypes.string.isRequired,
  unit: PropTypes.string,
  line: PropTypes.string.isRequired,
  source: PropTypes.string.isRequired,
});
People.propTypes = { content: PropTypes.object.isRequired, mobile: PropTypes.bool.isRequired };
Stat.propTypes = { s: statShape.isRequired };
Src.propTypes = { s: statShape.isRequired };
Sky.propTypes = { bg: PropTypes.string.isRequired };
Svg.propTypes = { d: PropTypes.string.isRequired, className: PropTypes.string };
WhyNow.propTypes = { content: PropTypes.object.isRequired };
