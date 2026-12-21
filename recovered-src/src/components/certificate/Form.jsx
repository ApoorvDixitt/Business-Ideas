import PropTypes from "prop-types";
import { useState, useEffect } from "react";
import { trackFormSubmission } from "../../utils/analytics";

const Form = ({ onSuccess, className = "" }) => {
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

  // Get the appropriate script URL based on current path
  const getScriptUrl = () => {
    const currentPath = window.location.pathname;
    if (currentPath.includes("cred-certificate")) {
      return "https://script.google.com/macros/s/AKfycby3LlIau_icYnsvGwnvLkxx7wJYq-PGlQa_BsZivZITt7SU5zgGsSzBZZQLv_rRzzE0/exec";
    }
    return "https://script.google.com/macros/s/AKfycbwXA5xA4W_LWOKWi4d5BbHVJpjEYLT82y64uwG-jnugwdeiBINDpAWwlq6DG0xjfhud/exec";
  };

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

  // After successful submission, call onSuccess callback
  const proceedToNextStep = () => {
    const timestamp = getFormattedTimestamp();

    // Analytics tracking
    trackFormSubmission("fellowship_lead", {
      full_name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      page: window.location.pathname,
      timestamp,
      ...utmParams,
    });

    setIsSubmitting(false);

    // Call parent callback with form data
    if (onSuccess) {
      onSuccess({
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        course: "2-Day Gen AI Mastermind",
      });
    }

    // Clear form data
    setFormData({ fullName: "", email: "", phone: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    const scriptUrl = getScriptUrl();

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
      setErrorMessage(
        "There was an error submitting your application. Please try again."
      );
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-lg p-8 ${className}`}>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Generate Your Course Certificate
        </h1>
        <p className="text-gray-600">
          Fill in your details to get your personalized completion certificate
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-black"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your.email@example.com"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-black"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="1234567890"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-black"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#041B01] text-white py-3 px-6 rounded-lg font-medium hover:bg-[#034a00] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Submitting..." : "🎓 Generate My Certificate"}
        </button>

        {successMessage && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-700 text-center font-medium">
              {successMessage}
            </p>
          </div>
        )}

        {errorMessage && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-700 text-center font-medium">
              {errorMessage}
            </p>
          </div>
        )}
      </form>
    </div>
  );
};

Form.propTypes = {
  onSuccess: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default Form;
