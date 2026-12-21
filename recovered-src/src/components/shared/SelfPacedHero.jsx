import { useContext } from "react";
import { useLocation } from "react-router-dom";
import { trackCTAClick } from "../../utils/analytics";
import { getISTTime } from "../../utils/time";
import { CurrencyContext } from "../../context/CurrencyContext";

export default function SelfPacedHero() {
  const location = useLocation();
  const { currency } = useContext(CurrencyContext) || { currency: "INR" };

  // Determine route type
  const isAccelerator = location.pathname === "/ai-accelerator";
  const isEngAccelerator = location.pathname === "/engineering-accelerator";
  const isTools = location.pathname === "/ai-tools-deepdive";

  const scrollToPricing = (e) => {
    trackCTAClick(e, "join_now", {
      page: window.location.pathname,
      timestamp: getISTTime(),
    });

    // Scroll to pricing section
    const pricingSection = document.getElementById("pricing-section");
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Background images
  let bgImageMobile = "";
  let bgImageDesktop = "";
  if (isAccelerator) {
    bgImageMobile = "bg-[url('/accelerator/accheron.webp')]";
    bgImageDesktop = "md:bg-[url('/accelerator/accheron.webp')]";
  } else if (isEngAccelerator) {
    bgImageMobile = "bg-[url('/engacc/engaccm.webp')]";
    bgImageDesktop = "md:bg-[url('/engacc/engacc.webp')]";
  } else if (isTools) {
    bgImageMobile = "bg-[url('/tools/toolhero.webp')]";
    bgImageDesktop = "md:bg-[url('/tools/toolhero.webp')]";
  }

  // Title
  let title = "";
  if (isAccelerator) {
    title = "AI Generalist Accelerator Program";
  } else if (isEngAccelerator) {
    title = "AI Engineering Accelerator Program";
  } else if (isTools) {
    title = "AI Tools Mastery";
  }

  // Subtitle (only for Engineering Accelerator)
  const showSubtitle = isEngAccelerator;
  const subtitle = "Coding Experience Required";

  // Features data
  const acceleratorFeatures = {
    left: [
      "40+ hours of live AI training",
      "30+ hours of Project Mentorship",
      "AI tool deep dives and workflows",
    ],
    right: [
      "A Modern MBA",
      "Monetization playbooks",
      "1 year live AI updates",
    ],
  };

  const engAcceleratorFeatures = {
    left: [
      "70+ hours of live Engineering training",
      "Build 7+ real AI applications",
      "Deploy production-ready systems",
      "1 year live AI updates",
    ],
    right: [
      "Master enterprise AI tools",
      "Create your AI agent workforce",
      " Portfolio-ready projects",
    ],
  };

  // Description (only for Tools)
  const toolsDescription =
    "Go from learning AI to earning with AI, step-by-step guidance, deep dives into 20+ AI tools and workflows, and proven strategies to monetize your skills.";

  // Button text
  let buttonText = "";
  if (isTools) {
    const pricingData = {
      INR: { price: "₹1,00,000" },
      USD: { price: "$6000" },
    };
    const { price } = pricingData[currency] || pricingData.INR;
    buttonText = `Join Now for ${price}`;
  } else {
    buttonText = "Join the Accelerator";
  }


  const borderColor = "rgba(255, 255, 255, 0.20)";

  return (
    <div
      className={`relative w-full h-screen bg-black bg-cover bg-center bg-no-repeat ${bgImageMobile} ${bgImageDesktop} font-fira-sans overflow-hidden`}
      style={{ borderBottom: `1px solid ${borderColor}` }}
    >
      {/* Border Frame Container */}
      <div
        className={`relative z-10 flex flex-col justify-center h-full w-[90%] md:w-auto mx-auto md:mx-[153px] ${
          isTools
            ? ""
            : "border-l border-r border-white/20"
        }`}
        style={
          isTools
            ? {
                borderLeft: `1px solid ${borderColor}`,
                borderRight: `1px solid ${borderColor}`,
              }
            : {}
        }
      >
        {/* Content Wrapper */}
        <div
          className={`flex flex-col justify-center items-center h-full text-center ${
            isTools ? "px-4 md:px-0 max-w-2xl md:mx-auto" : "px-4 md:px-0"
          }`}
        >
          {/* Main Heading */}
          <h1
            className={`text-[28px] font-medium text-white mb-3 md:mb-6 leading-tight max-w-4xl ${
              isTools ? "md:text-[48px] md:mb-4" : "md:text-[40px]"
            }`}
          >
            {title}
          </h1>

          {/* Subtitle (only for Engineering Accelerator) */}
          {showSubtitle && (
            <div className="flex items-center gap-3 text-white text-sm md:text-base mb-6 md:mb-8">
              <span>{subtitle}</span>
            </div>
          )}

          {/* Features Grid (for Accelerator routes) */}
          {(isAccelerator || isEngAccelerator) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-6 md:mb-8 max-w-4xl">
              {/* Left Column */}
              <div className="space-y-3 md:space-y-4">
                {(isAccelerator
                  ? acceleratorFeatures.left
                  : engAcceleratorFeatures.left
                ).map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 text-white text-sm md:text-base"
                  >
                    <span className="text-white text-lg">✦</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Right Column */}
              <div className="space-y-3 md:space-y-4">
                {(isAccelerator
                  ? acceleratorFeatures.right
                  : engAcceleratorFeatures.right
                ).map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 text-white text-sm md:text-base"
                  >
                    <span className="text-white text-lg">✦</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Description (only for Tools) */}
          {isTools && (
            <p className="text-white/70 text-xs md:text-base font-[400] leading-relaxed mb-7">
              {toolsDescription}
            </p>
          )}

          {/* Button */}
          <div className="flex flex-row gap-4 justify-center">
            <button
              onClick={scrollToPricing}
              className={`bg-[#B8EF43] hover:bg-lime-300 text-black font-normal rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base ${
                isTools
                  ? "px-5 py-[10px] w-[213px]"
                  : "px-4 md:px-6 py-[8px] md:py-[10px] md:w-[213px]"
              }`}
            >
              {buttonText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
