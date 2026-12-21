import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import PropTypes from "prop-types";
import { tools, codingTools } from "../../../content/v4/tools";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { useTrack } from "../../../hooks/useTrack";
import { Container } from "./shared/Container";
import "./tools-grid.css";

/* ---------- Tool grids (Non-coding, Coding, Agentic workshop): square cards, deal-in on scroll, depth hover ---------- */

const NARROW_QUERY = "(max-width: 767px)";
function subscribeNarrow(onChange) {
  const mql = window.matchMedia(NARROW_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}
const useNarrow = () => useSyncExternalStore(subscribeNarrow, () => window.matchMedia(NARROW_QUERY).matches);

/* Optical logo height, sized against the Claude logo: [reference height, max height, max width] */
const LOGO_SIZE = { desktop: [17.2, 26, 136], mobile: [14.6, 22, 120] };
function logoSize(t, mobile) {
  const [ref, maxH, maxW] = mobile ? LOGO_SIZE.mobile : LOGO_SIZE.desktop;
  const cap = t.maxWidth?.[mobile ? "mobile" : "desktop"] ?? maxW; /* per-logo width cap */
  let h = Math.min(ref * Math.pow(t.aspect / 4.58, -0.35), maxH) * t.factor;
  if (h * t.aspect > cap) h = cap / t.aspect;
  return { height: +h.toFixed(1), width: +(h * t.aspect).toFixed(1) };
}

/* Squircle path (figma-squircle maths): radius r, corner smoothing s */
function squircle(w, h, r, s) {
  const R = Math.min(r, w / 2, h / 2);
  const p = Math.min((1 + s) * R, w / 2, h / 2);
  const rad = (d) => (d * Math.PI) / 180;
  const aA = 45 * s;
  const aB = 90 * (1 - s);
  const aT = (90 - aB) / 2;
  const p34 = R * Math.tan(rad(aT / 2));
  const arc = Math.sin(rad(aB / 2)) * R * Math.SQRT2;
  const c = p34 * Math.cos(rad(aA));
  const d = c * Math.tan(rad(aA));
  const b = (p - arc - c - d) / 3;
  const a = 2 * b;
  const f = (n) => +n.toFixed(3);
  return `M ${f(w - p)} 0 c ${f(a)} 0 ${f(a + b)} 0 ${f(a + b + c)} ${f(d)} a ${f(R)} ${f(R)} 0 0 1 ${f(arc)} ${f(arc)} c ${f(d)} ${f(c)} ${f(d)} ${f(b + c)} ${f(d)} ${f(a + b + c)} L ${f(w)} ${f(h - p)} c 0 ${f(a)} 0 ${f(a + b)} ${f(-d)} ${f(a + b + c)} a ${f(R)} ${f(R)} 0 0 1 ${f(-arc)} ${f(arc)} c ${f(-c)} ${f(d)} ${f(-(b + c))} ${f(d)} ${f(-(a + b + c))} ${f(d)} L ${f(p)} ${f(h)} c ${f(-a)} 0 ${f(-(a + b))} 0 ${f(-(a + b + c))} ${f(-d)} a ${f(R)} ${f(R)} 0 0 1 ${f(-arc)} ${f(-arc)} c ${f(-d)} ${f(-c)} ${f(-d)} ${f(-(b + c))} ${f(-d)} ${f(-(a + b + c))} L 0 ${f(p)} c 0 ${f(-a)} 0 ${f(-(a + b))} ${f(d)} ${f(-(a + b + c))} a ${f(R)} ${f(R)} 0 0 1 ${f(arc)} ${f(-arc)} c ${f(c)} ${f(-d)} ${f(b + c)} ${f(-d)} ${f(a + b + c)} ${f(-d)} Z`;
}

/* Deal sound: a glass "tap" per card from Cuelume (MIT, synthesised live, no audio files), loaded on demand.
   Browsers keep audio locked until a user gesture, so the first pointerdown/keydown unlocks it. Nothing plays
   before the unlock resolves (cues played while locked would queue and fire together), so a scroll-only first
   visit deals silently, while switching tracks (a click) always sounds. */
let cuelume = null;
let soundLoad = null;
let unlocked = false;
let unlocking = null;
const loadSound = () => (soundLoad ??= import("cuelume").then((m) => (cuelume = m)).catch(() => null));
function unlockAudio() {
  unlocking ??= loadSound()
    .then((m) => (m ? m.unlock() : false))
    .then((ok) => {
      unlocked = ok === true;
      if (!unlocked) unlocking = null;
      return unlocked;
    })
    .catch(() => {
      unlocking = null;
      return false;
    });
  return unlocking;
}
let unlockBound = false;
function bindSoundUnlock() {
  if (unlockBound) return;
  unlockBound = true;
  const go = () => {
    window.removeEventListener("pointerdown", go, true);
    window.removeEventListener("keydown", go, true);
    unlockAudio();
  };
  window.addEventListener("pointerdown", go, true);
  window.addEventListener("keydown", go, true);
}

const ARRIVE = 0.4; /* a card reaches its slot ~0.43 of the way through its throw; the tap fires just before */
const AUDIO_LATENCY = 20;
const MAX_LATE = 120; /* a tap later than this is dropped, so a throttled tab can't stack them */
/* One clock loop drives every tap (one per tick at most). Level eases from `from` on the first card to `to` on the last, with ±6% jitter. */
function scheduleTaps(count, grip, stagger, throwMs, [from, to]) {
  let stopped = false;
  let raf = 0;
  const run = () => {
    if (stopped || !cuelume) return;
    const t0 = performance.now();
    let i = 0;
    const tick = () => {
      if (stopped) return;
      const now = performance.now() - t0;
      const at = (n) => grip + n * stagger + throwMs * ARRIVE - AUDIO_LATENCY;
      while (i < count && at(i) <= now) {
        const late = now - at(i);
        const n = i++;
        if (late > MAX_LATE || document.hidden) continue;
        const volume = Math.min(1, (from - (from - to) * (count > 1 ? n / (count - 1) : 0)) * (0.94 + Math.random() * 0.12));
        try {
          cuelume.play("tap", { emphasis: "subtle", volume });
        } catch {
          /* audio unavailable: stay silent */
        }
        break;
      }
      if (i < count) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  };
  if (unlocked) run();
  else if (unlocking) unlocking.then((ok) => ok && run()); /* the deal started on the click that unlocks audio */
  return () => {
    stopped = true;
    cancelAnimationFrame(raf);
  };
}

const THROW_EASE = "cubic-bezier(.23,1,.32,1)";
const TILT = [-7, 5, -4, 8, -6, 3, 7, -5, 4, -8, 6, -3, 5, -6, 4, -5];

/* The grid is a deck at its centre; each card is thrown out to its slot in turn. Used by both tracks; logo/copy layers are optional. */
function deal(grid, volume) {
  const cards = [...grid.children];
  const g = grid.getBoundingClientRect();
  const cx = g.left + g.width / 2;
  const top = Math.max(g.top, 0);
  const bottom = Math.min(g.bottom, window.innerHeight);
  const cy = top + (bottom - top) * 0.62; /* deck sits low in the visible part of the grid */
  const GRIP = 220;
  const STAGGER = 48;
  const THROW = 640;
  const LAYERS = 3; /* visible layers under the top card */

  const stopTaps = scheduleTaps(cards.length, GRIP, STAGGER, THROW, volume);
  cards.forEach((c) => c.classList.remove("tg-pre"));
  cards.forEach((c, i) => {
    const r = c.getBoundingClientRect();
    const dx = cx - (r.left + r.width / 2);
    const dy = cy - (r.top + r.height / 2);
    const tilt = TILT[i % TILT.length];
    const total = GRIP + i * STAGGER + THROW;
    const at = (t) => t / total;
    const pose = (depth, scale) =>
      `translate(${dx}px,${dy - depth * 4}px) rotate(${(i % 2 ? 1 : -1) * depth * 0.7}deg) scale(${scale - depth * 0.014})`;
    const lift = at(GRIP + i * STAGGER);
    const landed = GRIP + i * STAGGER;
    c.style.zIndex = 40 - i;

    /* deck: grip (anticipation), then each card steps up a layer as the one above is thrown */
    const keys = [
      { transform: pose(Math.min(i, LAYERS), 1), opacity: i <= LAYERS ? 1 : 0, offset: 0, easing: THROW_EASE },
      { transform: pose(Math.min(i, LAYERS), 0.94), opacity: i <= LAYERS ? 1 : 0, offset: at(GRIP * 0.8), easing: THROW_EASE },
    ];
    for (let j = 0; j < i; j++) {
      const depth = Math.min(i - j - 1, LAYERS);
      const t = at(GRIP + j * STAGGER + STAGGER * 0.6);
      keys.push({
        transform: pose(depth, 0.94),
        opacity: i - j - 1 <= LAYERS ? 1 : 0,
        offset: Math.max(t, keys[keys.length - 1].offset + 0.0001),
        easing: THROW_EASE,
      });
    }
    keys.push({ transform: pose(0, 0.94), opacity: 1, offset: Math.max(lift, keys[keys.length - 1].offset + 0.0001), easing: THROW_EASE });
    keys.push({ transform: `rotate(${-tilt * 0.12}deg) scale(1.02)`, opacity: 1, offset: at(landed + THROW * 0.72), easing: "cubic-bezier(.33,0,.2,1)" });
    keys.push({ transform: "none", opacity: 1, offset: 1 });
    const move = c.animate(keys, { duration: total, fill: "both" });
    move.finished.then(() => { c.style.zIndex = ""; }).catch(() => {});

    c.querySelector(".tg-sh")?.animate(
      [
        { opacity: i === 0 ? 0.5 : 0 },
        { opacity: i === 0 ? 0.5 : 0, offset: lift },
        { opacity: 1, offset: Math.min(lift + at(THROW * 0.15), 0.99) },
        { opacity: 1, offset: at(landed + THROW * 0.55) },
        { opacity: 0 },
      ],
      { duration: total, fill: "both" },
    );
    /* backs are plain brand surfaces in the deck and in flight; logo and copy resolve out of a 3px blur as the card lands */
    c.querySelector(".tg-lbox")?.animate(
      [
        { opacity: 0, filter: "blur(3px)" },
        { opacity: 0, filter: "blur(3px)", offset: at(landed + THROW * 0.45) },
        { opacity: 1, filter: "blur(0px)", offset: at(landed + THROW * 0.82) },
        { opacity: 1, filter: "blur(0px)" },
      ],
      { duration: total, fill: "both", easing: "ease" },
    );
    c.querySelector(".tg-desc")?.animate(
      [
        { opacity: 0, filter: "blur(3px)" },
        { opacity: 0, filter: "blur(3px)", offset: at(landed + THROW * 0.55) },
        { opacity: 1, filter: "blur(0px)", offset: at(landed + THROW * 0.9) },
        { opacity: 1, filter: "blur(0px)" },
      ],
      { duration: total, fill: "both", easing: "ease" },
    );
  });

  /* drop the finished animations so the cards fall back to their normal styles (and hover) */
  const cleanup = window.setTimeout(() => {
    grid.getAnimations({ subtree: true }).forEach((a) => a.finished.then(() => a.cancel()).catch(() => {}));
  }, GRIP + cards.length * STAGGER + THROW + 500);
  return () => {
    clearTimeout(cleanup);
    stopTaps();
  };
}

/* Deal the cards out (with sound) once, when the grid is 30% in view. `key` re-arms it when the layout changes (until it has played). */
function useDealIn(grid, key, volume = [0.8, 0.6]) {
  const reducedMotion = useReducedMotion();
  const played = useRef(false);
  useLayoutEffect(() => {
    const el = grid.current;
    if (!el || reducedMotion || played.current) return;
    const cards = [...el.children];
    cards.forEach((c) => c.classList.add("tg-pre"));
    bindSoundUnlock();
    loadSound();
    let cancel = () => {};
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        played.current = true;
        cancel = deal(el, volume);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancel();
      if (!played.current) cards.forEach((c) => c.classList.remove("tg-pre"));
    };
  }, [grid, key, reducedMotion]); // eslint-disable-line react-hooks/exhaustive-deps
}

function ToolCard({ tool, mobile, baseline }) {
  const size = logoSize(tool, mobile);
  const treatment = tool.treatment === "white" ? " tg-w" : tool.treatment === "black" ? " tg-k" : "";
  const light = tool.surface === "light";
  const style = { height: size.height, width: size.width };
  if (baseline && tool.descender) style.marginBottom = -+(tool.descender * size.height).toFixed(2); /* hang the descender below the shared baseline */
  return (
    <li className={`tg-card${light ? " tg-lt" : ""}`}>
      <span className="tg-sh" aria-hidden="true" />
      <span className="tg-ring" aria-hidden="true" />
      <div className="tg-surface" style={{ background: tool.color || (light ? "#f2f2f0" : "#1a1a1a") }}>
        <img className="tg-bg" src={(mobile && tool.backgroundMobile) || tool.background} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="tg-lbox">
        <img className={`tg-logo${treatment}`} src={tool.logo} alt={tool.name} width={size.width} height={size.height} style={style} />
      </div>
      <p className="tg-desc">{tool.caption}</p>
    </li>
  );
}

ToolCard.propTypes = {
  tool: PropTypes.shape({
    name: PropTypes.string.isRequired,
    caption: PropTypes.string.isRequired,
    logo: PropTypes.string.isRequired,
    background: PropTypes.string.isRequired,
    backgroundMobile: PropTypes.string,
    surface: PropTypes.oneOf(["light", "dark"]).isRequired,
    color: PropTypes.string,
    treatment: PropTypes.oneOf(["original", "white", "black"]).isRequired,
    aspect: PropTypes.number.isRequired,
    factor: PropTypes.number.isRequired,
    descender: PropTypes.number,
    maxWidth: PropTypes.shape({ desktop: PropTypes.number, mobile: PropTypes.number }),
  }).isRequired,
  mobile: PropTypes.bool.isRequired,
  baseline: PropTypes.bool.isRequired,
};

/* content: { eyebrow, title, desktopOrder, mobileOrder, tools }. cols = desktop columns.
   baseline: logos share one text baseline (32px logo box, descenders hang below it) instead of being centred. */
export function ToolsGrid({ content, cols = 6, baseline = false, volume }) {
  const mobile = useNarrow();
  const grid = useRef(null);
  const byName = Object.fromEntries(content.tools.map((t) => [t.name, t]));
  const list = (mobile ? content.mobileOrder : content.desktopOrder).map((name) => byName[name]);

  /* squircle corners follow each card's size */
  useLayoutEffect(() => {
    const el = grid.current;
    if (!el) return;
    const apply = () => {
      for (const c of el.children) {
        const w = c.offsetWidth;
        const h = c.offsetHeight;
        if (!w) continue;
        c.style.setProperty("--sqo", `path("${squircle(w, h, 12, 0.6)}")`);
        c.style.setProperty("--sqi", `path("${squircle(w - 2, h - 2, 11, 0.6)}")`);
      }
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mobile]);

  useDealIn(grid, mobile, volume);

  const onPointerMove = (e) => {
    const c = e.target.closest(".tg-card");
    if (!c || e.pointerType !== "mouse") return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
    c.style.setProperty("--my", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
  };
  const onPointerOut = (e) => {
    const c = e.target.closest(".tg-card");
    if (c && !c.contains(e.relatedTarget)) {
      c.style.setProperty("--mx", 0);
      c.style.setProperty("--my", 0);
    }
  };

  return (
    <section aria-labelledby="v4-tools-title" className={`tg-sec${baseline ? " tg-base" : ""} relative z-10 bg-white text-v4-ink font-fira-sans`}>
      <Container>
        <p className="tg-eyebrow">{content.eyebrow}</p>
        <h2 id="v4-tools-title" className="tg-title">{content.title}</h2>
        <ul ref={grid} className="tg-grid" style={{ "--tg-cols": cols }} onPointerMove={onPointerMove} onPointerOut={onPointerOut}>
          {list.map((tool) => (
            <ToolCard key={tool.name} tool={tool} mobile={mobile} baseline={baseline} />
          ))}
        </ul>
      </Container>
    </section>
  );
}

ToolsGrid.propTypes = {
  content: PropTypes.shape({
    eyebrow: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    desktopOrder: PropTypes.arrayOf(PropTypes.string).isRequired,
    mobileOrder: PropTypes.arrayOf(PropTypes.string).isRequired,
    tools: PropTypes.array.isRequired,
  }).isRequired,
  cols: PropTypes.number,
  baseline: PropTypes.bool,
  volume: PropTypes.arrayOf(PropTypes.number),
};

export function Tools() {
  const { track } = useTrack();
  /* key rebuilds the grid (and re-deals it if on screen) when the track switches */
  if (track === "eng") return <ToolsGrid key="eng" content={codingTools} cols={5} baseline volume={[0.55, 0.4]} />;
  return <ToolsGrid key="non" content={tools} />;
}
