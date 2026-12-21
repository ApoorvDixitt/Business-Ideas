import { useState, useEffect, useRef } from "react";
import { curriculumData } from "../../../data/mastermindCurriculum";
import PropTypes from "prop-types";

const Curriculum = ({ variant = "mastermind" }) => {
  const [activeCard, setActiveCard] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const cardRefs = useRef([]);

  const { heading, topics, cards } = curriculumData[variant];

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const observers = cardRefs.current.map((card, index) => {
      if (!card) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveCard(index);
          }
        },
        {
          root: null,
          threshold: 0.3,
          rootMargin: "-10% 0px -10% 0px",
        },
      );

      observer.observe(card);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, [cards.length]);

  return (
    <div
      data-section-theme="light"
      className="w-full bg-white font-fira-sans "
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
        {/* Header Section */}
        <div
          className="z-10 bg-white px-4 md:px-0 md:pl-[60px] pt-14 pb-8"
          style={{
            borderBottom: "1px solid #08090A33",
          }}
        >
          <p className="text-black text-[16px] tracking-[1.75px] leading-[160%] font-normal uppercase mb-4">
            WEEKEND SCHEDULE
          </p>
          <h2 className="text-black  text-[30px] md:text-[38px] leading-[120%] font-medium">
            {heading[0].title}
          </h2>
          <p className="text-black/70 text-[14px] md:text-lg mt-4">
            {heading[0].description}
          </p>
        </div>

        {/* Content Section with bottom border */}
        <div
          className=" md:px-0 md:pl-[60px] "
          style={{
            borderBottom: isMobile ? "none" : "1px solid #08090A33",
          }}
        >
          <div className="flex flex-col md:flex-row gap-8">
            {/* Left Side - Sticky Topics (35%) - top clears the sticky header */}
            <div className="md:w-[35%] py-8 hidden md:block">
              <div className="md:sticky md:top-[200px] space-y-6">
                {topics.map((topic, index) => (
                  <div
                    key={index}
                    className="flex gap-4 transition-colors duration-300"
                  >
                    <span
                      className="text-sm md:text-base font-normal"
                      style={{
                        color:
                          activeCard === index
                            ? "#08090A"
                            : "rgba(8, 9, 10, 0.5)",
                      }}
                    >
                      {topic.number}
                    </span>
                    <p
                      className="text-sm md:text-base font-normal uppercase tracking-[1px] leading-[120%]"
                      style={{
                        color:
                          activeCard === index
                            ? "#08090A"
                            : "rgba(8, 9, 10, 0.5)",
                      }}
                    >
                      {topic.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Cards (65%) */}
            <div
              className="md:w-[65%]"
              style={{
                borderLeft: isMobile ? "none" : "1px solid #08090A33",
              }}
            >
              <div className=" space-y-12">
                {cards.map((card, index) => (
                  <div
                    key={index}
                    ref={(el) => (cardRefs.current[index] = el)}
                    className="curriculum-card"
                  >
                    {/* Image with text overlay */}
                    <div className="relative md:[184px] h-[210px] mb-6 group">
                      <img
                        src={
                          isMobile
                            ? card.image.replace("/nc", "/nmc")
                            : card.image
                        }
                        alt={card.title}
                        className="w-full h-full object-cover transition-all duration-700 ease-in-out"
                        style={{
                          filter: isMobile
                            ? "grayscale(0%)"
                            : activeCard === index
                              ? "grayscale(0%)"
                              : "grayscale(100%)",
                        }}
                        onMouseEnter={(e) => {
                          if (!isMobile && activeCard !== index) {
                            e.target.style.filter = "grayscale(0%)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isMobile && activeCard !== index) {
                            e.target.style.filter = "grayscale(100%)";
                          }
                        }}
                      />
                      {/* Text overlay on image */}
                      <div className="absolute top-4 left-4 md:top-6 md:left-6 text-white max-w-[80%] ">
                        <p className=" text-xs md:text-sm font-normal tracking-[1px] mb-1 md:mb-3">
                          {card.session}
                        </p>
                        <h3 className="text-xl md:text-2xl font-medium mb-2">
                          {card.title}
                        </h3>
                        <p className="text-sm md:text-base font-normal text-white/50 w-[80%]">
                          {card.description}
                        </p>
                      </div>
                    </div>

                    {/* Points below image */}
                    <div className={`space-y-4 p-5 ml-3 md:ml-5 ${index === cards.length - 1 ? "mb-20" : ""}`}>
                      {card.points.map((point, pointIndex) => (
                        <div
                          key={pointIndex}
                          className="flex items-start gap-3"
                        >
                          <img
                            src="/home/gtick.png"
                            alt="Tick"
                            width="14"
                            height="11"
                            className="w-4 h-auto mt-1 flex-shrink-0"
                            style={{ filter: "grayscale(100%)" }}
                          />
                          <p className="text-black/70 text-sm md:text-base">
                            {point}
                          </p>
                        </div>
                      ))}
                    </div>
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

Curriculum.propTypes = {
  variant: PropTypes.string,
};

export default Curriculum;
