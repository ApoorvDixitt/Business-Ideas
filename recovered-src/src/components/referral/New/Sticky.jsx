import { useEffect, useState } from "react";

const RefSticky = () => {
  const [referralCode, setReferralCode] = useState("");
  const [isAccReferral, setIsAccReferral] = useState(false);
  
  useEffect(() => {
    // Check if URL contains acc-referral
    const currentUrl = window.location.href;
    if (currentUrl.includes("acc-referral")) {
      setIsAccReferral(true);
    }

    // Extract referral code from URL if it exists
    const urlParams = new URLSearchParams(window.location.search);
    const refCode = urlParams.get('referal');
    if (refCode) {
      setReferralCode(refCode);
      console.log("Referral code found:", refCode); // For debugging
    }
    
    document.body.style.paddingBottom = "120px"; // Increased for mobile

    // Add a negative margin to the footer to pull it down
    const footer = document.querySelector("footer");
    if (footer) {
      footer.style.marginBottom = "-1px"; // Slight negative margin to eliminate gap
    }

    return () => {
      document.body.style.paddingBottom = "0";
      if (footer) {
        footer.style.marginBottom = "0";
      }
    };
  }, []);

  const handleBookCall = () => {
    // Construct the Calendly URL based on the URL type
    const calendlyBaseUrl = isAccReferral
      ? "https://calendly.com/d/cv72-5f9-b6n/interview-for-ai-accelerator-program-referral"
      : "https://calendly.com/d/crgg-xv7-d83/aigf-referral-interview";
    
    // Build URL parameters
    const params = new URLSearchParams();
    
    // Add month parameter
    params.append("month", "2025-02");
    
    // Add referral code to Question 2 (a2 parameter)
    if (referralCode) {
      params.append("a2", referralCode);
      
  
    }
    
    // Create the full URL with all parameters
    const fullUrl = `${calendlyBaseUrl}?${params.toString()}`;
    console.log("Opening Calendly URL:", fullUrl); // For debugging
    
    // Open Calendly in a new tab
    window.open(fullUrl, "_blank");
  };

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 bg-[#121212] border-t border-[#9A9DA6] md:min-h-[99px] w-full py-5">
        {/* Desktop version */}
        <div className="hidden md:flex mx-auto justify-between items-center h-full w-[70%] py-[20px]">
          <div className="text-left flex-1">
            <h2 className="text-[27px] font-medium text-white font-mackinac mb-2 leading-tight">
              Take the next step with this exclusive referral
   
            </h2>
            <p className="text-base text-white">
              Next batch closes soon!
            </p>
          </div>
          <div onClick={handleBookCall} className="bg-[#B8EF43] flex items-center justify-center hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-[213px] rounded-lg transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base">
           Book a Call
          
          </div>
        </div>

        {/* Mobile version */}
        <div className="md:hidden flex justify-center items-center w-full px-4 py-2 gap-3">
          <div className="w-full">
            <h2 className="text-[13px] md:text[27px] font-medium text-white mb-1 leading-tight">
              Take the next step with this exclusive referral
         
            </h2>
            <p className="text-[10px] md:text-base text-white">
              Next batch closes soon!
            </p>
          </div>
          <div onClick={handleBookCall} className="bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-[213px] rounded-lg transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base">
            <span>Book a Call</span>
            <span>
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/call.svg"
                alt="phone icon"
                className="hidden w-5 h-5"
              />
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default RefSticky;