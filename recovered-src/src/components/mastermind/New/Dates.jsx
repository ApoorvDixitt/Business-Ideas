import { useEffect, useState, useContext } from "react";
import { useLocation } from "react-router-dom";
import PropTypes from "prop-types";
import { CurrencyContext } from "../../../context/CurrencyContext";
import {
  getRollingFridaySaturday,
  getMastermindDarkUkSaturday,
  getRollingBootcampFriday,
  formatDateOnly,
} from "../../../utils/dates";
import { convertISTToEST } from "../../../utils/time";

const ENGINEERING_SLUG = "2-day-ai-engineering-mastermind";
const PARTNERSHIP_SLUG = "creator-partnerships";
const DARK_UK_SLUG = "mastermind-dark-uk";
const BOOTCAMP_3DAY_SLUG = "3-day-generative-ai-bootcamp";

const DateTimeDisplay = () => {
  const { pathname } = useLocation();
  const { currency } = useContext(CurrencyContext);
  const [scheduleData, setScheduleData] = useState({
    startDate: "",
    startTime: "",
    duration: "",
  });

  useEffect(() => {
    const slug = (pathname.split("/").filter(Boolean).pop() || "").trim();
    const { friday, saturday } = getRollingFridaySaturday();

    const applySchedule = () => {
      // Engineering page: Friday that rolls at Friday 5 PM
      if (slug === ENGINEERING_SLUG) {
        const engineeringDate = new Date(friday);
        engineeringDate.setHours(19, 0, 0, 0);
        const timeString =
          currency === "USD" ? convertISTToEST("7 PM IST") : "7 PM IST";
        setScheduleData({
          startDate: formatDateOnly(engineeringDate, true),
          startTime: timeString,
          duration: "12 Hours of AI Training",
        });
        return;
      }
      // 3-Day Bootcamp: rolling Friday, rolls every Thursday at 12 PM IST
      if (slug === BOOTCAMP_3DAY_SLUG) {
        setScheduleData({
          startDate: formatDateOnly(getRollingBootcampFriday(), true),
          startTime: "10 AM IST",
          duration: "20 Hours of AI Training",
        });
        return;
      }
      // Partnerships page
      if (slug === PARTNERSHIP_SLUG) {
        const timeString =
          currency === "USD" ? convertISTToEST("10 AM IST") : "10 AM IST";
        setScheduleData({
          startDate: "Every Weekend",
          startTime: timeString,
          duration: "16 Hours of AI Training",
        });
        return;
      }
      // mastermind-dark-uk: next Saturday rolls every Saturday 5:30 PM IST
      if (slug === DARK_UK_SLUG) {
        const ukSaturday = getMastermindDarkUkSaturday();
        const timeString =
          currency === "USD"
            ? convertISTToEST("10 AM IST")
            : "10 AM IST";
        setScheduleData({
          startDate: formatDateOnly(ukSaturday, true),
          startTime: timeString,
          duration: "16 Hours of AI Training",
        });
        return;
      }
      // Default Mastermind: rolling Saturday (Fri 11 PM cutoff, etc.)
      const timeString =
        currency === "USD" ? convertISTToEST("10 AM IST") : "10 AM IST";
      setScheduleData({
        startDate: formatDateOnly(saturday, true),
        startTime: timeString,
        duration: "16 Hours of AI Training",
      });
    };

    applySchedule();

    // Recompute on the clock so dates flip live without refresh
    if (slug === DARK_UK_SLUG || slug === BOOTCAMP_3DAY_SLUG) {
      const id = setInterval(applySchedule, 30_000);
      return () => clearInterval(id);
    }
    return undefined;
  }, [currency, pathname]);

  return (
    <div className="flex flex-wrap md:flex-row gap-4 text-sm mb-6 md:w-[80%] font-fira-sans">
      <div className="flex-1  font-medium">
        <span className="font-normal block text-white/70">Start Date</span>
        <span className="text-white/90">{scheduleData.startDate}</span>
      </div>
      <div className="flex-1  font-medium">
        <span className="font-normal block text-white/70">Start Time</span>
        <span className="text-white/90">{scheduleData.startTime}</span>
      </div>
      <div className="w-full md:flex-1  font-medium">
        <span className="font-normal block text-white/70">Total Duration</span>
        <span className="text-white/90">{scheduleData.duration}</span>
      </div>
    </div>
  );
};

DateTimeDisplay.propTypes = {
  programId: PropTypes.string,
};

export default DateTimeDisplay;
