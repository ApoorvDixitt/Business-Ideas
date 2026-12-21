import { getBootcampSaturday, formatBootcampDate } from "../../utils/dates";

export const stickyCta = {
  title: "Gen AI Training",
  cta: { label: "Join the free Training", href: "https://applications.outskill.com/4990/24241" },
  price: { was: "₹24,999", now: "Free", wasLabel: "Usual price" },
  startDate: formatBootcampDate(getBootcampSaturday()),
  startTime: "10 AM IST",
  starts: (date, time) => `Starts ${date} · ${time}`,
  mobile: {
    title: "Gen AI Training",
    cta: { label: "Join Free Training", href: "https://applications.outskill.com/4990/24241" },
    starts: (date, time) => `${date} · ${time}`,
  },
};
