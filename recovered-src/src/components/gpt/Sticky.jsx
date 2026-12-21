import { useState, useEffect } from "react";
import { appendUTMParams } from "../../context/UTM";
import { getHotstarSchedule } from "../../utils/hotstarSchedule";

const GPTSticky = () => {
  const { formUrl } = getHotstarSchedule();
  const originalPrice = "₹4,999";
  const formUrl2 = "https://applications.outskill.com/1426/18833";
  const applyUrl = appendUTMParams(formUrl2);

  const [isVisible, setIsVisible] = useState(false);

  // Get current date and format it
  const getCurrentDate = () => {
    const today = new Date();
    const options = { day: "numeric", month: "long", year: "numeric" };
    return today.toLocaleDateString("en-GB", options);
  };

  const [deadline, setDeadline] = useState(getCurrentDate());

  // Update deadline every day
  useEffect(() => {
    const interval = setInterval(
      () => {
        setDeadline(getCurrentDate());
      },
      24 * 60 * 60 * 1000,
    ); // Update every 24 hours

    return () => clearInterval(interval);
  }, []);

  // Handle scroll to show/hide the sticky bar - show after scrolling 1 section height
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const showThreshold = windowHeight * 1;
      setIsVisible(scrollPosition > showThreshold);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleButtonClick = () => {
    window.location.href = applyUrl;
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Desktop Sticky */}
      <div className="hidden md:block fixed bottom-0 left-0 right-0 z-50 transform transition-transform duration-300 font-fira-sans bg-black/60 backdrop-blur-md border-t border-white/40 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex flex-col">
            <div className="mb-1">
              <span className="text-white text-3xl font-medium">Free </span>
              <span className="text-white/70 line-through text-lg">
                {originalPrice}
              </span>
            </div>
            <div className="text-white/80 text-lg">
              Deadline{" "}
              <span className="font-medium text-xl text-white">{deadline}</span>
            </div>
          </div>

          <button
            onClick={handleButtonClick}
            className="bg-[#B8EF43] hover:bg-lime-300 text-black font-semibold px-8 py-3 rounded-[2px] transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Grab Your FREE Spot
          </button>
        </div>
      </div>

      {/* Mobile Sticky */}
      <div className="block md:hidden fixed bottom-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-t border-white/30 shadow-lg">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex flex-col">
            <div className="mb-1">
              <span className="text-white text-lg font-bold mr-2">FREE</span>
              <span className="text-white/70 line-through text-base ml-1">
                {originalPrice}
              </span>
            </div>
            <div className="text-white/80 text-sm">
              Deadline <span className="font-bold text-white">{deadline}</span>
            </div>
          </div>

          <button
            onClick={handleButtonClick}
            className="bg-[#B8EF43] hover:bg-lime-300 text-black font-semibold px-6 py-3 rounded-[2px] transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl text-sm whitespace-nowrap"
          >
            Grab Your FREE Spot
          </button>
        </div>
      </div>
    </>
  );
};

export default GPTSticky;
