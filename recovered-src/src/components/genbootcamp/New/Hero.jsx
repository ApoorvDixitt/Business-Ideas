import { useState, useEffect } from "react";
import { trackCTAClick } from "../../../utils/analytics";
import { getISTTime } from "../../../utils/time";
import { getRollingBootcampFriday, formatDateOnly } from "../../../utils/dates";

export default function Hero() {
  const [startDate, setStartDate] = useState(() =>
    formatDateOnly(getRollingBootcampFriday(), true)
  );

  useEffect(() => {
    const update = () =>
      setStartDate(formatDateOnly(getRollingBootcampFriday(), true));
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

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

  return (
    <div
      className="relative w-full h-screen bg-black bg-cover bg-center bg-no-repeat bg-[url('/bootcamp/bootcamphero.webp')] font-fira-sans overflow-hidden"
      style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.20)" }}
    >
      {/* Border Frame Container */}
      <div className="relative z-10 flex flex-col justify-center h-full w-[90%] md:w-auto mx-auto md:mx-[153px] border-l border-r border-white/20">
        {/* Content Wrapper */}
        <div className="flex flex-col justify-center items-center h-full text-center px-4 md:px-0">
          {/* Badge */}
          <div className="bg-white/10 backdrop-blur-sm px-2 py-1 md:px-4 md:py-2 rounded-[2px] mb-4 md:mb-8">
            <span className="text-white text-[10px] md:text-sm font-medium">
              ◆ 7-Day Training + 7-Day Office Hours ◆
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-[30px] md:text-[40px] font-medium text-white mb-3 md:mb-6 leading-tight max-w-4xl">
            AI Generalist Bootcamp
          </h1>

          {/* Subtitle */}
          <p className="text-white/50 text-xs md:text-base font-normal mb-6 max-w-2xl leading-relaxed">
            Master AI Tools and Development through an
            <br /> Intensive Hands-On Learning Experience
          </p>

          {/* Features */}
          {/* <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-3">
          <div className="flex items-center gap-1 text-gray-300">
           <img src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osc1.svg" className="md:h-5 h-[14px] " />
            <span className="text-xs md:text-base">6 Months</span>
          </div>
          
          <div className="flex items-center gap-1 text-gray-300">
             <img src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osc2.svg" className="md:h-5 h-[14px]" />
            <span className="text-xs md:text-base">Hybrid Mode</span>
          </div>
          
          <div className="flex items-center gap-1 text-gray-300">
               <img src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osc3.svg" className="md:h-5 h-[14px]" />
            <span className="text-xs md:text-base">150+ Countries</span>
          </div>
        </div> */}

          {/* Date and Time */}
          <div className="flex  md:flex-row  justify-center gap-8 md:gap-16 md:mb-8 mb-6">
            <div className="text-center">
              <div className="text-gray-400 text-xs md:text-sm mb-1 ">
                Start Date
              </div>
              <div className="text-white text-xs md:text-lg font-medium">
                {startDate}
              </div>
            </div>
            <div className="text-center">
              <div className="text-gray-400 text-xs md:text-sm mb-1">
                Start Time
              </div>
              <div className="text-white text-xs md:text-lg font-medium">
                11 AM IST
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-row gap-4 justify-center">
            <button
              onClick={scrollToPricing}
              className="bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-4 md:px-6 py-[8px] md:py-[10px] md:w-[213px] rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base"
            >
              Apply Now
            </button>
          </div>
          <div className="flex items-center gap-5 md:gap-10 mt-10 text-white">
            {/* Learners */}
            <div>
              <div className="text-lg md:text-2xl font-normal">20M+</div>
              <div className="text-[16px] md:text-base text-gray-400 mt-1">
                Learners Globally
              </div>
            </div>

            {/* Divider */}
            <div className="h-11 w-[1px] bg-white/20" />

            {/* Countries */}
            <div>
              <div className="text-lg md:text-2xl font-normal">150+</div>
              <div className="text-[16px] md:text-base text-gray-400 mt-1">
                Countries
              </div>
            </div>

            {/* Divider */}
            <div className="h-11 w-[1px] bg-white/20" />

            {/* Rating */}
            <div>
              <div className="text-lg md:text-2xl font-normal">4.8/5</div>
              <div className="text-[16px] md:text-base text-gray-400 mt-1">
                Rating
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
