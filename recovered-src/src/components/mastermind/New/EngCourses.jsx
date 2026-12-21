const EngCourses = () => {
  const courses = [
    {
      title: "AI Engineering Accelerator",
      description:
        "Build AI-driven apps, automations, and agent workflows—a structured track for engineers who want to ship faster.",
      image: "/mastermind/eap.webp",
      href: "/engineering-accelerator",
      metadata: [
        { icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/Clock.svg", text: "40/60+ Hrs" },
        { icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/Monitor.svg", text: "Hybrid Mode" },
        { icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/country.svg", text: "120+ Countries" },
      ],
    },
    {
      title: "AI Engineering Fellowship",
      description:
        "Six months of deep AI engineering — from APIs to autonomous agents. For engineers who want to lead.",
      image: "/mastermind/eaf.webp",
      href: "/6-month-ai-engineering",
      metadata: [
        { icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/Clock.svg", text: "6 Months" },
        { icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/Monitor.svg", text: "Hybrid Mode" },
        { icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/country.svg", text: "120+ Countries" },
      ],
    },
  ];

  return (
    <>
      <style>{`
        @media (min-width: 768px) {
          .eng-course-card {
            filter: grayscale(100%);
            transition: filter 0.4s ease;
          }
          .eng-course-card:hover {
            filter: grayscale(0%);
          }
        }
        @media (max-width: 767px) {
          .eng-course-card {
            filter: grayscale(0%);
          }
        }
      `}</style>

      <div
        className="w-full font-fira-sans bg-white"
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
          <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px] py-8 md:py-16">
            <div className="mb-8 md:mb-12">
              <p className="text-black text-xs md:text-[16px] tracking-[1.75px] leading-[160%] font-normal uppercase mb-2 md:mb-4">
                CONTINUE YOUR AI JOURNEY
              </p>
              <h2 className="text-black text-[24px] md:text-[38px] leading-[120%] font-medium">
                Ready for More? Explore Advanced Programs
              </h2>
            </div>

            <div className="flex flex-col md:flex-row gap-4 md:gap-8">
              {courses.map((course, index) => (
                <a
                  key={index}
                  href={course.href}
                  className="eng-course-card relative w-full md:w-[50%] overflow-hidden cursor-pointer block"
                  style={{
                    border: "1px solid #FFFFFF66",
                    borderRadius: "2px",
                  }}
                >
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 text-white">
                    <h3 className="text-xl md:text-3xl font-medium mb-2 md:mb-3">
                      {course.title}
                    </h3>
                    <p className="text-xs md:text-base max-w-[85%] md:max-w-[80%] font-normal text-white/50 mb-4 md:mb-6">
                      {course.description}
                    </p>
                    <div className="flex flex-wrap gap-3 md:gap-6">
                      {course.metadata.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 md:gap-2">
                          <img src={item.icon} alt="" className="w-4 h-4 md:w-6 md:h-6" />
                          <span className="text-[10px] md:text-base font-normal text-white/70">
                            {item.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EngCourses;
