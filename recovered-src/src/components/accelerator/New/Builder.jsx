const Builder = () => {
  const getNextMonth = () => {
    const now = new Date();
    const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    return `${monthNames[nextMonth.getMonth()]} ${nextMonth.getFullYear()}`;
  };

  const labOverview = {
    title: "AI Builder Lab",
    description:
      "Learning extends beyond the bootcamp with expert support during office hours to help you work independently.",
    details: [
      { label: "Start Date", value: getNextMonth() },
      { label: "Format", value: "Live Sessions" },
      { label: "Total Duration", value: "30+ Hours" },
    ],
  };

  // Office hours features
  const officeHoursFeatures = [
    {
      icon: "headset",
      title: "Live Support During Training Week",
      points: [
        "Get 2–3 hours of live help daily during the bootcamp",
        "Unblock technical issues, clarify doubts in real-time",
        "Build faster with mentor guidance from Day 1",
      ],
    },
    {
      icon: "laptop",
      title: "30+ Hours of Post-Bootcamp Mentorship",
      points: [
        "Dedicated sessions to continue your project building",
        "Apply what you've learned to your own use-cases",
        "Learn by doing — with someone watching your back",
      ],
    },
    {
      icon: "people",
      title: "Community-Led Momentum",
      points: [
        "Join weekly community office hours for peer learning",
        "Stay connected to others building similar tools",
        "Learn from real-time problem solving and discussions",
      ],
    },
  ];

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
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-12 md:mb-16">
                <div className="md:w-1/2 mb-8 md:mb-0">
                  <h2 className="text-[28px] md:text-[40px] font-medium font-fira-sans text-black mb-4">
                    {labOverview.title}
                  </h2>
                  <p className="text-sm md:text-base text-black/70 font-fira-sans">
                    {labOverview.description}
                  </p>
                </div>
                <div className="flex flex-row gap-8 md:gap-12">
                  {labOverview.details.map((detail, index) => (
                    <div key={index} className="flex flex-col">
                      <span className="text-black/50 text-sm md:text-base font-fira-sans">
                        {detail.label}
                      </span>
                      <span className="text-black text-base md:text-xl font-normal font-fira-sans">
                        {detail.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* What You Can Expect Section */}
              <div className="mb-12 md:mb-16">
                <h3 className="text-[18px] md:text-[24px] font-medium text-black font-fira-sans mb-4">
                  What You Can Expect From Office Hours
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {officeHoursFeatures.map((feature, index) => (
                    <div
                      key={index}
                      className="bg-white p-3 md:p-4 rounded-[2px] border border-black/20"
                    >
                      <div className="mb-4">
                        {feature.icon === "headset" && (
                          <div className="w-10 h-10 rounded-[2px] flex items-center justify-center">
                            <img
                              src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/build1.svg"
                              className="md:h-10 md:w-10 h-6 w-6"
                              alt="Headset"
                            />
                          </div>
                        )}
                        {feature.icon === "laptop" && (
                          <div className="w-10 h-10 rounded-[2px] flex items-center justify-center">
                            <img
                              src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/build2.svg"
                              className="md:h-10 md:w-10 h-6 w-6"
                              alt="Laptop"
                            />
                          </div>
                        )}
                        {feature.icon === "people" && (
                          <div className="w-10 h-10 rounded-[2px] flex items-center justify-center">
                            <img
                              src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/build3.svg"
                              className="md:h-10 md:w-10 h-6 w-6"
                              alt="People"
                            />
                          </div>
                        )}
                      </div>
                      <h4 className="text-base md:text-[18px] font-medium text-black font-fira-sans mb-4">
                        {feature.title}
                      </h4>
                      <ul className="space-y-3">
                        {feature.points.map((point, pointIndex) => (
                          <li key={pointIndex} className="flex items-start">
                            <span className="text-black mr-2 mt-1">•</span>
                            <span className="text-black/70 font-fira-sans text-sm">
                              {point}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why It Matters Section */}
              <div>
                <h3 className="text-[18px] md:text-[24px] font-medium text-black font-fira-sans mb-4">
                  Why It Matters
                </h3>
                <p className="text-sm md:text-lg text-black/70 font-fira-sans">
                  Most learners get stuck after the videos end. This structure
                  ensures you don&apos;t. These sessions are built to keep your
                  momentum alive — with support that&apos;s both strategic and
                  tactical
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Builder;
