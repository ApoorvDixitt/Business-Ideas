import PropTypes from "prop-types";

const ToolsMarquee = ({ programType = "aigf" }) => {
    const config = {
      aigf: {
        tools: [
          "/tools/aigft1.png",
          "/tools/aigft2.png",
          "/tools/aigft3.png",
          "/tools/aigft4.avif",
          "/tools/aigft5.png",
          "/tools/aigft6.png",
          "/tools/aigft7.png",
          "/tools/aigft8.svg",
          "/tools/aigft9.png",
          "/tools/aigft10.png",
          "/tools/aigft11.avif",
          "/tools/aigft13.png",
          "/tools/aigft14.png",
          "/tools/aigft15.png",
          "/tools/aigft16.jpg",
          "/tools/aigft17.jpeg",
          "/tools/aigft18.png",
          "/tools/aigft19.png",
          "/tools/aigft20.svg",
          "/tools/aigft21.png",
          "/tools/aigft23.png",
        ],
      },
      aief: {
        tools: [
          "/tools/gef1.png",
          "/tools/gef2.png",
          "/tools/gef3.png",
          "/tools/gef4.png",
          "/tools/gef5.svg",
          "/tools/gef6.png",
          "/tools/gef7.webp",
          "/tools/aigft5.png",
          "/s2.svg",
          "/tools/gef8.png",
          "/tools/gef9.svg",
          "/tools/gef10.png",
          "/tools/gef11.png",
          "/tools/gef12.png",
          "/gef22.png",
          "/tools/gef13.png",
          "/tools/gef14.webp",
          "/tools/gef15.png",
          "/tools/gef16.png",
          "/tools/gef20.svg",
          "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/lang.png",
          "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/crew.png",
          "/gith.png",
          "/tools/coker.png",
        ],
      },
    };
  
    const currentConfig = config[programType];
  
    return (
      <div className="w-full bg-[#121212] pb-10 md:pb-10 overflow-hidden">
        <div className="w-full px-4 md:px-0 md:max-w-[80%] mx-auto mb-8">
          <h2 className="text-[28px] text-white md:text-[42px] font-mackinac font-medium leading-tight text-center">
            Tools You&apos;ll Master
          </h2>
        </div>
  
        {/* Infinite Marquee Container */}
        <div className="relative w-full overflow-hidden">
          <div className="flex animate-marquee">
            {/* First set of tools */}
            {currentConfig.tools.map((tool, idx) => (
              <div
                key={`first-${idx}`}
                className="flex-shrink-0 w-[120px] md:w-[150px] h-[50px] md:h-[80px] mx-3 md:mx-4 bg-white rounded-lg p-3 md:p-4 flex items-center justify-center overflow-hidden"
              >
                <img
                  src={tool}
                  alt={`Tool ${idx + 1}`}
                  className="w-full h-full max-w-full max-h-full object-contain"
                />
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {currentConfig.tools.map((tool, idx) => (
              <div
                key={`second-${idx}`}
                className="flex-shrink-0 w-[120px] md:w-[150px] h-[50px] md:h-[80px] mx-3 md:mx-4 bg-white rounded-lg p-3 md:p-4 flex items-center justify-center overflow-hidden"
              >
                <img
                  src={tool}
                  alt={`Tool ${idx + 1}`}
                  className="w-full h-full max-w-full max-h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
  
        <style>{`
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          .animate-marquee {
            animation: marquee 15s linear infinite;
          }
          @media (min-width: 768px) {
            .animate-marquee {
              animation: marquee 40s linear infinite;
            }
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        `}</style>
      </div>
    );
  };
  
ToolsMarquee.propTypes = {
  programType: PropTypes.string,
};

export default ToolsMarquee;
  