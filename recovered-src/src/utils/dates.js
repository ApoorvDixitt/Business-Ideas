// src/utils/dates.js
const IST_TZ = "Asia/Kolkata";

/**
 * Returns "Month Year" string from any Date or parseable date value.
 * e.g. cohortStartMonth(new Date(2026, 11, 7)) → "December 2026"
 */
export function cohortStartMonth(date) {
  return new Date(date).toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

/** Returns the current month + year as "Month Year" (auto-updates each month). */
export function currentCohortMonth() {
  return new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

/** Returns the next month + year as "Month Year" (auto-updates each month). */
export function nextCohortMonth() {
  const d = new Date();
  d.setMonth(d.getMonth() + 1);
  return d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

/** Returns the next month and year as "Mon YYYY" (e.g. "Apr 2026"). Always one month ahead of current date. */
export function getNextMonthStartDate() {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const monthName = next.toLocaleString("en-US", { month: "short" });
  return `${monthName} ${next.getFullYear()}`;
}

// Upcoming Friday/Saturday with cutoffs:
// - Friday ≥ 5:00 PM IST → Friday rolls to next week
// - Saturday already passed or Friday ≥ 11:00 PM IST → Saturday rolls to next week
export function getRollingFridaySaturday() {
  const now = new Date();
  const istString = now.toLocaleString("en-US", { timeZone: IST_TZ });
  const istNow = new Date(istString);

  const upcoming = (base, weekday) => {
    const d = new Date(base);
    const diff = (weekday - d.getDay() + 7) % 7; // 0=Sun ... 6=Sat
    d.setDate(d.getDate() + diff);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  let friday = upcoming(istNow, 5);
  let saturday = upcoming(istNow, 6);

  const cutoffFri5pm = new Date(friday);
  cutoffFri5pm.setHours(17, 0, 0, 0);
  const cutoffFri11pm = new Date(friday);
  cutoffFri11pm.setHours(23, 0, 0, 0);

  // Roll Friday to next week if it's Friday after 5 PM IST
  if (istNow.getDay() === 5 && istNow >= cutoffFri5pm) {
    friday.setDate(friday.getDate() + 7);
  }

  // Roll Saturday to next week if:
  // 1. It's Friday after 11 PM IST, OR
  // 2. It's Saturday and any time has passed (day 6), OR
  // 3. It's Sunday or later (day 0-4)
  if (
    (istNow.getDay() === 5 && istNow >= cutoffFri11pm) ||
    istNow.getDay() === 6 ||
    istNow.getDay() === 0 ||
    istNow.getDay() < 5
  ) {
    // If Saturday hasn't been calculated as "this week's Saturday", roll forward
    if (saturday <= istNow) {
      saturday.setDate(saturday.getDate() + 7);
    }
  }

  return { friday, saturday };
}

/**
 * mastermind-dark-uk only: Start Date is the upcoming Saturday, unless it is
 * Saturday ≥ 5:30 PM IST — then it is the following Saturday.
 */
export function getMastermindDarkUkSaturday(now = new Date()) {
  const istString = now.toLocaleString("en-US", { timeZone: IST_TZ });
  const istNow = new Date(istString);

  const upcoming = (base, weekday) => {
    const d = new Date(base);
    const diff = (weekday - d.getDay() + 7) % 7;
    d.setDate(d.getDate() + diff);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  let saturday = upcoming(istNow, 6);

  const saturdayCutoff530 = new Date(saturday);
  saturdayCutoff530.setHours(17, 30, 0, 0);

  if (istNow.getDay() === 6 && istNow >= saturdayCutoff530) {
    saturday.setDate(saturday.getDate() + 7);
  }

  return saturday;
}

export function formatEventDay(date, startHour = 10, endHour = 19) {
  const dayPart = date.toLocaleDateString("en-GB", {
    timeZone: IST_TZ,
    day: "2-digit",
    month: "short",
  });

  const start = new Date(date);
  start.setHours(startHour, 0, 0, 0);
  const end = new Date(date);
  end.setHours(endHour, 0, 0, 0);

  const timeFmt = new Intl.DateTimeFormat("en-US", {
    timeZone: IST_TZ,
    hour: "numeric",
    hour12: true,
  });

  return `${dayPart}, ${timeFmt.format(start)} – ${timeFmt.format(end)} IST`;
}

/**
 * Bootcamp: upcoming Friday, rolls to the FOLLOWING Friday every Thursday at 12:00 PM IST.
 */
export function getRollingBootcampFriday(now = new Date()) {
  const istString = now.toLocaleString("en-US", { timeZone: IST_TZ });
  const istNow = new Date(istString);

  const upcoming = (base, weekday) => {
    const d = new Date(base);
    const diff = (weekday - d.getDay() + 7) % 7;
    d.setDate(d.getDate() + diff);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  let friday = upcoming(istNow, 5);

  // Roll to next Friday on Thursday ≥ 12:00 PM IST
  if (istNow.getDay() === 4) {
    const noon = new Date(istNow);
    noon.setHours(12, 0, 0, 0);
    if (istNow >= noon) {
      friday.setDate(friday.getDate() + 7);
    }
  }

  return friday;
}

/**
 * Returns the upcoming Saturday date in IST.
 * Rolls to the FOLLOWING Saturday once it's Saturday ≥ 10:00 AM IST
 * (the bootcamp session has started).
 */
export function getBootcampSaturday(now = new Date()) {
  const istString = now.toLocaleString("en-US", { timeZone: IST_TZ });
  const istNow = new Date(istString);

  const diff = (6 - istNow.getDay() + 7) % 7; // days until Saturday (0 if today is Saturday)
  const saturday = new Date(istNow);
  saturday.setDate(saturday.getDate() + diff);
  saturday.setHours(0, 0, 0, 0);

  // If today is Saturday and it's already 10 AM or later → show next Saturday
  if (istNow.getDay() === 6) {
    const cutoff = new Date(istNow);
    cutoff.setHours(10, 0, 0, 0);
    if (istNow >= cutoff) {
      saturday.setDate(saturday.getDate() + 7);
    }
  }

  return saturday;
}

/** Formats a Date as "7th Nov" (no time) for the 3-day bootcamp pages. */
export function formatBootcampDate(date) {
  const day = parseInt(
    date.toLocaleDateString("en-GB", { timeZone: IST_TZ, day: "numeric" }),
    10,
  );
  const month = date.toLocaleDateString("en-GB", { timeZone: IST_TZ, month: "short" });
  const v = day % 100;
  const suffix = v >= 11 && v <= 13 ? "th" : ["th", "st", "nd", "rd"][day % 10] ?? "th";
  return `${day}${suffix} ${month}`;
}

/** Formats a Date as "7th Nov, 10 AM IST" for the 3-day bootcamp pages. */
export function formatBootcampSaturday(date) {
  return `${formatBootcampDate(date)}, 10 AM IST`;
}

// Helper to get just "24 Oct" or "24 Oct, 2025" in IST
export function formatDateOnly(date, withYear = false) {
  return date.toLocaleDateString("en-GB", {
    timeZone: IST_TZ,
    day: "2-digit",
    month: "short",
    ...(withYear ? { year: "numeric" } : {}),
  });
}
