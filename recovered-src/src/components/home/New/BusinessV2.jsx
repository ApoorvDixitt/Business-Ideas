import BusinessBrands from "./Brands";
import { useLocation, useNavigate } from "react-router-dom";
import { trackCTAClick } from "../../../utils/analytics";
import { getISTTime } from "../../../utils/time";

const Business = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isBusinessRoute = pathname === "/business";

  const goToB2B = (e) => {
    trackCTAClick(e, "upskill_your_team", { timestamp: getISTTime() });
    navigate("/b2b");
  };
  const pointers = [
    {
      icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osbn1.svg",
      title: "AI-First Transformation for Every Role",
      description:
        "Future-proof your Engineering, Marketing, leadership, & business teams with cutting-edge AI skills.",
    },
    {
      icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osbn2.svg",
      title: "Customization That Fits Your Organization",
      description:
        "AI training built to your specifications, combining online and offline learning to meet your unique organization's goals.",
    },
    {
      icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osbn3.svg",
      title: "Train with the Top 1% of AI Practitioners",
      description:
        "Your team learns directly from leading practitioners - AI pioneers who deliver actionable insights and real results.",
    },
    {
      icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osbn4.svg",
      title: "Your Trusted L&D Partner",
      description:
        "We support your Learning & Development as an extension of your team or a full outsourced partner.",
    },
  ];

  return (
    <div
      className="w-full bg-[#08090A] font-fira-sans"
      id="business"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.15)",
        borderBottom: "1px solid rgba(255,255,255,0.15)",
      }}
    >
      {/* Vertical content rails */}
      <div
        className="gutter-x"
        style={{
          borderLeft: "1px solid rgba(255,255,255,0.15)",
          borderRight: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        {/* Inner content spacing */}
        <div className="px-4 md:px-[60px] py-14 md:py-20">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row items-center justify-between mb-8 md:mb-12">
            <div className="md:w-3/4">
              <p className="text-[16px] tracking-[1.75px] leading-[160%] font-normal uppercase text-white mb-4">
                Skill Up, Scale Up
              </p>
              <h2 className="text-[30px] md:text-[38px] leading-[120%] font-medium text-white mb-2">
                Upskill your Team;
              </h2>
              <h2 className="text-[30px] md:text-[38px] leading-[120%] font-medium text-white mb-4 md:mb-8">
                Upscale your Business
              </h2>
              <p className="text-[#CFCFCFE5]/90 text-sm md:text-base">
                Empower your team to master AI, unlock productivity, and drive
                continuous innovation that propels sustained business growth.
              </p>

              {isBusinessRoute && (
                <div className="mt-6 flex md:hidden w-full">
                  <button
                    onClick={goToB2B}
                    className="w-full px-6 py-3 text-black border bg-[#b8ef43] border-white/30 rounded-[2px]"
                  >
                    Get Started
                  </button>
                </div>
              )}
            </div>

            <div className="hidden md:flex md:w-1/4 justify-end">
              <button
                onClick={goToB2B}
                className="px-6 py-3 text-black border bg-[#b8ef43] border-white/30 rounded-[2px] hover:bg-white hover:text-black transition"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* Section Label */}
          <p className="text-base font-medium text-white mb-6">
            Why learn with Outskill?
          </p>

          {/* Pointer Cards - icon and text aligned on same line */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {pointers.map((pointer, index) => (
              <div key={index} className="flex items-start gap-4 md:p-4">
                <div className="w-[52px] h-[52px] min-w-[52px] flex-shrink-0 flex items-center justify-center bg-white/10 rounded-lg">
                  <img
                    src={pointer.icon}
                    alt={pointer.title}
                    className="w-[52px] h-[52px] md:w-12 md:h-12 object-contain grayscale rounded-none"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white text-base font-medium mb-2 leading-tight">
                    {pointer.title}
                  </h3>
                  <p className="text-[#CFCFCFE5]/90 text-[14px] md:text-base leading-snug">
                    {pointer.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Brands inside same frame */}
          <div className="mt-14">
            <BusinessBrands />
          </div>

          {/* Mobile CTA */}
          <div className={`mt-10 flex justify-center md:hidden ${isBusinessRoute ? "hidden" : ""}`}>
            <button
              onClick={goToB2B}
              className="w-full text-black border bg-[#b8ef43] border-white/60 rounded-[2px] px-6 py-3"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Business;
