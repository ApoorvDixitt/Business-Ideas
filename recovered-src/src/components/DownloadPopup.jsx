import PropTypes from "prop-types";
import { useState, useEffect } from "react";
import { trackFormSubmission } from "../utils/analytics";
import { trackConversion } from "../utils/conversionUtils";

const DownloadPopup = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });
  const [utmParams, setUtmParams] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Extract UTM and tracking params once on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const keys = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "gclid",
      "gbraid",
      "gad_source",
      "gad_campaignid",
    ];
    const extracted = {};
    keys.forEach((key) => {
      const v = params.get(key);
      if (v) extracted[key] = v;
    });
    setUtmParams(extracted);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Format timestamp including seconds
  const getFormattedTimestamp = () => {
    return new Date().toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
      hour12: true,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    const scriptUrl =
      "https://script.google.com/macros/s/AKfycbzJgvQR-EY23IoD-_0gvlbGkzezbHkyzGQc2a7YQxX-mL65wgglWRHNZ2ehpPDTmNhg/exec";

    try {
      // Use formatted timestamp with seconds
      const timestamp = getFormattedTimestamp();
      const payload = { ...formData, ...utmParams, timestamp };

      // Send as form-encoded data
      const body = new URLSearchParams();
      body.append("data", JSON.stringify(payload));

      await fetch(scriptUrl, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
        mode: "no-cors",
      });

      setSuccessMessage("Your application has been submitted successfully!");

      // Capture analytics via util
      trackFormSubmission("download_brochure", {
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        page: window.location.pathname,
        timestamp,
        ...utmParams,
      });

      // Reset form
      setFormData({ fullName: "", email: "", phone: "" });

      // Build and track brochure URL
      const brochureUrl = new URL(
        "https://d31bwppm8yl9g2.cloudfront.net/learner/AIGF-Brochure.pdf"
      );
      Object.entries(utmParams).forEach(([k, v]) =>
        brochureUrl.searchParams.append(k, v)
      );

      trackConversion(brochureUrl.toString());
      setTimeout(() => {
        window.location.href = brochureUrl.toString();
      }, 1000);
    } catch (error) {
      console.error("DownloadPopup submit error:", error);
      setErrorMessage(
        "There was an error submitting your application. Please try again."
      );
    } finally {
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
          Download Brochure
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
          {isSubmitting ? "Submitting..." : "Download Now"}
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

DownloadPopup.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default DownloadPopup;
