import { useContext, useState, useEffect } from "react";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { trackCTAClick } from "../../../utils/analytics";
import DateTimeDisplay from "./Dates";
import { getISTTime } from "../../../utils/time";

const MasterHeroRef = () => {
  const { currency } = useContext(CurrencyContext);

  const [pricingData, setPricingData] = useState({
    INR: {
      link: "https://applications.outskill.com/1426/14279",
    },
    USD: {
      link: "https://applications.growthschool.io/1426/14774",
    },
  });

  useEffect(() => {
    // Check if URL contains "mastermind-referral-v2-utk"
    if (window.location.href.includes("mastermind-referral-v2-utk")) {
      setPricingData({
        INR: {
          link: "https://applications.growthschool.io/1426/15038",
        },
        USD: {
          link: "https://applications.growthschool.io/1426/15038",
        },
      });
    }
  }, []);

  const [finalLink, setFinalLink] = useState("");

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);

    // Get the flyy_utm_referrer parameter
    const flyyUtmReferrer = urlParams.get("flyy_utm_referrer");

    // Get the base link based on currency
    let baseLink = pricingData[currency].link;

    // If flyy_utm_referrer exists, append it to the link
    if (flyyUtmReferrer) {
      const separator = baseLink.includes("?") ? "&" : "?";
      baseLink = `${baseLink}${separator}flyy_utm_referrer=${encodeURIComponent(
        flyyUtmReferrer
      )}`;
    }

    setFinalLink(baseLink);
  }, [currency, pricingData]);

  const handleCtaClick = (e) => {
    const buttonText = e.currentTarget.innerText.trim();
    trackCTAClick(e, "buy_now", {
      timestamp: getISTTime(),
    });
  };

  return (
    <div
      className="w-full bg-cover bg-center py-24 md:pt-36 bg-[#121212]"
      //   style={{
      //     backgroundImage: "url('/dot.png')",
      //     backgroundSize: "cover",
      //     backgroundPosition: "center",
      //   }}
    >
      <div className="w-[90%] md:w-4/5 h-[700px] md:h-auto mx-auto bg-cover bg:white bg-center bg-[url('https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/masterherom.webp')] md:bg-[url('https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/masterhero.webp')] rounded-xl border border-white/40 p-4 md:p-8">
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
              href={finalLink}
              onClick={handleCtaClick}
              className="bg-[#B8EF43] flex items-center justify-center hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-full md:w-[80%] rounded-lg  transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base"
            >
              Register Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MasterHeroRef;
