import { createContext, useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";

const EngineerWorkshopScheduleContext = createContext({
  scheduleData: [],
  targetDate: null,
  loading: true,
  error: null,
  isProvided: false,
});

function csvToObjects(csv) {
  const csvRows = csv.split("\n");
  const propertyNames = csvRows[0].split(",").map((val) => val.trim());
  const objects = [];

  for (let i = 1; i < csvRows.length; i++) {
    if (csvRows[i].trim() === "") continue;
    const thisObject = {};
    const row = csvRows[i].split(",").map((val) => val.trim());
    for (let j = 0; j < row.length; j++) {
      thisObject[propertyNames[j]] = row[j];
    }
    objects.push(thisObject);
  }
  return objects;
}

export function EngineerWorkshopScheduleProvider({ children }) {
  const [scheduleData, setScheduleData] = useState([]);
  const [targetDate, setTargetDate] = useState(new Date("2026-09-05T13:30:00Z"));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        setLoading(true);
        const isUSAorUK =
          typeof window !== "undefined" &&
          (window.location.pathname.includes("engineer-workshop-usa") ||
            window.location.pathname.includes("engineer-workshop-uk"));

        const sheetURL = isUSAorUK
          ? "https://docs.google.com/spreadsheets/d/e/2PACX-1vQaPhd0f2zWk7mbCdorI_v8-ILZqwiiVRLpK4RQCGR8dNyP9VOq_NbJ91CJ5SKgGJaIdchxWkMoecwg/pub?output=csv"
          : "https://docs.google.com/spreadsheets/d/e/2PACX-1vTLA7gcFeX5LtSTb0l2bCiCccKXgA5xMeCKnXPcVV85RNH3v0z-pZKz5i9IbUVcf4cVTm5lyP4bu-GV/pub?output=csv";

        const response = await fetch(sheetURL);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const csvText = await response.text();
        const sheetObjects = csvToObjects(csvText);

        if (sheetObjects.length > 0) {
          const firstRow = sheetObjects[0];

          // Build scheduleData for hero display (first date = Day 1)
          const schedule = [];
          if (firstRow.Day && firstRow.Date) {
            schedule.push({
              day: firstRow.Day,
              date: firstRow.Date,
              time: `${firstRow.Wday} - ${firstRow.Time}${firstRow.Format} to ${firstRow.Time2}${firstRow.Format2} ${firstRow.Country}`,
              dayOfWeek: firstRow.Wday,
              startTime: firstRow.Time,
              startFormat: firstRow.Format,
              endTime: firstRow.Time2,
              endFormat: firstRow.Format2,
              country: firstRow.Country,
            });
          }
          if (firstRow.Day2 && firstRow.Date2) {
            schedule.push({
              day: firstRow.Day2,
              date: firstRow.Date2,
              time: `${firstRow.Wday2} - ${firstRow.Time3}${firstRow.Format3} to ${firstRow.Time4}${firstRow.Format4} ${firstRow.Country}`,
              dayOfWeek: firstRow.Wday2,
              startTime: firstRow.Time3,
              startFormat: firstRow.Format3,
              endTime: firstRow.Time4,
              endFormat: firstRow.Format4,
              country: firstRow.Country,
            });
          }
          setScheduleData(schedule);

          // Build targetDate from first date (Day 1) for timer countdown
          const dateStr = firstRow.Date;
          const timeStr = firstRow.Time;
          const formatStr = firstRow.Format;
          const country = firstRow.Country;

          let hour = parseInt(timeStr, 10) || 0;
          if (formatStr === "PM" && hour !== 12) hour += 12;
          if (formatStr === "AM" && hour === 12) hour = 0;

          let utcHour, utcMinutes;
          if (country === "EST") {
            utcHour = hour + 5;
            utcMinutes = 0;
          } else {
            utcHour = hour - 5;
            utcMinutes = 30;
          }

          const year = 2026;
          const dateForJs = `${dateStr.replace(/(\d+)(st|nd|rd|th)/, "$1")} ${year}`;
          const tempDate = new Date(dateForJs);
          const newTargetDate = new Date(
            Date.UTC(
              tempDate.getFullYear(),
              tempDate.getMonth(),
              tempDate.getDate(),
              utcHour,
              utcMinutes,
              0
            )
          );
          setTargetDate(newTargetDate);
          setError(null);
        }
      } catch (err) {
        console.error("Error fetching schedule:", err);
        setError("Failed to load schedule data");
        // Use fallback so page still works when fetch fails (CORS, network, etc.)
        setScheduleData([
          { day: "Day 1", date: "29th Aug", time: "Fri - 7PM to 10PM IST" },
          { day: "Day 2", date: "30th Aug", time: "Sat - 10AM to 7PM IST" },
        ]);
        setTargetDate(new Date(Date.UTC(2026, 7, 29, 13, 30, 0))); // 29 Aug 2026 7PM IST
      } finally {
        setLoading(false);
      }
    };

    fetchSchedule();
  }, []);

  return (
    <EngineerWorkshopScheduleContext.Provider
      value={{ scheduleData, targetDate, loading, error, isProvided: true }}
    >
      {children}
    </EngineerWorkshopScheduleContext.Provider>
  );
}

EngineerWorkshopScheduleProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

// eslint-disable-next-line react-refresh/only-export-components -- hook is the standard pattern for context consumers
export function useEngineerWorkshopSchedule() {
  return useContext(EngineerWorkshopScheduleContext);
}
