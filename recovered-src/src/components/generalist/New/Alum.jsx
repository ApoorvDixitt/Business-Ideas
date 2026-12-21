import { Link } from "react-router-dom";

const Alum = () => {
  return (
    <div className="bg-white w-full font-fira-sans text-black">
      {/* Border Frame Container */}
      <div
        className="
    relative
    w-[90%] md:w-auto 
    mx-auto md:mx-[153px]
    border-l border-r border-black/20
    pt-16 md:pt-0
    md:h-[450px]
  "
      >
        {/* Content Wrapper */}
        <div className="flex flex-col md:flex-row md:h-full md:items-center">
          {/* Left side - Text */}
          <div
            className="
              w-full md:w-1/2
              text-left
              space-y-4 md:space-y-6
              px-6 md:px-12
              z-10
            "
          >
            <h1 className="text-sm md:text-[16px] font-medium">
              CONNECT WITH AIGF ALUMNI
            </h1>

            <h2 className="text-[28px] md:text-[32px] font-medium leading-tight">
              Discover World&apos;s Leading Community of AI Innovators
            </h2>

            <p className="text-base text-black/70 max-w-lg">
              Handpicked innovators who transcend traditional degrees, solving
              real-world problems with powerful AI solutions
            </p>

            <Link
              to="/ai-generalist-review-alumni"
              className="block w-full md:w-auto"
            >
              <button
                className="
                  w-full md:w-[280px]
                  px-8 py-3
                  border border-black/60
                  rounded-[2px]
                  text-lg font-medium
                  hover:bg-black hover:text-white
                  transition-all duration-300
                "
              >
                See More
              </button>
            </Link>
          </div>

          {/* Right side - Image */}
          <div
            className="
              w-full
              mt-12
              md:mt-0
              md:w-[45%]
              md:absolute md:bottom-0 md:right-[60px]
              flex justify-center md:justify-end
            "
          >
            <img
              src="/aigf/alum.webp"
              alt="AIGF Alumni"
              className="w-[290px] md:w-[420px] h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alum;
