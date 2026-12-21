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
            <p className="text-sm md:text-base font-fira-sans font-normal text-black uppercase tracking-wide">
              SKILLS THAT DRIVE IMPACT
            </p>
          </div>
          
          <h2 className="text-[28px] md:text-[40px] font-medium text-black font-fira-sans mb-6">
            Transform Your Dev Skills for the AI Era
          </h2>
          
          <p className="text-base md:text-lg text-black/70 font-fira-sans max-w-4xl">
            The AI revolution needs engineers who can build, deploy, and maintain intelligent systems—not just experiment with models.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TransformationJourney;