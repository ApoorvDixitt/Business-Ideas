import { useState, useEffect, useContext } from "react";
import { useLocation } from "react-router-dom";
import { CurrencyContext } from "../../context/CurrencyContext";
import { getStickyConfig } from "../../utils/stickyConfig";
import { setupStickyVisibility, handleCTAClick, formatCTAText } from "../../utils/stickyUtils";

const SelfPacedSticky = () => {
  const location = useLocation();
  const config = getStickyConfig(location.pathname);

  // If no config found, don't render
  if (!config) return null;

  // Only render for self-paced routes
  const isSelfPacedRoute =
    location.pathname === "/ai-accelerator" ||
    location.pathname === "/engineering-accelerator" ||
    location.pathname === "/ai-tools-deepdive";

  if (!isSelfPacedRoute) return null;

  const { currency } = useContext(CurrencyContext) || { currency: "INR" };
  const [showSticky, setShowSticky] = useState(false);

  // Handle scroll visibility
  useEffect(() => {
    const cleanup = setupStickyVisibility(config, setShowSticky);
    return cleanup;
  }, [config.scrollThreshold]);

  // Don't render if not visible
  if (!showSticky) return null;

  // Format CTA text
  const formattedCtaText = formatCTAText(config.ctaText);

  // Handle CTA click
  const onCTAClick = (e) => {
    handleCTAClick(config, location.pathname, currency);
  };

  const fontClass = config.useFiraSans ? "font-fira-sans" : "font-mackinac";
  const subtitleFontClass = config.useFiraSans ? "font-fira-sans" : "font-figtree";

  return (
    <>
      {/* Desktop Sticky */}
      <div className="hidden md:block fixed bottom-0 left-0 w-full bg-black/60 backdrop-blur-md border-t border-white/40 shadow-lg z-50 font-fira-sans">
        <div className="w-[90%] md:w-[80%] mx-auto py-4 flex items-center justify-between">
          <div className="flex flex-col">
            <h3 className={`text-[28px] font-medium text-white leading-tight ${fontClass}`}>
              {config.title}
            </h3>
            {config.subtitle && (
              <p className={`text-base text-white/80 mt-1 flex items-center ${subtitleFontClass}`}>
                {config.subtitle}
              </p>
            )}
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={onCTAClick}
              aria-label={formattedCtaText}
              className={`bg-[#B8EF43] hover:bg-lime-300 text-black font-medium px-8 py-3 rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-lg whitespace-nowrap ${fontClass}`}
            >
              {formattedCtaText}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sticky */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 w-full bg-black/80 backdrop-blur-md border-t border-white/30 shadow-lg z-50 font-fira-sans"
        style={{
          paddingBottom: "max(8px, env(safe-area-inset-bottom))",
          WebkitBackdropFilter: "blur(8px)",
        }}
      >
        <div className="w-full px-3 py-2">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0 flex-1 pr-2">
              <p className={`text-[12px] font-normal text-white leading-tight truncate ${fontClass}`}>
                {config.title}
              </p>
              {config.subtitle && (
                <p className={`mt-0.5 text-[9px] text-white/80 truncate ${subtitleFontClass}`}>
                  {config.subtitle}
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
        </div>
      </div>
    </>
  );
};

export default SelfPacedSticky;
