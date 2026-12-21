import { useState, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import DownloadPopup from "../../DownloadPopup";
import AiEngineerPopup from "../../AiEngineerPopup";
import { trackCTAClick } from "../../../utils/analytics";
import { getISTTime } from "../../../utils/time";
import { curriculumData } from "../../../data/curriculumData";
import { acceleratorCurriculumData } from "../../../data/acceleratorCurriculum";

const Curriculum = ({ slug = "generalist" }) => {
  const [activeCard, setActiveCard] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isDownloadPopupOpen, setIsDownloadPopupOpen] = useState(false);
  const [isAiPopupOpen, setIsAiPopupOpen] = useState(false);
  const cardRefs = useRef([]);

  const isEngineering = slug === "6-month-ai-engineering";
  const isBootcamp = slug === "bootcamp";
  const isAccelerator = slug === "accelerator" || slug === "engineering";

  // Get Data - check acceleratorCurriculum first for bootcamp, then fallback to curriculumData
  const data =
    acceleratorCurriculumData[slug] ||
    curriculumData[slug] ||
    curriculumData.generalist;
  const topics = data.topics;
  const cards = data.cards;
  const heading = data.heading || {
    description: "A Step-by-Step Path to AI Mastery",
    title: "6-Month Online Deep-Dive",
  };

  const handleCTA = (e) => {
    trackCTAClick(e, isEngineering ? "apply_now" : "download_brochure", {
      page: window.location.pathname,
      timestamp: getISTTime(),
    });

    if (isEngineering) {
      setIsAiPopupOpen(true);
    } else {
      setIsDownloadPopupOpen(true);
    }
  };

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Intersection Observer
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
  }, [cards]);

  return (
    <div
      data-section-theme="light"
      className="w-full bg-white font-fira-sans relative"
      style={{
        borderTop: "1px solid #08090A33",
        borderBottom: "1px solid #08090A33",
      }}
    >
      {/* Outer Frame */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px] "
        style={{
          borderLeft: "1px solid #08090A33",
          borderRight: "1px solid #08090A33",
        }}
      >
        {/* Header */}
        <div
          className="bg-white px-4 md:px-0 md:pl-[60px] pt-14 pb-8"
          style={{ borderBottom: "1px solid #08090A33" }}
        >
          <h2 className="text-black text-[30px] md:text-[38px] leading-[120%] font-medium mb-4">
            {heading.title}
          </h2>

          <p className="text-black text-[16px] tracking-[1.75px] leading-[160%] uppercase">
            {heading.description}
          </p>
        </div>

        {/* Content */}
        <div
          className="md:pl-[60px]"
          style={{
            borderBottom: isMobile ? "none" : "1px solid #08090A33",
          }}
        >
          <div className="flex flex-col md:flex-row gap-8">
            {/* Left Sticky Topics */}
            <div className="md:w-[35%] py-8 hidden md:block">
              <div className="md:sticky md:top-[200px] space-y-6">
                {topics.map((topic, index) => (
                  <div key={index} className="flex gap-4">
                    <span
                      className="text-sm md:text-base font-normal"
                      style={{
                        color:
                          activeCard === index ? "#08090A" : "rgba(8,9,10,0.5)",
                      }}
                    >
                      {topic.number}
                    </span>

                    <p
                      className="text-sm md:text-base font-normal uppercase tracking-[1px]"
                      style={{
                        color:
                          activeCard === index ? "#08090A" : "rgba(8,9,10,0.5)",
                      }}
                    >
                      {topic.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Cards */}
            <div
              className="md:w-[65%]"
              style={{
                borderLeft: isMobile ? "none" : "1px solid #08090A33",
              }}
            >
              <div className="space-y-12">
                {cards.map((card, index) => (
                  <div key={index} ref={(el) => (cardRefs.current[index] = el)}>
                    {/* Image */}
                    {card.image && (
                      <div className="relative h-[210px] mb-6">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="w-full h-full object-cover transition-all duration-700"
                          style={{
                            filter:
                              isMobile || activeCard === index
                                ? "grayscale(0%)"
                                : "grayscale(100%)",
                          }}
                        />

                        <div className="absolute top-6 left-6 text-white max-w-[80%]">
                          <h3 className="text-xl md:text-2xl font-medium mb-2">
                            {card.title}
                          </h3>

                          {card.time && (
                            <p className="text-sm md:text-base text-white/70 mb-1">
                              Time: {card.time}
                            </p>
                          )}

                          {card.description && (
                            <p className="text-sm md:text-base text-white/50">
                              {card.description}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Title and Time Section - Only show if no image */}
                    {!card.image && (
                      <div className="mb-6">
                        <h3 className="text-xl md:text-2xl font-medium mb-2 text-black">
                          {card.title}
                        </h3>

                        {card.time && (
                          <p className="text-sm md:text-base text-black/70">
                            Time: {card.time}
                          </p>
                        )}

                        {card.description && (
                          <p className="text-sm md:text-base text-black/50 mt-1">
                            {card.description}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Content */}
                    <div className={`space-y-10 p-5 ml-3 md:ml-5 ${index === cards.length - 1 ? "mb-20" : ""}`}>
                      <div>
                        <h4 className="text-black text-lg font-semibold mb-4">
                          What will you learn?
                        </h4>

                        <div className="space-y-4">
                          {card.learnings?.map((item, i) => (
                            <div key={i} className="flex gap-3">
                              <img
                                src="/home/gtick.png"
                                alt="Tick"
                                className="w-4 h-4 mt-1"
                              />
                              <p className="text-black/70 text-sm md:text-base">
                                {item}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {card.assignments && card.assignments.length > 0 && (
                        <div>
                          <h4 className="text-black text-lg font-semibold mb-4">
                            Assignments
                          </h4>

                          <div className="space-y-4">
                            {card.assignments.map((item, i) => (
                              <div key={i} className="flex gap-3">
                                <img
                                  src="/home/gtick.png"
                                  alt="Tick"
                                  className="w-4 h-4 mt-1"
                                />
                                <p className="text-black/70 text-sm md:text-base">
                                  {item}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {card.tools && card.tools.length > 0 && (
                        <div>
                          <h4 className="text-black text-lg font-semibold mb-6">
                            Tools you’ll learn
                          </h4>

                          <div className="flex flex-wrap gap-6 items-center">
                            {card.tools.map((tool, i) => (
                              <img
                                key={i}
                                src={tool.src}
                                alt="Tool"
                                style={{
                                  height: tool.height,
                                  width: tool.width,
                                }}
                                className="object-contain"
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Blur Overlay - Hidden for bootcamp and accelerator */}
        {!isBootcamp && !isAccelerator && (
          <div
            className="pointer-events-none absolute bottom-0 left-0 w-full h-[860px] backdrop-blur-xl"
            style={{
              maskImage:
                "linear-gradient(to top, black 0%, black 40%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to top, black 0%, black 40%, transparent 100%)",
            }}
          />
        )}

        {/* CTA - Hidden for bootcamp and accelerator */}
        {!isBootcamp && !isAccelerator && (
          <div className="relative z-10 text-center py-16">
            <p className="text-black text-lg mb-6">
              {isEngineering
                ? "Secure your seat in the AI Engineering Program"
                : "To know more about other Levels"}
            </p>

            <button
              onClick={handleCTA}
              className="inline-flex items-center text-black rounded-[2px] gap-2 px-6 py-3 hover:bg-black hover:text-white border border-black/40 transition-colors"
            >
              {isEngineering
                ? "Apply Now (₹5k Booking Fee)"
                : "Download Brochure"}
            </button>
          </div>
        )}
      </div>

      {/* Popups */}
      <DownloadPopup
        isOpen={isDownloadPopupOpen}
        onClose={() => setIsDownloadPopupOpen(false)}
      />

      <AiEngineerPopup
        isOpen={isAiPopupOpen}
        onClose={() => setIsAiPopupOpen(false)}
      />
    </div>
  );
};

Curriculum.propTypes = {
  slug: PropTypes.string,
};

export default Curriculum;
