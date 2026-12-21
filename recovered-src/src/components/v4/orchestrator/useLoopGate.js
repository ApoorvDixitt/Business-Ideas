import { useEffect, useState } from "react";
import { useReducedMotion } from "../../../hooks/useReducedMotion";

/**
 * Gate for looping motion (drifting, pulsing). True only while the element is on screen,
 * not hovered by a fine pointer (or pressed on touch), and reduced motion is off.
 */
export function useLoopGate(ref) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const enter = (e) => e.pointerType === "mouse" && fine.matches && setHeld(true);
    const leave = () => setHeld(false);
    const down = (e) => e.pointerType !== "mouse" && setHeld(true);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", leave);
    el.addEventListener("pointercancel", leave);
    return () => {
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointerup", leave);
      el.removeEventListener("pointercancel", leave);
    };
  }, [ref]);

  return visible && !held && !reduced;
}
