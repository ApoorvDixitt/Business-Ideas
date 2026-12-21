import BusinessBrands from "./Brands";
import BusinessPopup from "../../BusinessPopup";
import { useState } from "react";
import { trackCTAClick } from "../../../utils/analytics";
import { getISTTime } from "../../../utils/time";

const Business = () => {

  const pointers = [
    {
      icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osbn1.svg",
      title: "Self-paced video content",
      description:
        "Master new skills on your schedule with our flexible, self-paced video content.",
    },
    {
      icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osbn2.svg",
      title: "Office hours with Mentors for clearing blockers",
      description:
        "Overcome challenges fast with dedicated mentor office hours.",
    },
    {
      icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osbn3.svg",
      title: "Project driven approach to achieve outcomes",
      description:
        "Gain practical skills through our project-driven approach for real results.",
    },
    {
      icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osbn4.svg",
      title: "Access to network of 1000+ learners",
      description:
        "Tap into our vibrant network of learners, enhancing your learning experience.",
    },
  ];

  const [isBusinessPopupOpen, setIsBusinessPopupOpen] = useState(false);

  const openBusinessPopup = () => setIsBusinessPopupOpen(true);
  const closeBusinessPopup = () => setIsBusinessPopupOpen(false);

  return (
    <div className="w-full bg-[#121212] py-10 md:py-20" id="business">
      <div className="w-[90%] md:w-[80%] mx-auto mb-12 md:mb-0">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 md:mb-12">
          <div className="md:w-3/4">
            <p className="text-sm md:text-base font-figtree uppercase font-medium tracking-wide text-white mb-4">
              Skill Up, Scale Up
            </p>
            <h2 className="text-3xl md:text-[42px] font-mackinac text-white font-medium mb-4 ">
              Upskill your Team;
            </h2>
            <h2 className="text-3xl md:text-[42px] font-mackinac text-white font-medium mb-4 md:mb-8 ">
              Upscale your Business
            </h2>
            <p className="text-[#CFCFCFE5]/90 text-sm md:text-base font-figtree font-normal">
              Elevate your team&apos;s skills to fuel efficiency and ongoing
              innovation for sustained business growth.
            </p>
          </div>
          <div className="hidden mt-6 md:mt-0 md:w-1/4 md:flex justify-end">
            <button
              onClick={(e) => {
                const eventMapping = {
                  "Apply Now": "apply_now",
                  "Download Brochure": "download_brochure",
                  "Buy Now": "buy_now",
                  "Upskill Your Team": "upskill_your_team",
                };

                const buttonText = e.currentTarget.innerText.trim();
                const ctaType = eventMapping[buttonText];

                if (ctaType) {
                  trackCTAClick(e, ctaType, {
                    timestamp: getISTTime(),
                  });
                } else {
                  console.warn(`CTA Type not found for: ${buttonText}`);
                }

                openBusinessPopup();
              }}
              className="font-figtree font-medium px-6 py-3 text-sm md:text-base border  text-white rounded-lg border-white/60 hover:bg-black"
            >
              Upskill Your Team
            </button>
          </div>
        </div>

        {/* Section Title Above Cards */}
        <p className="text-base font-figtree font-medium text-white mb-3">
          Why learn with Outskill?
        </p>

        {/* Pointer Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 ">
          {pointers.map((pointer, index) => (
            <div key={index} className="flex items-start gap-4 md:p-4">
              <div className="flex-shrink-0 w-[74px] h-[74px]  flex items-center justify-center">
                <img
                  src={pointer.icon}
                  alt={pointer.title}
                  className="md:w-full md:h-full w-[52px] h-[52px]"
                />
              </div>
              <div>
                <h4 className="text-base font-figtree text-white font-medium mb-2">
                  {pointer.title}
                </h4>
                <p className="text-[#CFCFCFE5]/90 font-figtree font-normal text-sm md:text-base">
                  {pointer.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BusinessBrands />
      <div className=" md:mt-0 w-full flex justify-center">
        <button
          onClick={openBusinessPopup}
          className="w-[90%] block md:hidden text-white font-figtree font-medium px-6 py-3 text-sm md:text-base border border-white/60 rounded-md "
        >
          Upskill Your Team
        </button>
      </div>
      <BusinessPopup
        isOpen={isBusinessPopupOpen}
        onClose={closeBusinessPopup}
      />
    </div>
  );
};

export default Business;
