const Explore = () => {
  const handleExploreClick = () => {
    window.location.href = "/6-month-ai-generalist-fellowship";
  };

  return (
    <div className="w-full bg-[#121212] font-fira-sans">
      {/* Same rail + inset pattern as home/New/Courses.jsx: 153px side margins, borders on that column; content inset 60px inside the rails on md+ */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
          borderRight: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px] py-10 md:py-20">
          <div
            className="w-full bg-cover bg-center bg-no-repeat min-h-[400px] md:min-h-[290px] flex items-center p-6 md:p-8 lg:px-10 lg:py-10 bg-[url('https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/explorem.svg')] md:bg-[url('https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/explore.webp')]"
            style={{
              border: "1px solid rgba(255, 255, 255, 0.20)",
              borderRadius: "2px",
            }}
          >
            <div className="w-full md:w-2/3">
              <div className="space-y-4 md:space-y-2">
                <h2 className="text-3xl md:text-[28px] font-medium text-white leading-tight">
                  From aspiration to achievement.{" "}
                  <br className="hidden md:block" />
                  Your turn starts now.
                </h2>

                <p className="text-sm md:text-base text-white/60 leading-relaxed max-w-md">
                  Your ambition brought you here. Now it&apos;s time to turn
                  that vision into tangible, lasting success.
                </p>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleExploreClick}
                    className="bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-[213px] rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base"
                  >
                    Explore Courses
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;
