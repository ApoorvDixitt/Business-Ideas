import { useEffect, useRef, useCallback } from "react";
import { Container } from "../homepage/shared/Container";
import { LIFE_WALL_POOL } from "../../../content/v4/lifeWall";
import "./css/life-section.css";

// ─── data ─────────────────────────────────────────────────────────────────────
const PHOTOS = {
  diwali:     { alt: "Diwali at the Bengaluru office",     s: "p", bg: "#d6d6d3", r: -2,   src: "/people-culture/events/event-1.webp"  },
  holi:       { alt: "Holi on the terrace",                s: "l", bg: "#e2e2df", r:  2,   src: "/people-culture/events/event-2.webp"  },
  offsite:    { alt: "Annual offsite",                     s: "p", bg: "#cfcfcc", r:  1,   src: "/people-culture/events/event-3.webp"  },
  demo:       { alt: "AI Demo Day",                        s: "p", bg: "#dcdcd9", r:  1.5, src: "/people-culture/events/event-4.webp"  },
  onam:       { alt: "Onam sadhya",                        s: "l", bg: "#d0d0cd", r:  1.5, src: "/people-culture/events/event-5.webp"  },
  graduation: { alt: "Learner graduation at Google",       s: "l", bg: "#e0e0dd", r: -1.5, src: "/people-culture/events/event-6.webp"  },
  ganesh:     { alt: "Ganesh Chaturthi",                   s: "p", bg: "#dadad7", r: -1,   src: "/people-culture/events/event-7.webp"  },
  christmas:  { alt: "Christmas and New Year",             s: "p", bg: "#d3d3d0", r: -1,   src: "/people-culture/events/event-8.webp"  },
  trek:       { alt: "Team trek",                          s: "l", bg: "#d8d8d5", r:  1.5, src: "/people-culture/events/event-9.webp"  },
  hackathon:  { alt: "Hackathon night",                    s: "l", bg: "#cdcdca", r: -2,   src: "/people-culture/events/event-10.webp" },
};


// ─── the wall: 30 spots (18 on mobile) filled in a new order on every visit ───────────────────────────────
// Spot shapes per column, top to bottom (p portrait, l landscape). Desktop: 5 columns x 6 rows. Mobile:
// 2 columns x 9 rows. Every desktop column holds 3 portrait + 3 landscape, so the columns end level.
const SLOTS = {
  d: [
    ["p","l","p","l","p","l"],
    ["l","p","l","p","l","p"],
    ["p","l","p","l","p","l"],
    ["p","l","p","l","p","l"],
    ["l","p","l","p","l","p"],
  ],
  m: [
    ["p","l","l","p","l","p","l","p","p"],
    ["p","p","l","p","l","l","p","l","p"],
  ],
};
// The first two rows of every column use the section's entry animation; the rows below appear as they scroll in.
const FIRST_ROWS = 2;
const EXTRA_COUNT = 20;
const TILTS = [-2, 1.5, 1, -1.5, 2, -1, 1.5, -2];
const TILE_BG = ["#d6d6d3","#e2e2df","#cfcfcc","#dcdcd9","#d0d0cd","#e0e0dd","#dadad7","#d3d3d0","#d8d8d5","#cdcdca"];
const PREV_KEY = "lifeWallPrev";
const MAX_REAL_PORTRAITS = 4; // the pool has only 6 portrait photos: use a few per visit so the rows keep changing

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// 20 photos from the pool, new on every visit: never the ones shown on the last visit (kept in localStorage).
function pickExtra() {
  let prev = [];
  try { prev = JSON.parse(localStorage.getItem(PREV_KEY) || "[]"); } catch { /* storage blocked */ }
  const fresh = LIFE_WALL_POOL.filter((p) => !prev.includes(p.src));
  const pool = fresh.length >= EXTRA_COUNT ? fresh : LIFE_WALL_POOL;
  const portraits = shuffle(pool.filter((p) => p.shape === "p")).slice(0, MAX_REAL_PORTRAITS);
  const landscapes = shuffle(pool.filter((p) => p.shape === "l"));
  const chosen = [...portraits, ...landscapes.slice(0, EXTRA_COUNT - portraits.length)];
  try { localStorage.setItem(PREV_KEY, JSON.stringify(chosen.map((p) => p.src))); } catch { /* storage blocked */ }
  return chosen;
}

// Fit the picked photos to the slots: real portraits go to portrait slots, landscapes to landscape slots,
// and what is left over (a landscape photo in a portrait slot) is cropped by the tile.
function assignSlots(slots, images) {
  const portraits = images.filter((i) => i.shape === "p");
  const landscapes = images.filter((i) => i.shape === "l");
  const out = new Array(slots.length).fill(null);
  slots.forEach((s, i) => { if (s === "p") out[i] = portraits.shift() || null; });
  slots.forEach((s, i) => { if (s === "l") out[i] = landscapes.shift() || null; });
  const rest = [...portraits, ...landscapes];
  slots.forEach((s, i) => { if (!out[i]) out[i] = rest.shift(); });
  return out;
}

// Where every photo goes, for one layout: the 10 fixed photos land on random spots of their own shape
// (portrait photos on portrait spots), and the picked photos from the pool fill the spots that are left.
// Built once per visit and layout, so the wall does not reshuffle when the window is resized.
function buildLayout(mode, picked) {
  const slots = SLOTS[mode];
  const flat = slots.flatMap((col, c) => col.map((shape, r) => ({ c, r, shape })));
  const spotsOf = (shape) => shuffle(flat.filter((f) => f.shape === shape));
  const place = {};
  ["p", "l"].forEach((shape) => {
    const ids = Object.keys(PHOTOS).filter((id) => PHOTOS[id].s === shape);
    const spots = spotsOf(shape);
    ids.forEach((id, i) => { place[`${spots[i].c}-${spots[i].r}`] = { kind: "fixed", id }; });
  });
  const open = flat.filter((f) => !place[`${f.c}-${f.r}`]);
  const imgs = assignSlots(open.map((f) => f.shape), picked);
  open.forEach((f, i) => { place[`${f.c}-${f.r}`] = { kind: "extra", img: imgs[i], shape: f.shape }; });
  return slots.map((col, c) => col.map((shape, r) => place[`${c}-${r}`]));
}

const isMob = () => window.matchMedia("(max-width:899px)").matches;

// ─── audio ────────────────────────────────────────────────────────────────────
let ac = null, lastTick = 0;
function unlockAC() {
  if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); }
  if (ac.state !== "running") ac.resume().catch(() => {});
}
function playTick() {
  if (!ac || ac.state !== "running") return;
  const now = performance.now();
  if (now - lastTick < 36) return;
  lastTick = now;
  const t = ac.currentTime, o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
  o.type = "square"; o.frequency.value = 2400;
  f.type = "bandpass"; f.frequency.value = 2400; f.Q.value = 5;
  g.gain.setValueAtTime(.0001, t);
  g.gain.exponentialRampToValueAtTime(.072, t + .002);
  g.gain.exponentialRampToValueAtTime(.0001, t + .025);
  o.connect(f).connect(g).connect(ac.destination);
  o.start(t); o.stop(t + .06);
}

// ─── component ───────────────────────────────────────────────────────────────
export function PeopleLife() {
  const secRef  = useRef(null);
  const wallRef = useRef(null);
  const scrimRef = useRef(null);
  const openEl  = useRef(null);
  const ready   = useRef(false);
  const mode    = useRef("d");
  const extraRef  = useRef(null);
  const layoutRef = useRef({});
  const revealRef = useRef(null);
  if (!extraRef.current) extraRef.current = pickExtra();

  // assign stagger delays based on distance from wall center
  const assignDelays = useCallback(() => {
    const wall = wallRef.current;
    if (!wall) return;
    const tiles = [...wall.querySelectorAll(".lf-tile")];
    const W = wall.offsetWidth / 2, H = wall.offsetHeight / 2;
    const dists = tiles.map(e => Math.hypot(
      e.offsetLeft + e.offsetWidth / 2 - W,
      (e.offsetTop + e.offsetHeight / 2 - H) * 1.4
    ));
    const max = Math.max(...dists) || 1;
    tiles.forEach((e, i) => e.style.setProperty("--d", Math.round(dists[i] / max * 520) + "ms"));
  }, []);

  // close open tile
  const closeTile = useCallback((instant = false) => {
    const el = openEl.current;
    if (!el) return;
    openEl.current = null;
    scrimRef.current?.classList.remove("on");
    el.setAttribute("aria-expanded", "false");
    el.classList.remove("open");
    if (instant) {
      el.style.transition = "none";
      el.style.transform  = "";
      el.style.zIndex     = "";
      void el.offsetHeight;
      el.style.transition = "";
      return;
    }
    el.style.transform = "";
    setTimeout(() => { if (openEl.current !== el) { el.style.zIndex = ""; } }, 560);
    el.focus({ preventScroll: true });
  }, []);

  // open a tile with zoom-to-center
  const openTile = useCallback((el) => {
    if (!ready.current) return;
    if (openEl.current === el) { closeTile(); return; }
    if (openEl.current) closeTile(true);

    const wall = wallRef.current;
    const mob  = mode.current === "m";
    const WW   = wall.offsetWidth;
    const x = el.offsetLeft, y = el.offsetTop, w = el.offsetWidth, h = el.offsetHeight;
    const k  = Math.min((mob ? WW : 560) / w, (mob ? 440 : 560) / h, mob ? 2.2 : 3);
    const kw = w * k, kh = h * k, pad = mob ? 16 : 24;
    const r  = wall.getBoundingClientRect();
    const cx = Math.min(Math.max(x + w / 2, kw / 2), WW - kw / 2);
    const lo = -r.top + pad + kh / 2, hi = innerHeight - r.top - pad - kh / 2;
    const cy = hi < lo ? (lo + hi) / 2 : Math.min(Math.max(y + h / 2, lo), hi);

    el.style.zIndex    = "30";
    el.style.transform = `translate(${cx - (x + w / 2)}px,${cy - (y + h / 2)}px) rotate(0deg) scale(${k})`;
    el.classList.add("open");
    el.setAttribute("aria-expanded", "true");
    scrimRef.current?.classList.add("on");
    openEl.current = el;
    playTick();
  }, [closeTile]);

  // set tile tilts based on current mode
  const applyTilts = useCallback(() => {
    const mob = mode.current === "m";
    const wall = wallRef.current;
    if (!wall) return;
    wall.querySelectorAll(".lf-tile[data-id]").forEach(el => {
      const p = PHOTOS[el.dataset.id];
      const r = p ? p.r : Number(el.dataset.r);
      if (Number.isFinite(r)) el.style.setProperty("--r", (r * (mob ? 0.6 : 1)) + "deg");
    });
  }, []);

  // rebuild grid when breakpoint changes
  const renderWall = useCallback(() => {
    const wall = wallRef.current;
    if (!wall) return;
    const m = isMob() ? "m" : "d";
    mode.current = m;
    closeTile(true);
    revealRef.current?.disconnect();

    // Where each photo goes in this layout (the 10 fixed ones moved to random spots, the pool picks around them).
    if (!layoutRef.current[m]) layoutRef.current[m] = buildLayout(m, extraRef.current);
    let n = 0;

    wall.innerHTML = layoutRef.current[m].map((col, c) => {
      const tiles = col.map((t, r) => {
        const late = r >= FIRST_ROWS; // appears when scrolled to, with the pending reveal below
        const cls = late ? " lf-x lf-pre" : "";
        const data = late ? ` data-col="${c}"` : "";
        if (t.kind === "fixed") {
          const p = PHOTOS[t.id];
          return `<button type="button" class="lf-tile${cls} ${p.s}" data-id="${t.id}"${data} aria-label="Open photo: ${p.alt}" aria-expanded="false" style="--bg:${p.bg};--r:${p.r * (m === "m" ? 0.6 : 1)}deg">
          <span class="lf-ph"><img src="${p.src}" alt="${p.alt}" loading="lazy" decoding="async" onload="this.classList.add('on')" onerror="this.remove()"></span>
        </button>`;
        }
        const i = n++;
        const tilt = TILTS[i % TILTS.length];
        const alt = "Outskill community moment";
        return `<button type="button" class="lf-tile${cls} ${t.shape}" data-id="x${i}" data-r="${tilt}"${data} aria-label="Open photo: ${alt}" aria-expanded="false" style="--bg:${TILE_BG[i % TILE_BG.length]};--r:${tilt * (m === "m" ? 0.6 : 1)}deg">
          <span class="lf-ph"><img src="${t.img.src}" alt="${alt}" loading="lazy" decoding="async" onload="this.classList.add('on')" onerror="this.remove()"></span>
        </button>`;
      }).join("");
      return `<div class="flex flex-col gap-10 mobile:gap-5 flex-1 min-w-0">${tiles}</div>`;
    }).join("");
    assignDelays();

    // Pictures already in the cache have fired their load before the handler was there: show them.
    wall.querySelectorAll("img").forEach(img => { if (img.complete && img.naturalWidth) img.classList.add("on"); });

    // Rows below the first two appear as they scroll into view, a little staggered across the columns.
    const pending = [...wall.querySelectorAll(".lf-pre")];
    pending.forEach(el => el.style.setProperty("--d", Number(el.dataset.col) * 70 + "ms"));
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        io.unobserve(el);
        el.classList.remove("lf-pre");
        // once it has appeared, zoom and hover go back to their normal timing
        setTimeout(() => el.classList.remove("lf-x"), 1200);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    pending.forEach(el => io.observe(el));
    revealRef.current = io;
  }, [closeTile, assignDelays]);

  useEffect(() => {
    // unlock audio
    const events = ["pointerdown","touchend","keydown","click"];
    events.forEach(e => addEventListener(e, unlockAC, { passive: true, capture: true }));

    // initial render
    renderWall();

    // breakpoint listener
    const mq = matchMedia("(max-width:899px)");
    mq.addEventListener("change", renderWall);

    // click on wall
    const wall = wallRef.current;
    const onWallClick = e => {
      const t = e.target.closest(".lf-tile");
      if (t) openTile(t);
    };
    wall?.addEventListener("click", onWallClick);

    // scrim click
    const scrim = scrimRef.current;
    const onScrimClick = () => closeTile();
    scrim?.addEventListener("click", onScrimClick);

    // keyboard
    const onKey = e => { if (e.key === "Escape") closeTile(); };
    addEventListener("keydown", onKey);

    // scroll-close
    const onScroll = () => {
      if (openEl.current) {
        const b = openEl.current.getBoundingClientRect();
        if (b.bottom < 0 || b.top > innerHeight) closeTile();
      }
    };
    addEventListener("scroll", onScroll, { passive: true });

    // intersection observer for entry animation
    const sec = secRef.current;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      sec.classList.add("lf-play");
      requestAnimationFrame(() => sec.classList.remove("lf-armed"));
      setTimeout(() => { sec.classList.remove("lf-play"); ready.current = true; }, 1400);
    }, { rootMargin: "0px 0px -15% 0px" });
    io.observe(sec.querySelector(".lf-hd"));

    return () => {
      events.forEach(e => removeEventListener(e, unlockAC, { capture: true }));
      mq.removeEventListener("change", renderWall);
      wall?.removeEventListener("click", onWallClick);
      scrim?.removeEventListener("click", onScrimClick);
      removeEventListener("keydown", onKey);
      removeEventListener("scroll", onScroll);
      io.disconnect();
      revealRef.current?.disconnect();
    };
  }, [renderWall, openTile, closeTile]);

  return (
    <section ref={secRef} className="lf-armed relative isolate bg-white text-[#08090a] py-[120px] mobile:py-16" aria-labelledby="life-title">
      {/* scrim */}
      <div ref={scrimRef} className="lf-scrim" />

      <Container>
        {/* header */}
        <header className="lf-hd flex flex-col gap-2">
          <p className="m-0 text-base leading-[160%] tracking-[1.75px] uppercase mobile:text-xs mobile:tracking-[1.5px]">Life at Outskill</p>
          <h2 id="life-title" className="m-0 text-[40px] leading-[120%] font-medium mobile:text-[28px]">We ship hard. We celebrate harder.</h2>
          <p className="m-0 text-base leading-[150%] text-[rgba(8,9,10,.52)] mobile:leading-[140%]">Diwali in the office, Holi on the terrace, demo days, offsites and the occasional graduation at Google. A few of the moments in between.</p>
        </header>

        {/* photo wall — rebuilt by renderWall() */}
        <div ref={wallRef} className="flex gap-12 mobile:gap-5 mt-14 mobile:mt-8" />

        {/* closing CTA */}
        <div className="lf-close mt-[120px] mobile:mt-16 flex items-end gap-9 mobile:flex-col mobile:items-stretch mobile:gap-6">
          <div className="flex-1">
            <h3 className="m-0 text-[32px] leading-[125%] font-medium mobile:text-2xl mobile:leading-[130%]">Own something bigger than your title.</h3>
            <p className="m-0 mt-3 text-base leading-[150%] text-[rgba(8,9,10,.6)] max-w-[48ch] mobile:text-sm mobile:leading-[145%] mobile:mt-2">We're 300+ people moving at a speed that surprises most who join us. If that sounds like your kind of week, we're hiring.</p>
          </div>
          <a href="/careers" className="lf-cta">Explore open roles</a>
        </div>
      </Container>
    </section>
  );
}
