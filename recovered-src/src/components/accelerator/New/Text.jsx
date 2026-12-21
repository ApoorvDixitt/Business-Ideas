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
          <p className="text-xl md:text-[32px] text-white font-fira-sans leading-9">
            Now that you&apos;ve built your foundation and gained hands-on
            experience, it&apos;s time to learn how to think like a strategist.
            Technical skills get you started, but to create lasting impact, you
            need business models, systems thinking, and the ability to scale what
            you&apos;ve built.
          </p>
          <p className="text-xl md:text-[32px] text-white font-fira-sans leading-9">
            Now that you know how to build and scale, it&apos;s time to monetize.
            Having skills and strategy is powerful, but knowing how to package,
            price, and sell them is what turns potential into profit.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Text;
