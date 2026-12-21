const Text = () => {
  return (
    <div
      className="w-full bg-[#08090A] font-fira-sans"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.15)",
        borderBottom: "1px solid rgba(255,255,255,0.15)",
      }}
    >
      {/* Border Frame Container */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px] py-10 sm:py-20"
        style={{
          borderLeft: "1px solid rgba(255,255,255,0.15)",
          borderRight: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        {/* Content */}
        <div className="px-4 md:px-[60px] space-y-8">
          <h2 className="text-[28px] md:text-4xl font-medium text-white font-fira-sans mb-6">
            Beyond Engineering: Your Complete AI Career Arsenal
          </h2>
          <p className="text-[18px] md:text-[24px] text-white font-fira-sans leading-8">
            You&apos;ve mastered building AI systems—now scale your impact.
            Engineering skills get you hired, but knowing the entire ecosystem,
            understanding business strategy, and staying current with rapid AI
            evolution is what transforms engineers into high-impact professionals,
            successful consultants, and industry leaders
          </p>
        </div>
      </div>
    </div>
  );
};

export default Text;
