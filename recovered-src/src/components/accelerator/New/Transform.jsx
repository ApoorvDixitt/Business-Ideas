const TransformationJourney = () => {
  return (
    <div
      className="w-full bg-white font-fira-sans"
      style={{
        borderTop: "1px solid #08090A33",
      }}
    >
      {/* Border Frame Container */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px] py-10 sm:py-20"
        style={{
          borderLeft: "1px solid #08090A33",
          borderRight: "1px solid #08090A33",
        }}
      >
        {/* Content */}
        <div className="px-4 md:px-[60px]">
          <div className="mb-4">
            <p className="text-sm md:text-base font-fira-sans font-medium text-black/70 uppercase tracking-wide">
              SKILLS THAT DRIVE IMPACT
            </p>
          </div>

          <h2 className="text-3xl md:text-5xl font-medium text-black font-fira-sans mb-6">
            Your AI Transformation Journey
          </h2>

          <p className="text-base md:text-lg text-black/70 font-fira-sans max-w-4xl">
            Becoming an AI generalist isn&apos;t about collecting random
            tools—it&apos;s a strategic pathway from mastering the AI skills to
            monetising it. Here&apos;s how we&apos;ve designed each step to
            build on the last.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TransformationJourney;
