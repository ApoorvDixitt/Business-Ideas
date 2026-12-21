const Who = () => {
  return (
    <div
      className="w-full bg-white font-fira-sans"
      style={{
        borderTop: "1px solid #08090A33",
        borderBottom: "1px solid #08090A33",
      }}
    >
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid #08090A33",
          borderRight: "1px solid #08090A33",
        }}
      >
        <div className="px-4 py-10 sm:py-20 md:px-0 md:pl-[60px] md:pr-[60px]">
          <div className="flex flex-col">
            <div>
              <p className="text-[14px] md:text-base font-medium uppercase tracking-wide mb-4">
                ELIGIBILITY?
              </p>
              <h2 className="text-[28px] md:text-[42px] font-medium mb-4">
                Here&apos;s Who We&apos;re Looking For
              </h2>
            </div>
          </div>

          <div className="mt-10 -mx-4 md:mx-0">
            <div className="overflow-x-auto overflow-y-hidden md:overflow-hidden">
              <div className="flex w-max gap-4 pl-4 pr-0 md:w-full md:grid md:grid-cols-4 md:px-0">
                {skillData.map((skill, index) => (
                  <div
                    key={index}
                    className="w-[260px] min-h-[150px] bg-[#1C1C1C] border border-[#F8F8F833] rounded-[2px] flex flex-col justify-start p-5 relative shrink-0 md:shrink"
                  >
                    <img
                      src={skill.logo}
                      alt=""
                      className="w-8 h-8 mb-3"
                    />

                    <h3 className="text-base font-medium text-white mb-1">
                      {skill.title}
                    </h3>
                    <p className="text-white/60 text-sm">{skill.description}</p>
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
    logo: "/partnerships/pt5.svg",
    title: "Who can Apply?",
    description:
      "YouTuber creators, Newsletter Operators, LinkedIn/Twitter creators, Instagram Educators",
  },
  {
    logo: "/partnerships/pt6.svg",
    title: "Audience fit ",
    description:
      "Tech, AI, business, finance, productivity, professional development and any other relevant niche",
  },
  {
    logo: "/partnerships/pt7.svg",
    title: "Target group ",
    description: "25+ audience, strong purchasing power, upskilling-driven",
  },
  {
    logo: "/partnerships/pt8.svg",
    title: "Authenticity ",
    description: "Promotion aligned with your content style",
  },
];

export default Who;
