const Money = () => {
  // Monetization topics with icons
  const monetizationTopics = [
    {
      title: "Organic sales through strategy and systems",
      icon: "design",
    },
    {
      title: "Using LinkedIn effectively",
      icon: "network",
    },
    {
      title: "Writing cold emails that convert",
      icon: "email",
    },
    {
      title: "Management consulting with AI tools",
      icon: "consulting",
    },
    {
      title: "Running Meta Ads (Facebook/ Instagram)",
      icon: "ads",
    },
    {
      title: "Finance",
      icon: "finance",
    },
  ];

  // Render icon based on topic
  const renderIcon = (iconName) => {
    switch (iconName) {
      case "design":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/PenNib.svg"
            className="h-8 w-8"
          />
        );
      case "network":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/PuzzlePiece.svg"
            className="h-8 w-8"
          />
        );
      case "email":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/Package.svg"
            className="h-8 w-8"
          />
        );
      case "consulting":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ChatCircle.svg"
            className="h-8 w-8"
          />
        );
      case "ads":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/BezierCurve.svg"
            className="h-8 w-8"
          />
        );
      case "finance":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/Money.svg"
            className="h-8 w-8"
          />
        );
      default:
        return null;
    }
  };

  return (
    <div
      className="w-full bg-white font-fira-sans"
      style={{
        borderBottom: "1px solid #08090A33",
      }}
    >
      {/* Border Frame Container */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px] relative overflow-hidden"
        style={{
          borderLeft: "1px solid #08090A33",
          borderRight: "1px solid #08090A33",
        }}
      >
        {/* Padding Container - 60px padding */}
        <div className="px-4 md:px-[60px] relative z-10">
          {/* Inner Box with 60px gap from padding container */}
          <div
            className="my-[30px] md:my-[60px] relative overflow-hidden"
            style={{
              borderTop: "1px solid #08090A33",
              borderBottom: "1px solid #08090A33",
              borderLeft: "1px solid #08090A33",
              borderRight: "1px solid #08090A33",
            }}
          >
            {/* Green Shining Gradient from Top Right */}
            <div
              className="absolute top-0 right-0 w-[60%] h-80 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at top right, rgba(184, 239, 67, 0.45) 0%, rgba(184, 239, 67, 0.25) 40%, transparent 70%)",
              }}
            />
            {/* Content */}
            <div className="px-4 md:px-[30px] py-10 relative z-10">
              {/* Header Section */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 md:gap-12 mb-12">
                <div className="md:w-1/2 mb-8 md:mb-0">
                  <h2 className="text-[28px] md:text-[40px] font-medium font-fira-sans text-black mb-4 leading-normal md:leading-relaxed">
                    Monetization
                    <br />
                    Mastery 101
                  </h2>
                  <p className="text-sm md:text-base text-black/70 font-fira-sans">
                    Building with AI is just the first step; getting paid is the
                    next—and where many struggle. Monetization Mastery 101
                    guides you to turn your skills into steady income,
                    regardless of background.
                  </p>
                </div>
                <div className="flex flex-wrap md:flex-row gap-8 md:gap-12">
                  <div className="flex flex-col">
                    <span className="text-black/50 text-sm md:text-base font-fira-sans">
                      Focus
                    </span>
                    <span className="text-black text-base md:text-xl font-normal font-fira-sans">
                      Turn AI skills into
                      <br />
                      income streams
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-black/50 text-sm md:text-base font-fira-sans">
                      Format
                    </span>
                    <span className="text-black text-base md:text-xl font-normal font-fira-sans">
                      On-demand
                      <br />
                      recorded modules
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-black/50 text-sm md:text-base font-fira-sans">
                      Price
                    </span>
                    <span className="text-black text-base md:text-xl font-normal font-fira-sans">
                      ₹50,000
                    </span>
                  </div>
                </div>
              </div>

              {/* What You'll Learn Section */}
              <div className="mb-12">
                <h3 className="text-[18px] md:text-[24px] font-medium text-black font-fira-sans mb-4">
                  What You&apos;ll Learn Inside the Monetization Mastery 101
                </h3>
                <p className="text-sm md:text-base text-black/70 font-fira-sans mb-8">
                  Whether you&apos;re a freelancer, consultant, employee, or
                  entrepreneur — this library teaches you how to market, sell,
                  and grow using AI.
                </p>

                {/* Topic Cards Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {monetizationTopics.map((topic, index) => (
                    <div
                      key={index}
                      className="bg-white border border-black/20 rounded-[2px] p-3 flex flex-col items-start justify-start min-h-[140px] h-full"
                    >
                      <div className="mb-3">{renderIcon(topic.icon)}</div>
                      <span className="text-sm font-normal text-black/70 font-fira-sans">
                        {topic.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why It Matters Section */}
              <div>
                <h3 className="text-[18px] md:text-[24px] font-medium text-black font-fira-sans mb-4">
                  Why It Matters
                </h3>
                <p className="text-sm md:text-base text-black/70 font-fira-sans">
                  This isn&apos;t just theory. These are the same strategies
                  used by agency owners, freelancers, and creators making money
                  today. The goal is simple: to help you go from learning AI to
                  earning with AI, faster than you thought possible.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Money;
