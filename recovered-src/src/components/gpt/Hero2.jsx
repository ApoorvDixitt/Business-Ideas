import { appendUTMParams } from "../../context/UTM";
import { getHotstarSchedule } from "../../utils/hotstarSchedule";

const Hero2 = () => {
  const { formUrl, dateOnly, timeOnly } = getHotstarSchedule();
  const originalPrice = "₹4,999";
  const formUrl2 = "https://applications.outskill.com/1426/18833";
  const applyUrl = appendUTMParams(formUrl2);

  const handleButtonClick = () => {
    window.location.href = applyUrl;
  };

  return (
    <div
      className="relative w-full h-[650px] md:h-screen overflow-hidden bg-cover bg-center md:bg-[url('/gpt/gptherodesk.webp')] bg-[url('/gpt/herogpt.webp')] font-fira-sans md:py-3"
      style={{
        borderBottom: "1px solid rgba(255, 255, 255, 0.20)",
      }}
    >
      {/* Content Container with side borders */}
      <div
        className="relative z-10 flex flex-col h-full w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
          borderRight: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        {/* Logo — always at top */}
        <div className="w-[30%] md:w-[13%] md:pl-[60px] px-4 md:px-0 py-4 mt-4">
          <img
            src="/gpt/osnew.svg"
            alt="Available seats"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Main content — vertically centered in remaining space */}
        <div className="flex-1 flex flex-col justify-center">
          {/* ===== HEADING + SUBHEADING — left aligned ===== */}
          <div className="md:pl-[60px] px-4 md:px-0">
            <h1 className="text-[28px] md:text-[48px] font-medium text-white leading-tight font-fira-sans w-[90%] md:max-w-3xl mb-3">
              Unlock AI Skills to Dominate your Career, &amp; Boost Productivity
            </h1>

            <p className="font-normal text-[14px] md:text-[18px] leading-relaxed text-white/70 w-[90%] md:max-w-[600px] font-fira-sans mb-3">
              Master Practical AI Skills You Can Use Right Away To Work Faster,
              Smarter, and Better—Even If You&apos;re New to AI 🚀
            </p>

            {/* Date & Time - Mobile: Above button */}
            <div className="flex flex-row gap-8 mb-4 md:mb-0 md:hidden mt-8">
              <div>
                <div className="text-gray-300 text-xs">Start Date</div>
                <div className="text-white text-sm font-medium">
                  {/* {dateOnly || "Coming Soon"} */}
                  7th & 8th March, 2026
                </div>
              </div>
              <div>
                <div className="text-gray-300 text-xs">Start Time</div>
                <div className="text-white text-sm font-medium">
                  {timeOnly || "TBA"}
                </div>
              </div>
            </div>

            {/* Button + Date & Time Row */}
            <div className="flex items-start md:items-center flex-col md:flex-row gap-4 md:gap-6 mt-4 md:mt-8">
              <button
                onClick={handleButtonClick}
                className="border border-[#62626266]/40 bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-4 md:px-10 py-3 rounded-[4px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base md:text-[18px] font-fira-sans"
              >
                Register now for{" "}
                <span className="line-through text-sm md:text-base">
                  {originalPrice}
                </span>{" "}
                Free
              </button>

              {/* Divider Line */}
              <div className="h-8 w-[1px] bg-gray-500 hidden md:block" />

              {/* Date & Time - Desktop: Right side of button */}
              <div className="hidden md:flex flex-row gap-8">
                <div>
                  <div className="text-gray-300 text-xs">Start Date</div>
                  <div className="text-white text-sm md:text-base font-medium">
                    {/* {dateOnly || "Coming Soon"} */}
                    7th & 8th March, 2026
                  </div>
                </div>
                <div>
                  <div className="text-gray-300 text-xs">Start Time</div>
                  <div className="text-white text-sm md:text-base font-medium">
                    {timeOnly || "TBA"}
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-5 md:gap-10 mt-10 text-white">
              {/* Learners */}
              <div>
                <div className="text-lg md:text-2xl font-normal">20M+</div>
                <div className="text-[14px] md:text-base text-gray-400 mt-1">
                  Learners Globally
                </div>
              </div>

              {/* Divider */}
              <div className="h-11 w-[1px] bg-white/20" />

              {/* Countries */}
              <div>
                <div className="text-lg md:text-2xl font-normal">150+</div>
                <div className="text-[14px] md:text-base text-gray-400 mt-1">
                  Countries
                </div>
              </div>

              {/* Divider */}
              <div className="h-11 w-[1px] bg-white/20" />

              {/* Rating */}
              <div>
                <div className="text-lg md:text-2xl font-normal">4.8/5</div>
                <div className="text-[14px] md:text-base text-gray-400 mt-1">
                  Rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero2;
