import PropTypes from "prop-types";
import { useMemo, useState } from "react";
import {
  countryOptions,
  hearAboutOptions,
  teamSizeOptions,
  programOptions,
  validateWorkEmail,
  validatePhoneDigits,
  submitBusinessForm,
} from "../utils/businessForm";

const BusinessPopup = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    workEmail: "",
    designation: "",
    companyName: "",
    phoneNumber: "",
    countryCode: "IND +91",
    teamSize: "",
    teamLocation: "",
    hearAbout: "",
    programs: "",
    comment: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const canSubmit = useMemo(() => {
    if (!formData.fullName.trim()) return false;
    if (!formData.workEmail.trim()) return false;
    if (validateWorkEmail(formData.workEmail)) return false;
    if (!formData.companyName.trim()) return false;
    if (!formData.designation.trim()) return false;
    if (!formData.phoneNumber.trim()) return false;
    if (validatePhoneDigits(formData.phoneNumber)) return false;
    if (!formData.teamSize) return false;
    if (!formData.teamLocation.trim()) return false;
    if (!formData.programs) return false;
    if (!formData.hearAbout) return false;
    if (!formData.comment.trim()) return false;
    return true;
  }, [formData]);

  const validateForm = () => {
    const newErrors = {};

    // Full Name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    // Work Email validation
    if (!formData.workEmail.trim()) {
      newErrors.workEmail = "Work email is required";
    } else {
      const emailError = validateWorkEmail(formData.workEmail);
      if (emailError) {
        newErrors.workEmail = emailError;
      }
    }

    // Company Name validation
    if (!formData.companyName.trim()) {
      newErrors.companyName = "Company name is required";
    }

    if (!formData.designation.trim()) {
      newErrors.designation = "Designation is required";
    }

    // Phone Number validation
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else {
      const phoneError = validatePhoneDigits(formData.phoneNumber);
      if (phoneError) {
        newErrors.phoneNumber = phoneError;
      }
    }

    // Team Size validation
    if (!formData.teamSize) {
      newErrors.teamSize = "Team size is required";
    }

    if (!formData.teamLocation.trim()) {
      newErrors.teamLocation = "Team location is required";
    }

    // Programs validation
    if (!formData.programs) {
      newErrors.programs = "Please select a program";
    }

    if (!formData.hearAbout) {
      newErrors.hearAbout = "Please select how you heard about us";
    }

    if (!formData.comment.trim()) {
      newErrors.comment = "Please tell us how we can help";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await submitBusinessForm(formData);
      setIsSubmitted(true);
    } catch (error) {
      console.error("Form submission error:", error);
      alert(
        "There was an error submitting your application. Please try again.",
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
        aria-hidden="true"
      />
      {/* Overlay Content */}
      <div
        className="relative z-[100] w-[90%] max-w-2xl max-h-[90vh] overflow-y-auto p-4 md:p-8"
        style={{
          backgroundColor: "#141516",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          borderRadius: "2px",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-[2px] bg-white/10 hover:bg-white/20 transition-colors z-10"
          aria-label="Close"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 5L5 15M5 5L15 15"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {isSubmitted ? (
          <div className="text-center">
            <h2 className="text-2xl text-white font-fira-sans mb-4">
              Thank you for Contacting US!
            </h2>
            <p className="text-white/50">We&apos;ll get back to you shortly.</p>
            <button
              onClick={onClose}
              className="mt-6 bg-white text-black py-2 px-4 rounded-[2px] hover:bg-white/90 transition"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-[20px] md:text-[28px] text-white font-normal mb-2">
                Upskill your Team
              </h2>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-white/50">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    handleInputChange("fullName", e.target.value)
                  }
                  placeholder="Enter your full name"
                  className={`w-full rounded-[2px] mt-1 px-3 py-2 bg-white/10 border focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-white placeholder-white/30 font-fira-sans ${
                    errors.fullName ? "border-red-500" : "border-white/30"
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-sm text-red-500">{errors.fullName}</p>
                )}
              </div>

              {/* Work Email */}
              <div>
                <label className="block text-sm font-medium text-white/50">
                  Work Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={formData.workEmail}
                  onChange={(e) =>
                    handleInputChange("workEmail", e.target.value)
                  }
                  placeholder="Enter your work email"
                  className={`w-full rounded-md mt-1 px-3 py-2 bg-white/10 border focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-white placeholder-white/30 font-fira-sans ${
                    errors.workEmail ? "border-red-500" : "border-white/30"
                  }`}
                />
                {errors.workEmail && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.workEmail}
                  </p>
                )}
              </div>

              {/* Designation */}
              <div>
                <label className="block text-sm font-medium text-white/50">
                  Designation <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.designation}
                  onChange={(e) =>
                    handleInputChange("designation", e.target.value)
                  }
                  placeholder="Enter your designation"
                  className={`w-full rounded-[2px] mt-1 px-3 py-2 bg-white/10 border focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-white placeholder-white/30 font-fira-sans ${
                    errors.designation ? "border-red-500" : "border-white/30"
                  }`}
                />
                {errors.designation && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.designation}
                  </p>
                )}
              </div>

              {/* Company Name */}
              <div>
                <label className="block text-sm font-medium text-white/50">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) =>
                    handleInputChange("companyName", e.target.value)
                  }
                  placeholder="Enter your company name"
                  className={`w-full rounded-[2px] mt-1 px-3 py-2 bg-white/10 border focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-white placeholder-white/30 font-fira-sans ${
                    errors.companyName ? "border-red-500" : "border-white/30"
                  }`}
                />
                {errors.companyName && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.companyName}
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-sm font-medium text-white/50">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-2">
                  <select
                    value={formData.countryCode}
                    onChange={(e) =>
                      handleInputChange("countryCode", e.target.value)
                    }
                    className="px-3 py-2 bg-white/10 border border-white/30 rounded-[2px] focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-white font-fira-sans"
                  >
                    {countryOptions.map((option) => (
                      <option
                        key={option}
                        value={option}
                        className="bg-[#141516]"
                      >
                        {option}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) =>
                      handleInputChange("phoneNumber", e.target.value)
                    }
                    placeholder="Enter phone number"
                    className={`flex-1 rounded-[2px] px-3 py-2 bg-white/10 border focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-white placeholder-white/30 font-fira-sans ${
                      errors.phoneNumber ? "border-red-500" : "border-white/30"
                    }`}
                  />
                </div>
                {errors.phoneNumber && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.phoneNumber}
                  </p>
                )}
              </div>

              {/* Team Size and Team Location Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Team Size */}
                <div>
                  <label className="block text-sm font-medium text-white/50">
                    Team Size <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.teamSize}
                    onChange={(e) =>
                      handleInputChange("teamSize", e.target.value)
                    }
                    className={`w-full rounded-[2px] mt-1 px-3 py-2 bg-white/10 border focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-white font-fira-sans ${
                      errors.teamSize ? "border-red-500" : "border-white/30"
                    }`}
                  >
                    <option value="" className="bg-[#141516]">
                      Select team size
                    </option>
                    {teamSizeOptions.map((option) => (
                      <option
                        key={option}
                        value={option}
                        className="bg-[#141516]"
                      >
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.teamSize && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.teamSize}
                    </p>
                  )}
                </div>

                {/* Team Location */}
                <div>
                  <label className="block text-sm font-medium text-white/50">
                    Team Location <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.teamLocation}
                    onChange={(e) =>
                      handleInputChange("teamLocation", e.target.value)
                    }
                    placeholder="Enter team location"
                    className={`w-full rounded-[2px] mt-1 px-3 py-2 bg-white/10 border focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-white placeholder-white/30 font-fira-sans ${
                      errors.teamLocation ? "border-red-500" : "border-white/30"
                    }`}
                  />
                  {errors.teamLocation && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.teamLocation}
                    </p>
                  )}
                </div>
              </div>

              {/* Programs */}
              <div>
                <label className="block text-sm font-medium text-white/50">
                  Program(s) you looking for{" "}
                  <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.programs}
                  onChange={(e) =>
                    handleInputChange("programs", e.target.value)
                  }
                  className={`w-full rounded-[2px] mt-1 px-3 py-2 bg-white/10 border focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-white font-fira-sans ${
                    errors.programs ? "border-red-500" : "border-white/30"
                  }`}
                >
                  <option value="" className="bg-[#141516]">
                    Select program
                  </option>
                  {programOptions.map((option) => (
                    <option
                      key={option}
                      value={option}
                      className="bg-[#141516]"
                    >
                      {option}
                    </option>
                  ))}
                </select>
                {errors.programs && (
                  <p className="mt-1 text-sm text-red-500">{errors.programs}</p>
                )}
              </div>

              {/* Where did you hear about us */}
              <div>
                <label className="block text-sm font-medium text-white/50">
                  Where did you hear about us?{" "}
                  <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.hearAbout}
                  onChange={(e) =>
                    handleInputChange("hearAbout", e.target.value)
                  }
                  className={`w-full rounded-[2px] mt-1 px-3 py-2 bg-white/10 border focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-white font-fira-sans ${
                    errors.hearAbout ? "border-red-500" : "border-white/30"
                  }`}
                >
                  <option value="" className="bg-[#141516]">
                    Select an option
                  </option>
                  {hearAboutOptions.map((option) => (
                    <option
                      key={option}
                      value={option}
                      className="bg-[#141516]"
                    >
                      {option}
                    </option>
                  ))}
                </select>
                {errors.hearAbout && (
                  <p className="mt-1 text-sm text-red-500">{errors.hearAbout}</p>
                )}
              </div>

              {/* Your query */}
              <div>
                <label className="block text-sm font-medium text-white/50">
                  Your query <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.comment}
                  onChange={(e) => handleInputChange("comment", e.target.value)}
                  placeholder="How would you like us to help in upskilling your team with AI?"
                  className={`w-full rounded-[2px] mt-1 px-3 py-2 bg-white/10 border focus:outline-none focus:ring-2 focus:ring-[#B8EF43] text-white placeholder-white/30 font-fira-sans ${
                    errors.comment ? "border-red-500" : "border-white/30"
                  }`}
                  rows="3"
                />
                {errors.comment && (
                  <p className="mt-1 text-sm text-red-500">{errors.comment}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-[#B8EF43] text-black rounded-[2px] py-2 transition font-fira-sans hover:bg-[#B8EF43]/90 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#B8EF43]"
                disabled={isSubmitting || !canSubmit}
              >
                {isSubmitting ? "Submitting..." : "Apply Now"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

BusinessPopup.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default BusinessPopup;
