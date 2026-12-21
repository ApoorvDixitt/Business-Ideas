import PropTypes from "prop-types";
import { appendUTMParams } from "../../../context/UTM";
import { getISTCalendarMonthYear } from "../../../utils/time";

export default function HeroSection({ programType = "aigf" }) {
  const config = {
    aigf: {
      backgroundImage: "/aigf/aigfc.webp",
      prerequisiteBadge: "NO CODING EXPERIENCE NEEDED",
      levelsBadge: "6 LEVELS ◆ LIVE + Recorded",
      title: "AI Generalist Fellowship",
      subtitle:
        "Build AI agents that automate 80% of your work, create no-code AI apps, and deploy live projects trained by Microsoft, Uber, Swiggy & HP practitioners",
      startDate: "18th July 2026",
      startTime: "11 AM IST",
      applyLink: "https://applications.outskill.com/1426/18801",
      downloadLink: "https://applications.outskill.com/1426/18338",
      showDownloadButton: true,
    },
    aief: {
      backgroundImage: "/aief/aiefc.webp",
      prerequisiteBadge: "PYTHON KNOWLEDGE REQUIRED",
      levelsBadge: "4 LEVELS ◆ LIVE + Recorded",
      title: "AI Engineering Fellowship",
      subtitle:
        "Build Scalable LLM Applications & Autonomous AI Agents Using the Exact Frameworks Top AI Engineers Use Daily",
      startTime: "11 AM IST",
      applyLink: "https://applications.outskill.com/1426/18967",
      downloadLink: "https://applications.outskill.com/1426/18371",
      showDownloadButton: true,
    },
  };

  const currentConfig = config[programType];
  const startDateLabel = getISTCalendarMonthYear();

  return (
    <div className="w-full h-[90vh] bg-[#282828] flex items-center justify-center py-0 md:py-8">
      <div
        className="relative w-full md:w-[97%] h-full bg-cover bg-center bg-no-repeat flex flex-col items-center rounded-none md:rounded-[16px] border border-none md:border-white/20"
        style={{
          backgroundImage: `url('${currentConfig.backgroundImage}')`,
        }}
      >
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 px-4 py-2 rounded-b-[10px] w-[70%] md:w-[22%] text-center"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))",
          }}
        >
          <span className="text-white text-xs md:text-sm font-normal tracking-wide">
            {currentConfig.prerequisiteBadge}
          </span>
        </div>
        <div className="mt-10 h-24 md:h-48 flex items-center justify-center">
          <img
            src="/home/osnewsvg.svg"
            alt="Outskill"
            width="288"
            height="48"
            className="h-10 md:h-12 w-auto"
          />
        </div>
        {/* Centered Content */}
        <div className="flex flex-col items-center text-center px-4 max-w-3xl">
          {/* Levels Badge */}
          <div className="bg-[#BABABA4D]/30 backdrop-blur-sm px-4 py-2 rounded-md mb-8">
            <span className="text-white text-xs md:text-sm font-normal tracking-wide">
              {currentConfig.levelsBadge}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl md:text-[40px] font-mackinac font-normal text-white mb-6 leading-tight">
            {currentConfig.title}
          </h1>

          {/* Subtitle */}
          <p className="text-sm md:text-base text-white/60 mb-8 leading-relaxed max-w-2xl">
            {currentConfig.subtitle}
          </p>

          {/* Features Icons */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-8">
            <div className="flex items-center gap-2 text-gray-300">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osc1.svg"
                alt="Duration"
                className="h-4 md:h-5"
              />
              <span className="text-sm md:text-base">6 + 6 Months</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osc2.svg"
                alt="Mode"
                className="h-4 md:h-5"
              />
              <span className="text-sm md:text-base">LIVE + Recorded</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osc3.svg"
                alt="Countries"
                className="h-4 md:h-5"
              />
              <span className="text-sm md:text-base">150+ Countries</span>
            </div>
          </div>

          {/* Date and Time */}
          <div className="flex justify-center gap-12 md:gap-16 mb-10">
            <div className="text-center">
              <div className="text-gray-400 text-xs md:text-sm mb-2">
                Start Date
              </div>
              <div className="text-white text-sm md:text-base font-medium">
                {startDateLabel}
              </div>
            </div>
            {/* <div className="text-center">
              <div className="text-gray-400 text-xs md:text-sm mb-2">
                Start Time
              </div>
              <div className="text-white text-sm md:text-base font-medium">
                {currentConfig.startTime}
              </div>
            </div> */}
          </div>

          {/* Buttons */}
          <div className="flex flex-row md:mb-10 justify-center gap-2 md:gap-4">
            <a
              href={appendUTMParams(currentConfig.applyLink)}
              className="bg-[#B8EF43] hover:bg-[#a8df33] text-black font-medium px-4 py-2.5 md:px-8 md:py-3.5 rounded-lg transition-all duration-300 text-sm md:text-base text-center shadow-lg whitespace-nowrap"
            >
              Enroll Now
            </a>
            <a
              href="https://applications.outskill.com/1426/18801"
              className="border border-white/40 bg-black/30 hover:bg-black/50 backdrop-blur-sm text-white font-medium px-4 py-2.5 md:px-8 md:py-3.5 rounded-lg transition-all duration-300 text-sm md:text-base whitespace-nowrap"
            >
              Join Free Workshop
            </a>
            {/* {currentConfig.showDownloadButton && currentConfig.downloadLink && (
              <a
                href={currentConfig.downloadLink}
                className="border border-white/40 bg-black/30 hover:bg-black/50 backdrop-blur-sm text-white font-medium px-4 py-2.5 md:px-8 md:py-3.5 rounded-lg transition-all duration-300 text-sm md:text-base whitespace-nowrap"
              >
                Download Brochure
              </a> 
            )} */}
          </div>
        </div>
      </div>
    </div>
  );
}

HeroSection.propTypes = {
  programType: PropTypes.string,
};

HeroSection.propTypes = {
  programType: PropTypes.string,
};
