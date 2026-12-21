import { useState, useRef } from "react";

const MasterTest = () => {
  const testimonials = [
    {
      text: "My day doesn't do without thanks to Outskill webinar attendance experience. I express desk gratitude to Mr. V. and all experts who have presented the knowledge. I'm already bootstrapped and dived into refining my skills.",
      name: "Jayaasrinnivas Patri",
    },
    {
      text: "Thanks again everyone at  Outskill Team and the whole community! You are such examples of commitment, joy, and dedication to help people believe that they can do what they couldn't do before! I will see how to apply what you have taught in my specific field of minimizing the amount of manual work to draw out beyond translation insights from ancient biblical texts.",
      name: "Simil Simon",
    },
    {
      text: "Great great great session! Actually enjoyed jumping into the world of Al. It was actually an eye opening session! It was really a BOOM! Hat's off to the team!",
      name: "Parmeet Singh Khanuja",
    },
    {
      text: "Massive thanks to Prashanth, Phani, PK, and the entire Outskill team for absolutely over-delivering in today's Gen Al Mastermind session! The insights and value were next-level-truly exceeded expectations. Can't wait for what's next!",
      name: "Nikhil Ratakonda",
    },
    {
      text: "I want to extend my heartfelt thanks for organizing the Generative Al Mastermind workshop. Your dedication, expertise, and support made the experience truly enriching. I appreciate all the effort you put into creating such an engaging learning environment. Thank you for inspiring us and sharing your knowledge!",
      name: "Saheesh wilson",
    },
    {
      text: "Thank you so much for the last two days of Al Mastermind classes! The sessions from 11 AM to 8 PM were incredibly enlightening and useful. I really appreciate all the insights and knowledge shared. Looking forward to more learning experiences with this amazing community!",
      name: "Chetan Gandhi",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const CARD_WIDTH = 300 + 16; // Card width + gap

  const handleNext = () => {
    if (currentIndex < testimonials.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      containerRef.current.scrollTo({
        left: newIndex * CARD_WIDTH,
        behavior: "smooth",
      });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      containerRef.current.scrollTo({
        left: newIndex * CARD_WIDTH,
        behavior: "smooth",
      });
    }
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Adjust the multiplier for scroll speed
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const x = e.touches[0].pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Adjust the multiplier for scroll speed
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return (
    <div className="w-full bg-white py-6 sm:py-12 relative">
      <div className="w-11/12 sm:w-4/5 mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <div className="mb-4 sm:mb-0">
            <p className="text-sm sm:text-base font-medium text-gray-500 uppercase tracking-wide mb-2">
              Hear it From Them
            </p>
            <h2 className="text-[24px] sm:text-[42px] font-medium text-black md:mb-4 font-mackinac flex items-center">
              Ambitious people{" "}
              <span>
                <img
                  src="/hea.svg"
                  alt="heart"
                  className="w-[50px] h-[50px] md:h-[80px] md:w-[80px]"
                />
              </span>{" "}
              Outskill
            </h2>
          </div>
          <div className=" gap-1 hidden md:flex">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`text-gray-500 hover:text-black ${
                currentIndex === 0 ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <img src="/lr.svg" className="sm:size-30" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex >= testimonials.length - 1}
              className={`text-gray-500 hover:text-black ${
                currentIndex >= testimonials.length - 1
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            >
              <img src="/rr.svg" size={30} className="sm:size-30 " />
            </button>
          </div>
        </div>
        <div
          ref={containerRef}
          className="relative w-full flex overflow-x-auto no-scrollbar"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex" style={{ gap: "16px" }}>
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="w-[300px] h-[327px] p-4 border border-gray-300 flex-shrink-0 bg-white flex flex-col items-start justify-between"
              >
                <p className="text-sm text-gray-800 mb-4">{testimonial.text}</p>
                <h3 className="font-medium text-base text-gray-900">
                  {testimonial.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MasterTest;
