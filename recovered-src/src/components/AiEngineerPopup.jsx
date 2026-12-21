import PropTypes from "prop-types";
import { useState, useEffect } from "react";
import { trackFormSubmission } from "../utils/analytics";
import { trackConversion } from "../utils/conversionUtils";

const AiEngineerpPopup = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });
  const [utmParams, setUtmParams] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Format timestamp including seconds
  const getFormattedTimestamp = () =>
    new Date().toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
      hour12: true,
    });

  // Handle postMessage from iframe
  const handleIframeMessage = (event) => {
    if (event.data && typeof event.data === "object") {
      if (event.data.status === "success") {
        setSuccessMessage("Your application has been submitted successfully!");
        proceedToNextStep();
      } else if (event.data.status === "error") {
        setErrorMessage(`There was an error: ${event.data.message}`);
        setIsSubmitting(false);
      }
    }
  };

  // Extract UTM/tracking params and add message listener
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const extracted = {};
    [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
    ].forEach((key) => {
      const v = params.get(key);
      if (v) extracted[key] = v;
    });
    ["gclid", "gbraid", "gad_source", "gad_campaignid"].forEach((key) => {
      const v = params.get(key);
      if (v) extracted[key] = v;
    });
    setUtmParams(extracted);

    window.addEventListener("message", handleIframeMessage);
    return () => window.removeEventListener("message", handleIframeMessage);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // After successful submission: track and redirect
  const proceedToNextStep = () => {
    const timestamp = getFormattedTimestamp();

    trackFormSubmission("fellowship_lead", {
      full_name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      page: window.location.pathname,
      timestamp,
      ...utmParams,
    });
    setFormData({ fullName: "", email: "", phone: "" });

    const finalUrl = window.location.href.startsWith(
      "https://www.outskill.com/6-month-ai-generalist-fellowship-infl"
    )
      ? "https://link.outskill.com/RT"
      : "https://rzp.io/rzp/slot5k";

    setTimeout(() => trackConversion(finalUrl), 1000);
    setTimeout(() => {
      window.location.href = finalUrl;
    }, 1000);
    setIsSubmitting(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    const scriptUrl =
      "https://script.google.com/macros/s/AKfycbyCuSL5W2bUGeZBPXCD2alRi_1AnT8EmtD9itG2P0l04OW_MVZWJDzkVTG5xyCx73yM/exec";

    try {
      const form = document.createElement("form");
      const iframeId = `fellowship_iframe_${Date.now()}`;
      form.method = "POST";
      form.action = scriptUrl;
      form.target = iframeId;
      form.style.display = "none";

      const input = document.createElement("input");
      input.type = "hidden";
      input.name = "data";
      input.value = JSON.stringify({
        ...formData,
        ...utmParams,
        timestamp: getFormattedTimestamp(),
      });
      form.appendChild(input);

      const iframe = document.createElement("iframe");
      iframe.name = iframeId;
      iframe.id = iframeId;
      iframe.style.display = "none";

      document.body.appendChild(iframe);
      document.body.appendChild(form);

      const cleanup = () => {
        document.body.removeChild(form);
        document.body.removeChild(iframe);
      };

      const timeoutId = setTimeout(() => {
        cleanup();
        setSuccessMessage("Your application has been submitted successfully!");
        proceedToNextStep();
      }, 5000);

      iframe.onload = () => {
        clearTimeout(timeoutId);
        cleanup();
        setSuccessMessage("Your application has been submitted successfully!");
        proceedToNextStep();
      };

      form.submit();
    } catch (err) {
      console.error(err);
      setErrorMessage(
        "There was an error submitting your application. Please try again."
      );
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

 return (
   <div className="fixed inset-0 z-[100] flex items-center justify-center font-fira-sans">
     {/* Backdrop */}
     <div
       className="absolute inset-0 bg-black/60 backdrop-blur-sm"
       onClick={onClose}
     />

     {/* Popup Card */}
     <div
       className="relative z-[100] w-[90%] max-w-md p-4 md:p-6"
       style={{
         backgroundColor: "#141516",
         border: "1px solid rgba(255,255,255,0.16)",
         borderRadius: "2px",
       }}
     >
       {/* Close Button */}
       <button
         onClick={onClose}
         className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-[2px] bg-white/10 hover:bg-white/20 transition-colors"
       >
         ✕
       </button>

       <div className="mb-6">
         <h2 className="text-xl md:text-2xl text-white font-normal">
           Apply for Course
         </h2>
       </div>

       <form onSubmit={handleSubmit} className="space-y-4">
         <div>
           <label className="block text-sm text-white/50">
             Full Name <span className="text-red-500">*</span>
           </label>
           <input
             type="text"
             name="fullName"
             value={formData.fullName}
             onChange={handleChange}
             placeholder="Your Name"
             className="w-full mt-1 rounded-[2px] px-3 py-2 bg-white/10 border border-white/30 focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-white placeholder-white/30"
             required
           />
         </div>

         <div>
           <label className="block text-sm text-white/50">
             Email Address <span className="text-red-500">*</span>
           </label>
           <input
             type="email"
             name="email"
             value={formData.email}
             onChange={handleChange}
             placeholder="example@gmail.com"
             className="w-full mt-1 rounded-[2px] px-3 py-2 bg-white/10 border border-white/30 focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-white placeholder-white/30"
             required
           />
         </div>

         <div>
           <label className="block text-sm text-white/50">
             Phone Number <span className="text-red-500">*</span>
           </label>
           <input
             type="tel"
             name="phone"
             value={formData.phone}
             onChange={handleChange}
             placeholder="XXXXXXXXXX"
             className="w-full mt-1 rounded-[2px] px-3 py-2 bg-white/10 border border-white/30 focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-white placeholder-white/30"
             required
           />
         </div>

         <button
           type="submit"
           className="w-full bg-[#B8EF43] text-black rounded-[2px] py-2 transition hover:bg-[#B8EF43]/90"
           disabled={isSubmitting}
         >
           {isSubmitting ? "Submitting..." : "Apply Now"}
         </button>
       </form>

       {successMessage && (
         <p className="mt-4 text-white/60 text-center">{successMessage}</p>
       )}

       {errorMessage && (
         <p className="mt-4 text-red-500 text-center">{errorMessage}</p>
       )}
     </div>
   </div>
 );
};

AiEngineerpPopup.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default AiEngineerpPopup;
