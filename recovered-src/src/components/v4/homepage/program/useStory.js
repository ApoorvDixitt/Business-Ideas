import { useEffect, useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "../../../../hooks/useReducedMotion";

// Outcome-card stories (Two tracks). Each card's art plays one short story the
// first time its track is on screen with the card in view, then holds: the
// held frame is the Figma frame, and the reduced-motion frame. Leaving the
// track resets it unseen, so picking the track again replays it. Pauses while
// the pointer is on the card (on touch, while pressed). Stories only move
// what's drawn; nothing is added.

export const EASE_OUT = "cubic-bezier(.23,1,.32,1)";
const EASE_IN_OUT = "cubic-bezier(.77,0,.175,1)";

const IN_VIEW = 0.7;
const IN_VIEW_ON_SWITCH = 0.25;
const BAR_MARGIN = "0px 0px -140px 0px";
const SWITCH_LEAD_MS = 480;
const SCROLL_LEAD_MS = 120;
const STAGGER_MS = 180;
const RESET_AFTER_MS = 900;

export const hide = (els, opacity = "0") =>
  els.forEach((el) => {
    el.dataset.storyRest ??= el.style.opacity;
    el.style.opacity = opacity;
  });

export const show = (els) =>
  els.forEach((el) => {
    if (el.dataset.storyRest !== undefined) el.style.opacity = el.dataset.storyRest;
  });

export function arrive(el, delay, { from = "translateY(14px)", blur = 5, filter, duration = 700 } = {}) {
  const cs = getComputedStyle(el);
  const rest = cs.transform === "none" ? "" : cs.transform;
  const start = { opacity: 0, transform: `${rest} ${from}`.trim() };
  const end = { opacity: cs.opacity, transform: rest || "none" };
  if (filter || blur) {
    start.filter = filter ?? `blur(${blur}px)`;
    end.filter = "none";
  }
  return el.animate([start, end], { duration, delay, easing: EASE_OUT, fill: "both" });
}

export function light(el, delay, dim = 0.15) {
  const cs = getComputedStyle(el);
  const rest = cs.transform === "none" ? "" : cs.transform;
  const o = Number(cs.opacity);
  return el.animate(
    [
      { opacity: dim, transform: rest || "none", filter: "brightness(1)" },
      { opacity: o, transform: `${rest} scale(1.14)`.trim(), filter: "brightness(1.9)", offset: 0.3 },
      { opacity: o, transform: rest || "none", filter: "none" },
    ],
    { duration: 640, delay, easing: "ease-out", fill: "both" },
  );
}

export function draw(el, delay, dir, duration = 520) {
  const from = dir === "right" ? "inset(0 100% 0 0)" : "inset(0 0 100% 0)";
  return el.animate(
    [
      { clipPath: from, opacity: 1, filter: "brightness(1)", easing: EASE_IN_OUT },
      { clipPath: "inset(0 0 0 0)", opacity: 1, filter: "brightness(2.4)", offset: 0.65, easing: "ease-out" },
      { clipPath: "inset(0 0 0 0)", opacity: 1, filter: "none" },
    ],
    { duration, delay, fill: "both" },
  );
}

export function pop(el, delay) {
  return el.animate(
    [
      { opacity: 0, transform: "scale(.3)", filter: "blur(2px)" },
      { opacity: 1, transform: "scale(1.22)", filter: "none", offset: 0.55 },
      { opacity: 1, transform: "scale(1)", filter: "none" },
    ],
    { duration: 420, delay, easing: "cubic-bezier(.2,.8,.3,1)", fill: "both" },
  );
}

export function spring({ stiffness = 260, damping = 20, mass = 1 } = {}) {
  if (typeof CSS === "undefined" || !CSS.supports("animation-timing-function", "linear(0, 1)")) return { easing: EASE_OUT, duration: 600 };
  const dt = 1 / 120;
  let x = 0;
  let v = 0;
  const pts = [];
  for (let t = 0; t < 3; t += dt) {
    const a = (-stiffness * (x - 1) - damping * v) / mass;
    v += a * dt;
    x += v * dt;
    pts.push(x);
    if (t > 0.1 && Math.abs(x - 1) < 0.001 && Math.abs(v) < 0.01) break;
  }
  const step = Math.max(1, Math.floor(pts.length / 60));
  const samples = pts.filter((_, i) => i % step === 0).map((p) => +p.toFixed(4));
  samples[samples.length - 1] = 1;
  return { easing: `linear(0, ${samples.join(", ")})`, duration: Math.round(pts.length * dt * 1000) };
}

export function travel(el, delay, duration, { reverse = false, easing = "cubic-bezier(.45,0,.2,1)" } = {}) {
  const [a, b] = reverse ? ["100%", "0%"] : ["0%", "100%"];
  return el.animate(
    [
      { offsetDistance: a, opacity: 0 },
      { opacity: 1, offset: 0.12 },
      { opacity: 1, offset: 0.85 },
      { offsetDistance: b, opacity: 0 },
    ],
    { duration, delay, easing, fill: "both" },
  );
}

export function shimmer(el, delay, duration) {
  const mask = "linear-gradient(100deg, #000 35%, rgba(0,0,0,.35) 50%, #000 65%)";
  el.style.setProperty("-webkit-mask-image", mask);
  el.style.setProperty("mask-image", mask);
  el.style.setProperty("-webkit-mask-size", "250% 100%");
  el.style.setProperty("mask-size", "250% 100%");
  const iterations = Math.max(1, Math.round(duration / 1000));
  const a = el.animate({ maskPosition: ["100% 0", "-50% 0"], webkitMaskPosition: ["100% 0", "-50% 0"] }, {
    duration: duration / iterations,
    delay,
    iterations,
    easing: "linear",
  });
  a.finished.then(clearShimmer.bind(null, el), clearShimmer.bind(null, el));
  return a;
}
export function clearShimmer(el) {
  for (const p of ["-webkit-mask-image", "mask-image", "-webkit-mask-size", "mask-size"]) el.style.removeProperty(p);
}

export function breathe(el, delay, duration, beats, low = 0.4, glow = 1.35) {
  const o = Number(getComputedStyle(el).opacity);
  const frames = [{ offset: 0, opacity: o, filter: "brightness(1)" }];
  let last = 0;
  for (const b of beats) {
    const dip = last + (b - last) * 0.45;
    frames.push({ offset: dip, opacity: o * low, filter: `brightness(${1 - (glow - 1) / 2})` });
    frames.push({ offset: b, opacity: o, filter: `brightness(${glow})` });
    last = b;
  }
  frames.push({ offset: 1, opacity: o, filter: "none" });
  return el.animate(frames, { duration, delay, easing: "ease-in-out", fill: "both" });
}

export function flare(el, delay, { scale = 1.08, duration = 520 } = {}) {
  const cs = getComputedStyle(el);
  const rest = cs.transform === "none" ? "" : cs.transform;
  return el.animate(
    [
      { transform: rest || "none", filter: "brightness(1)" },
      { transform: `${rest} scale(${scale})`.trim(), filter: "brightness(1.6)", offset: 0.35 },
      { transform: rest || "none", filter: "none" },
    ],
    { duration, delay, easing: "ease-out" },
  );
}

export function driver(el, delay, duration, easing = "linear") {
  return el.animate({ opacity: [getComputedStyle(el).opacity, getComputedStyle(el).opacity] }, { duration, delay, easing, fill: "both" });
}
export const progressOf = (a) => a.effect?.getComputedTiming().progress ?? (a.playState === "finished" ? 1 : 0);

let queue = [];
let flushTimer = 0;
function enqueue(item) {
  queue.push(item);
  window.clearTimeout(flushTimer);
  flushTimer = window.setTimeout(() => {
    const batch = queue.sort((a, b) => a.slot - b.slot);
    queue = [];
    batch.forEach((it, k) => it.start(k));
  }, 40);
}

export function useStory(root, live, story, slot = 0) {
  const reducedMotion = useReducedMotion();
  const anims = useRef([]);
  const state = useRef("done");
  const resetTimer = useRef(0);
  const echo = useRef([]);
  const echoed = useRef(false);

  const q = (name) => Array.from(root.current?.querySelectorAll(`[data-story="${name}"]`) ?? []);
  const stop = () => {
    anims.current.forEach((a) => a.cancel());
    anims.current = [];
    echo.current.forEach((a) => a.cancel());
    echo.current = [];
  };
  const toIdle = () => {
    stop();
    story.idle(q);
    state.current = "idle";
  };
  const toDone = () => {
    stop();
    story.done(q);
    state.current = "done";
  };
  const liveSince = useRef(-Infinity);
  const wasLive = useRef(live);
  const play = (k) => {
    const sinceSwitch = performance.now() - liveSince.current;
    const lead = Math.max(SCROLL_LEAD_MS, SWITCH_LEAD_MS - sinceSwitch) + k * STAGGER_MS;
    const { anims: list, frame } = story.play(q, lead);
    anims.current = list;
    state.current = "play";
    if (frame) {
      const tick = () => {
        if (state.current !== "play" || anims.current !== list) return;
        frame();
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    Promise.all(list.map((a) => a.finished)).then(() => anims.current === list && toDone(), () => {});
  };

  useLayoutEffect(() => {
    if (!story) return;
    if (reducedMotion) toDone();
    else toIdle();
  }, [story, reducedMotion]);

  useEffect(() => {
    if (!story || reducedMotion) return;
    window.clearTimeout(resetTimer.current);
    const switchedIn = live && !wasLive.current;
    wasLive.current = live;
    if (switchedIn) liveSince.current = performance.now();
    if (!live) {
      resetTimer.current = window.setTimeout(toIdle, RESET_AFTER_MS);
      return;
    }
    if (state.current !== "idle") return;
    const io = new IntersectionObserver(
      ([e]) => {
        const justSwitched = story.eager && performance.now() - liveSince.current < RESET_AFTER_MS;
        if (!e.isIntersecting || e.intersectionRatio < (justSwitched ? IN_VIEW_ON_SWITCH : IN_VIEW)) return;
        io.disconnect();
        enqueue({ slot, start: play });
      },
      { threshold: [IN_VIEW_ON_SWITCH, IN_VIEW], rootMargin: BAR_MARGIN },
    );
    io.observe(root.current);
    return () => io.disconnect();
  }, [story, live, reducedMotion]);

  useEffect(() => {
    const card = root.current?.closest("li");
    if (!story || !card) return;
    const pause = () => anims.current.forEach((a) => a.playState === "running" && a.pause());
    const resume = () => {
      echoed.current = false;
      anims.current.forEach((a) => a.playState === "paused" && a.play());
    };
    const onMove = (e) => {
      if (e.pointerType !== "mouse" || (e.movementX === 0 && e.movementY === 0)) return;
      if (state.current === "play") return pause();
      if (state.current !== "done" || echoed.current || !story.hover || reducedMotion) return;
      if (echo.current.some((a) => a.playState === "running")) return;
      echoed.current = true;
      const list = story.hover(q);
      echo.current = list;
      Promise.all(list.map((a) => a.finished)).then(() => list.forEach((a) => a.cancel()), () => {});
    };
    const onDown = (e) => e.pointerType !== "mouse" && pause();
    const onUp = (e) => e.pointerType !== "mouse" && resume();
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerdown", onDown);
    card.addEventListener("pointerup", onUp);
    card.addEventListener("pointerleave", resume);
    card.addEventListener("pointercancel", resume);
    window.addEventListener("scroll", resume, { passive: true });
    return () => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerdown", onDown);
      card.removeEventListener("pointerup", onUp);
      card.removeEventListener("pointerleave", resume);
      card.removeEventListener("pointercancel", resume);
      window.removeEventListener("scroll", resume);
      window.clearTimeout(resetTimer.current);
      stop();
      echo.current.forEach((a) => a.cancel());
    };
  }, [story, reducedMotion]);
}
