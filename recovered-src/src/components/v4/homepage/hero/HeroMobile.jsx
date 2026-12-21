import { useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CurrencyContext } from "../../../../context/CurrencyContext";
import { hero } from "../../../../content/v4/hero";
import { getRegion } from "../../../../utils/visitorRegion";
import { heroMobile } from "../../../../content/v4/heroMobile";
import { useMenuOpen } from "../../../../hooks/useMenuOpen";
import { useReducedMotion } from "../../../../hooks/useReducedMotion";
import { LeadButton } from "../shared/LeadButton";
import { playUi, vibrate } from "../../../../lib/v4/sound";

import "./mobile-hero.css";

// §1 Hero, mobile (< 900px). Ported from OS-NEW HeroMobile.tsx.
// Full-bleed portrait, progressive blur, caption + avatar rail, offer block.
// Autoplay every 6s; pauses 12s after any interaction and while the menu is open.
// Swipe drags the photo with resistance and commits past 48px.

const learners = hero.learners;
const N = learners.length;

const AR = 1320 / 750;
const AUTOPLAY_MS = 6000;
const RESUME_MS = 12000;
const SWIPE_COMMIT_PX = 48;

// Avatar rail: one slot per face; how a face looks by its distance from the centre (0..4 slots).
// Keep in step with the [data-d] tiers in mobile-hero.css.
const SLOT = 40;
const RAIL_SCALE = [1, 0.92, 0.84, 0.76, 0.7];
const RAIL_OPACITY = [1, 0.75, 0.45, 0.2, 0];
const RAIL_BLUR = [0, 0, 0.4, 0.8, 1.2];
const tier = (arr, a) => {
  const i = Math.min(Math.floor(a), arr.length - 2);
  return arr[i] + (arr[i + 1] - arr[i]) * Math.min(1, a - i);
};
/** A face's distance from the active one, the short way round the loop. */
const loopDist = (i, cur) => ((((i - cur) % N) + N + Math.floor(N / 2)) % N) - Math.floor(N / 2);

// Hair above the face box, as a share of the face's height; then the face; then air under the chin.
const HAIR = 0.42;
const HEAD = HAIR + 1 + 0.08;
// The step from the nav to the top of the head, and the cap on face height against the screen width.
const HEAD_AIR = 28;
const MAX_FACE_W = 0.34;

/** The one face height every learner is drawn at, for this screen. */
function faceSize(capHMax, W, H) {
  const navB = window.innerWidth < 600 ? 44 : 72;
  const capTop = H - capHMax - 4 - 28;
  return { navB, F: Math.max(0, Math.min((capTop - navB - HEAD_AIR) / HEAD, W * MAX_FACE_W)) };
}

/** Places a portrait: its face at the shared size, centred, the head a fixed step under the nav. */
function solve(face, F, navB, W) {
  const ih = F / (face.bottom - face.top);
  const w = ih / AR;
  const faceTop = navB + HEAD_AIR + HAIR * F;
  let left = W / 2 - face.cx * w;
  // Wider than the screen: slide to keep the face centred, but never past the photo's edges.
  if (w >= W) left = Math.min(0, Math.max(W - w, left));
  return { w, top: faceTop - face.top * ih, left };
}

function edgeBg(e) {
  return `linear-gradient(${e.left.join(",")}) left/50% 100% no-repeat, linear-gradient(${e.right.join(",")}) right/50% 100% no-repeat`;
}

function CaptionCopy({ l }) {
  return (
    <>
      <p className="x m-0 max-w-[30ch] text-[16px] leading-[145%] text-balance text-[rgba(250,254,241,.9)]">“{l.quote}”</p>
      <p className="x m-0 -mt-[6px] max-w-[36ch] text-[12px] leading-[150%] text-balance text-[rgba(250,254,241,.64)]">
        <span className="font-medium whitespace-nowrap text-[#FAFEF1]">{l.name}</span>
        {/* No role, no comma. */}
        {l.program && (
          <>
            , <span className="whitespace-nowrap">{l.program}</span>
          </>
        )}
      </p>
    </>
  );
}

const WHO = "who absolute inset-x-6 bottom-1 z-[8] flex flex-col items-center gap-3 text-center";

export function HeroMobile() {
  const reducedMotion = useReducedMotion();
  const menuOpen = useMenuOpen();
  const { currency } = useContext(CurrencyContext);
  const isUSD = currency === "USD";
  const startTime = isUSD ? "11 AM EST" : hero.startTime;

  // The learners come in the visitor's order (decided before the hero renders), so read their mobile fields here.
  const M = useMemo(() => learners.map((l) => heroMobile[l.slug]), []);
  const artRef = useRef(null);
  const railRef = useRef(null);
  const baseRef = useRef(null);
  const measureRefs = useRef([]);

  // Outside India the hero starts on the first learner (their lineup comes first); in India a different learner
  // each time the hero appears (fresh load or coming back to the page).
  const [initial] = useState(() => (getRegion() === "out" ? 0 : Math.floor(Math.random() * N)));
  const [cur, setCur] = useState(initial);
  const [base, setBase] = useState(initial);
  const [top, setTop] = useState(null); // { i, in }
  const [cap, setCap] = useState(initial);
  const [capOut, setCapOut] = useState(false);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [ringKey, setRingKey] = useState(0);
  const [m, setM] = useState(null); // { W, H, capH[] }
  const [live, setLive] = useState("");

  /* Measure every caption and the art box */
  const measure = useCallback(() => {
    const art = artRef.current;
    if (!art) return;
    const capH = learners.map((_, i) => measureRefs.current[i]?.offsetHeight ?? 120);
    setM({ W: art.clientWidth, H: art.clientHeight, capH });
  }, []);

  useLayoutEffect(() => {
    measure();
    const art = artRef.current;
    if (!art) return;
    const ro = new ResizeObserver(measure);
    ro.observe(art);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [measure]);

  // Preload all portraits and avatars once.
  useEffect(() => {
    M.forEach((f) => {
      new Image().src = f.image;
      new Image().src = f.avatar;
    });
  }, [M]);

  const size = m ? faceSize(Math.max(...m.capH), m.W, m.H) : null;
  const fits = m && size ? M.map((f) => solve(f.face, size.F, size.navB, m.W)) : null;

  /* Changing learner */
  const timers = useRef([]);
  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const curRef = useRef(initial);
  const go = useCallback(
    (to, user) => {
      const n = ((to % N) + N) % N;
      if (user) {
        vibrate(6);
        setPaused(true);
      }
      if (n === curRef.current) return;
      curRef.current = n;
      clearTimers();
      setCur(n);
      setLive([learners[n].name, learners[n].program].filter(Boolean).join(", "));
      if (reducedMotion) {
        setBase(n);
        setTop(null);
        setCap(n);
        setCapOut(false);
        return;
      }
      // Photo crossfade: incoming fades in on top, then becomes the base.
      setTop({ i: n, in: false });
      const img = new Image();
      img.src = M[n].image;
      (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(() =>
        requestAnimationFrame(() => {
          if (curRef.current !== n) return;
          setTop((t) => (t && t.i === n ? { i: n, in: true } : t));
          timers.current.push(
            window.setTimeout(() => {
              setBase(n);
              setTop((t) => (t && t.i === n ? null : t));
            }, 620),
          );
        }),
      );
      // Caption: out → swap → in.
      setCapOut(true);
      timers.current.push(
        window.setTimeout(() => {
          setCap(n);
          setCapOut(false);
        }, 180),
      );
    },
    [reducedMotion, M],
  );

  // Autoplay.
  useEffect(() => {
    if (reducedMotion || paused || menuOpen) return;
    setRingKey((k) => k + 1);
    const t = window.setTimeout(() => go(cur + 1, false), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [cur, paused, menuOpen, reducedMotion, go]);

  // Resume autoplay after 12s of pause.
  useEffect(() => {
    if (!paused) return;
    const t = window.setTimeout(() => setPaused(false), RESUME_MS);
    return () => window.clearTimeout(t);
  }, [paused, cur]);

  const userGo = (to) => {
    // A quiet snap that rises a little going forward and falls going back (the short way round the loop).
    playUi(loopDist(((to % N) + N) % N, cur) < 0 ? "stepPrev" : "stepNext");
    go(to, true);
  };

  /* Avatar rail: tap a face, or drag the strip. */
  // The strip follows the finger 1:1, each face easing between its tiers as it nears the
  // centre; on release it settles on the nearest face (a quick flick moves one even if short).
  const railDrag = useRef(null); // { x, t, dx, moved }
  const railTap = useRef(true);
  const wheelAcc = useRef(0);
  const paintRail = (dx) =>
    Array.from(railRef.current?.children ?? []).forEach((el, i) => {
      const d = loopDist(i, cur) + dx / SLOT;
      const a = Math.min(Math.abs(d), RAIL_SCALE.length - 1);
      const st = el.style;
      st.transform = `translateX(${d * SLOT}px) scale(${tier(RAIL_SCALE, a)})`;
      st.opacity = String(tier(RAIL_OPACITY, a));
      st.filter = `blur(${tier(RAIL_BLUR, a)}px)`;
    });
  const onRailDown = (e) => {
    e.stopPropagation(); // the rail's own drag never swipes the photo
    railDrag.current = { x: e.clientX, t: performance.now(), dx: 0, moved: false };
  };
  const onRailMove = (e) => {
    const g = railDrag.current;
    if (!g) return;
    const max = (Math.floor(N / 2) - 1) * SLOT;
    g.dx = Math.max(-max, Math.min(max, e.clientX - g.x));
    if (!g.moved && Math.abs(g.dx) > 6) {
      g.moved = true;
      railTap.current = false;
      railRef.current?.setPointerCapture(e.pointerId);
      railRef.current?.classList.add("dragging");
    }
    if (g.moved) paintRail(g.dx);
  };
  const onRailUp = () => {
    const g = railDrag.current;
    railDrag.current = null;
    if (!g?.moved) return;
    // Swallow only the click that ends this drag.
    window.setTimeout(() => (railTap.current = true), 0);
    const rail = railRef.current;
    rail?.classList.remove("dragging");
    // Hand back to CSS: the faces glide from where the finger left them to their new places.
    Array.from(rail?.children ?? []).forEach((el) => {
      el.style.transform = "";
      el.style.opacity = "";
      el.style.filter = "";
    });
    let steps = -Math.round(g.dx / SLOT);
    if (steps === 0 && Math.abs(g.dx) / (performance.now() - g.t) > 0.11) steps = g.dx < 0 ? 1 : -1;
    if (steps) userGo(cur + steps);
  };
  const onRailWheel = (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    wheelAcc.current += e.deltaX;
    if (Math.abs(wheelAcc.current) >= SLOT) {
      userGo(cur + Math.sign(wheelAcc.current));
      wheelAcc.current = 0;
    }
  };

  /* Swipe: photo follows the finger with resistance */
  const drag = useRef(null);
  const suppressClick = useRef(false);

  const setDragStyle = (px, scale) => {
    const el = baseRef.current;
    if (!el) return;
    el.style.setProperty("--drag", `${px}px`);
    el.style.setProperty("--ds", String(scale));
  };

  const onPointerDown = (e) => {
    if (e.target.closest("button")) return;
    drag.current = { x: e.clientX, y: e.clientY, horiz: null };
  };

  useEffect(() => {
    const move = (e) => {
      const d = drag.current;
      if (!d) return;
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      if (d.horiz === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) d.horiz = Math.abs(dx) > Math.abs(dy);
      if (!d.horiz) return;
      setDragging(true);
      const r = (dx / (1 + Math.abs(dx) / 160)) * 0.3;
      setDragStyle(r, 1 + (Math.abs(r) * 2.2) / (artRef.current?.clientWidth || 375));
    };
    const up = (e) => {
      const d = drag.current;
      if (!d) return;
      drag.current = null;
      setDragging(false);
      setDragStyle(0, 1);
      const dx = e.clientX - d.x;
      if (d.horiz && Math.abs(dx) > SWIPE_COMMIT_PX) {
        suppressClick.current = true;
        window.setTimeout(() => (suppressClick.current = false), 0);
        userGo(cur + (dx < 0 ? 1 : -1));
      }
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") userGo(cur + 1);
    if (e.key === "ArrowLeft") userGo(cur - 1);
  };

  /* Render a photo layer */
  const renderLayer = (i, role, on) => {
    const f = M[i];
    const fit = fits?.[i];
    const W = m?.W ?? 0;
    const narrow = !!fit && fit.w < W - 1;
    const sharp = fit
      ? { width: fit.w, height: fit.w * AR, left: fit.left, top: fit.top }
      : { width: "100%", height: "auto", left: 0, bottom: 0 };
    return (
      <div
        key={i}
        ref={role === "base" ? (el) => { baseRef.current = el; } : undefined}
        className={`layer ${role}${role === "top" && on ? " in" : ""}${narrow ? " narrow" : ""}`}
        style={{ background: edgeBg(f.edge) }}
      >
        <img className="amb" src={f.image} alt="" aria-hidden="true" />
        <img
          className="sharp"
          src={f.image}
          alt={[learners[i].name, learners[i].program].filter(Boolean).join(", ")}
          draggable={false}
          style={sharp}
        />
      </div>
    );
  };

  const capL = learners[cap];
  const bz = m ? Math.round(m.H - m.capH[cur] - 4 - 20) : undefined;
  const stopped = paused || menuOpen;

  return (
    <section
      aria-label="Learner stories"
      aria-roledescription="carousel"
      tabIndex={-1}
      onKeyDown={onKeyDown}
      className={`mhero relative min-h-svh overflow-hidden bg-[#0a0a0a] text-[#FAFEF1] outline-none select-none [touch-action:pan-y] font-fira-sans${stopped ? " paused" : ""}${reducedMotion ? " still" : ""}`}
      style={{ "--wall": M[cur].wall }}
    >
      <div className="relative mx-auto flex min-h-svh max-w-[560px] flex-col px-6 pb-[calc(24px+env(safe-area-inset-bottom,0px))]">
        {/* Portrait + progressive blur + caption */}
        <div
          ref={artRef}
          onPointerDown={onPointerDown}
          onClickCapture={(e) => {
            if (suppressClick.current) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
          className={`art relative z-[2] -mx-6 min-h-[300px] flex-[1_1_auto] overflow-hidden${dragging ? " dragging" : ""}`}
        >
          {renderLayer(base, "base", true)}
          {top && top.i !== base && renderLayer(top.i, "top", top.in)}

          <div
            className="pb"
            aria-hidden="true"
            style={bz !== undefined ? { "--bz": `${bz}px` } : undefined}
          >
            <i /><i /><i /><i /><i /><i />
          </div>

          <div className={`${WHO}${capOut ? " out" : ""}`}>
            <CaptionCopy l={capL} />
            {/* Avatar rail: a loop, so it never ends. Seven faces show at a time: the active one
                centred, drawing its 6s timer ring, three either side dissolving away. Each face sits at its
                shortest way round the loop from the active one; when the learner changes the whole strip
                glides, and a face wrapping from one end to the other does so unseen. Tap a face to jump to
                it, or drag the strip. */}
            <div
              ref={railRef}
              role="tablist"
              aria-label="Learners"
              onPointerDown={onRailDown}
              onPointerMove={onRailMove}
              onPointerUp={onRailUp}
              onPointerCancel={onRailUp}
              onWheel={onRailWheel}
              className="rail relative mt-1"
            >
              {learners.map((l, i) => {
                const on = i === cur;
                const d = loopDist(i, cur);
                const far = Math.abs(d) > 3;
                return (
                  <button
                    key={l.slug}
                    type="button"
                    role="tab"
                    aria-label={l.name}
                    aria-selected={on}
                    aria-current={on ? "true" : undefined}
                    tabIndex={on ? 0 : -1}
                    aria-hidden={far || undefined}
                    data-d={Math.min(Math.abs(d), 4)}
                    style={{ "--d": d }}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (railTap.current && i !== cur) userGo(i);
                    }}
                    className={`av relative size-9 cursor-pointer border-0 bg-transparent p-0 [-webkit-tap-highlight-color:transparent]${on ? " run" : ""}`}
                  >
                    <img
                      src={M[i].avatar}
                      alt=""
                      className="absolute inset-[6px] size-6 max-w-none rounded-full"
                    />
                    <svg
                      key={on ? ringKey : undefined}
                      viewBox="0 0 32 32"
                      aria-hidden="true"
                      className="absolute inset-[2px] size-8 -rotate-90"
                    >
                      <circle cx="16" cy="16" r="15" fill="none" strokeWidth="1.5" stroke="rgba(255,255,255,.18)" />
                      <circle
                        className="ring-p"
                        cx="16" cy="16" r="15"
                        fill="none" strokeWidth="1.5" stroke="#fff" strokeLinecap="round"
                        style={{ "--dur": `${AUTOPLAY_MS}ms` }}
                      />
                    </svg>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hidden copies for measuring each caption height before it shows */}
          {learners.map((l, i) => (
            <div
              key={l.slug}
              aria-hidden="true"
              ref={(el) => { measureRefs.current[i] = el; }}
              className={`${WHO} pointer-events-none invisible`}
            >
              <CaptionCopy l={l} />
              <div className="mt-1 h-9" />
            </div>
          ))}
        </div>

        {/* Offer block: same for every learner */}
        <div className="offer relative z-0 isolate mt-8 flex flex-none flex-col items-center text-center">
          <h1 className="m-0 text-[length:var(--h1)] leading-[108%] font-medium tracking-[-0.025em] text-balance">
            {hero.mobile.headline}
          </h1>
          <p className="sub mx-auto mt-3 mb-0 max-w-[min(100%,44ch)] text-[14px] leading-[150%] text-balance text-[rgba(250,254,241,.64)]">
            {hero.mobile.subline}
          </p>
          <LeadButton
            variant="plain"
            id="v4-hero-cta"
            className="cta mt-7 flex h-12 w-full max-w-[360px] cursor-pointer items-center justify-center rounded-[8px] border-0 px-5 text-[16px] leading-none font-medium whitespace-nowrap text-[#0a0a0a] shadow-[inset_0_-1px_0_rgba(255,255,255,.5)] [-webkit-tap-highlight-color:transparent] [background:radial-gradient(60%_90%_at_50%_100%,rgba(248,255,226,.55),rgba(248,255,226,0)_70%),#c4f64a] [transition:filter_140ms_ease] active:brightness-90"
          >
            {hero.cta.label}
          </LeadButton>
          <p className="when mt-3 mb-0 text-[12px] leading-[150%] text-[rgba(250,254,241,.52)] tabular-nums">
            Starts <b className="font-medium text-[#FAFEF1]">{hero.startDate}</b> at <b className="font-medium text-[#FAFEF1]">{startTime}</b>
          </p>
        </div>
      </div>

      <p aria-live="polite" className="sr-only">{live}</p>
    </section>
  );
}
