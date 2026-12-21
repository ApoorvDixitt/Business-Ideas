import { useState } from "react";
import PropTypes from "prop-types";
import { stickyFellowshipConfig } from "../../../utils/agentData";
import { appendUTMParams } from "../../../context/UTM";

const StickySection = ({ programType = "aigf" }) => {
  const [isVisible] = useState(true);

  const currentConfig = stickyFellowshipConfig[programType] || stickyFellowshipConfig.aigf;

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full border-t border-white z-20 shadow-lg transition-transform duration-300">
      <div className="absolute inset-0 backdrop-blur-md" />
      <div className="relative z-10">
        <div className="w-[90%] md:w-[80%] mx-auto py-2 md:py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0">
          <div className="w-full flex flex-row md:items-start items-center justify-between md:justify-start space-y-0 md:space-y-2 sm:space-x-4">
            <div className="flex flex-col md:items-start">
              <p className="text-base sm:text-[28px] font-mackinac font-medium text-white leading-tight">
                {currentConfig.title}
              </p>
              <p className="text-xs sm:text-base text-white font-figtree flex items-center mt-0.5 sm:mt-0">
                  <span
                    role="img"
                    aria-label="alarm-clock"
                    className="mr-1 text-sm sm:text-lg"
                  >
                    ₹200,000{" "}
                    <span className="line-through ml-2">₹3,95,000</span>
                  </span>
                </p>
            </div>
          </div>

          <div className="flex flex-row items-center justify-center gap-1.5 md:gap-3 w-full md:w-auto">
            <a
              href={appendUTMParams(currentConfig.applyLink)}
              className="bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-2 md:px-5 py-1.5 md:py-[10px] flex-1 md:w-[213px] md:flex-none rounded-lg transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-xs md:text-base text-center"
            >
              Enroll Now
            </a>
            <a
              href="https://applications.outskill.com/1426/18801"
              className="text-center border border-white/40 hover:bg-black/50 text-white font-normal text-xs md:text-base px-2 md:px-5 py-1.5 md:py-[10px] flex-1 md:w-[213px] md:flex-none rounded-lg bg-transparent transition-all duration-200 whitespace-nowrap"
            >
              Join Free Workshop
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

StickySection.propTypes = {
  programType: PropTypes.string,
};

export default StickySection;
