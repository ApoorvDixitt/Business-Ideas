import { useEffect, useState, useContext } from "react";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { trackCTAClick } from "../../../utils/analytics";
import { getISTTime } from "../../../utils/time";
import { getRollingFridaySaturday } from "../../../utils/dates";

const Time = () => {
  const { currency } = useContext(CurrencyContext);
  const [currentSlug, setCurrentSlug] = useState("");
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });
  const [targetDate, setTargetDate] = useState(new Date());

  // Extract slug and set target date using rolling dates
  useEffect(() => {
    const pathname = window.location.pathname;
    const slug = pathname.split("/").pop();
    setCurrentSlug(slug || "");

    // Use rolling Saturday at 11 AM IST for post-mastermind pages
    const { saturday } = getRollingFridaySaturday();
    const postDate = new Date(saturday);
    postDate.setHours(11, 0, 0, 0);
    setTargetDate(postDate);
  }, [currency]);

  const linkData = {
    "mastermind-ind": "https://applications.growthschool.io/1426/11078",
    "mastermind-usd":
      "https://payments.outskill.com/pay/804/e0e5b5d7-bef2-45c5-a139-586436f7d35c/USD",
  };

  const registrationLink = linkData[currentSlug] || linkData["mastermind-ind"];

  useEffect(() => {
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

    updateTimeLeft(); // Initial call
    const timer = setInterval(updateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="w-full py-10 sm:py-20 flex items-center justify-center bg-[#121212]">
      <div className="w-full sm:w-4/5 p-10 relative flex flex-col sm:flex-row items-center justify-between bg-cover bg-center rounded-xl border border-white/40 md:justify-center">
        {/* Left Absolute Image - Hidden on Mobile */}
        <div className="hidden md:block absolute left-0 top-1/2 transform -translate-y-1/2">
          <img
            src="/mastermind/mbl.svg"
            alt="Left decoration"
            className="w-auto "
          />
        </div>

        {/* Right Absolute Image - Hidden on Mobile */}
        <div className="hidden md:block absolute right-0 top-1/2 transform -translate-y-1/2">
          <img
            src="/mastermind/mbr.svg"
            alt="Right decoration"
            className="w-auto "
          />
        </div>

        {/* Mobile Layout - Left Section */}
        <div className="text-white w-full sm:w-1/2 md:hidden text-center sm:text-left mb-6 sm:mb-0">
          <h2 className="text-[28px] sm:text-[42px] font-medium font-mackinac leading-tight mb-4">
            This Weekend, <br />
            While Others <br />
            Rest, You Transform.
          </h2>
        </div>

        {/* Desktop Centered Content */}
        <div className="hidden md:flex flex-col items-center text-center text-white z-10">
          <h2 className="text-[42px] lg:text-[48px] font-medium font-mackinac leading-tight mb-8">
            This Weekend, While Others
            <br /> Rest, You Transform.
          </h2>

          <p className="text-xl font-figtree font-normal text-gray-300 mb-6">
            Next Mastermind Starts In
          </p>

          <div className="flex justify-center items-center space-x-6 text-white mb-8">
            <div className="flex flex-col items-center">
              <span className="text-[48px] lg:text-[30px] font-medium font-figtree">
                {timeLeft.days}
              </span>
              <span className="text-lg font-medium">DAYS</span>
            </div>
            <span className="text-[48px] lg:text-[30px] font-bold">:</span>
            <div className="flex flex-col items-center">
              <span className="text-[48px] lg:text-[30px] font-medium font-figtree">
                {timeLeft.hours}
              </span>
              <span className="text-lg font-medium">HOURS</span>
            </div>
            <span className="text-[48px] lg:text-[30px] font-bold">:</span>
            <div className="flex flex-col items-center">
              <span className="text-[48px] lg:text-[30px] font-medium font-figtree">
                {timeLeft.minutes}
              </span>
              <span className="text-lg font-medium">MINS</span>
            </div>
          </div>

          <a
            href={registrationLink}
            onClick={(e) => {
              trackCTAClick(e, "register_now", {
                page: window.location.pathname,
                timestamp: getISTTime(),
              });
            }}
            className="bg-[#B8EF43] flex items-center justify-center hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-[213px] rounded-lg transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-xl"
          >
            Register Now
          </a>
        </div>

        {/* Mobile Layout - Right Section */}
        <div className="text-center w-full sm:w-1/2 flex flex-col items-center md:hidden">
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
            href={registrationLink}
            onClick={(e) => {
              trackCTAClick(e, "register_now", {
                page: window.location.pathname,
                timestamp: getISTTime(),
              });
            }}
            className="bg-[#B8EF43] flex items-center justify-center hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-[213px] rounded-lg transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base"
          >
            Register Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default Time;
