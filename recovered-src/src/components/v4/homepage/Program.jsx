import { useLayoutEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { Art } from "./shared/Art";
import { Container } from "./shared/Container";
import { MOBILE_ARROW, program, trackOrder, tracks, trackUi } from "../../../content/v4/program";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { useReveal } from "../../../hooks/useReveal";
import { useTrack } from "../../../hooks/useTrack";
import { EngSceneArt } from "./program/EngScenes";
import { GenSceneArt, isGenScene } from "./program/GenScenes";
import { GEN_STORIES } from "./program/genStories";
import { useCardClip } from "./program/useCardClip";
import { useStory } from "./program/useStory";

// §3 Two tracks. The section is the page's track switch: two radio panels
// under the header choose Non-coding or Coding, and the outcome cards below
// swap to that track. Both tracks always stay in the DOM; a switch is WAAPI
// only (no mount/unmount). Arrow chips are visual only.

const SPAN = { 3: "col-span-3", 4: "col-span-4", 6: "col-span-6" };
// Card width in Figma (at 1440) for each span.
const FIGMA_W = { 3: 315, 4: 432, 6: 666 };
const CARD_H = 416;
const MOBILE_W = 327;

function Scaled({ designWidth, height, bg, children }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / designWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, [designWidth]);
  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0">
      <div
        className="absolute top-0 left-0 overflow-hidden"
        style={{ width: designWidth, height: height / scale, background: bg, transform: `scale(${scale})`, transformOrigin: "0 0" }}
      >
        {children(height / scale)}
      </div>
    </div>
  );
}

function CardArt({ layers, designWidth, height, bg }) {
  return (
    <Scaled designWidth={designWidth} height={height} bg={bg}>
      {(h) => <Art layers={layers} width={designWidth} height={h} style={{ position: "absolute", top: 0, left: 0 }} />}
    </Scaled>
  );
}

function SceneArt({ card, mobile, live, slot }) {
  const ref = useRef(null);
  const [cardW, setCardW] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setCardW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const designWidth = (mobile ? card.mobile.designWidth : undefined) ?? card.designWidth;
  const height = mobile ? card.mobile.height : CARD_H;
  return (
    <div ref={ref} className="absolute inset-0">
      {designWidth ? (
        <Scaled designWidth={designWidth} height={height} bg={card.bg}>
          {(h) =>
            isGenScene(card.scene) ? (
              <GenSceneArt scene={card.scene} layers={(mobile ? card.mobile.art : undefined) ?? card.art} height={h} mobile={mobile} live={live} slot={slot} />
            ) : (
              <EngSceneArt scene={card.scene} width={designWidth} mobile={mobile} live={live} slot={slot} />
            )
          }
        </Scaled>
      ) : (
        cardW > 0 && (
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
            <EngSceneArt scene={card.scene} width={cardW} mobile={mobile} live={live} slot={slot} />
          </div>
        )
      )}
    </div>
  );
}

const SHOW_ARROWS = false;

function ArrowChip({ bg, icon }) {
  return (
    <span
      aria-hidden="true"
      className="relative size-8 shrink-0 transition-transform duration-200 ease-out hover-fine:scale-[1.08] active:scale-[0.97] mobile:size-6"
    >
      <span
        className="absolute top-[2px] left-[2px] size-7 rounded-[8px] mobile:top-[1.5px] mobile:left-[1.5px] mobile:size-[21px]"
        style={{ background: bg }}
      />
      <img
        src={icon}
        alt=""
        className="absolute top-[7px] left-2 size-[16.688px] max-w-none mobile:top-[5.25px] mobile:left-[6px] mobile:size-[12.516px]"
      />
    </span>
  );
}

/* ---------- Track panels ---------- */

const POP = [0.23, 1, 0.32, 1];
const DARKEN = { duration: 260, easing: "cubic-bezier(.23,1,.32,1)" };
const LIGHTEN = { duration: 200, easing: "ease" };

function SparkleIcon({ on, still }) {
  const t = (delay = 0) => (still ? { duration: 0 } : { duration: 0.6, delay, ease: POP });
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" className="size-full overflow-visible">
      <motion.path
        d="M10 7c.5 4 2.9 6.5 7 7-4.1.5-6.5 3-7 7-.5-4-2.9-6.5-7-7 4.1-.5 6.5-3 7-7Z"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        initial={false}
        animate={on ? { scale: [0.55, 1.12, 1], rotate: [-90, 8, 0], fillOpacity: 1 } : { scale: 1, rotate: 0, fillOpacity: 0 }}
        fill="currentColor"
        transition={t()}
      />
      <motion.path
        d="M18 2.5c.2 1.7 1.3 2.8 3 3-1.7.2-2.8 1.3-3 3-.2-1.7-1.3-2.8-3-3 1.7-.2 2.8-1.3 3-3Z"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        initial={false}
        animate={on ? { scale: [0.4, 1.35, 1], opacity: [0, 1, 1], fillOpacity: 1 } : { scale: 1, opacity: 1, fillOpacity: 0 }}
        fill="currentColor"
        transition={t(0.14)}
      />
    </svg>
  );
}

function CodeIcon({ on, still }) {
  const t = (delay = 0) => (still ? { duration: 0 } : { duration: 0.55, delay, ease: POP });
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-full overflow-visible">
      <motion.path d="M8 7.5 3.5 12 8 16.5" initial={false} animate={on ? { x: [3.5, -1, 0] } : { x: 0 }} transition={t()} />
      <motion.path d="M16 7.5 20.5 12 16 16.5" initial={false} animate={on ? { x: [-3.5, 1, 0] } : { x: 0 }} transition={t()} />
      <motion.path
        d="M13.5 5.5 10.5 18.5"
        initial={false}
        animate={on ? { pathLength: [0, 1], opacity: [0.2, 1] } : { pathLength: 1, opacity: 1 }}
        transition={t(0.08)}
      />
    </svg>
  );
}

function TrackIcon({ id, on, tone, still }) {
  return (
    <span
      aria-hidden="true"
      className={`flex size-11 shrink-0 items-center justify-center rounded-full border p-[11px] mobile:size-8 mobile:p-[7px] ${
        tone === "dark" ? "border-white/[.12] bg-white/[.08] text-white" : "border-[rgba(8,9,10,.06)] bg-[rgba(8,9,10,.04)] text-[rgba(8,9,10,.56)]"
      }`}
    >
      {id === "gen" ? <SparkleIcon on={on} still={still} /> : <CodeIcon on={on} still={still} />}
    </span>
  );
}

function PanelContent({ id, tone, on, still }) {
  const t = tracks[id];
  return (
    <>
      <TrackIcon id={id} on={on} tone={tone} still={still} />
      <span className="flex min-w-0 flex-col gap-[2px]">
        <span className="text-[20px] leading-[130%] font-medium whitespace-nowrap mobile:text-[16px]">{t.name}</span>
        <span className={`text-[16px] leading-[140%] mobile:text-[12px] ${tone === "dark" ? "text-white/[.56]" : "text-[rgba(8,9,10,.52)]"}`}>{t.line}</span>
      </span>
    </>
  );
}

const PANEL_BOX = "flex items-center gap-4 rounded-[12px] px-6 py-5 text-left mobile:flex-col mobile:items-start mobile:gap-3 mobile:p-4";

function TrackPanels() {
  const { track, choose } = useTrack();
  const reducedMotion = useReducedMotion();
  const refs = useRef({});
  const copies = useRef({});
  const last = useRef(track);

  useLayoutEffect(() => {
    if (track === last.current) return;
    last.current = track;
    for (const id of trackOrder) {
      const el = copies.current[id];
      if (!el) continue;
      const on = id === track;
      const running = el.getAnimations();
      const from = running.length ? getComputedStyle(el).opacity : on ? "0" : "1";
      running.forEach((a) => a.cancel());
      if (!reducedMotion) el.animate({ opacity: [from, on ? "1" : "0"] }, on ? DARKEN : LIGHTEN);
    }
  }, [track, reducedMotion]);

  const select = (id) => {
    if (id !== track) navigator.vibrate?.(8);
    choose(id);
  };

  const onKeyDown = (e) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const i = trackOrder.indexOf(track);
    const next = trackOrder[(i + (e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1) + trackOrder.length) % trackOrder.length];
    select(next);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={trackUi.groupLabel}
      onKeyDown={onKeyDown}
      className="relative col-span-10 mt-8 grid grid-cols-2 gap-[--gap] [--gap:36px] [transition:scale_160ms_cubic-bezier(.23,1,.32,1)] has-[[role=radio]:active]:scale-[.995] mobile:mt-8 mobile:[--gap:12px]"
    >
      {trackOrder.map((id) => {
        const on = id === track;
        return (
          <button
            key={id}
            ref={(el) => { refs.current[id] = el; }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => select(id)}
            className={`${PANEL_BOX} cursor-pointer border border-[rgba(8,9,10,.08)] bg-[#f3f3f1] text-v4-ink [transition:border-color_200ms_ease] hover-fine:border-[rgba(8,9,10,.18)] focus-visible:outline-offset-3`}
          >
            <PanelContent id={id} tone="light" on={on} still={reducedMotion} />
          </button>
        );
      })}

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-2 gap-[--gap] text-white">
        {trackOrder.map((id) => (
          <div
            key={id}
            ref={(el) => { copies.current[id] = el; }}
            className={`${PANEL_BOX} relative isolate overflow-hidden border border-transparent bg-v4-ink shadow-[0_18px_36px_-18px_rgba(8,9,10,.55),0_2px_6px_-2px_rgba(8,9,10,.2)]`}
            style={{ opacity: id === track ? 1 : 0 }}
          >
            <span
              className="absolute inset-0 -z-10"
              style={{ background: "radial-gradient(120% 90% at 100% 0%, rgba(255,255,255,.13), rgba(255,255,255,0) 60%)" }}
            />
            <PanelContent id={id} tone="dark" on={id === track} still={reducedMotion} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Cards ----------
   Every card holds both tracks, one layer each, always in DOM.
   A switch is WAAPI only (opacity/filter/transform). The hidden layer sits at
   visibility:hidden between switches (data-show CSS). */

const OUT = { duration: 160, easing: "cubic-bezier(.4,0,1,1)" };
const IN = { duration: 460, easing: "cubic-bezier(.23,1,.32,1)" };
const STAGGER_MS = 40;
const HANDOFF_MS = 100;
const TEXT_LAG_MS = 40;
const BG = { duration: 400, easing: "ease", lead: 60 };

const SHOWN = { opacity: "1", filter: "blur(0px)", transform: "none" };
const enterPose = (dir, art) => ({
  opacity: "0",
  filter: "blur(8px)",
  transform: `translateX(${8 * dir}px)${art ? " scale(1.02)" : ""}`,
});

function useCardSwitch(track, list, bgOf) {
  const reducedMotion = useReducedMotion();
  const anims = useRef([]);
  const gen = useRef(0);
  const last = useRef(track);

  useLayoutEffect(() => {
    const ul = list.current;
    if (!ul) return;
    ul.dataset.show = track;
    const idle = window.requestIdleCallback ?? ((f) => window.setTimeout(f, 1));
    idle(() => ul.querySelectorAll("img").forEach((img) => img.decode().catch(() => {})));
    return () => anims.current.forEach((a) => a.cancel());
  }, []);

  useLayoutEffect(() => {
    if (track === last.current) return;
    last.current = track;
    const ul = list.current;
    if (!ul) return;
    const g = ++gen.current;
    const showing = ul.dataset.show;
    const dir = track === trackOrder[1] ? 1 : -1;
    const lis = Array.from(ul.children);

    const poseOf = (el, layer) => {
      if (el.getAnimations().length) {
        const cs = getComputedStyle(el);
        return { opacity: cs.opacity, filter: cs.filter === "none" ? "blur(0px)" : cs.filter, transform: cs.transform };
      }
      return showing === "" || showing === layer ? SHOWN : enterPose(dir, el.dataset.swap === "art");
    };
    const plan = lis.map((li, i) => {
      const other = trackOrder.find((id) => id !== track);
      const bgFrom = li.getAnimations().length ? getComputedStyle(li).backgroundColor : bgOf(showing === "" ? other : showing, i);
      const parts = Array.from(li.querySelectorAll("[data-swap]")).map((el) => {
        const layer = el.closest("[data-layer]")?.dataset.layer;
        return { el, layer, art: el.dataset.swap === "art", from: poseOf(el, layer) };
      });
      return { li, i, bgFrom, parts };
    });

    anims.current.forEach((a) => a.cancel());
    anims.current = [];
    if (reducedMotion) {
      ul.dataset.show = track;
      return;
    }
    ul.dataset.show = "";

    const n = lis.length;
    for (const { li, i, bgFrom, parts } of plan) {
      const slot = (dir > 0 ? n - 1 - i : i) * STAGGER_MS;
      for (const { el, layer, art, from } of parts) {
        anims.current.push(
          layer === track
            ? el.animate([from, SHOWN], { ...IN, delay: slot + HANDOFF_MS + (art ? 0 : TEXT_LAG_MS), fill: "both" })
            : el.animate([from, { opacity: "0", filter: "blur(6px)", transform: from.transform }], { ...OUT, delay: slot, fill: "both" }),
        );
      }
      anims.current.push(
        li.animate({ backgroundColor: [bgFrom, bgOf(track, i)] }, { duration: BG.duration, easing: BG.easing, delay: slot + BG.lead, fill: "both" }),
      );
    }

    Promise.all(anims.current.map((a) => a.finished)).then(
      () => {
        if (g !== gen.current) return;
        ul.dataset.show = track;
        anims.current.forEach((a) => a.cancel());
        anims.current = [];
      },
      () => {},
    );
  }, [track, reducedMotion]);
}

function CardLayer({ card, id, hidden, mobile, slot }) {
  const art = useRef(null);
  useStory(art, !hidden, card.story && GEN_STORIES[card.story], slot);
  useCardClip(art, !hidden, card.clip);
  return (
    <div data-layer={id} aria-hidden={hidden || undefined} className="absolute inset-0">
      <div ref={art} data-swap="art" className="absolute inset-0">
        {card.scene ? (
          <SceneArt card={card} mobile={mobile} live={!hidden} slot={slot} />
        ) : mobile ? (
          <CardArt layers={card.mobile.art ?? card.art} designWidth={MOBILE_W} height={card.mobile.height} bg={card.bg} />
        ) : (
          <CardArt layers={card.art} designWidth={FIGMA_W[card.span]} height={CARD_H} bg={card.bg} />
        )}
      </div>
      <div data-swap="text" className="absolute inset-x-5 top-5 flex items-start justify-between gap-4" style={{ color: "white" }}>
        <div className="flex flex-col gap-1 mobile:gap-[2px]">
          <h3 className={`text-[20px] leading-[135%] font-medium text-white mobile:text-[16px] ${id === "eng" ? "" : "whitespace-nowrap"}`}>{card.title}</h3>
          <p className="text-[16px] leading-[120%] text-white/[.52] opacity-80 mobile:text-[12px] mobile:leading-[135%]">{mobile ? (card.mobile.sub ?? card.sub) : card.sub}</p>
        </div>
        {SHOW_ARROWS && card.arrow && <ArrowChip {...(mobile ? MOBILE_ARROW : card.arrow)} />}
      </div>
    </div>
  );
}

Scaled.propTypes = {
  designWidth: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
  bg: PropTypes.string,
  children: PropTypes.func.isRequired,
};

CardArt.propTypes = {
  layers: PropTypes.array.isRequired,
  designWidth: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
  bg: PropTypes.string,
};

SceneArt.propTypes = {
  card: PropTypes.object.isRequired,
  mobile: PropTypes.bool,
  live: PropTypes.bool,
  slot: PropTypes.number,
};

ArrowChip.propTypes = {
  bg: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
};

SparkleIcon.propTypes = {
  on: PropTypes.bool,
  still: PropTypes.bool,
};

CodeIcon.propTypes = {
  on: PropTypes.bool,
  still: PropTypes.bool,
};

TrackIcon.propTypes = {
  id: PropTypes.string.isRequired,
  on: PropTypes.bool,
  tone: PropTypes.oneOf(["light", "dark"]),
  still: PropTypes.bool,
};

PanelContent.propTypes = {
  id: PropTypes.string.isRequired,
  tone: PropTypes.oneOf(["light", "dark"]),
  on: PropTypes.bool,
  still: PropTypes.bool,
};

CardLayer.propTypes = {
  card: PropTypes.object.isRequired,
  id: PropTypes.string.isRequired,
  hidden: PropTypes.bool,
  mobile: PropTypes.bool,
  slot: PropTypes.number,
};

export function Program() {
  const cards = useReveal();
  const isMobile = useIsMobile();
  const { track } = useTrack();
  const lists = Object.fromEntries(
    trackOrder.map((id) => [id, isMobile ? [...program[id]].sort((a, b) => a.mobile.order - b.mobile.order) : program[id]]),
  );
  const listsRef = useRef(lists);
  listsRef.current = lists;
  useCardSwitch(track, cards, (id, i) => listsRef.current[id][i]?.bg ?? "rgba(0, 0, 0, 0)");

  return (
    <section
      id="tracks"
      aria-labelledby="program-title"
      className="relative scroll-mt-20 bg-white antialiased pt-20 pb-[95px] text-v4-ink mobile:pt-[60px] mobile:pb-[34px]"
    >
      <Container grid>
        <div className="col-span-10 flex flex-col gap-2 [&>h2]:mobile:max-w-[275px] [&>p:last-child]:max-w-[684px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-v4-ink/40">{program.eyebrow}</p>
          <h2 id="program-title" className="text-[40px] font-medium leading-[110%] tracking-tight mobile:text-[28px]">{program.title}</h2>
          <p className="text-[18px] leading-[150%] text-v4-ink/60 mobile:text-[15px]">{program.sub}</p>
        </div>
        <TrackPanels />
        <ul
          ref={cards}
          data-reveal=""
          aria-live="polite"
          className="col-span-10 mt-9 grid grid-cols-10 gap-[36px] [--reveal-step:90ms] [--reveal-y:24px] mobile:mt-5 mobile:flex mobile:flex-col mobile:gap-5 [&[data-show=eng]_[data-layer=gen]]:invisible [&[data-show=gen]_[data-layer=eng]]:invisible"
        >
          {lists[track].map((card, i) => (
            <li
              key={i}
              className={`relative isolate h-[416px] overflow-hidden rounded-[12px] ${SPAN[card.span]} mobile:motion-safe:[transition:height_460ms_cubic-bezier(.23,1,.32,1)]`}
              style={{ background: card.bg, height: isMobile ? card.mobile.height : undefined }}
            >
              {trackOrder.map((id) => (
                <CardLayer key={id} card={lists[id][i]} id={id} hidden={id !== track} mobile={isMobile} slot={i} />
              ))}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
