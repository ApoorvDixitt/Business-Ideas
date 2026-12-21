import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import PropTypes from "prop-types";
import { stories } from "../../../../content/v4/stories";

/* ── Image pools ─────────────────────────────────────────────────────────── */
const LEARNER_VAIBHAV = [
  ...Array.from({ length: 19 }, (_, i) => `/images/v4/testimonials/learner/${i + 1}.webp`),
  ...Array.from({ length: 12 }, (_, i) => `/images/v4/testimonials/vaibhav/${i + 1}.webp`),
];
const OLD = Array.from({ length: 20 }, (_, i) => `/images/v4/testimonials/old/${i + 1}.webp`);

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickImages() {
  return shuffle([...shuffle(LEARNER_VAIBHAV).slice(0, 18), ...shuffle(OLD).slice(0, 7)]);
}

/* ── Column layout template (widths + tile heights, no image data) ────────── */
const COLUMNS = [
  { width: 262, tiles: [386, 181] },
  { width: 275, tiles: [181, 391] },
  { width: 546, tiles: [391, 181] },
  { width: 275, tiles: [391, 181] },
  { width: 275, tiles: [181, 391] },
];
const GAP = 24;
const TILES_PER_SET = COLUMNS.reduce((n, c) => n + c.tiles.length, 0); // 10
const SET_WIDTH = COLUMNS.reduce((sum, c) => sum + c.width + GAP, 0);

/* ── Smart image: left-anchors only when a square/portrait image is in a landscape tile ── */
function SmartImg({ src, tileWidth, tileHeight, hidden }) {
  const [pos, setPos] = useState("center");
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      className="absolute inset-0 size-full object-cover"
      style={{ objectPosition: pos }}
      onLoad={(e) => {
        const { naturalWidth: nw, naturalHeight: nh } = e.currentTarget;
        const imgRatio = nw / nh;
        const tileRatio = tileWidth / tileHeight;
        if (imgRatio < tileRatio * 0.85) setPos("center 30%");       // square/portrait in wide landscape tile → crop top 30%
        else if (imgRatio > tileRatio * 1.15) setPos("right center"); // square in tall portrait tile → show right side
      }}
    />
  );
}

/* ── One marquee copy ────────────────────────────────────────────────────── */
function CommunitySet({ images, offset, hidden }) {
  return (
    <div className="flex shrink-0 gap-6 pr-6" aria-hidden={hidden || undefined}>
      {COLUMNS.map((col, c) => {
        const base = COLUMNS.slice(0, c).reduce((n, cc) => n + cc.tiles.length, 0);
        return (
          <div key={c} className="flex flex-col gap-6" style={{ width: col.width }}>
            {col.tiles.map((height, t) => {
              const src = images[(offset + base + t) % images.length];
              return (
                <div
                  key={t}
                  role={hidden ? undefined : "img"}
                  aria-label={hidden ? undefined : `Community photo ${offset + base + t + 1}`}
                  className="relative overflow-clip rounded-[12px] border border-white/60"
                  style={{ height }}
                >
                  <SmartImg src={src} tileWidth={col.width} tileHeight={height} hidden={hidden} />
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

CommunitySet.propTypes = {
  images: PropTypes.arrayOf(PropTypes.string).isRequired,
  offset: PropTypes.number.isRequired,
  hidden: PropTypes.bool,
};

/* ── Desktop marquee (auto-scroll + drag) ────────────────────────────────── */
const COPIES = 4;
const SPEED = 0.3; // px per frame — slow drift matching original CSS animation

export function Community({ imagePool } = {}) {
  const [images] = useState(() => imagePool ? shuffle(imagePool) : pickImages());
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const raf = useRef(null);
  // Start at SET_WIDTH so content fills viewport from the left edge (mirrors original marginLeft: -setWidth)
  const pos = useRef(SET_WIDTH);
  const drag = useRef({ active: false, startX: 0, startPos: 0 });
  const paused = useRef(false);

  useEffect(() => {
    const tick = () => {
      if (!paused.current && trackRef.current) {
        pos.current += SPEED;
        if (pos.current >= SET_WIDTH) pos.current -= SET_WIDTH;
        trackRef.current.style.transform = `translateX(${-pos.current}px)`;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  // Window-level listeners so fast drags outside the element still work
  useEffect(() => {
    const onMove = (e) => {
      if (!drag.current.active) return;
      let next = drag.current.startPos - (e.pageX - drag.current.startX);
      if (next < 0) next += SET_WIDTH;
      if (next >= SET_WIDTH) next -= SET_WIDTH;
      pos.current = next;
      if (trackRef.current) trackRef.current.style.transform = `translateX(${-pos.current}px)`;
    };
    const onUp = () => {
      if (!drag.current.active) return;
      drag.current.active = false;
      // Keep paused if mouse is still hovering over the element
      const el = wrapRef.current;
      if (el) {
        paused.current = el.matches(":hover");
        el.style.cursor = "grab";
      }
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  const onMouseEnter = () => { paused.current = true; };
  const onMouseLeave = () => { if (!drag.current.active) paused.current = false; };
  const onMouseDown = (e) => {
    drag.current = { active: true, startX: e.pageX, startPos: pos.current };
    if (wrapRef.current) wrapRef.current.style.cursor = "grabbing";
  };

  return (
    <div
      ref={wrapRef}
      className="w-full overflow-hidden"
      style={{ cursor: "grab" }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseDown={onMouseDown}
    >
      <div
        ref={trackRef}
        className="flex will-change-transform"
        style={{ width: "max-content" }}
      >
        {Array.from({ length: COPIES }, (_, i) => (
          <CommunitySet
            key={i}
            images={images}
            offset={(i * TILES_PER_SET) % images.length}
            hidden={i !== 0}
          />
        ))}
      </div>
    </div>
  );
}

/* Heights for mobile tiles — single column, alternating tall/short */
const M_HEIGHTS = [280, 180, 280, 180, 280, 180];
const INITIAL_COUNT = 4;

/* ── Mobile grid with random images from shared pool ────────────────────── */
export function CommunityMobile({ imagePool } = {}) {
  const { viewMore } = stories.community.mobile;
  const [images] = useState(() => imagePool ? shuffle(imagePool) : pickImages());
  const [count, setCount] = useState(INITIAL_COUNT);
  const visible = images.slice(0, count);
  const hasMore = count < images.length;

  return (
    <div className="flex flex-col gap-7">
      {visible.map((src, i) => (
        <motion.div
          key={i}
          initial={i >= count - 2 && count > INITIAL_COUNT ? { opacity: 0, y: 12 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: (i % 2) * 0.06, ease: [0.23, 1, 0.32, 1] }}
          className="relative overflow-clip rounded-[12px] border border-white/30"
          style={{ height: M_HEIGHTS[i % M_HEIGHTS.length] }}
        >
          <img
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover"
          />
        </motion.div>
      ))}
      {hasMore && (
        <button
          type="button"
          onClick={() => setCount((c) => c + 4)}
          className="flex h-[43px] w-full cursor-pointer items-center justify-center rounded-[8px] border border-white/60 px-5 text-[16px] leading-[120%] font-medium text-white backdrop-blur-[24px] [transition:transform_160ms_var(--v4-ease-out),background-color_150ms_ease] active:scale-[.98] active:bg-white/10"
        >
          {viewMore}
        </button>
      )}
    </div>
  );
}
