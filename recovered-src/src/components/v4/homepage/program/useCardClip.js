import { useEffect } from "react";
import { useReducedMotion } from "../../../../hooks/useReducedMotion";

// A Non-coding card whose still comes alive: its clip (the art's "clip" layer, a Gumlet player)
// plays in place of the still while a mouse is on the card (from its first real move). On touch there's
// no hover, so it plays when the card is well in view and hands back to the
// still when it leaves. The handover is CSS (index.css,
// [data-clip]): a transition, so a quick in-and-out reverses smoothly from wherever it is.

const IN_VIEW = 0.7;
const BAR_MARGIN = "0px 0px -140px 0px";
const HANDBACK_MS = 400;

export function useCardClip(root, live, enabled) {
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const art = root.current;
    const card = art?.closest("li");
    const frame = art?.querySelector('[data-story="clip"] iframe');
    if (!enabled || !live || reducedMotion || !art || !card || !frame) return;
    if (navigator.connection?.saveData) return;
    const hover = matchMedia("(hover: hover) and (pointer: fine)").matches;

    let wanted = false;
    let handback = 0;
    let retry = 0;
    let ready = false;
    // The player starts playing when it loads, so it's loaded on demand and
    // unloaded on the way out: the next hover plays it from the start.
    const load = () => {
      if (frame.getAttribute("src")) return;
      ready = false;
      frame.src = frame.dataset.src;
    };
    const unload = () => {
      frame.removeAttribute("src");
      ready = false;
    };
    frame.addEventListener("load", () => {
      if (!frame.getAttribute("src")) return;
      ready = true;
      if (wanted) reveal();
    });
    const storyRunning = () =>
      art.getAnimations({ subtree: true }).some((a) => !(a instanceof CSSTransition) && a.playState !== "finished");

    const on = () => {
      wanted = true;
      load();
      window.clearTimeout(retry);
      if (storyRunning()) {
        retry = window.setTimeout(() => wanted && on(), 300);
        return;
      }
      window.clearTimeout(handback);
      if (art.dataset.clip === "on") return;
      if (ready) reveal();
    };
    const reveal = () => {
      if (!wanted || !ready) return;
      if (!art.dataset.clip) {
        art.dataset.clip = "off";
        void art.offsetWidth;
      }
      art.dataset.clip = "on";
    };
    const off = () => {
      wanted = false;
      window.clearTimeout(retry);
      if (art.dataset.clip !== "on") {
        if (!art.dataset.clip) unload();
        return;
      }
      art.dataset.clip = "off";
      handback = window.setTimeout(() => {
        unload();
        delete art.dataset.clip;
      }, HANDBACK_MS);
    };


    const cleanups = [];
    const listen = (el, type, fn) => {
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };
    let view;
    if (hover) {
      listen(card, "pointermove", (e) => {
        if (e.pointerType === "mouse" && !wanted && (e.movementX !== 0 || e.movementY !== 0)) on();
      });
      listen(card, "pointerleave", (e) => e.pointerType === "mouse" && off());
    } else {
      view = new IntersectionObserver(([e]) => (e.isIntersecting && e.intersectionRatio >= IN_VIEW ? on() : off()), {
        threshold: [0, IN_VIEW],
        rootMargin: BAR_MARGIN,
      });
      view.observe(card);
    }

    return () => {
      view?.disconnect();
      cleanups.forEach((f) => f());
      window.clearTimeout(handback);
      window.clearTimeout(retry);
      unload();
      delete art.dataset.clip;
    };
  }, [live, enabled, reducedMotion]);
}
