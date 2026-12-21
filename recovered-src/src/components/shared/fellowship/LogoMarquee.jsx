const LogoMarquee = () => {
  const logos = [
    "/aigf/osb1.svg",
    "/aigf/osb2.svg",
    "/aigf/osb3.svg",
    "/aigf/osb4.svg",
    "/aigf/osb5.svg",
    "/aigf/osb6.svg",
    "/aigf/osb7.svg",
    "/aigf/osb8.svg",
    "/aigf/osb9.svg",
    "/aigf/osb10.svg",
    "/aigf/osb11.svg",
    "/aigf/osb12.svg",
    "/aigf/osb13.svg",
    "/aigf/osb14.svg",
    "/aigf/osb15.svg",
    "/aigf/osb16.svg",
    "/aigf/osb17.svg",
    "/aigf/osb18.svg",
    "/aigf/osb19.svg",
    "/aigf/osb20.webp",
  ];

  return (
    <div className="w-full bg-[#121212] py-8 md:py-12 overflow-hidden border-t border-white/10">
      <h2 className="text-[16px] text-white md:text-[28px] md:mt-12 font-mackinac font-medium leading-tight text-center mb-8">
        Our alumni work at top companies like:
      </h2>
      <div className="relative w-full overflow-hidden">
        <div className="flex animate-marquee">
          {/* First set of logos */}
          {logos.map((logo, idx) => (
            <div
              key={`first-${idx}`}
              className="flex-shrink-0 w-[140px] md:w-[160px] h-[70px] md:h-[80px] mx-3 md:mx-4 flex items-center justify-center"
            >
              <img
                src={logo}
                alt={`Logo ${idx + 1}`}
                className="w-full h-full object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {logos.map((logo, idx) => (
            <div
              key={`second-${idx}`}
              className="flex-shrink-0 w-[140px] md:w-[180px] h-[70px] md:h-[90px] mx-3 md:mx-4 flex items-center justify-center"
            >
              <img
                src={logo}
                alt={`Logo ${idx + 1}`}
                className="w-full h-full object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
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

export default LogoMarquee;
