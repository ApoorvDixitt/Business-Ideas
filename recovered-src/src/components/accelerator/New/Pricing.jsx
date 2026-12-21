import { useState } from "react";
import { Check } from "lucide-react";
import AccPopup from "../AccPop";
import { trackCTAClick, trackEvent } from "../../../utils/analytics";
import { useContext } from "react";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { getISTTime } from "../../../utils/time";

const PricingSection = () => {
  const [isAccPopupOpen, setIsAccPopupOpen] = useState(false);

  const { currency } = useContext(CurrencyContext);

  // Complete pricing data for both currencies
  const pricingData = {
    INR: {
      price: "₹3,50,000",
      originalPrice: "₹6,00,000",
      savings: "₹2.5L+",
      totalValue: "₹6,00,000",
      paymentLink: "https://payments.outskill.com/pay/6a2704b5-1178-412a-bb40-47bbfac71691/INR",
      features: [
        {
          name: "14-Day Live AI Training",
          value: "₹1,00,000",
        },
        {
          name: "AI Tool Deepdive + Workflows",
          value: "₹50,000",
        },
        {
          name: "Monetization With AI 101",
          value: "₹50,000",
        },
        {
          name: "Kairos MBA",
          value: "₹2,50,000",
        },
        {
          name: "52+ Live Sessions",
          value: "₹1,50,000",
        },
      ],
    },
    USD: {
      price: "$9,999",
      originalPrice: "$15,000",
      savings: "$5,000+",
      totalValue: "$15,000",
      paymentLink: "https://payments.outskill.com/pay/2983dc16-0b9d-49b6-a7dd-8aabe2cffc06/USD", // You can update this with USD payment link
      features: [
        {
          name: "14-Day Live AI Training",
          value: "$4500",
        },
        {
          name: "AI Tool Deepdive + Workflows",
          value: "$1000",
        },
        {
          name: "Monetization With AI 101",
          value: "$1000",
        },
        {
          name: "Kairos MBA",
          value: "$5000",
        },
        {
          name: "54+ Live Sessions",
          value: "$3500",
        },
        // {
        //   name: "Bonus AI Tools",
        //   value: "$1600",
        // },
      ],
    },
  };

  // Get current currency data
  const currentPricing = pricingData[currency];

  const openAccPopup = (e) => {
    trackCTAClick(e, "apply_now", {
      page: window.location.pathname,
      timestamp: getISTTime(),
    });

    setIsAccPopupOpen(true);
  };

  const trackClick = (e, program) => {
    trackEvent("Enroll Now Clicked", {
      cta_text: e.currentTarget.innerText,
      cta_type: "enroll_now",
      program,
      page: window.location.pathname,
      timestamp: getISTTime(),
    });
  };

  const closeAccPopup = () => setIsAccPopupOpen(false);

  return (
    <div
      id="pricing-section"
      className="w-full bg-[#08090A] font-fira-sans"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.15)",
        borderBottom: "1px solid rgba(255,255,255,0.15)",
      }}
    >
      {/* Border Frame Container */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px] py-10 sm:py-20"
        style={{
          borderLeft: "1px solid rgba(255,255,255,0.15)",
          borderRight: "1px solid rgba(255,255,255,0.15)",
          borderBottom: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        {/* Content */}
        <div className="px-4 md:px-[60px]">
          {/* Header */}
          <div className="text-center mb-6 md:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-medium font-fira-sans text-white mb-3 md:mb-4 px-1">
              Everything Worth {currentPricing.originalPrice} — Yours for{" "}
              {currentPricing.price}
            </h2>
            <p className="text-base md:text-lg text-white/80 max-w-3xl mx-auto px-1 font-fira-sans">
              Join the accelerator program today and get access to everything
              you need to succeed in the AI-first world
            </p>
          </div>

          {/* Pricing Card */}
          <div className="border border-white/15 rounded-[2px] flex flex-col bg-[#08090A] relative overflow-hidden">
            {/* White Shining Gradient from Top Right */}
            <div
              className="absolute top-0 right-0 w-[60%] h-60 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at top right, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.1) 40%, transparent 70%)",
              }}
            />
            <div className="p-5 md:p-8 rounded-[2px] relative z-10">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-medium font-fira-sans text-white mb-2">
                The AI Generalist Accelerator
              </h3>
              <p className="text-sm md:text-base text-white/70 mb-2 font-fira-sans">
                Complete program with mentorship and bonuses
              </p>
             
              <div className="flex flex-wrap items-center gap-2 md:gap-3">
                <span className="text-3xl sm:text-4xl md:text-5xl font-medium font-fira-sans text-white">
                  {currentPricing.price}
                </span>
                <span className="text-base md:text-lg text-white/60 line-through font-fira-sans">
                  {currentPricing.originalPrice}
                </span>
                <span className="text-[#B8EF43] px-2 py-0.5 md:px-3 md:py-1 text-sm md:text-base font-normal font-fira-sans">
                  Save {currentPricing.savings}
                </span>
              </div>
            </div>

            {/* Border separator between price and features section */}
            <div className="w-full h-[1px] bg-white/15"></div>

            <div className="p-5 md:p-8 flex-grow flex flex-col justify-between bg-[#08090A]">
              <div>
                <h3 className="text-xl font-medium font-fira-sans text-white mb-4">
                  What will you get?
                </h3>
                <div className="space-y-3 text-sm md:text-base mb-6 md:mb-8">
                  {currentPricing.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-start md:items-center gap-2 md:gap-3">
                        <Check className="h-5 w-5 text-white mr-2 mt-1 flex-shrink-0" />
                        <span className="text-white font-fira-sans">
                          {feature.name}
                        </span>
                      </div>
                      <span className="text-sm md:text-lg font-medium text-white ml-2 font-fira-sans">
                        {feature.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Total Value */}
                <div className="border-t border-b border-white/15 py-3 md:py-4 mb-3 md:mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-base md:text-lg font-normal text-white font-fira-sans">
                      TOTAL VALUE
                    </span>
                    <span className="text-base md:text-lg font-normal text-white line-through font-fira-sans">
                      {currentPricing.totalValue}
                    </span>
                  </div>
                </div>

                {/* Your Price */}
                <div className="flex items-center justify-between mb-6 md:mb-8">
                  <span className="text-base md:text-lg font-normal text-white font-fira-sans">
                    YOUR PRICE
                  </span>
                  <div className="flex items-center gap-1 md:gap-2">
                    <span className="text-xl md:text-2xl font-normal text-[#B8EF43] font-fira-sans">
                      {currentPricing.price}
                    </span>
                  </div>
                </div>
              </div>

              {/* CTA Buttons - Flex column on mobile, row on desktop */}
              <div className="flex flex-col md:flex-row gap-4 mt-8">
                <button
                  onClick={openAccPopup}
                  className="w-full text-white border border-white/15 rounded-[2px] hover:bg-white hover:text-black py-3 font-medium font-fira-sans flex items-center justify-center transition-colors"
                >
                  Schedule a Call
                </button>
                <a
                  href={currentPricing.paymentLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => trackClick(e, "Accelerator")}
                  className="bg-[#B8EF43] hover:bg-lime-300 text-black text-center font-normal font-fira-sans px-5 py-[10px] w-full rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base"
                >
                  Enrol Now
                </a>
              </div>

              <p className="text-center text-white/70 text-xs md:text-sm font-fira-sans mt-4">
                Payment plans available
              </p>
            </div>
          </div>
        </div>
      </div>
      <AccPopup isOpen={isAccPopupOpen} onClose={closeAccPopup} />
    </div>
  );
};

export default PricingSection;
