const What = () => {
  return (
    <div
      className="w-full bg-[#08090A] font-fira-sans"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.2)",
        borderBottom: "1px solid rgba(255,255,255,0.2)",
      }}
    >
      {/* OUTER FRAME */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid rgba(255,255,255,0.2)",
          borderRight: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        {/* CONTENT WRAPPER */}
        <div className="py-16 px-4 md:px-0 md:pl-[60px]">
          {/* HEADER ROW */}
          <div className="flex flex-col md:flex-row items-start justify-between gap-10 pr-0 md:pr-[60px]">
            <div className="w-full md:w-[35%]">
              <p className="text-[14px] md:text-base text-white uppercase tracking-wide mb-4">
                Skills that drive impact
              </p>

              <h2 className="text-[28px] md:text-[42px] text-white font-medium mb-4">
                What Can an AI <br />
                Engineer Do?
              </h2>
            </div>

            <p className="text-[14px] md:text-[18px] text-white/60 leading-relaxed w-full md:w-[50%]">
              AI Engineers bridge the gap between traditional software
              development and AI-powered applications. They develop and deploy
              LLMs, automation workflows, and scalable AI-driven solutions.
            </p>
          </div>

          {/* SKILLS SECTION */}
          <div className="mt-16 pr-0 md:pr-[60px]">
            <h3 className="text-[22px] md:text-[24px] text-white font-medium mb-8">
              Key Skills
            </h3>

            <div className="overflow-x-auto md:overflow-hidden">
              <div className="flex md:grid md:grid-cols-4 gap-6 w-max md:w-full">
                {skillData.map((skill, index) => (
                  <div
                    key={index}
                    className="w-[260px] h-[215px] border border-white/20 rounded-[2px] flex flex-col justify-start p-6 shrink-0 md:shrink"
                  >
                    <img
                      src={skill.logo}
                      alt="Skill Logo"
                      className="w-8 h-8 mb-4 invert"
                    />

                    <h3 className="text-xl font-medium text-white mb-2">
                      {skill.title}
                    </h3>

                    <p className="text-white/60 text-base">
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const skillData = [
  {
    logo: "/w1.svg",
    title: "AI Frameworks & LLMs",
    description: "Fine-tune and deploy AI models.",
  },
  {
    logo: "/w2.svg",
    title: "Collaboration & Integration",
    description: "Work across teams for real-world AI applications.",
  },
  {
    logo: "/w3.svg",
    title: "AI Deployment & Scaling",
    description: "Build, monitor, and scale AI in production.",
  },
  {
    logo: "/w4.svg",
    title: "Security & Observability",
    description: "Ensure AI solutions are robust and reliable.",
  },
];

export default What;
