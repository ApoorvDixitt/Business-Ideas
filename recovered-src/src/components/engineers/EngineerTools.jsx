import { useEffect, useState } from "react";

const SPECIAL_SLUG = "2-day-ai-engineering-mastermind";

const EngineerTools = () => {
  const [isEngineering, setIsEngineering] = useState(false);

  useEffect(() => {
    const slug = (window.location.pathname.split("/").pop() || "").trim();
    setIsEngineering(slug === SPECIAL_SLUG);
  }, []);

  const subheadClass =
    "md:text-base text-sm font-normal mb-2 text-left " +
    (isEngineering ? "text-black/70 font-fira-sans" : "text-gray-600 font-figtree");

  const titleClass =
    "md:text-[36px] text-[28px] font-medium mb-6 md:mb-8 text-left " +
    (isEngineering ? "text-black font-fira-sans" : "text-black font-mackinac");

  // If used on engineering mastermind route, add borders with white theme
  if (isEngineering) {
    return (
      <div
        className="w-full font-fira-sans bg-white"
        style={{
          borderTop: "1px solid #08090A33",
          borderBottom: "1px solid #08090A33",
        }}
      >
        {/* Container with left and right borders */}
        <div
          className="w-[90%] md:w-auto mx-auto md:mx-[153px] bg-white"
          style={{
            borderLeft: "1px solid #08090A33",
            borderRight: "1px solid #08090A33",
          }}
        >
          {/* Content with 60px left padding */}
          <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px] py-8 md:py-12 flex flex-col bg-white">
            <h3 className={subheadClass}>SKILL STACK</h3>
            <h2 className={titleClass}>Tools you will learn</h2>

            {/* First Row */}
            <div className="w-full grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-6 items-start">
              <img src="/wt1.svg" alt="n8n" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
              <img src="/wt2.svg" alt="Rasa" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
              <img src="/wt3.svg" alt="Crew ai" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
              <img src="/wt4.svg" alt="Lama 3.2" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
              <img src="/wt6.svg" alt="Int8" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[204px] object-contain" />
              <img src="/wt12.svg" alt="FP16" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
            </div>

            {/* Second Row */}
            <div className="w-full grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-6 items-start mt-2 md:mt-5">
              <img src="/wt7.svg" alt="Pytorch" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
              <img src="/wt8.svg" alt="tensorflow" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
              <img src="/wt9.svg" alt="Lora" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
              <img src="/wt10.svg" alt="Google collab" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
              <img src="/wt11.svg" alt="Gradient ai" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
              <img src="/wt5.svg" alt="Hugging Face" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default rendering without borders
  return (
    <div className="w-full py-10 sm:py-20 flex flex-col items-center justify-center">
      <h3 className={subheadClass}>SKILL STACK</h3>
      <h2 className={titleClass}>Tools you will learn</h2>

      {/* First Row */}
      <div className="w-4/5 mx-auto grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-6 items-start">
        <img src="/wt1.svg" alt="n8n" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
        <img src="/wt2.svg" alt="Rasa" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
        <img src="/wt3.svg" alt="Crew ai" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
        <img src="/wt4.svg" alt="Lama 3.2" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
        <img src="/wt6.svg" alt="Int8" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[204px] object-contain" />
        <img src="/wt12.svg" alt="FP16" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
      </div>

      {/* Second Row */}
      <div className="w-4/5 mx-auto grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-6 items-start mt-2 md:mt-5">
        <img src="/wt7.svg" alt="Pytorch" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
        <img src="/wt8.svg" alt="tensorflow" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
        <img src="/wt9.svg" alt="Lora" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
        <img src="/wt10.svg" alt="Google collab" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
        <img src="/wt11.svg" alt="Gradient ai" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
        <img src="/wt5.svg" alt="Hugging Face" className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain" />
      </div>
    </div>
  );
};

export default EngineerTools;
