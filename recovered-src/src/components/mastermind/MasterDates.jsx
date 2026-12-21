import { useEffect, useState } from "react";
import { CalendarDays, Clock } from "lucide-react";
import { useEngineerWorkshopSchedule } from "../../context/EngineerWorkshopScheduleContext";

const Dates = () => {
  const scheduleContext = useEngineerWorkshopSchedule();
  const useSharedSchedule = scheduleContext?.isProvided;

  const [scheduleData, setScheduleData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to convert CSV to objects
  const csvToObjects = (csv) => {
    const csvRows = csv.split("\n");
    const propertyNames = csvSplit(csvRows[0]);
    let objects = [];

    for (let i = 1; i < csvRows.length; i++) {
      if (csvRows[i].trim() === "") continue;

      let thisObject = {};
      let row = csvSplit(csvRows[i]);

      for (let j = 0; j < row.length; j++) {
        thisObject[propertyNames[j]] = row[j];
      }

      objects.push(thisObject);
    }

    return objects;
  };

  // Helper function to split CSV rows
  const csvSplit = (row) => {
    return row.split(",").map((val) => val.trim());
  };

  // Sync from shared context when available
  useEffect(() => {
    if (useSharedSchedule && scheduleContext?.isProvided) {
      setScheduleData(scheduleContext.scheduleData || []);
      setLoading(scheduleContext.loading);
      setError(scheduleContext.error);
    }
  }, [useSharedSchedule, scheduleContext]);

  useEffect(() => {
    if (useSharedSchedule) return;

    // Fetch schedule data from Google Sheets
    const fetchSchedule = async () => {
      try {
        setLoading(true);

        // Check if it's USA or UK page
        const isUSAorUK =
          typeof window !== "undefined" &&
          (window.location.pathname.includes("engineer-workshop-usa") ||
            window.location.pathname.includes("engineer-workshop-uk"));

        const sheetURL = isUSAorUK
          ? "https://docs.google.com/spreadsheets/d/e/2PACX-1vQaPhd0f2zWk7mbCdorI_v8-ILZqwiiVRLpK4RQCGR8dNyP9VOq_NbJ91CJ5SKgGJaIdchxWkMoecwg/pub?output=csv"
          : "https://docs.google.com/spreadsheets/d/e/2PACX-1vTLA7gcFeX5LtSTb0l2bCiCccKXgA5xMeCKnXPcVV85RNH3v0z-pZKz5i9IbUVcf4cVTm5lyP4bu-GV/pub?output=csv";

        const response = await fetch(sheetURL);
        const csvText = await response.text();

        // Process CSV data
        const sheetObjects = csvToObjects(csvText);

        if (sheetObjects.length > 0) {
          const firstRow = sheetObjects[0];
          const schedule = [];

          // Extract Day 1 data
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

          // Extract Day 2 data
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
          setError(null);
        }
      } catch (error) {
        console.error("Error fetching schedule:", error);
        setError("Failed to load schedule data");
      } finally {
        setLoading(false);
      }
    };

    fetchSchedule();
  }, [useSharedSchedule]);

  // Fallback data if Google Sheets fetch fails or no data
  const fallbackData = [
    {
      day: "Day 1",
      date: "29th Aug",
      time: "Fri - 7PM to 10PM IST",
    },
    {
      day: "Day 2",
      date: "30th Aug",
      time: "Sat - 10AM to 7PM IST",
    },
  ];

  const displayData =
    (useSharedSchedule ? scheduleContext?.scheduleData : scheduleData)?.length > 0
      ? (useSharedSchedule ? scheduleContext?.scheduleData : scheduleData) || []
      : fallbackData;
  const displayLoading = useSharedSchedule ? scheduleContext?.loading : loading;
  const displayError = useSharedSchedule ? scheduleContext?.error : error;

  // Show loading state
  if (displayLoading) {
    return (
      <section className="w-full py-2 px-4 text-center">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 md:gap-3 justify-center w-full">
            <div className="border border-black p-2 py-4 flex-1 flex justify-center items-center text-center">
              <div className="text-sm md:text-lg font-mackinac">
                Loading schedule...
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-2 px-4 text-center">
      <div className="max-w-5xl mx-auto">
        <div className="w-full flex items-center justify-center">
          {displayError && (
            <div className="text-red-500 text-sm mb-2">
              {displayError} - Using fallback data
            </div>
          )}
        </div>
        <div className="flex flex-col md:flex-row gap-4 md:gap-3 justify-center w-full">
          {displayData.slice(0, 2).map((item, index) => (
            <div
              key={index}
              className="border border-black p-2 py-4 flex-1 flex justify-center items-center text-center"
            >
              <div className="flex flex-row md:flex-row items-center gap-2 text-sm md:text-lg font-mackinac">
                <div className="flex items-center gap-2">
                  <CalendarDays size={16} className="md:size-6" />
                  <span>
                    {item.day}: {item.date}
                  </span>
                </div>
                <div className="flex items-center gap-1 md:gap-2">
                  <Clock size={16} className="md:size-6" />
                  <span>{item.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Dates;
