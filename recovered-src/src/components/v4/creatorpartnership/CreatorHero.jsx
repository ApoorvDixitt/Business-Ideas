import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";

const IMG = "/images/v4/creator-partnership";

const SILHOUETTES = [
  { file: `${IMG}/creator-01-purple.webp`, a1: "#5c1ba8", a2: "#7a2ad0", a3: "#41126a" },
  { file: `${IMG}/creator-02-amber.webp`,  a1: "#a85c1b", a2: "#d08a2a", a3: "#6a3a12" },
  { file: `${IMG}/creator-03-magenta.webp`,a1: "#a81b5c", a2: "#d02a8a", a3: "#6a1240" },
  { file: `${IMG}/creator-04-orchid.webp`, a1: "#7a1ba8", a2: "#a02ad0", a3: "#4f126a" },
  { file: `${IMG}/creator-05-teal.webp`,   a1: "#1b7a8a", a2: "#2ab0c8", a3: "#125060" },
  { file: `${IMG}/creator-06-coral.webp`,  a1: "#a83d1b", a2: "#d0602a", a3: "#6a2612" },
  { file: `${IMG}/creator-07-pink.webp`,   a1: "#a81b7a", a2: "#d02aaa", a3: "#6a1250" },
];

const CARD_DATA = [
  { handle: "@meera.makes",   comment: "Just signed up for the Mastermind!", signups: 312, ctr: 6.2 },
  { handle: "@thedataroom",   comment: "Booked my seat for Saturday.",        signups: 248, ctr: 4.8 },
  { handle: "@ankit.rao",     comment: "Signed up. Thanks for sharing this.", signups: 406, ctr: 7.1 },
  { handle: "@buildwithtara", comment: "Can't wait for Day 1.",               signups: 189, ctr: 5.4 },
  { handle: "@ops.daily",     comment: "Joining this weekend.",               signups: 527, ctr: 8.3 },
  { handle: "@kabir.shah",    comment: "Registered. See you there.",          signups: 364, ctr: 6.6 },
  { handle: "@notes.by.nia",  comment: "Saving my seat for this one.",        signups: 281, ctr: 5.9 },
];

const BAR_HEIGHTS = [22, 35, 18, 48, 30, 55, 40, 62, 45, 100];

// Sparkline path generator
function sparkPath(ctr, w = 192, h = 36) {
  const pts = [0.05,0.4,0.25,0.55,0.45,0.35,0.65,0.6,0.8,0.45,1.0,0.72].reduce((acc, v, i) =>
    i % 2 === 0 ? [...acc, [v * w, h - v * h * 0.0]] : acc.map((p, j) => j === acc.length - 1 ? [p[0], h - (v * h * 0.85)] : p), []);
  const xs = [0, 0.15, 0.28, 0.44, 0.60, 0.78, 1.0].map(v => v * w);
  const ys = [h * 0.75, h * 0.55, h * 0.68, h * 0.42, h * 0.58, h * 0.35, h * 0.22];
  let d = `M ${xs[0]},${ys[0]}`;
  for (let i = 1; i < xs.length; i++) {
    const cx = (xs[i - 1] + xs[i]) / 2;
    d += ` C ${cx},${ys[i - 1]} ${cx},${ys[i]} ${xs[i]},${ys[i]}`;
  }
  const area = `${d} L ${xs[xs.length-1]},${h} L ${xs[0]},${h} Z`;
  return { line: d, area, endX: xs[xs.length-1], endY: ys[ys.length-1] };
}

// WebGL ribbon field
function useRibbonField(canvasRef, heroRef, creatorIndex) {
  const glRef = useRef(null);
  const progRef = useRef(null);
  const locsRef = useRef({});
  const rafRef = useRef(null);
  const startRef = useRef(null);
  const mpRef = useRef({ x: 0, y: 0 });
  const miRef = useRef(0);
  const tintRef = useRef({ r: 0.36, g: 0.11, b: 0.66 });
  const tintTargRef = useRef({ r: 0.36, g: 0.11, b: 0.66 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    if (!canvas || !hero) return;

    const gl = canvas.getContext("webgl", { alpha: false, premultipliedAlpha: false });
    if (!gl) return;
    glRef.current = gl;

    const FRAG = `precision highp float;uniform vec2 res;uniform float t;uniform vec2 ctr;uniform vec2 mp;uniform float mi;uniform vec3 tint;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec2 fc=gl_FragCoord.xy;vec2 p=(fc-ctr)/res.y;float r=length(p);float a=atan(p.y,p.x);
 vec2 q=(fc-mp)/res.y;float hov=exp(-dot(q,q)/0.018)*mi;
 float glow=0.0;
 for(int i=0;i<4;i++){float fi=float(i);float ph=fract(t*0.075+fi*0.25);float R=0.12+ph*1.25;
  float wob=0.035*sin(a*3.0+t*0.9+fi*1.7)+0.022*sin(a*5.0-t*0.6+fi)+0.05*hov;
  float d=abs(r-R-wob);float w=0.0016+0.004*ph;
  float life=smoothstep(0.0,0.12,ph)*(1.0-smoothstep(0.45,0.9,ph));
  glow+=exp(-d*d/w)*life;}
 glow+=0.10*exp(-r*r/0.18);
 glow*=1.0+1.8*hov;
 vec2 g=fract(fc/6.0)-0.5;float dotS=smoothstep(0.30,0.12,length(g));
 float n=hash(floor(fc/6.0));float dots=dotS*(0.55+0.45*n);
 float alpha=clamp(glow*1.4*dots,0.0,1.0)*smoothstep(0.08,0.22,r);
 vec3 col=mix(vec3(0.92),tint,0.55);
 gl_FragColor=vec4(col*alpha*0.62,1.0);}`;

    const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}`;
    const vs = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vs, VERT); gl.compileShader(vs);
    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fs, FRAG); gl.compileShader(fs);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    progRef.current = prog;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
    const aLoc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(aLoc);
    gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);

    locsRef.current = {
      res: gl.getUniformLocation(prog, "res"),
      t:   gl.getUniformLocation(prog, "t"),
      ctr: gl.getUniformLocation(prog, "ctr"),
      mp:  gl.getUniformLocation(prog, "mp"),
      mi:  gl.getUniformLocation(prog, "mi"),
      tint:gl.getUniformLocation(prog, "tint"),
    };

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const w = hero.offsetWidth, h = hero.offsetHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(hero);

    const onMove = (e) => {
      const rect = hero.getBoundingClientRect();
      mpRef.current = { x: (e.clientX - rect.left) * dpr, y: (hero.offsetHeight - (e.clientY - rect.top)) * dpr };
    };
    hero.addEventListener("pointermove", onMove);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(hero);

    startRef.current = performance.now();

    const render = () => {
      rafRef.current = requestAnimationFrame(render);
      if (!visible || document.hidden) return;

      const gl = glRef.current;
      const locs = locsRef.current;
      const prog = progRef.current;
      const t = (performance.now() - startRef.current) / 1000;
      const w = canvas.width, h = canvas.height;

      // ease mouse intensity
      const isTouch = !window.matchMedia("(hover:hover) and (pointer:fine)").matches;
      miRef.current += ((isTouch ? 0 : 1) - miRef.current) * 0.05;

      // ease tint
      const tt = tintTargRef.current, tc = tintRef.current;
      tc.r += (tt.r - tc.r) * 0.04;
      tc.g += (tt.g - tc.g) * 0.04;
      tc.b += (tt.b - tc.b) * 0.04;

      // phone center: horizontally centred, vertically ~300px below phone top
      const phoneTop = hero.offsetHeight > 500 ? 470 : 404;
      const phoneCtrY = phoneTop + 300;
      const ctrX = (w / 2);
      const ctrY = (h - phoneCtrY * dpr);

      gl.useProgram(prog);
      gl.uniform2f(locs.res, w, h);
      gl.uniform1f(locs.t, t);
      gl.uniform2f(locs.ctr, ctrX, ctrY);
      gl.uniform2f(locs.mp, mpRef.current.x || ctrX, mpRef.current.y || ctrY);
      gl.uniform1f(locs.mi, miRef.current);
      gl.uniform3f(locs.tint, tc.r, tc.g, tc.b);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    render();

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      io.disconnect();
      hero.removeEventListener("pointermove", onMove);
    };
  }, [canvasRef, heroRef]);

  // update tint target when creator changes
  useEffect(() => {
    const c = SILHOUETTES[creatorIndex];
    const hex = (h) => [parseInt(h.slice(1,3),16)/255, parseInt(h.slice(3,5),16)/255, parseInt(h.slice(5,7),16)/255];
    const [r,g,b] = hex(c.a1);
    tintTargRef.current = { r, g, b };
  }, [creatorIndex]);
}

// Star icon
function StarIcon({ filled }) {
  return (
    <svg viewBox="0 0 14 14" className={`w-[14px] h-[14px] transition-all duration-500`} style={{ fill: "#fff", opacity: filled ? 1 : 0.2, transform: filled ? "none" : "scale(0.6)" }}>
      <path d="M7 1l1.545 3.13L12 4.635l-2.5 2.435.59 3.44L7 8.885l-3.09 1.625L4.5 7.07 2 4.635l3.455-.505L7 1z" />
    </svg>
  );
}

StarIcon.propTypes = {
  filled: PropTypes.bool,
};

export function CreatorHero({ onApply }) {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [creatorIdx, setCreatorIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState(null);
  const [starsOn, setStarsOn] = useState(false);
  const [sparkOn, setSparkOn] = useState(false);
  const [barsOn, setBarsOn] = useState(false);
  const [isMobile, setIsMobile] = useState(() => typeof window !== "undefined" && window.innerWidth < 900);

  useRibbonField(canvasRef, heroRef, creatorIdx);

  // reactive mobile detection
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 899px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // entrance
  useEffect(() => {
    const id = setTimeout(() => {
      setReady(true);
      setTimeout(() => setStarsOn(true), 1500);
      setTimeout(() => setSparkOn(true), 1560);
      setTimeout(() => setBarsOn(true), 1620);
    }, 100);
    return () => clearTimeout(id);
  }, []);

  // creator cycle
  useEffect(() => {
    if (!ready) return;
    const id = setInterval(() => {
      setCreatorIdx(i => {
        const next = (i + 1) % SILHOUETTES.length;
        setPrevIdx(i);
        setTimeout(() => setPrevIdx(null), 1400);
        return next;
      });
    }, 4400);
    return () => clearInterval(id);
  }, [ready]);

  const creator = SILHOUETTES[creatorIdx];
  const data = CARD_DATA[creatorIdx];
  const spark = sparkPath(null);

  // mobile layout values
  const phoneW = isMobile ? 200 : 300;
  const phoneH = isMobile ? 414 : 620;
  const phoneTop = isMobile ? 400 : 470;

  // Card entrance delays
  const cardDelay = (n) => ({ transitionDelay: ready ? `${1.05 + n * 0.06}s` : "0s" });

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden font-fira-sans"
      style={{
        background: "#050505",
        height: "100svh",
        minHeight: isMobile ? 720 : 920,
        "--a1": creator.a1,
        "--a2": creator.a2,
        "--a3": creator.a3,
      }}
    >
      {/* WebGL ribbon */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          opacity: ready ? 1 : 0,
          transition: "opacity 1.6s cubic-bezier(.23,1,.32,1) 1.2s",
          WebkitMaskImage: "linear-gradient(transparent 0%, transparent 34%, #000 56%)",
          maskImage: "linear-gradient(transparent 0%, transparent 34%, #000 56%)",
        }}
      />

      {/* Copy */}
      <div className="absolute inset-x-0 z-[3] text-center px-6" style={{ top: isMobile ? 88 : 140 }}>
        <h1 style={{ font: `500 ${isMobile ? "clamp(24px, 8vw, 32px)" : "48px"}/108% 'Fira Sans'`, letterSpacing: "-0.96px", color: "#fff", maxWidth: isMobile ? "90vw" : "780px", margin: "0 auto" }}>
          <span style={{ display: "block", overflow: "hidden", paddingBottom: 4, marginBottom: -4 }}>
            <span style={{ display: "block", transform: ready ? "none" : "translateY(105%)", transition: "transform 1s cubic-bezier(.16,1,.3,1)" }}>
              Monetise your Distribution by Partnering with Outskill
            </span>
          </span>
        </h1>
        <p style={{
          font: `400 ${isMobile ? "14px" : "16px"}/150% 'Fira Sans'`,
          color: "rgba(255,255,255,.64)",
          margin: "16px auto 0",
          maxWidth: isMobile ? 300 : 520,
          opacity: ready ? 1 : 0,
          transform: ready ? "none" : "translateY(8px)",
          transition: "opacity .7s cubic-bezier(.23,1,.32,1) .2s, transform .7s cubic-bezier(.23,1,.32,1) .2s",
        }}>
          Join a growing ecosystem of 1500+ creators & partners bringing world-class AI education to their community, backed by mentors from Google, Amazon, & OpenAI.
        </p>
        <button
          id="hero-cta"
          type="button"
          onClick={onApply}
          style={{
            display: "inline-block",
            marginTop: isMobile ? 24 : 36,
            background: "#fff",
            color: "#000",
            font: `500 ${isMobile ? "14px" : "16px"}/150% 'Fira Sans'`,
            padding: isMobile ? "10px 20px" : "12px 24px",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            opacity: ready ? 1 : 0,
            transform: ready ? "none" : "translateY(8px)",
            transition: "opacity .7s cubic-bezier(.23,1,.32,1) .28s, transform .7s cubic-bezier(.23,1,.32,1) .28s, background-color .15s",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "#e8e8e8"}
          onMouseLeave={e => e.currentTarget.style.background = "#fff"}
          onMouseDown={e => e.currentTarget.style.background = "#d6d6d6"}
          onMouseUp={e => e.currentTarget.style.background = "#e8e8e8"}
        >
          Become a partner
        </button>
      </div>

      {/* Phone + aura stage — centred horizontally */}
      <div className="absolute z-[2]" style={{ left: "50%", top: phoneTop, width: 0, height: 0 }}>
        {/* Aura */}
        <div style={{
          position: "absolute",
          left: -(phoneW * 0.97), top: -110,
          width: phoneW * 1.93, height: phoneH * 1.39,
          borderRadius: 160,
          background: `conic-gradient(from 0deg, ${creator.a1}, ${creator.a2}, ${creator.a3}, ${creator.a1}, ${creator.a2}, ${creator.a1})`,
          filter: "blur(96px)",
          opacity: ready ? 0.5 : 0,
          transform: ready ? "none" : "scale(0.4)",
          transition: "opacity 2.2s cubic-bezier(.16,1,.3,1) .7s, transform 2.2s cubic-bezier(.16,1,.3,1) .7s, background 1.2s cubic-bezier(.77,0,.175,1)",
          pointerEvents: "none",
          zIndex: 0,
        }} />

        {/* Halo */}
        <div style={{
          position: "absolute",
          left: isMobile ? -350 : -700, top: isMobile ? -180 : -360,
          width: isMobile ? 700 : 1400, height: isMobile ? 700 : 1400,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${creator.a1}4d, ${creator.a1}1a 40%, transparent 66%)`,
          opacity: ready ? 1 : 0,
          transition: "opacity 1.8s cubic-bezier(.23,1,.32,1) .8s, background 1.2s cubic-bezier(.77,0,.175,1)",
          pointerEvents: "none",
          zIndex: 0,
        }} />

        {/* Phone */}
        <div style={{
          position: "absolute",
          width: phoneW, height: phoneH,
          marginLeft: -(phoneW / 2),
          borderRadius: isMobile ? 34 : 50,
          background: "#0b0b0b",
          padding: 8,
          boxShadow: "0 0 0 1px rgba(255,255,255,.16), 0 40px 100px rgba(0,0,0,.5)",
          opacity: ready ? 1 : 0,
          transform: ready ? "none" : "translateY(140px) scale(.92)",
          filter: ready ? "none" : "blur(8px)",
          transition: "opacity .7s cubic-bezier(.23,1,.32,1) .2s, transform 1.4s cubic-bezier(.16,1,.3,1) .2s, filter 1s cubic-bezier(.23,1,.32,1) .2s",
          zIndex: 1,
        }}>
          {/* Screen */}
          <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: isMobile ? 27 : 42, overflow: "hidden", background: "#000" }}>
            {/* Power-on overlay */}
            <div style={{
              position: "absolute", inset: 0, zIndex: 4, background: "#000",
              opacity: ready ? 0 : 1,
              transition: "opacity 1s cubic-bezier(.23,1,.32,1) .85s",
            }} />
            {/* Glint */}
            {ready && (
              <div style={{
                position: "absolute", inset: "-20%", zIndex: 5, pointerEvents: "none",
                background: "linear-gradient(115deg, transparent 44%, rgba(255,255,255,.2) 50%, transparent 56%)",
                animation: "creatorGlint 1.2s cubic-bezier(.65,0,.35,1) 1s both",
              }} />
            )}
            {/* Previous silhouette */}
            {prevIdx !== null && (
              <img
                key={`prev-${prevIdx}`}
                src={SILHOUETTES[prevIdx].file}
                alt=""
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 1, zIndex: 1 }}
              />
            )}
            {/* Current silhouette */}
            <img
              key={`cur-${creatorIdx}`}
              src={creator.file}
              alt=""
              style={{
                position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover",
                opacity: 0, zIndex: 2,
                animation: "creatorFadeIn 1.2s cubic-bezier(.77,0,.175,1) forwards",
              }}
            />
          </div>
        </div>

        {/* ── Desktop cards ── */}
        {/* Rating card — y 64 */}
        {!isMobile && <div style={{ position: "absolute", left: -350, top: 64, zIndex: 3 }} {...cardDelay(0)}>
          <div style={{
            width: 224, padding: 16, borderRadius: 12,
            background: "rgba(255,255,255,.07)", backdropFilter: "blur(24px) saturate(1.6)",
            border: "1px solid rgba(255,255,255,.1)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.12), 0 24px 48px rgba(0,0,0,.32)",
            opacity: ready ? 1 : 0, transform: ready ? "none" : "translate(350px, 0) scale(.6)", filter: ready ? "none" : "blur(8px)",
            transition: "opacity .5s cubic-bezier(.23,1,.32,1), transform 1.1s cubic-bezier(.16,1,.3,1), filter .7s cubic-bezier(.23,1,.32,1)",
            animation: ready ? "cardFloat 7s ease-in-out infinite alternate" : "none",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg viewBox="0 0 16 16" style={{ width: 16, height: 16, fill: "none", stroke: "#fff", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" }}><path d="M8 1l1.545 3.13L13 4.635l-2.5 2.435.59 3.44L8 8.885l-3.09 1.625L5.5 7.07 3 4.635l3.455-.505L8 1z" /></svg>
              </div>
              <span style={{ font: "400 12px/150% 'Fira Sans'", color: "rgba(255,255,255,.56)" }}>Learner rating</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 12 }}>
              <span style={{ font: "500 32px/100% 'Fira Sans'", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.5px" }}>4.8</span>
              <span style={{ font: "400 12px/150% 'Fira Sans'", color: "rgba(255,255,255,.56)" }}>out of 5</span>
            </div>
            <div style={{ display: "flex", gap: 4, marginTop: 12 }}>
              {[1,2,3,4,5].map(n => <StarIcon key={n} filled={starsOn} />)}
            </div>
          </div>
        </div>}

        {/* Sign-ups card — y 256 */}
        {!isMobile && <div style={{ position: "absolute", left: -350, top: 256, zIndex: 3 }} {...cardDelay(2)}>
          <div style={{
            width: 224, padding: 16, borderRadius: 12,
            background: "rgba(255,255,255,.07)", backdropFilter: "blur(24px) saturate(1.6)",
            border: "1px solid rgba(255,255,255,.1)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.12), 0 24px 48px rgba(0,0,0,.32)",
            opacity: ready ? 1 : 0, transform: ready ? "none" : "translate(350px, 0) scale(.6)", filter: ready ? "none" : "blur(8px)",
            transition: "opacity .5s cubic-bezier(.23,1,.32,1), transform 1.1s cubic-bezier(.16,1,.3,1), filter .7s cubic-bezier(.23,1,.32,1)",
            animation: ready ? "cardFloat 8s ease-in-out infinite alternate -2s" : "none",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg viewBox="0 0 16 16" style={{ width: 16, height: 16, fill: "none", stroke: "#fff", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" }}><path d="M11 7A4 4 0 103 7a4 4 0 008 0zm2 5c0-1.5-1.5-2.5-3-2.5H6C4.5 9.5 3 10.5 3 12" /><path d="M13 7a3 3 0 100-6 3 3 0 000 6zm2 4c0-1.2-1.2-2-2.5-2" /></svg>
              </div>
              <span style={{ font: "400 12px/150% 'Fira Sans'", color: "rgba(255,255,255,.56)" }}>Sign-ups from your link</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 12 }}>
              <span style={{ font: "500 32px/100% 'Fira Sans'", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.5px" }}>+{data.signups}</span>
              <span style={{ font: "400 12px/150% 'Fira Sans'", color: "rgba(255,255,255,.56)" }}>this week</span>
            </div>
            <div style={{ display: "flex", gap: 4, alignItems: "flex-end", height: 36, marginTop: 12 }}>
              {BAR_HEIGHTS.map((h, i) => (
                <div key={i} style={{
                  flex: 1, borderRadius: 2,
                  background: i === BAR_HEIGHTS.length - 1 ? "#fff" : "rgba(255,255,255,.18)",
                  height: barsOn ? `${h}%` : "8%",
                  transition: `height .8s cubic-bezier(.16,1,.3,1) ${i * 0.04}s`,
                }} />
              ))}
            </div>
          </div>
        </div>}

        {/* Right column (x +126) */}
        {/* CTR card — y 112 */}
        {!isMobile && <div style={{ position: "absolute", left: 126, top: 112, zIndex: 3 }} {...cardDelay(1)}>
          <div style={{
            width: 224, padding: 16, borderRadius: 12,
            background: "rgba(255,255,255,.07)", backdropFilter: "blur(24px) saturate(1.6)",
            border: "1px solid rgba(255,255,255,.1)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.12), 0 24px 48px rgba(0,0,0,.32)",
            opacity: ready ? 1 : 0, transform: ready ? "none" : "translate(-126px, 0) scale(.6)", filter: ready ? "none" : "blur(8px)",
            transition: "opacity .5s cubic-bezier(.23,1,.32,1), transform 1.1s cubic-bezier(.16,1,.3,1), filter .7s cubic-bezier(.23,1,.32,1)",
            animation: ready ? "cardFloat 7.5s ease-in-out infinite alternate -1s" : "none",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg viewBox="0 0 16 16" style={{ width: 16, height: 16, fill: "none", stroke: "#fff", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" }}><path d="M2 8h12M8 2l6 6-6 6" /></svg>
              </div>
              <span style={{ font: "400 12px/150% 'Fira Sans'", color: "rgba(255,255,255,.56)" }}>Click-through rate</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 12 }}>
              <span style={{ font: "500 32px/100% 'Fira Sans'", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.5px" }}>{data.ctr}%</span>
              <span style={{ font: "500 12px/150% 'Fira Sans'", background: "rgba(255,255,255,.1)", borderRadius: 6, padding: "0 6px" }}>+1.4</span>
            </div>
            <svg viewBox={`0 0 192 36`} style={{ display: "block", width: "100%", height: 36, marginTop: 12, overflow: "visible" }}>
              <defs>
                <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fff" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={spark.area} fill="url(#sg)" stroke="none" style={{ opacity: sparkOn ? 1 : 0, transition: "opacity .8s cubic-bezier(.23,1,.32,1) .3s" }} />
              <path d={spark.line} fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                style={{ strokeDasharray: 260, strokeDashoffset: sparkOn ? 0 : 260, transition: "stroke-dashoffset 1.2s cubic-bezier(.16,1,.3,1)" }} />
              <circle cx={spark.endX} cy={spark.endY} r="3" fill="#fff" style={{ opacity: sparkOn ? 1 : 0, transition: "opacity .3s cubic-bezier(.23,1,.32,1) .9s" }} />
            </svg>
          </div>
        </div>}

        {/* Comment card — y 304 */}
        {!isMobile && <div style={{ position: "absolute", left: 126, top: 304, zIndex: 3 }} {...cardDelay(3)}>
          <div style={{
            width: 224, padding: 16, borderRadius: 12,
            background: "rgba(255,255,255,.07)", backdropFilter: "blur(24px) saturate(1.6)",
            border: "1px solid rgba(255,255,255,.1)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.12), 0 24px 48px rgba(0,0,0,.32)",
            opacity: ready ? 1 : 0, transform: ready ? "none" : "translate(-126px, 0) scale(.6)", filter: ready ? "none" : "blur(8px)",
            transition: "opacity .5s cubic-bezier(.23,1,.32,1), transform 1.1s cubic-bezier(.16,1,.3,1), filter .7s cubic-bezier(.23,1,.32,1)",
            animation: ready ? "cardFloat 8.5s ease-in-out infinite alternate -3.5s" : "none",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg viewBox="0 0 16 16" style={{ width: 16, height: 16, fill: "none", stroke: "#fff", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" }}><path d="M14 8c0 3.314-2.686 6-6 6a6 6 0 01-3.536-1.143L2 14l1.143-2.464A6 6 0 118 14" /></svg>
              </div>
              <span style={{ font: "400 12px/150% 'Fira Sans'", color: "rgba(255,255,255,.56)" }}>Your audience</span>
            </div>
            <div style={{ position: "relative", height: 58, marginTop: 12, overflow: "hidden" }}>
              <div key={creatorIdx} style={{
                position: "absolute", inset: 0,
                animation: "commentEnter .6s cubic-bezier(.16,1,.3,1) both",
              }}>
                <div style={{ font: "500 14px/150% 'Fira Sans'", color: "#fff", marginBottom: 4 }}>{data.handle}</div>
                <div style={{ font: "400 13px/140% 'Fira Sans'", color: "rgba(255,255,255,.64)" }}>{data.comment}</div>
              </div>
            </div>
          </div>
        </div>}

        {/* ── Mobile cards — 4 rows alternating left/right ── */}
        {isMobile && <>
          {/* Row 1 — Rating (left) */}
          <div style={{ position: "absolute", left: -175, top: 20, zIndex: 3 }} {...cardDelay(0)}>
            <div style={{
              width: 140, padding: 8, borderRadius: 10,
              background: "rgba(255,255,255,.07)", backdropFilter: "blur(24px) saturate(1.6)",
              border: "1px solid rgba(255,255,255,.1)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.12), 0 16px 32px rgba(0,0,0,.32)",
              opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(20px) scale(.9)",
              transition: "opacity .5s cubic-bezier(.23,1,.32,1) 1.05s, transform .8s cubic-bezier(.16,1,.3,1) 1.05s",
              animation: ready ? "cardFloat 7s ease-in-out infinite alternate" : "none",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 16, height: 16, borderRadius: 4, background: "rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 16 16" style={{ width: 9, height: 9, fill: "none", stroke: "#fff", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" }}><path d="M8 1l1.545 3.13L13 4.635l-2.5 2.435.59 3.44L8 8.885l-3.09 1.625L5.5 7.07 3 4.635l3.455-.505L8 1z" /></svg>
                </div>
                <span style={{ font: "400 9px/150% 'Fira Sans'", color: "rgba(255,255,255,.56)" }}>Learner rating</span>
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 4 }}>
                <span style={{ font: "500 18px/100% 'Fira Sans'", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.5px" }}>4.8</span>
                <span style={{ font: "400 9px/150% 'Fira Sans'", color: "rgba(255,255,255,.56)" }}>out of 5</span>
              </div>
              <div style={{ display: "flex", gap: 2, marginTop: 4 }}>
                {[1,2,3,4,5].map(n => (
                  <svg key={n} viewBox="0 0 14 14" style={{ width: 10, height: 10, fill: "#fff", opacity: starsOn ? 1 : 0.2 }}>
                    <path d="M7 1l1.545 3.13L12 4.635l-2.5 2.435.59 3.44L7 8.885l-3.09 1.625L4.5 7.07 2 4.635l3.455-.505L7 1z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2 — CTR (right) */}
          <div style={{ position: "absolute", left: 35, top: 115, zIndex: 3 }} {...cardDelay(1)}>
            <div style={{
              width: 140, padding: 8, borderRadius: 10,
              background: "rgba(255,255,255,.07)", backdropFilter: "blur(24px) saturate(1.6)",
              border: "1px solid rgba(255,255,255,.1)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.12), 0 16px 32px rgba(0,0,0,.32)",
              opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(20px) scale(.9)",
              transition: "opacity .5s cubic-bezier(.23,1,.32,1) 1.11s, transform .8s cubic-bezier(.16,1,.3,1) 1.11s",
              animation: ready ? "cardFloat 7.5s ease-in-out infinite alternate -1s" : "none",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 16, height: 16, borderRadius: 4, background: "rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 16 16" style={{ width: 9, height: 9, fill: "none", stroke: "#fff", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" }}><path d="M2 8h12M8 2l6 6-6 6" /></svg>
                </div>
                <span style={{ font: "400 9px/150% 'Fira Sans'", color: "rgba(255,255,255,.56)" }}>Click-through</span>
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 4 }}>
                <span style={{ font: "500 18px/100% 'Fira Sans'", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.5px" }}>{data.ctr}%</span>
                <span style={{ font: "500 9px/150% 'Fira Sans'", background: "rgba(255,255,255,.1)", borderRadius: 3, padding: "0 3px" }}>+1.4</span>
              </div>
              <svg viewBox="0 0 192 36" style={{ display: "block", width: "100%", height: 16, marginTop: 4, overflow: "hidden" }}>
                <path d={spark.line} fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                  style={{ strokeDasharray: 260, strokeDashoffset: sparkOn ? 0 : 260, transition: "stroke-dashoffset 1.2s cubic-bezier(.16,1,.3,1)" }} />
              </svg>
            </div>
          </div>

          {/* Row 3 — Sign-ups (left) */}
          <div style={{ position: "absolute", left: -175, top: 210, zIndex: 3 }} {...cardDelay(2)}>
            <div style={{
              width: 140, padding: 8, borderRadius: 10,
              background: "rgba(255,255,255,.07)", backdropFilter: "blur(24px) saturate(1.6)",
              border: "1px solid rgba(255,255,255,.1)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.12), 0 16px 32px rgba(0,0,0,.32)",
              opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(20px) scale(.9)",
              transition: "opacity .5s cubic-bezier(.23,1,.32,1) 1.17s, transform .8s cubic-bezier(.16,1,.3,1) 1.17s",
              animation: ready ? "cardFloat 8s ease-in-out infinite alternate -2s" : "none",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 16, height: 16, borderRadius: 4, background: "rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 16 16" style={{ width: 9, height: 9, fill: "none", stroke: "#fff", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" }}><path d="M11 7A4 4 0 103 7a4 4 0 008 0zm2 5c0-1.5-1.5-2.5-3-2.5H6C4.5 9.5 3 10.5 3 12" /><path d="M13 7a3 3 0 100-6 3 3 0 000 6zm2 4c0-1.2-1.2-2-2.5-2" /></svg>
                </div>
                <span style={{ font: "400 9px/150% 'Fira Sans'", color: "rgba(255,255,255,.56)" }}>Sign-ups</span>
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 4 }}>
                <span style={{ font: "500 18px/100% 'Fira Sans'", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.5px" }}>+{data.signups}</span>
                <span style={{ font: "400 9px/150% 'Fira Sans'", color: "rgba(255,255,255,.56)" }}>this week</span>
              </div>
              <div style={{ display: "flex", gap: 2, alignItems: "flex-end", height: 16, marginTop: 4 }}>
                {BAR_HEIGHTS.slice(-5).map((h, i) => (
                  <div key={i} style={{
                    flex: 1, borderRadius: 2,
                    background: i === 4 ? "#fff" : "rgba(255,255,255,.18)",
                    height: barsOn ? `${h}%` : "8%",
                    transition: `height .8s cubic-bezier(.16,1,.3,1) ${i * 0.06}s`,
                  }} />
                ))}
              </div>
            </div>
          </div>

          {/* Row 4 — Comment (right) */}
          <div style={{ position: "absolute", left: 35, top: 305, zIndex: 3 }} {...cardDelay(3)}>
            <div style={{
              width: 140, padding: 8, borderRadius: 10,
              background: "rgba(255,255,255,.07)", backdropFilter: "blur(24px) saturate(1.6)",
              border: "1px solid rgba(255,255,255,.1)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.12), 0 16px 32px rgba(0,0,0,.32)",
              opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(20px) scale(.9)",
              transition: "opacity .5s cubic-bezier(.23,1,.32,1) 1.23s, transform .8s cubic-bezier(.16,1,.3,1) 1.23s",
              animation: ready ? "cardFloat 8.5s ease-in-out infinite alternate -3.5s" : "none",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 16, height: 16, borderRadius: 4, background: "rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 16 16" style={{ width: 9, height: 9, fill: "none", stroke: "#fff", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" }}><path d="M14 8c0 3.314-2.686 6-6 6a6 6 0 01-3.536-1.143L2 14l1.143-2.464A6 6 0 118 14" /></svg>
                </div>
                <span style={{ font: "400 9px/150% 'Fira Sans'", color: "rgba(255,255,255,.56)" }}>Your audience</span>
              </div>
              <div style={{ position: "relative", height: 34, marginTop: 4, overflow: "hidden" }}>
                <div key={creatorIdx} style={{ position: "absolute", inset: 0, animation: "commentEnter .6s cubic-bezier(.16,1,.3,1) both" }}>
                  <div style={{ font: "500 10px/140% 'Fira Sans'", color: "#fff", marginBottom: 2 }}>{data.handle}</div>
                  <div style={{ font: "400 9px/140% 'Fira Sans'", color: "rgba(255,255,255,.64)" }}>{data.comment}</div>
                </div>
              </div>
            </div>
          </div>
        </>}
      </div>

      <style>{`
        @keyframes creatorFadeIn { from{opacity:0} to{opacity:1} }
        @keyframes creatorGlint { to{transform:translateX(100%)} }
        @keyframes cardFloat { from{transform:translateY(-3px)} to{transform:translateY(3px)} }
        @keyframes commentEnter { from{transform:translateY(24px);opacity:0;filter:blur(2px)} to{transform:none;opacity:1;filter:none} }
      `}</style>
    </section>
  );
}

CreatorHero.propTypes = {
  onApply: PropTypes.func.isRequired,
};
