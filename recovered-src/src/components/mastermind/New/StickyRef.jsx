import { useContext, useState, useEffect } from "react";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { trackCTAClick } from "../../../utils/analytics";
import { getISTTime } from "../../../utils/time";

const StickyRef = () => {
  const { currency } = useContext(CurrencyContext);
  const [pricingData, setPricingData] = useState({
    INR: {
      link: "https://applications.outskill.com/1426/14279",
    },
    USD: {
      link: "https://applications.growthschool.io/1426/14774",
    },
  });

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
  }, []);

  const [finalLink, setFinalLink] = useState("");

  useEffect(() => {
    const currentURL = window.location.href;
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

  const handleBuyNowClick = (event) => {
    event.preventDefault(); // Prevent immediate navigation


    trackCTAClick(event, "buy_now", {
      timestamp: getISTTime(),
    });

    setTimeout(() => {
      window.location.href = finalLink;
    }, 200);
  };

  return (
    <div className="fixed bottom-0 left-0 w-full bg-black/60 backdrop-blur-md border-t border-white/40 shadow-lg z-10">
      <div className="w-[90%] md:w-[80%] mx-auto py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
        {/* Left Section */}
        <div className="w-full flex flex-row md:items-start items-center justify-between md:justify-start space-y-0 md:space-y-2 sm:space-x-4">
          {/* Event Name & Slots */}
          <div className="flex flex-col md:items-start">
            <p className="text-[20px] sm:text-[28px] font-mackinac font-medium text-white leading-tight">
              2 Day AI Mastermind
            </p>
            <p className="text-sm sm:text-base font-figtree flex items-center mt-1 sm:mt-0 sm:ml-4 text-white">
              <span role="img" aria-label="alarm-clock" className="mr-1">
                ⏰
              </span>
              Final Call: Only 25 Slots Left!
            </p>
          </div>

          {/* Price Section */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 sm:border-l border-gray-300 pt-2 sm:pt-0 sm:pl-4"></div>
        </div>

        {/* Buy Now Button */}
        <a
          href={finalLink}
          onClick={handleBuyNowClick}
          className="bg-[#B8EF43] flex items-center justify-center hover:bg-lime-300 text-black font-normal px-5 py-2 md:py-[10px] w-full md:w-[213px] rounded-lg transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base md:text-xl"
        >
          Register Now
        </a>
      </div>
    </div>
  );
};

export default StickyRef;
