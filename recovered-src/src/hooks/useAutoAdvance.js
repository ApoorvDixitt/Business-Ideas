import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Auto-advancing index with a 0–1 progress value for loaders.
 * Pause on hover built in — spread hoverProps or call setPaused directly.
 * With prefers-reduced-motion: never auto-advances (click-only).
 */
export function useAutoAdvance({
  count,
  durationMs,
  isReady,
  initialIndex = 0,
  wrap = true,
  trackProgress = true,
}) {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(initialIndex);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);

  const startRef = useRef(null);
  const elapsedRef = useRef(0);
  const indexRef = useRef(initialIndex);
  const pausedRef = useRef(false);
  const isReadyRef = useRef(isReady);

  useEffect(() => { indexRef.current = index; }, [index]);
  useEffect(() => { pausedRef.current = paused; }, [paused]);
  useEffect(() => { isReadyRef.current = isReady; });

  const goTo = useCallback(
    (next) => {
      setIndex(wrap ? ((next % count) + count) % count : next);
      setProgress(0);
      elapsedRef.current = 0;
      startRef.current = null;
    },
    [count, wrap],
  );

  const next = useCallback(() => goTo(indexRef.current + 1), [goTo]);
  const prev = useCallback(() => goTo(indexRef.current - 1), [goTo]);

  useEffect(() => {
    if (reducedMotion) return;
    let raf = 0;
    const tick = (now) => {
      if (pausedRef.current) {
        startRef.current = null;
        raf = requestAnimationFrame(tick);
        return;
      }
      if (startRef.current === null) startRef.current = now - elapsedRef.current;
      const elapsed = now - startRef.current;
      elapsedRef.current = elapsed;
      const raw = Math.min(1, elapsed / durationMs);
      if (raw >= 1) {
        const nextIndex = wrap ? (indexRef.current + 1) % count : indexRef.current + 1;
        if (isReadyRef.current?.(nextIndex) ?? true) goTo(nextIndex);
        else if (trackProgress) setProgress(1);
      } else if (trackProgress) {
        setProgress(raw);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [goTo, count, durationMs, reducedMotion, wrap, trackProgress]);

  const hoverProps = {
    onPointerEnter: () => setPaused(true),
    onPointerLeave: () => setPaused(false),
  };

  return { index, progress, paused, setPaused, goTo, next, prev, hoverProps, reducedMotion };
}
