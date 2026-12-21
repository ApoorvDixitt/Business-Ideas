import PropTypes from "prop-types";
import { useState, useEffect, useRef } from "react";
import { trackFormSubmission } from "../../utils/analytics";
import { trackConversion } from "../../utils/conversionUtils";

const EngPopup = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  const [utmParams, setUtmParams] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Use refs to access latest state values in event handlers
  const formDataRef = useRef(formData);
  const utmParamsRef = useRef(utmParams);
  const proceedToNextStepRef = useRef(null);

  // Update refs when state changes
  useEffect(() => {
    formDataRef.current = formData;
  }, [formData]);

  useEffect(() => {
    utmParamsRef.current = utmParams;
  }, [utmParams]);

  // Function to handle post-submission steps
  const proceedToNextStep = () => {
    // Track the event via analytics
    trackFormSubmission("fellowship_lead", {
      full_name: formDataRef.current.fullName,
      email: formDataRef.current.email,
      phone: formDataRef.current.phone,
      page: window.location.pathname,
      timestamp: new Date().toISOString(),
      ...utmParamsRef.current,
    });

    // Create params for tracking conversion
    const params = new URLSearchParams({
      utm_source: utmParamsRef.current.utm_source || "lp-aief",
      utm_medium: utmParamsRef.current.utm_medium || "organic",
      utm_campaign: utmParamsRef.current.utm_campaign || "calendly",
      name: formDataRef.current.fullName,
      email: formDataRef.current.email,
    });

    // Add any additional UTM parameters
    if (utmParamsRef.current.utm_term) params.append("utm_term", utmParamsRef.current.utm_term);
    if (utmParamsRef.current.utm_content)
      params.append("utm_content", utmParamsRef.current.utm_content);

    // Add any additional query parameters
    const additionalParams = new URLSearchParams(window.location.search);
    additionalParams.forEach((value, key) => {
      if (!key.startsWith("utm_") && !params.has(key)) {
        params.append(key, value);
      }
    });

    // Track conversion but don't redirect
    setTimeout(() => {
      trackConversion();
    }, 1000);

    // Show thank you message instead of redirecting
    setIsSubmitted(true);
    setIsSubmitting(false);

    // Reset form
    setFormData({
      fullName: "",
      email: "",
      phone: "",
    });
  };

  // Store proceedToNextStep in ref
  useEffect(() => {
    proceedToNextStepRef.current = proceedToNextStep;
  }, []);

  // Extract UTM parameters on component mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const extractedUtmParams = {};

    // Extract UTM parameters with their original names for Google Sheets
    const utmParameters = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
    ];

    // Initialize all UTM parameters as empty strings so they're always included
    utmParameters.forEach((param) => {
      extractedUtmParams[param] = params.get(param) || "";
    });

    // Also extract other tracking parameters
    const trackingParams = ["gclid", "gbraid", "gad_source", "gad_campaignid"];
    trackingParams.forEach((param) => {
      const value = params.get(param);
      if (value) {
        extractedUtmParams[param] = value;
      }
    });

    console.log("Extracted UTM params:", extractedUtmParams);
    setUtmParams(extractedUtmParams);
    utmParamsRef.current = extractedUtmParams;

    // Handle messages from the iframe
    const handleIframeMessage = (event) => {
      // Check if the message is from our iframe
      if (event.data && typeof event.data === "object") {
        if (event.data.status === "success") {
          if (proceedToNextStepRef.current) {
            proceedToNextStepRef.current();
          }
        } else if (event.data.status === "error") {
          setErrorMessage(
            `There was an error submitting your application: ${event.data.message}`
          );
          setIsSubmitting(false);
        }
      }
    };

    // Add message event listener for iframe communication
    window.addEventListener("message", handleIframeMessage);

    // Cleanup
    return () => {
      window.removeEventListener("message", handleIframeMessage);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      // Google Apps Script deployed web app URL
      const googleScriptUrl =
        "https://script.google.com/macros/s/AKfycbx0s1-n_tvyqJAAkSPRkotRYnpJ0casjW-Q_Pg4S9T_KV4d-TfO-811Sh7xzJif7dym/exec";

      const formatDate = (date) => {
        return date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "numeric",
          minute: "numeric",
        });
      };

      // Prepare data for Google Sheets, including all UTM parameters regardless of whether they have values
      const submissionData = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        timestamp: formatDate(new Date()),
        utm_source: utmParams.utm_source || "",
        utm_medium: utmParams.utm_medium || "",
        utm_campaign: utmParams.utm_campaign || "",
        utm_content: utmParams.utm_content || "",
        utm_term: utmParams.utm_term || "",
      };

      console.log("Sending data to Google Sheets:", submissionData);

      // Generate a unique ID for this form submission
      const formId = `form_${Date.now()}`;
      const iframeId = `iframe_${Date.now()}`;

      // Create a form element
      const form = document.createElement("form");
      form.id = formId;
      form.method = "POST";
      form.action = googleScriptUrl;

      // Add the data as a hidden input
      const hiddenField = document.createElement("input");
      hiddenField.type = "hidden";
      hiddenField.name = "data";
      hiddenField.value = JSON.stringify(submissionData);
      form.appendChild(hiddenField);

      // Create an iframe to handle the form submission
      const iframe = document.createElement("iframe");
      iframe.id = iframeId;
      iframe.name = iframeId;
      iframe.style.display = "none";

      // Set the form target to the iframe
      form.target = iframeId;

      // Add the form and iframe to the document body
      document.body.appendChild(iframe);
      document.body.appendChild(form);

      // Set a timeout to handle cases where iframe doesn't load or message isn't received
      const timeoutId = setTimeout(() => {
        console.log("Form submission timeout - assuming success");
        // Clean up
        if (document.getElementById(formId))
          document.body.removeChild(document.getElementById(formId));
        if (document.getElementById(iframeId))
          document.body.removeChild(document.getElementById(iframeId));

        // Proceed as if successful
        if (proceedToNextStepRef.current) {
          proceedToNextStepRef.current();
        }
      }, 5000);

      // Listen for iframe load event as a fallback
      iframe.onload = function () {
        console.log("Form submission processed via iframe onload");
        // If we haven't already proceeded (through the message event), do so now
        if (isSubmitting) {
          clearTimeout(timeoutId);

          // Clean up
          if (document.getElementById(formId))
            document.body.removeChild(document.getElementById(formId));
          if (document.getElementById(iframeId))
            document.body.removeChild(document.getElementById(iframeId));

          if (proceedToNextStepRef.current) {
            proceedToNextStepRef.current();
          }
        }
      };

      // Submit the form
      form.submit();
    } catch (error) {
      console.error("Error:", error);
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
        id="engineer"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-[2px] bg-white/10 hover:bg-white/20 transition-colors text-white"
        >
          ✕
        </button>

        <div className="mb-6">
          <h2 className="text-xl md:text-2xl text-white font-normal">
            {isSubmitted ? "Thank You!" : "Apply for Course"}
          </h2>
        </div>

        {isSubmitted ? (
          <div className="text-center py-6">
            <div className="mb-4 text-[#B8EF43]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-16 w-16 mx-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-white mb-2">
              Application Submitted Successfully!
            </h3>
            <p className="text-white/70 mb-6">
              Thank you for your interest in our AI Engineering Accelerator
              Program. Our team will review your application and get back to you
              shortly.
            </p>
            <button
              onClick={onClose}
              className="bg-[#B8EF43] text-black py-2 px-6 hover:bg-[#B8EF43]/90 transition rounded-[2px]"
            >
              Close
            </button>
          </div>
        ) : (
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
        )}

        {errorMessage && (
          <p className="mt-4 text-red-500 text-center">{errorMessage}</p>
        )}
      </div>
    </div>
  );
};

EngPopup.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default EngPopup;
