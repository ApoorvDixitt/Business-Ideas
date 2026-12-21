import { useEffect, useState, useContext } from "react";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { trackCTAClick } from "../../../utils/analytics";
import { getISTTime } from "../../../utils/time";
import { getRollingFridaySaturday } from "../../../utils/dates";

const Time = () => {
  const { currency } = useContext(CurrencyContext);

  const [pricingData, setPricingData] = useState({
    INR: {
      link: "https://applications.outskill.com/1426/14279",
    },
    USD: {
      link: "https://applications.growthschool.io/1426/14774",
    },
  });

  const [finalLink, setFinalLink] = useState("");
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });
  const [targetDate, setTargetDate] = useState(new Date());

  // Set pricing data based on URL and target date using rolling dates
  useEffect(() => {
    // Check if URL contains "mastermind-referral-v2-utk"
    if (window.location.href.includes("mastermind-referral-v2-utk")) {
      setPricingData({
        INR: {
          link: "https://applications.growthschool.io/1426/15038",
        },
        USD: {
          link: "https://applications.growthschool.io/1426/15038",
        },
      });
    }

    // Use rolling Saturday at 11 AM IST for referral pages
    const { saturday } = getRollingFridaySaturday();
    const refDate = new Date(saturday);
    refDate.setHours(11, 0, 0, 0);
    setTargetDate(refDate);
  }, []);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);

    // Get the flyy_utm_referrer parameter
    const flyyUtmReferrer = urlParams.get("flyy_utm_referrer");

    // Get the base link based on currency
    let baseLink = pricingData[currency].link;

    // If flyy_utm_referrer exists, append it to the link
    if (flyyUtmReferrer) {
      const separator = baseLink.includes("?") ? "&" : "?";
      baseLink = `${baseLink}${separator}flyy_utm_referrer=${encodeURIComponent(
        flyyUtmReferrer
      )}`;
    }

    setFinalLink(baseLink);
  }, [currency, pricingData]);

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

    const timer = setInterval(updateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const handleCtaClick = (e) => {
    trackCTAClick(e, "apply_now", {
      timestamp: getISTTime(),
    });
  };

  return (
    <div className="w-full py-10 sm:py-20 flex items-center justify-center bg-[#121212]">
      <div className="w-full sm:w-4/5 p-10 relative flex flex-col sm:flex-row items-center justify-between bg-cover bg-center bg-black rounded-xl border border-white/40 md:justify-center">
        {/* Left Absolute Image - Hidden on Mobile */}
        <div className="hidden md:block absolute left-0 top-1/2 transform -translate-y-1/2">
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/mbl.svg"
            alt="Left decoration"
            className="w-auto "
          />
        </div>

        {/* Right Absolute Image - Hidden on Mobile */}
        <div className="hidden md:block absolute right-0 top-1/2 transform -translate-y-1/2">
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/mbr.svg"
            alt="Right decoration"
            className="w-auto "
          />
        </div>

        {/* Mobile Layout - Left Section */}
        <div className="text-white w-full sm:w-1/2 md:hidden text-center sm:text-left mb-6 sm:mb-0">
          <h2 className="text-[28px] sm:text-[42px] font-medium font-mackinac leading-tight mb-4">
            Join the AI <br />
            MasterMind <br />
            Challenge
          </h2>
        </div>

        {/* Desktop Centered Content */}
        <div className="hidden md:flex flex-col items-center text-center text-white z-10">
          <h2 className="text-[42px] lg:text-[48px] font-medium font-mackinac leading-tight mb-8">
            Join the AI MasterMind Challenge
          </h2>

          <p className="text-xl font-figtree font-normal text-gray-300 mb-6">
            Challenge Starts In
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
            href={finalLink}
            onClick={handleCtaClick}
            className="bg-[#B8EF43] flex items-center justify-center hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-[213px] rounded-lg transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-xl"
          >
            Reserve Your Spot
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
            href={finalLink}
            onClick={handleCtaClick}
            className="bg-[#B8EF43] flex items-center justify-center hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-[213px] rounded-lg transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base"
          >
            Reserve Your Spot
          </a>
        </div>
      </div>
    </div>
  );
};

export default Time;
