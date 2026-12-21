import DownloadPopup from "../../DownloadPopup";
import { useState } from "react";
import { trackCTAClick } from "../../../utils/analytics";
import { getISTTime } from "../../../utils/time";

const Download = () => {
  const [isDownloadPopupOpen, setIsDownloadPopupOpen] = useState(false);

  const openDownloadPopup = (e) => {
    trackCTAClick(e, "download_brochure", {
      timestamp: getISTTime(),
    });

    setIsDownloadPopupOpen(true);
  };

  const closeDownloadPopup = () => setIsDownloadPopupOpen(false);

  return (
    <div className="w-full md:py-4 bg-[#121212]">
      <div className="w-[100%] md:w-4/5 mx-auto">
        <div
          className="w-full bg-center md:border md:border-white/40 overflow-hidden rounded-xl md:p-5 relative"
          style={{
            backgroundColor:
              window.innerWidth >= 768 ? "#1c1c1c" : "transparent",
            backgroundImage:
              window.innerWidth < 768
                ? "url('https://d31bwppm8yl9g2.cloudfront.net/learner/gs/mobown.webp')"
                : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Desktop Absolute Images */}
          {window.innerWidth >= 768 && (
            <>
              {/* Left Side Image */}
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osrr.svg"
                alt="Left decoration"
                className=" absolute left-0 top-1/2 transform -translate-y-1/2 h-full object-contain"
              />

              {/* Right Side Image */}
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/oslr.svg"
                alt="Right decoration"
                className="absolute right-0 top-1/2 transform -translate-y-1/2 h-full object-contain"
              />
            </>
          )}

          <div className="flex justify-center items-center relative z-10">
            {/* Content */}
            <div className="w-full md:w-2/3 text-center text:white space-y-2 py-8 px-5 md:p-12 lg:p-16">
              <h1 className="text-sm md:text-[16px] font-figtree uppercase tracking-wide text-[#FFFFFF99] opacity-90 font-normal">
                PROGRAM DETAILS
              </h1>
              <h2 className="text-[24px] md:text-[36px] font-medium font-mackinac">
                Everything You Need to Know
              </h2>
              <p className="text-base md:text-lg font-figtree text-[#FFFFFF99] opacity-90 font-normal">
                Get an in-depth look at the AI Generalist Fellowship&apos;s
                curriculum and benefits
              </p>

              {/* Button */}
              <div className="pt-2 md:pt-4 w-full flex items-center justify-center">
                <button
                  onClick={openDownloadPopup}
                  className="group hover:bg-black rounded-md w-full mt-6 bg-transparent text-[18px] text-white px-[19px] py-[11px] border flex items-center justify-center border-white font-figtree font-normal md:w-auto transition-colors duration-300"
                >
                  Download Brochure
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <DownloadPopup
        isOpen={isDownloadPopupOpen}
        onClose={closeDownloadPopup}
      />
    </div>
  );
};

export default Download;
