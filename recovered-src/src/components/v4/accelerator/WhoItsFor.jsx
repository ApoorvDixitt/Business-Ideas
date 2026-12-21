import {
  useCallback,
  useMemo,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { playTick } from "../../../lib/v4/sound";
import { PH } from "../orchestrator/tasks-outcomes-icons";

const NS = "http://www.w3.org/2000/svg";
const DARK = {
  acc: "#c4f64a", core: "#f2ffd2", halo: 0.35, half: "rgba(196,246,74,.4)", halfStroke: "rgba(196,246,74,.6)",
  offFill: "#1a1a1a", offStroke: "rgba(255,255,253,.32)",
  edge: "rgba(255,255,253,.14)", grid: "rgba(255,255,253,.05)", panel: "#080808",
};
// White-page variant (content.light): ink lines on a light surface; a role's own colour (HUES)
// takes over the lit line, dots and pulse.
const LIGHT = {
  acc: "#08090a", core: "#08090a", halo: 0.1, half: "rgba(8,9,10,.4)", halfStroke: "rgba(8,9,10,.6)",
  offFill: "#ffffff", offStroke: "rgba(8,9,10,.24)",
  edge: "rgba(8,9,10,.12)", grid: "rgba(8,9,10,.04)", panel: "#F3F3F1",
};
// Role colours (Claude Workshop): earthy tones from Claude's palette: slate blue, clay, sage, ochre.
// line: lit line, dots, icons. text: the colour as text on white. a / b: the rising tint, light to
// strong. glow: a small coloured shadow. edge: the outline.
const HUES = {
  blue: { text: "#46688d", line: "#5b7fa6", a: "#f3f6fa", b: "#dce5f0", glow: "rgba(70,104,141,.3)", edge: "rgba(91,127,166,.55)" },
  orange: { text: "#b0583a", line: "#d97757", a: "#fcf3ef", b: "#f5d8ca", glow: "rgba(217,119,87,.32)", edge: "rgba(217,119,87,.6)" },
  green: { text: "#4d7351", line: "#6f9672", a: "#f3f7f2", b: "#dbe7da", glow: "rgba(79,117,83,.3)", edge: "rgba(111,150,114,.55)" },
  yellow: { text: "#8f672a", line: "#c4934a", a: "#fbf6ee", b: "#efdfc3", glow: "rgba(176,128,58,.3)", edge: "rgba(196,147,74,.6)" },
};
const NODE_CHIP = "relative rounded-[8px] bg-v4-ink px-4 py-3 text-center text-v4-cream shadow-[0_1px_2px_rgba(8,9,10,.16),0_12px_24px_-12px_rgba(8,9,10,.36)]";

/** Phosphor icon (256 grid), drawn in the current colour, thickened to about Phosphor Bold. */
function Icon({ name, className = "" }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className} fill="currentColor" stroke="currentColor" strokeWidth={9} strokeLinejoin="round">
      <path d={PH[name] ?? ""} />
    </svg>
  );
}

/** A role's colour rising from the bottom of a surface, fading to white towards the top. */
function Rise({ on, bg, ms, delay = 0, rm }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage: bg,
        translate: on || rm ? "0 0" : "0 100%",
        opacity: on ? 1 : 0,
        transition: rm ? "none" : on ? `translate ${ms}ms var(--v4-ease-out) ${delay}ms, opacity 0ms ${delay}ms` : "opacity 360ms ease 200ms, translate 0ms 600ms",
      }}
    />
  );
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const easeIO = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const hold = (t) => (t < 0.3 ? 0 : t > 0.7 ? 1 : easeIO((t - 0.3) / 0.4));
const posAt = (p, n) => {
  const x = clamp(p, 0, 1) * n;
  const i = Math.min(n - 1, Math.floor(x));
  return i + hold(x - i);
};

function el(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  parent?.appendChild(e);
  return e;
}

function setDot(c, s, th) {
  c.setAttribute("fill", s === "on" ? th.acc : s === "half" ? th.half : th.offFill);
  c.setAttribute("stroke", s === "on" ? th.acc : s === "half" ? th.halfStroke : th.offStroke);
}

function dot(parent, x, y, r, rm, th) {
  const c = el("circle", { cx: x, cy: y, r }, parent);
  c.setAttribute("stroke-width", "1");
  if (!rm) c.style.transition = "fill 300ms ease, stroke 300ms ease";
  setDot(c, "off", th);
  return c;
}

function litPaths(d, parent, full, filter, th) {
  const out = [];
  const mk = (cls) => {
    const p = el("path", { d, fill: "none", "stroke-linecap": "round" }, parent);
    if (cls === "halo") {
      p.setAttribute("stroke", th.acc);
      p.setAttribute("stroke-width", "4");
      p.setAttribute("opacity", String(th.halo));
      p.setAttribute("filter", `url(#${filter})`);
    } else if (cls === "core") {
      p.setAttribute("stroke", th.core);
      p.setAttribute("stroke-width", ".75");
      p.setAttribute("opacity", ".85");
    } else {
      p.setAttribute("stroke", th.acc);
      p.setAttribute("stroke-width", th.hue ? "2.5" : "2");
    }
    out.push(p);
    return p;
  };
  if (full) { mk("halo"); mk("line"); mk("core"); } else mk("line");
  return out;
}

function useLoopGate(ref) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const elem = ref.current;
    if (!elem) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(elem);
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const enter = (e) => e.pointerType === "mouse" && fine.matches && setHeld(true);
    const leave = () => setHeld(false);
    const down = (e) => e.pointerType !== "mouse" && setHeld(true);
    elem.addEventListener("pointerenter", enter);
    elem.addEventListener("pointerleave", leave);
    elem.addEventListener("pointerdown", down);
    elem.addEventListener("pointerup", leave);
    elem.addEventListener("pointercancel", leave);
    return () => {
      io.disconnect();
      elem.removeEventListener("pointerenter", enter);
      elem.removeEventListener("pointerleave", leave);
      elem.removeEventListener("pointerdown", down);
      elem.removeEventListener("pointerup", leave);
      elem.removeEventListener("pointercancel", leave);
    };
  }, [ref]);

  return visible && !held && !reduced;
}

export function WhoItsFor({ content }) {
  const { roles, goals, node } = content;
  const L = !!content.light;
  const th = L ? LIGHT : DARK;
  // The role colours in use: the defaults plus the page's own (content.hues).
  const H = content.hues ? { ...HUES, ...content.hues } : HUES;
  const mut = L ? "text-[rgba(8,9,10,.6)]" : "text-[rgba(255,255,253,.64)]";
  const bgPage = L ? "bg-white" : "bg-[#030303]";
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();

  const secRef = useRef(null);
  const runRef = useRef(null);
  const boxRef = useRef(null);
  const svgRef = useRef(null);
  const nodeRef = useRef(null);
  const roleRefs = useRef([]);
  const chipRefs = useRef([]);
  const goalRefs = useRef([]);
  const mRoleRef = useRef(null);
  const mNodeRef = useRef(null);
  const geo = useRef(null);

  const [cur, setCur] = useState(0);
  const curRef = useRef(0);
  // The selected role's colour runs the lit line, dots and pulse (white page only).
  const hueOf = (i) => (L && roles[i]?.hue ? H[roles[i].hue] : undefined);
  const hc = hueOf(cur);
  const thCur = useMemo(() => (hc ? { ...th, acc: hc.line, core: hc.line, hue: true } : th), [th, hc]);
  const [shown, setShown] = useState(0);
  const [out, setOut] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [geoV, setGeoV] = useState(0);
  const [ready, setReady] = useState(false);
  const [prev, setPrev] = useState(-1);
  const gate = useLoopGate(secRef);

  useEffect(() => {
    if (isMobile) return; // mobile is tap-driven
    let ticking = false;
    const run = () => {
      ticking = false;
      const r = runRef.current;
      if (!r) return;
      const b = r.getBoundingClientRect();
      const span = b.height - window.innerHeight;
      const p = span > 0 ? clamp(-b.top / span, 0, 1) : 0;
      const i = Math.round(posAt(p, roles.length - 1 > 0 ? roles.length - 1 : 1));
      if (i !== curRef.current) {
        curRef.current = i;
        setCur(i);
        playTick(false);
      }
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(run); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    run();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isMobile, roles.length]);

  const jump = useCallback(
    (i) => {
      const r = runRef.current;
      if (!r) return;
      const top = r.getBoundingClientRect().top + window.scrollY;
      const span = r.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + (i / (roles.length - 1)) * span + 1, behavior: reduced ? "auto" : "smooth" });
    },
    [roles.length, reduced],
  );

  const tapTo = useCallback(
    (i) => {
      if (i === curRef.current) return;
      setPrev(curRef.current);
      curRef.current = i;
      setCur(i);
      playTick(false);
    },
    [],
  );

  const onKey = (i, refs) => (e) => {
    const m = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (!(e.key in m)) return;
    e.preventDefault();
    const j = clamp(i + m[e.key], 0, roles.length - 1);
    refs.current[j]?.focus({ preventScroll: true });
    if (isMobile) tapTo(j); else jump(j);
  };

  useEffect(() => {
    if (cur === shown) return;
    if (reduced) { setShown(cur); return; }
    setOut(true);
    const t = setTimeout(() => { setShown(cur); setOut(false); }, 200);
    return () => clearTimeout(t);
  }, [cur, shown, reduced]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setRevealed(true), { threshold: 0.35 });
    io.observe(box);
    return () => io.disconnect();
  }, [isMobile]);

  const build = useCallback(() => {
    const svg = svgRef.current;
    const box = boxRef.current;
    if (!svg || !box) return;
    const W = box.clientWidth;
    const H = box.clientHeight;
    svg.replaceChildren();
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const b = box.getBoundingClientRect();
    const filterId = "wif-blur";
    const defs = el("filter", { id: filterId, filterUnits: "userSpaceOnUse", x: -40, y: -40, width: W + 80, height: H + 80 }, svg);
    el("feGaussianBlur", { stdDeviation: "1" }, defs);
    const edge = (d) => el("path", { d, fill: "none", stroke: th.edge, "stroke-width": 1 }, svg);
    const mkPulse = (rh, rc) => {
      const g = el("g", { opacity: 0 }, svg);
      el("circle", { r: rh, fill: th.acc, opacity: th.halo, filter: `url(#${filterId})` }, g);
      el("circle", { r: rc, fill: th.core }, g);
      return g;
    };

    if (!isMobile) {
      const pt = (e, side) => {
        const r = e.getBoundingClientRect();
        return [(side === "r" ? r.right : r.left) - b.left, r.top - b.top + r.height / 2];
      };
      const roleEls = roleRefs.current.filter(Boolean);
      const goalEls = goalRefs.current.filter(Boolean);
      const xr = pt(roleEls[0], "r")[0];
      const xg = pt(goalEls[0], "l")[0];
      const p = W / 20;
      if (!L) {
      const gl = { stroke: th.grid, "stroke-width": 1, "shape-rendering": "crispEdges" };
      for (let x = Math.ceil(xr / p) * p; x < xg; x += p)
        el("line", { x1: Math.round(x) + 0.5, x2: Math.round(x) + 0.5, y1: 0, y2: H, ...gl }, svg);
      for (let y = p; y < H; y += p)
        el("line", { x1: xr, x2: xg, y1: Math.round(y) + 0.5, y2: Math.round(y) + 0.5, ...gl }, svg);
      }
      const nb = nodeRef.current.getBoundingClientRect();
      const cx = nb.left - b.left + nb.width / 2;
      // White page: the node is a chip; the curves meet its left and right edges at mid-height.
      const cy = L ? nb.top - b.top + nb.height / 2 : nb.top - b.top + 14;
      const RR = L ? nb.width / 2 : 7;
      if (!L) el("rect", { x: nb.left - b.left, y: nb.top - b.top + 26, width: nb.width, height: nb.height - 26, fill: th.panel }, svg);
      const curve = (a, z) => {
        const m = (a[0] + z[0]) / 2;
        return `M${a} C${m},${a[1]} ${m},${z[1]} ${z}`;
      };
      const inP = roleEls.map((r) => curve(pt(r, "r"), [cx - RR, cy]));
      const outP = goalEls.map((g) => curve([cx + RR, cy], pt(g, "l")));
      [...inP, ...outP].forEach(edge);
      const prevG = el("g", { opacity: 0.22 }, svg);
      const litG = el("g", {}, svg);
      if (!L) el("circle", { cx, cy, r: RR, fill: th.panel, stroke: th.acc, "stroke-width": 1.5 }, svg);
      const roleDots = roleEls.map((e) => dot(svg, ...pt(e, "r"), 4, reduced, th));
      const goalDots = goalEls.map((e) => dot(svg, ...pt(e, "l"), 4, reduced, th));
      geo.current = { desk: true, main: [], litG, prevG, pulse: mkPulse(8, 3), inP, outP, railP: "", roleDots, goalDots };
    } else {
      const RX = 24;
      const GX = 44;
      const yOf = (e) => e.getBoundingClientRect().top - b.top + 12;
      const yr = yOf(mRoleRef.current);
      const nEl = mNodeRef.current;
      const yn = L ? nEl.getBoundingClientRect().top - b.top + nEl.offsetHeight / 2 : yOf(nEl);
      const yg = (goalRefs.current.filter(Boolean)).map(yOf);
      const railP = `M${RX},${yr} V${yn}`;
      const outP = yg.map((y) => {
        const y0 = y - 20;
        return `M${RX},${yn} V${y0} C${RX},${y0 + 14} ${RX},${y} ${GX},${y}`;
      });
      edge(railP);
      outP.forEach(edge);
      const litG = el("g", {}, svg);
      const rd = dot(svg, RX, yr, 4, reduced, th);
      setDot(rd, "on", th);
      el("circle", { cx: RX, cy: yn, r: L ? 4 : 6, fill: L ? th.core : th.panel, stroke: L ? th.core : th.acc, "stroke-width": 1.5, "data-node": "" }, svg);
      const goalDots = yg.map((y) => dot(svg, GX, y, 4, reduced, th));
      geo.current = { desk: false, main: [], litG, pulse: mkPulse(6, 2.5), inP: [], outP, railP, roleDots: [rd], goalDots };
    }
    setGeoV((v) => v + 1);
  }, [isMobile, reduced, th, L]);

  useLayoutEffect(() => {
    build();
    const box = boxRef.current;
    if (!box) return;
    let t;
    let w = 0;
    let h = 0;
    const ro = new ResizeObserver(() => {
      if (box.clientWidth === w && box.clientHeight === h) return;
      w = box.clientWidth;
      h = box.clientHeight;
      clearTimeout(t);
      t = setTimeout(build, 50);
    });
    ro.observe(box);
    document.fonts?.ready.then(build);
    return () => { ro.disconnect(); clearTimeout(t); };
  }, [build]);

  const lastDraw = useRef({ cur: -1, v: -1 });
  useEffect(() => {
    const g = geo.current;
    if (!g || !revealed) return;
    const R = roles[cur];
    const instant = reduced || (lastDraw.current.cur === cur && lastDraw.current.v !== geoV);
    lastDraw.current = { cur, v: geoV };
    setReady(false);
    g.litG.replaceChildren();
    if (L) {
      // The pulse, the mobile rail's role dot and its node dot take the role's colour.
      g.pulse.querySelectorAll("circle").forEach((c) => c.setAttribute("fill", thCur.acc));
      if (!g.desk) setDot(g.roleDots[0], "on", thCur);
      g.litG.ownerSVGElement?.querySelectorAll("[data-node]").forEach((c) => { c.setAttribute("fill", thCur.acc); c.setAttribute("stroke", thCur.acc); });
    }
    const f = "wif-blur";
    const first = g.desk ? g.inP[cur] : g.railP;
    const a = litPaths(first, g.litG, true, f, thCur);
    const pr = litPaths(g.outP[R.primary], g.litG, true, f, thCur);
    const sg = el("g", { opacity: 0.4 }, g.litG);
    const sc = R.secondary >= 0 ? litPaths(g.outP[R.secondary], sg, false, f, thCur) : [];
    g.main = [a[1], pr[1]];
    const sets = [a, pr, sc]
      .filter((s) => s.length)
      .map((set) => {
        const L = set[0].getTotalLength();
        set.forEach((q) => {
          q.style.strokeDasharray = `${L} ${L}`;
          q.style.strokeDashoffset = String(L);
        });
        return { set, L };
      });
    const split = g.desk ? 0.5 : 0.4;
    // White page: the other goals stay readable on the tinted card.
    const dim = L ? ".52" : ".36";
    const draw = (k) => {
      const k1 = clamp(k / split, 0, 1);
      const k2 = clamp((k - split) / (1 - split), 0, 1);
      sets[0].set.forEach((q) => (q.style.strokeDashoffset = String(sets[0].L * (1 - k1))));
      sets.slice(1).forEach((o) => o.set.forEach((q) => (q.style.strokeDashoffset = String(o.L * (1 - k2)))));
      if (g.desk) g.roleDots.forEach((c, j) => setDot(c, j === cur ? "on" : "off", thCur));
      goalRefs.current.forEach((e, j) => e && (e.style.opacity = k2 > 0 ? (j === R.primary ? "1" : j === R.secondary ? ".64" : dim) : dim));
      g.goalDots.forEach((c, j) => setDot(c, k2 >= 1 ? (j === R.primary ? "on" : j === R.secondary ? "half" : "off") : "off", thCur));
    };
    let raf = 0;
    const done = () => { draw(1); setReady(true); };
    if (instant) { done(); return; }
    const t0 = performance.now();
    const D = g.desk ? 800 : 900;
    const step = (now) => {
      const k = clamp((now - t0) / D, 0, 1);
      draw(easeIO(k));
      if (k < 1) raf = requestAnimationFrame(step);
      else done();
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [cur, revealed, geoV, reduced, roles, thCur, L]);

  useEffect(() => {
    const g = geo.current;
    if (!g?.prevG) return;
    g.prevG.replaceChildren();
    if (prev < 0 || prev === cur) return;
    const R = roles[prev];
    [g.inP[prev], g.outP[R.primary], ...(R.secondary >= 0 ? [g.outP[R.secondary]] : [])].forEach((d) =>
      el("path", { d, fill: "none", stroke: (hueOf(prev) ?? th).line ?? th.acc, "stroke-width": 2, "stroke-linecap": "round" }, g.prevG),
    );
  }, [prev, cur, geoV, roles, th, L]);

  useEffect(() => {
    const g = geo.current;
    if (!gate || !ready || !g || g.main.length < 2) return;
    const [p1, p2] = g.main;
    const L1 = p1.getTotalLength();
    const T = L1 + p2.getTotalLength();
    const D = 1400;
    const GAP = 2600;
    let raf = 0;
    let timer;
    const loop = (t0) => (now) => {
      const k = (now - t0) / D;
      if (k >= 1) {
        g.pulse.setAttribute("opacity", "0");
        timer = setTimeout(() => (raf = requestAnimationFrame(loop(performance.now()))), GAP);
        return;
      }
      const d = easeIO(clamp(k, 0, 1)) * T;
      const q = d <= L1 ? p1.getPointAtLength(d) : p2.getPointAtLength(d - L1);
      g.pulse.setAttribute("transform", `translate(${q.x},${q.y})`);
      g.pulse.setAttribute("opacity", String(k < 0.1 ? k / 0.1 : k > 0.85 ? (1 - k) / 0.15 : 1));
      raf = requestAnimationFrame(loop(t0));
    };
    timer = setTimeout(() => (raf = requestAnimationFrame(loop(performance.now()))), 600);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      g.pulse.setAttribute("opacity", "0");
    };
  }, [gate, ready, geoV]);

  const r = roles[shown];
  const fade = `transition-[opacity,filter,transform] duration-[200ms] ease-out ${out ? "opacity-0 blur-[3px] translate-y-1" : ""}`;
  const noMotion = reduced ? "!transition-none" : "";
  // White page: the card is a light surface, then white once a role's colour rises over it.
  const cardCls = L
    ? hc
      ? "border-[rgba(8,9,10,.08)] bg-white text-v4-ink"
      : "border-[rgba(8,9,10,.08)] bg-[var(--light-surface,#F3F3F1)] text-v4-ink"
    : "border-[#333] bg-[#080808]";
  // The Workshop node: a white chip outlined in the role's colour.
  const nodeStyle = hc ? { backgroundColor: "#fff", color: "#08090a", boxShadow: `inset 0 0 0 1.5px ${hc.edge}, 0 10px 20px -12px ${hc.glow}` } : undefined;
  const nodeSub = hc ? { color: hc.text } : undefined;
  // The card's colour layers, one per role: the colour rises after the role's button has lit.
  const cardRise = L
    ? roles.map((ro, i) =>
        ro.hue ? (
          <Rise key={ro.name} on={revealed && cur === i} rm={reduced} ms={900} delay={120}
            bg={`linear-gradient(to top, ${H[ro.hue].b} 0%, ${H[ro.hue].a} 42%, rgba(255,255,255,0) 100%)`} />
        ) : null,
      )
    : null;
  // A role button's own colour layer (faster: it answers the click).
  const chipRise = (ro, i) =>
    L && ro.hue ? <Rise on={cur === i} rm={reduced} ms={500} bg={`linear-gradient(to top, ${H[ro.hue].b} 0%, rgba(255,255,255,0) 100%)`} /> : null;

  const goalNodes = goals.map((g, j) =>
    isMobile ? (
      <div
        key={g.name}
        ref={(e) => { goalRefs.current[j] = e; }}
        className="relative mt-3 pl-[72px] opacity-[.36] transition-opacity duration-[400ms] first:mt-0"
      >
        <span className="block text-[16px] leading-[150%] font-medium">{g.name}</span>
        {g.sub && <span className={`block text-[12px] leading-[150%] ${mut}`}>{g.sub}</span>}
      </div>
    ) : (
      <div
        key={g.name}
        ref={(e) => { goalRefs.current[j] = e; }}
        className="pl-4 opacity-[.36] transition-opacity duration-[400ms]"
      >
        <span className="block text-[16px] leading-[150%] font-medium">{g.name}</span>
        {g.sub && <span className={`block text-[12px] leading-[150%] ${mut}`}>{g.sub}</span>}
      </div>
    ),
  );

  return (
    <section
      ref={secRef}
      aria-labelledby="wif-title"
      className={`relative isolate ${bgPage} ${L ? "text-v4-ink" : "text-v4-cream"}`}
      style={{ fontFeatureSettings: '"salt" 1' }}
    >
      <div ref={runRef} className={isMobile ? "relative" : "relative h-[320vh]"}>
        <div className={isMobile ? `flex flex-col justify-center overflow-clip ${bgPage} ${L ? "py-20" : "py-10"}` : `sticky top-0 flex ${L ? "h-auto justify-start pt-[120px] pb-[120px]" : "h-[100svh] justify-center pb-[var(--cta-space,0px)]"} flex-col overflow-clip ${bgPage}`}>
          {!L && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(40% 55% at 92% -8%, rgba(255,255,253,.07), rgba(255,255,253,0) 70%), linear-gradient(108deg, rgba(24,24,24,0) 18%, rgba(18,18,18,.65) 84%)",
              }}
            />
          )}

          {/* Container: mirrors OS-NEW Container + className="relative" */}
          <div className="mx-auto w-full max-w-[1440px] grid grid-cols-12 gap-x-[36px] px-[36px] mobile:grid-cols-6 mobile:gap-x-5 mobile:pr-[max(24px,env(safe-area-inset-right))] mobile:pl-[max(24px,env(safe-area-inset-left))]">
            <div className="relative col-start-2 col-end-12 min-w-0 mobile:col-span-full">

              {/* Section header */}
              <header className="flex flex-col gap-2">
                <p className="text-[16px] leading-[160%] tracking-[1.75px] uppercase mobile:text-[12px] mobile:tracking-[1.5px]">
                  {content.eyebrow}
                </p>
                <h2 id="wif-title" className="text-[40px] leading-[120%] font-medium whitespace-pre-line mobile:text-[28px]">
                  {content.title}
                </h2>
                {L && content.notFor?.text && <p className={`text-[16px] leading-[150%] ${mut}`}>{content.notFor.text}</p>}
              </header>

              {!isMobile ? (
                <div ref={boxRef} className={`relative ${L ? "mt-8" : "mt-10"} overflow-hidden rounded-[12px] border ${cardCls}`}>
                  {cardRise}
                  <svg ref={svgRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
                  <div className="relative z-[1] grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)_auto_minmax(0,2fr)_minmax(0,3fr)] items-center px-8 py-10">
                    <div role="group" aria-label={content.rolesLabel} className="col-start-1 grid gap-2">
                      {roles.map((ro, i) => (
                        <button
                          key={ro.name}
                          ref={(e) => { roleRefs.current[i] = e; }}
                          type="button"
                          aria-pressed={cur === i}
                          aria-label={ro.label}
                          onClick={() => jump(i)}
                          onPointerEnter={(e) => e.pointerType === "mouse" && setPrev(i)}
                          onPointerLeave={() => setPrev(-1)}
                          onKeyDown={onKey(i, roleRefs)}
                          style={
                            L && ro.hue
                              ? cur === i
                                ? { backgroundColor: "#fff", boxShadow: `inset 0 0 0 1.5px ${H[ro.hue].edge}, 0 8px 18px -12px ${H[ro.hue].glow}` }
                                : { backgroundColor: "rgba(255,255,255,.72)", boxShadow: "inset 0 0 0 1px rgba(8,9,10,.06)" }
                              : undefined
                          }
                          className={`cursor-pointer rounded-[8px] ${L ? "px-3 py-[10px]" : "px-4 py-3"} text-left transition-[opacity,background-color,box-shadow,color] duration-[400ms] ${noMotion} ${
                            L && ro.hue
                              ? cur === i
                                ? "relative overflow-hidden text-v4-ink"
                                : "relative overflow-hidden text-[rgba(8,9,10,.72)] hover-fine:hover:!bg-white hover-fine:hover:text-v4-ink"
                              : `hover-fine:hover:opacity-70 ${cur === i ? "bg-[#161616] !opacity-100" : "bg-[#080808] opacity-[.36]"}`
                          }`}
                        >
                          {chipRise(ro, i)}
                          {L && ro.icon ? (
                            <span className="relative flex items-center gap-3">
                              <span className="flex shrink-0" style={ro.hue ? { color: H[ro.hue].line } : undefined}>
                                <Icon name={ro.icon} className="size-5" />
                              </span>
                              <span className="text-[16px] leading-[150%] font-medium">{ro.name}</span>
                            </span>
                          ) : (
                            <>
                              <span className="block text-[16px] leading-[150%] font-medium">{ro.name}</span>
                              {ro.unit && <span className={`block text-[12px] leading-[150%] ${mut}`}>{ro.unit}</span>}
                            </>
                          )}
                        </button>
                      ))}
                    </div>
                    {L ? (
                      <div className="col-start-3 px-3">
                        <div ref={nodeRef} style={nodeStyle} className={`${NODE_CHIP} transition-[background-color,color,box-shadow] duration-[400ms] ${noMotion}`}>
                          <span className="block text-[16px] leading-[120%] font-medium whitespace-nowrap">{node.name}</span>
                          <span style={nodeSub} className="mt-1 block text-[12px] leading-[130%] whitespace-nowrap text-[rgba(250,254,241,.6)]">{node.sub}</span>
                        </div>
                      </div>
                    ) : (
                      <div ref={nodeRef} className="col-start-3 px-3 pt-8 pb-2 text-center">
                        <span className="block text-[16px] leading-[120%] font-medium text-v4-lime">{node.name}</span>
                        <span className={`mt-1 block text-[12px] leading-[130%] ${mut}`}>{node.sub}</span>
                      </div>
                    )}
                    <div role="group" aria-label={content.goalsLabel} className="col-start-5 grid gap-7">
                      {goalNodes}
                    </div>
                  </div>
                  {/* White page: the role's line sits in the card's footer. */}
                  {L && (
                    <div aria-live="polite" className={`relative z-[1] border-t border-[rgba(8,9,10,.08)] ${hc ? "" : "bg-white"} px-8 py-5`}>
                      <p className={`flex gap-3 text-[16px] leading-[150%] ${fade} ${noMotion}`}>
                        <span className="shrink-0 font-medium" style={roles[shown].hue ? { color: H[roles[shown].hue].text } : { color: "rgba(8,9,10,.52)" }}>{r.name}</span>
                        <span aria-hidden="true" className="text-[rgba(8,9,10,.24)]">/</span>
                        <span className="font-medium">{r.line1}</span>
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-6">
                  <div role="group" aria-label={content.rolesLabel} className="grid grid-cols-2 gap-2">
                    {roles.map((ro, i) => (
                      <button
                        key={ro.name}
                        ref={(e) => { chipRefs.current[i] = e; }}
                        type="button"
                        aria-pressed={cur === i}
                        aria-label={ro.label}
                        onClick={() => tapTo(i)}
                        onKeyDown={onKey(i, chipRefs)}
                        style={
                          L && ro.hue
                            ? cur === i
                              ? { backgroundColor: "#fff", borderColor: H[ro.hue].edge, boxShadow: `inset 0 0 0 .5px ${H[ro.hue].edge}, 0 8px 18px -12px ${H[ro.hue].glow}` }
                              : { backgroundColor: "#fff" }
                            : undefined
                        }
                        className={`${L && ro.icon ? "flex flex-col items-start gap-2 " : ""}cursor-pointer rounded-[8px] border px-3 py-[10px] text-left text-[16px] leading-[120%] font-medium transition-[background-color,color,border-color] duration-300 active:scale-[.98] ${noMotion} ${
                          L && ro.hue
                            ? cur === i
                              ? "relative overflow-hidden text-v4-ink"
                              : "relative overflow-hidden border-[rgba(8,9,10,.1)] text-[rgba(8,9,10,.72)]"
                            : cur === i
                              ? "border-[rgba(255,255,253,.24)] bg-[rgba(255,255,253,.1)] text-v4-cream"
                              : "border-[rgba(255,255,253,.12)] text-[rgba(255,255,253,.64)]"
                        }`}
                      >
                        {chipRise(ro, i)}
                        {L && ro.icon && (
                          <span className="relative flex shrink-0" style={ro.hue ? { color: H[ro.hue].line } : undefined}>
                            <Icon name={ro.icon} className="size-5" />
                          </span>
                        )}
                        {L && ro.icon ? <span className="relative min-w-0">{ro.name}</span> : ro.name}
                      </button>
                    ))}
                  </div>
                  <div ref={boxRef} className={`relative mt-3 overflow-hidden rounded-[12px] border ${cardCls} py-5 pr-4`}>
                    {cardRise}
                    <svg ref={svgRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
                    <div ref={mRoleRef} className={`relative mb-6 pl-[52px] ${fade} ${noMotion}`}>
                      <span className="block text-[16px] leading-[150%] font-medium">{r.line1}</span>
                      <span className={`block text-[12px] leading-[150%] ${mut}`}>
                        {r.unit ? `${r.name} · ${r.unit}` : r.name}
                      </span>
                    </div>
                    {L ? (
                      <div className="relative mb-5 pl-[52px]">
                        <div ref={mNodeRef} style={nodeStyle} className={`${NODE_CHIP} inline-block text-left transition-[background-color,color,box-shadow] duration-[400ms] ${noMotion}`}>
                          <span className="block text-[16px] leading-[120%] font-medium">{node.name}</span>
                          <span style={nodeSub} className="mt-1 block text-[12px] leading-[130%] text-[rgba(250,254,241,.6)]">{node.sub}</span>
                        </div>
                      </div>
                    ) : (
                      <div ref={mNodeRef} className="relative mb-5 pl-[52px]">
                        <span className="block text-[16px] leading-[150%] font-medium text-v4-lime">{node.name}</span>
                        <span className={`block text-[12px] leading-[150%] ${mut}`}>{node.sub}</span>
                      </div>
                    )}
                    <div className="relative">{goalNodes}</div>
                  </div>
                </div>
              )}

              {!L && (
                <div aria-live="polite" className={`${isMobile ? "mt-4" : "mt-6"} ${fade} ${noMotion}`}>
                  {!isMobile && <p className="text-[16px] leading-[150%] font-medium">{r.line1}</p>}
                  <p className={`text-[16px] leading-[150%] ${isMobile ? "font-medium" : mut}`}>{r.line2}</p>
                </div>
              )}

              {!L && (
                <p className="mt-4 border-t border-[rgba(255,255,253,.08)] pt-3 text-[12px] leading-[150%] text-[rgba(255,255,253,.52)] min-[900px]:mt-5 min-[900px]:border-t-0 min-[900px]:pt-0 min-[900px]:text-[16px]">
                  {content.notFor.text}
                  {content.notFor.href && (
                    <>
                      {" "}
                      <a
                        href={content.notFor.href}
                        className="whitespace-nowrap text-v4-cream underline decoration-[rgba(255,255,253,.32)] underline-offset-4 transition-[text-decoration-color] duration-200 hover-fine:hover:decoration-v4-lime"
                      >
                        {content.notFor.linkLabel}
                      </a>
                    </>
                  )}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
