import PropTypes from "prop-types";
import { useState } from "react";

const INPUT =
  "h-12 w-full rounded-[8px] border border-white/10 bg-white/[0.04] px-4 text-[16px] leading-[120%] text-v4-cream placeholder:text-v4-cream/30 outline-none transition-[border-color,background-color,box-shadow] duration-150 hover:border-white/20 focus:border-v4-lime focus:bg-white/[0.06] focus:shadow-[0_0_0_1px_#c4f64a]";

const LABEL = "mb-2 flex flex-wrap items-baseline gap-x-1.5 text-[16px] font-medium leading-[140%] text-v4-cream";

export default function PartnershipForm({ onClose }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    whatsapp: "",
    platforms: [],
    links: [""],
    niches: [],
    audienceSize: "",
    country: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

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

  const addLink = () => {
    if (formData.links.length < 5) {
      setFormData((prev) => ({ ...prev, links: [...prev.links, ""] }));
    }
  };

  const updateLink = (index, value) => {
    setFormData((prev) => ({
      ...prev,
      links: prev.links.map((link, i) => (i === index ? value : link)),
    }));
  };

  const removeLink = (index) => {
    if (formData.links.length > 1) {
      setFormData((prev) => ({
        ...prev,
        links: prev.links.filter((_, i) => i !== index),
      }));
    }
  };

  const handleCheckboxChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value],
    }));
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) return "Full Name is required.";
    if (!formData.email.trim()) return "Email is required.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) return "Please enter a valid email address.";
    if (formData.whatsapp && !/^\d+$/.test(formData.whatsapp))
      return "WhatsApp number must contain only digits.";
    if (formData.platforms.length === 0) return "Please select at least one platform.";
    if (formData.links.filter((l) => l.trim() !== "").length === 0)
      return "Please provide at least one valid link.";
    if (formData.niches.length === 0) return "Please select at least one niche.";
    if (!formData.audienceSize.trim()) return "Audience size is required.";
    if (isNaN(formData.audienceSize)) return "Audience size must be a number.";
    if (!formData.country.trim()) return "Country is required.";
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    const validationError = validateForm();
    if (validationError) {
      setErrorMessage(validationError);
      setIsSubmitting(false);
      return;
    }

    const scriptUrl =
      "https://script.google.com/macros/s/AKfycbwn4RWrQr2SOFNwByQzzmnLw8uKX8hud_d1ja6kU6_uJKUXso0JWPLURAanx1E4T7rLmQ/exec";

    try {
      const form = document.createElement("form");
      const iframeId = `partnership_iframe_${Date.now()}`;
      form.method = "POST";
      form.action = scriptUrl;
      form.target = iframeId;
      form.style.display = "none";

      const input = document.createElement("input");
      input.type = "hidden";
      input.name = "data";
      input.value = JSON.stringify({
        ...formData,
        platforms: formData.platforms.join(", "),
        niches: formData.niches.join(", "),
        links: formData.links.filter((link) => link.trim() !== "").join(", "),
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
        setSubmitted(true);
        setIsSubmitting(false);
      }, 10000);

      iframe.onload = () => {
        clearTimeout(timeoutId);
        cleanup();
        setSubmitted(true);
        setIsSubmitting(false);
      };

      form.submit();
    } catch (err) {
      console.error(err);
      setErrorMessage("There was an error submitting your application. Please try again.");
      setIsSubmitting(false);
    }
  };

  const firstName = formData.fullName.trim().split(/\s+/)[0] || "";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center font-fira-sans p-6 mobile:items-end mobile:p-0 mobile:pt-6">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-[6px]"
        aria-hidden="true"
        onClick={onClose}
      />
      <div className="relative z-[100] flex w-full max-w-[640px] max-h-[min(860px,calc(100dvh-48px))] flex-col overflow-hidden rounded-[16px] border border-white/10 bg-v4-ink shadow-[0_24px_80px_rgba(0,0,0,.6)] mobile:max-w-none mobile:max-h-none mobile:h-full mobile:rounded-b-none mobile:border-x-0 mobile:border-b-0">

        {submitted ? (
          /* Success state */
          <div className="relative flex flex-1 flex-col items-center justify-center px-8 py-16 text-center mobile:px-6">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-6 right-6 grid size-10 shrink-0 place-items-center rounded-[8px] text-white/60 transition-colors duration-150 hover:bg-white/[.08] hover:text-v4-cream mobile:top-5 mobile:right-5"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            <div className="grid size-14 place-items-center rounded-full border border-v4-lime/40 bg-v4-lime/10 text-v4-lime">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h2 className="mt-6 text-[24px] font-medium leading-[120%] tracking-[-0.01em] text-v4-cream">
              Application received
            </h2>
            <p className="mt-3 max-w-[400px] text-[16px] leading-[140%] text-v4-cream/60">
              {firstName ? `Thanks, ${firstName}. ` : ""}We read every application and reply on email within 24 to 48 hours.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 h-12 rounded-[8px] bg-v4-lime px-8 text-[16px] font-medium text-v4-ink transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(196,246,74,.35)] active:translate-y-0 active:scale-[0.97]"
            >
              Done
            </button>
          </div>
        ) : (<>

        {/* Header */}
        <div className="flex items-start justify-between gap-6 border-b border-white/[.08] px-8 pt-8 pb-6 mobile:px-6 mobile:pt-7">
          <div>
            <h2 className="text-[24px] font-medium leading-[120%] tracking-[-0.01em] text-v4-cream">
              Apply for a Creator Partnership
            </h2>
            <p className="mt-2 text-[16px] leading-[140%] text-white/55">
              Tell us about you and your audience. It takes about two minutes.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mt-1 -mr-2 grid size-10 shrink-0 place-items-center rounded-[8px] text-white/60 transition-colors duration-150 hover:bg-white/[.08] hover:text-v4-cream"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 overflow-y-auto px-8 py-6 mobile:px-6">
          <div className="grid grid-cols-2 gap-x-5 gap-y-6 mobile:grid-cols-1 mobile:gap-y-7">

            {/* Full name */}
            <div className="col-span-2 mobile:col-span-1">
              <label htmlFor="partnership-fullName" className={LABEL}>
                Full name <span aria-hidden className="text-v4-lime">*</span>
              </label>
              <input
                id="partnership-fullName"
                type="text"
                placeholder="Your full name"
                autoComplete="name"
                value={formData.fullName}
                onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
                className={INPUT}
                required
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="partnership-email" className={LABEL}>
                Email address <span aria-hidden className="text-v4-lime">*</span>
              </label>
              <input
                id="partnership-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                className={INPUT}
                required
              />
            </div>

            {/* WhatsApp */}
            <div>
              <label htmlFor="partnership-whatsapp" className={LABEL}>
                WhatsApp number{" "}
                <span className="text-[12px] font-normal leading-[140%] text-v4-cream/45">Optional</span>
              </label>
              <input
                id="partnership-whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                value={formData.whatsapp}
                onChange={(e) => setFormData((prev) => ({ ...prev, whatsapp: e.target.value }))}
                className={INPUT}
              />
            </div>

            {/* Platforms chip group */}
            <fieldset className="col-span-2 mobile:col-span-1">
              <legend className="mb-3 flex flex-wrap items-baseline gap-x-1.5 text-[16px] font-medium leading-[140%] text-v4-cream">
                Platforms you create on
                <span aria-hidden className="text-v4-lime">*</span>
                <span className="text-[12px] font-normal text-v4-cream/45 mobile:mt-1 mobile:basis-full">
                  Pick all that apply
                </span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {["YouTube", "Instagram", "LinkedIn", "TikTok", "Twitter/X", "Newsletter", "Other"].map(
                  (platform) => {
                    const on = formData.platforms.includes(platform);
                    return (
                      <button
                        key={platform}
                        type="button"
                        aria-pressed={on}
                        onClick={() => handleCheckboxChange("platforms", platform)}
                        className={`inline-flex h-10 items-center gap-2 rounded-[8px] border px-4 text-[15px] leading-[120%] transition-all duration-150 active:scale-[0.97] ${
                          on
                            ? "border-v4-lime bg-v4-lime/[.12] text-v4-lime"
                            : "border-white/10 bg-white/[0.04] text-v4-cream/70 hover:border-white/25 hover:text-v4-cream"
                        }`}
                      >
                        {on && (
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                            <path
                              d="m2.5 6.2 2.3 2.3 4.7-5"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                        {platform}
                      </button>
                    );
                  }
                )}
              </div>
            </fieldset>

            {/* Profile links */}
            <div className="col-span-2 mobile:col-span-1">
              <label htmlFor="partnership-link-0" className={LABEL}>
                Links to your channel, profile or newsletter{" "}
                <span aria-hidden className="text-v4-lime">*</span>
              </label>
              <div className="flex flex-col gap-3">
                {formData.links.map((link, index) => (
                  <div key={index} className="flex gap-3">
                    <input
                      id={index === 0 ? "partnership-link-0" : `partnership-link-${index}`}
                      type="url"
                      inputMode="url"
                      placeholder="https://example.com/your-profile"
                      value={link}
                      onChange={(e) => updateLink(index, e.target.value)}
                      className={INPUT}
                      required={index === 0}
                    />
                    {formData.links.length > 1 && (
                      <button
                        type="button"
                        aria-label="Remove link"
                        onClick={() => removeLink(index)}
                        className="grid size-12 shrink-0 place-items-center rounded-[8px] border border-white/10 text-v4-cream/60 transition-colors duration-150 hover:border-white/30 hover:text-v4-cream"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                          <path d="M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </button>
                    )}
                  </div>
                ))}
              </div>
              {formData.links.length < 5 && (
                <button
                  type="button"
                  onClick={addLink}
                  className="mt-3 inline-flex items-center gap-2 text-[15px] font-medium leading-[140%] text-v4-lime transition-opacity duration-150 hover:opacity-80"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  Add another link
                </button>
              )}
            </div>

            {/* Niche chip group */}
            <fieldset className="col-span-2 mobile:col-span-1">
              <legend className="mb-3 flex flex-wrap items-baseline gap-x-1.5 text-[16px] font-medium leading-[140%] text-v4-cream">
                Audience niche
                <span aria-hidden className="text-v4-lime">*</span>
                <span className="text-[12px] font-normal text-v4-cream/45 mobile:mt-1 mobile:basis-full">
                  Pick all that apply
                </span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {["AI", "Finance", "Lifestyle", "Business", "Productivity", "Other"].map((niche) => {
                  const on = formData.niches.includes(niche);
                  return (
                    <button
                      key={niche}
                      type="button"
                      aria-pressed={on}
                      onClick={() => handleCheckboxChange("niches", niche)}
                      className={`inline-flex h-10 items-center gap-2 rounded-[8px] border px-4 text-[15px] leading-[120%] transition-all duration-150 active:scale-[0.97] ${
                        on
                          ? "border-v4-lime bg-v4-lime/[.12] text-v4-lime"
                          : "border-white/10 bg-white/[0.04] text-v4-cream/70 hover:border-white/25 hover:text-v4-cream"
                      }`}
                    >
                      {on && (
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                          <path
                            d="m2.5 6.2 2.3 2.3 4.7-5"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                      {niche}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Audience size */}
            <div>
              <label htmlFor="partnership-audienceSize" className={LABEL}>
                Audience size (approx.) <span aria-hidden className="text-v4-lime">*</span>
              </label>
              <input
                id="partnership-audienceSize"
                type="text"
                inputMode="numeric"
                placeholder="e.g. 10000"
                value={formData.audienceSize}
                onChange={(e) => setFormData((prev) => ({ ...prev, audienceSize: e.target.value }))}
                className={`${INPUT} tabular-nums`}
                required
              />
            </div>

            {/* Country */}
            <div>
              <label htmlFor="partnership-country" className={LABEL}>
                Country you are based in <span aria-hidden className="text-v4-lime">*</span>
              </label>
              <input
                id="partnership-country"
                type="text"
                autoComplete="country-name"
                placeholder="Enter your country"
                value={formData.country}
                onChange={(e) => setFormData((prev) => ({ ...prev, country: e.target.value }))}
                className={INPUT}
                required
              />
            </div>

            {/* Error message */}
            {errorMessage && (
              <div className="col-span-2 mobile:col-span-1 pt-1">
                <div className="rounded-[8px] border border-[#ff8a7a]/30 bg-[#ff8a7a]/[.08] px-4 py-3 text-[14px] leading-relaxed text-[#ff8a7a]">
                  {errorMessage}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-white/[.08] px-8 py-5 mobile:px-6 mobile:pb-[max(20px,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={onClose}
            className="h-12 rounded-[8px] border border-white/15 px-6 text-[16px] font-medium text-v4-cream transition-[background-color,border-color,transform] duration-150 hover:border-white/30 hover:bg-white/5 active:scale-[0.97]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-v4-lime px-8 text-[16px] font-medium text-v4-ink transition-[transform,box-shadow,opacity] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(196,246,74,.35)] active:translate-y-0 active:scale-[0.97] disabled:opacity-70"
          >
            {isSubmitting ? "Submitting..." : "Submit application"}
          </button>
        </div>
        </>)}
      </div>
    </div>
  );
}

PartnershipForm.propTypes = {
  onClose: PropTypes.func.isRequired,
};
