import { currentCohortMonth } from "../../utils/dates";

const GEN_BOOTCAMP_START = currentCohortMonth();
const ENG_BOOTCAMP_START = currentCohortMonth();

const CL = "/images/v4/accelerator/curriculum/logos";
const logo = (file, inset) => ({ src: `${CL}/${file}`, ...(inset ? { inset } : {}) });

const AM = "/images/v4/accelerator/mentors";
const FM = "/images/v4/fellowship/mentors";
const EM = "/images/v4/accelerator/eap-mentor";
const PP = "/images/v4/accelerator/pricing";

export const fourteenDayBootcampFaq = {
  eyebrow: "Common questions",
  title: "Everything you're wondering about",
  items: [
    { q: "When are the classes scheduled? Will they be on weekdays or weekends?", a: "Weekdays (Mon-Fri): 7:30 PM to 11:00 PM IST | Weekends (Sat-Sun): 10:00 AM to 7:00 PM IST" },
    { q: "Will recordings of the sessions be provided?", a: "Yes, all sessions are recorded and available for 12 months after program completion." },
    { q: "How much hands-on practice will I get during the program?", a: "70% of the training is hands-on, plus 30+ additional hours of pure practice during office hours." },
    { q: "Will I be able to build real AI projects by the end of this program?", a: "Yes, you'll build multiple functioning AI applications and complete projects with mentor guidance." },
    { q: "I'm not technical. Will I still benefit from this AI training?", a: "Absolutely! Our program is designed for both technical and non-technical professionals with no coding experience required." },
    { q: "Do I need a high-performance computer to complete the AI projects in this program?", a: "A standard laptop is sufficient." },
    { q: "How is this different from other AI courses available online?", a: "We focus on building real applications with industry experts, combining structured learning with personalized mentorship." },
    { q: "Will I have mentors guiding me throughout the 14 days?", a: "Yes, industry experts guide the 7-day training, plus dedicated mentorship during the 30+ hours of office hours." },
    { q: "What's the difference between the 7-day program and the 14-day program?", a: "The 14-day program includes everything in the 7-day training plus 30+ hours of mentor-guided project development." },
    { q: "How long will I have access to the training recordings?", a: "12 months from the program end date, giving you ample time to revisit and perfect your skills." },
    { q: "I'm a busy professional with limited time. Can I still benefit from the program?", a: "Yes, our evening/weekend schedule and recordings are designed for busy professionals to maximize learning with minimal disruption." },
  ],
};

export const fourteenDayBootcampPricing = {
  eyebrow: "Enrolment",
  title: "Everything in the Bootcamp, in one fee.",
  cardTitle: "14-Day AI Generalist Bootcamp",
  cohortStart: "",
  cohortMetaPrefix: "Next cohort starts",
  included: [
    [
      { label: "7 days of AI training", icon: `${PP}/broadcast.svg` },
      { label: "30+ hours of mentored office hours", icon: `${PP}/chalkboard-teacher.svg` },
      { label: "AI tool deep dives and workflows", icon: `${PP}/toolbox.svg` },
    ],
    [
      { label: "Personalized project guidance", icon: `${PP}/graduation-cap.svg` },
      { label: "Advanced project portfolio development", icon: `${PP}/hand-coins.svg` },
      { label: "1 year of AI updates", icon: `${PP}/calendar-check.svg` },
    ],
  ],
  feeLabel: "Full fee",
  fullFee: "₹2,50,000",
  plansLine: "Payment plans available",
  primaryCta: { label: "Join the Bootcamp", href: "https://applications.outskill.com/4990/24249" },
  secondaryCta: { label: "Talk to an advisor", href: "mailto:admissions@outskill.com" },
  refund: { label: "Full refund within 7 days of enrolling", icon: `${PP}/shield-check.svg` },
  bookingAmount: "₹10,000",
  bookingConfirmed: true,
  stepsLabel: "How enrolment works",
  steps: [
    { title: "Block your seat", description: "₹10,000 holds your place", icon: `${PP}/ticket.svg` },
    { title: "Complete payment", description: "In full or on a payment plan", icon: `${PP}/credit-card.svg` },
    { title: "1:1 onboarding call", description: "30 minutes, ready for Day 1", icon: `${PP}/video-camera.svg` },
  ],
};

export const fourteenDayBootcampCurriculum = {
  eyebrow: "14-day schedule",
  title: "14 days. Real skills. Shipped projects.",
  sub: "Seven days of training, seven days of mentored office hours. You leave with things you built.",
  slots: {
    training: { range: "10:00 AM - 1:00 PM", short: "10 AM - 1 PM", mins: 180, wide: "Training session", hours: "3 hours" },
    office: { range: "Flexible", short: "Q&A", mins: 1800, wide: "30+ hours mentored", hours: "30+ hours" },
  },
  weeks: [
    { label: "Training", first: 0 },
    { label: "Office Hours", first: 7 },
  ],
  days: [
    {
      slot: "training",
      title: "Foundations of AI and LLMs",
      desc: "Build a solid understanding of how AI and Large Language Models work — the essential foundation for everything that follows.",
      bullets: [
        "Understand how Large Language Models like GPT-4 work and process language",
        "Learn to host LLMs locally using Ollama",
        "Explore the AI playground to test and experiment with different models",
        "Build your first prompts with structured, repeatable patterns",
      ],
      tools: ["Claude", "ChatGPT", "Ollama"],
    },
    {
      slot: "training",
      title: "Building Voice Agents and MCPs",
      desc: "Create voice-enabled AI agents that can listen, respond, and act across channels and tools.",
      bullets: [
        "Master techniques for creating voice-enabled AI agents",
        "Learn how to develop Multimodal Conversational Personas (MCPs)",
        "Understand how to integrate voice recognition with language models",
        "Build a voice agent that responds to real-world commands",
      ],
      tools: ["Vapi", "Retell AI"],
    },
    {
      slot: "training",
      title: "Building AI Clones",
      desc: "Train and deploy personalized AI assistants that mirror your voice, expertise, or brand.",
      bullets: [
        "Master techniques for creating personalized AI assistants",
        "Learn how to train models on specific voices, writing styles, or expertise areas",
        "Build a custom AI clone with personalized responses",
        "Understand ethical considerations in AI personalization",
      ],
      tools: ["Vapi", "Claude"],
    },
    {
      slot: "training",
      title: "AI-Generated Media",
      desc: "Produce AI-generated video, images, and audio for marketing and storytelling — from prompts to polished content.",
      bullets: [
        "Master techniques for creating AI-generated videos, images, and audio",
        "Learn advanced prompting for visual and audio content",
        "Combine multiple media types for compelling creative output",
        "Create a short AI-generated video with custom prompts",
      ],
      tools: ["Midjourney", "Kling AI"],
    },
    {
      slot: "training",
      title: "AI Automations Deep Dive",
      desc: "Design end-to-end automation workflows that connect AI tools, triggers, and actions.",
      bullets: [
        "Master building end-to-end AI automation workflows",
        "Connect multiple AI tools for complex processes",
        "Build automated workflows that process information and take action",
        "Optimize AI systems for reliability and performance",
      ],
      tools: ["n8n", "Airtable", "Gmail"],
    },
    {
      slot: "training",
      title: "Building AI Agents",
      desc: "Build autonomous AI agents that plan, reason, and execute multi-step tasks.",
      bullets: [
        "Create autonomous AI agents that solve complex problems",
        "Orchestrate AI systems to perform sophisticated multi-step tasks",
        "Design agents that can reason, plan, and execute effectively",
        "Build a multi-agent system that collaborates to solve problems",
      ],
      tools: ["Relevance AI", "n8n"],
    },
    {
      slot: "training",
      title: "Vibe Coding",
      desc: "Ship products without writing code — turn ideas into working applications in a day.",
      bullets: [
        "Master vibe coding to build products without traditional coding",
        "Translate ideas into functional applications using AI",
        "Deploy a working app that real people can use",
        "Iterate and refine products through AI-assisted development",
      ],
      tools: ["Lovable", "Supabase", "Cursor"],
    },
    {
      slot: "office",
      title: "Days 8–14: Mentored Project Development",
      desc: "Apply your skills with 30+ hours of office hours, mentor feedback, and expert support to build and refine real-world AI projects.",
      bullets: [
        "30+ hours of office hours with mentors",
        "Personalized feedback on your projects and implementations",
        "Work with industry experts to overcome challenges",
        "Ship a complete, real-world AI project by the end",
      ],
      tools: [],
    },
  ],
  logos: {
    Claude: logo("claude.webp"),
    ChatGPT: logo("chatgpt.webp"),
    Ollama: logo("ollama.webp"),
    Vapi: logo("vapi.webp"),
    "Retell AI": logo("retell-ai.webp"),
    Midjourney: logo("midjourney.webp"),
    "Kling AI": logo("kling-ai.webp"),
    n8n: logo("n8n.webp"),
    Airtable: logo("airtable.webp"),
    Gmail: logo("gmail.webp"),
    "Relevance AI": logo("relevance-ai.webp"),
    Lovable: logo("lovable.webp"),
    Supabase: logo("supabase.webp"),
    Cursor: logo("cursor.webp"),
  },
  backgrounds: {
    desktop: [1, 2, 3, 4].map((n) => `/images/v4/accelerator/curriculum/backgrounds/d${n}.webp`),
    mobile: [1, 2, 3, 4].map((n) => `/images/v4/accelerator/curriculum/backgrounds/m${n}.webp`),
  },
  labels: {
    day: "Session",
    dayOf: "of",
    timezone: "IST",
    hour: "Hour",
    hourOf: "of",
    weekGroup: "Phase",
    desktopHint: "Click to see all 8 sessions",
    mobileHint: "Scroll for all 8 sessions",
    fullSchedule: "Full schedule",
    close: "Close",
    tools: "Tools",
  },
};

export const fourteenDayBootcampWhoItsFor = {
  eyebrow: "Unlock AI-Driven Growth",
  title: "Supercharge Your\nCareer with AI",
  rolesLabel: "Go From Here",
  goalsLabel: "Where it takes you",
  roles: [
    { name: "Data Analyst", unit: "working with data", label: "Data Analyst working with data", line1: "Your reports take hours to build", line2: "Let AI surface insights while you ask the next question.", primary: 0, secondary: 1 },
    { name: "Marketer", unit: "growing brands", label: "Marketer growing brands", line1: "Content, campaigns, and briefs pile up", line2: "Ship ten times more with AI-generated creative.", primary: 2, secondary: 1 },
    { name: "Developer", unit: "building products", label: "Developer building products", line1: "Boilerplate and debugging eat your day", line2: "Build and ship features faster with AI-assisted code.", primary: 0, secondary: -1 },
    { name: "Strategist", unit: "advising teams", label: "Strategist advising teams", line1: "Research and decks take the whole week", line2: "Turn AI into your fastest thinking partner.", primary: 1, secondary: 0 },
    { name: "Operations", unit: "running processes", label: "Operations running processes", line1: "Repetitive tasks slow everything down", line2: "Automate the busywork with agents you build.", primary: 1, secondary: 2 },
  ],
  goals: [
    { name: "Tech Professional", sub: "Solve problems with code, systems, and digital tools" },
    { name: "Business Strategist", sub: "Make decisions, plan growth, and align teams toward goals" },
    { name: "Creative Marketer", sub: "Craft compelling stories, engage audiences, and build brand impact" },
  ],
  node: { name: "AI-Powered Professional", sub: "Master all three domains" },
  notFor: {
    text: "Not for you if you want to become an ML researcher or AI engineer. Building as an engineer?",
    linkLabel: "See the AI Engineering Bootcamp →",
    href: "/workshops/engineering-ai-bootcamp",
  },
};

export const fourteenDayBootcampHero = {
  image: "/images/v4/bootcamp/14-day-bootcamp.webp",
  eyebrow: "7 Days Training · 7 Days Office Hours",
  headline: "AI Generalist Bootcamp",
  sub: "Master AI Tools and Development through an Intensive Hands-On Learning Experience",
  facts: [
    { label: "Duration", value: "14 days total" },
    { label: "Format", value: "Office Hours" },
    { label: "Start Date", value: "" },
    { label: "Schedule", value: "Evenings & weekends" },
  ],
  primary: { label: "Apply Now", href: "https://applications.outskill.com/4990/24249" },
  // TODO: link the brochure later
  // secondary: { label: "Download the brochure", href: "https://applications.outskill.com/4990/24249" },
};

export const fourteenDayBootcampStickyBar = {
  title: "14-Day AI Generalist Bootcamp",
  starts: "7 days training · 7 days office hours",
  cta: { label: "Apply Now", href: "https://applications.outskill.com/4990/24249" },
  mobile: {
    title: "14-Day AI Bootcamp",
    starts: "7 days training + office hours",
    cta: { label: "Apply Now", href: "https://applications.outskill.com/4990/24249" },
  },
  silent: true,
};

export const generalistBootcampStickyBar = {
  title: "3-Day Generative AI Bootcamp",
  starts: "3 days · 20 hours · 7 sessions",
  cta: { label: "Join the Bootcamp", href: "https://applications.outskill.com/4990/24247" },
  price: { now: "₹9,999" },
  mobile: {
    title: "3-Day Gen AI Bootcamp",
    starts: "3 days · 20 hours",
    cta: { label: "Join Now", href: "https://applications.outskill.com/4990/24247" },
  },
  silent: true,
};

export const engineeringBootcampStickyBar = {
  title: "2-Day Engineering AI Bootcamp",
  starts: "2 days · 16 hours · 6 sessions",
  cta: { label: "Join the Bootcamp", href: "https://applications.outskill.com/4990/24248" },
  price: { now: "₹9,999" },
  mobile: {
    title: "2-Day Eng AI Bootcamp",
    starts: "2 days · 16 hours",
    cta: { label: "Join Now", href: "https://applications.outskill.com/4990/24248" },
  },
  silent: true,
};

export const generalistBootcampWhoItsFor = {
  eyebrow: "Built for the work you do",
  title: "Who Is This Bootcamp For?",
  rolesLabel: "Your role",
  goalsLabel: "What you'll do",
  roles: [
    { name: "Professional", unit: "marketing, sales, operations, product, finance", label: "Professional in marketing, sales, operations, product or finance", line1: "You use AI, but your workload hasn't changed.", line2: "Get reports done faster, build a work assistant, and automate daily tasks.", primary: 0, secondary: 1 },
    { name: "Consultant", unit: "client work, research, recommendations", label: "Consultant — client work, research, recommendations", line1: "AI gives you answers when you need client-ready work.", line2: "Turn research into recommendations and build tools to show clients.", primary: 1, secondary: 0 },
    { name: "Independent Professional", unit: "freelancing, content, services", label: "Independent Professional — freelancing, content, services", line1: "You've tried AI. But you're still doing everything yourself.", line2: "Expand your services, build your own website and tools.", primary: 1, secondary: 2 },
    { name: "Founder", unit: "building and running a business", label: "Founder — building and running a business", line1: "You see AI's potential. You need it working in your business.", line2: "Turn ideas into prototypes and delegate routine work to AI.", primary: 2, secondary: -1 },
  ],
  goals: [
    { name: "Work smarter", sub: "Automate your workload" },
    { name: "Build tools", sub: "Apps and assistants for your work" },
    { name: "Create content", sub: "Visuals, videos and marketing assets" },
  ],
  node: { name: "The Bootcamp", sub: "3 days for every role" },
  notFor: {
    text: "Built for professionals who want to use AI in their work. No coding experience needed. Want to build AI systems with code?",
    linkLabel: "Explore the AI Engineering Bootcamp →",
    href: "/workshops/engineering-ai-bootcamp",
  },
};

export const engineeringBootcampWhoItsFor = {
  eyebrow: "Built for engineers",
  title: "Who is this Bootcamp for?",
  rolesLabel: "Your role",
  goalsLabel: "What you'll build",
  roles: [
    { name: "Software Engineer", unit: "building and maintaining applications", label: "Software Engineer — building and maintaining applications", line1: "You use AI to write code. Now you need to build systems that use AI.", line2: "Work across your codebase, build agents, and make AI work with your data.", primary: 0, secondary: 1 },
    { name: "Technical Lead", unit: "guiding engineering teams and technical decisions", label: "Technical Lead — guiding engineering teams and technical decisions", line1: "Your team is trying AI. You need a repeatable way to build with it.", line2: "Bring structure to AI-assisted development and design inspectable agent workflows.", primary: 0, secondary: 2 },
    { name: "Independent Developer", unit: "building products and solutions for clients", label: "Independent Developer — building products and solutions for clients", line1: "You can build apps. Now clients want AI inside them.", line2: "Add AI features, build research agents, and prototype knowledge assistants.", primary: 1, secondary: 2 },
    { name: "Technical Founder", unit: "turning product ideas into working software", label: "Technical Founder — turning product ideas into working software", line1: "Your AI product idea needs more than a chatbot.", line2: "Choose the right architecture, build a working prototype, and understand the trade-offs.", primary: 2, secondary: -1 },
  ],
  goals: [
    { name: "Ship AI features", sub: "At work and in products" },
    { name: "Build agents", sub: "That act on tools and data" },
    { name: "Ground AI in data", sub: "RAG and document assistants" },
  ],
  node: { name: "The Bootcamp", sub: "2 days for every engineer" },
  notFor: {
    text: "This is a code-based Bootcamp for engineers and developers. It focuses on building AI applications, not training foundation models from scratch. Not writing code?",
    linkLabel: "Explore the Generative AI Bootcamp →",
    href: "/workshops/generative-ai-bootcamp",
  },
};

export const generalistBootcampFaq = {
  eyebrow: "Common questions",
  title: "Everything you're wondering about",
  items: [
    { q: "What does the Bootcamp cost?", a: "₹9,999 in India, $999 internationally. One payment. Every session, every recording, every file included." },
    { q: "How is this different from the free 2-Day Mastermind?", a: "The Mastermind shows you what Gen AI can do. The Bootcamp is where you build with it. Twenty hours instead of sixteen. Seven sessions instead of five. Two of those sessions, AI Workflows & Connectors and autonomous agents on n8n, are not in the free programme at all. You leave the Mastermind with notes. You leave the Bootcamp with a live web app, a working agent, an AI assistant and an ad film." },
    { q: "Do I need to know how to code?", a: "No. Not a single session requires it. You will deploy a working web app and an autonomous agent without writing code. If you already code, you will move faster and the n8n and API work will take you further." },
    { q: "Day 3 is only three hours. Is this really three days?", a: "Day 1 and Day 2 run 10:00 AM to 7:00 PM. Day 3 is a focused three-hour evening session, because the creative work lands better as one block than as a padded day. Twenty hours of live instruction in total. We would rather tell you that than sell you filler." },
    { q: "What do I actually walk away with?", a: "A deployed web app. An autonomous n8n agent running a real process. An AI assistant grounded in your own documents. An HD ad film. And a prompt library you will use every week after." },
    { q: "Is it live or recorded?", a: "Live. Every session, every mentor, in the room with you." },
    { q: "What are the timings?", a: "All sessions run on IST. Day 1 and Day 2 are 10:00 AM to 7:00 PM IST. Day 3 is 7:00 PM to 10:00 PM IST." },
    { q: "Is there a certificate?", a: "Yes. You get it for what you build, not for showing up." },
  ],
};

export const generalistBootcampMentors = {
  eyebrow: "Expert-led learning",
  title: "Learn directly from AI Leaders",
  people: [
    { name: "KVS Dileep", role: "Head of Gen AI Education", image: `${AM}/kvs-dileep.webp` },
    { name: "Sidharth", role: "Head of Product, Outskill", image: `${AM}/sidharth.webp` },
    { name: "Priyanku Samrah", role: "AI Practitioner", image: `${FM}/priyanku-samrah.webp` },
    { name: "Shantanu Tungare", role: "AI Film Maker, Bulb Chamka", image: `${FM}/shantanu-tungare.webp` },
    { name: "Raghuveer Nishtala", role: "AI Strategy Consultant | AI Educator", image: `${FM}/raghuveer-nishtala.webp` },
  ],
};

export const engineeringBootcampMentors = {
  eyebrow: "Expert-led learning",
  title: "Learn directly from AI Leaders",
  people: [
    { name: "Sidharth", role: "Head of Product, Outskill", image: `${AM}/sidharth.webp` },
    { name: "KVS Dileep", role: "Head of Gen AI Education", image: `${AM}/kvs-dileep.webp` },
    { name: "Divij Bajaj", role: "Data & Applied Scientist, Microsoft", image: `${EM}/eapm2.webp` },
    { name: "Akhil Kumar", role: "Founder, Buildable Labs", image: `${FM}/akhil-kumar.webp` },
    { name: "Paras Madan", role: "AI Engineer, Athena AI", image: `${EM}/eapm1.webp` },
  ],
};

export const generalistBootcampCurriculum = {
  totalHours: 20,
  eyebrow: "YOUR 3-DAY BUILD PLAN",
  title: "Stop asking AI for answers, start building with it.",
  sub: "Learn the method, see it in action, and put it to work. Across three days, explore workflows, apps, assistants, agents, and creative production.",
  slots: {
    morning: { range: "10:00 AM - 1:00 PM", short: "10 AM - 1 PM", mins: 180, wide: "3-hour morning", hours: "3 hours" },
    afternoon: { range: "1:45 PM - 3:45 PM", short: "1:45 - 3:45 PM", mins: 120, wide: "2-hour afternoon", hours: "2 hours" },
    late: { range: "4:00 PM - 6:00 PM", short: "4 - 6 PM", mins: 120, wide: "2-hour session", hours: "2 hours" },
    fullday: { range: "10:15 AM - 3:00 PM", short: "10 AM - 3 PM", mins: 285, wide: "4.5-hour session", hours: "4.5 hours" },
    long: { range: "3:30 PM - 6:00 PM", short: "3:30 - 6 PM", mins: 150, wide: "2.5-hour session", hours: "2.5 hours" },
    evening: { range: "7:00 PM - 10:00 PM", short: "7 - 10 PM", mins: 180, wide: "3-hour evening", hours: "3 hours" },
    grad: { range: "10:00 PM", short: "10 PM", mins: 60, wide: "Graduation", hours: "1 hour" },
  },
  weeks: [
    { label: "Day 1", first: 0 },
    { label: "Day 2", first: 3 },
    { label: "Day 3", first: 5 },
  ],
  days: [
    {
      slot: "morning",
      title: "Get better work done with AI",
      desc: "Give AI the context and instructions it needs to produce useful, repeatable results.",
      bullets: [
        "Understand how AI models work and why outputs go wrong",
        "Write clearer prompts and save instructions for repeat tasks",
        "Choose AI tools around the work you actually do",
        "Create a simple web-based tool using Claude Artifacts",
      ],
      tools: ["Claude", "ChatGPT", "Gemini"],
    },
    {
      slot: "afternoon",
      title: "Build workflows around your real work",
      desc: "Connect your tools, information, and AI to handle a task across multiple steps.",
      bullets: [
        "Break a recurring task into a clear AI workflow",
        "Turn research and data into useful reports and presentations",
        "Connect AI to the tools and information you already use",
        "Map a workflow for research, analysis, or reporting in your role",
      ],
      tools: ["Claude", "Perplexity", "NotebookLM"],
    },
    {
      slot: "late",
      title: "Turn your idea into a working app",
      desc: "Use plain language to build, test, and publish something people can use.",
      bullets: [
        "Plan what your app should do before you build",
        "Create and refine it with AI app builders",
        "Understand databases, APIs, and publishing without getting lost in code",
        "Build a personal portfolio website or prototype a tool for your work",
      ],
      tools: ["Lovable", "Bolt", "Replit"],
    },
    {
      slot: "fullday",
      title: "Build an AI assistant for a specific job",
      desc: "Give AI your instructions, examples, and documents so it can help in the way you need.",
      bullets: [
        "Structure system prompts for consistent behaviour",
        "Build assistants that use your documents and working style",
        "Explore agents that research, create, and carry out multi-step tasks",
        "Design an assistant for content, research, or answering questions from your documents",
      ],
      tools: ["Claude", "ChatGPT"],
    },
    {
      slot: "long",
      title: "Put repetitive tasks on autopilot",
      desc: "Build an n8n workflow that connects your apps and takes action when something happens.",
      bullets: [
        "Set up triggers, actions, and decision steps",
        "Use AI to classify information and prepare responses",
        "Test your workflow and decide where human review belongs",
        "Build an email workflow that sorts inquiries and prepares replies",
      ],
      tools: ["n8n", "Gmail"],
    },
    {
      slot: "evening",
      title: "Create images and videos with AI",
      desc: "Take an idea through scripting, visuals, voiceover, and video production.",
      bullets: [
        "Turn a creative brief into prompts and a storyboard",
        "Generate images and turn them into video",
        "Bring voice, music, and visuals together into a finished piece",
        "Follow an end-to-end ad film or short-form video workflow",
      ],
      tools: ["ChatGPT", "Higgsfield", "ElevenLabs", "Suno"],
    },
    {
      slot: "grad",
      title: "Take it into your next workday",
      desc: "Review what you've learned, share your work, and choose what you'll apply first.",
      bullets: [
        "Showcase what you worked on",
        "Review the resources for continued practice",
        "Leave with a clear next step for your work",
      ],
      tools: [],
    },
  ],
  logos: {
    Claude: logo("claude.webp"),
    ChatGPT: logo("chatgpt.webp"),
    Gemini: { src: "/images/v4/fellowship/curriculum/logos/gemini.svg", inset: "m" },
    Perplexity: { src: "/images/v4/tools-deepdive/perplexity.png", inset: "m" },
    NotebookLM: { src: "/images/v4/fellowship/curriculum/logos/notebooklm.svg", inset: "m" },
    Lovable: logo("lovable.webp"),
    Bolt: logo("bolt.webp"),
    Replit: logo("replit.webp"),
    n8n: logo("n8n.webp"),
    Gmail: logo("gmail.webp"),
    Higgsfield: logo("higgsfield.webp"),
    ElevenLabs: { src: "/images/v4/fellowship/curriculum/logos/elevenlabs.svg", inset: "m" },
    Suno: logo("suno.webp"),
  },
  backgrounds: {
    desktop: [1, 2, 3, 4].map((n) => `/images/v4/accelerator/curriculum/backgrounds/d${n}.webp`),
    mobile: [1, 2, 3, 4].map((n) => `/images/v4/accelerator/curriculum/backgrounds/m${n}.webp`),
  },
  labels: {
    day: "Session",
    dayOf: "of",
    timezone: "IST",
    hour: "Hour",
    hourOf: "of",
    weekGroup: "Day",
    desktopHint: "Click to see all 7 sessions",
    mobileHint: "Scroll for all 7 sessions",
    fullSchedule: "Full schedule",
    close: "Close",
    tools: "Tools",
  },
};

export const generalistBootcampHero = {
  image: "/images/v4/bootcamp/gen-bootcamp.webp",
  eyebrow: "3 Days · 20 Hours · 7 Sessions",
  headline: "Build AI that takes work off your plate.",
  sub: "You’ve seen what AI can do. Now learn to build your own AI assistants, automate repetitive tasks, and create working apps with expert guidance.",
  facts: [
    { label: "Starts", value: GEN_BOOTCAMP_START },
    { label: "Duration", value: "3 days, 20+ hours" },
    { label: "Format", value: "Online" },
    { label: "Coding", value: "Not needed" },
  ],
  primary: { label: "Join the Bootcamp", href: "https://applications.outskill.com/4990/24247" },
  // TODO: link the brochure later
  // secondary: { label: "Download the brochure", href: "https://applications.outskill.com/4990/24247" },
};

export const engineeringBootcampHero = {
  image: "/images/v4/bootcamp/14-day-bootcamp.webp",
  eyebrow: "2-Day AI Engineering Bootcamp",
  headline: "Build AI agents that work with your tools and data.",
  sub: "Use AI across your codebase. Build agents that call tools, coordinate multi-agent workflows, and create assistants that answer from your documents.",
  facts: [
    { label: "Starts", value: ENG_BOOTCAMP_START },
    { label: "Duration", value: "2 days" },
    { label: "Format", value: "Online" },
    { label: "Coding", value: "Code-based sessions" },
  ],
  primary: { label: "Join the Bootcamp", href: "https://applications.outskill.com/4990/24248" },
  // TODO: link the brochure later
  // secondary: { label: "Download the brochure", href: "https://applications.outskill.com/4990/24248" },
};

export const engineeringBootcampCurriculum = {
  eyebrow: "YOUR 2-DAY BUILD PLAN",
  title: "From AI-assisted coding to agents that build with your data.",
  sub: "Four teaching modules, each paired with a practical build. Understand the architecture, work through the code, and test how it behaves.",
  slots: {
    morning: { range: "10:00 AM - 1:00 PM", short: "10 AM - 1 PM", mins: 180, wide: "3-hour morning", hours: "3 hours" },
    afternoon: { range: "2:00 PM - 5:30 PM", short: "2 - 5:30 PM", mins: 210, wide: "3.5-hour session", hours: "3.5 hours" },
    breakout: { range: "5:30 PM - 7:00 PM", short: "5:30 - 7 PM", mins: 90, wide: "1.5-hour breakout", hours: "1.5 hours" },
  },
  weeks: [
    { label: "Day 1", first: 0 },
    { label: "Day 2", first: 2 },
  ],
  days: [
    {
      slot: "morning",
      title: "Make AI useful across your codebase",
      desc: "Go beyond generating snippets. Use AI to understand a repository, plan changes, and review the result.",
      bullets: [
        "Give coding agents clear specs, context, and acceptance checks",
        "Use skills, sub-agents, and MCPs for focused engineering work",
        "Apply AI to debugging, code review, and documentation",
        "Build: create a repository understanding assistant — map a codebase, explain its architecture, and generate documentation grounded in its files",
      ],
      tools: ["Claude Code", "Cursor", "GitHub Copilot"],
    },
    {
      slot: "afternoon",
      title: "Build an agent that can use tools",
      desc: "Give a model tools, execute its requests, and return results so it can complete a multi-step task.",
      bullets: [
        "Define tool schemas and manage conversation state",
        "Implement tool execution and an iterative agent loop",
        "Connect tools through MCP and set execution limits",
        "Build: create an AI research workflow — connect search and research tools to gather evidence and produce grounded answers",
      ],
      tools: ["Python", "Tavily", "MCP"],
    },
    {
      slot: "morning",
      title: "Make multiple agents work together",
      desc: "Split a task between specialist agents and control how they share information and hand off work.",
      bullets: [
        "Define agent roles, tasks, tools, and expected outputs",
        "Coordinate sequential and parallel workflows with shared context",
        "Set iteration, request, and runtime limits",
        "Build: create a multi-agent workflow — build and test a three-agent process with clear responsibilities and handoffs",
      ],
      tools: ["Python", "CrewAI"],
    },
    {
      slot: "afternoon",
      title: "Build AI that answers from your documents",
      desc: "Create a retrieval pipeline that finds relevant information and uses it to generate source-backed answers.",
      bullets: [
        "Parse, chunk, embed, and index your documents",
        "Retrieve useful context and generate answers with citations",
        "Evaluate retrieval quality and troubleshoot the pipeline",
        "Build: create a NotebookLM-style assistant — upload documents, ask questions, and trace answers back to their sources",
      ],
      tools: ["Python", "Supabase", "Hugging Face"],
    },
  ],
  logos: {
    "Claude Code": logo("claude-code.webp", "s"),
    Cursor: logo("cursor.webp"),
    "GitHub Copilot": logo("copilot.png"),
    Supabase: logo("supabase.webp"),
    "Hugging Face": logo("hugging-face.webp", "m"),
    Python: logo("python.webp"),
    Tavily: logo("tavily.webp"),
    MCP: logo("claude-code.webp", "s"),
    CrewAI: logo("crewai.webp"),
  },
  backgrounds: {
    desktop: [1, 2, 3, 4].map((n) => `/images/v4/accelerator/curriculum/backgrounds/d${n}.webp`),
    mobile: [1, 2, 3, 4].map((n) => `/images/v4/accelerator/curriculum/backgrounds/m${n}.webp`),
  },
  labels: {
    day: "Module",
    dayOf: "of",
    timezone: "IST",
    hour: "Hour",
    hourOf: "of",
    weekGroup: "Day",
    desktopHint: "Click to see all 4 modules",
    mobileHint: "Scroll for all 4 modules",
    fullSchedule: "Full schedule",
    close: "Close",
    tools: "Tools",
  },
};
