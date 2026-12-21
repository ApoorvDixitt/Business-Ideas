import { Check } from "lucide-react";
import { useState } from "react";
import { trackCTAClick, trackEvent } from "../../../utils/analytics";
import BotPopup from "../Botpop";
import { useContext } from "react";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { getISTTime } from "../../../utils/time";

const Pricing = () => {
  const { currency } = useContext(CurrencyContext);

  const pricingData = {
    INR: {
      price7day: "₹1,00,000",
      price14day: "₹2,50,000",
      pricinglink: "https://rzp.io/rzp/14dayLP",
    },
    USD: {
      price7day: "$3000",
      price14day: "$15,000",
      pricinglink: "https://buy.stripe.com/aFa14mgQjdrKcyn2tR5Jc3G",
    },
  };

  const [isBotPopupOpen, setIsBotPopupOpen] = useState(false);

  const openBotPopup = (e) => {
    trackCTAClick(e, "apply_now", {
      page: window.location.pathname,
      timestamp: getISTTime(),
    });

    setIsBotPopupOpen(true);
  };

  const closeBotPopup = () => setIsBotPopupOpen(false);

  // Track click for Enroll Now button
  const trackClick = (e, program) => {
    trackEvent("Enroll Now Clicked", {
      cta_text: e.currentTarget.innerText,
      cta_type: "enroll_now",
      program,
      page: window.location.pathname,
      timestamp: getISTTime(),
    });
  };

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
      <div className="w-[90%] md:w-auto mx-auto md:mx-[153px] border-l border-r border-white/20">
        <div className="w-[90%] mx-auto pt-10 pb-10 sm:pb-20 md:pt-16 md:pb-16">
          <div className="mb-8 md:mb-10">
            <p className="text-sm font-normal uppercase tracking-wide text-white">
              Expert-Led Learning
            </p>
            <h1 className="text-[28px] sm:text-[42px] font-medium font-fira-sans text-white">
              Pricing
            </h1>
          </div>
          <div className="p-5 hidden md:block md:p-0 md:pb-8 text-left border-b border-white/15 md:border-0">
            <h2 className="text-2xl md:text-[32px] font-fira-sans text-white mb-2">
              14-Day AI Training Program
            </h2>
            <p className="text-white/70 text-sm md:text-base font-fira-sans mb-0">
              Master AI Tools and Development through an Intensive Hands-On
              Learning Experience
            </p>
          </div>

          <div className="w-full grid grid-cols-1 gap-6">
            {/* 7-Day AI Training Program Card */}
            {/* <div className="border border-white/60 rounded-xl flex flex-col">
            <div
              className="p-5 md:p-8 bg-[#171717] rounded-xl"
            
            >
              <h2 className="text-2xl md:text-[32px] font-medium font-mackinac text-white mb-2">
                7-Day AI Training Program
              </h2>
              <p className="text-[#FFFFFF]/70 mb-6 text-sm md:text-base">
                Master AI Tools and Development through an Intensive Hands-On
                Learning Experience
              </p>
              <div className="text-3xl md:text-[42px] font-medium font-mackinac text-white">
                {pricingData[currency].price7day}
              </div>
            </div>

            <div className="p-5 md:p-8 flex-grow flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-medium text-white mb-4">
                  What will you get?
                </h3>
                <ul className="space-y-3 text-sm md:text-base">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-white mr-2 mt-1 flex-shrink-0" />
                    <span className="text-[#FFFFFF]/70">
                      Complete 7-day intensive training
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-white mr-2 mt-1 flex-shrink-0" />
                    <span className="text-[#FFFFFF]/70">
                      Live interactive sessions with industry experts
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-white mr-2 mt-1 flex-shrink-0" />
                    <span className="text-[#FFFFFF]/70">
                      Hands-on projects and assignments
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-white mr-2 mt-1 flex-shrink-0" />
                    <span className="text-[#FFFFFF]/70">
                      Access to session recordings
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-white mr-2 mt-1 flex-shrink-0" />
                    <span className="text-[#FFFFFF]/70">
                      Certificate of completion
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-white mr-2 mt-1 flex-shrink-0" />
                    <span className="text-[#FFFFFF]/70">Community access</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col md:flex-row gap-4 mt-8">
                <button
                  onClick={openBotPopup}
                  className="w-full border border-white/60 rounded-md hover:bg-black text-white py-3 font-medium flex items-center justify-center"
                >
                  Schedule a Call
                 
                </button>
                  <a
                  href="https://rzp.io/rzp/z8T6Kfh3"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => trackClick(e, "7-Day")}
                 className="bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-full text-center rounded-lg transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base"
                >
                  Enroll Now
               
                </a>
              </div>
            </div>
          </div> */}

            {/* 14-Day AI Training Program Card — full width like fellowship Price.jsx */}
            <div
              className="w-full border border-white/20 rounded-[2px] flex flex-col bg-[#08090A] relative overflow-hidden"
              style={{
                backgroundImage: "url('/aigf/pricebg.webp')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* White Shining Gradient from Top Right */}
              <div
                className="absolute top-0 right-0 w-[60%] h-60 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at top right, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.1) 40%, transparent 70%)",
                }}
              />

              {/* Mobile layout: unchanged */}
              <div className="md:hidden p-5 rounded-[2px] relative z-10">
                <h2 className="text-2xl font-medium font-fira-sans text-white mb-2 text-left">
                  14-Day AI Training Program
                </h2>
                <p className="text-white/70 text-sm font-fira-sans mb-6 text-left">
                  Master AI Tools and Development through an Intensive Hands-On
                  Learning Experience
                </p>
                <div className="text-4xl font-medium font-fira-sans text-white text-left">
                  {pricingData[currency].price14day}
                </div>
              </div>
              <div className="md:hidden w-full h-[1px] bg-white/15" />
              <div className="md:hidden p-5 flex flex-col bg-[#08090A]">
                <div>
                  <h3 className="text-xl font-medium font-fira-sans text-white mb-4">
                    What will you get?
                  </h3>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-white mr-2 mt-1 flex-shrink-0" />
                      <span className="text-[#FFFFFF]/70">
                        1 year live AI updates
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-white mr-2 mt-1 flex-shrink-0" />
                      <span className="text-[#CFCFCFE5]/90 font-fira-sans">
                        Everything in Essential Experience
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-white mr-2 mt-1 flex-shrink-0" />
                      <span className="text-[#CFCFCFE5]/90 font-fira-sans">
                        Plus 30+ hours of mentored office hours
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-white mr-2 mt-1 flex-shrink-0" />
                      <span className="text-[#CFCFCFE5]/90 font-fira-sans">
                        Personalized project guidance
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-white mr-2 mt-1 flex-shrink-0" />
                      <span className="text-[#CFCFCFE5]/90 font-fira-sans">
                        Extended access to mentors for real-world implementation
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-white mr-2 mt-1 flex-shrink-0" />
                      <span className="text-[#CFCFCFE5]/90 font-fira-sans">
                        Advanced project portfolio development
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-white mr-2 mt-1 flex-shrink-0" />
                      <span className="text-[#CFCFCFE5]/90 font-fira-sans">
                        Priority support during and after the program
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-white mr-2 mt-1 flex-shrink-0" />
                      <span className="text-[#CFCFCFE5]/90 font-fira-sans">
                        VIP community access
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col gap-4 mt-8">
                  <button
                    onClick={openBotPopup}
                    className="w-full text-white border border-white/15 rounded-[2px] hover:bg-white hover:text-black py-3 font-medium font-fira-sans flex items-center justify-center transition-colors"
                  >
                    Schedule a Call
                  </button>
                  <a
                    href={pricingData[currency].pricinglink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => trackClick(e, "14-Day")}
                    className="bg-[#B8EF43] hover:bg-lime-300 text-black text-center font-normal font-fira-sans px-5 py-[10px] w-full rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base"
                  >
                    Enroll Now
                  </a>
                </div>
              </div>

              {/* Desktop layout: exactly like Price.jsx (77-133) — flex row, left price+buttons, right features */}
              <div className="hidden md:block relative z-10">
                <div className="flex flex-col md:flex-row rounded-[2px] justify-start gap-7 items-start md:items-stretch p-4 md:py-8 md:px-4 lg:px-6 w-full min-h-0">
                  {/* Price Section — tighter horizontal padding so CTAs use column width */}
                  <div className="md:text-center border-b pb-8 md:pb-0 md:border-b-0 md:border-r p-2 md:py-4 md:px-3 lg:px-4 w-full md:min-w-[260px] md:w-[32%] md:shrink-0 border-[#FFFFFF66]">
                    <p className="text-[36px] font-medium font-fira-sans text-white mb-1">
                      {pricingData[currency].price14day}
                    </p>
                    <p className="text-sm text-white mb-4 font-normal font-fira-sans">
                      For 14-Day Program
                    </p>

                    <div className="flex flex-col gap-4 mt-2 w-full">
                      <a
                        href={pricingData[currency].pricinglink}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => trackClick(e, "14-Day")}
                        className="bg-[#B8EF43] hover:bg-lime-300 text-black font-normal font-fira-sans px-5 py-[10px] w-full rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base flex items-center justify-center text-center"
                      >
                        Enroll Now
                      </a>
                      <button
                        type="button"
                        onClick={openBotPopup}
                        className="w-full text-white border border-white/15 rounded-[2px] hover:bg-white hover:text-black py-3 font-medium font-fira-sans flex items-center justify-center transition-colors"
                      >
                        Schedule a Call
                      </button>
                    </div>
                  </div>

                  {/* Features Section — flex-1 fills remaining width */}
                  <div className="flex-1 min-w-0 text-sm text-gray-300 mt-6 md:mt-0 md:ml-6 md:flex md:flex-col md:justify-center">
                    <h4 className="text-base md:text-xl font-medium text-white mb-4 font-fira-sans">
                      What will you get?
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <Check className="h-5 w-5 text-white mr-2 mt-1 flex-shrink-0" />
                        <span className="text-[#FFFFFF]/70">
                          1 year live AI updates
                        </span>
                      </li>
                      <li className="flex items-center font-normal text-sm md:text-base">
                        <Check className="h-5 w-5 text-white mr-2 flex-shrink-0" />
                        <span className="text-[#CFCFCFE5]/90 font-fira-sans">
                          Everything in Essential Experience
                        </span>
                      </li>
                      <li className="flex items-center font-normal text-sm md:text-base">
                        <Check className="h-5 w-5 text-white mr-2 flex-shrink-0" />
                        <span className="text-[#CFCFCFE5]/90 font-fira-sans">
                          Plus 30+ hours of mentored office hours
                        </span>
                      </li>
                      <li className="flex items-center font-normal text-sm md:text-base">
                        <Check className="h-5 w-5 text-white mr-2 flex-shrink-0" />
                        <span className="text-[#CFCFCFE5]/90 font-fira-sans">
                          Personalized project guidance
                        </span>
                      </li>
                      <li className="flex items-center font-normal text-sm md:text-base">
                        <Check className="h-5 w-5 text-white mr-2 flex-shrink-0" />
                        <span className="text-[#CFCFCFE5]/90 font-fira-sans">
                          Extended access to mentors for real-world
                          implementation
                        </span>
                      </li>
                      <li className="flex items-center font-normal text-sm md:text-base">
                        <Check className="h-5 w-5 text-white mr-2 flex-shrink-0" />
                        <span className="text-[#CFCFCFE5]/90 font-fira-sans">
                          Advanced project portfolio development
                        </span>
                      </li>
                      <li className="flex items-center font-normal text-sm md:text-base">
                        <Check className="h-5 w-5 text-white mr-2 flex-shrink-0" />
                        <span className="text-[#CFCFCFE5]/90 font-fira-sans">
                          Priority support during and after the program
                        </span>
                      </li>
                      <li className="flex items-center font-normal text-sm md:text-base">
                        <Check className="h-5 w-5 text-white mr-2 flex-shrink-0" />
                        <span className="text-[#CFCFCFE5]/90 font-fira-sans">
                          VIP community access
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BotPopup isOpen={isBotPopupOpen} onClose={closeBotPopup} />
    </div>
  );
};

export default Pricing;
