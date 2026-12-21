// Claude Workshop (/workshops/claude-workshop): a free 2-hour workshop on a white page.
// Ported from the reference repo (docs/CLAUDE-WORKSHOP-HANDOFF.md). Sections are added one by one.

import { LIGHT_FOREST, DARK_FOREST, HERO_CARD, GLOBE_TONE, lessonGradients } from "./claudeWorkshopPalette";

const IMG = "/images/v4/claude-workshop";

export const claudeWorkshopHero = {
  image: `${IMG}/hero-d.webp`,
  imageMobile: `${IMG}/hero-m.webp`,
  grain: true,
  cardTint: HERO_CARD.tint,
  cardInk: HERO_CARD.ink,
  eyebrow: "",
  headline: "Claude Workshop",
  sub: "Master practical Claude use-cases and automate everyday tasks so you can work smarter, faster, and better – even if you’re new to AI.",
  subUnderHeadline: true,
  facts: [
    { label: "Date", value: "2 Dec" },
    { label: "Time", value: "7–9 PM IST" },
    { label: "Format", value: "On Zoom" },
    { label: "Coding", value: "Not needed" },
    { label: "Fee", value: "₹499 → Free" },
  ],
  primary: { label: "Register for Free", href: "#register" }, 
  ctaInCopy: true,
};

// "Who it's for": the role -> goal graph on white. Which line goes with which role is a pairing
// the copywriter still confirms.
const whoRows = [
  { role: "Founder", hue: "sun", icon: "rocket-launch", goal: "Prototype without a team", line: "Pressure-test ideas and build prototypes without a team." },
  { role: "Marketer", hue: "haze", icon: "megaphone", goal: "Turn insights into campaigns", line: "Turn customer insights into content and campaigns." },
  { role: "Data analyst", hue: "rust", icon: "table", goal: "Find insights faster", line: "Automate data cleaning and find insights faster." },
  { role: "Consultant", hue: "umber", icon: "handshake", goal: "Take on more clients", line: "Work efficiently, take on more clients." },
];

export const claudeWorkshopWhoItsFor = {
  hues: LIGHT_FOREST,
  eyebrow: "Who It's For",
  title: "Claude Works for Every Role",
  rolesLabel: "Your role",
  goalsLabel: "What changes",
  roles: whoRows.map((r, i) => ({ name: r.role, unit: "", label: r.role, line1: r.line, line2: "", primary: i, secondary: -1, icon: r.icon, hue: r.hue })),
  goals: whoRows.map((r) => ({ name: r.goal, sub: "" })),
  node: { name: "The Workshop", sub: "2 hours" },
  notFor: { text: "Across roles, industries, and experience levels, Claude can make a real difference in how you work." },
  light: true,
};

// "What you'll learn": ten lessons as tabs, on white. Titles and lines are the live page's.
// Tools with no logo (Claude: the whole workshop is Claude) are left out of the tiles.
const CUA = "/images/v4/accelerator/curriculum";
const CUF = "/images/v4/fellowship/curriculum/logos";
const OL = "/images/v4/orchestrator/curriculum/logos";
const reuse = (file) => ({ src: `${CUA}/logos/${file}` });
const own = (file) => ({ src: `${CUF}/${file}`, inset: "m" });
const mark = (file) => ({ src: `${IMG}/${file}`, inset: "m" });

// [title, line, tools, "after this lesson you can" bullets]
const lessons = [
  ["The AIY Framework", "5 buckets that organise every AI use case in your life.", ["Claude"], ["Sort every AI task into one of 5 buckets", "Know which AI to use, when and why", "Stop guessing between tools"]],
  ["Prompt Engineering with Claude", "The right way to write prompts that actually work.", ["Claude"], ["Write prompts that work the first time", "Turn a vague ask into a clear, structured prompt", "Write and reply to emails in your exact voice"]],
  ["Claude Skills", "Teach Claude your preferences once, get faster output forever.", ["Claude"], ["Teach Claude your preferences once", "Reuse them on every task", "Get output in your style, every time"]],
  ["Research with Claude vs Perplexity", "Know which to use and when.", ["Claude", "Perplexity"], ["Research any topic deeper than Google can", "Summarise 200-page documents in 60 seconds", "Know which tool to reach for"]],
  ["Social Research with Grok", "Real-time intelligence from X and social platforms.", ["Grok"], ["Pull real-time intelligence from X", "See what people are saying in your space", "Generate content ideas that don't sound like everyone else's"]],
  ["Data Analysis with Claude + Numerous.ai", "Kill 80% of your Excel work.", ["Claude", "Numerous.ai"], ["Turn raw data into charts, insights and decisions", "Clean up a messy sheet without formulas", "Cut 80% of your Excel work"]],
  ["Learn Anything Fast with NotebookLM", "Turn any doc, video or topic into a session.", ["NotebookLM"], ["Turn any doc, video or topic into a session", "Prepare for meetings, pitches and interviews in minutes", "Get up to speed on a new topic in an evening"]],
  ["Build Websites & Landing Pages", "With Claude and Google AI Studio, zero code.", ["Claude", "AI Studio"], ["Ship a landing page without a designer or developer", "Build presentations in 10 minutes, not 2 hours", "Watch mentors build one live, in real time"]],
  ["Claude Connectors for Career", "Hook Claude up to Indeed, Gmail and Calendar.", ["Claude", "Indeed", "Gmail", "Calendar"], ["Hook Claude up to Indeed, Gmail and Calendar", "Find roles that match your CV", "Draft applications and replies faster"]],
  ["Claude CoWork as Your Operating System", "How RV runs an entire company on it.", ["Claude"], ["See how RV runs an entire company on it", "Set up Claude as your own operating system", "Run your week like a solo operator with a full team"]],
];

export const claudeWorkshopCurriculum = {
  eyebrow: "What You'll Learn",
  title: "Everything You Will Learn in 2 Hours",
  sub: "Go from writing prompts to handing Claude real work and building workflows you can use every week.",
  hint: "Tap a lesson to see what you learn",
  unitName: "Lesson",
  gradients: lessonGradients(10),
  bgMotion: true,
  groups: ["10 Lessons, One Session"],
  units: lessons.map(([title, desc, tools, items], i) => ({
    tab: String(i + 1),
    open: `Lesson ${i + 1}`,
    aria: `Lesson ${i + 1}, ${title}`,
    group: 0,
    bg: i,
    time: "",
    title,
    desc,
    tools,
    lists: [{ label: "After this lesson, you can", items }],
  })),
  logos: {
    Perplexity: { src: `${OL}/perplexity.webp`, inset: "m" },
    Grok: mark("grok-mark.svg"),
    "Numerous.ai": mark("numerous-mark.webp"),
    Indeed: mark("indeed-mark.webp"),
    Gmail: reuse("gmail.webp"),
    Calendar: reuse("calendar.webp"),
    NotebookLM: own("notebooklm.svg"),
    "AI Studio": own("google-ai-studio.svg"),
  },
  backgrounds: {
    desktop: [1, 2, 3, 4].map((n) => `${CUA}/backgrounds/d${n}.webp`),
    mobile: [1, 2, 3, 4].map((n) => `${CUA}/backgrounds/m${n}.webp`),
  },
  labels: { tools: "Tools" },
};

// What's included: the checklist before the curriculum. Copy from the new LP doc (7 Dec 2026). No price (a struck "Free" read cheap).
export const claudeWorkshopIncluded = {
  eyebrow: "Included Free",
  title: "What’s Included\nin the Workshop",
  sub: "Everything on this list comes with the 2-hour session.",
  hues: LIGHT_FOREST,
  items: [
    { icon: "presentation-chart", hue: "sun", title: "Three Practical Demos", line: "See how to analyse data, create a presentation, and build a landing page." },
    { icon: "squares-four", hue: "haze", title: "A Walkthrough of Claude’s Key Features", line: "See how Projects, Skills, Connectors, and Cowork fit into your everyday work." },
    {
      icon: "puzzle-piece", hue: "rust",
      title: "Bonus AI Tools",
      line: "To help you get more out of Claude: Perplexity, Grok, NotebookLM, Numerous.ai, Google AI Studio.",
      logos: [
        { name: "Perplexity", src: `${OL}/perplexity.webp` },
        { name: "Grok", src: `${IMG}/grok-mark.svg` },
        { name: "NotebookLM", src: `${CUF}/notebooklm.svg` },
        { name: "Numerous.ai", src: `${IMG}/numerous-mark.webp` },
        { name: "Google AI Studio", src: `${CUF}/google-ai-studio.svg` },
      ],
    },
    { icon: "chat-text", hue: "umber", title: "Ready-to-Use Prompts", line: "Start with examples you can adapt to your own work, tone, and instructions." },
    { icon: "flow-arrow", hue: "sun", title: "Workflows You Can Reuse", line: "Follow the same steps with your own documents, spreadsheets and briefs after the session." },
    { icon: "notebook", hue: "haze", title: "Full Session Notes to Keep", line: "Find the prompts, tool links, and frameworks from the workshop in one place." },
  ],
};

// Bonuses: the live page's two, each with a photo of the thing you get.
const B = `${IMG}/bonuses`;
export const claudeWorkshopBonuses = {
  eyebrow: "Free Bonus",
  // One bonus: its name is the heading (the Setup Guide was dropped), so no delivery line here; the FAQ says when it arrives.
  title: "Yours to Keep\nAfter the Session",
  items: [
    {
      title: "Full Session Notes",
      line: "Every prompt, tool, link and framework shared in the workshop. Yours to keep and reference forever.",
      image: { src: `${B}/notes-d.webp`, srcMobile: `${B}/notes-m.webp`, alt: "An open notebook of handwritten notes with a pen, on a stone in a misty pine forest" },
    },
  ],
};

// Fee card: "You get all of this for free", one CTA, no steps. White page.
const PA = "/images/v4/accelerator/pricing";
const PF = "/images/v4/fellowship/pricing";
export const claudeWorkshopPricing = {
  eyebrow: "What's Included",
  title: "You Get All of This for Free",
  cardTitle: "Claude Workshop",
  cohortMetaPrefix: "On",
  cohortStart: "2 Dec · 7–9 PM IST",
  included: [
    [
      { label: "The AIY Framework", icon: `${PA}/toolbox.svg` },
      { label: "Hands-on Claude mastery", icon: `${PF}/chalkboard-teacher.svg` },
      { label: "6 tools in one session", icon: `${PA}/broadcast.svg` },
      { label: "Real outputs, built together", icon: `${PF}/rocket-launch.svg` },
    ],
    [
      { label: "Full Session Notes", icon: `${PF}/file-text.svg` },
      { label: "Virtual certificate", icon: `${PA}/graduation-cap.svg` },
    ],
  ],
  iconTone: "white",
  light: true,
  nsdc: "",
  feeLabel: "Total value ₹499",
  fullFee: "Free",
  plansLine: "Session Notes arrive within 48 hours of the session",
  primaryCta: { label: "Register for Free", href: "#register" }, 
  bookingAmount: "",
  bookingConfirmed: false,
  steps: [],
};

export const claudeWorkshopWhyFree = {
  accent: "#eb9a65",
  perkHues: DARK_FOREST,
  globe: GLOBE_TONE,
  eyebrow: "Why It's Free",
  title: "Why We Run These Sessions for Free",
  goal: "We have one goal: teach AI to 100 million people by 2027.",
  context: [
    "AI is changing fast. Sometimes things change every week, and staying ahead matters more than ever.",
    "More than 20 million people across 150+ countries have learned with us so far. Because people join from all over the world, we try to run these sessions every day, so as many people as possible can attend.",
    "We do have paid programs. But we wanted to find a way to teach as many people as possible for free.",
  ],
  stats: [
    { tag: "The Goal", value: "100M", label: "People we aim to teach AI by 2027", viz: "goal" },
    { tag: "So Far", value: "20M+", label: "People have learned with us so far", viz: "curve" },
    { tag: "Worldwide", value: "150+", label: "Countries they join from", viz: "globe" },
  ],
  questionLabel: "That left us with a hard question.",
  question: "How do you run free sessions every day, on this many topics, and keep each one good and up to date?",
  choicesLead: "We had three choices.",
  choices: [
    { title: "Fewer Sessions", text: "Run fewer sessions. That means fewer people get to learn." },
    { title: "A Recorded Course", text: "Hand you a recorded course. Easy for us, but almost nobody finishes those." },
    {
      title: "The Best Class, at a Set Time",
      text: "Take the strongest version of each class, keep updating it, and run it at a set time with our team in the chat.",
      picked: true,
    },
  ],
  pickedLabel: "Our Pick",
  pickedNotes: [
    "We picked the third, and we run it on the Zoom platform using a feature called Simulive, which is designed exactly for such experiences.",
    "This applies only to our free workshops. Many of them are live, and depending on the one you join, yours may run on Zoom Simulive. Every paid program is taught completely live.",
  ],
  perksTitle: "What You Get in a Zoom Simulive Session",
  perks: [
    { icon: "rocket-launch", hue: "sun", b: "The Class at Its Best", t: "Every topic listed above, plus a few extras." },
    { icon: "presentation-chart", hue: "haze", b: "Content That Keeps Up", t: "We keep refreshing what we teach as AI changes." },
    { icon: "users-three", hue: "rust", b: "Real People With You", t: "Humans from our team are in the chat, answering as many questions as they can." },
    { icon: "calendar-check", hue: "umber", b: "A Reason to Show Up", t: "A set time on your calendar is what turns “I will watch it later” into actually finishing." },
  ],
  offers: {
    title: "About the Offers You May See",
    intro: [
      "Most of every session is pure learning. You are giving us your time, and we take that seriously.",
      "During our sessions, including those on Zoom Simulive, we also share limited-time offers on our paid programs. Here is how we handle that:",
    ],
    steps: [
      "The offer comes only after the full learning part is finished.",
      "We tell you clearly before we get to it, so it never catches you by surprise.",
      "If you are not interested, you are free to leave the call at that point. You will not miss any of the teaching.",
    ],
    after: [
      "These offers are exclusive to people attending the session. We do not run them directly on our website, so the session is the only place to get them.",
    ],
    stat: { value: "<1%", label: "Of our free learners go on to join a paid program" },
    statText:
      "That small group is what allows us to keep teaching millions of people for free. It is the best way we have found to teach at this scale without charging, and it works for almost everyone: most people learn for free, and those who want to go deeper can.",
    note: "One thing we will not pretend about: when a session is very full, we may not reach every question. If yours gets missed, the Zoom AI answering bot is there to help.",
  },
};

export const claudeWorkshopFaq = {
  eyebrow: "COMMON QUESTIONS",
  title: "Everything You're Wondering About",
  items: [
    { q: "Is this workshop really free?", a: "Yes. Free to register, free to attend. There's no catch. We believe everyone should have access to this." },
    { q: "Do I need a paid Claude account?", a: "No. You can follow along with Claude's free tier. We'll also show you what the Pro plan unlocks, but it's not required for the workshop." },
    { q: "Do I need any coding or technical background?", a: "None at all. This workshop is built for working professionals, not developers. If you can use WhatsApp, you can use Claude." },
    { q: "Who is this not for?", a: "If you're already deep into building with Claude APIs or running AI workflows as a developer, this isn't the right fit. This is for professionals who want to use AI to do their existing job better." },
    { q: "Is ChatGPT the same as Claude?", a: "They're both AI assistants, but Claude handles long documents better, gives more nuanced outputs, and has features like Projects, Skills and CoWork that we'll cover in detail. That's the whole point of this workshop." },
    { q: "What time zone is the workshop in?", a: "IST (Indian Standard Time). The session runs every day at 7 PM – 9 PM IST." },
    { q: "Is this recorded?", a: "It is not a recorded course you watch on your own time. Once you register, we send you a Zoom link on email and WhatsApp, and you join at the scheduled time. Some sessions run on Zoom Simulive, where the strongest version of the class plays at a set time. Either way, real people from our team are in the chat answering as many questions as they can. No recording is shared afterwards. We do it this way because almost nobody finishes recorded courses, and a set time gets you to show up. All our paid programs are taught completely live." },
    { q: "Will I get a certificate?", a: "Yes. You'll receive a virtual certificate on completing the session." },
    { q: "When do I get the bonus?", a: "The Session Notes will be delivered within 48 hours after the session." },
    { q: "Why are you doing this for free?", a: "Our goal is to teach AI to 100 million people by 2027. AI changes fast, sometimes every week, and staying ahead matters. We do have paid programs, but we wanted a way to teach as many people as possible for free. That is why we try to run these sessions every day, for people all over the world." },
    { q: "Will I be asked to buy something?", a: "The session is free and you never have to buy anything. During the session, we do share limited-time offers on our paid programs. These are only for people attending and are not available directly on our website. Less than 1% of our free learners join a paid program, and that is what allows us to keep teaching millions of people for free." },
  ],
};
