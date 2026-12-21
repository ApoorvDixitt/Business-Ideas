import { getNextMonthStartDate } from "../../../utils/dates";

const Mastery = () => {
  // AI Tool logos
  const aiTools = [
    { name: "LUMA AI", logo: "/cs1.svg" },
    { name: "Claude", logo: "/cs2.svg" },
    { name: "DAVINCI", logo: "/cs3.svg" },
    { name: "make", logo: "/cs4.svg" },
    {
      name: "Notion",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/no.svg",
    },
    {
      name: "Manus",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/mo.svg",
    },
    {
      name: "ChatGPT",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/gen.svg",
    },
    {
      name: "Zapier",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/zap.svg",
    },
    { name: "ChatGPT", logo: "/cs9.svg" },
    { name: "Perplexity", logo: "/f1.svg" },
    {
      name: "Copilot",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/co.svg",
    },
    {
      name: "Google AI Studio",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/gai.svg",
    },
    {
      name: "Hugging face",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/hugging.svg",
    },
    {
      name: "N8n",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/n8.svg",
    },
    {
      name: "Relevance",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/rel.svg",
    },
    {
      name: "goose",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/goose.svg",
    },
    {
      name: "Notebook LLM",
      logo: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/notellm.svg",
    },
  ];

  // Workflow categories
  const workflows = [
    {
      title: "Data Analysis Workflows",
      icon: "chart",
    },
    {
      title: "Job Application Automation",
      icon: "briefcase",
    },
    {
      title: "Research workflows using AI",
      icon: "search",
    },
    {
      title: "AI for marketing automation",
      icon: "marketing",
    },
    {
      title: "Product dev with AI agents",
      icon: "gear",
    },
    {
      title: "Design workflows with AI",
      icon: "design",
    },
    {
      title: "AI-powered content pipelines",
      icon: "document",
    },
  ];

  // Render icon based on workflow
  const renderIcon = (iconName) => {
    switch (iconName) {
      case "chart":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ChartLine.svg"
            className="h-8 w-8"
          />
        );
      case "briefcase":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/Briefcase.svg"
            className="h-8 w-8"
          />
        );
      case "search":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/MagnifyingGlass.svg"
            className="h-8 w-8"
          />
        );
      case "marketing":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/MegaphoneSimple.svg"
            className="h-8 w-8"
          />
        );
      case "gear":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/GearFine.svg"
            className="h-8 w-8"
          />
        );
      case "design":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/PenNib.svg"
            className="h-8 w-8"
          />
        );
      case "document":
        return (
          <img
            src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/FileText.svg"
            className="h-8 w-8"
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-white font-fira-sans" style={{}}>
      {/* Border Frame Container */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px] relative overflow-hidden"
        style={{
          borderLeft: "1px solid #08090A33",
          borderRight: "1px solid #08090A33",
        }}
      >
        {/* Padding Container - 60px padding */}
        <div className="px-4 md:px-[60px]  relative z-10">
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
            <div className="px-4 md:px-[30px] py-10  relative z-10">
              {/* Header Section */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-12">
                <div className="md:w-1/2 mb-8 md:mb-0">
                  <h2 className="text-[28px] md:text-[40px] font-medium font-fira-sans text-black mb-4">
                    AI Mastery Vault: Tools & Workflow Deepdives
                  </h2>
                  <p className="text-sm md:text-base text-black/70 font-fira-sans">
                    Our AI Content Library provides repeatable systems, tool
                    knowledge, and workflow strategies to scale your success
                    without starting from scratch.
                  </p>
                </div>
                <div className="flex flex-wrap md:flex-row gap-8 md:gap-12">
                  <div className="flex flex-col">
                    <span className="text-black/50 text-sm md:text-base font-fira-sans">
                      Start Date
                    </span>
                    <span className="text-black text-base md:text-xl font-normal font-fira-sans">
                      {getNextMonthStartDate()}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-black/50 text-sm md:text-base font-fira-sans">
                      Format
                    </span>
                    <span className="text-black text-base md:text-xl font-normal font-fira-sans">
                      On-Demand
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

              {/* Tool Deepdives Section */}
              <div className="mb-12">
                <h3 className="text-[18px] md:text-[24px] font-medium text-black font-fira-sans mb-4">
                  Tool Deepdives (Master Top AI Tools)
                </h3>
                <p className="text-sm md:text-base text-black/70 font-fira-sans mb-8">
                  You&apos;ll get comprehensive, hands-on walkthroughs of the
                  most powerful tools in the AI space — not just how they work,
                  but how to apply them to real tasks.
                </p>

                {/* Tool Logos - First Row */}
                <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mb-2 md:mb-4">
                  {aiTools.slice(0, 6).map((tool, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center md:h-20"
                    >
                      <img
                        src={tool.logo}
                        alt={tool.name}
                        className="md:h-[80px] h-[40px] object-contain rounded-[2px]"
                      />
                    </div>
                  ))}
                </div>

                {/* Tool Logos - Second Row */}
                <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mb-2 md:mb-4">
                  {aiTools.slice(6, 12).map((tool, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center md:h-20"
                    >
                      <img
                        src={tool.logo}
                        alt={tool.name}
                        className="md:h-[80px] h-[40px] object-contain rounded-[2px]"
                      />
                    </div>
                  ))}
                </div>

                {/* Tool Logos - Third Row (only 3 items) */}
                <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mb-6 md:mb-4">
                  {aiTools.slice(12, 17).map((tool, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center md:h-20"
                    >
                      <img
                        src={tool.logo}
                        alt={tool.name}
                        className="md:h-[80px] h-[40px] object-contain rounded-[2px]"
                      />
                    </div>
                  ))}
                </div>

                <p className="text-sm md:text-base text-black/70 font-fira-sans mb-6 md:mb-10">
                  These aren&apos;t generic demos - they&apos;re strategic
                  breakdowns made for builders, operators, freelancers, and
                  creators who want to actually do something with AI.
                </p>
              </div>

              {/* Workflow Deepdives Section */}
              <div className="mb-12">
                <h3 className="text-[18px] md:text-[24px] font-medium text-black font-fira-sans mb-4">
                  Workflow Deepdives (Solve Real Problems With AI)
                </h3>
                <p className="text-sm md:text-base text-black/70 font-fira-sans mb-8">
                  We go beyond tools and into systems — giving you AI workflows
                  built for speed, scale, and clarity across real use-cases.
                </p>

                {/* Workflow Cards Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                  {workflows.map((workflow, index) => (
                    <div
                      key={index}
                      className="bg-white border border-black/20 p-3  flex rounded-[2px] flex-col items-start justify-start md:min-h-[150px]"
                    >
                      <div className="mb-3">{renderIcon(workflow.icon)}</div>
                      <span className="text-black/70 font-normal font-fira-sans text-sm">
                        {workflow.title}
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
                  This library turns your AI curiosity into structured,
                  actionable knowledge. Whether you&apos;re building products,
                  scaling your freelancing business, or running automations at
                  work — you&apos;ll have everything you need to execute faster
                  and better.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mastery;
