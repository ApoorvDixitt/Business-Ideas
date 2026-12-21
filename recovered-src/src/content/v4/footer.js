const F = "/images/v4/homepage/footer";

export const footer = {
  logoAlt: "Outskill",
  social: [
    { label: "Facebook", href: "https://www.facebook.com/outskillapp", icon: `${F}/facebook.svg`, w: 22, h: 22 },
    { label: "Instagram", href: "https://www.instagram.com/outskill.io", icon: `${F}/instagram.svg`, w: 22, h: 22 },
    { label: "X", href: "https://x.com/outskillio", icon: `${F}/x.svg`, w: 18, h: 16 },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/outskillcom", icon: `${F}/linkedin.svg`, w: 42, h: 42, fullTile: true },
    { label: "YouTube", href: "https://www.youtube.com/@outskillai", icon: `${F}/youtube.svg`, w: 20, h: 14 },
  ],
  help: { text: "Need help? Write to", email: "hi@outskill.com" },
  newsletter: {
    title: "What learners are building with AI",
    sub: "New learner stories, free workshops and what's working.",
    placeholder: "you@company.com",
    emailLabel: "Email address",
    button: "Subscribe",
  },
  groups: [
    {
      title: "For Non Coding Individuals",
      col: "col-[1/span_4]",
      mobile: { order: 1 },
      links: [
        { label: "Claude Workshop", href: "/workshops/claude-workshop", meta: "2 hours", free: true },
        { label: "Agentic AI Workshop", href: "/workshops/agentic-ai-workshop", meta: "2 hours", free: true },
        // { label: "AI Mastermind", href: "#", meta: "2 days", free: true },
        { label: "Gen AI Bootcamp", href: "/workshops/generative-ai-bootcamp", meta: "3 days" },
        { label: "AI Orchestrator Program", href: "/courses/ai-orchestrator-program", meta: "14 days + 12 months" },
        // { label: "AI Generalist Bootcamp", href: "/courses/ai-generalist-bootcamp", meta: "7+7 days" },
        // { label: "AI Generalist Accelerator", href: "/courses/ai-generalist-accelerator", meta: "14 days" },
        { label: "AI Generalist Fellowship", href: "/courses/ai-generalist-fellowship", meta: "6 months, by application", mobileMeta: "6 months, apply" },
        // { label: "AI Tools Mastery", href: "/courses/ai-tools-mastery", meta: "Lifetime Access", mobileMeta: "6 months, apply" },
      ],
    },
    {
      title: "For Coders",
      col: "col-[5/span_4]",
      mobile: { order: 2 },
      links: [
        // { label: "Engineering Mastermind", href: "#", meta: "2 days", free: true },
        { label: "Engineering Bootcamp", href: "/workshops/engineering-ai-bootcamp", meta: "3 days" },
        // { label: "AI Engineering Accelerator", href: "/courses/ai-engineering-accelerator", meta: "14 days" },
        { label: "AI Engineering Fellowship", href: "/courses/ai-engineering-fellowship", meta: "6 months, by application", mobileMeta: "6 months, apply" },
      ],
    },
    {
      title: "Company",
      col: "col-[9/span_2]",
      mobile: { order: 3, title: "Outskill", divided: true },
      links: [
        { label: "Creator Partnerships", href: "/creator-partnerships" },
        { label: "For Teams and Business", href: "/for-business" },
        { label: "About Us", href: "/about" },
        { label: "Careers", href: "/careers", badge: "Hiring" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ],
  freeLabel: "free",
  legal: {
    copyright: "© 2026 Sisinty Pvt. Ltd.",
    links: [
      { label: "Terms", href: "/terms-and-conditions" },
      { label: "Privacy", href: "/privacy-policy" },
      { label: "Refunds", href: "/refund-policy" },
      { label: "Transparency", href: "/transparency-policy" },
    ],
  },
  timezone: "Indian Standard Time (+5:30 hrs)",
  currency: { symbol: "₹", code: "INR" },
  globe: { desktop: `${F}/globe.svg`, mobile: `${F}/globe-mobile.svg` },
};
