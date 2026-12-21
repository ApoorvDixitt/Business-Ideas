import Marquee from "react-fast-marquee";

const MasterMarquee = () => {
  const imagesRow1 = [
    "/aima2.png",
    "/aima3.png",
    "/aima4.png",
    "/aima5.png",
    "/aima6.png",
  ];

  const imagesRow2 = [
    "/aima6.png",
    "/aima5.png",
    "/aima4.png",
    "/aima3.png",
    "/aima2.png",
  ];

  return (
    <div
      className="w-full bg-white font-fira-sans"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.20)",
        borderBottom: "1px solid rgba(255,255,255,0.20)",
      }}
    >
      {/* 153px CONTAINER WITH LEFT & RIGHT BORDERS */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px] py-10 sm:py-20"
        style={{
          borderLeft: "1px solid #08090A33",
          borderRight: "1px solid #08090A33",
        }}
      >
        {/* 60px INNER GAP */}
        <div className="">
          {/* YOUR ORIGINAL MARQUEE BOX — UNCHANGED */}
          <div className="w-full bg-cover bg-center py-10  ">
            <p className="font-medium text-base mb-1 text-black  md:px-[60px] px-4">
              DON&apos;T MISS OUT
            </p>

            <h2 className="text-[24px] md:text-[36px] font-medium  text-black mb-6 md:mb-12 md:px-[60px] px-4">
              AI will change your career
            </h2>

            {/* Marquee Row 1 */}
            <div className="w-full overflow-hidden mb-8">
              <Marquee gradient={false} direction="left">
                {imagesRow1.map((src, index) => (
                  <div key={index} className="mx-2 md:mx-4">
                    <img
                      src={src}
                      alt={`Participant ${index + 1}`}
                      className="w-[395px] h-[115px] md:w-[574px] md:h-[167px] object-cover border border-black/40 rounded-[2px] "
                    />
                  </div>
                ))}
              </Marquee>
            </div>

            {/* Marquee Row 2 */}
            <div className="w-full overflow-hidden">
              <Marquee gradient={false} direction="right">
                {imagesRow2.map((src, index) => (
                  <div key={index} className="mx-2 md:mx-4">
                    <img
                      src={src}
                      alt={`Participant ${index + 8}`}
                      className="w-[395px] h-[115px] md:w-[574px] md:h-[167px] object-cover border border-black/40 rounded-[2px]  "
                    />
                  </div>
                ))}
              </Marquee>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MasterMarquee;
