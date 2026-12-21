import PropTypes from "prop-types";
import { useState, useEffect, useCallback } from "react";
import { trackFormSubmission } from "../../utils/analytics";
import { trackConversion } from "../../utils/conversionUtils";

const FellowshipPopup = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });
  const [utmParams, setUtmParams] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Handle postMessage from iframe
  const handleIframeMessage = useCallback((event) => {
    if (event.data && typeof event.data === "object") {
      if (event.data.status === "success") {
        setSuccessMessage("Your application has been submitted successfully!");
        proceedToNextStep();
      } else if (event.data.status === "error") {
        setErrorMessage(`There was an error: ${event.data.message}`);
        setIsSubmitting(false);
      }
    }
  }, []);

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
      extracted[key] = params.get(key) || "";
    });
    ["gclid", "gbraid", "gad_source", "gad_campaignid"].forEach((key) => {
      const v = params.get(key);
      if (v) extracted[key] = v;
    });
    setUtmParams(extracted);

    window.addEventListener("message", handleIframeMessage);
    return () => window.removeEventListener("message", handleIframeMessage);
  }, [handleIframeMessage]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // After successful submission: track and conditionally redirect
  const proceedToNextStep = () => {
    trackFormSubmission("fellowship_lead", {
      full_name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      page: window.location.pathname,
      timestamp: getFormattedTimestamp(),
      ...utmParams,
    });
    setFormData({ fullName: "", email: "", phone: "" });

    // Check if URL contains 'v3' - if yes, don't redirect
    const currentPath = window.location.pathname;
    const isV3Page = currentPath.includes("v3");

    if (!isV3Page) {
      // Only redirect if NOT a v3 page
      const finalUrl = "https://rzp.io/rzp/slot5k";
      setTimeout(() => trackConversion(finalUrl), 1000);
      setTimeout(() => {
        window.location.href = finalUrl;
      }, 1000);
    }

    setIsSubmitting(false);
  };

  // Get formatted timestamp
  const getFormattedTimestamp = () => {
    const now = new Date();
    const options = {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata",
    };

    return now.toLocaleString("en-IN", options).replace(",", "");
  };

  // Get the appropriate script URL based on current path
  const getScriptUrl = () => {
    const currentPath = window.location.pathname;

    if (currentPath === "/6-month-ai-generalist-fellowship-infl-v3") {
      return "https://script.google.com/macros/s/AKfycbwufukLafFOhL366D2jlbphvRc375_Oq98S9WtkNxLC4EuUmzTjpBR-CCWTfMLdH9qr/exec";
    }

    // Default script URL for all other paths
    return "https://script.google.com/macros/s/AKfycbzwgEJWMgHoJ4O__dPzOBFw76xr4L2j0zkIxKpwfY8D6pfJLOZS-_dgW0a-64OSCmuE/exec";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    const scriptUrl = getScriptUrl();

    try {
      // Create form & iframe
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

      // Cleanup function
      const cleanup = () => {
        document.body.removeChild(form);
        document.body.removeChild(iframe);
      };

      // Fallback timeout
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
        "There was an error submitting your application. Please try again.",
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

FellowshipPopup.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default FellowshipPopup;