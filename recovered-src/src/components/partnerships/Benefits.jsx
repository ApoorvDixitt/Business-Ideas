const PartnerBenefits = () => {
  return (
    <div className="w-full bg-[#08090A] font-fira-sans">
      {/* 153px side rails + vertical borders; 60px content inset on md+ (same as Why.jsx) */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
          borderRight: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        <div className="px-4 py-10 md:px-0 md:py-12 md:pl-[60px] md:pr-[60px]">
          {/* Top Section - Heading and Subheading */}
          <p className="text-sm md:text-base font-normal text-white/60 mb-3 tracking-wide">
            POWER YOUR CREATOR JOURNEY
          </p>

          <h2 className="text-3xl md:text-5xl font-medium text-white mb-2">
            Partner Benefits
          </h2>

          <p className="text-base md:text-lg font-normal text-white/50 mb-6 md:mb-8">
            Tools, access, and support that take your creator brand to the next
            level.
          </p>

          {/* Cards Grid */}
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Card - 35% width */}
            <div
              className="lg:w-[35%] rounded-[2px] border border-[#FFFFFF33] p-6 md:p-8 flex flex-col justify-start min-h-[400px] md:min-h-[600px] bg-cover bg-center overflow-hidden"
              style={{
                backgroundImage: "url('/partnerships/ptc1.webp')",
                filter: "grayscale(100%)",
              }}
            >
              <div>
                <h3 className="text-xl md:text-2xl font-medium text-white mb-4">
                  Premium AI Training Access
                </h3>
                <p className="text-gray-300 text-sm md:text-[18px] leading-relaxed">
                  Get access to existing and upcoming LIVE AI trainings and
                  courses for you and your team worth $10,000+
                </p>
              </div>
            </div>

            {/* Right Side - 65% width */}
            <div className="lg:w-[65%] flex flex-col gap-6 lg:h-[600px]">
              <div className="rounded-[2px] border border-[#FFFFFF33] grayscale p-4 md:p-6 lg:h-[35%] min-h-[400px] md:min-h-[200px] bg-cover bg-center overflow-hidden flex-shrink-0 bg-[url('/partnerships/ptcm2.webp')] md:bg-[url('/partnerships/ptc2.webp')]">
                <div className="lg:w-[55%]">
                  <h3 className="text-xl md:text-2xl font-medium text-white mb-4">
                    Premium AI Tools Suite
                  </h3>
                  <p className="text-gray-300 text-sm md:text-[18px] leading-relaxed">
                    Free access to Premium AI tools like Perplexity, Heygen,
                    Fireflies, Bolt, Vapi (new tools added weekly)
                  </p>
                </div>
              </div>

              {/* Bottom Row - Two Cards Side by Side - 65% height */}
              <div className="flex flex-col lg:flex-row gap-6 lg:h-[65%] flex-1">
                <div
                  className="lg:w-1/2 rounded-[2px] border border-[#FFFFFF33] p-4 md:p-6 min-h-[320px] lg:h-full bg-cover bg-center overflow-hidden"
                  style={{
                    backgroundImage: "url('/partnerships/ptc3.webp')",
                    filter: "grayscale(100%)",
                  }}
                >
                  <div>
                    <h3 className="text-xl md:text-2xl font-medium text-white mb-4">
                      Dedicated Partnership Manager
                    </h3>
                    <p className="text-gray-300 text-sm md:text-[18px] leading-relaxed">
                      Dedicated partnership manager to ensure your success and
                      maximize your partnership potential
                    </p>
                  </div>
                </div>

                <div
                  className="lg:w-1/2 rounded-[2px] border border-[#FFFFFF33] p-4 md:p-6 min-h-[320px] lg:h-full bg-cover bg-center overflow-hidden"
                  style={{
                    backgroundImage: "url('/partnerships/ptc4.webp')",
                    filter: "grayscale(100%)",
                  }}
                >
                  <div>
                    <h3 className="text-xl md:text-2xl font-medium text-white mb-4">
                      Performance Analytics
                    </h3>
                    <p className="text-gray-300 text-sm md:text-[18px] leading-relaxed">
                      Transparent performance analytics and insights from our
                      expert team to optimize your results
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerBenefits;
