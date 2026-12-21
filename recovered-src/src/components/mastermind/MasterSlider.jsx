import { useState, useRef, useEffect } from "react";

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

  const [filteredImages, setFilteredImages] = useState(images);
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  useEffect(() => {
    // Check URL on client-side
    if (typeof window !== "undefined") {
      const pathname = window.location.pathname;
      const isWorkshop = pathname.includes("engineer-workshop");

      // Filter images if it's the "engineer-workshop" page
      if (isWorkshop) {
        setFilteredImages(images.filter(image => image !== "/mastermind/ait6.webp"));
      } else {
        setFilteredImages(images);
      }
    }
  }, []);

  const IMAGE_WIDTH = 315 + 16; // Image width + gap (adjust as per your styles)

  const handleNext = () => {
    if (currentIndex < filteredImages.length - 1) {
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

  const regularHeading = "Rated 4.7/5 by 1000+ Learners";

  return (
    <div className="w-full bg-white py-6 sm:py-12 relative">
      <div className="w-10/12 sm:w-/5 mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <div className="mb-4 sm:mb-0">
            <p className="text-sm sm:text-base font-medium text-gray-500 uppercase tracking-wide mb-2">
              Wall of love
            </p>
            <h2 className="text-[30px] sm:text-[42px] font-medium text-black mb-4 font-mackinac">
              {regularHeading}
            </h2>
          </div>
          <div className="gap-1 hidden md:block">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`text-gray-500 hover:text-black ${
                currentIndex === 0 ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <img src="/lr.svg" size={40} className="sm:size-30" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex >= filteredImages.length - 1}
              className={`text-gray-500 hover:text-black ${
                currentIndex >= filteredImages.length - 1
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            >
              <img src="/rr.svg" size={40} className="sm:size-30" />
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
            {filteredImages.map((image, index) => (
              <div key={index} className="flex-shrink-0">
                <img
                  src={image}
                  alt={`Slide ${index + 1}`}
                  className="w-auto h-[258px]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slider;