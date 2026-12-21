import { useEffect, useState } from "react";
import { getUTMParams } from "../../context/UTM";
import CodingPopup from "../engineers/workshop/PopupForm";

const MasterStickyAds = () => {
  const [paymentLinkWithUTM, setPaymentLinkWithUTM] = useState("");
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes in seconds
  const [showPopup, setShowPopup] = useState(false);
  const [isV3, setIsV3] = useState(false);
  const [isV6, setIsV6] = useState(false);
  const [isV7, setIsV7] = useState(false);
  const [isV8, setIsV8] = useState(false);
  const [isV9, setIsV9] = useState(false);
  const [isV10, setIsV10] = useState(false);
  const [isUSA, setIsUSA] = useState(false);
  const [isUK, setIsUK] = useState(false);
  const [isQuora, setIsQuora] = useState(false);

  // Check if the current URL contains specific keywords
  const isUSD =
    typeof window !== "undefined" &&
    window.location.href.includes("mastermind-usd");
  const isFree =
    typeof window !== "undefined" &&
    window.location.href.includes("mastermind-free");
  const isMastermindInd =
    typeof window !== "undefined" &&
    window.location.href.includes("mastermind-ind");
  const isEngineerWorkshop =
    typeof window !== "undefined" &&
    window.location.href.includes("engineer-workshop");
  const isEngineerWorkshopV4 =
    typeof window !== "undefined" &&
    window.location.href.includes("engineer-workshop-v4");
  const isEngineerWorkshopV3 =
    typeof window !== "undefined" &&
    window.location.href.includes("engineer-workshop-v3");
  const isEngineerWorkshopV6 =
    typeof window !== "undefined" &&
    window.location.href.includes("engineer-workshop-gpay");
  const isEngineerWorkshopV7 =
    typeof window !== "undefined" &&
    window.location.href.includes("engineer-workshop-zomato");
  const isEngineerWorkshopV8 =
    typeof window !== "undefined" &&
    window.location.href.includes("engineer-workshop-swiggy");
  const isEngineerWorkshopV9 =
    typeof window !== "undefined" &&
    window.location.href.includes("engineer-workshop-zepto");
  const isEngineerWorkshopV10 =
    typeof window !== "undefined" &&
    window.location.href.includes("engineer-workshop-blinkit");
  const isEngineerWorkshopV5 =
    typeof window !== "undefined" &&
    window.location.href.includes("engineer-workshop-v5");
  const isEngineerWorkshopUSA =
    typeof window !== "undefined" &&
    window.location.href.includes("engineer-workshop-usa");
  const isEngineerWorkshopUK =
    typeof window !== "undefined" &&
    window.location.href.includes("engineer-workshop-uk");
  const isEngineerWorkshopQuora =
    typeof window !== "undefined" &&
    window.location.href.includes("engineer-workshop-quora");

  // Set base payment link based on the URL
  let basePaymentLink = "";
  if (isEngineerWorkshopV3) {
    basePaymentLink = "https://applications.outskill.com/2021/14081";
  } else if (isEngineerWorkshopV4) {
    basePaymentLink = "https://applications.outskill.com/2021/13586";
  } else if (isEngineerWorkshopV5) {
    basePaymentLink = "https://applications.outskill.com/2021/13587";
  } else if (isEngineerWorkshopUSA) {
    basePaymentLink = "https://applications.outskill.com/2021/17414"; // Default to coder link
  } else if (isEngineerWorkshopUK) {
    basePaymentLink = "https://applications.outskill.com/2021/17513"; // Default to coder link
  } else if (isEngineerWorkshopQuora) {
    basePaymentLink = "https://applications.growthschool.io/2021/17711"; // Default to coder link
  } else if (isEngineerWorkshop) {
    basePaymentLink = "https://applications.outskill.com/2021/6100";
  } else if (isUSD) {
    basePaymentLink =
      "https://payments.outskill.com/pay/804/1395c17f-88b4-472f-b559-b933805b22da/USD";
  } else if (isFree) {
    basePaymentLink = "https://applications.outskill.com/1426/5468";
  } else if (isMastermindInd) {
    basePaymentLink = "https://applications.growthschool.io/1426/13157";
  } else {
    basePaymentLink =
      "https://payments.outskill.com/pay/795/8827b562-6196-43dd-a15a-4d0c5b26b87a/INR";
  }

  const handleCtaClick = (e) => {
    if (
      isV3 ||
      isV6 ||
      isV7 ||
      isV8 ||
      isV9 ||
      isV10 ||
      isUSA ||
      isUK ||
      isQuora
    ) {
      e.preventDefault();
      setShowPopup(true);
    }
  };

  useEffect(() => {
    // engineer-workshop-v3: no popup, direct CTA link
    setIsV3(false);
  }, [isEngineerWorkshopV3]);

  useEffect(() => {
    setIsV6(isEngineerWorkshopV6);
  }, [isEngineerWorkshopV6]);

  useEffect(() => {
    setIsV7(isEngineerWorkshopV7);
  }, [isEngineerWorkshopV7]);
  useEffect(() => {
    setIsV8(isEngineerWorkshopV8);
  }, [isEngineerWorkshopV8]);
  useEffect(() => {
    setIsV9(isEngineerWorkshopV9);
  }, [isEngineerWorkshopV9]);
  useEffect(() => {
    setIsV10(isEngineerWorkshopV10);
  }, [isEngineerWorkshopV10]);

  useEffect(() => {
    setIsUSA(isEngineerWorkshopUSA);
  }, [isEngineerWorkshopUSA]);

  useEffect(() => {
    setIsUK(isEngineerWorkshopUK);
  }, [isEngineerWorkshopUK]);

  useEffect(() => {
    setIsQuora(isEngineerWorkshopQuora);
  }, [isEngineerWorkshopQuora]);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const flyyUtmReferrer = urlParams.get("flyy_utm_referrer");

    const utmParams = getUTMParams();
    let fullPaymentLink = basePaymentLink;

    if (utmParams) {
      fullPaymentLink +=
        (basePaymentLink.includes("?") ? "&" : "?") + utmParams.substring(1);
    }

    if (flyyUtmReferrer) {
      const separator = fullPaymentLink.includes("?") ? "&" : "?";
      fullPaymentLink += `${separator}flyy_utm_referrer=${encodeURIComponent(
        flyyUtmReferrer
      )}`;
    }

    setPaymentLinkWithUTM(fullPaymentLink);
  }, [basePaymentLink]);

  useEffect(() => {
    if (
      isEngineerWorkshop ||
      isFree ||
      isMastermindInd ||
      isEngineerWorkshopV4 ||
      isEngineerWorkshopV3 ||
      isEngineerWorkshopV5 ||
      isUSA ||
      isUK ||
      isQuora
    ) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [
    isEngineerWorkshop,
    isFree,
    isMastermindInd,
    isEngineerWorkshopV4,
    isEngineerWorkshopV3,
    isEngineerWorkshopV5,
    isUSA,
    isUK,
    isQuora,
  ]);

  // Format time as mm:ss
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? `0${secs}` : secs}`;
  };

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-300 shadow-lg z-50">
      <div className="w-[90%] md:w-[80%] mx-auto py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
        {/* Left Section */}
        <div className="w-full flex flex-row md:items-start items-center justify-start md:justify-start space-y-0 md:space-y-2 sm:space-x-4 gap-3">
          {/* Event Name & Price */}
          <div className="flex flex-col md:items-start">
            {isEngineerWorkshop ||
            isFree ||
            isMastermindInd ||
            isEngineerWorkshopV4 ||
            isEngineerWorkshopV3 ||
            isEngineerWorkshopV5 ||
            isUSA ||
            isUK ||
            isQuora ? (
              <div className="flex flex-row sm:flex-col sm:items-start sm:space-y-1 items-center">
                <p className="text-[18px] sm:text-[28px] font-mackinac font-medium text-black leading-tight flex items-center">
                  <span className="text-black text-[22px] sm:text-[28px] font-bold">
                    FREE
                  </span>{" "}
                  <span className="text-gray-500 line-through text-[16px] sm:text-[20px] ml-1">
                    {isUSA || isUK
                      ? "$395"
                      : isEngineerWorkshopV3 ||
                        isEngineerWorkshopV4 ||
                        isEngineerWorkshopV5 ||
                        isQuora
                      ? "₹10,000"
                      : "₹4,999"}
                  </span>
                </p>

                {/* Timer */}
                <p className="text-[14px] sm:text-[18px] font-figtree flex items-center ml-2 sm:ml-0 sm:items-start">
                  <span role="img" aria-label="alarm-clock" className="mr-1">
                    ⏳
                  </span>
                  Offer Ends in:{" "}
                  <span className="font-semibold ml-1 sm:ml-0">
                    {formatTime(timeLeft)}
                  </span>
                </p>
              </div>
            ) : (
              <p className="text-[18px] sm:text-[28px] font-mackinac font-medium text-black leading-tight">
                2 Day AI Mastermind
              </p>
            )}
          </div>

          {/* Price Section */}
          {!isFree &&
            !isMastermindInd &&
            !isEngineerWorkshop &&
            !isEngineerWorkshopV4 &&
            !isEngineerWorkshopV3 &&
            !isEngineerWorkshopV5 &&
            !isUSA &&
            !isUK &&
            !isQuora && (
              <div className="flex  flex-row md:flex-row items-center justify-center gap-1 md:gap-2 sm:border-l border-gray-300 sm:pt-0 sm:pl-4">
                <p className="text-[16px] sm:text-[18px] font-mackinac text-gray-500 line-through">
                  {isUSD ? "$1499" : "₹24,999"}
                </p>
                <p className="text-[20px] sm:text-[22px] font-bold font-mackinac text-black ">
                  {isUSD ? "$395" : "₹4,999"}
                </p>
              </div>
            )}
        </div>

        {/* Button */}
        <a
          href={paymentLinkWithUTM}
          onClick={handleCtaClick}
          className="text-center w-full md:w-auto bg-[#FAFF00] hover:bg-[#E5E500] text-black font-medium py-2 px-8 border border-black text-base sm:text-xl font-figtree"
        >
          {isEngineerWorkshopV3 ||
          isEngineerWorkshopV4 ||
          isEngineerWorkshopV5 ||
          isUSA ||
          isUK ||
          isQuora
            ? "Grab Your Spot For Free"
            : isMastermindInd
            ? "Register for Free"
            : isEngineerWorkshop || isFree
            ? "Grab Your Spot For Free"
            : "Buy Now"}
        </a>
      </div>
      {showPopup &&
        (isV3 ||
          isV6 ||
          isV7 ||
          isV8 ||
          isV9 ||
          isV10 ||
          isUSA ||
          isUK ||
          isQuora) && <CodingPopup />}
    </div>
  );
};

export default MasterStickyAds;
