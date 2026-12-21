import { useState } from "react";
import LearningPathPopup from "./LearningPopu";

const Courses = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [programType, setProgramType] = useState("mastermind");
  const [startAtQuestion2, setStartAtQuestion2] = useState(false);

  const courses = [
    {
      title: "AI Fellowships",
      description:
        "Master AI from fundamentals to deployment—whether you're no-code or a coder, choose the path that fits you.",
      image: "/home/ncourse1.webp",
      metadata: [
        { icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/Clock.svg", text: "6 Months" },
        { icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/Monitor.svg", text: "Hybrid Mode" },
        { icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/country.svg", text: "120+ Countries" },
      ],
    },
    {
      title: "AI Accelerators",
      description:
        "Build AI-driven apps, visuals, and automations—tailored tracks for both no-code builders and technical makers.",
      image: "/home/ncourse2.webp",
      metadata: [
        { icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/Clock.svg", text: "40/60+ Hrs" },
        { icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/Monitor.svg", text: "Hybrid Mode" },
        { icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/country.svg", text: "120+ Countries" },
      ],
    },
    {
      title: "Still confused?",
      subtitle: "Take this small quiz to know just the right program for you",
      image: "/home/ntest.webp",
      mobileImage: "/home/newcm.webp",
      button: "Find my Program",
    },
  ];

  return (
    <>
      {/* Remove grayscale on mobile only */}
      <style>{`
        @media (max-width: 767px) {
          .course-card {
            filter: grayscale(0%) !important;
          }
        }
      `}</style>
      <div
        data-section-theme="light"
        className="w-full font-fira-sans "
        style={{
          borderTop: "1px solid #08090A33",
          borderBottom: "1px solid #08090A33",
        }}
      >
      {/* Container with left and right borders */}
      <div
        className="gutter-x"
        style={{
          borderLeft: "1px solid #08090A33",
          borderRight: "1px solid #08090A33",
        }}
      >
        {/* Content with 60px left padding */}
        <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px] py-8 md:py-16">
          {/* Heading Section */}
          <div className="mb-8 md:mb-12">
            <p className="text-black text-xs md:text-[16px] tracking-[1.75px] leading-[160%] font-normal uppercase mb-2 md:mb-4">
              CONTINUE YOUR AI JOURNEY
            </p>
            <h2 className="text-black text-[24px] md:text-[38px] leading-[120%] font-medium">
              Ready for More? Explore Advanced Programs
            </h2>
          </div>

          {/* Cards Container */}
          <div className="space-y-6 md:space-y-8">
            {/* Row 1 - 2 cards (50% width each, height auto) */}
            <div className="flex flex-col md:flex-row gap-4 md:gap-8">
              {courses.slice(0, 2).map((course, index) => {
                const handleCardClick = () => {
                  if (course.title === "AI Fellowships") {
                    setProgramType("fellowship");
                  } else if (course.title === "AI Accelerators") {
                    setProgramType("accelerator");
                  }
                  setIsPopupOpen(true);
                };

                return (
                  <div
                    key={index}
                    onClick={handleCardClick}
                    className="course-card relative w-full md:w-[50%] overflow-hidden cursor-pointer"
                    style={{
                      border: "1px solid #08090A33",
                      borderRadius: "2px",
                    }}
                  >
                    <img
                      src={course.image}
                      alt={course.title}
                      width="1200"
                      height="675"
                      className="w-full h-auto object-cover"
                    />

                    {/* Text overlay - bottom left */}
                    <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 text-white">
                      <h3 className="text-xl md:text-3xl font-medium mb-2 md:mb-3">
                        {course.title}
                      </h3>
                      <p className="text-xs md:text-base max-w-[85%] md:max-w-[80%] font-normal text-white/50 mb-4 md:mb-6">
                        {course.description}
                      </p>

                      {/* Metadata */}
                      <div className="flex flex-wrap gap-3 md:gap-6">
                        {course.metadata.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 md:gap-2">
                            <img src={item.icon} alt="" className="w-4 h-4 md:w-6 md:h-6" />
                            <span className="text-[10px] md:text-base font-normal text-white/70">{item.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Row 2 - 1 big card (100% width) */}
            <div>
              <div
                className="course-card relative w-full overflow-hidden md:h-[250px]"
                style={{
                  border: "1px solid #08090A33",
                  borderRadius: "2px",
                }}
              >
                {/* Mobile: different image, Desktop: original image */}
                <img
                  src={courses[2].image}
                  alt={courses[2].title}
                  className="hidden md:block w-full h-full object-cover"
                />
                <img
                  src={courses[2].mobileImage}
                  alt={courses[2].title}
                  width="768"
                  height="512"
                  className="block md:hidden w-full h-auto object-cover"
                />

                {/* Text overlay - responsive positioning */}
                <div className="absolute inset-0 md:inset-y-0  md:left-auto md:right-0 md:w-1/2 flex flex-col justify-end md:justify-center px-4 md:px-12 pb-4 md:pb-4">
                  <h3 className="text-white text-xl md:text-3xl font-medium mb-2 md:mb-3">
                    {courses[2].title}
                  </h3>
                  <p className="text-white/80 text-sm md:text-base mb-4 md:mb-6">
                    {courses[2].subtitle}
                  </p>
                  <button 
                    onClick={() => {
                      setProgramType("mastermind");
                      setStartAtQuestion2(true);
                      setIsPopupOpen(true);
                    }}
                    className="px-4 py-2 md:px-6 md:py-3 bg-white/10 hover:bg-white/20 text-white border border-white/40 rounded transition-colors w-fit text-sm md:text-base"
                  >
                    {courses[2].button}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Learning Path Popup */}
      <LearningPathPopup 
        isOpen={isPopupOpen} 
        onClose={() => {
          setIsPopupOpen(false);
          setStartAtQuestion2(false);
        }} 
        programType={programType}
        startAtQuestion2={startAtQuestion2}
      />
    </div>
    </>
  );
};

export default Courses;
