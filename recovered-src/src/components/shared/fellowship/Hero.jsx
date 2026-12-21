import { useState } from "react";
import PropTypes from "prop-types";
import FellowshipPopup from "../../generalist/GenPopup";
import DownloadPopup from "../../DownloadPopup";
import AiEngineerPopup from "../../AiEngineerPopup";
import { trackCTAClick } from "../../../utils/analytics";
import { getISTTime } from "../../../utils/time";

const Hero = ({
  backgroundImage,
  title,
  subtitle,
  startDate,
  startTime,
  showDownloadButton = false,
  popupType = "fellowship",
}) => {
  const [isFellowshipPopupOpen, setIsFellowshipPopupOpen] = useState(false);
  const [isDownloadPopupOpen, setIsDownloadPopupOpen] = useState(false);
  const [isAiEngineerPopupOpen, setIsAiEngineerPopupOpen] = useState(false);

  const openFellowshipPopup = (e) => {
    trackCTAClick(e, "apply_now", {
      page: window.location.pathname,
      timestamp: getISTTime(),
    });

    if (popupType === "fellowship") {
      setIsFellowshipPopupOpen(true);
    } else {
      setIsAiEngineerPopupOpen(true);
    }
  };

  const closeFellowshipPopup = () => setIsFellowshipPopupOpen(false);
  const closeAiEngineerPopup = () => setIsAiEngineerPopupOpen(false);

  const openDownloadPopup = (e) => {
    trackCTAClick(e, "download_brochure", {
      page: window.location.pathname,
      timestamp: getISTTime(),
    });
    setIsDownloadPopupOpen(true);
  };

  const closeDownloadPopup = () => setIsDownloadPopupOpen(false);

  return (
    <div
      className="relative bg-black w-full h-screen bg-cover bg-center bg-no-repeat font-fira-sans overflow-hidden"
      style={{
        backgroundImage: `url('${backgroundImage}')`,
        borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
      }}
    >
      {/* Border Frame Container */}
      <div className="relative z-10 flex flex-col justify-center h-full w-[90%] md:w-auto mx-auto md:mx-[153px] border-l border-r border-white/20">
        {/* Content Wrapper */}
        <div className="flex flex-col justify-center items-center h-full text-center px-4 md:px-0">
          {/* Main Heading */}
          <h1 className="text-[30px] md:text-[44px] font-medium text-white mb-3 leading-tight max-w-4xl">
            {title}
          </h1>

          {/* Subtitle */}
          <p
            className={`text-xs md:text-base font-normal mb-6 max-w-2xl leading-relaxed ${
              subtitle.includes("Master") ? "text-white/50" : "text-white"
            }`}
            dangerouslySetInnerHTML={{ __html: subtitle }}
          />

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-6">
            <div className="flex items-center gap-2 text-gray-300">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osc1.svg"
                className="md:h-5 h-[14px]"
                alt="Duration"
              />
              <span className="text-xs md:text-base">6 + 6 Months</span>
            </div>

            <div className="flex items-center gap-2 text-gray-300">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osc2.svg"
                className="md:h-5 h-[14px]"
                alt="Mode"
              />
              <span className="text-xs md:text-base">Hybrid Mode</span>
            </div>

            <div className="flex items-center gap-2 text-gray-300">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osc3.svg"
                className="md:h-5 h-[14px]"
                alt="Countries"
              />
              <span className="text-xs md:text-base">150+ Countries</span>
            </div>
          </div>

          {/* Date and Time */}
          <div className="flex justify-center gap-8 md:gap-16 mb-8">
            <div className="text-center">
              <div className="text-gray-400 text-xs md:text-sm mb-1">
                Start Date
              </div>
              <div className="text-white text-xs md:text-lg font-medium">
                {startDate}
              </div>
            </div>

            <div className="text-left">
              <div className="text-gray-400 text-xs md:text-sm mb-1">
                Start Time
              </div>
              <div className="text-white text-xs md:text-lg font-medium">
                {startTime}
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-row gap-4 justify-center">
            <button
              onClick={openFellowshipPopup}
              className="bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-4 md:px-6 py-[8px] md:py-[10px] md:w-[213px] rounded-[4px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base"
            >
              Apply Now
            </button>

            {showDownloadButton && (
              <button
                onClick={openDownloadPopup}
                className="border border-white/30 hover:bg-black text-white md:w-[213px] font-normal text-base px-4 md:px-6 py-[8px] md:py-[10px] rounded-[4px] bg-[#10110B80] transition-all duration-200"
              >
                Download brochure
              </button>
            )}
          </div>

          {/* Stats Row */}
          <div className="flex items-center gap-6 md:gap-10 mt-12 text-white">
            <div>
              <div className="text-lg md:text-2xl font-normal">20M+</div>
              <div className="text-sm md:text-base text-gray-400 mt-1">
                Learners Globally
              </div>
            </div>

            <div className="h-10 w-[1px] bg-white/20" />

            <div>
              <div className="text-lg md:text-2xl font-normal">150+</div>
              <div className="text-sm md:text-base text-gray-400 mt-1">
                Countries
              </div>
            </div>

            <div className="h-10 w-[1px] bg-white/20" />

            <div>
              <div className="text-lg md:text-2xl font-normal">4.8/5</div>
              <div className="text-sm md:text-base text-gray-400 mt-1">
                Rating
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Popups */}
      {popupType === "fellowship" ? (
        <>
          <FellowshipPopup
            isOpen={isFellowshipPopupOpen}
            onClose={closeFellowshipPopup}
          />
          {showDownloadButton && (
            <DownloadPopup
              isOpen={isDownloadPopupOpen}
              onClose={closeDownloadPopup}
            />
          )}
        </>
      ) : (
        <AiEngineerPopup
          isOpen={isAiEngineerPopupOpen}
          onClose={closeAiEngineerPopup}
        />
      )}
    </div>
  );
};

Hero.propTypes = {
  backgroundImage: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  startDate: PropTypes.string.isRequired,
  startTime: PropTypes.string.isRequired,
  showDownloadButton: PropTypes.bool,
  popupType: PropTypes.oneOf(["fellowship", "engineer"]),
};

export default Hero;
