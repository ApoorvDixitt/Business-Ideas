import {
  useEffect,
  useRef,
  useState,
  useCallback,
  forwardRef,
  useImperativeHandle,
} from "react";
import PropTypes from "prop-types";
import { Container } from "../homepage/shared/Container";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { installUnlockListeners, playTick } from "../../../lib/v4/sound";

// ─── constants ────────────────────────────────────────────────────────────────
const LIME = "#c4f64a";
const LIME_GLOW = "rgba(196,246,74,.18)";
const MUT = "rgba(255,255,253,.52)";
const DRAWER = "cubic-bezier(.32,.72,0,1)";
const EO = "cubic-bezier(.23,1,.32,1)";
const SPRING_CSS = "cubic-bezier(.34,1.5,.64,1)";
const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

// ─── card definitions ─────────────────────────────────────────────────────────
const CARDS = [
  {
    ctx: "Built in India",
    frames: [
      { num: "160", suffix: "+", label: "countries" },
      { num: "3", suffix: "", label: "offices in India" },
    ],
    visual: "globe",
  },
  {
    ctx: "Since Sep 2021",
    frames: [
      { num: "60", suffix: "", label: "in our first cohort" },
      { num: "20M", suffix: "+", label: "learners worldwide" },
    ],
    visual: "curve",
  },
  {
    ctx: "Hiring now",
    frames: [
      { num: "15", suffix: "", label: "founding members" },
      { num: "300", suffix: "+", label: "people building it" },
    ],
    visual: "bloom",
  },
  {
    ctx: "Trustpilot",
    frames: [
      { num: "4.7", suffix: "/5", label: "average rating", stars: 4.7 },
      {
        num: "Excellent",
        suffix: "",
        label: "from learner reviews",
        stars: 5,
        isWord: true,
      },
    ],
    visual: "stars",
  },
];

// ─── bloom dots — exact reference formula (N=300, R=54, center=56, viewBox 112×112)
const BLOOM_R = 54,
  BLOOM_K = BLOOM_R / Math.sqrt(300),
  BLOOM_G = Math.PI * (3 - Math.sqrt(5));
const BLOOM_DOTS = Array.from({ length: 300 }, (_, i) => {
  const r = BLOOM_K * Math.sqrt(i + 0.5),
    a = i * BLOOM_G;
  return { x: 56 + r * Math.cos(a), y: 56 + r * Math.sin(a), founder: i < 15 };
});

// ─── orthographic projection ──────────────────────────────────────────────────
function ortho(lon, lat, rotLon, rotLat, cx, cy, r) {
  const D = Math.PI / 180;
  const lam = (lon - rotLon) * D,
    phi = lat * D,
    phi0 = rotLat * D;
  const sp = Math.sin(phi),
    cp = Math.cos(phi),
    sp0 = Math.sin(phi0),
    cp0 = Math.cos(phi0),
    cl = Math.cos(lam);
  const dot = sp0 * sp + cp0 * cp * cl;
  if (dot < 0) return null;
  return {
    x: cx + r * cp * Math.sin(lam),
    y: cy - r * (cp0 * sp - sp0 * cp * cl),
  };
}

// 50 world cities — exact from reference
const ALL_CITIES = [
  [77.6, 12.97],
  [78.5, 17.4],
  [73.86, 18.52],
  [72.9, 19.1],
  [77.2, 28.6],
  [55.3, 25.3],
  [103.8, 1.35],
  [-0.13, 51.5],
  [-74, 40.7],
  [-122.4, 37.8],
  [-79.4, 43.7],
  [151.2, -33.9],
  [3.4, 6.5],
  [36.8, -1.3],
  [28, -26.2],
  [31.2, 30],
  [46.7, 24.7],
  [106.8, -6.2],
  [121, 14.6],
  [139.7, 35.7],
  [13.4, 52.5],
  [2.35, 48.85],
  [-46.6, -23.5],
  [-99.1, 19.4],
  [90.4, 23.8],
  [67, 24.9],
  [85.3, 27.7],
  [79.9, 6.9],
  [101.7, 3.1],
  [100.5, 13.75],
  [127, 37.6],
  [-0.2, 5.6],
  [51.5, 25.3],
  [4.9, 52.4],
  [-3.7, 40.4],
  [-87.6, 41.9],
  [-97.7, 30.3],
  [-74.1, 4.7],
  [-58.4, -34.6],
  [174.8, -36.8],
  [32.6, 0.3],
  [18.4, -33.9],
  [-9.1, 38.7],
  [24.9, 60.2],
  [44.5, 40.2],
  [69.2, 41.3],
  [114.2, 22.3],
  [-43.2, -22.9],
  [-70.6, -33.4],
  [-77, -12],
];
// Bengaluru, Hyderabad, Pune
const OFFICES = [
  [77.6, 12.97],
  [78.5, 17.4],
  [73.86, 18.52],
];

// ─── Globe canvas ─────────────────────────────────────────────────────────────
const GlobeCanvas = forwardRef(function GlobeCanvas(
  { frameRef, isMobile },
  ref,
) {
  const canvasRef = useRef(null);
  // lam/phi mirror d3 convention: rotate([lam, phi]) → center at lon=-lam, lat=-phi
  const stateRef = useRef({
    lam: -60,
    phi: -14,
    land: null,
    paused: false,
    raf: null,
    focus: null,
    started: false,
    t0: 0,
    resumeAt: 0,
    lit: new Map(),
  });

  const draw = useCallback(
    (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = canvas.offsetWidth,
        H = canvas.offsetHeight;
      if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.scale(dpr, dpr);
      }
      ctx.clearRect(0, 0, W, H);

      const cx = isMobile ? W + 8 : W * 1.0;
      const cy = isMobile ? H * 1.3 : H * 1.08;
      const r = isMobile ? H * 1.18 : W * 0.62;
      const s = stateRef.current;
      // d3 convention: lam/phi are negative of center → center lon = -lam, center lat = -phi
      const rotLon = -s.lam,
        rotLat = -s.phi;

      // sphere
      const g = ctx.createRadialGradient(
        cx - r * 0.35,
        cy - r * 0.75,
        r * 0.1,
        cx,
        cy,
        r * 1.05,
      );
      g.addColorStop(0, "#202020");
      g.addColorStop(1, "#0d0d0d");
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();

      // land
      if (s.land) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.clip();
        for (const feat of s.land) {
          const polys =
            feat.geometry.type === "MultiPolygon"
              ? feat.geometry.coordinates
              : [feat.geometry.coordinates];
          for (const poly of polys)
            for (const ring of poly) {
              let pen = false;
              ctx.beginPath();
              for (const [lo, la] of ring) {
                const p = ortho(lo, la, rotLon, rotLat, cx, cy, r);
                if (!p) {
                  pen = false;
                  continue;
                }
                pen ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
                pen = true;
              }
              ctx.fillStyle = "#2a2a2a";
              ctx.fill();
              ctx.strokeStyle = "rgba(255,255,255,.12)";
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
        }
        ctx.restore();
      }

      // graticule (10° grid)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.strokeStyle = "rgba(255,255,255,.045)";
      ctx.lineWidth = 0.6;
      for (let lo = -180; lo <= 180; lo += 10) {
        ctx.beginPath();
        let pen = false;
        for (let la = -90; la <= 90; la += 2) {
          const p = ortho(lo, la, rotLon, rotLat, cx, cy, r);
          if (!p) {
            pen = false;
            continue;
          }
          pen ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
          pen = true;
        }
        ctx.stroke();
      }
      for (let la = -90; la <= 90; la += 10) {
        ctx.beginPath();
        let pen = false;
        for (let lo = -180; lo <= 180; lo += 2) {
          const p = ortho(lo, la, rotLon, rotLat, cx, cy, r);
          if (!p) {
            pen = false;
            continue;
          }
          pen ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
          pen = true;
        }
        ctx.stroke();
      }
      ctx.restore();

      // rim
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,.16)";
      ctx.lineWidth = 1;
      ctx.stroke();

      if (!s.started) return;

      // cities — exact reference: off=!!focus only (reference line 231)
      const off = !!s.focus;
      const pts = off ? OFFICES : ALL_CITIES;
      const since = now - (off ? s.focus.t + 900 : s.t0 + 350);
      if (since < 0) return;

      const centerLon = -s.lam,
        centerLat = -s.phi;
      const D = Math.PI / 180;
      const sp0 = Math.sin(centerLat * D),
        cp0 = Math.cos(centerLat * D);

      pts.forEach((ll, i) => {
        // visibility: hide points within 0.08 rad of limb (matches reference d3.geoDistance > π/2 - 0.08)
        const lon = ll[0],
          lat = ll[1];
        const sp = Math.sin(lat * D),
          cp = Math.cos(lat * D),
          cl = Math.cos((lon - centerLon) * D);
        const dot = sp0 * sp + cp0 * cp * cl;
        if (dot < 0.08) return;
        const px = cx + r * cp * Math.sin((lon - centerLon) * D);
        const py = cy - r * (cp0 * sp - sp0 * cp * cl);
        if (px < -10 || py < -10 || px > W + 10 || py > H + 10) return;

        // stagger: offices i*160ms, cities random 0–240ms (seeded by index)
        if (!s.lit.has(i))
          s.lit.set(i, now + (off ? i * 160 : Math.random() * 240));
        const age = now - s.lit.get(i);
        if (age < 0) return;

        const rr = off ? 4 : 2.5;
        // one-time expand ring (age < 700ms)
        if (age < 700) {
          const k = age / 700;
          ctx.beginPath();
          ctx.arc(px, py, rr + k * (off ? 14 : 8), 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(196,246,74,${(0.7 * (1 - k)).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(px, py, rr, 0, Math.PI * 2);
        ctx.fillStyle = LIME;
        ctx.fill();
      });
    },
    [isMobile, frameRef],
  );

  const play = useCallback(() => {
    const s = stateRef.current;
    s.t0 = performance.now();
    s.started = true;
    s.lit.clear();
  }, []);

  const goTo = useCallback(() => {
    const s = stateRef.current;
    s.focus = { from: [s.lam, s.phi], to: [-100, 4], t: performance.now() };
    s.lit.clear();
  }, []);

  const release = useCallback(() => {
    const s = stateRef.current;
    if (!s.focus) return;
    s.focus = null;
    s.resumeAt = performance.now();
    s.lit.clear();
  }, []);

  useEffect(() => {
    fetch("/images/v4/people/land-110m.geo.json")
      .then((r) => r.json())
      .then((d) => {
        stateRef.current.land = d.features;
      });
    const io = new IntersectionObserver(
      ([e]) => {
        stateRef.current.paused = !e.isIntersecting;
      },
      { threshold: 0 },
    );
    if (canvasRef.current) io.observe(canvasRef.current);
    let last = performance.now();
    const loop = (now) => {
      stateRef.current.raf = requestAnimationFrame(loop);
      if (stateRef.current.paused) return;
      const s = stateRef.current;
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;

      if (s.focus) {
        // ease to target (cubic in-out)
        const p = Math.min(1, (now - s.focus.t) / 1400);
        const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        const dl =
          ((((s.focus.to[0] - s.focus.from[0]) % 360) + 540) % 360) - 180;
        s.lam = s.focus.from[0] + dl * e;
        s.phi = s.focus.from[1] + (s.focus.to[1] - s.focus.from[1]) * e;
      } else if (s.started) {
        // flick → ramp down to idle 7°/s over 2.8s
        const t = (now - s.t0) / 1000,
          T = 2.8,
          idle = 7,
          burst = 160;
        let v = t < T ? idle + (burst - idle) * Math.pow(1 - t / T, 3) : idle;
        if (s.resumeAt) v *= Math.min(1, (now - s.resumeAt) / 1200);
        s.lam += v * dt;
      }
      draw(now);
    };
    stateRef.current.raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(stateRef.current.raf);
      io.disconnect();
    };
  }, [draw]);

  useImperativeHandle(ref, () => ({ play, goTo, release }), [
    play,
    goTo,
    release,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full z-[1] block"
      aria-hidden="true"
    />
  );
});

// ─── Odometer ─────────────────────────────────────────────────────────────────
// Strip has 50 b-elements (0-9 × 5), animate translateY to -(idx)em
function OdometerCol({ digit, fromRight, reduced, onLand }) {
  const stripRef = useRef(null);
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const d = parseInt(digit, 10);
    if (isNaN(d)) return;
    const idx = Math.min(4, 1 + fromRight) * 10 + d;
    if (reduced) {
      strip.style.transform = `translateY(${-idx}em)`;
      onLand?.();
      return;
    }
    strip.style.transform = "translateY(0)";
    const delay = fromRight * 50; // stagger per spec (k*50ms in the ref)
    const dur = 1100 + fromRight * 300;
    const timer = setTimeout(() => {
      const anim = strip.animate(
        [
          { transform: "translateY(0)", filter: "blur(0)" },
          { filter: "blur(1.5px)", offset: 0.25 },
          { filter: "blur(1.5px)", offset: 0.7 },
          { transform: `translateY(${-idx}em)`, filter: "blur(0)" },
        ],
        { duration: dur, easing: EO, fill: "forwards" },
      );
      anim.onfinish = () => {
        if (fromRight === 0) onLand?.();
      };
    }, delay);
    return () => clearTimeout(timer);
  }, [digit, fromRight, reduced, onLand]);

  return (
    <span
      className="inline-block overflow-hidden align-top"
      style={{ height: "1em" }}
    >
      <span ref={stripRef} className="flex flex-col">
        {Array.from({ length: 50 }, (_, i) => (
          <b
            key={i}
            className="block font-[500]"
            style={{ height: "1em", lineHeight: "1em" }}
          >
            {i % 10}
          </b>
        ))}
      </span>
    </span>
  );
}

function NumberDisplay({ num, suffix, isWord, reduced, active, onLand }) {
  const chars = [...num]; // e.g. ["2","0","M"] or ["E","x","c",...]

  if (isWord) {
    return (
      <div className="flex items-baseline whitespace-nowrap">
        <span className="font-[500]">{num}</span>
      </div>
    );
  }

  // Find digit indices for fromRight calculation
  const digitIndices = chars
    .map((c, i) => (/\d/.test(c) ? i : null))
    .filter((i) => i !== null);
  const numDigits = digitIndices.length;

  return (
    <div
      className="flex items-baseline whitespace-nowrap"
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      {active ? (
        chars.map((ch, i) => {
          if (/\d/.test(ch)) {
            const digitPos = digitIndices.indexOf(i); // 0-based from left
            const fromRight = numDigits - 1 - digitPos;
            return (
              <OdometerCol
                key={i}
                digit={ch}
                fromRight={fromRight}
                reduced={reduced}
                onLand={fromRight === 0 ? onLand : undefined}
              />
            );
          }
          return (
            <span key={i} className="font-[500]">
              {ch}
            </span>
          );
        })
      ) : (
        <span className="font-[500]">{num}</span>
      )}
      {suffix && (
        <span
          style={{
            fontSize: "50%",
            fontWeight: 400,
            color: MUT,
            marginLeft: 2,
          }}
        >
          {suffix}
        </span>
      )}
    </div>
  );
}

// ─── Curve visual ─────────────────────────────────────────────────────────────
function CurveVis({ frameIdx, active }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!active) {
      setOn(false);
      return;
    }
    const t = setTimeout(() => setOn(true), frameIdx === 0 ? 200 : 150);
    return () => clearTimeout(t);
  }, [active, frameIdx]);

  if (frameIdx === 0) {
    return (
      <div className="relative h-6 mt-auto" aria-hidden="true">
        <div
          className="absolute left-3 right-0 bottom-1 h-px"
          style={{ background: MUT, opacity: 0.12 }}
        />
        <i
          className="not-italic absolute left-0 bottom-0 w-2 h-2 rounded-full block"
          style={{
            background: LIME,
            boxShadow: `0 0 0 3px ${LIME_GLOW}`,
            transform: on ? "scale(1)" : "scale(0)",
            transition: `transform .5s ${SPRING_CSS}`,
          }}
        />
      </div>
    );
  }
  return (
    <div className="relative mt-auto" style={{ height: 72 }} aria-hidden="true">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full overflow-visible"
        style={{
          clipPath: on ? "inset(-8px -8px -8px 0)" : "inset(-8px 100% -8px 0)",
          transition: on ? `clip-path 1.5s ${EO}` : "none",
        }}
      >
        <defs>
          <linearGradient id="pcg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={LIME} stopOpacity="0.16" />
            <stop offset="1" stopColor={LIME} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 98 C40 97 62 92 76 74 S92 24 97 6 L97 100 L0 100Z"
          fill="url(#pcg)"
        />
        <path
          d="M0 98 C40 97 62 92 76 74 S92 24 97 6"
          fill="none"
          stroke={LIME}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span
        className="absolute rounded-full"
        style={{
          right: "3%",
          top: "6%",
          width: 8,
          height: 8,
          marginTop: -4,
          marginRight: -4,
          background: LIME,
          boxShadow: `0 0 0 3px ${LIME_GLOW}`,
          opacity: on ? 1 : 0,
          transform: on ? "scale(1)" : "scale(.6)",
          transition: `opacity .3s ease, transform .4s ${SPRING_CSS}`,
        }}
      />
    </div>
  );
}

// ─── Bloom visual ─────────────────────────────────────────────────────────────
function BloomVis({ frameIdx, active, isMobile }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    setCount(0);
    const limit = frameIdx === 0 ? 15 : 300;
    const timers = [];
    for (let i = 0; i < limit; i++) {
      const delay =
        frameIdx === 0 ? i * 60 : i < 15 ? 150 : 150 + Math.sqrt(i) * 50;
      timers.push(setTimeout(() => setCount(i + 1), delay));
    }
    return () => timers.forEach(clearTimeout);
  }, [frameIdx, active]);

  const sz = isMobile ? 84 : 88;
  return (
    <div
      className="absolute"
      style={{ right: 32, bottom: isMobile ? 14 : 16, width: sz, height: sz }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 112 112" className="overflow-visible w-full h-full">
        {BLOOM_DOTS.slice(0, frameIdx === 0 ? 15 : 300).map((d, i) => {
          const on = i < count;
          return (
            <circle
              key={i}
              cx={d.x}
              cy={d.y}
              r={d.founder ? 2.6 : 1.5}
              fill={d.founder ? LIME : "#fffffd"}
              style={{
                opacity: on ? (d.founder ? 1 : 0.72) : 0,
                transform: on ? "scale(1)" : "scale(.4)",
                transformBox: "fill-box",
                transformOrigin: "center",
                transition: on
                  ? `opacity .35s ease, transform .5s ${SPRING_CSS}`
                  : "none",
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}

// ─── Stars visual ─────────────────────────────────────────────────────────────
function StarsVis({ frameIdx, active, isMobile }) {
  const rating = frameIdx === 0 ? 4.7 : 5;
  const [fills, setFills] = useState([0, 0, 0, 0, 0]);
  useEffect(() => {
    if (!active) return;
    setFills([0, 0, 0, 0, 0]);
    const targets = Array.from({ length: 5 }, (_, i) =>
      Math.min(1, Math.max(0, rating - i)),
    );
    targets.forEach((f, i) => {
      setTimeout(
        () =>
          setFills((prev) => {
            const n = [...prev];
            n[i] = f;
            return n;
          }),
        250 + i * 120,
      );
    });
  }, [frameIdx, active, rating]);

  const sz = isMobile ? 18 : 24;
  const gap = isMobile ? 3 : 4;
  return (
    <div
      className="flex mt-auto"
      style={{ gap, justifyContent: isMobile ? "flex-end" : "flex-start" }}
      aria-hidden="true"
    >
      {fills.map((fill, i) => (
        <div key={i} style={{ position: "relative", width: sz, height: sz }}>
          <svg
            viewBox="0 0 24 24"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
            }}
          >
            <polygon
              points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
              fill="#2a2a2a"
            />
          </svg>
          <div
            style={{
              position: "absolute",
              inset: 0,
              overflow: "hidden",
              clipPath: `inset(0 ${((1 - fill) * 100).toFixed(1)}% 0 0)`,
              transition: fill > 0 ? `clip-path .45s ${EO}` : "none",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
              }}
            >
              <polygon
                points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
                fill={LIME}
              />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Single frame content ─────────────────────────────────────────────────────
function FrameContent({
  fr,
  frameIdx,
  card,
  isCur,
  active,
  isMobile,
  reduced,
  onLand,
}) {
  const numSz = fr.isWord ? (isMobile ? 32 : 40) : isMobile ? 40 : 48;
  const sufSz = isMobile ? 20 : 24;
  const lblSz = isMobile ? 14 : 16;
  const lblLh = isMobile ? "145%" : "150%";

  return (
    <div
      aria-hidden={!isCur}
      className="absolute inset-0 z-[2] pointer-events-none"
      style={{
        padding: isMobile ? "42px 28px 16px 16px" : "64px 32px 24px 24px",
        display: "flex",
        flexDirection: isMobile ? "row" : "column",
        alignItems: isMobile ? "flex-end" : undefined,
        gap: isMobile ? 12 : undefined,
        opacity: isCur ? 1 : 0,
        transform: isCur ? "none" : "translateY(32%) scale(.95)",
        filter: isCur ? "none" : "blur(4px)",
        transition: reduced
          ? "none"
          : `transform .6s ${DRAWER}, opacity .4s ease, filter .4s ease`,
      }}
    >
      {/* text */}
      <div style={{ flex: isMobile ? 1 : undefined, minWidth: 0 }}>
        <div
          style={{
            fontSize: numSz,
            lineHeight: "100%",
            letterSpacing: fr.isWord ? "-.5px" : "-1px",
            color: "#fffffd",
            fontWeight: 500,
          }}
        >
          <NumberDisplay
            num={fr.num}
            suffix={fr.suffix}
            isWord={fr.isWord}
            reduced={reduced}
            active={active && isCur}
            onLand={onLand}
          />
        </div>
        <p
          style={{
            fontSize: lblSz,
            lineHeight: lblLh,
            color: MUT,
            marginTop: 4,
            whiteSpace: "nowrap",
          }}
        >
          {fr.label}
        </p>
      </div>

      {/* visual */}
      <div
        style={{
          marginTop: isMobile ? 0 : "auto",
          width: isMobile ? 112 : undefined,
          flexShrink: isMobile ? 0 : undefined,
          alignSelf: isMobile ? "flex-end" : undefined,
          paddingBottom: isMobile ? 4 : undefined,
        }}
      >
        {card.visual === "curve" && isCur && (
          <CurveVis frameIdx={frameIdx} active={active && isCur} />
        )}
        {card.visual === "stars" && isCur && (
          <StarsVis
            frameIdx={frameIdx}
            active={active && isCur}
            isMobile={isMobile}
          />
        )}
      </div>
    </div>
  );
}

// ─── Single card ──────────────────────────────────────────────────────────────
function StatCard({ card, cardIdx, played, reduced, isMobile }) {
  const [frame, setFrame] = useState(0);
  const [prevFrame, setPrevFrame] = useState(null);
  const frameRef = useRef(0);
  const cardRef = useRef(null);
  const globeRef = useRef(null);
  const touchedRef = useRef(false);
  const holdRef = useRef(false);
  const [frameActive, setFrameActive] = useState(false); // triggers animation after entry

  // trigger frame visuals after card entry animation
  useEffect(() => {
    if (!played) return;
    const entryDelay = isMobile ? cardIdx * 160 + 260 : cardIdx * 70 + 280;
    const t = setTimeout(() => {
      setFrameActive(true);
      if (card.visual === "globe" && globeRef.current)
        globeRef.current.play?.(reduced);
    }, entryDelay);
    return () => clearTimeout(t);
  }, [played, isMobile, cardIdx, card.visual, reduced]);

  // auto-flip once
  useEffect(() => {
    if (!played) return;
    const t = setTimeout(
      () => {
        if (!touchedRef.current && !holdRef.current) doFlip();
      },
      3600 + cardIdx * 800,
    );
    return () => clearTimeout(t);
  }, [played, cardIdx]);

  const doFlip = useCallback(() => {
    const next = (frameRef.current + 1) % 2;
    setPrevFrame(frameRef.current);
    frameRef.current = next;
    setFrame(next);
    setFrameActive(false);
    playTick(true);
    if (card.visual === "globe" && globeRef.current) {
      next === 1 ? globeRef.current.goTo?.() : globeRef.current.release?.();
    }
    // re-trigger visuals after flip transition
    setTimeout(() => setFrameActive(true), 120);
  }, [card.visual, reduced]);

  // entry animation style
  const entryStyle = isMobile
    ? {
        clipPath: played
          ? "inset(0px 0px 0px 0px round 12px)"
          : (() => {
              const side = "40%";
              return `inset(8px ${side} 76% ${side} round 18px)`;
            })(),
        transition:
          played && !reduced
            ? `clip-path 0.9s ${SPRING_CSS} ${cardIdx * 160}ms`
            : "none",
      }
    : {
        opacity: played ? 1 : 0,
        transform: played ? "scale(1)" : "scale(.96)",
        transition:
          played && !reduced
            ? `opacity .56s ${DRAWER} ${cardIdx * 70}ms, transform .56s ${DRAWER} ${cardIdx * 70}ms`
            : "none",
      };

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-label={`${card.ctx}: ${card.frames[frame].num}${card.frames[frame].suffix} ${card.frames[frame].label}. Press to flip.`}
      onMouseEnter={() => {
        if (window.matchMedia("(hover:hover) and (pointer:fine)").matches)
          holdRef.current = true;
      }}
      onMouseLeave={() => {
        holdRef.current = false;
      }}
      onClick={() => {
        touchedRef.current = true;
        doFlip();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          touchedRef.current = true;
          doFlip();
        }
      }}
      className="relative isolate overflow-hidden rounded-xl border cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4f64a]"
      style={{
        height: isMobile ? 128 : 248,
        background: "#141414",
        borderColor: "rgba(255,255,255,.08)",
        ...entryStyle,
      }}
    >
      {/* noise */}
      <div
        className="absolute inset-0 z-[5] pointer-events-none"
        style={{
          opacity: 0.18,
          mixBlendMode: "soft-light",
          backgroundImage: NOISE,
        }}
      />

      {/* globe */}
      {card.visual === "globe" && (
        <GlobeCanvas
          ref={globeRef}
          frameRef={frameRef}
          isMobile={isMobile}
          key={isMobile ? "m" : "d"}
        />
      )}

      {/* bloom */}
      {card.visual === "bloom" && (
        <BloomVis frameIdx={frame} active={frameActive} isMobile={isMobile} />
      )}

      {/* context dot + label */}
      <div
        className="absolute z-[3] flex items-center gap-2 text-[12px] leading-[150%] tracking-[1px] uppercase whitespace-nowrap"
        style={{
          left: isMobile ? 16 : 24,
          top: isMobile ? 16 : 24,
          color: MUT,
        }}
      >
        <span
          className="w-[6px] h-[6px] rounded-full flex-none"
          style={{ background: LIME }}
        />
        {card.ctx}
      </div>

      {/* stack dots */}
      <div
        className="absolute z-[4] flex flex-col gap-[6px]"
        style={{ right: 12, top: "50%", transform: "translateY(-50%)" }}
      >
        {[0, 1].map((i) => (
          <i
            key={i}
            className="not-italic block w-1 h-1 rounded-full"
            style={{
              background: i === frame ? "#fffffd" : "rgba(255,255,253,.24)",
              transition: "background-color .3s ease",
            }}
          />
        ))}
      </div>

      {/* frame 0 */}
      <FrameContent
        fr={card.frames[0]}
        frameIdx={0}
        card={card}
        isCur={frame === 0}
        active={frameActive}
        isMobile={isMobile}
        reduced={reduced}
        onLand={() => playTick(false)}
      />

      {/* frame 1 */}
      <FrameContent
        fr={card.frames[1]}
        frameIdx={1}
        card={card}
        isCur={frame === 1}
        active={frameActive}
        isMobile={isMobile}
        reduced={reduced}
        onLand={() => playTick(false)}
      />
    </div>
  );
}

// ─── PropTypes ────────────────────────────────────────────────────────────────
GlobeCanvas.propTypes = {
  frameRef: PropTypes.shape({ current: PropTypes.number }),
  isMobile: PropTypes.bool,
};
OdometerCol.propTypes = {
  digit: PropTypes.string.isRequired,
  fromRight: PropTypes.number.isRequired,
  reduced: PropTypes.bool,
  onLand: PropTypes.func,
};
NumberDisplay.propTypes = {
  num: PropTypes.string.isRequired,
  suffix: PropTypes.string,
  isWord: PropTypes.bool,
  reduced: PropTypes.bool,
  active: PropTypes.bool,
  onLand: PropTypes.func,
};
CurveVis.propTypes = {
  frameIdx: PropTypes.number.isRequired,
  active: PropTypes.bool,
};
BloomVis.propTypes = {
  frameIdx: PropTypes.number.isRequired,
  active: PropTypes.bool,
  isMobile: PropTypes.bool,
};
StarsVis.propTypes = {
  frameIdx: PropTypes.number.isRequired,
  active: PropTypes.bool,
  isMobile: PropTypes.bool,
};

const framePropType = PropTypes.shape({
  num: PropTypes.string.isRequired,
  suffix: PropTypes.string,
  label: PropTypes.string.isRequired,
  stars: PropTypes.number,
  isWord: PropTypes.bool,
});
const cardPropType = PropTypes.shape({
  ctx: PropTypes.string.isRequired,
  frames: PropTypes.arrayOf(framePropType).isRequired,
  visual: PropTypes.oneOf(["globe", "curve", "bloom", "stars"]).isRequired,
});

FrameContent.propTypes = {
  fr: framePropType.isRequired,
  frameIdx: PropTypes.number.isRequired,
  card: cardPropType.isRequired,
  isCur: PropTypes.bool.isRequired,
  active: PropTypes.bool,
  isMobile: PropTypes.bool,
  reduced: PropTypes.bool,
  onLand: PropTypes.func,
};
StatCard.propTypes = {
  card: cardPropType.isRequired,
  cardIdx: PropTypes.number.isRequired,
  played: PropTypes.bool,
  reduced: PropTypes.bool,
  isMobile: PropTypes.bool,
};

// ─── Section ──────────────────────────────────────────────────────────────────
export function PeopleStats() {
  const [played, setPlayed] = useState(false);
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();

  useEffect(() => {
    const cleanup = installUnlockListeners();
    const el = sectionRef.current;
    if (!el) return cleanup;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPlayed(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cleanup();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white py-16 mobile:py-10"
      aria-label="Outskill in numbers"
    >
      <Container>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)",
            gap: isMobile ? 12 : 20,
          }}
        >
          {CARDS.map((card, i) => (
            <StatCard
              key={`${i}-${isMobile ? "m" : "d"}`}
              card={card}
              cardIdx={i}
              played={played}
              reduced={reduced}
              isMobile={isMobile}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
