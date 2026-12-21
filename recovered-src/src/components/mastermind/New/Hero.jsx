import { useContext, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { trackCTAClick } from "../../../utils/analytics";
import DateTimeDisplay from "./Dates";
import { getRollingFridaySaturday, formatEventDay } from "../../../utils/dates";
import { getISTTime } from "../../../utils/time";
import { appendUTMToExternalLink } from "../../../context/UTM";

const SPECIAL_SLUG = "2-day-ai-engineering-mastermind";
const DARK_UK_SLUG = "mastermind-dark-uk";
const DARK_UK_FORM = "https://applications.growthschool.io/1426/19365";
const BOOTCAMP_3DAY_SLUG = "3-day-generative-ai-bootcamp";

const MasterHero = () => {
  const { pathname } = useLocation();
  const isDarkUkRoute = pathname === "/mastermind-dark-uk";
  const { currency } = useContext(CurrencyContext);
  const [currentSlug, setCurrentSlug] = useState("");

  useEffect(() => {
    const slug = pathname.split("/").filter(Boolean).pop() || "";
    setCurrentSlug(slug);
  }, [pathname]);

  // Default mastermind links (unchanged)
  const defaultPricing = {
    INR: {
      price: "₹4,999",
      strikePrice: "₹24,999",
      link: "https://applications.outskill.com/1426/16721",
    },
    USD: {
      price: "$395",
      strikePrice: "$1,499",
      link: "https://applications.outskill.com/1426/16820",
    },
  };

  // NEW: engineering mastermind links (🔁 replace with real URLs)
  const engineeringPricing = {
    INR: {
      price: defaultPricing.INR.price,
      strikePrice: defaultPricing.INR.strikePrice,
      link: "https://applications.outskill.com/2021/16754",
    },
    USD: {
      price: defaultPricing.USD.price,
      strikePrice: defaultPricing.USD.strikePrice,
      link: "https://applications.outskill.com/2021/16755",
    },
  };

  const isEngineering = currentSlug === SPECIAL_SLUG;
  const isDarkUk = currentSlug === DARK_UK_SLUG;
  const is3DayBootcamp = currentSlug === BOOTCAMP_3DAY_SLUG;

  const bootcamp3DayPricing = {
    INR: { price: "₹9,999", strikePrice: "", link: "https://payments.outskill.com/pay/f2423142-4aa4-4c01-9b6b-cefa57d06eee/INR" },
    USD: { price: "$999", strikePrice: "", link: "https://payments.outskill.com/pay/00c0b432-e1a2-4e92-87dc-328923f776f1/USD" },
  };

  const { price, strikePrice } = is3DayBootcamp
    ? bootcamp3DayPricing[currency]
    : (isEngineering ? engineeringPricing : defaultPricing)[currency];
  const paymentLink = isDarkUk
    ? DARK_UK_FORM
    : is3DayBootcamp
      ? bootcamp3DayPricing[currency].link
      : (isEngineering ? engineeringPricing : defaultPricing)[currency].link;

  // Append UTM parameters to the payment link
  const paymentLinkWithUTM = appendUTMToExternalLink(paymentLink);

  // === Dates & times ===
  // Use the rolling utility to respect your Friday 5 PM and 11 PM cutoffs.
  const { friday, saturday } = useMemo(() => getRollingFridaySaturday(), []);
  const fridayLabel = formatEventDay(friday, 10, 19);
  const saturdayLabel = formatEventDay(saturday, 10, 19);

  // If you only want FRIDAY visible for the engineering page, use fridayLabel below.
  // If both days should show, render both lines.

  // Header/Badge/Subheading overrides
  const badgeText = is3DayBootcamp
    ? "3 days ◆ 20 hours live ◆ 7 sessions"
    : isEngineering
      ? "12 Hours ◆ 3 LIVE EXPERT SESSIONS"
      : isDarkUkRoute
        ? "1 WEEKEND ◆ 4 LIVE EXPERT SESSIONS"
        : "1 WEEKEND ◆ 5 EXPERT SESSIONS";

  const heading = is3DayBootcamp
    ? "Stop Learning About AI.\nStart Shipping With It."
    : isEngineering
      ? "While you're reading this, an engineer just shipped your afternoon's work."
      : "2 Day AI Mastermind";

  const subheading = is3DayBootcamp
    ? "Twenty hours live with seven practitioners. You walk out with a deployed web app, an autonomous agent, an AI assistant trained on your own documents and an HD ad film. All built by you."
    : isEngineering
      ? "Join the free 2-day AI Engineering Mastermind. Two days to close the gap."
      : "Build your own AI-driven apps, create stunning visuals, and Automate Workflows. Unlock the power of Prompt Engineering, Diffusion models, and Custom GPTs";

  // Backgrounds
  const mobileBg = is3DayBootcamp
    ? "bg-[url('/bootcamp/nbhm.webp')]"
    : isEngineering
      ? "bg-[url('/mastermind/engmm.webp')]"
      : "bg-[url('/mastermind/masterherom.webp')]";

  const desktopBg = is3DayBootcamp
    ? "md:bg-[url('/bootcamp/nbhd.webp')]"
    : isEngineering
      ? "md:bg-[url('/mastermind/engmd.webp')]"
      : "md:bg-[url('/mastermind/masterhero.webp')]";

  const heroOuterPadding = isDarkUkRoute
    ? "pt-6 pb-10 md:pb-24 md:pt-10"
    : is3DayBootcamp
      ? "pt-20 pb-8 md:py-24 md:pt-36"
      : "pt-20 pb-0 md:py-24 md:pt-36";

  return (
   <div
     className={`w-full bg-cover bg-center font-fira-sans bg-[#08090A]${is3DayBootcamp ? " md:bg-[url('/bootcamp/bootmainbg.webp')]" : isEngineering ? " md:bg-[url('/mastermind/engmbg.webp')]" : ""}`}
   >
     {/* 153px OUTER WRAPPER WITH BORDERS */}
     <div
       className={`w-[90%] md:w-auto mx-auto md:mx-[153px] ${heroOuterPadding}`}
       style={{
         borderLeft: "1px solid rgba(255,255,255,0.20)",
         borderRight: "1px solid rgba(255,255,255,0.20)",
       }}
     >
       {/* 60px INNER GAP */}
       <div className="md:px-[60px]">
         {/* YOUR ORIGINAL HERO CONTAINER — UNCHANGED */}
         <div
           className={`w-full h-[770px] md:h-auto bg-cover bg-center overflow-hidden ${mobileBg} ${desktopBg} rounded-[2px] md:border md:border-white/20 px-7 pt-10 pb-4 md:p-8`}
         >
           <div className="flex flex-col md:flex-row items-center justify-between md:h-[450px]">
             <div className="md:w-1/2 text-left flex flex-col items-start ">
               <div className={`text-black bg-[#FFFFFF]/70 text-sm font-normal mb-4 p-2 rounded-[2px]${is3DayBootcamp ? " hidden md:flex" : ""}${isEngineering ? " hidden" : ""}`}>
                 {badgeText}
               </div>

               <h1 className="font-medium mb-4  text-white text-[26px] md:text-4xl whitespace-pre-line">
                 {heading}
               </h1>

               <p className="text-[#FFFFFF80] text-sm md:text-lg mb-4  font-normal">
                 {subheading}
               </p>

               <DateTimeDisplay />

               <a
                 href={paymentLinkWithUTM}
                 onClick={(e) => {
                   trackCTAClick(e, "buy_now", {
                     page: window.location.pathname,
                     timestamp: getISTTime(),
                   });
                 }}
                 className="bg-[#B8EF43] flex items-center justify-center hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-full md:w-[80%] rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base"
               >
                 {is3DayBootcamp ? `Enrol — ${price}` : "Register Now"}
               </a>
             </div>
           </div>
         </div>
       </div>
     </div>
   </div>
 );
};

export default MasterHero;
