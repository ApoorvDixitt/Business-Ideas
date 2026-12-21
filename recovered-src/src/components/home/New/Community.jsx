import PropTypes from "prop-types";

const CommunityDashboard = ({ variant = "dark" }) => {
  // Companies data
  const companies = [
    { name: "Microsoft", image: "/homepage/osb1.svg", width: "w-[105px]", height: "h-8 md:h-[32px]" },
    { name: "Adobe", image: "/homepage/osb2.svg", width: "w-[87px]", height: "h-6 md:h-[32px]" },
    { name: "Amazon", image: "/homepage/osb3.svg", width: "w-[72px]", height: "h-7 md:h-[32px]" },
    { name: "Swiggy", image: "/homepage/osb4.svg", width: "w-[86px]", height: "h-8 md:h-[32px]" },
    { name: "Google", image: "/homepage/osb5.svg", width: "w-[75px]", height: "h-6 md:h-[32px]" },
    { name: "Uber", image: "/homepage/osb6.svg", width: "w-[72px]", height: "h-5 md:h-[32px]" },
    { name: "Infosys", image: "/homepage/osb7.svg", width: "w-[52px]", height: "h-7 md:h-[32px]" },
    { name: "Disney+", image: "/homepage/osb8.svg", width: "w-[68px]", height: "h-9 md:h-[32px]" },
    { name: "Meta", image: "/homepage/osb9.svg", width: "w-[47px]", height: "h-6 md:h-[32px]" },
  ];

  // Stats data
  const stats = [
    { value: "20M+", label: "Learners Globally" },
    { value: "150+", label: "Countries" },
    { value: "4.8/5", label: "Average Rating" },
  ];

  // Experience bars data
  const experienceBars = [
    { percentage: "50%", label: "5-10 years", width: "w-4/5" },
    { percentage: "40%", label: "10+ years", width: "w-3/5" },
    { percentage: "10%", label: "0-2 years", width: "w-1/4" },
  ];

  // Card backgrounds
  const backgrounds = {
    leftCard: {
      desktop: "/homepage/osg1.webp",
      mobile: "/homepage/oscm1.webp",
    },
    topRightCard: {
      desktop: "/homepage/osg2.webp",
      mobile: "/homepage/oscm2.webp",
    },
    bottomLeftCard: {
      desktop: "/homepage/new1.webp",
      mobile: "/homepage/new2.webp",
    },
    bottomRightCard: {
      desktop: "/homepage/osg4.webp",
      mobile: "/homepage/oscm3.webp",
    },
  };

  const firstRowCompanies = companies.slice(0, 4);
  const secondRowCompanies = companies.slice(4);

      // Define styles based on variant
  const styles = {
    dark: {
      bg: "bg-[#121212]",
      title: "text-white",
      description: "text-white",
      cardcolor: "bg-[#1c1c1c]",
    },
    light: {
      bg: "bg-white",
      title: "text-black",
      description: "text-black",
      cardcolor: "bg-[#1c1c1c]",
    },
  };

    const currentStyle = styles[variant];

  return (
    <div className={`${currentStyle.bg} py-16`}>
      <div className="w-[90%] md:w-[80%] mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className={`${currentStyle.title} text-base font-medium tracking-wider uppercase mb-2`}>
            LEARNERS FROM 150+ COUNTRIES
          </p>
          <h1 className={`${currentStyle.title}  text-3xl md:text-[40px] font-medium font-mackinac leading-tight md:max-w-xl`}>
            Join a Global Community Shaping the Future of AI
          </h1>
        </div>

        {/* Main Grid Layout */}
        <div className="flex flex-col md:flex-row gap-4 h-auto md:h-[700px]">
          {/* Left Card - 40% width */}
          <div className="w-full md:w-[40%] h-[360px] md:h-[700px] rounded-xl border border-[#666666] overflow-hidden relative group transition-all duration-500">
            {/* Desktop Background */}
            <div
              className="hidden md:block absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat grayscale group-hover:grayscale-0 transition-all duration-500"
              style={{ backgroundImage: `url(${backgrounds.leftCard.desktop})` }}
            />
            {/* Mobile Background */}
            <div
              className="md:hidden absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${backgrounds.leftCard.mobile})` }}
            />

            {/* Content */}
            <div className="relative z-10 p-5 md:p-8 md:h-[700px] text-white">
              <div className="mb-6">
                <h2 className="text-base md:text-xl font-medium mb-3">
                  Empowering a Global Learning Community
                </h2>
                <p className="text-gray-300 text-sm md:text-base font-normal">
                  Driven by curiosity, Connected across borders.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 md:gap-6 flex-1 items-center">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-[27px] md:text-[36px] font-medium font-mackinac">
                      {stat.value}
                    </div>
                    <div className="text-sm md:text-base text-gray-300 font-normal">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - 60% width */}
          <div className="w-full md:w-[60%] flex flex-col gap-4 md:h-[700px]">
            {/* Top Card - 50% height */}
            <div className="h-[240px] md:h-[353px] rounded-xl border border-[#666666] overflow-hidden relative group transition-all duration-500">
              {/* Desktop Background */}
              <div
                className="hidden md:block absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat grayscale group-hover:grayscale-0 transition-all duration-500"
                style={{ backgroundImage: `url(${backgrounds.topRightCard.desktop})` }}
              />
              {/* Mobile Background */}
              <div
                className="md:hidden absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${backgrounds.topRightCard.mobile})` }}
              />

              {/* Content */}
              <div className="relative z-10 p-4 md:p-6 text-white">
                <h3 className="text-base md:text-xl font-medium mb-1 md:mb-3">
                  Elevate your Professional Network
                </h3>
                <p className="text-gray-300 font-normal text-sm md:text-base mb-6">
                  Discover Your Place Among Professionals from Leading Brands
                </p>

                {/* Company Logos - 2 rows */}
                <div className="space-y-3">
                  {/* First Row */}
                  <div className="md:flex grid grid-cols-4 items-center justify-start gap-4 flex-wrap">
                    {firstRowCompanies.map((company, index) => (
                      <img
                        key={index}
                        src={company.image}
                        alt={company.name}
                        className={`${company.width} ${company.height} object-contain filter brightness-0 invert`}
                        title={company.name}
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                    ))}
                  </div>

                  {/* Second Row */}
                  <div className="md:flex grid grid-cols-5 items-center justify-start gap-4 flex-wrap">
                    {secondRowCompanies.map((company, index) => (
                      <img
                        key={index}
                        src={company.image}
                        alt={company.name}
                        className={`${company.width} ${company.height} object-contain filter brightness-0 invert`}
                        title={company.name}
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row - 50% height */}
            <div className="h-full md:h-[327px] flex flex-col md:flex-row gap-4">
              {/* Bottom Left Card - 70% width */}
              <div className="w-full md:h-full h-[290px] md:w-[70%] rounded-xl border border-[#666666] overflow-hidden relative group transition-all duration-500">
                {/* Desktop Background */}
                <div
                  className="hidden md:block absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat grayscale group-hover:grayscale-0 transition-all duration-500"
                  style={{ backgroundImage: `url(${backgrounds.bottomLeftCard.desktop})` }}
                />
                {/* Mobile Background */}
                <div
                  className="md:hidden absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${backgrounds.bottomLeftCard.mobile})` }}
                />

                <div className="relative p-6 text-white">
                  <p className="text-gray-300 mb-6 font-normal text-sm md:text-base">
                    55% of our Community consists of Founders, Working
                    Professionals, Students and More.
                  </p>

                  {/* Experience Level Bars */}
                  <div className="space-y-3">
                    {experienceBars.map((bar, index) => (
                      <div key={index} className="relative">
                        <div
                          className={`${bar.width} h-12 md:h-16 rounded-r-xl border border-gray-500 transition-all duration-500 flex items-center ${bar.width === 'w-1/4' ? 'justify-center' : 'justify-end pr-4'}`}
                          style={{
                            background: "linear-gradient(to right, #191919 0%, #D2D2D2 100%)",
                          }}
                        >
                          <div className={`${bar.width === 'w-1/4' ? 'text-center' : 'text-right'} group-hover:hidden`}>
                            <div className="text-lg font-bold text-black font-mackinac">
                              {bar.percentage}
                            </div>
                            <div className="text-xs text-black">{bar.label}</div>
                          </div>
                        </div>
                        {/* Hover state overlay */}
                        <div
                          className={`absolute inset-0 ${bar.width} h-12 md:h-16 rounded-r-xl opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center ${bar.width === 'w-1/4' ? 'justify-center' : 'justify-end pr-4'}`}
                          style={{ background: "#9ACD32" }}
                        >
                          <div className={bar.width === 'w-1/4' ? 'text-center' : 'text-right'}>
                            <div className="text-lg font-bold text-black font-mackinac">
                              {bar.percentage}
                            </div>
                            <div className="text-xs text-black">{bar.label}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Right Card - 30% width */}
              <div className="w-full md:w-[30%] rounded-xl border border-[#666666] overflow-hidden relative group transition-all duration-500">
                {/* Desktop Background */}
                <div
                  className="hidden md:block absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat grayscale group-hover:grayscale-0 transition-all duration-500"
                  style={{ backgroundImage: `url(${backgrounds.bottomRightCard.desktop})` }}
                />
                {/* Mobile Background */}
                <div
                  className="md:hidden absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${backgrounds.bottomRightCard.mobile})` }}
                />

                <div className="relative z-10 p-6 text-white flex flex-col items-center justify-center text-center h-full">
                  <img
                    src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/star.svg"
                    alt="Star"
                    className="w-12 h-12 mb-4"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                  <h4 className="text-lg font-bold mb-2">Trustpilot</h4>
                  <p className="text-gray-300 text-sm">Rated 4.8/5 (980)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityDashboard;

CommunityDashboard.propTypes = {
  variant: PropTypes.oneOf(["dark", "light"]),
};