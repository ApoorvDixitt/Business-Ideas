
const CompleteTransformation = () => {
  return (
    <div className="w-full bg-white font-fira-sans">
      {/* Border Frame Container */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px] py-10 sm:py-20"
        style={{
          borderLeft: "1px solid #08090A33",
          borderRight: "1px solid #08090A33",
        }}
      >
        {/* Content */}
        <div className="px-4 md:px-[60px]">
          <div className="flex flex-col md:flex-row gap-8 md:gap-12">
            {/* Left Column */}
            <div className="md:w-[40%]">
              <div className="mb-2">
                <h3 className="text-sm md:text-base font-normal uppercase tracking-wide text-black/70">
                  WHY 14 DAYS?
                </h3>
              </div>
              
              <div className="mt-4">
                <h1 className="text-[28px] md:text-[42px] font-medium  text-black leading-tight">
                  The Complete AI Transformation Experience
                </h1>
              </div>
            </div>
            
            {/* Right Column */}
            <div className="md:w-[60%] md:flex-1">
              <ul className="space-y-6 text-black/70">
                <li className="flex items-start">
                  <span className="mr-3 text-black/70 mt-1">•</span>
                  <p className="text-sm md:text-base  leading-relaxed">
                    The intensive 7-day workshop equips you with essential AI skills and knowledge, but the real transformation happens when you apply these skills to build your own projects. That&apos;s why we&apos;ve added 7 more days of dedicated mentor support.
                  </p>
                </li>
                
                <li className="flex items-start">
                  <span className="mr-3 text-black/70 mt-1">•</span>
                  <p className="text-sm md:text-base  leading-relaxed">
                    During these crucial additional days, you&apos;ll work directly with industry experts through 30+ hours of live office hours, turning theoretical knowledge into practical expertise. This extended hands-on experience is where true mastery happens—where concepts become capabilities and ideas transform into impressive portfolio pieces.
                  </p>
                </li>
                
                <li className="flex items-start">
                  <span className="mr-3 text-black/70 mt-1">•</span>
                  <p className="text-sm md:text-base leading-relaxed">
                    Don&apos;t just learn about AI—become an AI creator who can build, implement, and innovate with confidence.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompleteTransformation;