import { useEffect, useState } from "react";
import CodingPopup from "./PopupForm";
import { useEngineerWorkshopSchedule } from "../../../context/EngineerWorkshopScheduleContext";
import { getUTMParams } from "../../../context/UTM";

const StaticAIEngineeringTimer = () => {
  const scheduleContext = useEngineerWorkshopSchedule();
  const useSharedSchedule = scheduleContext?.isProvided;

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
  });

  const [basePaymentLink, setBasePaymentLink] = useState(
    "https://applications.growthschool.io/2021/13818"
  );
  const [finalPaymentLink, setFinalPaymentLink] = useState(
    "https://applications.growthschool.io/2021/13818"
  );
  const [targetDate, setTargetDate] = useState(
    new Date("2025-09-05T13:30:00Z")
  );
  const [showPopup, setShowPopup] = useState(false);
  const [isV3, setIsV3] = useState(false);

  // Use targetDate from shared context (hero section) when available
  const effectiveTargetDate = useSharedSchedule && scheduleContext?.targetDate
    ? scheduleContext.targetDate
    : targetDate;

  // Function to convert CSV to objects
  const csvToObjects = (csv) => {
    const csvRows = csv.split("\n");
    const propertyNames = csvRows[0].split(",").map((val) => val.trim());
    let objects = [];

    for (let i = 1; i < csvRows.length; i++) {
      if (csvRows[i].trim() === "") continue;

      let thisObject = {};
      let row = csvRows[i].split(",").map((val) => val.trim());

      for (let j = 0; j < row.length; j++) {
        thisObject[propertyNames[j]] = row[j];
      }

      objects.push(thisObject);
    }

    return objects;
  };

  const handleCtaClick = (e) => {
    if (isV3) {
      e.preventDefault();
      setShowPopup(true);
    }
  };

  useEffect(() => {
    if (useSharedSchedule) return;

    const fetchSchedule = async () => {
      try {
        const isUSAorUK =
          typeof window !== "undefined" &&
          (window.location.pathname.includes("engineer-workshop-usa") ||
            window.location.pathname.includes("engineer-workshop-uk"));

        const sheetURL = isUSAorUK
          ? "https://docs.google.com/spreadsheets/d/e/2PACX-1vQaPhd0f2zWk7mbCdorI_v8-ILZqwiiVRLpK4RQCGR8dNyP9VOq_NbJ91CJ5SKgGJaIdchxWkMoecwg/pub?output=csv"
          : "https://docs.google.com/spreadsheets/d/e/2PACX-1vTLA7gcFeX5LtSTb0l2bCiCccKXgA5xMeCKnXPcVV85RNH3v0z-pZKz5i9IbUVcf4cVTm5lyP4bu-GV/pub?output=csv";

        const response = await fetch(sheetURL);
        const csvText = await response.text();
        const sheetObjects = csvToObjects(csvText);

        if (sheetObjects.length > 0) {
          const data = sheetObjects[0];
          const dateStr = data.Date;
          const timeStr = data.Time;
          const formatStr = data.Format;
          const country = data.Country;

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

          const dateForJs = `${dateStr.replace(/(\d+)(st|nd|rd|th)/, "$1")} 2025`;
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
        }
      } catch (error) {
        console.error("Error fetching schedule:", error);
      }
    };

    fetchSchedule();
  }, [useSharedSchedule]);

  // Effect to set base payment link based on URL
  useEffect(() => {
    if (typeof window !== "undefined") {
      const currentUrl = window.location.href;

      if (currentUrl.includes("engineer-workshop-v3")) {
        setBasePaymentLink("https://applications.outskill.com/2021/14081");
        setIsV3(false); // No popup for v3, direct CTA link
      } else if (currentUrl.includes("engineer-workshop-v4")) {
        setBasePaymentLink("https://applications.outskill.com/2021/13586");
      } else if (currentUrl.includes("engineer-workshop-v5")) {
        setBasePaymentLink("https://applications.outskill.com/2021/13587");
      } else if (currentUrl.includes("engineer-workshop-gpay")) {
        setBasePaymentLink("https://applications.outskill.com/2021/13586");
        setIsV3(true);
      } else if (currentUrl.includes("engineer-workshop-zomato")) {
        setBasePaymentLink("https://applications.outskill.com/2021/16226");
        setIsV3(true);
      } else if (currentUrl.includes("engineer-workshop-swiggy")) {
        setBasePaymentLink("https://applications.outskill.com/2021/16292");
        setIsV3(true);
      } else if (currentUrl.includes("engineer-workshop-zepto")) {
        setBasePaymentLink("https://applications.outskill.com/2021/16293");
        setIsV3(true);
      } else if (currentUrl.includes("engineer-workshop-blinkit")) {
        setBasePaymentLink("https://applications.outskill.com/2021/16361");
        setIsV3(true);
      } else if (currentUrl.includes("engineer-workshop-usa")) {
        setBasePaymentLink("https://applications.outskill.com/2021/17414");
        setIsV3(true);
      } else if (currentUrl.includes("engineer-workshop-uk")) {
        setBasePaymentLink("https://applications.outskill.com/2021/17513");
        setIsV3(true);
      } else if (currentUrl.includes("engineer-workshop-quora")) {
        setBasePaymentLink("https://applications.growthschool.io/2021/17711");
        setIsV3(true);
      } else {
        setBasePaymentLink("https://applications.growthschool.io/2021/13818");
      }
    }
  }, []);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const flyyUtmReferrer = urlParams.get("flyy_utm_referrer");
    const utmParams = getUTMParams();

    let finalLink = basePaymentLink;

    if (utmParams) {
      finalLink += (basePaymentLink.includes("?") ? "&" : "?") + utmParams.substring(1);
    }

    if (flyyUtmReferrer) {
      const separator = finalLink.includes("?") ? "&" : "?";
      finalLink += `${separator}flyy_utm_referrer=${encodeURIComponent(flyyUtmReferrer)}`;
    }

    setFinalPaymentLink(finalLink);
  }, [basePaymentLink]);

  useEffect(() => {
    const updateTimeLeft = () => {
      const now = new Date();
      const difference = effectiveTargetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);

        setTimeLeft({ days, hours, minutes });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0 });
      }
    };

    updateTimeLeft();
    const timer = setInterval(updateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [effectiveTargetDate]);

  return (
    <div
      className="w-full py-10 sm:py-20 flex items-center justify-center"
      style={{
        backgroundImage: "url('/dot.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full sm:w-4/5 p-10 flex flex-col sm:flex-row items-center justify-between bg-cover bg-center bg-[url('/timebg.svg')] md:bg-[url('/time.svg')]">
        <div className="text-white w-full sm:w-1/2 md:text-center sm:text-left mb-6 sm:mb-0">
          <h2 className="text-[28px] sm:text-[42px] font-medium font-mackinac leading-tight mb-4">
            Join the Free AI <br />
            Engineering MasterMind <br />
            Challenge
          </h2>
        </div>

        <div className="text-center w-full sm:w-1/2 flex flex-col items-center">
          <p className="text-lg sm:text-xl font-figtree font-normal text-gray-300 mb-4">
            Workshop Starts In
          </p>
          <div className="flex justify-center items-center space-x-4 text-white mb-4">
            <div className="flex flex-col items-center">
              <span className="text-[28px] sm:text-[36px] font-medium font-figtree">
                {timeLeft.days}
              </span>
              <span className="text-sm sm:text-base font-medium">DAYS</span>
            </div>
            <span className="text-[28px] sm:text-[36px] font-bold">:</span>
            <div className="flex flex-col items-center">
              <span className="text-[28px] sm:text-[36px] font-medium font-figtree">
                {timeLeft.hours}
              </span>
              <span className="text-sm sm:text-base font-medium">HOURS</span>
            </div>
            <span className="text-[28px] sm:text-[36px] font-bold">:</span>
            <div className="flex flex-col items-center">
              <span className="text-[28px] sm:text-[36px] font-medium font-figtree">
                {timeLeft.minutes}
              </span>
              <span className="text-sm sm:text-base font-medium">MINS</span>
            </div>
          </div>
          <a
            href={finalPaymentLink}
            onClick={handleCtaClick}
            className="bg-[#F1FE06] text-black px-6 py-3 font-medium text-base sm:text-lg w-[100%] sm:w-[50%] text-center block border border-black"
          >
            Grab Your Spot For Free
          </a>
        </div>
      </div>
      {showPopup && isV3 && <CodingPopup />}
    </div>
  );
};

export default StaticAIEngineeringTimer;
