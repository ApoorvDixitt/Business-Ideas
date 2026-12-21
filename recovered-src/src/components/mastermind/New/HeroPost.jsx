import { useEffect, useState } from "react";
import { trackCTAClick } from "../../../utils/analytics";
import DateTimeDisplay from "./Dates";
import { getISTTime } from "../../../utils/time";

const MasterHeroPost = () => {
  const [currentSlug, setCurrentSlug] = useState("");

  // Extract slug from URL
  useEffect(() => {
    const pathname = window.location.pathname;
    const slug = pathname.split("/").pop(); // Gets the last segment of the URL
    setCurrentSlug(slug || "");
  }, []);

  const linkData = {
    "mastermind-ind": "https://applications.growthschool.io/1426/11078",
    "mastermind-usd":
      "https://payments.outskill.com/pay/804/e0e5b5d7-bef2-45c5-a139-586436f7d35c/USD",
  };

  // Determine registration link based on slug
  const getRegistrationLink = () => {
    return linkData[currentSlug] || linkData["mastermind-ind"]; // Default fallback
  };

  const registrationLink = getRegistrationLink();

  return (
    <div className="w-full bg-cover bg-center py-24 md:pt-36 bg-[#121212]">
      <div className="w-[90%] md:w-4/5 h-[700px] md:h-auto mx-auto bg-cover bg-white bg-center bg-[url('/mastermind/masterherom.webp')] md:bg-[url('/mastermind/masterhero.webp')] rounded-xl border border-white/40 p-4 md:p-8">
        <div className="flex flex-col md:flex-row items-center justify-between md:h-[400px]">
          {/* Left Section */}
          <div className="md:w-1/2 text-left flex flex-col items-start ">
            <div className="text-black bg-[#FFFFFF]/70 text-sm font-figtree font-normal mb-4 p-2 rounded-md">
              1 WEEKEND ◆ 5 EXPERT SESSIONS
            </div>
            <h1 className="text-3xl md:text-4xl font-medium mb-4 font-mackinac text-white">
              2 Day AI Mastermind
            </h1>
            <p className="text-white text-14 md:text-lg mb-4 font-figtree font-normal">
              Build your own AI-driven apps, create stunning visuals, and
              Automate Workflows. Unlock the power of Prompt Engineering,
              Diffusion models, and Custom GPTs
            </p>

            <DateTimeDisplay programId="4" />

            <a
              href={registrationLink}
              onClick={(e) => {
                trackCTAClick(e, "register_now", {
                  timestamp: getISTTime(),
                });
              }}
              className="bg-[#B8EF43] flex items-center justify-center hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-full md:w-[80%] rounded-lg transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base"
            >
              Register Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MasterHeroPost;
