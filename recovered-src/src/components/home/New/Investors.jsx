import PropTypes from "prop-types";

const InvestorsSection = ({
  variant = "dark",
  showFeaturedIn = false,
  showInvestors = true,
  compact = false,
}) => {
  const investors = [
    {
      name: "Justin Caldbeck",
      designation: "Investor at SpaceX, Uber, Eightfold.AI",
      image: "/home/ni7.webp",
    },
    {
      name: "Kunal Shah",
      designation: "Founder at Cred",
      image: "/home/ni6.webp",
    },
    {
      name: "Eric Siu",
      designation: "Founder at SingleGrain",
      image: "/home/ni5.webp",
    },
    {
      name: "Ankit Jain",
      designation: "GenAI Leader, Meta",
      image: "/home/ni2.webp",
    },
    {
      name: "Austen Alred",
      designation: "Founder at Gauntlet AI",
      image: "/home/ni4.webp",
    },
    {
      name: "Shaan Puri",
      designation: "entrepreneur, investor, and content creator",
      image: "/home/ni3.webp",
    },
    {
      name: "Tanmay Bhat",
      designation: "Indian YouTuber and comedian",
      image: "/home/ni1.webp",
    },
  ];

  // Publication logos for Featured In section
  const publications = [
    {
      name: "yahoo!",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/f1.webp",
    },
    {
      name: "Entrepreneur",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/f2.webp",
    },
    {
      name: "TEDx",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/f3.webp",
    },
    {
      name: "Forbes",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/f4.webp",
    },
    {
      name: "The Statesman",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/f5.webp",
    },
    {
      name: "BuzzFeed",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/f6.webp",
    },
  ];

  // Define styles based on variant
  const styles = {
    dark: {
      bg: "bg-[#08090A]",
      title: "text-white",
      description: "text-white/50",
    },
    light: {
      bg: "bg-white",
      title: "text-black",
      description: "text-black",
    },
  };

  const currentStyle = styles[variant];

  return (
    <div
      className={`${currentStyle.bg} w-full font-fira-sans `}
      style={{
        borderBottom: "1px solid rgba(255, 255, 255, 0.20)",
      }}
    >
      {/* Container with left and right borders */}
      <div
        className="gutter-x"
        style={{
          borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
          borderRight: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        {/* Content with 60px left padding */}
        <div
          className={`px-4 md:px-0 md:pl-[60px] md:pr-[60px] ${compact ? "py-10" : "py-16"}`}
        >
          {showInvestors && (
            <>
              {/* Header */}
              <div className="mb-3">
                <h2
                  className={`${currentStyle.title} text-base md:text-xl font-medium leading-tight`}
                >
                  With the trust of 80+ Angel Investors, we&apos;re building
                  futures together
                </h2>
              </div>

              {/* Angel Investors Text */}
              <div className="mb-5">
                <p
                  className={`${currentStyle.title} text-[14px] font-[400] md:text-[18px] text-white/50`}
                >
                  Backed by the founders behind the world&apos;s leading
                  companies
                </p>
              </div>

              {/* Investors Grid - Desktop */}
              <div className="hidden md:grid md:grid-cols-7 gap-4 ">
                {investors.map((investor, index) => (
                  <div
                    key={index}
                    className=" rounded-[2px] border border-[#ffffff]/20 p-2 bg-[#141414]"
                  >
                    <div className="mb-3 bg-[#121212] rounded-xl ">
                      <img
                        src={investor.image}
                        alt={investor.name}
                        className=" h-32 rounded-[2px] mx-auto object-cover grayscale border border-[#ffffff]/20"
                      />
                    </div>
                    <h3 className="text-white font-medium text-xs mb-1">
                      {investor.name}
                    </h3>
                    <p className="text-gray-400 text-[10px] leading-snug">
                      {investor.designation}
                    </p>
                  </div>
                ))}
              </div>

              {/* Investors Scroll - Mobile */}
              <div className="md:hidden overflow-x-auto -mx-4 pl-4 pr-4">
                <div className="flex space-x-4 pb-4">
                  {investors.map((investor, index) => (
                    <div
                      key={index}
                      className="bg-[#1c1c1c] rounded-[2px] border h-[260px] w-[200px] border-[#ffffff]/20 p-3 flex-shrink-0"
                    >
                      <div className="mb-4 bg-[#121212] rounded-xl ">
                        <img
                          src={investor.image}
                          alt={investor.name}
                          className=" w-full h-[154px] rounded-[2px]  object-cover grayscale border border-[#ffffff]/20"
                        />
                      </div>
                      <h3 className="text-white font-semibold text-sm mb-1">
                        {investor.name}
                      </h3>
                      <p className="text-gray-400 text-xs leading-snug">
                        {investor.designation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Company Logos Section or Featured In Section */}
          <div className="mt-10">
            {showFeaturedIn ? (
              <>
                {/* Featured In Section */}
                <h3
                  className={`${currentStyle.title} text-base md:text-xl font-medium mb-8`}
                >
                  Featured In
                </h3>

                {/* Mobile: Featured In logos */}
                <div className="md:hidden flex flex-wrap gap-6 items-center">
                  {publications.map((publication, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center opacity-60"
                    >
                      <img
                        src={publication.logo}
                        alt={publication.name}
                        className="h-6 object-contain grayscale"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ))}
                </div>

                {/* Desktop: Featured In logos */}
                <div className="hidden md:flex flex-wrap gap-6 md:gap-8 lg:gap-12 items-center">
                  {publications.map((publication, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300"
                    >
                      <img
                        src={publication.logo}
                        alt={publication.name}
                        className="h-6 md:h-7 lg:h-8 object-contain grayscale hover:grayscale-0 transition-all duration-300"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                {/* Elevate your Professional Network Section */}
                <h3
                  className={`${currentStyle.title} text-base md:text-xl font-medium mb-3`}
                >
                  Elevate your Professional Network
                </h3>

                <p
                  className={`${currentStyle.description} text-[14px] font-[400] md:text-base mb-8`}
                >
                  Discover Your Place Among Professionals from Leading Brands
                </p>

                {/* Mobile: 5 in first row, 4 in second row (grid) */}
                <div className="md:hidden grid grid-cols-5 gap-4 items-center justify-items-center">
                  {Array.from({ length: 9 }, (_, i) => (
                    <img
                      key={i}
                      src={`/home/cl${i + 1}.${i === 7 ? "png" : "svg"}`}
                      alt={`Company ${i + 1}`}
                      width="56"
                      height="16"
                      className="h-4 object-contain max-w-[56px]"
                    />
                  ))}
                </div>

                {/* Desktop: horizontal scroll with fade */}
                <div className="hidden md:block relative overflow-hidden md:-mr-[60px]">
                  <div className="flex  flex-wrap items-center gap-8 md:gap-12 w-full pr-20">
                    {Array.from({ length: 8 }, (_, i) => (
                      <img
                        key={i}
                        src={`/home/cl${i + 1}.${i === 7 ? "png" : "svg"}`}
                        alt={`Company ${i + 1}`}
                        width="94"
                        height="36"
                        className="h-6 md:h-8 object-bottom flex-shrink-0"
                      />
                    ))}
                  </div>

                  {/* Edge fade — touches border now */}
                  <div
                    className="absolute top-0 right-0 h-full w-32 pointer-events-none"
                    style={{
                      background:
                        variant === "dark"
                          ? "linear-gradient(to right, transparent, #08090A)"
                          : "linear-gradient(to right, transparent, white)",
                    }}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestorsSection;

InvestorsSection.propTypes = {
  variant: PropTypes.oneOf(["dark", "light"]),
  showFeaturedIn: PropTypes.bool,
  showInvestors: PropTypes.bool,
  compact: PropTypes.bool,
};
