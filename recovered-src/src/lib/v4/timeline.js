// Time model for the curriculum player. 1 unit = 1 minute.
// Between days sits an overnight gap of fixed width.

export const OVERNIGHT_UNITS = 60;
export const TICK_UNITS = 15;

const parseClock = (time) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

export function formatClock(minutes) {
  const m = Math.round(minutes);
  const h = Math.floor(m / 60) % 24;
  return `${h % 12 || 12}:${String(m % 60).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

export function formatShortClock(minutes) {
  const m = Math.round(minutes);
  const h = Math.floor(m / 60) % 24;
  const mm = m % 60;
  return `${h % 12 || 12}${mm ? `:${String(mm).padStart(2, "0")}` : ""} ${h >= 12 ? "PM" : "AM"}`;
}

export function buildTimeline(program) {
  const days = [];
  const sessions = [];
  const segments = [];

  program.days.forEach((day, dayIndex) => {
    const items = [
      ...program.sessions
        .filter((s) => s.day === day.id)
        .map((session) => ({ kind: "session", start: session.time.start, end: session.time.end, session })),
      ...program.breaks
        .filter((b) => b.day === day.id)
        .map((b) => ({ kind: "break", start: b.time.start, end: b.time.end })),
    ].sort((a, b) => parseClock(a.start) - parseClock(b.start));

    const startClock = parseClock(items[0].start);
    const endClock = Math.max(...items.map((it) => parseClock(it.end)));
    const prev = days[dayIndex - 1];
    const start = prev ? prev.end + OVERNIGHT_UNITS : 0;

    const daySegments = items.map((item, i) => {
      const segStart = start + parseClock(item.start) - startClock;
      const segEnd = start + parseClock(item.end) - startClock;
      const clockRange = `${formatShortClock(parseClock(item.start))} - ${formatShortClock(parseClock(item.end))}`;
      let sessionIndex = null;
      if (item.kind === "session") {
        sessionIndex = sessions.length;
        sessions.push({
          index: sessionIndex,
          id: item.session.id,
          number: sessionIndex + 1,
          dayIndex,
          dayLabel: day.label,
          start: segStart,
          end: segEnd,
          minutes: segEnd - segStart,
          timeRange: `${clockRange} ${program.ui.timezone}`,
          clockRange,
          title: item.session.title,
          description: item.session.description,
          bullets: item.session.bullets,
          images: item.session.images,
          mobileImage: item.session.images[0]?.mobile ?? "",
        });
      }
      return {
        id: `${dayIndex}-${i}`,
        kind: item.kind,
        dayIndex,
        start: segStart,
        end: segEnd,
        sessionIndex,
        name: item.kind === "break" ? item.name : undefined,
        clockRange,
      };
    });

    segments.push(...daySegments);
    days.push({
      index: dayIndex,
      label: day.label,
      start,
      end: start + endClock - startClock,
      startClock,
      beginsAt: prev ? prev.end + OVERNIGHT_UNITS / 2 : 0,
      firstSessionIndex: daySegments.find((s) => s.sessionIndex !== null)?.sessionIndex ?? 0,
      segments: daySegments,
      bounds: [...new Set(daySegments.flatMap((s) => [s.start, s.end]))].sort((a, b) => a - b),
    });
  });

  const stops = [...sessions.map((s) => s.start), sessions[sessions.length - 1].end];
  return { days, sessions, segments, stops };
}

export function inGap(timeline, u) {
  return timeline.days.some((day, i) => {
    const next = timeline.days[i + 1];
    return next !== undefined && u > day.end + 0.5 && u < next.start - 0.5;
  });
}

export function inGapTight(timeline, u) {
  return timeline.days.some((day, i) => {
    const next = timeline.days[i + 1];
    return next !== undefined && u > day.end + 0.5 && u < next.start - 0.01;
  });
}

export function breakAt(timeline, u) {
  return timeline.segments.find((s) => s.kind === "break" && u > s.start + 0.5 && u < s.end - 0.5);
}

export function breakAtTight(timeline, u) {
  return timeline.segments.find((s) => s.kind === "break" && u > s.start + 0.5 && u < s.end - 0.01);
}

export function dayAt(timeline, u) {
  let index = 0;
  timeline.days.forEach((day) => {
    if (u >= day.beginsAt) index = day.index;
  });
  return index;
}

export function sessionAt(timeline, u) {
  let index = 0;
  timeline.sessions.forEach((s) => {
    if (u >= s.start - 0.01) index = s.index;
  });
  return index;
}

export function nextDayAfter(timeline, u) {
  return timeline.days.find((day) => day.start > u) ?? timeline.days[timeline.days.length - 1];
}

export function clockAt(timeline, u) {
  const day = timeline.days.find((d) => u <= d.end) ?? timeline.days[timeline.days.length - 1];
  return day.startClock + (u - day.start);
}

const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const stepEase = (t) => {
  const dwell = 0.4;
  const dwellShare = 0.15;
  return t < dwell
    ? (t / dwell) * dwellShare
    : dwellShare + (1 - dwellShare) * easeInOutCubic((t - dwell) / (1 - dwell));
};

export function mapProgress(stops, progress) {
  const steps = stops.length - 1;
  const f = Math.min(1, Math.max(0, progress)) * steps;
  const i = Math.min(steps - 1, Math.floor(f));
  return stops[i] + (stops[i + 1] - stops[i]) * stepEase(f - i);
}
