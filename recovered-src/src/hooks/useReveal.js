import { useEffect, useRef } from "react";
import { useReducedMotion } from "./useReducedMotion";

const SETTLE_MS = 900;

export function useReveal({ order, onReveal, threshold = 0.2 } = {}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const onRevealRef = useRef(onReveal);
  useEffect(() => { onRevealRef.current = onReveal; });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion) {
      el.dataset.reveal = "done";
      return;
    }
    if (el.dataset.reveal === "done") return;

    let last = 0;
    Array.from(el.children).forEach((child, i) => {
      const slot = order ? order(i) : i;
      last = Math.max(last, slot);
      child.style.setProperty("--i", String(slot));
    });

    let timer = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      el.dataset.reveal = "in";
      onRevealRef.current?.();
      const step = parseFloat(getComputedStyle(el).getPropertyValue("--reveal-step")) || 70;
      timer = window.setTimeout(() => (el.dataset.reveal = "done"), last * step + SETTLE_MS);
    }, { threshold });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, [reducedMotion, order, threshold]);

  return ref;
}
