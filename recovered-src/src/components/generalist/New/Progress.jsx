import { Link } from "react-router-dom";

const Progress = () => {
  return (
    <div className="relative w-full bg-white text-black font-fira-sans">
      {/* Section Padding */}
      <div className="">
        {/* Border Frame Container */}
        <div className=" md:py-0 py-10 h-[650px] w-[90%]  md:w-auto mx-auto md:mx-[153px] border-l border-r border-black/20">
          {/* Content Wrapper */}
          <div className=" h-full flex md:items-center">
            {/* Left Content */}
            <div className="w-full md:w-1/2 px-6 md:px-16 z-10">
              <h1 className="text-[14px] md:text-[16px] font-medium tracking-wide mb-4">
                REAL-TIME INSIGHTS
              </h1>

              <h2 className="text-[28px] md:text-[40px] font-medium leading-tight mb-6 max-w-xl">
                Track Cohort Progress Live
              </h2>

              <p className="text-base md:text-lg text-black/70 leading-relaxed max-w-lg mb-8">
                Monitor real-time cohort performance with detailed metrics on
                satisfaction, strengths, and skill development. Track module
                completion and see the AI tools fellows are mastering each week.
              </p>

              <Link to="/cohort">
                <button className="px-8 py-3 border border-black/60 rounded-[4px] font-medium text-base hover:bg-black hover:text-white transition-all duration-300">
                  Explore Cohort Progress
                </button>
              </Link>
            </div>

            {/* Image - Absolutely Positioned */}
            <div className=" block absolute bottom-0 right-0  w-[90%] md:w-[45%]">
              <img
                src="/aigf/ipad.png"
                alt="Cohort Progress"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;
