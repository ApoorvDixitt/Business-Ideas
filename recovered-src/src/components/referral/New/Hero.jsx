import { useEffect, useState } from "react";

const Hero = () => {
  const [referralCode, setReferralCode] = useState("");
  const [isAccReferral, setIsAccReferral] = useState(false);

  useEffect(() => {
    // Check if URL contains acc-referral
    const currentUrl = window.location.href;
    if (currentUrl.includes("acc-referral")) {
      setIsAccReferral(true);
    }

    // Get referral code from URL params
    const urlParams = new URLSearchParams(window.location.search);
    const refCode = urlParams.get("referal");
    if (refCode) {
      setReferralCode(refCode);
      console.log("Hero component - Referral code found:", refCode);
    }
  }, []);

  const handleBookCall = () => {
    const calendlyBaseUrl = isAccReferral
      ? "https://calendly.com/d/cv72-5f9-b6n/interview-for-ai-accelerator-program-referral"
      : "https://calendly.com/d/crgg-xv7-d83/aigf-referral-interview";

    const params = new URLSearchParams();
    params.append("month", "2025-02");

    if (referralCode) {
      params.append("a2", referralCode);
    }

    const fullUrl = `${calendlyBaseUrl}?${params.toString()}`;
    console.log("Hero - Opening Calendly URL:", fullUrl);

    window.open(fullUrl, "_blank");
  };

  return (
    <div
      className="w-full bg-cover bg-[#121212] bg-center min-h-[680px] md:min-h-[700px] h-auto md:h-[700px] text-white relative overflow-hidden"
      style={{
        backgroundImage:
          typeof window !== "undefined" && window.innerWidth < 768
            ? "url('/mastermind/refherom.webp')"
            : "url('/mastermind/osrhero.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute bottom-0 right-0 w-full md:hidden z-0 flex justify-end items-end">
        <img
          src="/mastermind/refrm.webp"
          alt="Hand interacting with glowing interface"
          className=" h-[350px] object-contain"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-12 h-full relative z-10">
        <div className="flex flex-col md:flex-row h-full mt-20 md:mt-0">
          <div className="w-full md:w-1/2 flex flex-col justify-center py-12  md:py-12 pr-0 md:pr-8">
            <h1 className="text-[24px] md:text-[40px] font-normal mb-3 md:mb-4 font-mackinac">
              {isAccReferral 
                ? "Referral to the 14 Days AI Generalists Accelerator Program"
                : "Your Referral to the 6-Month AI Generalist Fellowship"
              }
            </h1>
            <p className="text-white/60 text-sm md:text-lg mb-4 font-figtree font-normal max-w-xl">
              {isAccReferral
                ? "Embark on a 14-day intensive journey to become an AI Generalist, backed by a recommendation from someone who sees your potential."
                : "Embark on a six-month journey to become an AI Generalist, backed by a recommendation from someone who sees your potential."
              }
            </p>

            <div className="flex flex-wrap sm:flex-nowrap items-center mt-4 md:mt-6">
              <div
                onClick={handleBookCall}
             className="bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-[213px] rounded-lg transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base"
              >
                Book a Call
              </div>
              <div className="mx-3 md:mx-4 h-6 md:h-8 border-l border-gray-500"></div>
              <div className="text-gray-400 font-figtree text-sm md:text-base">
                <span>Next batch</span>
                <br />
                <span>closes soon</span>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 hidden md:flex h-full items-end justify-end">
            <img
              src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/refr.webp"
              alt="Hand interacting with glowing interface"
              className="h-[90%] object-contain object-right-bottom"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;