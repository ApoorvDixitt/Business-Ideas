
const UnlockAIComponent = () => {
  return (
    <div className="w-full bg-[#08090A] flex border-b border-white/20">
      <div
        className="relative font-fira-sans z-10 py-10 sm:py-20 flex items-center flex-col justify-center h-full md:w-full w-[90%] mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
          borderRight: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        <div className="w-[90%] md:w-[90%] mx-auto flex flex-col md:flex-row items-center justify-between">
          {/* Left Section: Text */}
          <div className="w-full md:w-[40%] text-left">
            <p className="text-[14px] md:text-base font-normal text-white uppercase tracking-wide mb-4">
              UNLOCK AI-DRIVEN GROWTH
            </p>
            <h2 className="text-[28px] md:text-[42px] text-white font-medium mb-4">
              Supercharge Your
              <br />
              Career with AI
            </h2>
            <div className="mt-8 flex flex-col md:flex-row w-full md:items-start justify-between">
              <div>
                <h3 className="text-[14px] md:text-[20px] font-normal text-white leading-relaxed">
                  Go From Here
                </h3>
                <p className="text-[14px] md:text-[20px] font-normal text-white/60 leading-relaxed mt-2">
                  Data Analyst, Marketer, Developer,
                  <br />
                  Strategist, Operations
                </p>
              </div>
              <div className="flex items-center md:ml-10 mt-4 flex-col">
                <span className="text-lg md:ml-14 md:mb-2 text-white">to</span>
                <img
                  src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/linea.svg"
                  className="invert md:rotate-0 md:w-auto md:ml-20 md:h-auto rotate-90 w-[80px] h-[70px]"
                />
              </div>
            </div>
          </div>

          {/* Right Section: Image */}
          <div className="w-full md:w-1/2 mt-8 md:mt-0 flex justify-center">
            <img
              src="/bootcamp/bootvenn.webp"
              alt="AI-Powered Professional Venn Diagram"
              className="w-[90%] md:w-[468px] h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnlockAIComponent;
