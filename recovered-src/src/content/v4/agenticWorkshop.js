// Agentic AI Workshop (/workshops/agentic-ai-workshop): a free workshop where you build your
// first AI agent, on alternating dark and light bands in the hero photo's colours. Ported from the
// reference repo (docs/AGENTIC-AI-WORKSHOP-PROMPT.md). Copy is the live page's
// (go.outskill.com/agentic-ai-ind), without the countdown, scarcity lines and broken stats.
// Sections are added one by one.
import { HERO_CARD } from "./agenticWorkshopPalette";

const IMG = "/images/v4/agentic-workshop";

export const agenticHero = {
  image: `${IMG}/hero-d.webp`,
  imageMobile: `${IMG}/hero-m.webp`,
  cardTint: HERO_CARD.tint,
  cardInk: HERO_CARD.ink,
  grain: true,
  eyebrow: "",
  headline: "Agentic AI Workshop",
  sub: "Build your first AI agent in 2 hours: automate a recurring task with a workflow that follows a brief, uses the right tools, and returns with work you can review.",
  subUnderHeadline: true,
  facts: [
    { label: "Date", value: "4 Dec" },
    { label: "Time", value: "7–9 PM IST" },
    { label: "Format", value: "On Zoom" },
    { label: "Coding", value: "Not needed" },
    { label: "Fee", value: "₹499 → Free" },
  ],
  primary: { label: "Register for Free", href: "#register" }, // TODO: live CTA goes to applications.outskill.com/1426/24841, unconfirmed
  ctaInCopy: true,
};

// "Who it's for": card 3 of the live page is a role -> task map, so it is the diagram. Cards 1 and 2
// are covered by the build path. The goals, lines and node are adapted from the live copy.
import { LIGHT_LAKE, DARK_LAKE, WATER } from "./agenticWorkshopPalette";
import { claudeWorkshopWhyFree } from "./claudeWorkshop";

const whoRows = [
  { role: "Founder", hue: "rose", icon: "rocket-launch", goal: "Competitor Research", line: "Start with competitor research." },
  { role: "Marketer", hue: "lilac", icon: "megaphone", goal: "Campaign Briefs", line: "Start with campaign briefs." },
  { role: "Sales", hue: "periwinkle", icon: "handshake", goal: "Prospect Research", line: "Start with prospect research." },
  { role: "Operations", hue: "lake", icon: "clipboard-text", goal: "Weekly Updates", line: "Start with weekly updates." },
];

export const agenticWhoItsFor = {
  eyebrow: "Who It's For",
  title: "You Already Know the Work. Learn to Build an Agent for It.",
  rolesLabel: "Your role",
  goalsLabel: "What changes",
  roles: whoRows.map((r, i) => ({ name: r.role, unit: "", label: r.role, line1: r.line, line2: "", primary: i, secondary: -1, icon: r.icon, hue: r.hue })),
  goals: whoRows.map((r) => ({ name: r.goal, sub: "" })),
  node: { name: "Your Agent", sub: "Built for your task" },
  notFor: { text: "The starting point is a task you understand and want to spend less time repeating." },
  light: true,
  hues: LIGHT_LAKE,
};

// "Your build path": five levels as tabs on a dark band. Titles and lines are the live page's
// ("YOUR AGENTIC AI BUILD PATH"); each level's "After this level, you can" outcomes are drafted
// only from that level's own line. Logos are official marks in white.
const CUA = "/images/v4/accelerator/curriculum";
const LOGOS = `${IMG}/logos`;
const mark = (src) => ({ src, inset: "m" });

const levels = [
  ["Write the Brief for Your AI Agent", "Work with Claude and ChatGPT to define an agent's goal, context, and expected output. Learn what separates a useful agent brief from an everyday prompt.", ["Claude", "ChatGPT"], ["Define an agent's goal, context and expected output", "Tell a useful agent brief from an everyday prompt"]],
  ["Find Sources for a Research Brief", "Use Grok to explore a topic and gather leads for further research. Check the sources and turn useful findings into a structured brief with Claude or ChatGPT.", ["Grok", "Claude", "ChatGPT"], ["Explore a topic and gather leads with Grok", "Check the sources behind what you find", "Turn useful findings into a structured brief"]],
  ["Connect Your Forms, Sheets, and Email With Make", "Map a workflow between forms, spreadsheets, documents, and email. Learn where AI can interpret information and where straightforward automation is enough.", ["Make"], ["Map a workflow between forms, spreadsheets, documents and email", "Tell where AI helps and where plain automation is enough"]],
  ["Build an Agent in n8n", "Connect an AI model to tools in n8n. Build a research-to-report workflow that takes a brief, retrieves information, and prepares a sourced draft for review.", ["n8n"], ["Connect an AI model to tools in n8n", "Build a research-to-report workflow", "Get a sourced draft back for review"]],
  ["Make It Useful Beyond the Workshop", "Test different inputs, troubleshoot failed steps, and add approval checkpoints. Learn how to adapt the setup for prospect research, competitor updates, or recurring reports.", ["n8n"], ["Test different inputs and fix failed steps", "Add approval checkpoints", "Adapt the setup for prospect research, competitor updates or recurring reports"]],
];

export const agenticCurriculum = {
  eyebrow: "Your Agentic AI Build Path",
  title: "Build an AI Agent in 5 Steps",
  sub: "Explore Claude, ChatGPT, Grok, n8n, and Make through practical tasks, then bring the pieces together in an agent workflow.",
  hint: "Tap a level to see what you build",
  unitName: "Level",
  groups: ["5 Levels, One Session"],
  units: levels.map(([title, desc, tools, items], i) => ({
    tab: String(i + 1),
    open: `Level ${i + 1}`,
    aria: `Level ${i + 1}, ${title}`,
    group: 0,
    bg: i,
    time: "",
    title,
    desc,
    tools: [], // no tool tiles on this page
    lists: [{ label: "After this level, you can", items }],
  })),
  logos: {
    Claude: mark(`${LOGOS}/claude-mark.svg`),
    ChatGPT: { src: `${CUA}/logos/chatgpt.webp` },
    Grok: mark("/images/v4/claude-workshop/grok-mark.svg"),
    Make: mark(`${LOGOS}/make-mark.svg`),
    n8n: mark(`${LOGOS}/n8n-mark.svg`),
  },
  // One background per level: a walk through the lake's evening, rose dusk (1) to night (5).
  backgrounds: {
    desktop: [1, 2, 3, 4, 5].map((n) => `${IMG}/levels/d${n}.webp`),
    mobile: [1, 2, 3, 4, 5].map((n) => `${IMG}/levels/m${n}.webp`),
  },
  bgMotion: true,
  labels: { tools: "Tools" },
};

// "What you'll learn": four numbered steps, each in its own lake colour. Card titles and lines are
// the live page's, verbatim; the title tightens the live "Learn to build agents that research, write,
// and move work forward".
export const agenticLearn = {
  eyebrow: "What You'll Learn",
  title: "Turn Research, Reports and Routine Tasks",
  cards: [
    { icon: "target", hue: "rose", b: "Give Your Agent a Clear Job", t: "Use Claude and ChatGPT to structure instructions, work with documents, and turn information into useful reports and drafts." },
    { icon: "magnifying-glass", hue: "lilac", b: "Build Research Into Your Workflow", t: "Explore research with Grok, then learn how to turn findings into competitor comparisons, prospect briefs, and content ideas." },
    { icon: "plugs-connected", hue: "periwinkle", b: "Connect Your Everyday Apps", t: "Use n8n and Make to connect AI with email, spreadsheets, and documents, reducing the manual work between steps." },
    { icon: "arrows-clockwise", hue: "lake", b: "Build, Test, and Reuse", t: "Bring instructions, tools, and review steps together. Test your agent on a real task and adapt it for the work you repeat." },
  ],
  hues: DARK_LAKE,
};

// Fee card: light, one CTA, no steps. The title is the live page's countdown-band line with the
// countdown dropped; the included labels are short new ones, each from a level or the FAQ.
const PA = "/images/v4/accelerator/pricing";
const PF = "/images/v4/fellowship/pricing";
export const agenticPricing = {
  eyebrow: "What's Included",
  title: "Do the Work Once. Build the Agent That Does It Forever.",
  cardTitle: "Agentic AI Workshop",
  cohortMetaPrefix: "On",
  cohortStart: "4 Dec · 7–9 PM IST",
  included: [
    [
      { label: "An agent brief that works", icon: `${PF}/file-text.svg` },
      { label: "Research with Grok", icon: `${PF}/globe-hemisphere-west.svg` },
      { label: "A Make workflow", icon: `${PF}/arrows-clockwise.svg` },
    ],
    [
      { label: "A research agent in n8n", icon: `${PF}/rocket-launch.svg` },
      { label: "Testing and approval checkpoints", icon: `${PA}/shield-check.svg` },
      { label: "No coding needed", icon: `${PA}/toolbox.svg` },
    ],
  ],
  iconTone: "white",
  light: true,
  nsdc: "",
  feeLabel: "Total value ₹499",
  fullFee: "Free",
  plansLine: "",
  primaryCta: { label: "Register for Free", href: "#register" }, 
  bookingAmount: "",
  bookingConfirmed: false,
  steps: [],
};

// FAQ. Source: "More Doubts?" on the live page (go.outskill.com/agentic-ai-ind): all eight questions
// and answers, curly apostrophes made straight. One plain list, no topic chips.
export const agenticFaq = {
  eyebrow: "COMMON QUESTIONS",
  title: "Everything You're Wondering About",
  items: [
    { q: "What is agentic AI?", a: "Agentic AI can work toward a goal across multiple steps, using connected tools to gather information or take actions. You define the task, its boundaries, and the points where it needs your approval." },
    { q: "Who is this workshop for?", a: "Professionals, founders, and freelancers who want to understand how to build AI agents for recurring work. Bring a task you know well, such as preparing research, compiling updates, or drafting follow-ups." },
    { q: "Is this focused on one AI tool?", a: "No. The workshop focuses on how agents are built: instructions, context, tools, and testing. You'll see how these pieces work together across a practical setup." },
    { q: "What will we build?", a: "We'll work through a research agent that takes a brief and prepares a report with sources. You'll learn how to test the result and adapt the process to other tasks." },
    { q: "Do I need coding experience?", a: "No, you don't need any coding experience for this workshop." },
    { q: "Is this recorded?", a: "It is not a recorded course you watch on your own time. Once you register, we send you a Zoom link on email and WhatsApp, and you join at the scheduled time. Some sessions run on Zoom Simulive, where the strongest version of the class plays at a set time. Either way, real people from our team are in the chat answering as many questions as they can. We do it this way because almost nobody finishes recorded courses, and a set time gets you to show up. All our paid programs are taught completely live." },
    { q: "Why are you doing this for free?", a: "Our goal is to teach AI to 100 million people by 2027. AI changes fast, sometimes every week, and staying ahead matters. We do have paid programs, but we wanted a way to teach as many people as possible for free. That is why we try to run these sessions every day, for people all over the world." },
    { q: "Will I be asked to buy something?", a: "The session is free and you never have to buy anything. During the session, we do share limited-time offers on our paid programs. These are only for people attending and are not available directly on our website. Less than 1% of our free learners join a paid program, and that is what allows us to keep teaching millions of people for free." },
  ],
};

// Why it's free: the same copy as the Claude Workshop; the perk cards take the lake's blues and the
// section accent is the lake's light blue (no rose or lilac here).
const PERK_ORDER = ["sky", "ice", "lake", "mist"];
export const agenticWhyFree = {
  ...claudeWorkshopWhyFree,
  perks: claudeWorkshopWhyFree.perks.map((p, i) => ({ ...p, hue: PERK_ORDER[i] ?? p.hue })),
  perkHues: WATER,
  globe: undefined, // the lake keeps the default globe
  accent: "#9dbbe6",
};
