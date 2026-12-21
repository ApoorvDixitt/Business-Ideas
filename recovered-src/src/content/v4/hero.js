import { getBootcampSaturday, formatBootcampDate } from "../../utils/dates";

const photo = (n) => `/images/v4/homepage/hero/dl${n}.webp`;

const plain = (text) => [{ text }];

// One fixed headline for every learner: it types in once on load and then stays put as the learners change.
const HEADLINE = {
  line1: "Build the AI skills",
  line2: plain("to transform the way you work"),
  subline: "Create AI assistants, apps, and automations for the work you already do. Start with the free, hands-on Gen AI Training.",
};

export const hero = {
  startDate: formatBootcampDate(getBootcampSaturday()),
  startTime: "10 AM IST",
  labels: { startDate: "Start Date", startTime: "Start Time" },
  lead: {
    modalTitle: "Almost there",
    modalSubtitle: "Tell us who to save your seat for.",
    modalCta: "Continue",
  },
  cta: { label: "Begin with free Training", href: "https://applications.outskill.com/4990/24241" },
  mobile: {
    headline: "Build the AI skills to transform the way you work",
    subline: "Create AI assistants, apps, and automations for the work you already do. Start with the free, hands-on Gen AI Training.",
  },
  slideDurationMs: 8000,
  learners: [
    {
      slug: "manisha",
      img: photo(1),
      line1: HEADLINE.line1,
      line2: HEADLINE.line2,
      subline: HEADLINE.subline,
      chips: ["Returned to building", "Built with AI again", "Built across two ventures"],
      name: "Manisha Gupta",
      program: "Product Leader, WearVedic",
      quote: "I went from leading products to building hands-on with AI again.",
      arrowColor: "#978476",
      cardTint: "#d7c2b7",
    },
    {
      img: photo(2),
      line1: HEADLINE.line1,
      line2: HEADLINE.line2,
      subline: HEADLINE.subline,
      chips: ["Built AI product", "Acquired by 2 firms", "White-labelled twice"],
      slug: "vidhya",
      name: "Vidhya Govindan",
      program: "AI Product Builder",
      quote: "I went from non-tech to building an AI product acquired by companies.",
      arrowColor: "#523826",
      cardTint: "#ddc2b1",
    },
    {
      img: photo(3),
      line1: HEADLINE.line1,
      line2: HEADLINE.line2,
      subline: HEADLINE.subline,
      chips: ["Landed AI role", "Won freelance gig", "Strengthened portfolio"],
      slug: "parimala",
      name: "Parimala Marpaka",
      program: "AI Prompt Engineer",
      quote: "I moved into an AI role and started winning paid client work.",
      arrowColor: "#394b38",
      cardTint: "#c5cfbe",
    },
    {
      img: photo(4),
      line1: HEADLINE.line1,
      line2: HEADLINE.line2,
      subline: HEADLINE.subline,
      chips: ["Expanded consulting scope", "Entered strategy work", "Entered sales work"],
      slug: "lan",
      name: "Lan Xie",
      program: "Business Consultant",
      quote: "I used AI to expand beyond finance into strategy and sales.",
      arrowColor: "#72342e",
      cardTint: "#e0b3ae",
    },
    {
      img: photo(5),
      line1: HEADLINE.line1,
      line2: HEADLINE.line2,
      subline: HEADLINE.subline,
      chips: ["Launched AI-run brand", "Took over tech ops", "Became AI-first builder"],
      slug: "naveli",
      name: "Naveli Garg",
      program: "AI Business Builder, WearVedic",
      quote: "I went from no coding confidence to running a business with AI.",
      arrowColor: "#59371a",
      cardTint: "#e3c0ab",
    },
    {
      img: photo(6),
      line1: HEADLINE.line1,
      line2: HEADLINE.line2,
      subline: HEADLINE.subline,
      chips: ["Landed new role", "Expanded into LLMs", "Gained AI confidence"],
      slug: "shreenidhi",
      name: "Shreenidhi Sudhakar",
      program: "ML Engineer",
      quote: "I broadened from ML to AI products and landed a new role.",
      arrowColor: "#25272a",
      cardTint: "#cdc5c1",
    },
    {
      img: photo(7),
      line1: HEADLINE.line1,
      line2: HEADLINE.line2,
      subline: HEADLINE.subline,
      chips: ["Landed AI systems role", "Switched career to AI", "Built dubbing platform"],
      slug: "rahul",
      name: "Rahul Kapoor",
      program: "AI Systems Developer",
      quote: "I turned a layoff into a career building AI systems.",
      arrowColor: "#897050",
      cardTint: "#dcc8b2",
    },
    {
      slug: "piyush",
      img: photo(8),
      mobileImg: "/images/v4/homepage/hero/mobile/piyush-malik.webp",
      line1: HEADLINE.line1,
      line2: HEADLINE.line2,
      subline: HEADLINE.subline,
      chips: ["Landed AI consultant role", "Moved from medicine", "Won direct hire"],
      name: "Piyush Malik",
      program: "AI Consultant, Redcliffe Labs",
      quote: "I went from doctor to AI consultant at Redcliffe Labs.",
      arrowColor: "#593839",
      cardTint: "#dfb7c2",
    },
    {
      slug: "sambit",
      img: photo(9),
      mobileImg: "/images/v4/homepage/hero/mobile/sambit-swarup.webp",
      line1: HEADLINE.line1,
      line2: HEADLINE.line2,
      subline: HEADLINE.subline,
      chips: ["Won 3 clients", "Launched ODIV Engage", "Gained Meta approval"],
      name: "Sambit Swarup",
      program: "Founder, ODIV Engage",
      quote: "I built ODIV Engage and won three clients.",
      arrowColor: "#44382e",
      cardTint: "#ced9df",
    },
    {
      slug: "vignesh",
      img: photo(10),
      mobileImg: "/images/v4/homepage/hero/mobile/vignesh-murthy.webp",
      line1: HEADLINE.line1,
      line2: HEADLINE.line2,
      subline: HEADLINE.subline,
      chips: ["Won funding approval", "Built 2 apps", "Built for $1,500"],
      name: "Vignesh Murthy",
      program: "",
      quote: "I built two apps for $1,500 and won funding approval.",
      arrowColor: "#464843",
      cardTint: "#b0d3df",
    },
    {
      slug: "nimith",
      img: photo(11),
      mobileImg: "/images/v4/homepage/hero/mobile/nimith-jain.webp",
      line1: HEADLINE.line1,
      line2: HEADLINE.line2,
      subline: HEADLINE.subline,
      chips: ["Earned faculty role", "Built autonomous agents", "Built RAG systems"],
      name: "Nimith Jain",
      program: "Professor of Practice",
      quote: "I was selected as Professor of Practice after building AI solutions.",
      arrowColor: "#554e3b",
      cardTint: "#cbdfd1",
    },
    {
      slug: "tamara",
      img: photo(12),
      mobileImg: "/images/v4/homepage/hero/mobile/tamara-gordon.webp",
      line1: HEADLINE.line1,
      line2: HEADLINE.line2,
      subline: HEADLINE.subline,
      chips: ["Moved into AI role", "Built internal AI tools"],
      name: "Tamara Gordon",
      program: "AI-focused role",
      quote: "I moved from Customer Success into an AI-focused role.",
      arrowColor: "#98806c",
      cardTint: "#dfb1a8",
    },
    {
      slug: "angela",
      img: photo(13),
      mobileImg: "/images/v4/homepage/hero/mobile/angela-k.webp",
      line1: HEADLINE.line1,
      line2: HEADLINE.line2,
      subline: HEADLINE.subline,
      chips: ["Earned a promotion", "Led venture-fund build", "Shipped AI automations"],
      name: "Angela K",
      program: "",
      quote: "I earned a promotion within a week of the bootcamp.",
      arrowColor: "#5d5249",
      cardTint: "#b2c5df",
    },
    {
      slug: "max",
      img: photo(14),
      mobileImg: "/images/v4/homepage/hero/mobile/max-miller.webp",
      line1: HEADLINE.line1,
      line2: HEADLINE.line2,
      subline: HEADLINE.subline,
      chips: ["Helped raise $100K+", "Built fundraising deck", "Created 5 donor versions"],
      name: "Max Miller",
      program: "",
      quote: "My AI-made deck helped a conservation charity raise $100,000+.",
      arrowColor: "#8c6641",
      cardTint: "#dfb49a",
    },
    {
      slug: "paavani",
      img: photo(15),
      mobileImg: "/images/v4/homepage/hero/mobile/paavani-jella.webp",
      line1: HEADLINE.line1,
      line2: HEADLINE.line2,
      subline: HEADLINE.subline,
      chips: ["Landed Amazon L6 role", "Won 3 offers", "Won 5 paying customers"],
      name: "Paavani Jella",
      program: "Amazon",
      quote: "I landed an Amazon L6 role and sold my AI workflow.",
      arrowColor: "#5c392c",
      cardTint: "#dfbcb5",
    },
  ],
};

// Mobile chip anchors (Figma 279:1889). left is percent of hero width, top is px from hero top.
export const MOBILE_CHIPS = [
  { left: (170 / 375) * 100, top: 503 },
  { left: (100 / 375) * 100, top: 469 },
  { left: (129 / 375) * 100, top: 430 },
];

// Chip positions as percent of the 429×488 learner frame.
const CHIP_BASE = [
  { top: 19, left: -14.7 },
  { top: 63.5, left: -10 },
  { top: 26.4, left: 78.8 },
];
const SLIDE_JITTER = [0, 6, -6, 4, -4, 5, -5];
const SIDE_JITTER = [0, 3, -3, 2, -2, 3, -3];

// A learner with two outcomes uses the first and the third slot.
const TWO_CHIP_SLOTS = [0, 2];

export function chipPosition(slideIndex, chipIndex, chipCount = 3) {
  const slot = chipCount === 2 ? TWO_CHIP_SLOTS[chipIndex] : chipIndex;
  const base = CHIP_BASE[slot];
  const vertical = SLIDE_JITTER[slideIndex % SLIDE_JITTER.length] * (slot === 1 ? -1 : 1);
  const horizontal = SIDE_JITTER[slideIndex % SIDE_JITTER.length];
  return { top: base.top + vertical, left: base.left + horizontal };
}

// Visitors outside India see these learners first, in this order, then the rest (in their usual order).
// Visitors in India see the usual order. Both the desktop and the mobile hero read hero.learners.
const OUTSIDE_INDIA_FIRST = ["manisha", "parimala", "lan", "tamara", "naveli", "angela", "max"];
const USUAL_ORDER = [...hero.learners];

/** Puts hero.learners in the right order for the visitor. Call before the hero first renders. */
export function arrangeLearners(region) {
  const first = OUTSIDE_INDIA_FIRST.map((slug) => USUAL_ORDER.find((l) => l.slug === slug)).filter(Boolean);
  const rest = USUAL_ORDER.filter((l) => !first.includes(l));
  hero.learners.splice(0, hero.learners.length, ...(region === "out" ? [...first, ...rest] : USUAL_ORDER));
}
