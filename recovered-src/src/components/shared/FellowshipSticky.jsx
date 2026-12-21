import { useState, useEffect, useContext } from "react";
import { useLocation } from "react-router-dom";
import { CurrencyContext } from "../../context/CurrencyContext";
import { getStickyConfig } from "../../utils/stickyConfig";
import { setupStickyVisibility, handleCTAClick, formatCTAText } from "../../utils/stickyUtils";
import { trackCTAClick } from "../../utils/analytics";
import { getISTTime } from "../../utils/time";
import FellowshipPopup from "../generalist/GenPopup";
import DownloadPopup from "../DownloadPopup";
import AiEngineerPopup from "../AiEngineerPopup";

const FellowshipSticky = () => {
  const location = useLocation();
  const config = getStickyConfig(location.pathname);

  // If no config found or not a fellowship route, don't render
  if (!config || config.type !== "popup") return null;

  const { currency } = useContext(CurrencyContext) || { currency: "INR" };
  const [showSticky, setShowSticky] = useState(false);
  const [isFellowshipPopupOpen, setIsFellowshipPopupOpen] = useState(false);
  const [isDownloadPopupOpen, setIsDownloadPopupOpen] = useState(false);
  const [isAiEngineerPopupOpen, setIsAiEngineerPopupOpen] = useState(false);

  // Handle scroll visibility
  useEffect(() => {
    const cleanup = setupStickyVisibility(config, setShowSticky);
    return cleanup;
  }, [config.scrollThreshold]);

  // Don't render if not visible
  if (!showSticky) return null;

  // Get pricing data
  const pricingData = config.pricingData?.[currency] || {};
  const { price } = pricingData;

  // Format CTA text with price if needed
  const formattedCtaText = formatCTAText(config.ctaText, price);

  // Handle CTA click
  const onCTAClick = (e) => {
    handleCTAClick(config, location.pathname, currency, {
      onPopupOpen: () => {
        if (config.popupType === "fellowship") {
          setIsFellowshipPopupOpen(true);
        } else if (config.popupType === "engineer") {
          setIsAiEngineerPopupOpen(true);
        }
      },
    });
  };

  const handleDownloadClick = (e) => {
    trackCTAClick(e, "download_brochure", {
      page: location.pathname,
      timestamp: getISTTime(),
    });
    setIsDownloadPopupOpen(true);
  };

  const fontClass = config.useFiraSans ? "font-fira-sans" : "font-mackinac";
  const subtitleFontClass = config.useFiraSans ? "font-fira-sans" : "font-figtree";

  return (
    <>
      {/* Sticky Component */}
      <div className="fixed bottom-0 left-0 w-full bg-black/60 backdrop-blur-md border-t border-white/40 shadow-lg z-[60] font-fira-sans">
        <div className="relative z-10">
          <div className="w-[90%] md:w-[80%] mx-auto py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
            {/* Left Section */}
            <div className="w-full flex flex-row md:items-start items-center justify-between md:justify-start space-y-0 md:space-y-2 sm:space-x-4">
              {/* Text and Slots */}
              <div className="flex flex-col md:items-start">
                <p className={`text-[20px] sm:text-[28px] font-medium text-white leading-tight ${fontClass}`}>
                  {config.title}
                </p>
                {config.subtitle && (
                  <p className={`text-sm sm:text-base text-white flex items-center mt-1 sm:mt-0 sm:ml-4 ${subtitleFontClass}`}>
                    {config.subtitle}
                  </p>
                )}
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={onCTAClick}
                className={`bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-5 py-[10px] ${config.applyButtonWidth || "md:w-[213px]"} rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base ${fontClass}`}
              >
                {formattedCtaText}
              </button>
              {config.showDownloadButton && (
                <button
                  onClick={handleDownloadClick}
                  className={`border block text-white ${config.downloadButtonWidth || "md:w-[213px]"} font-normal text-base px-4 py-3 rounded-[2px] bg-[#10110B80] transition-all duration-200 border-bg-white/40 ${fontClass}`}
                >
                  Download brochure
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Popups */}
      {config.popupType === "fellowship" && (
        <>
          <FellowshipPopup
            isOpen={isFellowshipPopupOpen}
            onClose={() => setIsFellowshipPopupOpen(false)}
          />
          {config.showDownloadButton && (
            <DownloadPopup
              isOpen={isDownloadPopupOpen}
              onClose={() => setIsDownloadPopupOpen(false)}
            />
          )}
        </>
      )}
      {config.popupType === "engineer" && (
        <AiEngineerPopup
          isOpen={isAiEngineerPopupOpen}
          onClose={() => setIsAiEngineerPopupOpen(false)}
        />
      )}
    </>
  );
};

export default FellowshipSticky;
