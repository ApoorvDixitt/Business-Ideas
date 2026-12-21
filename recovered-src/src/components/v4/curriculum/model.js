import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { formatShortClock } from "../../../lib/v4/timeline";

export const isLevelMode = (c) => "mode" in c && c.mode === "level";

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/**
 * One flat list of units for the tab bar, whatever the program shape.
 * Day mode (accelerators): a unit per day, grouped by week, one list of bullets, a time line.
 * Level mode (fellowships): a unit per month/level, no groups, "learn" + numbered "assignments" lists.
 */
export function buildUnits(c) {
  if (c.units) return { unitName: c.unitName, groups: c.groups, units: c.units };
  if (isLevelMode(c)) {
    const unitName = c.labels.level;
    const units = c.levels.map((l, i) => ({
      tab: l.label.replace(unitName, "").trim(),
      open: l.label,
      aria: `${l.label}, ${l.title}`,
      group: 0,
      bg: i,
      time: "",
      title: l.title,
      desc: l.desc,
      tools: l.tools,
      lists: [
        { label: c.labels.learn, items: l.bullets },
        { label: c.labels.assignments, num: true, items: l.assignments ?? [] },
      ],
    }));
    return { unitName, groups: null, units };
  }
  const unitName = c.labels.day;
  const units = c.days.map((d, i) => {
    const slot = c.slots[d.slot];
    const open = `${unitName} ${i + 1}`;
    const time = `${slot.range} ${c.labels.timezone} • ${slot.hours}`;
    return {
      tab: String(i + 1),
      open,
      aria: `${open}, ${d.title}, ${time}`,
      group: c.weeks.reduce((w, wk, k) => (i >= wk.first ? k : w), 0),
      bg: i,
      time,
      title: d.title,
      desc: d.desc,
      tools: d.tools,
      lists: [{ items: d.bullets }],
    };
  });
  return { unitName, groups: c.weeks.map((w) => w.label), units };
}

const clock = (t) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

/** Homepage weekend program (days of sessions) in the shape the card renders. Each session has its own image. */
export function buildSessionContent(program) {
  const { ui } = program;
  const picked = program.days.flatMap((day, g) => program.sessions.filter((s) => s.day === day.id).map((s) => ({ s, g })));
  const units = picked.map(({ s, g }, i) => {
    const a = clock(s.time.start);
    const b = clock(s.time.end);
    const range = `${formatShortClock(a)} - ${formatShortClock(b)} ${ui.timezone}`;
    const open = ui.sessionLabel(i + 1);
    return {
      tab: String(i + 1),
      open,
      aria: `${open}, ${s.title}, ${range}`,
      group: g,
      bg: i,
      time: `${range} • ${ui.length.sessionShort(b - a)}`,
      title: s.title,
      desc: s.description,
      tools: [],
      lists: [{ items: s.bullets }],
    };
  });
  const img = (key) => picked.map(({ s }) => s.images[0][key]);
  return {
    unitName: "Session",
    groups: program.days.map((d) => d.label),
    units,
    logos: {},
    labels: { tools: "Tools" },
    backgrounds: { desktop: img("src"), mobile: img("mobile") },
  };
}

/**
 * Unit content swap: out 130ms, content changes at 120ms, in 300ms staggered 35ms.
 * Elements marked data-swap inside rootRef animate.
 */
export function useDaySwap(rootRef, target) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(target);
  const [swaps, setSwaps] = useState(0);
  const prev = useRef(target);
  const dir = useRef(1);
  const animateIn = useRef(false);

  useEffect(() => {
    if (target === prev.current) return;
    const d = target > prev.current ? 1 : -1;
    prev.current = target;
    if (reduced) { setShown(target); return; }
    const root = rootRef.current;
    const oy = d > 0 ? -6 : 6;
    root?.querySelectorAll("[data-swap]").forEach((el) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate(
        [{ opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
         { opacity: 0, transform: `translateY(${oy}px)`, filter: "blur(2px)" }],
        { duration: 130, easing: "ease", fill: "forwards" },
      );
    });
    const id = setTimeout(() => {
      dir.current = d;
      animateIn.current = true;
      setShown(target);
      setSwaps((k) => k + 1);
    }, 120);
    return () => clearTimeout(id);
  }, [target, reduced, rootRef]);

  useLayoutEffect(() => {
    if (!animateIn.current) return;
    animateIn.current = false;
    const iy = dir.current > 0 ? 10 : -10;
    rootRef.current?.querySelectorAll("[data-swap]").forEach((el, i) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate(
        [{ opacity: 0, transform: `translateY(${iy}px)`, filter: "blur(4px)" },
         { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" }],
        { duration: 300, delay: Math.min(i, 9) * 35, easing: "cubic-bezier(0.23,1,0.32,1)", fill: "backwards" },
      );
    });
  }, [swaps, rootRef]);

  return shown;
}
