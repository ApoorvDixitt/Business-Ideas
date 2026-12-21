import { useMemo, useContext } from "react";
import PropTypes from "prop-types";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { getRollingFridaySaturday, formatDateOnly } from "../../../utils/dates";
import { trackCTAClick } from "../../../utils/analytics";
import { getISTTime, convertISTToEST } from "../../../utils/time";
import { appendUTMParams } from "../../../context/UTM";

export default function HeroComponent({ onCTAClick }) {
  const { currency } = useContext(CurrencyContext);
  const formUrl = "https://applications.outskill.com/1426/16721";
  const applyUrl = appendUTMParams(formUrl);

  // 🔁 Rolling date: always show upcoming Saturday (rolls after Fri 11 PM IST)
  const { startDateLabel, startTimeLabel } = useMemo(() => {
    const { saturday } = getRollingFridaySaturday();
    const timeString =
      currency === "USD" ? convertISTToEST("10 AM IST") : "10 AM IST";
    return {
      startDateLabel: formatDateOnly(saturday, true),
      startTimeLabel: timeString,
    };
  }, [currency]);

  const handleButtonClick = (e) => {
    trackCTAClick(e, "join_free_mastermind", { timestamp: getISTTime() });
    if (onCTAClick) {
      e.preventDefault?.();
      onCTAClick();
    } else {
      window.location.href = applyUrl;
    }
  };

  return (
    <>
      <div className="relative w-full h-[720px] md:h-[800px] xl:h-screen  overflow-hidden font-fira-sans">
        <picture className="absolute inset-0">
          <source media="(min-width: 1024px)" srcSet="/home/bghome.webp" />
          <img
            src="/home/newmbg.webp"
            alt=""
            aria-hidden="true"
            loading="eager"
            className="h-full w-full object-cover object-center"
          />
        </picture>

        {/* Content Container with borders */}
        <div
          className="relative z-10 flex flex-col justify-center h-full gutter-x"
          style={{
            borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
            borderRight: "1px solid rgba(255, 255, 255, 0.20)",
          }}
        >
          <div className="max-w-2xl md:pl-[60px] px-4 md:px-0">
            <h1 className="text-[32px] md:text-[50px] font-medium text-white mb-4 leading-tight w-[90%]">
              Transform Your Career with AI in One Weekend
            </h1>
            <p className="text-base font-[400] md:text-[20px]  text-white/60 mb-8 w-[70%] md:max-w-[600px] leading-relaxed">
              Master AI in one weekend and become the go-to expert for AI
              solutions.
            </p>

            {/* Date & Time - Mobile: Above button, Desktop: Right side of button */}
            <div className="flex flex-row gap-8 mb-4 md:mb-0 md:hidden">
              <div>
                <div className="text-gray-300 text-xs">Start Date</div>
                <div className="text-white text-sm font-medium">
                  {startDateLabel}
                </div>
              </div>
              <div>
                <div className="text-gray-300 text-xs">Start Time</div>
                <div className="text-white text-sm font-medium">
                  {startTimeLabel}
                </div>
              </div>
            </div>

            {/* Button + Date & Time Row */}
            <div className="flex items-start md:items-center flex-col md:flex-row gap-4 md:gap-6">
              <button
                onClick={handleButtonClick}
                className="border border-[#62626266]/40 bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-[251px] rounded-[4px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-sm md:text-base"
              >
                Begin with Free Mastermind
              </button>

              {/* Divider Line */}
              <div className="h-8 w-[1px] bg-gray-500 hidden md:block" />

              {/* Date & Time - Desktop: Right side of button */}
              <div className="hidden md:flex flex-row gap-8">
                <div>
                  <div className="text-gray-300 text-xs">Start Date</div>
                  <div className="text-white text-sm md:text-base font-medium">
                    {startDateLabel}
                  </div>
                </div>
                <div>
                  <div className="text-gray-300 text-xs">Start Time</div>
                  <div className="text-white text-sm md:text-base font-medium">
                    {startTimeLabel}
                  </div>
                </div>
              </div>
            </div>
            {/* Stats Row */}
            <div className="flex items-center gap-5 md:gap-10 mt-10 text-white">
              {/* Learners */}
              <div>
                <div className="text-lg md:text-2xl font-normal">20M+</div>
                <div className="text-[16px] md:text-base text-gray-400 mt-1">
                  Learners Globally
                </div>
              </div>

              {/* Divider */}
              <div className="h-11 w-[1px] bg-white/20" />

              {/* Countries */}
              <div>
                <div className="text-lg md:text-2xl font-normal">150+</div>
                <div className="text-[16px] md:text-base text-gray-400 mt-1">
                  Countries
                </div>
              </div>

              {/* Divider */}
              <div className="h-11 w-[1px] bg-white/20" />

              {/* Rating */}
              <div>
                <div className="text-lg md:text-2xl font-normal">4.8/5</div>
                <div className="text-[16px] md:text-base text-gray-400 mt-1">
                  Rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

HeroComponent.propTypes = {
  onCTAClick: PropTypes.func,
};
