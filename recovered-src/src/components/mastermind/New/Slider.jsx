import { useState, useRef } from "react";

const Slider = () => {
  const images = [
    "/mastermind/ait1.webp",
    "/mastermind/ait3.webp",
    "/mastermind/ait4.webp",
    "/mastermind/ait5.webp",
    "/mastermind/ait6.webp",
    "/mastermind/ait7.webp",
    "/mastermind/ait8.webp",
    "/mastermind/ait9.webp",
    "/mastermind/ait10.webp",
    "/mastermind/ait2.webp",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);

  const IMAGE_WIDTH = 315 + 16;

  const handleNext = () => {
    if (currentIndex < images.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      containerRef.current.scrollTo({
        left: newIndex * IMAGE_WIDTH,
        behavior: "smooth",
      });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      containerRef.current.scrollTo({
        left: newIndex * IMAGE_WIDTH,
        behavior: "smooth",
      });
    }
  };

  return (
    <div
      className="w-full bg-[#08090A] font-fira-sans"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.20)",
        borderBottom: "1px solid rgba(255,255,255,0.20)",
      }}
    >
      {/* 153px Container */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px] py-10 sm:py-20"
        style={{
          borderLeft: "1px solid rgba(255,255,255,0.20)",
          borderRight: "1px solid rgba(255,255,255,0.20)",
        }}
      >
        {/* 60px padded content (only for heading) */}
        <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px]">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <div className="mb-4 sm:mb-0">
              <p className="text-sm sm:text-base font-normal text-white uppercase tracking-wide mb-2">
                Wall of love
              </p>
              <h2 className="text-[30px] sm:text-[42px] font-medium text-white mb-4">
                Rated 4.7/5 by 1000+ Learners
              </h2>
            </div>

            {/* White Theme Arrow Buttons */}
            <div className="gap-3 hidden md:flex">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="w-10 h-10 border border-white/40 rounded-[2px] flex items-center justify-center text-white hover:bg-white hover:text-black transition"
              >
                ←
              </button>

              <button
                onClick={handleNext}
                disabled={currentIndex >= images.length - 1}
                className="w-10 h-10 border border-white/40 rounded-[2px] flex items-center justify-center text-white hover:bg-white hover:text-black transition"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Slider touching borders (like Mentors section) */}
        <div className="overflow-hidden pb-6">
          <div className="-mx-4 md:mx-0">
            <div
              ref={containerRef}
              className="flex gap-4 overflow-x-auto no-scrollbar pl-4 pr-4 md:pl-[60px] md:pr-0"
            >
              {images.map((image, index) => (
                <div key={index} className="flex-shrink-0">
                  <img
                    src={image}
                    alt={`Slide ${index + 1}`}
                    className="w-auto h-[258px] object-cover rounded-[2px] invert grayscale hover:grayscale-0 hover:invert-0 transition duration-300 ease-in-out cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slider;
