export const nav = {
  links: [
    { label: "For Business", href: "/for-business" },
    { label: "Apply as Mentor", href: "https://docs.google.com/forms/d/e/1FAIpQLSehQA4MvUwfcCW3cGEiDZYnm9CkvIP8SsfNmru9_IUy957pww/formResponse" },
    // { label: "Newsletter", href: "https://newsletter.stayingahead.com/" },
    { label: "About Us", href: "/about" },
  ],
  login: { label: "Log in", href: "https://platform.outskill.com" },
  explore: { label: "Explore Courses" },
  menu: {
    trackGroupLabel: "Track",
    openLabel: "Open menu",
    closeLabel: "Close menu",
  },
};

export const tracks = [
  {
    id: "gen",
    title: "For Non Coding Individuals",
    who: "No coding needed",
    programs: [
      { name: "Claude Workshop", time: "2 hours", tag: "Free", href: "/workshops/claude-workshop", outcome: "Practical Claude skills you can use at work right away.", preview: { name: "Claude Workshop", headline: "Learn AI skills you can use at work right away.", image: "/images/v4/mega-menu/claude.webp", amb: "#b0603a", deep: "#1b0f08" } },
      { name: "Agentic AI Workshop", time: "2 hours", tag: "Free", href: "/workshops/agentic-ai-workshop", outcome: "Build your first AI agent for a task you repeat every week.", preview: { name: "Agentic AI Workshop", headline: "Build your first AI agent.", image: "/images/v4/mega-menu/agentic.webp", amb: "#5a5f9a", deep: "#0c0e16" } },
      { name: "Bootcamp", time: "3 days", href: "/workshops/generative-ai-bootcamp", outcome: "Ship a web app, an agent, an AI assistant and an ad film.", preview: { name: "Generative AI Bootcamp", headline: "Build AI that takes work off your plate.", image: "/images/v4/mega-menu/genboot.webp", amb: "#8a5a58", deep: "#150e0d" } },
      { name: "AI Orchestrator Program", time: "14 days + 12 months", href: "/courses/ai-orchestrator-program", outcome: "Orchestrate AI across your whole job, with 12 months of support.", preview: { name: "AI Orchestrator Program", headline: "Stop doing tasks with AI. Start running it.", image: "/images/v4/mega-menu/orch.webp", amb: "#c0622a", deep: "#1d0e06" } },
      // { name: "Accelerator", time: "14 days", href: "/courses/ai-generalist-accelerator", outcome: "40+ live hours, mentored projects and a modern MBA." },
      // { name: "AI Tools Mastery", time: "6 months", href: "/courses/ai-tools-mastery", outcome: "Learn 20+ AI tools, build workflows and earn from them." },
      { name: "Fellowship", time: "6 + 6 months", tag: "By application", href: "/courses/ai-generalist-fellowship", outcome: "Master AI end to end, up to agentic workflows.", preview: { name: "AI Generalist Fellowship", headline: "Become the person who bills with AI.", image: "/images/v4/mega-menu/genfellow.webp", amb: "#3f8a7c", deep: "#0c1715" } },
    ],
  },
  {
    id: "eng",
    title: "For Coders",
    who: "For people who write code",
    programs: [
      { name: "Bootcamp", time: "2 days", href: "/workshops/engineering-ai-bootcamp", outcome: "Ship a working AI app wired into your own tools.", preview: { name: "AI Engineering Bootcamp", headline: "Build AI agents that work with your tools and data.", image: "/images/v4/bootcamp/14-day-bootcamp.webp", amb: "#2a7f96", deep: "#06181d" } },
      // { name: "Accelerator", time: "14 days", href: "/courses/ai-engineering-accelerator", outcome: "Build and deploy 7+ AI apps over 70+ live hours." },
      { name: "Fellowship", time: "6 + 6 months", tag: "By application", href: "/courses/ai-engineering-fellowship", outcome: "Build, deploy and scale your own AI models.", preview: { name: "AI Engineering Fellowship", headline: "Build and deploy AI that runs in production.", image: "/images/v4/mega-menu/engfellow.webp", amb: "#7d7f4c", deep: "#15160d" } },
    ],
  },
];
