const Hero = () => {
  return (
    <div className="relative w-full h-[720px] md:h-screen overflow-hidden font-fira-sans">
      {/* Background */}
      <picture className="absolute inset-0">
        <source media="(min-width: 768px)" srcSet="/cohort/cohort-hero.webp" />
        <img
          src="/cohort/mobhero.webp"
          alt=""
          aria-hidden="true"
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
      </picture>

      {/* Content container with borders */}
      <div
        className="relative z-10 flex flex-col justify-center h-full w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
          borderRight: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        <div className="md:pl-[60px] px-4 md:px-0 flex flex-col md:flex-row md:items-center md:justify-between gap-10 md:gap-0">
          {/* Left — heading, subtitle, buttons */}
          <div className="max-w-2xl">
            <h1 className="text-[32px] md:text-[50px] font-medium text-white mb-4 leading-tight">
              The Proof is in<br />what they shipped.
            </h1>
            <p className="text-base font-normal md:text-[20px] text-white/60 mb-8 max-w-[600px] leading-relaxed">
              See what learners across every Outskill program actually built — and meet the people who built them.
            </p>
            <div className="flex flex-row gap-4">
              <a
                href="#directory"
                className="bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-5 py-[10px] rounded-[4px] text-sm md:text-base transition-all duration-300 ease-in-out shadow-lg"
              >
                Explore Now
              </a>
              <a
                href="#testimonials"
                className="bg-transparent border border-white/30 text-white font-normal px-5 py-[10px] rounded-[4px] text-sm md:text-base hover:bg-white/10 transition-all duration-300 ease-in-out"
              >
                Read Testimonials
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
