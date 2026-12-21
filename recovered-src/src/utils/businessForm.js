import { trackFormSubmission } from "./analytics";
import { getFormattedTimestamp } from "./time";

const PERSONAL_EMAIL_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "icloud.com",
  "aol.com",
  "protonmail.com",
  "mail.com",
];

export const countryOptions = ["IND +91", "USA +1", "UK +44", "AUS +61", "JPN +81"];

export const hearAboutOptions = [
  "LinkedIn",
  "Social Media",
  "Google",
  "Referral",
  "Other",
];

export const teamSizeOptions = ["0 to 30", "30 to 100", "100 to 250", "250 and above"];

export const programOptions = [
  "Gen AI Workshop",
  "AI for Marketers",
  "AI for Engineers",
  "AI for Product Managers",
  "Artificial Intelligence Applications for Business Leaders (previously called - AI for Founders and Business)",
  "Performance Marketing Mentorship",
  "SEO Mentorship",
  "Digital Marketing",
  "Product Marketing",
  "Growth Hacking",
  "Product Management",
  "UX Design",
  "Cloud Data Engineering",
  "Data Analytics",
  "Management Consulting",
  "D2C Mentorship",
  "Any Other (We can customize it for you)",
];

export const validateWorkEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Please enter a valid email address";
  }
  const domain = email.split("@")[1]?.toLowerCase();
  if (PERSONAL_EMAIL_DOMAINS.includes(domain)) {
    return "Please use your work email. Personal emails like Gmail, Yahoo are not allowed";
  }
  return null;
};

export const validatePhoneDigits = (phone) => {
  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(phone.replace(/\s/g, ""))) {
    return "Please enter a valid 10-digit phone number";
  }
  return null;
};

const LEAD_API_URL = `${import.meta.env.VITE_CMS_API_URL}/api/b2b-lead`;
const LEAD_IDENTIFIER = "OUTSKILL";

export const submitBusinessForm = async (formData) => {
  const timestamp = getFormattedTimestamp();
  const payload = { ...formData, timestamp, identifier: LEAD_IDENTIFIER };

  const response = await fetch(LEAD_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Server responded ${response.status}`);
  }

  trackFormSubmission("b2b_lead", {
    full_name: formData.fullName,
    email: formData.workEmail,
    phone: formData.phoneNumber,
    company: formData.companyName,
    program: formData.programs,
    page: typeof window !== "undefined" ? window.location.pathname : "",
    timestamp: new Date().toISOString(),
  });
};
