const What = () => {
  return (
    <div
      className="w-full bg-white font-fira-sans"
      style={{
        borderTop: "1px solid #08090A33",
        borderBottom: "1px solid #08090A33",
      }}
    >
      {/* Rails: no outer py — padding lives inside so left/right borders run full section height (same as home/New/Curriculum.jsx) */}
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
                PARTNERSHIP MODELS?
              </p>
              <h2 className="text-[28px] md:text-[42px] font-medium mb-4">
                Choose how you want to collaborate
              </h2>
            </div>
            <p className="text-[14px] md:text-[20px] text-[#05220199]/60 font-normal leading-relaxed w-full">
              We typically have 4 methods of partnering, out of which the flat
              fee is the most popular one. Our approach is that we do an initial
              test campaign; evaluate results and block a 3-6 month deal at one
              shot post that.
            </p>
          </div>

          <div className="mt-10 -mx-4 md:mx-0">
            <div className="overflow-x-auto overflow-y-hidden md:overflow-hidden">
              <div className="flex w-max gap-4 pl-4 pr-0 md:w-full md:grid md:grid-cols-4 md:px-0">
                {skillData.map((skill, index) => (
                  <div
                    key={index}
                    className="w-[260px] h-[150px] bg-[#1C1C1C] border border-[#F8F8F833] rounded-[2px] flex flex-col justify-start p-5 relative shrink-0 md:shrink"
                  >
                    <img
                      src={skill.logo}
                      alt="Skill Logo"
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
    logo: "/partnerships/pt1.svg",
    title: "Flat Fee Partnership",
    description: "Guaranteed one-off campaign fee",
  },
  {
    logo: "/partnerships/pt2.svg",
    title: "CPM Deals ",
    description: "Earn based on impressions & reach.",
  },
  {
    logo: "/partnerships/pt3.svg",
    title: "Hybrid (Flat + CPM) ",
    description: "Guaranteed base + performance upside.",
  },
  {
    logo: "/partnerships/pt4.svg",
    title: "Affiliate Model ",
    description: "Commission for every learner you bring.",
  },
];

export default What;
