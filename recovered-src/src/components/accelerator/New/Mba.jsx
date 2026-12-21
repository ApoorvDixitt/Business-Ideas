const Mba = () => {
  // MBA course topics with icons
  const mbaTopics = [
    { title: "Design Thinking", icon: "design" },
    { title: "Problem Solving", icon: "problem" },
    { title: "Product Sense", icon: "product" },
    { title: "Consulting", icon: "consulting" },
    { title: "UI/UX Skills", icon: "uiux" },
    { title: "Finance", icon: "finance" },
    { title: "First Principles Thinking", icon: "principles" },
    { title: "Logistics Management", icon: "logistics" },
    { title: "Business Strategy", icon: "strategy" },
    { title: "Operations", icon: "operations" },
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
      case "problem":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/PuzzlePiece.svg"
            className="h-8 w-8"
          />
        );
      case "product":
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
      case "uiux":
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
      case "principles":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/Lightbulb.svg"
            className="h-8 w-8"
          />
        );
      case "logistics":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/Truck.svg"
            className="h-8 w-8"
          />
        );
      case "strategy":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/Strategy.svg"
            className="h-8 w-8"
          />
        );
      case "operations":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/GearFine.svg"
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
        borderTop: "1px solid #08090A33",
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
                  <h2 className="text-[28px] md:text-[40px] font-medium font-fira-sans text-black mb-4 leading-[50px]">
                    Modern Day MBA by
                    <br />
                    Kairos Business School
                  </h2>
                  <p className="text-sm md:text-base text-black/70 font-fira-sans">
                    Technical skills alone can&apos;t build scalable,
                    sustainable systems. To succeed with AI, you need a strong
                    business foundation and strategic mindset. That&apos;s
                    exactly what the Kairos MBA Content Library provides.
                  </p>
                </div>
                <div className="flex flex-wrap md:flex-row gap-8 md:gap-12">
                  <div className="flex flex-col">
                    <span className="text-black/50 text-sm md:text-base font-fira-sans">
                      Powered by
                    </span>
                    <span className="text-black text-base md:text-xl font-normal font-fira-sans">
                      Kairos School of Business
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-black/50 text-sm md:text-base font-fira-sans">
                      Format
                    </span>
                    <span className="text-black text-base md:text-xl font-normal font-fira-sans">
                      Recorded Video Library
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-black/50 text-sm md:text-base font-fira-sans">
                      Price
                    </span>
                    <span className="text-black text-base md:text-xl font-normal font-fira-sans">
                      ₹2,50,000
                    </span>
                  </div>
                </div>
              </div>

              {/* What You'll Learn Section */}
              <div className="mb-12">
                <h3 className="text-[18px] md:text-[24px] font-medium text-black font-fira-sans mb-4">
                  What You&apos;ll Learn Inside the Kairos MBA Library
                </h3>
                <p className="text-sm md:text-base text-black/70 font-fira-sans mb-8">
                  This is not a traditional MBA. It&apos;s a modern, no-fluff
                  curriculum built for builders, solopreneurs, and AI-native
                  professionals.
                </p>

                {/* Topic Cards Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                  {mbaTopics.slice(0, 6).map((topic, index) => (
                    <div
                      key={index}
                      className="bg-white border border-black/20 rounded-[2px] p-3 flex flex-col items-start justify-start min-h-[120px] h-full"
                    >
                      <div className="mb-3">{renderIcon(topic.icon)}</div>
                      <span className="text-sm font-normal text-black/70 font-fira-sans">
                        {topic.title}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Second row of cards - only 4 cards */}
                <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                  {mbaTopics.slice(6).map((topic, index) => (
                    <div
                      key={index}
                      className="bg-white border border-black/20 rounded-[2px] p-3 flex flex-col items-start justify-start min-h-[120px] h-full"
                    >
                      <div className="mb-3">{renderIcon(topic.icon)}</div>
                      <span className="text-sm text-black/70 font-normal font-fira-sans">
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
                  AI alone won&apos;t build a business - strategy will. The
                  Kairos MBA content gives you the tools to combine your
                  technical edge with systems thinking and business clarity, so
                  you&apos;re not just building tools, you&apos;re building
                  value.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mba;
