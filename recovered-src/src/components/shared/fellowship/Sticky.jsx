import { useState, useEffect, useContext } from "react";
import PropTypes from "prop-types";
import FellowshipPopup from "../../generalist/GenPopup";
import DownloadPopup from "../../DownloadPopup";
import AiEngineerPopup from "../../AiEngineerPopup";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { trackCTAClick } from "../../../utils/analytics";
import { getISTTime } from "../../../utils/time";

const Sticky = ({
  title,
  dateText,
  showDownloadButton = false,
  popupType = "fellowship",
  applyButtonText = "Apply Now",
  applyButtonWidth = "md:w-[213px]",
  downloadButtonWidth = "md:w-[213px]",
  pricingData = {
    INR: { price: "₹5k" },
    USD: { price: "$495" },
  },
}) => {
  let currency = "INR";
  try {
    const currencyContext = useContext(CurrencyContext);
    if (currencyContext && currencyContext.currency) {
      currency = currencyContext.currency;
    }
  } catch {
    // CurrencyContext might not be available, use default
  }

  const { price } = pricingData[currency] || { price: "₹5k" };

  const [isVisible, setIsVisible] = useState(false);
  const [isFellowshipPopupOpen, setIsFellowshipPopupOpen] = useState(false);
  const [isDownloadPopupOpen, setIsDownloadPopupOpen] = useState(false);
  const [isAiEngineerPopupOpen, setIsAiEngineerPopupOpen] = useState(false);
  const [useFiraSans, setUseFiraSans] = useState(false);
  const [isOverWhiteBackground, setIsOverWhiteBackground] = useState(false);

  // Check if current route should use Fira Sans font
  useEffect(() => {
    const pathname = window.location.pathname;
    const routesWithFiraSans = [
      "/6-month-ai-generalist-fellowship",
      "/6-month-ai-engineering",
    ];
    setUseFiraSans(routesWithFiraSans.includes(pathname));
  }, []);

  // Show sticky component when user scrolls down and detect background color
  useEffect(() => {
    let rafId = null;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        rafId = requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          setIsVisible(scrollY > 800);

          // Detect if sticky is over white/light background
          if (scrollY > 800) {
            const stickyBottom = window.innerHeight;
            const stickyTop = stickyBottom - 100; // Approximate sticky height
            
            // Check element directly behind sticky position
            const elementAtBottom = document.elementFromPoint(
              window.innerWidth / 2,
              stickyBottom - 50
            );
            
            let overWhite = false;
            
            if (elementAtBottom) {
              // Check computed styles
              const computedStyle = window.getComputedStyle(elementAtBottom);
              const bgColor = computedStyle.backgroundColor;
              
              // Check if background is white/light
              if (bgColor.includes('rgb(255, 255, 255)') || 
                  bgColor.includes('rgb(255,255,255)') ||
                  bgColor === 'white') {
                overWhite = true;
              }
              
              // Check parent elements for white backgrounds
              let parent = elementAtBottom.parentElement;
              let depth = 0;
              while (parent && depth < 5 && !overWhite) {
                const parentStyle = window.getComputedStyle(parent);
                const parentBg = parentStyle.backgroundColor;
                if (parentBg.includes('rgb(255, 255, 255)') || 
                    parentBg.includes('rgb(255,255,255)') ||
                    parentBg === 'white' ||
                    parent.classList.contains('bg-white') ||
                    parent.hasAttribute('data-section-theme') && 
                    parent.getAttribute('data-section-theme') === 'light') {
                  overWhite = true;
                }
                parent = parent.parentElement;
                depth++;
              }
            }
            
            // Fallback: check for light sections
            if (!overWhite) {
              const lightSections = document.querySelectorAll(
                '[data-section-theme="light"], .bg-white'
              );
              
              lightSections.forEach((el) => {
                const rect = el.getBoundingClientRect();
                if (rect.top <= stickyBottom && rect.bottom >= stickyTop) {
                  overWhite = true;
                }
              });
            }
            
            setIsOverWhiteBackground(overWhite);
          }
          
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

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

  // Don't render if not visible
  if (!isVisible) return null;

  // Format apply button text with price if needed
  const formattedApplyText =
    applyButtonText.includes("{price}") ||
    applyButtonText.includes("Booking Fee")
      ? applyButtonText.replace("{price}", price)
      : applyButtonText;

  return (
    <>
      {/* Sticky Component with Backdrop Blur */}
      <div
        className={`fixed bottom-0 left-0 w-full border-t z-[60] shadow-lg transition-all duration-300 ${
          isVisible ? "translate-y-0" : "translate-y-full"
        } ${
          isOverWhiteBackground 
            ? "border-black/20 bg-black/80 backdrop-blur-md" 
            : "border-white bg-black/60 backdrop-blur-md"
        }`}
      >

        {/* Content layer */}
        <div className="relative z-10">
          <div className="w-[90%] md:w-[80%] mx-auto py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
            {/* Left Section */}
            <div className="w-full flex flex-row md:items-start items-center justify-between md:justify-start space-y-0 md:space-y-2 sm:space-x-4">
              {/* Text and Slots */}
              <div className="flex flex-col md:items-start">
                <p className={`text-[20px] sm:text-[28px] font-medium text-white leading-tight ${useFiraSans ? "font-fira-sans" : "font-mackinac"}`}>
                  {title}
                </p>
                {dateText && (
                <p className={`text-sm sm:text-base text-white flex items-center mt-1 sm:mt-0 sm:ml-4 ${useFiraSans ? "font-fira-sans" : "font-figtree"}`}>
                  <span role="img" aria-label="alarm-clock" className="mr-1">
                    ⏰
                  </span>
                  {dateText}
                </p>
                )}
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center justify-center gap-3">
              <button
                className={`bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-5 py-[10px] ${applyButtonWidth} rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base ${useFiraSans ? "font-fira-sans" : ""}`}
                onClick={openFellowshipPopup}
              >
                {formattedApplyText}
              </button>
              {showDownloadButton && (
                <button
                  onClick={openDownloadPopup}
                  className={`border block text-white ${downloadButtonWidth} font-normal text-base px-4 py-3 rounded-[2px] bg-[#10110B80] transition-all duration-200 border-bg-white/40 ${useFiraSans ? "font-fira-sans" : ""}`}
                >
                  Download brochure
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Popups rendered outside sticky component to avoid stacking context issues */}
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
    </>
  );
};

Sticky.propTypes = {
  title: PropTypes.string.isRequired,
  dateText: PropTypes.string.isRequired,
  showDownloadButton: PropTypes.bool,
  popupType: PropTypes.oneOf(["fellowship", "engineer"]),
  applyButtonText: PropTypes.string,
  applyButtonWidth: PropTypes.string,
  downloadButtonWidth: PropTypes.string,
  pricingData: PropTypes.shape({
    INR: PropTypes.shape({ price: PropTypes.string.isRequired }),
    USD: PropTypes.shape({ price: PropTypes.string.isRequired }),
  }),
};

export default Sticky;
