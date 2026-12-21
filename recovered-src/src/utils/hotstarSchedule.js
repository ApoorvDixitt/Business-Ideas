const THREE_HOUR_FORM = "https://applications.outskill.com/4597/18716";
const MASTERMIND_FORM = "https://applications.outskill.com/1426/18833";

const SWITCH_HOUR = 19; // 7 PM IST

/* ------------------ TIME ------------------ */

const getISTNow = () => {
  const now = new Date();
  return new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
};

/* ------------------ FORMATTERS ------------------ */

const getSuffix = (day) => {
  if (day % 10 === 1 && day !== 11) return "st";
  if (day % 10 === 2 && day !== 12) return "nd";
  if (day % 10 === 3 && day !== 13) return "rd";
  return "th";
};

const formatSingleDate = (date) => {
  const d = date.getDate();
  const month = date.toLocaleString("en-IN", { month: "short" });
  return `${d}${getSuffix(d)} ${month}`;
};

const formatFullDate = (date) => {
  const weekday = date.toLocaleString("en-IN", { weekday: "short" });
  return `${formatSingleDate(date)}, ${weekday}`;
};

/* ------------------ CORE HELPERS ------------------ */

const getRollingWorkshopDate = (nowIST) => {
  const d = new Date(nowIST);
  const day = d.getDay();
  const hour = d.getHours();

  if (hour >= SWITCH_HOUR) {
    if (day === 5) {
      d.setDate(d.getDate() + 2);
    } else {
      d.setDate(d.getDate() + 1);
    }
  } else {
    const yesterday = new Date(d);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayDay = yesterday.getDay();

    if (yesterdayDay === 5) {
      if (day === 6) {
        d.setDate(d.getDate() + 1);
      }
    } else {
      if (day === 0) {
        d.setDate(d.getDate() + 1);
      }
    }
  }

  return d;
};

// always upcoming saturday AFTER today
const getNextSaturday = (nowIST) => {
  const d = new Date(nowIST);
  const day = d.getDay(); // 0 Sun - 6 Sat
  const diff = (6 - day + 7) % 7 || 7;
  d.setDate(d.getDate() + diff);
  return d;
};

/* ------------------ MODE DECIDER ------------------ */

const isThreeHourMode = (nowIST) => {
  const day = nowIST.getDay();
  const hour = nowIST.getHours();

  // Wed 7 PM -> mastermind starts
  if (day === 3 && hour >= SWITCH_HOUR) return false;

  // Thu -> mastermind
  if (day === 4) return false;

  // Fri before 7 PM -> mastermind
  if (day === 5 && hour < SWITCH_HOUR) return false;

  // otherwise 3-hour
  return true;
};

/* ------------------ MAIN FUNCTION ------------------ */

export const getHotstarSchedule = () => {
  const nowIST = getISTNow();

  /* ---------- 3 HOUR WORKSHOP ---------- */
  if (isThreeHourMode(nowIST)) {
    const workshopDate = getRollingWorkshopDate(nowIST);

    return {
      mode: "three_hour",
      formUrl: THREE_HOUR_FORM,

      dateOnly: formatSingleDate(workshopDate),
      timeOnly: "7 PM to 10 PM IST",

      day1Text: `${formatFullDate(workshopDate)} — 7 PM to 10 PM IST`,
      day2Text: null,
    };
  }

  /* ---------- WEEKEND MASTERMIND ---------- */

  const saturday = getNextSaturday(nowIST);
  const sunday = new Date(saturday);
  sunday.setDate(saturday.getDate() + 1);

  return {
    mode: "weekend_mastermind",
    formUrl: MASTERMIND_FORM,

    dateOnly: `${formatSingleDate(saturday)} & ${formatSingleDate(sunday)}`,
    timeOnly: "10 AM to 7 PM IST",

    day1Text: `${formatFullDate(saturday)} — 10 AM to 7 PM IST`,
    day2Text: `${formatFullDate(sunday)} — 10 AM to 7 PM IST`,
  };
};
