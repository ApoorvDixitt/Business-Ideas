import { useEffect, useRef, useState, useCallback } from "react";
import PropTypes from "prop-types";
import { Container } from "../homepage/shared/Container";
import "./css/values.css";

// ─── data ─────────────────────────────────────────────────────────────────────
const V = [
  {
    title: "Learner obsession",
    means:
      "Start with the person learning. Someone is trusting us with their time, money, and next career move. Their experience matters at every step, from the first workshop to applying a new skill at work.",
    beh: [
      'Asks "what does the learner need?" before "what do we need?"',
      "Fixes a broken learner moment even when it isn't on their roadmap",
      "Treats learner feedback as a to-do list, not a report",
    ],
  },
  {
    title: "Be an owner, not a renter",
    means:
      "Owning a piece of work means seeing it through. We are here, first and foremost, to create long-term value for our learners; therefore any problem is everyone’s problem.",
    beh: [
      'Never says "that\'s not my job"',
      "Flags a risk early and brings a proposed fix with it",
      "Follows a task through to the outcome, not just the handoff",
    ],
  },
  {
    title: "In data we trust",
    means:
      "We know our metrics and we love them. Decisions are made on evidence, never on hunches or hierarchy.",
    beh: [
      "Can name the number their work moves",
      "Changes their mind when the data says so",
      "Shares dashboards openly instead of status updates",
    ],
  },
  {
    title: "Think big, act frugal",
    means:
      "Ambition is the default; resources are not. Constraints breed resourcefulness, self-sufficiency and invention.",
    beh: [
      "Ships the scrappy version first, then earns the bigger one",
      "Spends company money like it's their own",
      "Uses AI and automation before asking for more headcount",
    ],
  },
  {
    title: "We play like a sports team",
    means:
      "A meritocracy built on continuous high performance. The spot on the field is earned, never given, regardless of tenure or seniority.",
    beh: [
      "Gives and asks for direct feedback, often",
      "Celebrates the team's win over their own",
      "Raises the bar for whoever joins next",
    ],
  },
];

const CHECK =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJibGFjayI+PHBhdGggZD0iTTIyOS42Niw3Ny42NmwtMTI4LDEyOGE4LDgsMCwwLDEtMTEuMzIsMGwtNTYtNTZhOCw4LDAsMCwxLDExLjMyLTExLjMyTDk2LDE4OC42OSwyMTguMzQsNjYuMzRhOCw4LDAsMCwxLDExLjMyLDExLjMyWiIvPjwvc3ZnPg==";
const DUR = [2700, 2700, 3500, 2300, 5700];

// ─── SVG diagram generators ────────────────────────────────────────────────────
let UID = 0;
const r1 = (n) => Math.round(n * 10) / 10;
const P = (d, c, dl, du, x = "") =>
  `<path class="${c} dr" pathLength="1" style="--dl:${dl}ms;--du:${du || 0.8}s${x}" d="${d}"/>`;
const tri = (x, y, a, dl, sz = 9) => {
  const c = Math.cos(a),
    s = Math.sin(a),
    px = -s,
    py = c;
  const tx = x + c * sz * 0.55,
    ty = y + s * sz * 0.55,
    bx = x - c * sz * 0.45,
    by = y - s * sz * 0.45;
  return `<path class="tri pop" style="--dl:${dl}ms" d="M${r1(tx)} ${r1(ty)}L${r1(bx + px * sz * 0.5)} ${r1(by + py * sz * 0.5)}L${r1(bx - px * sz * 0.5)} ${r1(by - py * sz * 0.5)}Z"/>`;
};
const node = (x, y, dl, t = "") =>
  `<g class="pop" style="--dl:${dl}ms"><circle class="ring" cx="${r1(x)}" cy="${r1(y)}" r="5"/><circle class="core ${t}" cx="${r1(x)}" cy="${r1(y)}" r="1.75"/></g>`;
const lime = (x, y, dl, r = 7) =>
  `<circle class="pulse" style="--dl:${dl + 150}ms" cx="${x}" cy="${y}" r="${r}"/><circle class="lm pop" style="--dl:${dl}ms" cx="${x}" cy="${y}" r="${r}"/>`;
const circ = (cx, cy, r) =>
  `M${cx} ${cy - r}A${r} ${r} 0 1 1 ${cx} ${cy + r}A${r} ${r} 0 1 1 ${cx} ${cy - r}`;
function rnd(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
function bez(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return [
    u * u * u * p0[0] +
      3 * u * u * t * p1[0] +
      3 * u * t * t * p2[0] +
      t * t * t * p3[0],
    u * u * u * p0[1] +
      3 * u * u * t * p1[1] +
      3 * u * t * t * p2[1] +
      t * t * t * p3[1],
  ];
}
function bezD(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return [
    3 * u * u * (p1[0] - p0[0]) +
      6 * u * t * (p2[0] - p1[0]) +
      3 * t * t * (p3[0] - p2[0]),
    3 * u * u * (p1[1] - p0[1]) +
      6 * u * t * (p2[1] - p1[1]) +
      3 * t * t * (p3[1] - p2[1]),
  ];
}

const DG = [
  // 0 — Learner obsession
  (id) => {
    let base = `<defs><linearGradient id="g${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="190" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".92"/></linearGradient></defs>`,
      top = "";
    const T = [300, 130],
      R = 46,
      N = 9;
    for (let k = 0; k < N; k++) {
      const f = k / (N - 1),
        y0 = 10 + f * 240,
        a = (f - 0.5) * 2.3;
      const E = [T[0] - R * Math.cos(a), T[1] + R * Math.sin(a)],
        C2 = [E[0] - 70 * Math.cos(a), E[1] + 70 * Math.sin(a)];
      base += `<path class="g dr" pathLength="1" style="--dl:${k * 70}ms;--du:1.3s;stroke:url(#g${id})" d="M-10 ${r1(y0)}C140 ${r1(y0)} ${r1(C2[0])} ${r1(C2[1])} ${r1(E[0])} ${r1(E[1])}"/>`;
      top += `<circle class="core pop" style="--dl:${1100 + k * 40}ms" cx="${r1(E[0])}" cy="${r1(E[1])}" r="2"/>`;
    }
    top += P(circ(T[0], T[1], R), "m", 1450, 0.9) + lime(T[0], T[1], 1900, 8);
    return { base, top, blur: ["l", 36] };
  },
  // 1 — Owner
  (id) => {
    let base = `<defs><linearGradient id="g${id}" gradientUnits="userSpaceOnUse" x1="236" y1="0" x2="380" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".92"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`,
      top = "";
    const ys = [46, 88, 130, 172, 214],
      bx = 236;
    for (let k = 0; k < 16; k++)
      top += `<path class="m pop" style="--dl:${200 + k * 25}ms" d="M${bx} ${r1(14 + k * 15)}l0 7"/>`;
    ys.forEach((y, k) => {
      top += node(40, y, k * 60);
      top += P(`M48 ${y}L${bx} ${y}`, "s", 150 + k * 60, 1);
      if (k !== 2)
        base += `<path class="g dr" pathLength="1" style="--dl:${1250 + k * 50}ms;--du:1.1s;stroke:url(#g${id})" d="M${bx} ${y}L392 ${y}"/>`;
    });
    top +=
      P(`M${bx} 130L334 130`, "s", 1250, 0.8) +
      tri(342, 130, 0, 1900) +
      lime(362, 130, 2000, 8);
    return { base, top, blur: ["r", 60] };
  },
  // 2 — Data
  (id) => {
    let base = "",
      top = "";
    const R = rnd(7),
      p0 = [52, 216],
      p1 = [160, 208],
      p2 = [240, 156],
      p3 = [348, 58];
    for (let k = 0; k < 70; k++) {
      const t = R(),
        [x, y] = bez(p0, p1, p2, p3, t),
        [dx, dy] = bezD(p0, p1, p2, p3, t);
      const l = Math.hypot(dx, dy),
        g = (R() + R() + R() - 1.5) * 1.25,
        off = g * 30;
      const px = x - (dy / l) * off,
        py = y + (dx / l) * off,
        o = Math.max(0.12, Math.exp(-Math.pow(off / 22, 2)) * 0.92);
      if (px < 34 || px > 366 || py < 14 || py > 246) continue;
      top += `<circle class="hd pop" style="--dl:${(250 + (px - 36) * 3.2) | 0}ms;--o:${o.toFixed(2)}" cx="${r1(px)}" cy="${r1(py)}" r="2.6"/>`;
    }
    top += `<path class="m dr dis" pathLength="1" style="--dl:200ms;--du:.9s;--fl:1500ms" d="M52 74L348 200"/>`;
    top +=
      P(`M${p0} C${p1} ${p2} ${p3}`, "s", 1700, 1.2) +
      lime(p3[0], p3[1], 2800, 7);
    return { base, top, blur: null };
  },
  // 3 — Frugal
  (id) => {
    let base = `<defs><linearGradient id="g${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".2" stop-color="#fff" stop-opacity=".14"/><stop offset=".8" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`,
      top = "";
    base += `<path class="g dr" pathLength="1" style="--dl:0ms;--du:1.4s;stroke:url(#g${id})" d="M0 130L400 130"/>`;
    const C = [
      [40, 6],
      [88, 18],
      [166, 36],
      [284, 58],
    ];
    C.slice(1).forEach(([x, r], k) => {
      const el = P(circ(x, 130, r), k === 2 ? "m" : "s", 500 + k * 420, 0.9);
      if (k === 2) base += el;
      else top += el;
    });
    top += lime(40, 130, 250, 6);
    return { base, top, blur: ["r", 66] };
  },
  // 4 — Team
  (id) => {
    let base = "",
      top = "";
    const cx = 200,
      cy = 132,
      pts = [];
    for (let k = 0; k < 5; k++) {
      const a = -Math.PI / 2 + (k * Math.PI * 2) / 5;
      pts.push([cx + Math.cos(a) * 124, cy + Math.sin(a) * 96]);
    }
    let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`,
      heads = "";
    for (let k = 0; k < 5; k++) {
      const p0 = pts[(k + 4) % 5],
        p1 = pts[k],
        p2 = pts[(k + 1) % 5],
        p3 = pts[(k + 2) % 5],
        t = 0.5;
      const c1 = [
        p1[0] + (((p2[0] - p0[0]) * t) / 3) * 1.25,
        p1[1] + (((p2[1] - p0[1]) * t) / 3) * 1.25,
      ];
      const c2 = [
        p2[0] - (((p3[0] - p1[0]) * t) / 3) * 1.25,
        p2[1] - (((p3[1] - p1[1]) * t) / 3) * 1.25,
      ];
      const mx = (p1[0] + p2[0]) / 2 - cx,
        my = (p1[1] + p2[1]) / 2 - cy,
        ml = Math.hypot(mx, my),
        bow = 34;
      c1[0] += (mx / ml) * bow;
      c1[1] += (my / ml) * bow;
      c2[0] += (mx / ml) * bow;
      c2[1] += (my / ml) * bow;
      d += `C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`;
      const m = bez(p1, c1, c2, p2, 0.5),
        dd = bezD(p1, c1, c2, p2, 0.5);
      heads += tri(m[0], m[1], Math.atan2(dd[1], dd[0]), 1500 + k * 90);
    }
    pts.forEach((p, k) => {
      top += `<path class="zone dr" data-n="${k}" pathLength="1" style="--dl:${k * 90}ms;--du:.8s" d="${circ(r1(p[0]), r1(p[1]), 24)}"/>`;
      top += `<circle class="core t pop" data-n="${k}" style="--dl:${300 + k * 90}ms" cx="${r1(p[0])}" cy="${r1(p[1])}" r="2.5"/>`;
    });
    top +=
      `<path class="s dr pass" pathLength="1" style="--dl:700ms;--du:1.6s" d="${d}"/>` +
      heads +
      `<circle class="ball" r="6" cx="${r1(pts[0][0])}" cy="${r1(pts[0][1])}"/>`;
    return { base, top, blur: null };
  },
];

function makeDgHTML(i) {
  const id = ++UID,
    g = DG[i](id);
  const bl = g.blur
    ? `<div class="pv-pb ${g.blur[0]}" style="${g.blur[0] === "r" ? `left:${g.blur[1]}%;right:-6%` : `left:-6%;right:${100 - g.blur[1]}%`}"><i></i><i></i><i></i></div>`
    : "";
  return `<div class="pv-dgb"><svg class="dg base" viewBox="0 0 400 260" aria-hidden="true">${g.base}</svg>${bl}<svg class="dg top" viewBox="0 0 400 260" aria-hidden="true">${g.top}</svg></div>`;
}

// ─── dom animation helpers ─────────────────────────────────────────────────────
function sizeDg(w) {
  w.querySelectorAll("svg.dg").forEach((s) => {
    const cw = s.clientWidth,
      ch = s.clientHeight;
    if (!cw) return;
    s.style.setProperty("--k", (1 / Math.min(cw / 400, ch / 260)).toFixed(3));
  });
}

function runBall(w, reduced, rafArr) {
  const p = w.querySelector(".pass"),
    b = w.querySelector(".ball"),
    topSvg = w.querySelector("svg.top");
  if (!p || !b || !topSvg) return;
  const L = p.getTotalLength(),
    start = performance.now() + (reduced ? 0 : 2300),
    dur = reduced ? 1 : 3200;
  const ease = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const step = (now) => {
    if (!topSvg.classList.contains("on")) return;
    const t = Math.min(1, Math.max(0, (now - start) / dur));
    if (now >= start) {
      b.style.opacity = 1;
      const pt = p.getPointAtLength(ease(t) * L);
      b.setAttribute("cx", pt.x);
      b.setAttribute("cy", pt.y);
      const n = Math.min(5, Math.floor(ease(t) * 5 + 0.02));
      for (let k = 0; k <= n; k++)
        topSvg
          .querySelectorAll(`[data-n="${k % 5}"]`)
          .forEach((x) => x.classList.add("hit"));
    }
    if (t < 1) rafArr.push(requestAnimationFrame(step));
  };
  rafArr.push(requestAnimationFrame(step));
}

// ─── ValueCard ────────────────────────────────────────────────────────────────
function ValueCard({ idx, dgHTML, isOpen, reduced, onToggle }) {
  const cardRef = useRef(null);
  const dgwRef = useRef(null);
  const rafArr = useRef([]);
  const timers = useRef([]);
  const readyRef = useRef(false);

  const later = useCallback(
    (ms, fn) => {
      const id = setTimeout(fn, reduced ? 0 : ms);
      timers.current.push(id);
    },
    [reduced],
  );

  const play = useCallback(() => {
    readyRef.current = false;
    const w = dgwRef.current;
    if (!w) return;
    sizeDg(w);
    const svgs = w.querySelectorAll("svg.dg");
    svgs.forEach((s) => {
      s.classList.add("rs");
      s.classList.remove("on");
    });
    void w.getBoundingClientRect();
    svgs.forEach((s) => s.classList.remove("rs"));
    w.querySelectorAll(".hit").forEach((n) => n.classList.remove("hit"));
    const b = w.querySelector(".ball");
    if (b) b.style.opacity = 0;
    void w.getBoundingClientRect();
    const raf = requestAnimationFrame(() => {
      svgs.forEach((s) => s.classList.add("on"));
      if (w.querySelector(".pass")) runBall(w, reduced, rafArr.current);
    });
    rafArr.current.push(raf);
    later(DUR[idx], () => {
      readyRef.current = true;
    });
  }, [idx, reduced, later]);

  // expose play to parent
  useEffect(() => {
    if (cardRef.current) cardRef.current._play = play;
  });

  // initial scroll-in observer
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        play();
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [play]);

  // hover replay (fine pointer only)
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const onEnter = () => {
      if (!isOpen && readyRef.current) play();
    };
    el.addEventListener("pointerenter", onEnter);
    return () => el.removeEventListener("pointerenter", onEnter);
  }, [isOpen, play]);

  // replay when card closes
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !isOpen) play();
    wasOpen.current = isOpen;
  }, [isOpen, play]);

  // cleanup
  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      rafArr.current.forEach(cancelAnimationFrame);
    },
    [],
  );

  const v = V[idx];
  const colSpan = idx < 2 ? "col-span-3" : "col-span-2";

  return (
    <article
      ref={cardRef}
      className={`pv-card ${colSpan} relative isolate overflow-hidden rounded-xl border flex flex-col p-8 h-[560px] mobile:col-span-1 mobile:h-auto mobile:p-5${isOpen ? " open" : ""}`}
      style={{
        background: "#141414",
        borderColor: "rgba(255,255,255,.08)",
        color: "#f5f5f5",
      }}
    >
      {/* noise grain */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          opacity: 0.18,
          mixBlendMode: "soft-light",
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* diagram */}
      <div
        className="pv-figw grid"
        style={{
          gridTemplateRows: "1fr",
          transition: "grid-template-rows .45s cubic-bezier(.77,0,.175,1)",
        }}
      >
        <div className="min-h-0 overflow-hidden -mx-8 mobile:-mx-5">
          <div
            className="pv-fig h-[260px] mobile:h-[184px] -mt-2 mb-8 mobile:mb-5"
            style={{
              transition:
                "opacity .45s cubic-bezier(.23,1,.32,1), filter .45s cubic-bezier(.23,1,.32,1)",
            }}
          >
            <div
              ref={dgwRef}
              className="pv-dgw"
              dangerouslySetInnerHTML={{ __html: dgHTML }}
            />
          </div>
        </div>
      </div>

      {/* main text */}
      <div
        className="pv-mn flex flex-col gap-2 flex-1"
        style={{
          transition:
            "opacity .25s cubic-bezier(.23,1,.32,1), transform .3s cubic-bezier(.23,1,.32,1), filter .3s cubic-bezier(.23,1,.32,1)",
        }}
      >
        <h3 className="text-2xl leading-[130%] font-medium text-[#f5f5f5]">
          {v.title}
        </h3>
        <p className="text-base leading-[150%] text-[rgba(255,255,255,.52)] max-w-[48ch]">
          {v.means}
        </p>
      </div>

      {/* behaviors panel — absolute on desktop, inline on mobile */}
      <div
        className="pv-bh absolute inset-x-8 mobile:static mobile:hidden opacity-0 pointer-events-none flex flex-col"
        style={{ top: 32, bottom: 88 }}
        aria-hidden={!isOpen}
      >
        <h3 className="text-2xl leading-[130%] font-medium text-[#f5f5f5] pv-t-title">
          {v.title}
        </h3>
        <p className="pv-ctxl flex items-center gap-[10px] mt-5 text-xs leading-[150%] tracking-[1px] uppercase text-[rgba(255,255,255,.52)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c4f64a] flex-none" />
          You&apos;ll see it when someone…
        </p>
        <ul className="mt-2 list-none p-0">
          {v.beh.map((b, j) => (
            <li
              key={j}
              className="grid gap-x-3 items-start py-3.5 border-t border-[rgba(255,255,255,.08)] first:border-t-0 text-base leading-[150%] text-[#ededed] mobile:text-sm mobile:py-3"
              style={{ gridTemplateColumns: "20px 1fr" }}
            >
              <span
                className="pv-ico mt-0.5 flex-none w-5 h-5 inline-block"
                aria-hidden="true"
                style={{
                  WebkitMaskImage: `url(${CHECK})`,
                  maskImage: `url(${CHECK})`,
                  WebkitMaskSize: "contain",
                  maskSize: "contain",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                  background: "#fff",
                }}
              />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* toggle button */}
      <button
        className="pv-tg relative z-[2] flex items-center gap-2 mt-6 self-start bg-transparent border-0 cursor-pointer text-xs leading-[150%] tracking-[1px] uppercase text-[rgba(255,255,255,.52)] font-[inherit] active:scale-[.97] transition-transform duration-150"
        aria-expanded={isOpen}
        onClick={() => onToggle(idx)}
      >
        <span className="pv-pl relative w-3 h-3 flex-none" aria-hidden="true" />
        <span className="pv-tl grid">
          <span className="col-start-1 row-start-1">
            You&apos;ll see it when someone…
          </span>
          <span className="col-start-1 row-start-1">Close</span>
        </span>
      </button>
    </article>
  );
}
ValueCard.propTypes = {
  idx: PropTypes.number.isRequired,
  dgHTML: PropTypes.string.isRequired,
  isOpen: PropTypes.bool.isRequired,
  reduced: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
};

// ─── Section ──────────────────────────────────────────────────────────────────
export function PeopleValues() {
  const hdRef = useRef(null);
  const [openIdx, setOpenIdx] = useState(-1);
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion:reduce)").matches;

  // generate diagram HTML strings once
  const diagrams = useRef(null);
  if (!diagrams.current) diagrams.current = V.map((_, i) => makeDgHTML(i));

  // header fade-in
  useEffect(() => {
    const el = hdRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        el.classList.add("in");
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handleToggle = useCallback((idx) => {
    setOpenIdx((prev) => (prev === idx ? -1 : idx));
  }, []);

  return (
    <section
      className="bg-white font-fira-sans py-[120px] mobile:py-16"
      aria-labelledby="pv-vals-t"
    >
      <Container>
        {/* header */}
        <header
          ref={hdRef}
          className="pv-hd flex flex-col gap-2 mb-14 mobile:mb-8"
        >
          <p className="text-base leading-[160%] tracking-[1.75px] uppercase text-[rgba(8,9,10,.52)] mobile:text-xs mobile:tracking-[1.5px]">
            Our values
          </p>
          <h2
            id="pv-vals-t"
            className="text-[40px] leading-[120%] font-medium max-w-[22ch] mobile:text-[28px]"
          >
            Five Values That Matter at Outskill
          </h2>
          <p className="text-base leading-[150%] text-[rgba(8,9,10,.52)] max-w-[52ch]">
           These five principles guide what we prioritise, how we make decisions, and what we expect from each other.
          </p>
        </header>

        {/* cards grid: first 2 span 3 cols, last 3 span 2 cols on 6-col desktop grid */}
        <div className="grid grid-cols-6 gap-5 mobile:grid-cols-1 mobile:gap-3">
          {V.map((_, i) => (
            <ValueCard
              key={i}
              idx={i}
              dgHTML={diagrams.current[i]}
              isOpen={openIdx === i}
              reduced={reduced}
              onToggle={handleToggle}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
