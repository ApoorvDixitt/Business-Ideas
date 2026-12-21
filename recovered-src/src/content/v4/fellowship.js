import { nextCohortMonth } from "../../utils/dates";

const COHORT_START = nextCohortMonth();

export const fellowshipWhoItsFor = {
  eyebrow: "Built for generalists",
  title: "Who is the Fellowship for?",
  rolesLabel: "Your role",
  goalsLabel: "Where it takes you",
  roles: [
    { name: "Professional", unit: "marketing, ops, product, customer success, data", label: "Professional in marketing, ops, product, customer success or data", line1: "AI is reshaping your function", line2: "Build the AI systems your team will run on.", primary: 0, secondary: 1 },
    { name: "Leader", unit: "heading a team or a function", label: "Leader heading a team or a function", line1: "Your team needs an AI plan", line2: "Set the direction, and build the first workflows yourself.", primary: 1, secondary: 0 },
    { name: "Consultant", unit: "advising clients", label: "Consultant advising clients", line1: "Clients now ask about AI", line2: "Deliver the AI work, not just the advice.", primary: 1, secondary: 2 },
    { name: "Founder", unit: "building a company", label: "Founder building a company", line1: "Every hire is a big bet", line2: "Prototype, automate and ship before you hire.", primary: 2, secondary: 1 },
  ],
  goals: [
    { name: "Grow in your role", sub: "Future-proof your skills" },
    { name: "Lead the AI shift", sub: "For your team or your clients" },
    { name: "Build your own thing", sub: "Bring your AI idea to life" },
  ],
  node: { name: "The Fellowship", sub: "Same 6 months for every role" },
  notFor: { text: "Not for you if you want to become an ML researcher or AI engineer. Building as an engineer?", linkLabel: "See the AI Engineering Fellowship →", href: "/courses/ai-engineering-fellowship" },
};

export const engineeringFellowshipWhoItsFor = {
  eyebrow: "Built for engineers",
  title: "Who is the Fellowship for?",
  rolesLabel: "Your role",
  goalsLabel: "Outcome",
  roles: [
    { name: "Software Developer", unit: "building apps and services", label: "Software Developer building apps and services", line1: "AI is changing what software is", line2: "Learn to build the AI-powered application, not just the code around it.", primary: 0, secondary: 2 },
    { name: "ML Engineer", unit: "training and tuning models", label: "ML Engineer training and tuning models", line1: "Your models need to reach production", line2: "Automate training, fine-tuning and deployment, with monitoring built in.", primary: 1, secondary: 0 },
    { name: "AI Professional", unit: "already working with AI", label: "AI Professional already working with AI", line1: "Make your AI hold up in the real world", line2: "Build, monitor and scale AI systems that stay robust and reliable.", primary: 2, secondary: 0 },
  ],
  goals: [
    { name: "Advance your career", sub: "Access to AI job opportunities" },
    { name: "Ship AI in production", sub: "Deploy, monitor and scale" },
    { name: "Build AI-powered apps", sub: "From LLMs to cloud deployment" },
  ],
  node: { name: "The Fellowship", sub: "Same 6 months for every role" },
  notFor: { text: "Not for you if you've never written code. New to programming?", linkLabel: "See the AI Generalist Fellowship →", href: "/courses/ai-generalist-fellowship" },
};

export const fellowshipAgentic = {
  eyebrow: "Agentic workflows",
  title: "You set the goal.\nThe agent runs the work.",
  sub: "AI that plans the steps, uses your tools and hands back the result. In the Fellowship, you build your own.",
  imageDir: "/images/v4/fellowship/agentic",
  alt: { before: "Working late, buried in manual work", after: "The same work done by morning" },
  labels: { old: "The old way", agent: "With an agent", prev: "Previous task", next: "Next task", knob: "Drag to compare", before: "before", after: "after" },
  tasks: [
    {
      fn: "Data Analysis", slug: "data-analysis", fx: "48%",
      task: "Explaining why sales dipped",
      old: { text: "Pulling data from three tools, cleaning it and building every chart by hand", time: "1.5 days" },
      agent: { text: "Ask in plain language. The agent joins the data, finds the cause and builds the charts", time: "10 min" },
    },
    {
      fn: "Marketing", slug: "marketing", fx: "52%",
      task: "Launching a campaign",
      old: { text: "Research, drafts and test setup, passed between three people", time: "4 days" },
      agent: { text: "One brief. The agent researches, drafts variants and sets up the test", time: "30 min" },
    },
    {
      fn: "Tech", slug: "tech", fx: "38%",
      task: "Shipping a fix",
      old: { text: "Tracing the bug, writing the fix and rerunning tests until they pass", time: "2 days" },
      agent: { text: "The agent reproduces the bug, drafts the fix and runs the tests. You review the change", time: "2 hrs" },
    },
  ],
};

export const fellowshipWhatCanDo = {
  eyebrow: "What you'll be able to do",
  title: "One person. The output of a small team.",
  sub: "Whatever your role, you build it yourself.",
  key: { skill: "A skill", outcome: "What two skills build together" },
  rolesLabel: "Your role",
  wedges: [
    { kind: "skill", label: "Your expertise" },
    { kind: "outcome", label: "Assistants" },
    { kind: "skill", label: "AI" },
    { kind: "outcome", label: "Agents" },
    { kind: "skill", label: "Execution" },
    { kind: "outcome", label: "Tools" },
  ],
  roles: [
    { name: "Marketing", expertise: "marketing", outcomes: ["An assistant that writes in your brand voice", "Agents that run your campaign reports every Monday", "Creatives and ad films, made without a studio"] },
    { name: "Sales", expertise: "sales", outcomes: ["An assistant that preps every call from your CRM", "Agents that follow up while you sell", "Pitch tools you build for your own deals"] },
    { name: "Ops", expertise: "operations", outcomes: ["An assistant that knows every SOP", "Agents that clear the routine queue", "Internal tools you ship without waiting on IT"] },
    { name: "Product", expertise: "product", outcomes: ["An assistant trained on your user research", "Agents that triage feedback overnight", "Prototypes you ship before the spec is signed"] },
    { name: "Finance", expertise: "finance", outcomes: ["An assistant that reads every invoice and contract", "Agents that close the reconciliation loop", "Dashboards you build yourself"] },
    { name: "Founder", expertise: "running a business", outcomes: ["An assistant that knows your business inside out", "Agents that run the work you can't hire for yet", "Products you take to customers yourself"] },
  ],
  steps: [
    { kicker: "You bring", title: "Your expertise", line: "In {expertise}" },
    { kicker: "Expertise + AI", title: "Assistants", line: "{outcome}" },
    { kicker: "You learn", title: "AI", line: "Assistants, agents, image, video and apps" },
    { kicker: "AI + Execution", title: "Agents", line: "{outcome}" },
    { kicker: "You practise", title: "Execution", line: "Building and shipping it yourself" },
    { kicker: "Execution + Expertise", title: "Tools", line: "{outcome}" },
    { kicker: "All three, one person", title: "AI Generalist", line: "The output of a small team" },
  ],
};

export const engineeringFellowshipWhatCanDo = {
  eyebrow: "What you'll be able to do",
  title: "One engineer. The output of an AI team.",
  sub: "Whatever your stack, you ship the AI yourself.",
  key: { skill: "A skill", outcome: "What two skills build together" },
  rolesLabel: "Your stack",
  wedges: [
    { kind: "skill", label: "Your stack" },
    { kind: "outcome", label: "AI features" },
    { kind: "skill", label: "LLMs" },
    { kind: "outcome", label: "Agents" },
    { kind: "skill", label: "Production" },
    { kind: "outcome", label: "Platforms" },
  ],
  roles: [
    { name: "Backend", expertise: "backend", outcomes: ["Search and answers built into your APIs", "Agents that triage tickets and open PRs", "An internal AI platform your team builds on"] },
    { name: "Frontend", expertise: "frontend", outcomes: ["Chat, voice and copilots inside your UI", "Agents that test every flow before release", "An AI component kit reused across products"] },
    { name: "Full-stack", expertise: "full-stack", outcomes: ["AI features shipped end to end, by you", "Agents that run the work behind your app", "A platform your next product starts on"] },
    { name: "Data", expertise: "data engineering", outcomes: ["Answers from your warehouse in plain English", "Agents that clean and check data overnight", "Pipelines that feed every model in the company"] },
    { name: "DevOps", expertise: "DevOps", outcomes: ["AI that reads logs and explains incidents", "Agents that fix alerts before you're paged", "Model hosting with evals and cost limits built in"] },
    { name: "Mobile", expertise: "mobile", outcomes: ["Voice and vision inside your app", "Agents that handle support in the app", "On-device models shared across your apps"] },
  ],
  steps: [
    { kicker: "You bring", title: "Your stack", line: "In {expertise}" },
    { kicker: "Stack + LLMs", title: "AI features", line: "{outcome}" },
    { kicker: "You learn", title: "LLMs", line: "RAG, agents, MCP, voice, vision and fine-tuning" },
    { kicker: "LLMs + Production", title: "Agents", line: "{outcome}" },
    { kicker: "You practise", title: "Production", line: "Deploying, evaluating and monitoring it yourself" },
    { kicker: "Production + Stack", title: "Platforms", line: "{outcome}" },
    { kicker: "All three, one engineer", title: "AI Engineer", line: "The output of an AI team" },
  ],
};

const AC = "/images/v4/accelerator/curriculum";
const FC = "/images/v4/fellowship/curriculum";
const reuse = (file) => ({ src: `${AC}/logos/${file}` });
const own = (file) => ({ src: `${FC}/logos/${file}`, inset: "m" });

export const fellowshipCurriculum = {
  mode: "level",
  eyebrow: "6 months",
  title: "Start with how AI works. Finish with AI you've built.",
  sub: "Five months of levels, then a month-long Buildathon. On weekends, with every session recorded.",
  unitsPerLevel: 4,
  levels: [
    {
      label: "Month 1",
      meta: "Month 1",
      title: "Understand AI. Then Make It Yours.",
      desc: "Learn how AI really works, then set it up to write, research and automate the way you do.",
      bullets: [
        "What AI, generative AI and LLMs really are",
        "How LLMs work, plus the basics of AI agents and automation",
        "Advanced prompting: chain-of-thought, few-shot, meta-prompting",
        "Custom GPTs, Gems, voice agents and system prompts",
      ],
      assignments: [
        "How LLMs, AI agents and automation actually work",
        "An agent that writes LinkedIn posts in your voice",
        "Your first automation, built in Make",
      ],
      tools: ["Make.com", "Perplexity", "OpenAI", "Dify", "Gemini", "Claude", "Ollama", "Google AI Studio"],
    },
    {
      label: "Month 2",
      meta: "Month 2",
      title: "Teach AI What You Know",
      desc: "Build assistants that answer from your own documents, not from guesswork.",
      bullets: [
        "RAG architecture, vector embeddings and semantic search",
        "Prompt optimisation, refinement and chaining",
        "Context-aware AI built on your own knowledge base",
        "Build a RAG system that answers from 100+ documents",
      ],
      assignments: [
        "RAG, vector embeddings and semantic search, explained simply",
        "A reusable prompt library for 10+ use cases",
        "A RAG system that answers from 100+ documents",
      ],
      tools: ["OpenAI", "Dify", "Gemini", "Claude", "Ollama", "Google AI Studio"],
    },
    {
      label: "Month 3",
      meta: "Month 3",
      title: "Create Images, Video and Ads with AI",
      desc: "Make professional visuals for marketing, storytelling and creative work.",
      bullets: [
        "Text-to-image with SDXL",
        "Inpainting, img2img and style transfer",
        "AI voice, video and 3D",
        "AI filmmaking and ad films",
      ],
      assignments: [
        "Text-to-image, inpainting and style transfer",
        "AI filmmaking and ad film production",
        "A 30-second AI video with human-like speech",
      ],
      tools: ["HeyGen", "ElevenLabs", "Hugging Face", "Runway", "Luma AI", "Flux", "Kling AI", "Nano Banana", "Sora"],
    },
    {
      label: "Month 4",
      meta: "Month 4",
      title: "Put AI Agents to Work",
      desc: "Turn tasks that used to take hours into agentic workflows.",
      bullets: ["Agents for routine tasks", "Multi-agent systems for complex work", "Connecting agents to your tools"],
      assignments: [
        "Agentic workflows that replace manual processes",
        "AI that gathers data, writes the report and surfaces insights",
        "AI that drafts campaigns and reads the metrics in real time",
      ],
      tools: ["n8n", "LangChain", "Relevance AI", "Make.com", "Zapier"],
    },
    {
      label: "Month 5",
      meta: "Month 5",
      title: "Building AI-Powered Applications",
      desc: "Go from using AI to building with it.",
      bullets: ["Adding chat, data and image features", "Building mobile-friendly apps", "Backend, login and data security"],
      assignments: [
        "Turn your own ideas into working AI solutions",
        "A simple AI app in Cursor or Bubble",
        "Your app live on Vercel, with login",
      ],
      tools: ["Cursor", "v0", "Bubble", "Supabase", "Vercel"],
    },
    {
      label: "Month 6",
      meta: "Month 6",
      title: "Buildathon & Demo Day",
      desc: "One month to build your capstone, then show it.",
      bullets: [
        "Pick your capstone and plan the build",
        "Build your capstone",
        "Build your capstone",
        "Demo day and graduation",
      ],
      assignments: [
        "A month-long hackathon on your own capstone project",
        "Everything from Months 1–5, put to work in one build",
        "Present on demo day and graduate",
      ],
      tools: ["Cursor", "n8n", "LangChain", "Postman"],
    },
  ],
  logos: {
    ChatGPT: reuse("chatgpt.webp"),
    OpenAI: reuse("chatgpt.webp"),
    Claude: reuse("claude.webp"),
    Ollama: reuse("ollama.webp"),
    "Hugging Face": reuse("hugging-face.webp"),
    Perplexity: { src: "/images/v4/tools-deepdive/perplexity.png", inset: "m" },
    HeyGen: { src: "/images/v4/creator-partnership/heygen.webp", inset: "m" },
    Midjourney: reuse("midjourney.webp"),
    "Kling AI": reuse("kling-ai.webp"),
    "Luma AI": reuse("luma.webp"),
    "Nano Banana": reuse("nanobanana.webp"),
    n8n: reuse("n8n.webp"),
    "Relevance AI": reuse("relevance-ai.webp"),
    Cursor: reuse("cursor.webp"),
    Supabase: reuse("supabase.webp"),
    Dify: reuse("dify.svg"),
    Sora: reuse("sora.webp"),
    Gemini: own("gemini.svg"),
    NotebookLM: own("notebooklm.svg"),
    "Google AI Studio": reuse("googleaistudio.webp"),
    Flux: own("flux.svg"),
    Runway: own("runway.svg"),
    ElevenLabs: own("elevenlabs.svg"),
    LangChain: own("langchain.svg"),
    "Make.com": own("make.svg"),
    Zapier: own("zapier.svg"),
    v0: own("v0.svg"),
    Vercel: own("vercel.svg"),
    Bubble: own("bubble.svg"),
    Postman: own("postman.svg"),
  },
  backgrounds: {
    desktop: [1, 2, 3, 4].map((n) => `${AC}/backgrounds/d${n}.webp`),
    mobile: [1, 2, 3, 4].map((n) => `${AC}/backgrounds/m${n}.webp`),
  },
  labels: {
    level: "Month",
    levelGroup: "Months",
    learn: "This month",
    assignments: "You'll build",
    desktopHint: "Click to see all 6 months",
    mobileHint: "Scroll for all 6 months",
    allLevels: "All months",
    close: "Close",
    tools: "Tools",
  },
};

export const engineeringFellowshipCurriculum = {
  mode: "level",
  eyebrow: "4 levels · 6 months",
  title: "From foundations to shipping your own AI systems.",
  sub: "Every level ends with assignments you build and submit.",
  unitsPerLevel: 4,
  levels: [
    {
      label: "Level 0",
      meta: "Level 0",
      title: "Foundations of AI & LLMs",
      desc: "How AI and LLMs actually work, before you build anything.",
      bullets: ["What AI, generative AI and LLMs are", "How an LLM produces an answer", "Basics of AI agents and automation"],
      assignments: ["A prompt that writes LinkedIn posts in your voice", "A simple agent that drafts a post on any topic", "Your first automation in Make.com"],
      tools: ["ChatGPT", "Make.com"],
    },
    {
      label: "Level 1–2",
      meta: "Level 1 & 2",
      title: "Prompt Engineering & RAG",
      desc: "Write prompts that work, and build assistants that answer from your own documents.",
      bullets: ["Chain-of-thought, few-shot and meta-prompting", "RAG architecture, vector embeddings and semantic search", "Designing context-aware AI systems from external knowledge bases"],
      assignments: ["An assistant that answers from your own documents", "A prompt library for 10 everyday tasks", "A research assistant that summarises papers"],
      tools: ["ChatGPT", "Claude", "Gemini", "NotebookLM", "Google AI Studio", "Hugging Face"],
    },
    {
      label: "Level 3",
      meta: "Level 3",
      title: "AI for Image & Video Creation",
      desc: "Images, video and voice for marketing and storytelling, without a studio.",
      bullets: ["Generating and editing images with diffusion models", "Video creation and ad film-making using AI", "AI voice, 3D model generation and style transfer"],
      assignments: ["A product ad image, ready to post", "A 30-second video with an AI voiceover", "A short ad film, from script to edit"],
      tools: ["Midjourney", "Flux", "Runway", "Kling AI", "ElevenLabs"],
    },
    {
      label: "Level 4",
      meta: "Level 4",
      title: "LLM Protocols & Customization",
      desc: "Fine-tune, evaluate and deploy custom language models for real-world use.",
      bullets: ["Fine-tuning models for specific domains and tasks", "Evaluation frameworks and safety practices", "Deploying and serving LLMs via API"],
      assignments: ["A fine-tuned model for a specific business application", "An evaluation pipeline that scores model outputs", "A deployed endpoint serving your custom model"],
      tools: ["Hugging Face", "LangChain", "Postman"],
    },
  ],
  logos: {
    ChatGPT: reuse("chatgpt.webp"),
    Claude: reuse("claude.webp"),
    Midjourney: reuse("midjourney.webp"),
    "Kling AI": reuse("kling-ai.webp"),
    Cursor: reuse("cursor.webp"),
    Gemini: own("gemini.svg"),
    NotebookLM: own("notebooklm.svg"),
    "Google AI Studio": reuse("googleaistudio.webp"),
    "Hugging Face": { src: "/images/v4/accelerator/curriculum/logos/hugging-face.webp", inset: "m" },
    Flux: own("flux.svg"),
    Runway: own("runway.svg"),
    ElevenLabs: own("elevenlabs.svg"),
    LangChain: own("langchain.svg"),
    "Make.com": own("make.svg"),
    Postman: own("postman.svg"),
  },
  backgrounds: {
    desktop: [1, 2, 3, 4].map((n) => `${AC}/backgrounds/d${n}.webp`),
    mobile: [1, 2, 3, 4].map((n) => `${AC}/backgrounds/m${n}.webp`),
  },
  labels: {
    level: "Level",
    levelGroup: "Levels",
    learn: "What you'll learn",
    assignments: "Assignments",
    desktopHint: "Click to see all 4 levels",
    mobileHint: "Scroll for all 4 levels",
    allLevels: "All levels",
    close: "Close",
    tools: "Tools",
  },
};

export const engineeringFellowshipFaq = {
  eyebrow: "Common questions",
  title: "Everything you're wondering about",
  items: [
    { q: "Who is this program for?", a: "Software developers, ML engineers, and AI professionals looking to advance their careers." },
    { q: "Do I need AI experience?", a: "Basic programming knowledge is required; AI expertise is helpful but not mandatory." },
    { q: "Will I have mentors guiding me throughout the cohort?", a: "Basic programming knowledge is required; AI expertise is helpful but not mandatory." },
    { q: "What will I build in the capstone project?", a: "A production-ready AI-powered application integrating LLMs, automation, and cloud deployment." },
    { q: "Is the program self-paced?", a: "It's a hybrid model — weekend sessions with self-paced modules." },
    { q: "How do I apply for a scholarship?", a: "Submit an application outlining your background and motivation for joining." },
    { q: "What happens after the program?", a: "Gain access to job opportunities, a strong AI network, and career support." },
  ],
};

export const fellowshipFaq = {
  eyebrow: "Common questions",
  title: "Everything you're wondering about",
  items: [
    { q: "How is the Fellowship structured?", a: "Six months across 6 levels, in hybrid mode. It opens with a 2-day onboarding event and ends with Demo Day, both in Bangalore." },
    { q: "Who is it for?", a: "Professionals at every stage: 1–3 years to stand out early, 3–9 years to lead AI projects, 10+ years to drive AI transformation." },
    { q: "What will I build?", a: "AI images and video, AI agents and automated workflows, AI-powered apps, and a final AI solution you present at Demo Day." },
    { q: "How do I apply?", a: "Fill in the application form, then a 1:1 interview. If you're selected, you can apply for scholarships." },
    { q: "Are scholarships available?", a: "Yes, based on merit and need. You can apply for them once you're selected." },
  ],
};

export const fellowshipStickyBar = {
  title: "AI Generalist Fellowship",
  starts: `Next cohort starts ${COHORT_START}`,
  cta: { label: "Join the Fellowship", href: "https://applications.outskill.com/4990/24245" },
  mobile: { title: "AI Generalist Fellowship", starts: `Starts ${COHORT_START}`, cta: { label: "Join now", href: "https://applications.outskill.com/4990/24245" } },
};

export const engineeringFellowshipStickyBar = {
  title: "AI Engineering Fellowship",
  starts: `Next cohort starts ${COHORT_START}`,
  cta: { label: "Join the Fellowship", href: "https://applications.outskill.com/4990/24246" },
  mobile: { title: "AI Engineering Fellowship", starts: `Starts ${COHORT_START}`, cta: { label: "Join now", href: "https://applications.outskill.com/4990/24246" } },
};

const EM = "/images/v4/accelerator/eap-mentor";
const AM = "/images/v4/accelerator/mentors";

export const engineeringFellowshipMentors = {
  eyebrow: "Expert-led learning",
  title: "Learn directly from AI Leaders",
  people: [
    { name: "Ramanathan R", role: "Data Science, Machine Learning, GenAI", image: "/images/v4/fellowship/mentors/ramanathan.webp" },
    { name: "Vishnuvardhan B K M", role: "Seasoned Software Leader", image: "/images/v4/fellowship/mentors/vishnu.webp" },
    { name: "Paras Madan", role: "AI Engineer, Athena AI", image: `${EM}/eapm1.webp` },
    { name: "Srishti Gureja", role: "Machine Learning Researcher", image: `${EM}/eapm3.webp` },
    { name: "Sidharth", role: "Head of Product, Outskill", image: `${AM}/sidharth.webp` },
  ],
};

export const fellowshipMentors = {
  eyebrow: "Expert-led learning",
  title: "Learn directly from AI Leaders",
  people: [
    { name: "Amman Sharma", role: "CEO, Flowscale.AI" },
    { name: "Simran Anand", role: "ML Engineer, Bosch" },
    { name: "Mathew Cohn", role: "Founder, FutureFlow AI" },
    { name: "Shantanu Tungare", role: "AI Film Maker, Bulb Chamka" },
    { name: "Jitesh Dugar", role: "Founder, Mediajade" },
    { name: "Akhil Kumar", role: "Founder, Buildable Labs" },
    { name: "Harshit Tyagi", role: "Founder, Agentwise" },
    { name: "Anand Kaliappan", role: "AI Solutions Architect, HPE" },
    { name: "Karan Rana", role: "Gen AI Marketing, Swiggy" },
    { name: "Sukin Shetty", role: "Product Builder, Founder" },
    { name: "Raghuveer Nishtala", role: "AI Strategy Consultant | AI Educator" },
  ],
};

const FP = "/images/v4/fellowship/pricing";

export const fellowshipPricing = {
  eyebrow: "Admissions",
  title: "Everything in the Fellowship, in one fee.",
  cardTitle: "AI Generalist Fellowship",
  cohortStart: COHORT_START,
  cohortMetaPrefix: "Next cohort starts",
  included: [
    [
      { label: "5 months of full-stack AI training", icon: `${FP}/rocket-launch.svg` },
      { label: "Month-long capstone hackathon", icon: `${FP}/trophy.svg` },
      { label: "In-person Demo Day, Bengaluru", icon: `${FP}/map-pin.svg` },
    ],
    [
      { label: "6 more months of AI updates", icon: `${FP}/arrows-clockwise.svg` },
      { label: "Learn from industry experts", icon: `${FP}/chalkboard-teacher.svg` },
      { label: "A global AI community", icon: `${FP}/globe-hemisphere-west.svg` },
    ],
  ],
  iconTone: "lime",
  nsdc: "NSDC certified program",
  feeLabel: "Full fee",
  fullFee: "₹3,50,000",
  plansLine: "For the 6-month program",
  primaryCta: { label: "Apply for the Fellowship", href: "https://applications.outskill.com/4990/24245" },
  secondaryCta: { label: "Talk to an advisor", href: "mailto:admissions@outskill.com" },
  bookingAmount: "",
  bookingConfirmed: false,
  stepsLabel: "How admission works",
  steps: [
    { title: "Apply", description: "A short application", icon: `${FP}/file-text.svg` },
    { title: "Interview", description: "For shortlisted applicants", icon: `${FP}/chats.svg` },
    { title: "Scholarship offer", description: "Based on your eligibility", icon: `${FP}/seal-percent.svg` },
    { title: "Confirm your seat", description: "Pay and you're in", icon: `${FP}/ticket.svg` },
  ],
  scholarships: {
    title: "Scholarships",
    note: "Assessed with your application.",
    categories: [
      { title: "Professionals", description: "A standout record in your field", icon: `${FP}/briefcase.svg` },
      { title: "Academic merit", description: "Outstanding academic performance", icon: `${FP}/exam.svg` },
      { title: "Students", description: "Exceptional academic achievements", icon: `${FP}/student.svg` },
    ],
  },
};

export const engineeringFellowshipPricing = {
  eyebrow: "Admissions",
  title: "Everything in the Fellowship, in one fee.",
  cardTitle: "AI Engineering Fellowship",
  cohortStart: COHORT_START,
  cohortMetaPrefix: "Next cohort starts",
  included: [
    [
      { label: "5 months of full-stack AI training", icon: `${FP}/rocket-launch.svg` },
      { label: "Month-long capstone hackathon", icon: `${FP}/trophy.svg` },
      { label: "In-person Demo Day, Bengaluru", icon: `${FP}/map-pin.svg` },
    ],
    [
      { label: "6 more months of AI updates", icon: `${FP}/arrows-clockwise.svg` },
      { label: "Learn from industry experts", icon: `${FP}/chalkboard-teacher.svg` },
      { label: "A global AI community", icon: `${FP}/globe-hemisphere-west.svg` },
    ],
  ],
  iconTone: "lime",
  nsdc: "NSDC certified program",
  feeLabel: "Full fee",
  fullFee: "₹3,50,000",
  plansLine: "For the 6-month program",
  primaryCta: { label: "Apply for the Fellowship", href: "https://applications.outskill.com/4990/24246" },
  secondaryCta: { label: "Talk to an advisor", href: "mailto:admissions@outskill.com" },
  bookingAmount: "",
  bookingConfirmed: false,
  stepsLabel: "How admission works",
  steps: [
    { title: "Apply", description: "A short application", icon: `${FP}/file-text.svg` },
    { title: "Interview", description: "For shortlisted applicants", icon: `${FP}/chats.svg` },
    { title: "Scholarship offer", description: "Based on your eligibility", icon: `${FP}/seal-percent.svg` },
    { title: "Confirm your seat", description: "Pay and you're in", icon: `${FP}/ticket.svg` },
  ],
  scholarships: {
    title: "Scholarships",
    note: "Assessed with your application.",
    categories: [
      { title: "Professionals", description: "A standout record in your field", icon: `${FP}/briefcase.svg` },
      { title: "Academic merit", description: "Outstanding academic performance", icon: `${FP}/exam.svg` },
      { title: "Students", description: "Exceptional academic achievements", icon: `${FP}/student.svg` },
    ],
  },
};

export const fellowshipCertificate = {
  eyebrow: "Certification",
  title: "A Certificate that names what you can do.",
  body: "Complete the Fellowship and earn the **AI Generalist Fellowship** certificate, with every level you clear named on it.",
  badge: "NSDC Certified",
  image: {
    src: "/images/v4/fellowship/certificate/certificate.webp",
    alt: "Outskill AI Generalist Fellowship certificate, signed by Vaibhav Sisinty and KVS Dileep",
    width: 1413,
    height: 2000,
  },
};

export const engineeringFellowshipCertificate = {
  eyebrow: "Certification",
  title: "A Certificate that names what you can do.",
  body: "Complete the Fellowship and earn the **AI Engineering Fellowship** certificate, with every level you clear named on it.",
  badge: "NSDC Certified",
  image: {
    src: "/images/v4/fellowship/certificate/aief-certificate.webp",
    alt: "Outskill AI Engineering Fellowship certificate, signed by Vaibhav Sisinty and KVS Dileep",
    width: 1413,
    height: 2000,
  },
};

export const engineeringFellowshipHero = {
  image: "/images/v4/fellowship/aief-hero-bg.webp",
  eyebrow: "AI Engineering Fellowship",
  headline: "Take AI applications from architecture to deployment",
  sub: "In six months, build RAG systems, fine-tune LLMs, and connect AI agents to tools and workflows. Learn to evaluate model outputs and deploy a complete AI application as your capstone.",
  facts: [
    { label: "Starts", value: COHORT_START },
    { label: "Duration", value: "6 months, 4 levels" },
    { label: "Format", value: "Hybrid, 2 offline events" },
    { label: "Cohort", value: "21+ countries" },
  ],
  primary: { label: "Join the Fellowship", href: "https://applications.outskill.com/4990/24246" },
  // TODO: link the brochure later
  // secondary: { label: "Download the brochure", href: "https://applications.outskill.com/4990/24246" },
};

export const fellowshipHero = {
  image: "/images/v4/fellowship/hero-bg.webp",
  eyebrow: "AI Generalist Fellowship",
  headline: "Go from prompting AI to building agents, automations, and apps",
  sub: "Build practical skills across AI research, content creation, and workflow automation. Finish six months with a working AI product you build and present at Demo Day.",
  facts: [
    { label: "Starts", value: COHORT_START },
    { label: "Duration", value: "6 months, 6 levels" },
    { label: "Format", value: "Hybrid, 2 offline events" },
    { label: "Cohort", value: "21+ countries" },
  ],
  primary: { label: "Join the Fellowship", href: "https://applications.outskill.com/4990/24245" },
  // TODO: link the brochure later
  // secondary: { label: "Download the brochure", href: "https://applications.outskill.com/4990/24245" },
};
