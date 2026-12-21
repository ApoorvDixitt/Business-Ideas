const HotstarMarquee = () => {
  const row1Images = [
    "/gpt/o2.webp",
    "/gpt/o3.webp",
    "/gpt/o5.webp",
    "/gpt/o6.webp",
    "/gpt/o8.webp",
    "/gpt/o9.webp",
    "/gpt/o11.webp",
    "/gpt/o14.webp",
    "/gpt/o15.webp",
    "/gpt/o17.webp",
    "/gpt/o18.webp",
    "/gpt/o1.webp",
    "/gpt/o7.webp",
    "/gpt/o12.webp",
    "/gpt/o16.webp",
    "/gpt/o4.webp",
    "/gpt/o10.webp",
    "/gpt/o13.webp",
  ];

  const row2Images = [
    "/gpt/o24.webp",
    "/gpt/o19.webp",
    "/gpt/o20.webp",
    "/gpt/o31.webp",
    "/gpt/o23.webp",
    "/gpt/o29.webp",
    "/gpt/o27.webp",
    "/gpt/o28.webp",
    "/gpt/o22.webp",
    "/gpt/o32.webp",
    "/gpt/o33.webp",
    "/gpt/o21.webp",
    "/gpt/o25.webp",
    "/gpt/o26.webp",
    "/gpt/o30.webp",
  ];

  const doubledRow1Images = [...row1Images, ...row1Images];
  const doubledRow2Images = [...row2Images, ...row2Images];

  const headingText =
    "Join 10 Million+ AI enthusiasts and supercharge your skills.";

  return (
    <>
      <div
        className="w-full bg-[#08090A] text-white font-fira-sans"
        style={{
          borderTop: "1px solid rgba(255, 255, 255, 0.20)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        {/* Content Container with borders */}
        <div
          className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
          style={{
            borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
            borderRight: "1px solid rgba(255, 255, 255, 0.20)",
          }}
        >
          {/* Heading Section with standard padding */}
          <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px] py-16">
            <div className="flex justify-center mb-">
              <h2 className="font-fira-sans text-[30px] md:text-[38px] font-medium text-left leading-[120%]  text-white md:w-full">
                {headingText.split("10 Million+")[0]}
                <span className="bg-[#000203] text-white px-1">
                  10 Million+
                </span>
                {headingText.split("10 Million+")[1]}
              </h2>
            </div>
          </div>

          {/* First row - moving left - extends border to border */}
          <div className="relative overflow-hidden w-full">
            <div className="marquee-left">
              {doubledRow1Images.map((image, index) => (
                <div key={index} className="image-container">
                  <img
                    src={image}
                    alt={`mentor-${index}`}
                    className="w-full h-[140px] object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Second row - moving right - extends border to border */}
          <div className="relative overflow-hidden w-full mt-6 mb-16">
            <div className="marquee-right">
              {doubledRow2Images.map((image, index) => (
                <div key={index} className="image-container">
                  <img
                    src={image}
                    alt={`mentor-${index}`}
                    className="w-full h-[140px] object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HotstarMarquee;
