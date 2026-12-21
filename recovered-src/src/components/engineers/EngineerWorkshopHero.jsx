import { useEffect, useState } from "react";
import Dates from "../mastermind/MasterDates";
import CodingPopup from "./workshop/PopupForm";
import { getUTMParams } from "../../context/UTM";

const EngineerWorkshopHero = () => {
  const [basePaymentLink, setBasePaymentLink] = useState(
    "https://applications.outskill.com/2021/6100"
  );
  const [finalPaymentLink, setFinalPaymentLink] = useState(
    "https://applications.outskill.com/2021/6100"
  );
  const [ctaText, setCtaText] = useState("Grab Your Spot For Free");
  const [hours, setHours] = useState("6 Hours");
  const [heading, setHeading] = useState("2 DAY GEN AI ENGINEERING MASTERY");
  const [sessions, setSessions] = useState("2 LIVE EXPERT SESSIONS");
  const [showPopup, setShowPopup] = useState(false);
  const [isV3, setIsV3] = useState(false);
  const [currentMentors, setCurrentMentors] = useState([
    {
      image: "/sidm.png",
      name: "Sidharth",
      role: "Head of Product",
      rolen: "Outskill",
    },
    {
      image: "/mdil.png",
      name: "KVS Dileep",
      role: "Head of AI Initiatives",
      rolen: "Outskill",
    },
  ]);

  const mentors2 = [
    {
      image: "/sidm.png",
      name: "Sidharth",
      role: "Head of Product",
      rolen: "Outskill",
    },
    {
      image: "/mdil.png",
      name: "KVS Dileep",
      role: "Head of AI Initiatives",
      rolen: "Outskill",
    },
  ];

  const mentors2WithSagar = [
    {
      image: "/sidm.png",
      name: "Sidharth",
      role: "Head of Product",
      rolen: "Outskill",
    },
    {
      image: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ishan.svg",
      name: "Ishan Dutta",
      role: "MLE II @ Ex - NVidia",
      rolen: "Nvidia",
    },
    {
      image: "/mdil.png",
      name: "KVS Dileep",
      role: "Head of AI Initiatives",
      rolen: "Outskill",
    },
  ];

  // Effect to set base payment link based on URL
  useEffect(() => {
    if (typeof window !== "undefined") {
      const currentUrl = window.location.href;

      // Check for engineer-workshop-v3 (no popup, direct link)
      if (currentUrl.includes("engineer-workshop-v3")) {
        setBasePaymentLink("https://applications.outskill.com/2021/14081");
        setCtaText("Grab Your Spot For Free");
        setHours("12 Hours");
        setHeading("2 DAY GEN AI ENGINEERING MASTERMIND");
        setSessions("3 LIVE EXPERT SESSIONS");
        setCurrentMentors(mentors2WithSagar); // Show Sagar for v3
        setIsV3(false); // No popup for v3, direct CTA link
      }
      // Check for engineer-workshop-v2
      else if (currentUrl.includes("engineer-workshop-v2")) {
        setBasePaymentLink("https://applications.growthschool.io/2021/13818");
        setCtaText("Grab Your Spot For Free");
        setHours("6 Hours");
        setHeading("2 DAY GEN AI ENGINEERING MASTERY");
        setSessions("2 LIVE EXPERT SESSIONS");
        setCurrentMentors(mentors2); // Hide Sagar for v2
        setIsV3(false);
      } else if (currentUrl.includes("engineer-workshop-v4")) {
        setBasePaymentLink("https://applications.outskill.com/2021/13586");
        setCtaText("Grab Your Spot For Free");
        setHours("12 Hours");
        setHeading("2 DAY GEN AI ENGINEERING MASTERMIND");
        setSessions("3 LIVE EXPERT SESSIONS");
        setCurrentMentors(mentors2WithSagar);
        setIsV3(false);
      } else if (currentUrl.includes("engineer-workshop-v5")) {
        setBasePaymentLink("https://applications.outskill.com/2021/13587");
        setCtaText("Grab Your Spot For Free");
        setHours("12 Hours");
        setHeading("2 DAY GEN AI ENGINEERING MASTERMIND");
        setSessions("3 LIVE EXPERT SESSIONS");
        setCurrentMentors(mentors2WithSagar);
        setIsV3(false);
      } else if (currentUrl.includes("engineer-workshop-gpay")) {
        setBasePaymentLink("https://applications.outskill.com/2021/13586");
        setCtaText("Grab Your Spot For Free");
        setHours("12 Hours");
        setHeading("2 DAY GEN AI ENGINEERING MASTERMIND");
        setSessions("3 LIVE EXPERT SESSIONS");
        setCurrentMentors(mentors2WithSagar);
        setIsV3(true);
      } else if (currentUrl.includes("engineer-workshop-zomato")) {
        setBasePaymentLink("https://applications.outskill.com/2021/16226");
        setCtaText("Grab Your Spot For Free");
        setHours("12 Hours");
        setHeading("2 DAY GEN AI ENGINEERING MASTERMIND");
        setSessions("3 LIVE EXPERT SESSIONS");
        setCurrentMentors(mentors2WithSagar); // Show Sagar for v3
        setIsV3(true); // Set v3 flag
      } else if (currentUrl.includes("engineer-workshop-swiggy")) {
        setBasePaymentLink("https://applications.outskill.com/2021/16226");
        setCtaText("Grab Your Spot For Free");
        setHours("12 Hours");
        setHeading("2 DAY GEN AI ENGINEERING MASTERMIND");
        setSessions("3 LIVE EXPERT SESSIONS");
        setCurrentMentors(mentors2WithSagar); // Show Sagar for v3
        setIsV3(true); // Set v3 flag
      } else if (currentUrl.includes("engineer-workshop-zepto")) {
        setBasePaymentLink("https://applications.outskill.com/2021/16226");
        setCtaText("Grab Your Spot For Free");
        setHours("12 Hours");
        setHeading("2 DAY GEN AI ENGINEERING MASTERMIND");
        setSessions("3 LIVE EXPERT SESSIONS");
        setCurrentMentors(mentors2WithSagar); // Show Sagar for v3
        setIsV3(true); // Set v3 flag
      } else if (currentUrl.includes("engineer-workshop-blinkit")) {
        setBasePaymentLink("https://applications.outskill.com/2021/16361");
        setCtaText("Grab Your Spot For Free");
        setHours("12 Hours");
        setHeading("2 DAY GEN AI ENGINEERING MASTERMIND");
        setSessions("3 LIVE EXPERT SESSIONS");
        setCurrentMentors(mentors2WithSagar); // Show Sagar for v3
        setIsV3(true); // Set v3 flag
      } else if (currentUrl.includes("engineer-workshop-usa")) {
        setBasePaymentLink("https://applications.outskill.com/2021/17414"); // Default to coder link
        setCtaText("Grab Your Spot For Free");
        setHours("12 Hours");
        setHeading("2 DAY GEN AI ENGINEERING MASTERMIND");
        setSessions("3 LIVE EXPERT SESSIONS");
        setCurrentMentors(mentors2WithSagar);
        setIsV3(true); // Set v3 flag to trigger popup
      } else if (currentUrl.includes("engineer-workshop-uk")) {
        setBasePaymentLink("https://applications.outskill.com/2021/17513"); // Default to coder link
        setCtaText("Grab Your Spot For Free");
        setHours("12 Hours");
        setHeading("2 DAY GEN AI ENGINEERING MASTERMIND");
        setSessions("3 LIVE EXPERT SESSIONS");
        setCurrentMentors(mentors2WithSagar);
        setIsV3(true); // Set v3 flag to trigger popup
      } else if (currentUrl.includes("engineer-workshop-quora")) {
        setBasePaymentLink("https://applications.growthschool.io/2021/17711"); // Default to coder link
        setCtaText("Grab Your Spot For Free");
        setHours("12 Hours");
        setHeading("2 DAY GEN AI ENGINEERING MASTERMIND");
        setSessions("3 LIVE EXPERT SESSIONS");
        setCurrentMentors(mentors2WithSagar);
        setIsV3(true); // Set v3 flag to trigger popup
      }

      // Default case
      else {
        setBasePaymentLink("https://applications.outskill.com/2021/6100");
        setHours("6 Hours");
        setHeading("2 DAY GEN AI ENGINEERING MASTERY");
        setSessions("2 LIVE EXPERT SESSIONS");
        setCurrentMentors(mentors2);
        setIsV3(false);
      }
    }
  }, []);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const flyyUtmReferrer = urlParams.get("flyy_utm_referrer");
    const utmParams = getUTMParams();

    let finalLink = basePaymentLink;

    if (utmParams) {
      finalLink += (basePaymentLink.includes("?") ? "&" : "?") + utmParams.substring(1);
    }

    if (flyyUtmReferrer) {
      const separator = finalLink.includes("?") ? "&" : "?";
      finalLink += `${separator}flyy_utm_referrer=${encodeURIComponent(flyyUtmReferrer)}`;
    }

    setFinalPaymentLink(finalLink);
  }, [basePaymentLink]);

  const handleCtaClick = (e) => {
    if (isV3) {
      e.preventDefault();
      setShowPopup(true);
    }
  };

  return (
    <>
      <div
        className="w-full bg-cover bg-center py-10 flex justify-center items-center"
        style={{
          backgroundImage: "url('/dot.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="w-[90%] md:w-4/5 mx-auto bg-cover bg-white bg-center bg-[url('/ctherom.webp')] md:bg-[url('/newhero.svg')] border border-[#041B014D] md:p-8">
          <div className="flex items-center justify-center md:mb-8 mb-4 pt-4">
            <img
              src="/oll.png"
              alt="Outskill Logo"
              className="md:h-[42px] md:w-[170px] w-[115px] h-[30px]"
            />
          </div>
          <div className="flex flex-col items-center text-center py-5">
            <div className="text-black bg-[#EEFE05] text-sm font-figtree font-normal mb-4 p-2 border border-[#07090166]">
              {hours} ◆ {sessions}
            </div>
            <h1 className="text-3xl md:text-[34px] font-medium mb-4 font-mackinac">
              {heading}
            </h1>
            <p className="text-gray-700 text-14 md:text-[26px] w-[80%] mb-4 font-figtree font-normal">
              Master Gen AI in <span className="font-semibold">{hours}</span>,
              from API Integration to Building Gen AI Agents. Boost your
              engineering skills with hands-on learning, whether you&apos;re a
              beginner or already working with Gen AI.
            </p>
            <div className="text-black bg-[#EEFE05] text-sm font-figtree font-normal mb-4 p-2 border border-[#07090166]">
              For Active Coders & Tech Leaders
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm mb-6 md:w-[90%] w-[100%]">
              <Dates />
            </div>

            <div className="font-figtree font-medium mb-4 md:text-xl">
              Mentors
            </div>

            {/* Replace the grid layout div with this scrollable container */}
            <div className="w-full overflow-x-auto pb-4 md:pb-0">
              <div className="flex md:flex-wrap md:justify-center gap-4 md:gap-6 min-w-max md:min-w-0">
                {currentMentors.map((mentor, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center w-[150px] md:w-auto text-center"
                  >
                    <img
                      src={mentor.image}
                      alt={mentor.name}
                      className="w-20 h-20 md:w-24 md:h-24"
                    />
                    <div className="mt-2">
                      <p className="font-figtree font-medium">{mentor.name}</p>
                      <p className="text-gray-600 text-sm font-figtree font-normal">
                        {mentor.role}
                      </p>
                      <p className="text-gray-600 text-sm font-figtree font-normal">
                        {mentor.rolen}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={finalPaymentLink}
              onClick={handleCtaClick}
              className="mt-6 bg-[#F1FE06] text-black px-6 py-3 border border-[#07090166] font-figtree font-normal w-[80%] md:w-[60%] text-center"
            >
              {ctaText}
            </a>
          </div>
        </div>
      </div>

      {showPopup && isV3 && <CodingPopup />}
    </>
  );
};

export default EngineerWorkshopHero;
