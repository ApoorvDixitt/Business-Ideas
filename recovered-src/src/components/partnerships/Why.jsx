const WhyJoin = () => {
  const cardBase =
    "bg-[#08090A] rounded-[2px] border border-[#FFFFFF40]";

  return (
    <div className="w-full bg-[#08090A] font-fira-sans">
      {/* 153px side rails + vertical borders; 60px content inset on md+ (same as Explore / mastermind heroes) */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
          borderRight: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px] py-8 md:py-10">
        {/* Top Section - Heading and Subheading */}
        <p className="text-sm md:text-base font-normal text-white/60 mb-4 tracking-wide">
          WHY JOIN?
        </p>

        <h2 className="text-3xl md:text-5xl font-medium text-white mb-12 md:mb-16 max-w-5xl leading-tight">
          Partner with a global AI-first leader shaping the future of work
        </h2>

        {/* Cards Grid */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Card - 35% width */}
          <div
            className={`lg:w-[35%] ${cardBase} flex flex-col justify-between min-h-[400px] md:min-h-[500px]`}
          >
            {/* Mobile: Image on top */}
            <div className="lg:hidden relative">
              <img
                src="/partnerships/ptw1.webp"
                alt="Creator Network"
                className="w-full h-auto grayscale"
              />
              <img
                src="/partnerships/ptwbg.svg"
                alt=""
                className="w-full h-auto absolute bottom-0 left-0 right-0 grayscale"
              />
            </div>

            {/* Text Content */}
            <div className="p-6 md:p-8">
              <h3 className="text-[18px] md:text-xl font-medium text-white mb-2 md:mb-4">
                Creator Network
              </h3>
              <p className="text-white/50 text-sm md:text-base leading-relaxed">
                Join a global community of creators and educators driving the
                learning revolution. Collaborate, grow your brand, and access
                exclusive opportunities within the Outskill ecosystem.
              </p>
            </div>

            {/* Desktop: Image at bottom */}
            <div className="hidden lg:block mt-auto">
              <img
                src="/partnerships/ptw1.webp"
                alt="Creator Network"
                className="w-full h-auto grayscale"
              />
            </div>
          </div>

          {/* Right Side - 65% width with 2 cards */}
          <div className="lg:w-[65%] flex flex-col gap-6">
            {/* Top Right Card */}
            <div
              className={`${cardBase} relative flex flex-col lg:flex-row lg:justify-between lg:items-start min-h-[265px] overflow-hidden`}
            >
              {/* Mobile: Image on top */}
              <div className="lg:hidden flex items-center justify-end relative pt-6 md:pt-0">
                <img
                  src="/partnerships/ptw2.webp"
                  alt="Global AI Leadership"
                  className="w-[95%] h-auto grayscale"
                />
                <img
                  src="/partnerships/ptwbg.svg"
                  alt=""
                  className="w-full h-auto absolute bottom-0 left-0 right-0 grayscale"
                />
              </div>

              {/* Text Content */}
              <div className="lg:w-[60%] p-6 md:p-8">
                <h3 className="text-base md:text-xl font-medium text-white mb-2 md:mb-4">
                  Global AI Leadership
                </h3>
                <p className="text-white/50 text-sm md:text-base leading-relaxed">
                  Partner with an AI-first learning platform transforming how
                  people upskill worldwide. Be part of a mission that blends
                  innovation, credibility, and purpose, shaping the future of
                  education with AI.
                </p>
              </div>

              {/* Desktop: Image at bottom right */}
              <div className="hidden lg:block lg:w-[55%] self-end absolute right-0">
                <img
                  src="/partnerships/ptw2.webp"
                  alt="Global AI Leadership"
                  className="w-full h-auto ml-auto grayscale"
                />
              </div>
            </div>

            {/* Bottom Right Card */}
            <div
              className={`${cardBase} flex flex-col lg:flex-row lg:justify-between lg:items-start min-h-[265px] overflow-hidden`}
            >
              {/* Mobile: Image on top */}
              <div className="lg:hidden flex items-center justify-end relative">
                <img
                  src="/partnerships/ptw3.webp"
                  alt="Monetize Content"
                  className="w-[95%] h-auto grayscale"
                />
                <img
                  src="/partnerships/ptwbg.svg"
                  alt=""
                  className="w-full h-auto absolute bottom-0 left-0 right-0 grayscale"
                />
              </div>

              {/* Text Content */}
              <div className="lg:w-[60%] p-6 md:p-8">
                <h3 className="text-base md:text-xl font-medium text-white mb-2 md:mb-4">
                  Monetize Content
                </h3>
                <p className="text-white/50 text-sm md:text-base leading-relaxed">
                  Turn your influence into income by promoting expert-led
                  programs that genuinely help your audience grow. Earn through
                  affiliate partnerships or co-created learning experiences with
                  Outskill.
                </p>
              </div>

              {/* Desktop: Image at bottom right */}
              <div className="hidden lg:block lg:w-[35%] self-end">
                <img
                  src="/partnerships/ptw3.webp"
                  alt="Monetize Content"
                  className="w-full h-auto ml-auto grayscale"
                />
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default WhyJoin;
