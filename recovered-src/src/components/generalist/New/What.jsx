const What = () => {
  return (
    <div className="w-full  bg-[#08090A] flex">
      <div
        className="relative font-fira-sans z-10 py-10 sm:py-20 flex items-center  flex-col justify-center h-full md:w-full w-[90%] mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
          borderRight: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        <div className="w-[90%] md:w-[90%] mx-auto flex flex-col md:flex-row items-center justify-between">
          {/* Left Section: Text */}
          <div className="w-full md:w-[40%] text-left">
            <p className="text-[14px] md:text-base  font-normal text-white uppercase tracking-wide mb-4">
              Skills that drive impact
            </p>
            <h2 className="text-[28px] md:text-[42px]  text-white font-medium mb-4">
              What can an AI Generalist do?
            </h2>
            <p className="text-[14px] md:text-[20px] font-normal text-white leading-relaxed">
              In an AI-first world, businesses need adaptable professionals who
              can bridge the gap between expertise and execution. AI Generalists
              do just that—building custom AI solutions, driving collaboration,
              and unlocking efficiency and innovation.
            </p>
          </div>

          {/* Right Section: Image */}
          <div className="w-full md:w-1/2 mt-8 md:mt-0 flex justify-center">
            <img
              src="/aigf/ven.webp" // Update this path to the correct image file
              alt="Venn Diagram"
              className="w-[90%] md:w-[468px] h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default What;
