import { useRef } from "react";
import { appendUTMParams } from "../../context/UTM";
import { getHotstarSchedule } from "../../utils/hotstarSchedule";

const BonusLearningSection = () => {
  const sliderRef = useRef(null);
  const { formUrl } = getHotstarSchedule();
  const formUrl2 = "https://applications.outskill.com/1426/18833";

  const images = [
    "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/b1.webp",
    "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/b2.webp",
    "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/b3.webp",
    "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/b4.webp",
  ];

  const bonuses = [
    { num: 1, text: "List of Gold Standard Hidden Prompts (3000+)" },
    {
      num: 2,
      text: "A roadmap for you to become an AI Generalist in 2026 with 250+ resources",
    },
    {
      num: 3,
      text: "Hands on AI Practice Workbooks to build projects (Step by step guides to Building Products, Films, Landing Pages, Web Apps, Automations)",
    },
    {
      num: 4,
      text: "A certificate if you have 90%+ attendance",
    },
  ];

  const scroll = (dir) => {
    if (!sliderRef.current) return;
    const scrollAmount = 400; // Card width + gap
    sliderRef.current.scrollBy({
      left: dir === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div
      data-section-theme="light"
      className="w-full font-fira-sans bg-white"
      style={{
        borderTop: "1px solid #08090A33",
        borderBottom: "1px solid #08090A33",
      }}
    >
      {/* Container with left and right borders */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid #08090A33",
          borderRight: "1px solid #08090A33",
        }}
      >
        {/* Content with 60px left padding */}
        <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px] py-12 md:py-16">
          <h1 className="text-2xl md:text-3xl font-medium mb-8 md:mb-12 text-center text-black font-fira-sans">
            And Also Enjoy{" "}
            <span className="relative inline-block">
              Bonuses Worth{" "}
              <span className="text-white bg-black px-2">₹5000</span> for FREE!
            </span>
          </h1>

          {/* Mobile: Flex column */}
          <div className="flex flex-col gap-6 md:hidden">
            {bonuses.map((bonus, index) => (
              <div
                key={bonus.num}
                className="relative flex items-center justify-start text-white rounded-[2px] py-6 px-6 md:px-10 h-[170px] border border-white/20 overflow-hidden"
                style={{
                  backgroundColor: "#141414",
                  backgroundImage:
                    "linear-gradient(to top, rgba(0, 0, 0, 0.3), transparent)",
                }}
              >
                <img
                  src={images[index]}
                  alt={`Bonus ${bonus.num}`}
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 h-full w-auto z-0"
                />
                <div className="relative z-10 text-2xl md:text-4xl font-medium mr-4 text-white">
                  {bonus.num}
                </div>
                <p className="relative z-10 text-base md:text-lg text-white">
                  {bonus.text}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop: Slider */}
          <div className="hidden md:block relative">
            {/* Navigation Buttons */}
            <div className="flex justify-end gap-3 mb-6">
              <button
                onClick={() => scroll("prev")}
                className="w-10 h-10 border border-black/40 rounded-[2px] flex items-center justify-center bg-white hover:bg-black/5 transition-colors"
              >
                ←
              </button>
              <button
                onClick={() => scroll("next")}
                className="w-10 h-10 bg-black text-white rounded-[2px] flex items-center justify-center hover:bg-black/90 transition-colors"
              >
                →
              </button>
            </div>

            {/* Slider Container */}
            <div className="overflow-hidden">
              <div
                ref={sliderRef}
                className="flex gap-6 overflow-x-auto scrollbar-hide"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {bonuses.map((bonus, index) => (
                  <div
                    key={bonus.num}
                    className="relative flex items-center justify-start text-white rounded-[2px] py-6 px-10 shadow-lg h-[250px] border border-white/20 flex-shrink-0  w-[380px] overflow-hidden"
                    style={{
                      backgroundColor: "#141414",
                      backgroundImage:
                        "linear-gradient(to top, rgba(0, 0, 0, 0.3), transparent)",
                    }}
                  >
                    <img
                      src={images[index]}
                      alt={`Bonus ${bonus.num}`}
                      className="absolute right-0 top-1/2 transform -translate-y-1/2 h-full w-auto z-0"
                    />
                    <div className="relative z-10 text-4xl font-medium mr-4 text-white">
                      {bonus.num}
                    </div>
                    <p className="relative z-10 text-base md:text-lg text-white">
                      {bonus.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-10">
            <button
              onClick={() => {
                const applyUrl = appendUTMParams(formUrl2);
                window.location.href = applyUrl;
              }}
              className="text-white text-base md:text-xl font-semibold px-8 py-3 md:py-4 rounded-[2px] w-full md:w-auto md:min-w-[300px] bg-black hover:bg-black/90 transition-colors cursor-pointer"
            >
              Register Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BonusLearningSection;
