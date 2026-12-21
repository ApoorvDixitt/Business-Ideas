const TransformationJourney = () => {
  return (
    <div
      className="w-full bg-white font-fira-sans"
      style={{
     
      }}
    >
      {/* Container with left and right borders */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid #08090A33",
          borderRight: "1px solid #08090A33",
        }}
      >
        {/* Content with 60px left padding */}
        <div className="px-4 md:px-0 md:pl-[60px] py-16">
          {/* Small uppercase heading */}
          <p className="text-black text-[16px] tracking-[1.75px] leading-[160%] font-normal uppercase mb-4">
            AI BLUEPRINT
          </p>

          {/* Main Title */}
          <h2 className="text-[28px] md:text-[40px] font-medium text-black leading-tight">
            A 3-Step AI Program: Learn the Tools.
          </h2>
          <h2 className="text-[28px] md:text-[40px] font-medium text-black leading-tight">
          Build with Workflows. Monetize Your Skills.
          </h2>
        </div>
      </div>
    </div>
  );
};

export default TransformationJourney;
