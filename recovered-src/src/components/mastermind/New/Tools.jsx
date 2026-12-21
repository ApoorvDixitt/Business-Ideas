const Tools = () => {
  return (
    <div className="w-full py-10 sm:py-20 flex flex-col items-center justify-center bg-[#121212]">
      <h3 className="md:text-base text-sm font-figtree font-normal text-white mb-2 text-left w-4/5">
        SKILL STACK
      </h3>
      <h2 className="md:text-[36px] text-[28px] font-medium font-mackinac mb-8 text-left w-4/5 text-white">
        Tools you will learn
      </h2>

      {/* First Row */}
      <div className="w-4/5 mx-auto grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-6 items-start">
        <img
          src="/f1.svg"
          alt="Perplexity"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain rounded-md"
        />
        <img
          src="/cs2.svg"
          alt="Claude"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain rounded-md"
        />
        <img
          src="/f2.svg"
          alt="merlin"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain rounded-md"
        />
        <img
          src="/cs4.svg"
          alt="make"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain rounded-md"
        />
        <img
          src="/f3.svg"
          alt="SocialSonic"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain rounded-md"
        />
        <img
          src="/f4.svg"
          alt="WriteSonic"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[204px] object-contain rounded-md"
        />
      </div>

      {/* Second Row */}
      <div className="w-4/5 mx-auto grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-6 items-start mt-2 md:mt-5">
      
        <img
          src="/f5.svg"
          alt="Deepseek"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain rounded-md"
        />
        <img
          src="/f6.svg"
          alt="Rollout"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain rounded-md"
        />
         <img
          src="/f7.svg"
          alt="Suno"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain rounded-md"
        />
        <img
          src="/f8.svg"
          alt="Simplified"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain rounded-md"
        />
         <img
          src="/cs9.svg"
          alt="ChatGPT"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain rounded-md"
        />
       <img
          src="/cs8.svg"
          alt="runway"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain rounded-md"
        />
       
      </div>

      <div className="w-4/5 mx-auto grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-6 items-start mt-2 md:mt-5">
      
      <img
          src="/cs5.svg"
          alt="Topaz Labs"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain rounded-md"
        />
      
       <img
          src="/cs3.svg"
          alt="DAVINCI"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain rounded-md"
        />
   
       <img
          src="/cs1.svg"
          alt="LUMA AI"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain rounded-md"
        />
   
         <img
          src="/cs7.svg"
          alt="ChatGPT"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[153px] object-contain rounded-md"
        />
          <img
          src="/cs6.svg"
          alt="MAGNIFIC AI"
          className="h-[50px] w-[97px] sm:h-[76px] sm:w-[204px] object-contain rounded-md"
        />
     
    </div>
    </div>
  );
};

export default Tools;
