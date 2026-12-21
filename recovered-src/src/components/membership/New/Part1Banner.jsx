const Part1Banner = () => {
  return (
    <div className="w-full bg-white font-fira-sans">
      {/* Container with left and right borders */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid #08090A33",
          borderRight: "1px solid #08090A33",
        }}
      >
        {/* Content container */}
        <div className="px-0">
          {/* Inner container with image as background and 60px padding */}
          <div className="relative overflow-hidden min-h-[160px] md:min-h-[150px]  p-[20px] md:p-[60px]">
            {/* Image as background */}
            <img
              src="/tools/part1.webp"
              alt="Part 1 - AI Tools Deepdive"
              className="absolute inset-0 w-full h-full "
            />

            {/* Text overlay on left side */}
            <div className="relative z-10 h-full flex flex-col justify-center max-w-2xl">
              <h2 className="text-[20px] md:text-[24px] font-medium text-white mb-4 leading-tight">
                Part 1 - AI Tools Deepdive
              </h2>
              <p className="text-white/70 text-sm md:text-base leading-relaxed">
                Build a strong foundation by learning how to use the most
                powerful AI tools.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Part1Banner;
