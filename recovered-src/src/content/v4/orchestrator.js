import { stories } from "./stories";
// AI Generalist Program (/courses/ai-orchestrator-program). Sections are added one by one.
// Source of truth for copy: outskill-website-4 docs/ORCHESTRATOR-SPEC.md. [Brackets] are placeholders.

export const orchestratorHero = {
  image: "/images/v4/orchestrator/hero-bg.webp",
  imageMobile: "/images/v4/orchestrator/hero-bg-mobile.webp",
  eyebrow: "",
  headline: "AI Orchestrator Program",
  sub: "In 14 days, build AI assistants, apps and agents around your work, and ship a complete AI solution at the end.",
  mobileSub: "In 14 days, build AI assistants, apps and agents around your work, and ship a complete AI solution at the end.",
  subUnderHeadline: true,
  cardTint: ["rgba(104,58,38,.66)", "rgba(46,24,16,.82)"],
  facts: [
    { label: "Starts", value: "12 Dec" },
    { label: "Duration", value: "14 days + 12 months" },
    { label: "Format", value: "Online + self-paced" },
    { label: "Coding", value: "Not needed" },
  ],
  // The payment links are set per currency on the page.
  primary: { label: "Apply Now", href: "#apply" },
};


const W = "/images/v4/orchestrator/why-now";

export const orchestratorWhyNow = {
  eyebrow: "Why AI, Why Now",
  title: "Hiring Has Shifted Toward AI Skills",
  sub: "",
  hire: {
    value: "66",
    unit: "%",
    line: "Of leaders wouldn't hire someone without AI skills.",
    source: "Microsoft and LinkedIn, 2024 Work Trend Index",
    pill: "AI Skills",
    alt: "Candidates. Those with AI skills stay in focus; leaders pass over the rest.",
  },
  pay: {
    value: "62",
    unit: "%",
    line: "Higher average pay for professionals with AI skills.",
    source: "PwC, 2026 Global AI Jobs Barometer",
    without: "Without AI Skills",
    with: "With AI Skills",
    base: "1.00×",
    premium: "1.62×",
    badge: "+62%",
    alt: "Pay index. Professionals without AI skills 1.00×, professionals with AI skills 1.62×.",
  },
  pick: {
    value: "71",
    unit: "%",
    line: "Of leaders would pick AI skills over more experience.",
    source: "Microsoft and LinkedIn, 2024 Work Trend Index",
    alt: "Two candidates for one role. Candidate A has 8+ years of experience. Candidate B has 3+ years and AI skills. B is shortlisted.",
    a: { name: "Candidate A", meta: "8+ Years Experience", status: "Passed" },
    b: {
      name: "Candidate B",
      meta: "3+ Years",
      tag: "AI Skills",
      status: "Shortlisted",
    },
    review: "In Review",
  },
  year: {
    value: "14",
    unit: "Days",
    line: "Then 12 months of support,\nbecause skills change 66% faster in jobs exposed to AI.",
    source: "PwC, 2025 Global AI Jobs Barometer (66% figure)",
    rows: [
      { icon: "cam", name: "Bootcamp + Build Sprint", pill: "14 Days" },
      {
        icon: "head",
        name: "Then, Support",
        pill: "12 Months",
        chips: [
          { icon: "cal", text: "Daily Office Hours" },
          { icon: "cast", text: "Weekly Release Workshops" },
          { icon: "bolt", text: "New Course in 48 Hours" },
        ],
      },
    ],
    alt: "14 days: a 7-day bootcamp and a 7-day build sprint. Then 12 months of support: daily office hours, weekly release workshops, and a new course within 48 hours of every major AI release.",
  },
  people: [
    { src: `${W}/p1.webp`, alt: "Candidate in a cream sweater" },
    { src: `${W}/p2.webp`, alt: "Candidate in a green sweater" },
    { src: `${W}/p3.webp`, alt: "Candidate in a yellow T-shirt" },
    { src: `${W}/p4.webp`, alt: "Candidate in a blue sweater" },
    { src: `${W}/p5.webp`, alt: "Candidate in a grey cardigan" },
    { src: `${W}/p6.webp`, alt: "Candidate in a brown shirt" },
    { src: `${W}/p7.webp`, alt: "Candidate in a black blazer" },
  ],
  backgrounds: {
    hire: `${W}/hire.webp`,
    hireMobile: `${W}/hire-m.webp`,
    pay: `${W}/pay.webp`,
    pick: `${W}/pick.webp`,
    year: `${W}/year.webp`,
  },
};


const TB = "/images/v4/orchestrator/tasks-outcomes";
const TL = "/images/v4/accelerator/curriculum/logos";
const OL = "/images/v4/orchestrator/curriculum/logos";

export const orchestratorTasksOutcomes = {
  eyebrow: "What an AI Orchestrator Does",
  title: "From Prompts to Handing AI Real Work",
  sub: "You decide what needs to get done. AI takes it from there.",
  tools: {
    perplexity: { name: "Perplexity", tile: "#191a1a", logo: "/assets/tools/logo-perplexity.webp", crop: true },
    claude: { name: "Claude", tile: "#f5f4ed", logo: `${TL}/claude.webp` },
    gmail: { name: "Gmail", tile: "#fff", logo: `${TL}/gmail.webp` },
    notebooklm: { name: "NotebookLM", tile: "#1e1f20", logo: "/assets/fellowship/curriculum/logos/notebooklm.svg" },
    chatgpt: { name: "ChatGPT", tile: "#212121", logo: `${TL}/chatgpt.webp` },
    claudeCode: { name: "Claude Code", tile: "#141413", logo: `${TL}/claude-code.webp`, crop: true },
    sheets: { name: "Google Sheets", tile: "#fff", logo: `${OL}/sheets.svg` },
    gamma: { name: "Gamma", tile: "#f4f2fa", logo: `${OL}/gamma.svg` },
    slack: { name: "Slack", tile: "#fff", logo: `${TL}/slack.webp` },
  },
  cards: [
    {
      kind: "Sales",
      icon: "handshake",
      task: "Write this email.",
      outcome: "Close This Deal.",
      steps: [
        { tool: "perplexity", text: "Researches the client" },
        { tool: "claude", text: "Turns the research into a proposal" },
        { tool: "gmail", text: "Sends it and follows up" },
      ],
      bg: `${TB}/grad1.webp`,
      tint: ["#1c130e", "#3b2316", "#d9ac95"],
      window: "gmail",
    },
    {
      kind: "Product Launch",
      icon: "rocket-launch",
      task: "Summarise this PDF.",
      outcome: "Launch This Product.",
      steps: [
        { tool: "notebooklm", text: "Sums up the market research" },
        { tool: "chatgpt", text: "Writes the launch posts from it" },
        { tool: "claudeCode", text: "Builds the launch page and publishes it" },
      ],
      bg: `${TB}/grad2.webp`,
      tint: ["#1c0e10", "#3b161b", "#de909b"],
      window: "claudeCode",
    },
    {
      kind: "Weekly Reporting",
      icon: "calendar-check",
      task: "Fix this slide.",
      outcome: "Run This Every Monday.",
      steps: [
        { tool: "sheets", text: "Pulls this week's numbers" },
        { tool: "gamma", text: "Updates the slides with them" },
        { tool: "slack", text: "Sends the deck to the team" },
      ],
      bg: `${TB}/grad3.webp`,
      tint: ["#131817", "#242d2b", "#afbfbc"],
      window: "slack",
    },
  ],
  windows: {
    gmail: {
      title: "New message",
      to: "To",
      toInitial: "C",
      toName: "Client",
      subjectLabel: "Subject",
      subject: "Following up on our proposal",
      greeting: "Hi,",
      attachment: "Proposal.pdf",
      send: "Send",
      toast: "Message sent",
      undo: "Undo",
      view: "View message",
    },
    claudeCode: {
      prompt: "Build a launch page from the summary and the posts",
      lines: [
        ["Read", "summary.md, posts.md"],
        ["Write", "index.html"],
        ["Bash", "deploy"],
      ],
      live: "✓ Launch page is live",
    },
    slack: {
      workspace: "Your Team",
      channels: ["general", "team", "sales"],
      channel: "team",
      bot: "Weekly Report",
      app: "APP",
      time: "9:00 AM",
      message: "Here's this week's deck.",
      file: "Weekly report.pdf",
      fileType: "PDF",
      scheduled: "Scheduled · Every Monday, 9 AM IST",
    },
  },
};


const whoRows = [
  { role: "Working professional", goal: "Stand out at work", problem: "Repetitive tasks take up most of your week.", change: "Build AI workflows that create your reports, decks, and emails." },
  { role: "Founder or business owner", goal: "Run sales, marketing and ops with AI", problem: "You're running sales, marketing and ops yourself.", change: "Put AI to work on all three, starting with an AI employee of your own." },
  { role: "Freelancer or creator", goal: "Deliver more in less time", problem: "There are only so many hours in your week.", change: "Use AI to get client work and content done faster." },
  { role: "Student or career switcher", goal: "Build a portfolio", problem: "You're starting out, or starting over.", change: "Build AI projects you can show in a portfolio." },
];

// Each role leads to the goal on its own row; no unit or sub lines (the component drops empty ones).
export const orchestratorWhoItsFor = {
  eyebrow: "NO CODING NEEDED",
  title: "Who Is the AI Orchestrator Program For?",
  rolesLabel: "Your role",
  goalsLabel: "Where it takes you",
  roles: whoRows.map((r, i) => ({ name: r.role, unit: "", label: r.role, line1: r.problem, line2: r.change, primary: i, secondary: -1 })),
  goals: whoRows.map((r) => ({ name: r.goal, sub: "" })),
  node: { name: "The Program", sub: "12 months, for every role" },
  notFor: { text: "If you can use a computer, you can do this." },
};


export const orchestratorFramework = {
  eyebrow: "THE FRAMEWORK YOU'LL LEARN",
  title: "The 5 Orchestrator Levels",
  sub: "Each level builds on the one before, adding one new ability at a time.",
  footnote: "Your certificate shows the level you reach.",
  barLabels: { from: "Beginner", to: "Orchestrator" },
  levels: [
    {
      number: "01",
      name: "It Knows You",
      items: [
        { word: "Context", icon: "user-circle" },
        { word: "Projects", icon: "folder-simple" },
        { word: "Skills", icon: "lightning" },
      ],
    },
    {
      number: "02",
      name: "It Sees Your World",
      items: [{ word: "Connectors", icon: "plugs-connected" }],
    },
    {
      number: "03",
      name: "It Delivers Work",
      items: [
        { word: "Research", icon: "magnifying-glass" },
        { word: "Documents", icon: "file-text" },
        { word: "Decks", icon: "presentation-chart" },
        { word: "Dashboards", icon: "chart-bar" },
      ],
    },
    {
      number: "04",
      name: "It Builds",
      items: [
        { word: "Websites", icon: "browser" },
        { word: "Apps", icon: "device-mobile" },
        { word: "Video", icon: "film-strip" },
      ],
    },
    {
      number: "05",
      name: "It Works Without You",
      items: [
        { word: "Agents", icon: "robot" },
        { word: "Swarms", icon: "users-three" },
        { word: "Schedules", icon: "clock" },
      ],
    },
  ],
  glow: "/images/v4/orchestrator/framework/glow.webp",
  glowSteps: [0.2, 0.325, 0.45, 0.575, 0.7],
};


const CUA = "/images/v4/accelerator/curriculum";
const CUF = "/images/v4/fellowship/curriculum/logos";
const reuse = (file, inset) => ({ src: `${CUA}/logos/${file}`, ...(inset ? { inset } : {}) });
const own = (file) => ({ src: `${CUF}/${file}`, inset: "m" });
const mine = (file) => ({ src: `${OL}/${file}`, inset: "m" });
const plain = (file) => ({ src: `${OL}/${file}` });

// First 14 days: Week 1 Bootcamp (timed sessions), Week 2 Build Sprint (format instead of time).
// Rendered by components/v4/curriculum/Curriculum from ready-made units.
export const orchestratorCurriculum = {
  ...{
  "eyebrow": "CURRICULUM: YOUR FIRST 14 DAYS",
  "title": "14 days. Something built every day.",
  "sub": "Weekday sessions are 3 hours, then the weekend days go deep. Every session is recorded.",
  "hint": "Tap a day to see what you build",
  "unitName": "Day",
  "groups": [
    "Week 1 · Bootcamp",
    "Week 2 · Build Sprint"
  ],
  "units": [
    {
      "tab": "1",
      "open": "Day 1",
      "aria": "Day 1, AI Basics and Your AI Toolkit",
      "group": 0,
      "bg": 0,
      "time": "Mon · 7–10 PM IST",
      "title": "AI Basics and Your AI Toolkit",
      "desc": "How AI models work, which one to use for what, and how context windows and context engineering shape results.",
      "tools": [
        "Claude",
        "ChatGPT",
        "Gemini",
        "Perplexity",
        "NotebookLM",
        "AI Studio"
      ],
      "lists": [
        {
          "label": "You finish with",
          "items": [
            "Your AI toolkit set up",
            "Your context loaded",
            "The right model picked for each task"
          ]
        }
      ]
    },
    {
      "tab": "2",
      "open": "Day 2",
      "aria": "Day 2, Skills, Connectors and Plugins",
      "group": 0,
      "bg": 1,
      "time": "Tue · 7–10 PM IST",
      "title": "Skills, Connectors and Plugins",
      "desc": "Create your own skills, connect AI to the apps you use every day, then combine them into plugins.",
      "tools": [
        "Claude",
        "MCP",
        "Gmail",
        "Drive",
        "Notion",
        "Slack"
      ],
      "lists": [
        {
          "label": "You finish with",
          "items": [
            "Your own plugin",
            "Built from your skills and connectors",
            "Automating a task you repeat every week"
          ]
        }
      ]
    },
    {
      "tab": "3",
      "open": "Day 3",
      "aria": "Day 3, AI Workflows for Everyday Work",
      "group": 0,
      "bg": 2,
      "time": "Wed · 7–10 PM IST",
      "title": "AI Workflows for Everyday Work",
      "desc": "Turn your toolkit, skills and connectors into workflows that analyze data, build dashboards and decks, and send emails.",
      "tools": [
        "Julius AI",
        "Claude",
        "ChatGPT",
        "Sheets",
        "Gamma",
        "Gmail"
      ],
      "lists": [
        {
          "label": "You finish with",
          "items": [
            "Workflows running on your data"
          ]
        }
      ]
    },
    {
      "tab": "4",
      "open": "Day 4",
      "aria": "Day 4, AI Image, Video and Audio",
      "group": 0,
      "bg": 3,
      "time": "Thu · 7–10 PM IST",
      "title": "AI Image, Video and Audio",
      "desc": "Generate images, video and audio, add motion graphics and edit your videos with AI, from brief to final cut.",
      "tools": [
        "Google Flow",
        "Nano Banana",
        "Veo",
        "ElevenLabs",
        "Suno",
        "CapCut"
      ],
      "lists": [
        {
          "label": "You finish with",
          "items": [
            "A complete short video",
            "Visuals, voiceover and music made by you"
          ]
        }
      ]
    },
    {
      "tab": "5",
      "open": "Day 5",
      "aria": "Day 5, Vibe Coding and Voice Agents",
      "group": 0,
      "bg": 4,
      "time": "Fri · 7–10 PM IST",
      "title": "Vibe Coding and Voice Agents",
      "desc": "Build websites, web apps and mobile apps by describing them, then create voice agents that answer calls and take action.",
      "tools": [
        "Claude Code",
        "AI Studio",
        "Vercel",
        "Smallest AI",
        "Lyzr"
      ],
      "lists": [
        {
          "label": "You finish with",
          "items": [
            "An app",
            "A working voice agent"
          ]
        }
      ]
    },
    {
      "tab": "6",
      "open": "Day 6",
      "aria": "Day 6, Your First AI Employee and AI Automations",
      "group": 0,
      "bg": 5,
      "time": "Sat · 10 AM–7 PM IST",
      "title": "Your First AI Employee and AI Automations",
      "desc": "Build an AI employee on Codex, run a swarm of agents in Claude that split up a job and work in parallel, and automate the rest with n8n.",
      "tools": [
        "Codex",
        "Claude Code",
        "n8n",
        "Gmail",
        "Sheets",
        "Slack"
      ],
      "lists": [
        {
          "label": "You finish with",
          "items": [
            "An AI employee doing a real job for you, end to end"
          ]
        }
      ]
    },
    {
      "tab": "7",
      "open": "Day 7",
      "aria": "Day 7, Make Money with AI and Solve Problems Like an AI Orchestrator",
      "group": 0,
      "bg": 6,
      "time": "Sun · 10 AM–7 PM IST",
      "title": "Make Money with AI and Solve Problems Like an AI Orchestrator",
      "desc": "Turn your AI skills into side projects and leads. Then review your workday, pick your top 5 problems and solve each one end to end with AI using a worksheet.",
      "tools": [
        "Claude",
        "Notion",
        "Codex",
        "n8n"
      ],
      "lists": [
        {
          "label": "You finish with",
          "items": [
            "5 real problems solved"
          ]
        }
      ]
    },
    {
      "tab": "8",
      "open": "Day 8",
      "aria": "Day 8, Your Context and Your AI Toolkit",
      "group": 1,
      "bg": 7,
      "time": "Session + workbook",
      "title": "Your Context and Your AI Toolkit",
      "desc": "Give AI your full context: your role, docs, goals and how you work. Then build your AI toolkit around it.",
      "tools": [
        "Claude",
        "ChatGPT",
        "Gemini",
        "NotebookLM",
        "Drive"
      ],
      "lists": [
        {
          "label": "You ship",
          "items": [
            "An AI setup that knows your work"
          ]
        }
      ]
    },
    {
      "tab": "9",
      "open": "Day 9",
      "aria": "Day 9, AI Workflows with Connectors and Skills",
      "group": 1,
      "bg": 8,
      "time": "Session + workbook",
      "title": "AI Workflows with Connectors and Skills",
      "desc": "Pick a task you repeat every week and build an AI workflow for it with your own connectors and skills, start to finish.",
      "tools": [
        "Claude",
        "MCP",
        "Julius AI",
        "Sheets",
        "Gmail"
      ],
      "lists": [
        {
          "label": "You ship",
          "items": [
            "A workflow that runs that task for you"
          ]
        }
      ]
    },
    {
      "tab": "10",
      "open": "Day 10",
      "aria": "Day 10, AI Image and Video",
      "group": 1,
      "bg": 9,
      "time": "Session + workbook",
      "title": "AI Image and Video",
      "desc": "Create on-brand images and a short video for your business or role, from brief to final edit.",
      "tools": [
        "Google Flow",
        "Nano Banana",
        "Veo",
        "ElevenLabs",
        "CapCut"
      ],
      "lists": [
        {
          "label": "You ship",
          "items": [
            "Visuals, ready to post",
            "A video, ready to post"
          ]
        }
      ]
    },
    {
      "tab": "11",
      "open": "Day 11",
      "aria": "Day 11, Vibe Code a Solution",
      "group": 1,
      "bg": 10,
      "time": "Session + workbook",
      "title": "Vibe Code a Solution",
      "desc": "Pick a real problem from your work and vibe code an app, site or tool that solves it, then deploy it.",
      "tools": [
        "Claude Code",
        "Codex",
        "AI Studio",
        "Supabase",
        "Vercel"
      ],
      "lists": [
        {
          "label": "You ship",
          "items": [
            "A solution with a link you can share"
          ]
        }
      ]
    },
    {
      "tab": "12",
      "open": "Day 12",
      "aria": "Day 12, Build an AI Employee",
      "group": 1,
      "bg": 11,
      "time": "Session + workbook",
      "title": "Build an AI Employee",
      "desc": "Combine an AI agent with automations to build an AI employee that takes over a full job in your work, with clear rules and handoffs.",
      "tools": [
        "Codex",
        "n8n",
        "Claude"
      ],
      "lists": [
        {
          "label": "You ship",
          "items": [
            "An AI employee running a real job end to end"
          ]
        }
      ]
    },
    {
      "tab": "13",
      "open": "Day 13",
      "aria": "Day 13, Hackathon: Plan and Build",
      "group": 1,
      "bg": 12,
      "time": "Session",
      "title": "Hackathon: Plan and Build",
      "desc": "Pick one problem and build a complete AI solution for it using all the tools and skills you have learned.",
      "tools": [
        "Claude",
        "Codex",
        "n8n",
        "Lyzr",
        "Google Flow",
        "Vercel"
      ],
      "lists": [
        {
          "label": "You ship",
          "items": [
            "A working first version by the end of the day"
          ]
        }
      ]
    },
    {
      "tab": "14",
      "open": "Day 14",
      "aria": "Day 14, Hackathon: Ship and Present",
      "group": 1,
      "bg": 13,
      "time": "Session",
      "title": "Hackathon: Ship and Present",
      "desc": "Finish your build, test it on real work and present it to the cohort for feedback.",
      "tools": [
        "Claude",
        "Codex",
        "n8n",
        "Gamma"
      ],
      "lists": [
        {
          "label": "You ship",
          "items": [
            "A finished AI solution, ready to use",
            "Your graduation"
          ]
        }
      ]
    }
  ]
},
  logos: {
    Perplexity: mine("perplexity.webp"),
    MCP: mine("mcp.svg"),
    Drive: mine("drive.svg"),
    Notion: mine("notion.svg"),
    "Julius AI": plain("julius.webp"),
    Sheets: mine("sheets.svg"),
    Gamma: mine("gamma.svg"),
    "Google Flow": plain("google-flow.webp"),
    "Nano Banana": mine("nano-banana.svg"),
    Veo: mine("veo.svg"),
    Suno: mine("suno.svg"),
    CapCut: mine("capcut.svg"),
    "Smallest AI": plain("smallest-ai.webp"),
    Claude: reuse("claude.webp"),
    ChatGPT: reuse("chatgpt.webp"),
    Gmail: reuse("gmail.webp"),
    Slack: reuse("slack.webp"),
    Lyzr: reuse("lyzr.webp"),
    Codex: reuse("codex.webp"),
    n8n: reuse("n8n.webp"),
    Supabase: reuse("supabase.webp"),
    "Claude Code": reuse("claude-code.webp", "s"),
    Gemini: own("gemini.svg"),
    NotebookLM: own("notebooklm.svg"),
    "AI Studio": own("google-ai-studio.svg"),
    ElevenLabs: own("elevenlabs.svg"),
    Vercel: own("vercel.svg"),
  },
  backgrounds: {
    desktop: [1, 2, 3, 4].map((n) => `${CUA}/backgrounds/d${n}.webp`),
    mobile: [1, 2, 3, 4].map((n) => `${CUA}/backgrounds/m${n}.webp`),
  },
  labels: { tools: "Tools" },
};


const OA = "/images/v4/accelerator/pricing";
const OF = "/images/v4/fellowship/pricing";

export const orchestratorCertificate = {
  eyebrow: "CERTIFICATION",
  title: "Proof of What You Can Do.",
  still: true,
  body: "Become a Certified AI Orchestrator. Earned through your projects, not attendance. It shows your level, from 1 to 5, ready to share on LinkedIn.",
  badge: "NSDC-Certified Program",
  image: {
    src: "/images/v4/orchestrator/certificate/certificate.webp",
    alt: "Outskill AI Orchestrator Program certificate, listing the skills demonstrated, signed by Vaibhav Sisinty",
    width: 1330,
    height: 1882,
  },
};

export const orchestratorNsdc = {
  title: "NSDC-Certified Program",
  lines: [
    "In partnership with Skill India. No GST on your fee.",
    "Artificial Intelligence (AI) Tools and Workflows",
  ],
  logos: [
    { src: "/images/v4/nsdc/nsdc1-dark.png", alt: "NSDC", w: 209, h: 209 },
    { src: "/images/v4/nsdc/nsdc2-dark.png", alt: "Emblem of India", w: 131, h: 206 },
    { src: "/images/v4/nsdc/nsdc3-dark.png", alt: "Skill India", w: 209, h: 178 },
  ],
};

export const orchestratorPricing = {
  eyebrow: "ADMISSIONS",
  title: "Everything in the Program, in One Fee.",
  cardTitle: "AI Orchestrator Program",
  cohortMetaPrefix: "Next cohort",
  cohortStart: "12 Dec",
  included: [
    [
      { label: "7-Day AI Orchestrator Bootcamp", icon: `${OF}/rocket-launch.svg` },
      { label: "7-Day Build Sprint + hackathon", icon: `${OF}/trophy.svg` },
      { label: "1-on-1 AI roadmap call", icon: `${OA}/calendar-check.svg` },
      { label: "54+ courses, plus First 48", icon: `${OA}/video-camera.svg` },
    ],
    [
      { label: "Daily office hours + AI Mentor", icon: `${OF}/chalkboard-teacher.svg` },
      { label: "Slack community, 6h replies", icon: `${OF}/chats.svg` },
      { label: "Weekly workshops + daily brief", icon: `${OA}/broadcast.svg` },
      { label: "Certified AI Orchestrator", icon: `${OA}/graduation-cap.svg` },
    ],
  ],
  iconTone: "white",
  nsdc: "",
  bonus: {
    text: "Includes 1 year of Google AI Plus, 5 more tools and courses, and 2 Mega Bonuses.",
  },
  feeLabel: "Full fee",
  fullFee: "₹49,999",
  plansLine: "No GST · EMI available",
  primaryCta: { label: "Apply now", href: "#apply" }, // TODO(link): application form URL [TBD]
  bookingAmount: "",
  bookingConfirmed: false,
  steps: [],
};


export const orchestratorFaq = {
  eyebrow: "COMMON QUESTIONS",
  title: "Everything You're Wondering About",
  filters: ["Is it for me?", "How it works", "Time & schedule", "Fee & certificate"],
  items: [
    {
      topic: "Is it for me?",
      q: "Will this guarantee a job or clients?",
      a: "No program can honestly promise that. You get real skills, projects and frameworks. Outcomes depend on how you use them.",
    },
    {
      topic: "Is it for me?",
      q: "I'm not technical. Can I do this?",
      a: "Yes. AI handles the code. We teach you to think, direct, test and build with it. If you can use a computer, you can do this.",
    },
    {
      topic: "Is it for me?",
      q: "Is this relevant to my profession?",
      a: "Yes. It works across roles. You bring the domain knowledge; we bring the AI workflows and tools.",
    },
    {
      topic: "Is it for me?",
      q: "What do I need to get started?",
      a: "A laptop or desktop and a stable internet connection. You can watch courses on your phone, but you'll want a computer to build.",
    },
    {
      topic: "Is it for me?",
      q: "How is this different from free content online?",
      a: "Free content shows you tools. This program makes you build with them: a structured path, sessions, daily help, a personal roadmap and a certificate.",
    },
    {
      topic: "How it works",
      q: "Will I build, or just watch?",
      a: "You build. Every bootcamp day ends with something you made. The Build Sprint gives you a session and workbook each day, then a 2-day hackathon.",
    },
    {
      topic: "How it works",
      q: "What will I have built by the end?",
      a: "Your AI toolkit and plugin, workflows on your data, a short AI video, an app, a voice agent, an AI employee and 5 real problems solved. Plus a complete AI solution from the hackathon.",
    },
    {
      topic: "How it works",
      q: "Which tools will I learn?",
      a: "Claude, ChatGPT, Gemini, Perplexity and NotebookLM, plus Claude Code, Codex, n8n, MCP, Julius AI, Gamma, Google Flow, Veo, ElevenLabs, Suno, Vercel, Smallest AI and Lyzr, among others.",
    },
    // "Do I need to buy all the AI tools?" left out: unconfirmed for the Days 5–6 tools (decision 2026-11-27).
    {
      topic: "How it works",
      q: "How do I get help when I'm stuck?",
      a: "Bring it to daily office hours, post it in the Slack community where mentors reply within 6 hours, or ask your AI Mentor any time.",
    },
    {
      topic: "How it works",
      q: "How does the AI Vault stay current?",
      a: "Every major AI release gets a course within 48 hours. A workshop goes deep on each big update.",
    },
    {
      topic: "How it works",
      q: "Is every course available from day 1?",
      a: "Many are. Courses roll out over your first 3 months, and everything is available by month 3.",
    },
    {
      topic: "Time & schedule",
      q: "How long do I have access?",
      a: "12 months, to everything: courses, office hours, community, workshops, the daily brief and the AI Mentor.",
    },
    {
      topic: "Time & schedule",
      q: "How much time do I need?",
      a: "The bootcamp week is the most intense: 3 hours a day Monday to Friday, then 2 full weekend days. The Build Sprint week follows, with a session and workbook each day and a 2-day hackathon. After that, you learn at your own pace.",
    },
    {
      topic: "Time & schedule",
      q: "What are the session timings?",
      a: "Bootcamp week: Monday to Friday, 7–10 PM IST, and Saturday and Sunday, 10 AM–7 PM IST.",
    },
    {
      topic: "Time & schedule",
      q: "What if I miss a session?",
      a: "Every session is recorded. Office hours, the AI Mentor and the community help you catch up.",
    },
    {
      topic: "Time & schedule",
      q: "What if the dates don't work for me?",
      a: "You can defer once to a future month.",
    },
    {
      topic: "Fee & certificate",
      q: "What certificates do I get?",
      a: "Certified AI Orchestrator, earned through your projects and showing your level from 1 to 5, plus an NSDC certificate in Artificial Intelligence (AI) Tools and Workflows with Skill India.",
    },
    {
      topic: "Fee & certificate",
      q: "What does the program cost?",
      a: "₹49,999 for everything, with 12 months of access. No GST, through our NSDC and Skill India partnership.",
    },
    {
      topic: "Fee & certificate",
      q: "How does payment work?",
      a: "Pay ₹49,999 in one shot, or in easy EMIs over up to 12 months through partners such as Pine Labs and Klarna, or major credit cards.",
    },
  ],
};

// Learner stories for this page: the shared learners (with their card tint), the whole figure
// shown (fitPortraits) and the re-exported portraits for 10-17.
const FACE_X = {1: 0.562, 2: 0.638, 3: 0.604, 4: 0.58, 5: 0.594, 6: 0.627, 7: 0.552, 8: 0.557, 9: 0.53, 10: 0.491, 11: 0.504, 12: 0.495, 13: 0.527, 14: 0.374, 15: 0.515, 16: 0.504, 17: 0.487};
const OT = "/images/v4/orchestrator/testimonials";
export const orchestratorStories = {
  ...stories,
  title: "Hear It From Our Learners",
  fitPortraits: true,
  mobileLayout: "portrait-right",
  learners: stories.learners.map((l, i) => {
    const n = i + 1;
    return {
      ...l,
      portrait: n >= 10 ? `${OT}/nlt${n}.webp` : l.portrait,
      portraitFaceX: FACE_X[n],
      portraitHairTop: n >= 10 ? 0.01 : l.portraitHairTop,
    };
  }),
};

// International session times (US Eastern), one per day, Day 1 to Day 14. Shown in place of the IST
// times when the visitor is on USD pricing.
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const INTL_RANGES = [
  "9 AM–12 PM", "9 AM–12 PM", "9 AM–12 PM", "9 AM–12 PM", "9 AM–12 PM", "9 AM–6 PM", "9 AM–6 PM",
  "9 AM–12 PM", "9 AM–12 PM", "9 AM–12 PM", "9 AM–12 PM", "9 AM–12 PM", "9 AM–11 AM", "9 AM–11 AM",
];
export const orchestratorCurriculumIntl = {
  ...orchestratorCurriculum,
  units: orchestratorCurriculum.units.map((u, i) =>
    INTL_RANGES[i] ? { ...u, time: `${DAYS[i % 7]} · ${INTL_RANGES[i]} EST` } : u,
  ),
};
