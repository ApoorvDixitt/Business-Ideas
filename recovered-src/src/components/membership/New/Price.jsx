import { AiOutlineCheck } from "react-icons/ai";
import { useState } from "react";
import MemberPopup from "../MemberPopup";
import { trackCTAClick, trackEvent } from "../../../utils/analytics";
import { useContext } from "react";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { getISTTime } from "../../../utils/time";

const MemberPrice = () => {
  const [isMemberPopupOpen, setIsMemberPopupOpen] = useState(false);

  const { currency } = useContext(CurrencyContext);

  const pricingData = {
    INR: {
      price: "₹1,00,000",
      pricinglink: "https://rzp.io/rzp/toolsLP",
    },
    USD: {
      price: "$6000",
      pricinglink: "https://buy.stripe.com/5kQ14mbvZ73m9mbc4r5Jc3H",
    },
  };

  const { price } = pricingData[currency];

  const scheduleCall = (e) => {
    trackCTAClick(e, "schedule_call", {
      page: window.location.pathname,
      timestamp: getISTTime(),
    });

    setIsMemberPopupOpen(true);
  };

  const trackEnrollClick = (e) => {
    trackEvent("Website CTA Clicked", {
      cta_text: e.currentTarget.innerText,
      cta_type: "payment_link",
      page: window.location.pathname,
      timestamp: getISTTime(),
    });
  };

  const closeMemberPopup = () => setIsMemberPopupOpen(false);

  return (
    <div
      className="w-full bg-[#08090A] text-white font-fira-sans"
      id="pricing-section"
    >
      {/* Border Frame Container */}
      <div
        className="
      w-[90%] md:w-auto
      mx-auto md:mx-[153px]
      border-l border-r border-white/20
    "
      >
        <div className="w-[90%] mx-auto pt-10 pb-6 md:pt-16 md:pb-8">
          {/* Pricing Section */}
          <div className="mb-24">
            {/* Header */}
            <div className="mb-8">
              <p className="text-sm font-normal uppercase tracking-wide text-white">
                AI Learning To Earning Program
              </p>
              <h2 className="text-[28px] sm:text-[42px] font-medium">
                Learn how to turn your AI skills into income through real-world
                business strategies
              </h2>
            </div>

            {/* Pricing Box */}
            <div
              className="flex flex-col md:flex-row rounded-[2px] justify-start gap-7 items-start p-4 md:p-8 border border-white/20"
              style={{
                backgroundImage: "url('/aigf/pricebg.webp')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Price Section */}
              <div className="md:text-center border-b pb-8 md:pb-0 md:border-b-0 md:border-r p-2 md:py-4 md:px-12 w-full md:w-auto border-[#FFFFFF66]">
                <p className="text-[36px] font-medium text-white mb-1">
                  {price}
                </p>
                <p className="text-sm text-white mb-4 font-normal">
                  For 6 Months Program
                </p>

                <div className="flex flex-col gap-4 w-full">
                  <button
                    onClick={scheduleCall}
                    className="w-full border border-white/60 rounded-[2px] text-white hover:bg-black py-3 font-normal flex items-center justify-center"
                  >
                    Schedule a Call
                  </button>

                  <a
                    href={pricingData[currency].pricinglink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={trackEnrollClick}
                    className="bg-[#B8EF43] hover:bg-lime-300 w-full text-black font-normal px-5 py-[10px] md:w-[213px] rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base inline-flex items-center justify-center text-center"
                  >
                    Enrol Now
                  </a>
                </div>
              </div>

              {/* Features Section */}
              <div className="text-sm text-gray-300 mt-6 md:mt-0 md:ml-6">
                <h4 className="text-base md:text-xl font-medium text-white mb-4">
                  What will you get?
                </h4>
                <ul className="space-y-2">
                  <li className="flex items-center font-normal text-sm md:text-base">
                    <AiOutlineCheck className="text-white mr-2" />
                    Full access to Monetization With AI 101
                  </li>
                  <li className="flex items-center font-normal text-sm md:text-base">
                    <AiOutlineCheck className="text-white mr-2" />
                    Learn to pitch and sell AI services to real clients
                  </li>
                  <li className="flex items-center font-normal text-sm md:text-base">
                    <AiOutlineCheck className="text-white mr-2" /> Master cold
                    outreach, LinkedIn marketing, and lead generation
                  </li>
                  <li className="flex items-center font-normal text-sm md:text-base">
                    <AiOutlineCheck className="text-white mr-2" />
                    Build your personal brand with content, proof, and
                    positioning
                  </li>
                  <li className="flex items-center font-normal text-sm md:text-base">
                    <AiOutlineCheck className="text-white mr-2" /> Understand
                    revenue models like freelancing, consulting & subscriptions
                  </li>
                  <li className="flex items-center font-normal text-sm md:text-base">
                    <AiOutlineCheck className="text-white mr-2" /> Step-by-step
                    playbooks to launch your own AI-powered business
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <MemberPopup isOpen={isMemberPopupOpen} onClose={closeMemberPopup} />
    </div>
  );
};

export default MemberPrice;
