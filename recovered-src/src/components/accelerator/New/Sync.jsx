const Sync = () => {
  // Weekly sessions topics with icons
  const sessionTopics = [
    {
      title: "Reviews of new AI tools and launches",
      icon: "rocket",
    },
    {
      title: "Walkthroughs of emerging workflows and use cases",
      icon: "workflow",
    },
    {
      title: "Prompt engineering updates and techniques",
      icon: "prompt",
    },
    {
      title: "Behind-the-scenes looks at how top builders adapt",
      icon: "eye",
    },
    {
      title: "Community Q&A practical demos",
      icon: "chat",
    },
  ];

  // Render icon based on topic
  const renderIcon = (iconName) => {
    switch (iconName) {
      case "rocket":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/RocketLaunch.svg"
            className="h-8 w-8"
          />
        );
      case "workflow":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/Path.svg"
            className="h-8 w-8"
          />
        );
      case "prompt":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/Graph.svg"
            className="h-8 w-8"
          />
        );
      case "eye":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/Eye.svg"
            className="h-8 w-8"
          />
        );
      case "chat":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ChatCircle.svg"
            className="h-8 w-8"
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-white font-fira-sans">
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
              <div className="flex flex-col md:flex-row md:items-start md:justify-between  gap-0 md:gap-12 mb-12">
                <div className="md:w-1/2 mb-8 md:mb-0">
                  <h2 className="text-[28px] md:text-[40px] font-medium font-fira-sans text-black mb-4 leading-normal md:leading-relaxed">
                    AI Sync: Weekly AI
                    <br />
                    Deep Dives & Updates
                  </h2>
                  <p className="text-sm md:text-base text-black/70 font-fira-sans">
                    AI evolves rapidly with new tools and techniques emerging
                    weekly. To keep you current and competitive, this program
                    offers 54+ live update sessions throughout the year. Stay
                    confident and ahead of the curve.
                  </p>
                </div>
                <div className="flex flex-wrap md:flex-row gap-8 md:gap-12">
                  <div className="flex flex-col">
                    <span className="text-black/50 text-sm md:text-base font-fira-sans">
                      Focus
                    </span>
                    <span className="text-black text-base md:text-xl font-normal font-fira-sans">
                      Latest AI tools,
                      <br />
                      updates, workflows,
                      <br />
                      and trends
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-black/50 text-sm md:text-base font-fira-sans">
                      Format
                    </span>
                    <span className="text-black text-base md:text-xl font-normal font-fira-sans">
                      Weekly Live Calls
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-black/50 text-sm md:text-base font-fira-sans">
                      Access
                    </span>
                    <span className="text-black text-base md:text-xl font-normal font-fira-sans">
                      1 Year
                    </span>
                  </div>
                </div>
              </div>

              {/* What These Sessions Include */}
              <div className="mb-12">
                <h3 className="text-[18px] md:text-[24px] font-medium text-black font-fira-sans mb-4">
                  What These Sessions Include
                </h3>
                <p className="text-sm md:text-base text-black/70 font-fira-sans mb-8">
                  You won&apos;t just learn once, you&apos;ll keep learning with
                  us, in real-time, every single week.
                </p>

                {/* Topic Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {sessionTopics.map((topic, index) => (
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
                  In a fast-moving field like AI, learning once isn&apos;t
                  enough. These sessions are your real-time radar, keeping you
                  updated, sharp, and always one step ahead of the market.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sync;
