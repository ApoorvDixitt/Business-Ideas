const Who = () => {
  return (
    <div className="w-full bg-[#121212] py-20">
      <div className="w-4/5 mx-auto">
        {/* Heading */}
        <div className="mb-8">
          <p className="text-base font-figtree font-medium text-white uppercase tracking-wide mb-2">
            AI for All Stages
          </p>
          <h2 className="text-[42px] font-medium font-mackinac text-white">
            Who is Outskill for?
          </h2>
        </div>

        {/* Content Section */}
        <div
          className="relative h-[610px] rounded-xl w-full border border-white/20"
          style={{
            backgroundImage: "url('/homepage/oswd1.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Card 1 */}
          <div className="absolute left-[5%] bottom-16 w-[30%] border-l border-b border-gray-700 p-6">
            <h3 className="text-[32px] font-medium text-white font-mackinac">
              1-3 Yrs
            </h3>
            <p className="text-base font-medium text-white mt-1 font-figtree">
              of Experience
            </p>
            <p className="text-base font-normal text-gray-300 mt-4 font-figtree">
              Stand out early by leveraging AI as your competitive edge.
            </p>
          </div>

          {/* Card 2 */}
          <div className="absolute left-1/2 bottom-16 transform -translate-x-1/2 w-[30%] border-l border-r border-b border-gray-700 p-6">
            <h3 className="text-[32px] font-medium text-white font-mackinac">
              3-9 Yrs
            </h3>
            <p className="text-base font-medium text-white mt-1 font-figtree">
              of Experience
            </p>
            <p className="text-base text-gray-300 mt-4 font-figtree font-normal">
              Lead AI-driven projects and deliver impactful solutions.
            </p>
          </div>

          {/* Card 3 */}
          <div className="absolute right-[5%] bottom-16 w-[30%] border-r border-b border-gray-700 p-6">
            <h3 className="text-[32px] font-medium text-white font-mackinac ">
              10+ Yrs
            </h3>
            <p className="text-base text-white mt-1 font-figtree font-medium">
              of Experience
            </p>
            <p className="text-base text-gray-300 mt-4 font-figtree font-normal">
              Manage AI teams and drive organizational transformation.
            </p>
          </div>

          {/* Number Indicators */}
       
        </div>
      </div>
    </div>
  );
};

export default Who;
