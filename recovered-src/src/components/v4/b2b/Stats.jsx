// B2B stats strip — three static (no-flip) animated cards.
// Visuals: Curve (learners), Wall (enterprises), Horizon globe (countries).
// Design identical to PeopleStats; shared constants/animations, new visuals.
import {
  useCallback, useEffect, useImperativeHandle, useRef, useState, forwardRef,
} from "react";
import { Container } from "../homepage/shared/Container";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { installUnlockListeners, playTick } from "../../../lib/v4/sound";

// ─── constants ────────────────────────────────────────────────────────────────
const LIME      = "#c4f64a";
const LIME_GLOW = "rgba(196,246,74,.18)";
const MUT       = "rgba(255,255,253,.52)";
const DRAWER    = "cubic-bezier(.32,.72,0,1)";
const EO        = "cubic-bezier(.23,1,.32,1)";
const SPRING    = "cubic-bezier(.34,1.5,.64,1)";
const NOISE     = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

// ─── card data ────────────────────────────────────────────────────────────────
const CARDS = [
  {
    ctx: "Since Sep 2021",
    num: "20M", suffix: "+",
    label: "learners worldwide",
    visual: "curve",
  },
  {
    ctx: "For teams",
    num: "50", suffix: "+",
    label: "enterprises trust us with their teams",
    mobileLabel: "enterprises trust us",
    visual: "wall",
  },
  {
    ctx: "Built in India",
    num: "160", suffix: "+",
    label: "countries",
    visual: "horizon",
  },
];

// ─── Wall tile config ─────────────────────────────────────────────────────────
const WALL_D = { COLS: 29, ROWS: 2, FILLED: 25, TILE: 8, GAP: 3, VIS_H: 56 };
const WALL_M = { COLS: 12, ROWS: 5, FILLED: 10, TILE: 6, GAP: 3, VIS_H: 44 };

// ─── Globe city coords ────────────────────────────────────────────────────────
const ALL_CITIES = [
  [77.6,12.97],[78.5,17.4],[73.86,18.52],[72.9,19.1],[77.2,28.6],
  [55.3,25.3],[103.8,1.35],[-0.13,51.5],[-74,40.7],[-122.4,37.8],
  [-79.4,43.7],[151.2,-33.9],[3.4,6.5],[36.8,-1.3],[28,-26.2],
  [31.2,30],[46.7,24.7],[106.8,-6.2],[121,14.6],[139.7,35.7],
  [13.4,52.5],[2.35,48.85],[-46.6,-23.5],[-99.1,19.4],[90.4,23.8],
  [67,24.9],[85.3,27.7],[79.9,6.9],[101.7,3.1],[100.5,13.75],
  [127,37.6],[-0.2,5.6],[51.5,25.3],[4.9,52.4],[-3.7,40.4],
  [-87.6,41.9],[-97.7,30.3],[-74.1,4.7],[-58.4,-34.6],[174.8,-36.8],
  [32.6,0.3],[18.4,-33.9],[-9.1,38.7],[24.9,60.2],[44.5,40.2],
  [69.2,41.3],[114.2,22.3],[-43.2,-22.9],[-70.6,-33.4],[-77,-12],
];
const BENGALURU_IDX = 0; // [77.6, 12.97]

// ─── Orthographic projection ──────────────────────────────────────────────────
function ortho(lon, lat, rotLon, rotLat, cx, cy, r) {
  const D = Math.PI / 180;
  const lam = (lon - rotLon) * D, phi = lat * D, phi0 = rotLat * D;
  const sp = Math.sin(phi), cp = Math.cos(phi);
  const sp0 = Math.sin(phi0), cp0 = Math.cos(phi0), cl = Math.cos(lam);
  const dot = sp0 * sp + cp0 * cp * cl;
  if (dot < 0) return null;
  return { x: cx + r * cp * Math.sin(lam), y: cy - r * (cp0 * sp - sp0 * cp * cl) };
}

// ─── Odometer column ──────────────────────────────────────────────────────────
function OdometerCol({ digit, fromRight, reduced, onLand }) {
  const stripRef = useRef(null);
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const d = parseInt(digit, 10);
    if (isNaN(d)) return;
    const idx = Math.min(4, 1 + fromRight) * 10 + d;
    if (reduced) { strip.style.transform = `translateY(${-idx}em)`; onLand?.(); return; }
    strip.style.transform = "translateY(0)";
    const timer = setTimeout(() => {
      const anim = strip.animate(
        [{ transform: "translateY(0)", filter: "blur(0)" }, { filter: "blur(1.5px)", offset: 0.25 }, { filter: "blur(1.5px)", offset: 0.7 }, { transform: `translateY(${-idx}em)`, filter: "blur(0)" }],
        { duration: 1100 + fromRight * 300, easing: EO, fill: "forwards" },
      );
      anim.onfinish = () => { if (fromRight === 0) onLand?.(); };
    }, fromRight * 50);
    return () => clearTimeout(timer);
  }, [digit, fromRight, reduced, onLand]);

  return (
    <span className="inline-block overflow-hidden align-top" style={{ height: "1em" }}>
      <span ref={stripRef} className="flex flex-col">
        {Array.from({ length: 50 }, (_, i) => (
          <b key={i} className="block font-[500]" style={{ height: "1em", lineHeight: "1em" }}>{i % 10}</b>
        ))}
      </span>
    </span>
  );
}

// ─── Number with odometer ─────────────────────────────────────────────────────
function NumberDisplay({ num, suffix, reduced, active, onLand, isMobile }) {
  const chars = [...num];
  const digitIdx = chars.map((c, i) => (/\d/.test(c) ? i : null)).filter(i => i !== null);
  const numSz = isMobile ? 40 : 48;
  const sufSz = isMobile ? 20 : 24;

  return (
    <div
      className="flex items-baseline whitespace-nowrap"
      style={{ height: "1em", fontSize: numSz, lineHeight: "100%", letterSpacing: "-1px", color: "#fffffd", fontWeight: 500, fontVariantNumeric: "tabular-nums" }}
    >
      {active ? (
        chars.map((ch, i) => {
          if (/\d/.test(ch)) {
            const pos = digitIdx.indexOf(i);
            const fromRight = digitIdx.length - 1 - pos;
            return <OdometerCol key={i} digit={ch} fromRight={fromRight} reduced={reduced} onLand={fromRight === 0 ? onLand : undefined} />;
          }
          return <span key={i} className="font-[500]">{ch}</span>;
        })
      ) : (
        <span className="font-[500]">{num}</span>
      )}
      {suffix && <span style={{ fontSize: sufSz, fontWeight: 400, color: MUT, marginLeft: 2 }}>{suffix}</span>}
    </div>
  );
}

// ─── Curve visual ─────────────────────────────────────────────────────────────
function CurveVis({ active, isMobile, hovered }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!active) { setOn(false); return; }
    const t = setTimeout(() => setOn(true), 150);
    return () => clearTimeout(t);
  }, [active]);

  const haloSz = hovered ? "0 0 0 6px" : "0 0 0 3px";

  return (
    <div className="relative mt-auto" style={{ height: isMobile ? 48 : 56 }} aria-hidden="true">
      <svg
        viewBox="0 0 100 100" preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full overflow-visible"
        style={{ clipPath: on ? "inset(-8px -8px -8px 0)" : "inset(-8px 100% -8px 0)", transition: on ? `clip-path 1.5s ${EO}` : "none" }}
      >
        <defs>
          <linearGradient id="b2b-cg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={LIME} stopOpacity="0.16" />
            <stop offset="1" stopColor={LIME} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 98 C40 97 62 92 76 74 S92 24 97 6 L97 100 L0 100Z" fill="url(#b2b-cg)" />
        <path d="M0 98 C40 97 62 92 76 74 S92 24 97 6" fill="none" stroke={LIME} strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <span
        className="absolute rounded-full"
        style={{
          right: "3%", top: "6%", width: 8, height: 8, marginTop: -4, marginRight: -4,
          background: LIME,
          boxShadow: `${haloSz} ${LIME_GLOW}`,
          opacity: on ? 1 : 0,
          transform: on ? "scale(1)" : "scale(.6)",
          transition: `opacity .3s ease, transform .4s ${SPRING}, box-shadow .3s ${EO}`,
        }}
      />
    </div>
  );
}

// ─── Wall visual (enterprise tiles) ──────────────────────────────────────────
function WallVis({ active, isMobile }) {
  const cfg = isMobile ? WALL_M : WALL_D;
  const { COLS, ROWS, FILLED, TILE, GAP, VIS_H } = cfg;
  const SLOTS = COLS - FILLED;

  const [litIds, setLitIds] = useState(() => new Set());
  const [limedIds, setLimedIds] = useState(() => new Set());
  const [slotsOn, setSlotsOn] = useState(false);
  const hoverTimers = useRef([]);

  useEffect(() => {
    if (!active) {
      setLitIds(new Set());
      setLimedIds(new Set());
      setSlotsOn(false);
      return;
    }
    const timers = [];
    let count = 0;

    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < FILLED; col++) {
        const id = `${row}-${col}`;
        const yCtr = row * (TILE + GAP) + TILE / 2;
        const delay = Math.round(col * 2.2 + (VIS_H - yCtr) * 1.2);
        count++;
        const c = count;

        timers.push(setTimeout(() => {
          setLitIds(prev => new Set([...prev, id]));
          setLimedIds(prev => new Set([...prev, id]));
          if (c % 10 === 0) playTick(false);
          timers.push(setTimeout(() => {
            setLimedIds(prev => { const n = new Set(prev); n.delete(id); return n; });
          }, 240));
        }, delay));
      }
    }

    timers.push(setTimeout(() => setSlotsOn(true), 760));
    return () => timers.forEach(clearTimeout);
  }, [active, isMobile, COLS, ROWS, FILLED, TILE, GAP, VIS_H]);

  const runHoverWave = useCallback(() => {
    hoverTimers.current.forEach(clearTimeout);
    hoverTimers.current = [];
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < FILLED; col++) {
        const id = `${row}-${col}`;
        const delay = Math.round(col * 1.4);
        const t1 = setTimeout(() => {
          setLimedIds(prev => new Set([...prev, id]));
          const t2 = setTimeout(() => {
            setLimedIds(prev => { const n = new Set(prev); n.delete(id); return n; });
          }, 220);
          hoverTimers.current.push(t2);
        }, delay);
        hoverTimers.current.push(t1);
      }
    }
  }, [ROWS, FILLED]);

  useEffect(() => () => hoverTimers.current.forEach(clearTimeout), []);

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: `repeat(${COLS}, ${TILE}px)`,
    gridTemplateRows: `repeat(${ROWS}, ${TILE}px)`,
    gap: `${GAP}px`,
  };

  return (
    <div
      className="mt-auto overflow-hidden"
      style={{ height: VIS_H, position: "relative" }}
      aria-hidden="true"
      onMouseEnter={!isMobile ? runHoverWave : undefined}
    >
      <div style={{ ...gridStyle, position: "absolute", bottom: 0, left: 0 }}>
        {Array.from({ length: ROWS }, (_, row) => [
          ...Array.from({ length: FILLED }, (_, col) => {
            const id = `${row}-${col}`;
            const isLit   = litIds.has(id);
            const isLimed = limedIds.has(id);
            return (
              <div
                key={id}
                style={{
                  width: TILE, height: TILE, borderRadius: 1.5,
                  background: isLimed ? LIME : "#fffffd",
                  opacity: isLit ? (isLimed ? 1 : 0.48) : 0,
                  transform: isLit ? "scale(1)" : "scale(0.3)",
                  transformOrigin: "50% 100%",
                  transition: isLit
                    ? `opacity .4s ease, background-color .5s ease, transform .55s ${SPRING}`
                    : "none",
                }}
              />
            );
          }),
          ...Array.from({ length: SLOTS }, (_, si) => {
            const slotOpacity = 0.32 * (1 - (si + 1) / (SLOTS + 1));
            return (
              <div
                key={`s-${row}-${si}`}
                style={{
                  width: TILE, height: TILE, borderRadius: 1.5,
                  border: "1px solid #fffffd",
                  opacity: slotsOn ? slotOpacity : 0,
                  transition: slotsOn ? "opacity .6s ease" : "none",
                }}
              />
            );
          }),
        ])}
      </div>
    </div>
  );
}

// ─── Horizon / Corner Globe Canvas ────────────────────────────────────────────
const DEFAULT_ACCENT = [196, 246, 74];
export const GlobeCanvas = forwardRef(function GlobeCanvas({ isMobile, isHorizon, compact = false, accent = DEFAULT_ACCENT, tone = null }, ref) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    lam: -60,
    phi: -14,
    land: null,
    paused: false,
    raf: null,
    started: false,
    t0: 0,
    lit: new Map(),
    hovered: false,
  });

  const draw = useCallback((now) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = canvas.offsetWidth, H = canvas.offsetHeight;
    if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
      canvas.width = W * dpr; canvas.height = H * dpr; ctx.scale(dpr, dpr);
    }
    ctx.clearRect(0, 0, W, H);

    // Corner globe for both desktop and mobile — shows full city coverage.
    // Desktop: large sphere anchored at right edge, horizon-like cut at bottom.
    // `compact` (Claude Workshop stat card): a smaller sphere set low on the right.
    const r  = compact ? Math.min(W * (isMobile ? 0.5 : 0.52), H * 0.82) : isMobile ? H * 1.18 : W * 0.76;
    const cx = compact ? W * 0.96 : isMobile ? W + 8    : W * 1.04;
    const cy = compact ? H * 1.14 : isMobile ? H * 1.3  : H * 1.12;

    const s = stateRef.current;
    const rotLon = -s.lam, rotLat = -s.phi;

    // sphere
    const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.75, r * 0.1, cx, cy, r * 1.05);
    g.addColorStop(0, tone?.seaA ?? "#202020"); g.addColorStop(1, tone?.seaB ?? "#0d0d0d");
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();

    // land
    if (s.land) {
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
      for (const feat of s.land) {
        const polys = feat.geometry.type === "MultiPolygon" ? feat.geometry.coordinates : [feat.geometry.coordinates];
        for (const poly of polys) for (const ring of poly) {
          let pen = false; ctx.beginPath();
          for (const [lo, la] of ring) {
            const p = ortho(lo, la, rotLon, rotLat, cx, cy, r);
            if (!p) { pen = false; continue; }
            pen ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); pen = true;
          }
          ctx.fillStyle = tone?.land ?? "#2a2a2a"; ctx.fill();
          ctx.strokeStyle = "rgba(255,255,255,.12)"; ctx.lineWidth = 0.5; ctx.stroke();
        }
      }
      ctx.restore();
    }

    // graticule
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
    ctx.strokeStyle = "rgba(255,255,255,.045)"; ctx.lineWidth = 0.6;
    for (let lo = -180; lo <= 180; lo += 10) {
      ctx.beginPath(); let pen = false;
      for (let la = -90; la <= 90; la += 2) {
        const p = ortho(lo, la, rotLon, rotLat, cx, cy, r);
        if (!p) { pen = false; continue; }
        pen ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); pen = true;
      }
      ctx.stroke();
    }
    for (let la = -90; la <= 90; la += 10) {
      ctx.beginPath(); let pen = false;
      for (let lo = -180; lo <= 180; lo += 2) {
        const p = ortho(lo, la, rotLon, rotLat, cx, cy, r);
        if (!p) { pen = false; continue; }
        pen ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); pen = true;
      }
      ctx.stroke();
    }
    ctx.restore();

    // rim
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,.16)"; ctx.lineWidth = 1; ctx.stroke();

    if (!s.started) return;
    const since = now - (s.t0 + 350);
    if (since < 0) return;

    const D = Math.PI / 180;
    const sp0 = Math.sin(rotLat * D), cp0 = Math.cos(rotLat * D);

    ALL_CITIES.forEach((ll, i) => {
      const lon = ll[0], lat = ll[1];
      const sp = Math.sin(lat * D), cp = Math.cos(lat * D), cl = Math.cos((lon - rotLon) * D);
      const dot = sp0 * sp + cp0 * cp * cl;
      if (dot < 0.08) return;
      const px = cx + r * cp * Math.sin((lon - rotLon) * D);
      const py = cy - r * (cp0 * sp - sp0 * cp * cl);
      if (px < -10 || py < -10 || px > W + 10 || py > H + 10) return;

      if (!s.lit.has(i)) s.lit.set(i, now + Math.random() * 240);
      const age = now - s.lit.get(i);
      if (age < 0) return;

      const isBengaluru = i === BENGALURU_IDX;
      const rr = isBengaluru ? 3.5 : 2.25;

      // expanding ring on first appearance
      if (age < 700) {
        const k = age / 700;
        ctx.beginPath();
        ctx.arc(px, py, rr + k * 8, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${accent.join(",")},${(0.7 * (1 - k)).toFixed(3)})`;
        ctx.lineWidth = 1; ctx.stroke();
      }

      // Bengaluru: steady ring after expand settles
      if (isBengaluru && age >= 700) {
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${accent.join(",")},0.35)`;
        ctx.lineWidth = 1; ctx.stroke();
      }

      ctx.beginPath(); ctx.arc(px, py, rr, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${accent.join(",")})`; ctx.fill();
    });
  }, [isMobile, isHorizon, compact, accent, tone]);

  const play = useCallback(() => {
    const s = stateRef.current;
    s.t0 = performance.now(); s.started = true; s.lit.clear();
  }, []);

  const setHovered = useCallback((v) => { stateRef.current.hovered = v; }, []);

  useEffect(() => {
    fetch("/images/v4/people/land-110m.geo.json")
      .then(r => r.json())
      .then(d => { stateRef.current.land = d.features; });

    const io = new IntersectionObserver(([e]) => { stateRef.current.paused = !e.isIntersecting; }, { threshold: 0 });
    if (canvasRef.current) io.observe(canvasRef.current);

    let last = performance.now();
    const loop = (now) => {
      stateRef.current.raf = requestAnimationFrame(loop);
      if (stateRef.current.paused) return;
      const s = stateRef.current;
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      if (s.started) {
        const t = (now - s.t0) / 1000, T = 2.8, idle = 5, burst = 160;
        let v = t < T ? idle + (burst - idle) * Math.pow(1 - t / T, 3) : idle;
        if (s.hovered) v += 28;
        s.lam += v * dt;
      }
      draw(now);
    };
    stateRef.current.raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(stateRef.current.raf); io.disconnect(); };
  }, [draw]);

  useImperativeHandle(ref, () => ({ play, setHovered }), [play, setHovered]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-[1] block" aria-hidden="true" />;
});

// ─── Single static card ───────────────────────────────────────────────────────
function StatCard({ card, cardIdx, played, reduced, isMobile }) {
  const globeRef = useRef(null);
  const [active, setActive] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!played) return;
    const delay = isMobile ? cardIdx * 160 + 260 : cardIdx * 70 + 280;
    const t = setTimeout(() => {
      setActive(true);
      if (card.visual === "horizon") globeRef.current?.play?.();
    }, delay);
    return () => clearTimeout(t);
  }, [played, isMobile, cardIdx, card.visual]);

  const entryStyle = isMobile
    ? {
        clipPath: played
          ? "inset(0px 0px 0px 0px round 12px)"
          : "inset(8px 40% 76% 40% round 18px)",
        transition: played && !reduced
          ? `clip-path 0.9s ${SPRING} ${cardIdx * 160}ms`
          : "none",
      }
    : {
        opacity: played ? 1 : 0,
        transform: played ? "scale(1)" : "scale(.96)",
        transition: played && !reduced
          ? `opacity .56s ${DRAWER} ${cardIdx * 70}ms, transform .56s ${DRAWER} ${cardIdx * 70}ms`
          : "none",
      };

  const label = isMobile && card.mobileLabel ? card.mobileLabel : card.label;

  const onMouseEnter = () => {
    if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    setHovered(true);
    globeRef.current?.setHovered?.(true);
  };
  const onMouseLeave = () => {
    setHovered(false);
    globeRef.current?.setHovered?.(false);
  };

  return (
    <div
      className="relative isolate overflow-hidden rounded-xl"
      style={{
        height: isMobile ? 128 : 224,
        background: "#141414",
        border: `1px solid ${hovered ? "rgba(255,255,255,.14)" : "rgba(255,255,255,.08)"}`,
        transition: "border-color .3s ease",
        ...entryStyle,
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* noise overlay */}
      <div
        className="absolute inset-0 z-[5] pointer-events-none"
        style={{ opacity: 0.18, mixBlendMode: "soft-light", backgroundImage: NOISE }}
      />

      {/* globe canvas (horizon or corner) */}
      {card.visual === "horizon" && (
        <GlobeCanvas ref={globeRef} isMobile={isMobile} isHorizon key={isMobile ? "m" : "d"} />
      )}

      {/* context dot + label */}
      <div
        className="absolute z-[3] flex items-center gap-2 text-[12px] leading-[150%] tracking-[1px] uppercase whitespace-nowrap"
        style={{ left: isMobile ? 16 : 24, top: isMobile ? 16 : 24, color: MUT }}
      >
        <span className="w-[6px] h-[6px] rounded-full flex-none" style={{ background: LIME }} />
        {card.ctx}
      </div>

      {/* frame content */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          padding: isMobile ? "42px 28px 16px 16px" : "64px 32px 24px 24px",
          display: "flex",
          flexDirection: isMobile ? "row" : "column",
          alignItems: isMobile ? "flex-end" : undefined,
          gap: isMobile ? 12 : undefined,
          opacity: active ? 1 : 0,
          transform: active ? "none" : "translateY(32%) scale(.95)",
          filter: active ? "none" : "blur(4px)",
          transition: reduced ? "none" : `transform .6s ${DRAWER}, opacity .4s ease, filter .4s ease`,
        }}
      >
        {/* number + label */}
        <div style={{ flex: isMobile ? 1 : undefined, minWidth: 0 }}>
          <NumberDisplay
            num={card.num} suffix={card.suffix}
            reduced={reduced} active={active}
            onLand={() => playTick(false)}
            isMobile={isMobile}
          />
          <p style={{ fontSize: isMobile ? 14 : 16, lineHeight: isMobile ? "145%" : "150%", color: MUT, marginTop: 4, whiteSpace: "nowrap" }}>
            {label}
          </p>
        </div>

        {/* visual */}
        <div style={{ marginTop: isMobile ? 0 : "auto", width: isMobile ? 112 : undefined, flexShrink: isMobile ? 0 : undefined, alignSelf: isMobile ? "flex-end" : undefined, paddingBottom: isMobile ? 4 : undefined, position: "relative" }}>
          {card.visual === "curve" && active && (
            <CurveVis active={active} isMobile={isMobile} hovered={hovered} />
          )}
          {card.visual === "wall" && (
            <WallVis active={active} isMobile={isMobile} />
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────
export function Stats() {
  const [played, setPlayed] = useState(false);
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();

  useEffect(() => {
    const cleanup = installUnlockListeners();
    const el = sectionRef.current;
    if (!el) return cleanup;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setPlayed(true); io.disconnect(); } },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => { io.disconnect(); cleanup(); };
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ background: "#0a0a0a" }}
      className="py-16 mobile:py-10"
      aria-label="Outskill in numbers"
    >
      <Container>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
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
