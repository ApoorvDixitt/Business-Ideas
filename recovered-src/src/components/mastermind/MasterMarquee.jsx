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
    <div className="w-full py-10 sm:py-20">
      <div
        className="w-full md:w-4/5 mx-auto bg-cover bg-center py-10"
        style={{ backgroundImage: "url('/mback.svg')" }}
      >
        <p className="font-figtree font-medium text-base mb-1 text-gray-300 px-4 md:px-8">
          DON&apos;T MISS OUT
        </p>
        <h2 className="text-[24px] md:text-[36px] font-medium font-mackinac text-white mb-6 md:mb-12 px-4 md:px-8">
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
                  className="w-[395px] h-[115px] md:w-[574px] md:h-[167px] object-cover border-2 border-white rounded-md"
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
                  className="w-[395px] h-[115px] md:w-[574px] md:h-[167px] object-cover border-2 border-white rounded-md"
                />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
};

export default MasterMarquee;
