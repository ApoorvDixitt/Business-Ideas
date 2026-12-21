const Hero = () => {
  return (
    <div
      id="hero-section"
      className="relative w-full h-[720px] md:h-screen overflow-hidden font-fira-sans"
    >
      <picture className="absolute inset-0">
        <source media="(min-width: 768px)" srcSet="/alumni/alumherodesk.webp" />
        <img
          src="/alumni/alumheromob.webp"
          alt=""
          aria-hidden="true"
          loading="eager"
          className="h-full w-full object-cover object-center bg-[#121212]"
        />
      </picture>

      {/* Content Container with borders */}
      <div
        className="relative z-10 flex flex-col justify-center items-center text-center h-full w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
          borderRight: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        <div className="w-full max-w-2xl px-4 md:px-[60px]">
          <h1 className="text-[28px] md:text-[40px] font-medium text-white mb-4 leading-tight mx-auto max-w-[760px]">
            Meet the World&apos;s First Curated Community of AI Generalists
          </h1>
          <p className="text-sm font-[400] md:text-lg  text-white/60 mb-8 mx-auto max-w-[600px] leading-relaxed">
            Handpicked innovators who transcend traditional degrees, solving
            real-world problems with powerful AI solutions.
          </p>

          <div className="flex items-center justify-center gap-5 md:gap-10 mt-10 text-white">
            <div>
              <div className="text-lg md:text-2xl font-normal">20M+</div>
              <div className="text-sm text-gray-400 mt-1">
                Learners
              </div>
            </div>

            <div className="h-11 w-[1px] bg-white/20" />

            <div>
              <div className="text-lg md:text-2xl font-normal">150+</div>
              <div className="text-[16px] md:text-sm text-gray-400 mt-1">
                Countries
              </div>
            </div>

            <div className="h-11 w-[1px] bg-white/20" />

            <div>
              <div className="text-lg md:text-2xl font-normal">4.8/5</div>
              <div className="text-sm text-gray-400 mt-1">
                Rating
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
