import { useEffect, useState } from "react";
import { client } from "../../../lib/sanity";
const StaticAIEngineeringTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
  });

  const [paymentLink, setPaymentLink] = useState("https://applications.growthschool.io/2021/13818");
  const [targetDate, setTargetDate] = useState(new Date("2025-09-05T05:30:00Z"));

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const query = `*[_type == "programSchedule" && programId == "5"][0]`;
        const result = await client.fetch(query);
        
        if (result?.day1Date && result?.day1Time) {
          const dateStr = result.day1Date;
          const timeStr = result.day1Time;
          
          const dateMatch = dateStr.match(/(\d+)(?:st|nd|rd|th)?\s+(\w+)/);
          const timeMatch = timeStr.match(/(\d+)(?:AM|PM)/i);
          
          if (dateMatch && timeMatch) {
            const day = parseInt(dateMatch[1]);
            const monthName = dateMatch[2];
            let hour = parseInt(timeMatch[1]);
            
            if (timeStr.includes('PM') && hour !== 12) hour += 12;
            if (timeStr.includes('AM') && hour === 12) hour = 0;
            
            const months = {
              'January': 0, 'February': 1, 'March': 2, 'April': 3,
              'May': 4, 'June': 5, 'July': 6, 'August': 7,
              'September': 8, 'October': 9, 'November': 10, 'December': 11
            };
            
            const month = months[monthName];
            if (month !== undefined) {
              // Create date in UTC: IST time - 5.5 hours = UTC time
              // So 7PM IST = 1:30PM UTC (19 - 5.5 = 13:30)
              const utcHour = hour - 5;
              const utcMinutes = 30; // IST is UTC+5:30
              const utcDate = new Date(Date.UTC(2025, month, day, utcHour, utcMinutes, 0));
              setTargetDate(utcDate);
            }
          }
        }
      } catch (error) {
        console.error('Error fetching schedule:', error);
      }
    };

    fetchSchedule();
  }, []);

  useEffect(() => {
    // Check URL and set payment link
    if (typeof window !== "undefined") {
      const currentUrl = window.location.href;
      
      if (currentUrl.includes("engineer-workshop-v3")) {
        setPaymentLink("https://applications.outskill.com/2021/14081");
      } else {
        setPaymentLink("https://applications.growthschool.io/2021/13818");
      }
    }

    const updateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);

        setTimeLeft({ days, hours, minutes });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0 });
      }
    };

    // Update immediately
    updateTimeLeft();
    
    // Set up timer to update every minute
    const timer = setInterval(updateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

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
        {/* Left Section */}
        <div className="text-white w-full sm:w-1/2 md:text-center sm:text-left mb-6 sm:mb-0">
          <h2 className="text-[28px] sm:text-[42px] font-medium font-mackinac leading-tight mb-4">
            Join the Free AI <br />
            Engineering MasterMind <br />
            Challenge
          </h2>
        </div>

        {/* Right Section */}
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
            href={paymentLink}
            className="bg-[#F1FE06] text-black px-6 py-3 font-medium text-base sm:text-lg w-[100%] sm:w-[50%] text-center block border border-black"
          >
            Grab Your Spot For Free
          </a>
        </div>
      </div>
    </div>
  );
};

export default StaticAIEngineeringTimer;