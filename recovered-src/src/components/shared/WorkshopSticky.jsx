import { useState, useEffect, useContext } from "react";
import PropTypes from "prop-types";
import { useLocation } from "react-router-dom";
import { CurrencyContext } from "../../context/CurrencyContext";
import { getStickyConfig } from "../../utils/stickyConfig";
import { setupStickyVisibility, handleCTAClick, formatCTAText, formatTime } from "../../utils/stickyUtils";
import { appendUTMToExternalLink } from "../../context/UTM";

const WorkshopSticky = ({ onLearningPopupOpen } = {}) => {
  const location = useLocation();
  const config = getStickyConfig(location.pathname);

  const { currency } = useContext(CurrencyContext) || { currency: "INR" };
  const [showSticky, setShowSticky] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ minutes: 5, seconds: 0 });

  // Countdown timer (for homepage)
  useEffect(() => {
    if (config?.showCountdown) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          let { minutes, seconds } = prev;
          if (seconds > 0) seconds--;
          else if (minutes > 0) {
            minutes--;
            seconds = 59;
          } else return prev;
          return { minutes, seconds };
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [config?.showCountdown]);

  // Handle scroll visibility
  useEffect(() => {
    if (!config) return;
    const cleanup = setupStickyVisibility(config, setShowSticky);
    return cleanup;
  }, [config]);

  // Early returns after all hooks
  if (!config) return null;

  const isWorkshopRoute =
    location.pathname === "/" ||
    location.pathname === "/2-day-ai-mastermind" ||
    location.pathname === "/mastermind-dark-uk" ||
    location.pathname === "/2-day-ai-engineering-mastermind" ||
    location.pathname === "/ai-generalist-bootcamp" ||
    location.pathname === "/3-day-generative-ai-bootcamp";

  if (!isWorkshopRoute) return null;
  if (!showSticky) return null;

  // Dark UK landing: always show international (USD) price on sticky, including when app currency is INR
  const stickyPriceCurrency =
    location.pathname === "/mastermind-dark-uk" ? "USD" : currency;
  const pricingData = config.pricingData?.[stickyPriceCurrency] || {};
  const { price, strikePrice } = pricingData;

  // Format CTA text
  const formattedCtaText = formatCTAText(config.ctaText, price);

  // Handle CTA click
  const onCTAClick = () => {
    handleCTAClick(config, location.pathname, currency, {
      onExternalLink: (link) => {
        const linkWithUTM = appendUTMToExternalLink(link);
        setTimeout(() => {
          window.location.href = linkWithUTM;
        }, 200);
      },
      onLearningPopupOpen,
    });
  };

  const fontClass = config.useFiraSans ? "font-fira-sans" : "font-mackinac";
  const subtitleFontClass = config.useFiraSans ? "font-fira-sans" : "font-figtree";

  // Check if pricing layout is middle (for mastermind routes)
  const isMiddleLayout = config.pricingLayout === "middle";

  const resolvedSubtitle = config.appendPriceToSubtitle && price && config.subtitle
    ? `${config.subtitle} · ${price}`
    : config.subtitle;

  return (
    <>
      {/* Desktop Sticky */}
      <div className="hidden md:block fixed bottom-0 left-0 w-full bg-black/60 backdrop-blur-md border-t border-white/40 shadow-lg z-50 font-fira-sans">
        {isMiddleLayout ? (
          // Middle layout (Mastermind routes)
          <div className="w-[90%] md:w-[80%] mx-auto py-2 flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
            {/* Left Section */}
            <div className="w-full flex flex-row md:items-start items-center justify-between md:justify-start space-y-0 md:space-y-2 sm:space-x-4">
              {/* Title & Subtitle */}
              <div className="flex flex-col md:items-start">
                <p className={`text-[16px] sm:text-[28px] font-medium text-white leading-tight ${fontClass}`}>
                  {config.title}
                </p>
                {resolvedSubtitle && (
                  <p className={`text-xs sm:text-base flex items-center mt-1 sm:mt-0 sm:ml-4 text-white ${subtitleFontClass}`}>
                    {resolvedSubtitle}
                  </p>
                )}
              </div>

              {/* Price Section */}
              {config.showPricing && (
                <div className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 sm:border-l border-gray-300 pt-2 sm:pt-0 sm:pl-4">
                  <p className={`text-[14px] sm:text-[18px] text-white line-through ${fontClass}`}>
                    {strikePrice}
                  </p>
                  <p className={`text-[16px] sm:text-[22px] font-bold text-white ${fontClass}`}>
                    {price}
                  </p>
                </div>
              )}
            </div>

            {/* Button */}
            <a
              href={config.links?.[currency] || config.links?.INR || "#"}
              onClick={onCTAClick}
              className="bg-[#B8EF43] flex items-center justify-center hover:bg-lime-300 text-black font-normal px-5 py-2 md:py-[10px] w-full md:w-[213px] rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base md:text-xl font-fira-sans"
            >
              {formattedCtaText}
            </a>
          </div>
        ) : (
          // Right layout (Homepage, Bootcamp)
          <div className="w-[90%] md:w-[80%] mx-auto py-4 flex items-center justify-between">
            <div className="flex flex-col">
              <h3 className={`text-[28px] font-medium text-white leading-[130%] tracking-[0.35%] ${fontClass}`}>
                {config.title}
              </h3>
              {location.pathname !== "/" && resolvedSubtitle && (
                <p className={`text-base text-white/80 mt-1 flex items-center ${subtitleFontClass}`}>
                  {resolvedSubtitle}
                </p>
              )}
            </div>

            <div className="flex items-center gap-6">
              {/* CTA Button - comes first for homepage */}
              {config.ctaType === "button" ? (
                <button
                  onClick={onCTAClick}
                  aria-label={formattedCtaText}
                  className={`bg-[#B8EF43] hover:bg-lime-300 text-black font-medium px-8 py-3 rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-lg whitespace-nowrap ${fontClass}`}
                >
                  {formattedCtaText}
                </button>
              ) : (
                <a
                  href={config.links?.[currency] || config.links?.INR || "#"}
                  onClick={onCTAClick}
                  className={`bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-5 py-2 md:py-[10px] w-full md:w-[213px] rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base md:text-xl ${fontClass}`}
                >
                  {formattedCtaText}
                </a>
              )}

              {/* Pricing on right layout - comes last */}
              {config.showPricing && price && (
                <>
                  <div className="h-12 w-px bg-white/70 hidden md:block" />
                  <div className="flex flex-col items-start">
                    <p className={`text-xl font-medium text-white ${fontClass}`}>
                      <span className="line-through">{strikePrice}</span>{" "}
                      <span>{price}</span>
                    </p>
                    {config.showCountdown && (
                      <p className={`text-sm text-gray-300 mt-1 ${subtitleFontClass}`}>
                        Offer expires in&nbsp;
                        {formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Sticky */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-black/80 backdrop-blur-md border-t border-white/30 shadow-lg z-50 font-fira-sans">
        {isMiddleLayout ? (
          // Middle layout mobile (Mastermind routes)
          <div className="w-[90%] md:w-[80%] mx-auto py-2 flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
            <div className="w-full flex flex-row md:items-start items-center justify-between md:justify-start space-y-0 md:space-y-2 sm:space-x-4">
              <div className="flex flex-col md:items-start">
                <p className={`text-[16px] sm:text-[28px] font-medium text-white leading-tight ${fontClass}`}>
                  {config.title}
                </p>
                {resolvedSubtitle && (
                  <p className={`text-xs sm:text-base flex items-center mt-1 sm:mt-0 sm:ml-4 text-white ${subtitleFontClass}`}>
                    {resolvedSubtitle}
                  </p>
                )}
              </div>

              {config.showPricing && (
                <div className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 sm:border-l border-gray-300 pt-2 sm:pt-0 sm:pl-4">
                  <p className={`text-[14px] sm:text-[18px] text-white line-through ${fontClass}`}>
                    {strikePrice}
                  </p>
                  <p className={`text-[16px] sm:text-[22px] font-bold text-white ${fontClass}`}>
                    {price}
                  </p>
                </div>
              )}
            </div>

            <a
              href={config.links?.[currency] || config.links?.INR || "#"}
              onClick={onCTAClick}
              className="bg-[#B8EF43] flex items-center justify-center hover:bg-lime-300 text-black font-normal px-5 py-2 md:py-[10px] w-full md:w-[213px] rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base md:text-xl font-fira-sans"
            >
              {formattedCtaText}
            </a>
          </div>
        ) : (
          // Right layout mobile (Homepage, Bootcamp)
          <div className={`w-full ${location.pathname === "/" ? "px-4 py-3" : "px-3 py-2"}`}>
            {location.pathname === "/" ? (
              // Homepage mobile
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className={`text-[13px] font-normal text-white leading-tight truncate ${fontClass}`}>
                    {config.title}
                  </h3>
                  {config.showPricing && price && (
                    <div className="mt-1 flex items-center gap-3">
                      <p className={`text-[10px] text-white ${fontClass}`}>
                        <span className="line-through">{strikePrice}</span>{" "}
                        <span className="">{price}</span>
                      </p>
                      {config.showCountdown && (
                        <p className={`text-[9px] text-white/50 whitespace-nowrap ${subtitleFontClass}`}>
                          Offer expires in:&nbsp;
                          {formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <button
                  onClick={onCTAClick}
                  aria-label={formattedCtaText}
                  className="shrink-0 bg-[#B8EF43] hover:bg-lime-300 text-black font-semibold px-2 py-2 rounded-[2px] transition-all duration-200 shadow-lg text-sm"
                >
                  {formattedCtaText}
                </button>
              </div>
            ) : (
              // Bootcamp mobile
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0 flex-1 pr-2">
                  <p className={`text-[12px] font-normal text-white leading-tight truncate ${fontClass}`}>
                    {config.title}
                  </p>
                  {resolvedSubtitle && (
                    <p className={`mt-0.5 text-[9px] text-white/80 truncate ${subtitleFontClass}`}>
                      {resolvedSubtitle}
                    </p>
                  )}
                </div>

                <button
                  onClick={onCTAClick}
                  aria-label={formattedCtaText}
                  className="shrink-0 bg-[#B8EF43] hover:bg-lime-300 active:bg-lime-400 text-black font-semibold px-3 py-1.5 rounded-[2px] transition-all duration-200 shadow-lg text-xs whitespace-nowrap"
                >
                  {formattedCtaText}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

WorkshopSticky.propTypes = {
  onLearningPopupOpen: PropTypes.func,
};

export default WorkshopSticky;
