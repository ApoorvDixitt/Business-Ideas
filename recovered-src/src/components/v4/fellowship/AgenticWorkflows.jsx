import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useReducedMotion } from "../../../hooks/useReducedMotion";

const clampX = (x) => Math.max(4, Math.min(96, x));

const Chevron = ({ dir }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
    <path d={dir === "l" ? "M10 3L5 8l5 5" : "M6 3l5 5-5 5"} />
  </svg>
);
Chevron.propTypes = { dir: PropTypes.oneOf(["l", "r"]).isRequired };

function Layer({ src, alt, label, side, eager, fx }) {
  const [state, setState] = useState("loading");
  const grade = side === "before" ? "saturate(.6) brightness(.9)" : "saturate(1.05)";
  return (
    <>
      <div className={`absolute inset-0 ${side === "before" ? "bg-[#0d0d0d]" : "bg-[#161616]"}`} />
      <img
        key={src}
        src={src}
        alt={state === "ok" ? alt : ""}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        onLoad={() => setState("ok")}
        onError={() => setState("missing")}
        className={`absolute inset-0 size-full object-cover will-change-transform ${state === "ok" ? "" : "invisible"}`}
        style={{ filter: grade, objectPosition: `${fx} center` }}
      />
      {state === "missing" && (
        <span
          aria-hidden="true"
          className={`absolute top-4 max-w-[calc(50%-24px)] [overflow-wrap:anywhere] rounded-[4px] bg-[rgba(3,3,3,.6)] px-2 py-1 text-[12px] leading-[150%] text-[rgba(255,255,253,.66)] ${side === "before" ? "left-4" : "right-4"}`}
        >
          {label}
        </span>
      )}
    </>
  );
}
Layer.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  side: PropTypes.oneOf(["before", "after"]).isRequired,
  eager: PropTypes.bool,
  fx: PropTypes.string,
};

export function AgenticWorkflows({ content: c }) {
  const reduced = useReducedMotion();
  const stageRef = useRef(null);
  const beforeRef = useRef(null);
  const railRef = useRef(null);
  const drag = useRef(false);
  const xRef = useRef(50);
  const tween = useRef(0);
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(0);
  const [fading, setFading] = useState(false);
  const t = c.tasks[shown];
  const L = c.labels;

  const apply = (x) => {
    xRef.current = x;
    if (beforeRef.current) beforeRef.current.style.clipPath = `inset(0 ${100 - x}% 0 0)`;
    if (railRef.current) railRef.current.style.transform = `translateX(${x - 50}%)`;
  };
  const stopTween = () => { cancelAnimationFrame(tween.current); tween.current = 0; };
  const glide = (from, to, ms) => {
    stopTween();
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / ms);
      apply(from + (to - from) * (1 - Math.pow(1 - p, 3)));
      tween.current = p < 1 ? requestAnimationFrame(step) : 0;
    };
    tween.current = requestAnimationFrame(step);
  };
  useEffect(() => stopTween, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (!reduced && !drag.current) glide(88, 50, 1100);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  useEffect(() => {
    if (i === shown) return;
    if (reduced) { setShown(i); return; }
    setFading(true);
    const id = setTimeout(() => { setShown(i); setFading(false); }, 250);
    return () => clearTimeout(id);
  }, [i, shown, reduced]);

  const go = (d) => setI((k) => (k + d + c.tasks.length) % c.tasks.length);
  const xOf = (e) => {
    const r = stageRef.current.getBoundingClientRect();
    return clampX(((e.clientX - r.left) / r.width) * 100);
  };

  useEffect(() => {
    const n = c.tasks[(shown + 1) % c.tasks.length];
    for (const side of ["before", "after"]) { const img = new Image(); img.src = `${c.imageDir}/${n.slug}-${side}.webp`; }
  }, [shown, c]);

  const fade = `transition-opacity duration-[250ms] ease-[ease] motion-reduce:transition-none ${fading ? "opacity-0" : "opacity-100"}`;
  const src = (side) => `${c.imageDir}/${t.slug}-${side}.webp`;

  return (
    <section id="agentic-workflows" aria-labelledby="aw-title" className="bg-v4-ink py-[120px] text-v4-cream mobile:py-20">
      <div className="mx-auto w-full max-w-[1440px] grid grid-cols-12 gap-x-[36px] px-[36px] mobile:grid-cols-6 mobile:gap-x-5 mobile:pl-[max(24px,env(safe-area-inset-left))] mobile:pr-[max(24px,env(safe-area-inset-right))]">
        <div className="col-start-2 col-end-12 min-w-0 mobile:col-span-full">

          {/* Section header */}
          <header className="mb-12 max-w-[666px] flex flex-col gap-2 mobile:mb-8" style={{ fontFeatureSettings: '"salt" 1' }}>
            <p className="text-[16px] leading-[160%] tracking-[1.75px] uppercase mobile:text-[12px] mobile:tracking-[1.5px]">{c.eyebrow}</p>
            <h2 id="aw-title" className="text-[40px] leading-[120%] font-medium whitespace-pre-line mobile:text-[28px]">{c.title}</h2>
            <p className="text-[16px] leading-[150%] text-[rgba(255,255,253,.52)] mobile:leading-[140%]">{c.sub}</p>
          </header>

          {/* Task nav bar */}
          <div className="mb-5 flex items-center justify-between gap-6">
            <div className={fade}>
              <p className="mb-1 text-[16px] leading-[150%] text-[rgba(255,255,253,.66)]">{t.fn}</p>
              <h3 className="text-[24px] leading-[130%] font-medium mobile:text-[20px]">{t.task}</h3>
            </div>
            <div className="flex flex-none items-center gap-2">
              <span className="mr-2 text-[16px] leading-[150%] text-[rgba(255,255,253,.42)] tabular-nums">
                {i + 1} / {c.tasks.length}
              </span>
              {["l", "r"].map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-label={d === "l" ? L.prev : L.next}
                  onClick={() => go(d === "l" ? -1 : 1)}
                  className="grid size-10 place-items-center rounded-[8px] border border-[rgba(255,255,253,.14)] text-v4-cream transition-[background-color,transform] duration-200 ease-out hover-fine:hover:bg-[#161616] active:scale-[.97] active:bg-[#161616] active:duration-100"
                >
                  <Chevron dir={d} />
                </button>
              ))}
            </div>
          </div>

          {/* Before/after stage */}
          <div
            ref={stageRef}
            className="relative aspect-video w-full cursor-ew-resize touch-pan-y overflow-hidden rounded-[12px] bg-[#0d0d0d] select-none mobile:aspect-[4/5]"
            onPointerDown={(e) => {
              drag.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              const to = xOf(e);
              if (!reduced && Math.abs(to - xRef.current) > 8) glide(xRef.current, to, 200);
              else { stopTween(); apply(to); }
            }}
            onPointerMove={(e) => { if (!drag.current) return; stopTween(); apply(xOf(e)); }}
            onPointerUp={() => (drag.current = false)}
            onPointerCancel={() => (drag.current = false)}
          >
            {/* After layer */}
            <div className={`absolute inset-0 z-[1] ${fade}`}>
              <Layer src={src("after")} alt={c.alt.after} label={`${t.fn} · ${L.after}: ${src("after")}`} side="after" eager={shown === 0} fx={t.fx} />
            </div>
            {/* Before layer (clipped) */}
            <div ref={beforeRef} className="absolute inset-0 z-[2]" style={{ clipPath: "inset(0 50% 0 0)" }}>
              <div className={`absolute inset-0 ${fade}`}>
                <Layer src={src("before")} alt={c.alt.before} label={`${t.fn} · ${L.before}: ${src("before")}`} side="before" eager={shown === 0} fx={t.fx} />
              </div>
            </div>
            {/* Labels */}
            <span aria-hidden="true" className="absolute bottom-4 left-4 z-[3] rounded-[4px] bg-[rgba(3,3,3,.6)] px-2 py-1 text-[12px] leading-[150%] text-[rgba(255,255,253,.66)]">{L.old}</span>
            <span aria-hidden="true" className="absolute right-4 bottom-4 z-[3] rounded-[4px] bg-[rgba(3,3,3,.6)] px-2 py-1 text-[12px] leading-[150%] text-v4-cream">{L.agent}</span>
            {/* Divider rail */}
            <div ref={railRef} className="pointer-events-none absolute inset-0 z-[4]" style={{ transform: "translateX(0%)" }}>
              <span aria-hidden="true" className="absolute inset-y-0 left-1/2 -ml-px w-0.5 bg-v4-cream" />
              <button
                type="button"
                aria-label={L.knob}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                    stopTween();
                    apply(clampX(xRef.current + (e.key === "ArrowLeft" ? -5 : 5)));
                  }
                }}
                className="pointer-events-auto absolute top-1/2 left-1/2 -mt-[22px] -ml-[22px] grid size-11 place-items-center rounded-full bg-v4-cream text-v4-ink transition-transform duration-150 ease-out active:scale-95"
              >
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                  <path d="M7 5L2 10l5 5M13 5l5 5-5 5" />
                </svg>
              </button>
            </div>
          </div>

          {/* Old way vs agent comparison text */}
          <div className={`mt-6 grid grid-cols-2 gap-9 mobile:grid-cols-1 mobile:gap-4 ${fade}`}>
            <div>
              <p className="mb-1 text-[12px] leading-[150%] text-[rgba(255,255,253,.42)] tabular-nums">{L.old} <span>{t.old.time}</span></p>
              <p className="text-[16px] leading-[150%] text-[rgba(255,255,253,.66)] mobile:text-[14px] mobile:leading-[145%]">{t.old.text}</p>
            </div>
            <div>
              <p className="mb-1 text-[12px] leading-[150%] text-[rgba(255,255,253,.42)] tabular-nums">{L.agent} <span className="text-v4-cream">{t.agent.time}</span></p>
              <p className="text-[16px] leading-[150%] mobile:text-[14px] mobile:leading-[145%]">{t.agent.text}</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

AgenticWorkflows.propTypes = {
  content: PropTypes.shape({
    eyebrow: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    sub: PropTypes.string,
    imageDir: PropTypes.string.isRequired,
    alt: PropTypes.shape({ before: PropTypes.string, after: PropTypes.string }),
    labels: PropTypes.shape({
      old: PropTypes.string, agent: PropTypes.string, prev: PropTypes.string,
      next: PropTypes.string, knob: PropTypes.string, before: PropTypes.string, after: PropTypes.string,
    }),
    tasks: PropTypes.arrayOf(PropTypes.shape({
      fn: PropTypes.string, slug: PropTypes.string, fx: PropTypes.string,
      task: PropTypes.string,
      old: PropTypes.shape({ text: PropTypes.string, time: PropTypes.string }),
      agent: PropTypes.shape({ text: PropTypes.string, time: PropTypes.string }),
    })).isRequired,
  }).isRequired,
};
