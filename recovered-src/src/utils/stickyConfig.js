import { getRollingBootcampFriday, formatDateOnly } from "./dates";

/**
 * Unified Sticky Component Configuration
 * Maps routes to sticky bar configurations
 */

export const stickyConfig = {
  // Homepage
  "/": {
    type: "learning-popup", // opens LearningPathPopup for path selection
    title: "2 Day Gen-AI Mastermind",
    subtitle: "",
    ctaText: "Join the free Mastermind",
    ctaType: "button", // button | link
    showCountdown: false,
    showPricing: true,
    pricingLayout: "right", // middle | right - pricing position
    pricingData: {
      INR: {
        strikePrice: "₹24,999",
        price: "Free",
      },
      USD: {
        strikePrice: "$1,499",
        price: "Free",
      },
    },
    links: {
      INR: "https://applications.outskill.com/1426/16721",
      USD: "https://applications.outskill.com/1426/16721",
    },
    analyticsEvent: "join_free_mastermind",
    useFiraSans: true,
  },

  // Fellowship Pages - Shared sticky
  "/6-month-ai-generalist-fellowship": {
    type: "popup",
    title: "6 Months AI Generalist Program",
    subtitle: "",
    ctaText: "Apply Now",
    ctaType: "button",
    showDownloadButton: true,
    popupType: "fellowship", // fellowship | engineer
    applyButtonWidth: "md:w-[213px]",
    downloadButtonWidth: "md:w-[213px]",
    pricingData: {
      INR: { price: "₹5k" },
      USD: { price: "$495" },
    },
    analyticsEvent: "apply_now",
    useFiraSans: true,
    scrollThreshold: 800,
  },

  "/6-month-ai-engineering": {
    type: "popup",
    title: "6 Months AI Engineering Program",
    subtitle: "",
    ctaText: "Apply Now ({price} Booking Fee)",
    ctaType: "button",
    showDownloadButton: false,
    popupType: "engineer",
    applyButtonWidth: "w-[300px]",
    downloadButtonWidth: "md:w-[213px]",
    pricingData: {
      INR: { price: "₹5k" },
      USD: { price: "$495" },
    },
    analyticsEvent: "apply_now",
    useFiraSans: true,
    scrollThreshold: 800,
  },

  // Mastermind Pages - Shared sticky
  "/2-day-ai-mastermind": {
    type: "external-link",
    title: "2 Day AI Mastermind",
    subtitle: "",
    ctaText: "Register Now",
    ctaType: "link",
    showPricing: true,
    pricingLayout: "middle", // middle | right - pricing position
    scrollThreshold: 300, // Show after scroll
    pricingData: {
      INR: {
        price: "Free",
        strikePrice: "₹4,999",
      },
      USD: {
        price: "Free",
        strikePrice: "$1,499",
      },
    },
    links: {
      INR: "https://applications.outskill.com/1426/16721",
      USD: "https://applications.outskill.com/1426/16820",
    },
    analyticsEvent: "buy_now",
    useFiraSans: true,
  },

  "/mastermind-dark-uk": {
    type: "external-link",
    title: "2 Day AI Mastermind",
    subtitle: "",
    ctaText: "Register Now",
    ctaType: "link",
    showPricing: true,
    pricingLayout: "middle",
    scrollThreshold: 300,
    pricingData: {
      INR: {
        price: "Free",
        strikePrice: "₹4,999",
      },
      USD: {
        price: "Free",
        strikePrice: "$1,499",
      },
    },
    links: {
      INR: "https://applications.growthschool.io/1426/19365",
      USD: "https://applications.growthschool.io/1426/19365",
    },
    analyticsEvent: "buy_now",
    useFiraSans: true,
  },

  "/2-day-ai-engineering-mastermind": {
    type: "external-link",
    title: "2 Day AI Engineering Mastermind",
    subtitle: "",
    ctaText: "Register Now",
    ctaType: "link",
    showPricing: true,
    pricingLayout: "middle", // middle | right - pricing position
    scrollThreshold: 300, // Show after scroll
    pricingData: {
      INR: {
        price: "Free",
        strikePrice: "₹4,999",
      },
      USD: {
        price: "Free",
        strikePrice: "$1,499",
      },
    },
    links: {
      INR: "https://applications.outskill.com/2021/16754",
      USD: "https://applications.outskill.com/2021/16755",
    },
    analyticsEvent: "buy_now",
    useFiraSans: true,
  },

  // Bootcamp
  "/3-day-generative-ai-bootcamp": {
    type: "external-link",
    title: "3-Day Generative AI Bootcamp",
    subtitle: "",
    ctaText: "Enrol Now",
    ctaType: "link",
    showPricing: false,
    pricingLayout: "middle",
    scrollThreshold: 300,
    pricingData: {
      INR: { price: "₹9,999", strikePrice: "" },
      USD: { price: "$999", strikePrice: "" },
    },
    links: {
      INR: "https://payments.outskill.com/pay/f2423142-4aa4-4c01-9b6b-cefa57d06eee/INR",
      USD: "https://payments.outskill.com/pay/00c0b432-e1a2-4e92-87dc-328923f776f1/USD",
    },
    analyticsEvent: "buy_now",
    useFiraSans: true,
  },

  "/ai-generalist-bootcamp": {
    type: "scroll-to-pricing",
    title: "14 Days AI Generalist Program",
    subtitle: "",
    ctaText: "Enroll Now",
    ctaType: "button",
    analyticsEvent: "enroll_now",
    useFiraSans: true,
  },

  // Accelerator
  "/ai-accelerator": {
    type: "scroll-to-pricing",
    title: "AI Generalist Accelerator Program",
    subtitle: "",
    ctaText: "Enrol Now",
    ctaType: "button",
    analyticsEvent: "enroll_now",
    useFiraSans: true,
  },

  // Engineering Accelerator
  "/engineering-accelerator": {
    type: "scroll-to-pricing",
    title: "AI Engineering Accelerator Program",
    subtitle: "",
    ctaText: "Enrol Now",
    ctaType: "button",
    analyticsEvent: "enroll_now",
    useFiraSans: true,
  },

  // Tools (Membership)
  "/ai-tools-deepdive": {
    type: "scroll-to-pricing",
    title: "AI Learning To Earning Program",
    subtitle: "",
    ctaText: "Enrol Now",
    ctaType: "button",
    analyticsEvent: "enroll_now",
    useFiraSans: true,
  },
};

/**
 * Get sticky configuration for a given route
 * @param {string} pathname - Current route pathname
 * @returns {object|null} Sticky configuration or null if not found
 */
export const getStickyConfig = (pathname) => {
  // Normalize pathname (remove trailing slash, handle root)
  const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
  return stickyConfig[normalizedPath] || null;
};
