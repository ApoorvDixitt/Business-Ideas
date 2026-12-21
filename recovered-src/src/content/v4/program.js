const P = "/assets/program";
const G = "/assets/program/gen";

const PROMPT =
  "I'm a marketing manager at a SaaS company selling project management software. Write a product description for our new AI-powered task automation feature. Explain how it saves time without using the word saves time. Focus on the user's emotional win (they can finally focus on ";
const PROMPT_TEXT = "font-prompt text-[25px] leading-[130%]";

export const MOBILE_ARROW = { bg: "#ffffff", icon: `${P}/arrow-mobile.svg` };

export const tracks = {
  gen: { id: "gen", name: "Non-coding", line: "For people who don't write code" },
  eng: { id: "eng", name: "Coding",     line: "For people who know how to code" },
};

export const trackOrder = ["gen", "eng"];

export const trackUi = {
  groupLabel: "Choose your track",
};

export const program = {
  eyebrow: "The program",
  title: "One weekend. Two tracks.",
  sub: "Same dates, same mentors. Pick the track that matches how you work.",

  gen: [
    {
      title: "Generate Professional Visuals",
      sub: "Make work-ready images and videos yourself",
      span: 6,
      bg: "#c9b3a7",
      arrow: { bg: "#9f282a", icon: `${P}/arrow-light.svg` },
      story: "visuals",
      clip: true,
      mobile: {
        order: 0,
        height: 416,
        sub: "Create, refine, & produce work-ready images & videos with AI tools.",
        art: [
          { src: `${P}/visuals-portrait.webp`, left: -10.5, top: 104, width: 353, height: 442, blend: "darken", story: "portrait" },
          { video: "https://play.gumlet.io/embed/6aeb36cff042e05e23079b12?background=true&autoplay=true&loop=false&disable_player_controls=false", left: -31.8, top: 139.8, width: 401.6, height: 225.9, fill: "#c9b3a7", blend: "darken", mask: { src: "linear-gradient(to bottom, transparent, #000 9%, #000 80%, transparent)" }, story: "clip" },
          { src: `${P}/glow-visuals-mobile.svg`, left: -6.5, top: -274.5, width: 201, height: 532, transform: "rotate(90deg) scaleY(-1)", crop: { left: "-69.65%", top: "-26.32%", width: "239.3%", height: "152.64%" } },
        ],
      },
      art: [
        { src: `${P}/visuals-portrait.webp`, left: 136, top: 73, width: 418, height: 522, blend: "darken", story: "portrait" },
        { video: "https://play.gumlet.io/embed/6aeb36cff042e05e23079b12?background=true&autoplay=true&loop=false&disable_player_controls=false", left: 110.8, top: 115.4, width: 475.5, height: 267.5, fill: "#c9b3a7", blend: "darken", mask: { src: "linear-gradient(to bottom, transparent, #000 9%, #000 80%, transparent)" }, story: "clip" },
        { src: `${P}/glow-visuals-a.svg`, left: -36, top: -206, width: 201, height: 395, transform: "rotate(90deg) scaleY(-1)", crop: { left: "-54.73%", top: "-27.85%", width: "209.46%", height: "155.7%" } },
        { src: `${P}/glow-visuals-b.svg`, left: 107.5, top: -293.5, width: 201, height: 532, transform: "rotate(90deg) scaleY(-1)", crop: { left: "-104.48%", top: "-39.47%", width: "308.96%", height: "178.94%" } },
      ],
    },
    {
      title: "Build Apps with AI",
      sub: "Create custom GPTs and AI tools",
      span: 4,
      arrow: { bg: "#ffffff", icon: `${P}/arrow-dark.svg` },
      scene: "apps",
      designWidth: 432,
      mobile: {
        order: 1,
        height: 253,
        designWidth: 327,
        art: [
          { src: `${P}/apps-bg.webp`, left: -1, top: -111, width: 343, height: 614, filter: "blur(37px)" },
          { fill: "rgba(182,61,24,0.3)", left: 25, top: 90, width: 337, height: 220, backdrop: 20, blend: "color-dodge", radius: 8, story: "plate" },
        ],
      },
      art: [
        { src: `${P}/apps-bg.webp`, left: -40, top: -101, width: 512, height: 917, filter: "blur(32px)" },
        { fill: "rgba(182,61,24,0.3)", left: 32, top: 93, width: 418, height: 353, blend: "color-dodge", radius: 8, story: "plate" },
      ],
    },
    {
      title: "Automate Workflow",
      sub: "Connect AI tools, save hours",
      span: 3,
      bg: "#1c1c1c",
      arrow: { bg: "#ffffff", icon: `${P}/arrow-dark.svg` },
      scene: "workflow",
      designWidth: 315,
      mobile: { order: 4, height: 416, designWidth: 327 },
      art: [
        { src: `${P}/workflow-bg.webp`, left: -99, top: -52, width: 512, height: 768, transform: "scaleX(-1)", filter: "blur(12px)" },
        { fill: "#ffdf9d", left: 20, top: 121, width: 307, height: 329, backdrop: 17, blend: "screen", radius: 8, story: "plate" },
      ],
    },
    {
      title: "Master Prompt Engineering",
      sub: "Get 10x better outputs",
      span: 3,
      bg: "#08090a",
      arrow: { bg: "#ffffff", icon: `${P}/arrow-dark.svg` },
      scene: "prompt",
      designWidth: 315,
      mobile: { order: 2, height: 363, designWidth: 327 },
      art: [
        { src: `${G}/prompt-bg.webp`, left: -269, top: 50, width: 832, height: 470, transform: "rotate(90deg)", clip: true, crop: { left: "0%", top: "-73.19%", width: "100%", height: "246.38%" } },
        { text: PROMPT, left: 42, top: -213, width: 373, textClass: `${PROMPT_TEXT} text-white/30 [mask-image:linear-gradient(to_top,#000_32px,transparent_42px)]`, story: "p-past" },
        { text: "Focus on the user's emotional win (they can finally focus on ", left: 42, top: 336, width: 373, textClass: `${PROMPT_TEXT} text-white/20`, story: "p-next" },
        { src: `${P}/glow-prompt-a.svg`, left: -5.5, top: -245.5, width: 201, height: 532, transform: "rotate(90deg) scaleY(-1)", crop: { left: "-104.48%", top: "-39.47%", width: "308.96%", height: "178.94%" } },
        { src: `${P}/glow-prompt-b.svg`, left: 52.5, top: -243.5, width: 201, height: 532, transform: "rotate(90deg) scaleY(-1)", crop: { left: "-19.9%", top: "-7.52%", width: "139.8%", height: "115.04%" } },
        { src: `${P}/glow-prompt-c.svg`, left: 48.5, top: 144.5, width: 201, height: 532, transform: "rotate(-90deg)", crop: { left: "-64.68%", top: "-24.44%", width: "229.36%", height: "148.88%" } },
        { fill: "rgba(128,210,101,0.5)", left: 19, top: 132, width: 438, height: 184, blend: "color-dodge", opacity: 0.6, radius: 8, story: "p-rim" },
        { fill: "#082112", left: 25, top: 138, width: 418, height: 172, backdrop: 17, opacity: 0.6, radius: 8, story: "p-box" },
        { text: "I’m a Marketing manager at a SaaS company selling project management software. Write a product description for a new AI-powered task automation feature. ", story: "p-type", left: 42, top: 156, width: 499, textClass: `${PROMPT_TEXT} text-[rgba(120,193,135,0.38)]` },
      ],
    },
    {
      title: "Make AI speak or sing",
      sub: "Voiceovers, transcripts, or Music",
      span: 4,
      bg: "#0b0c0d",
      arrow: { bg: "#ffffff", icon: `${P}/arrow-voice.svg` },
      story: "voice",
      clip: true,
      mobile: {
        order: 3,
        height: 346,
        art: [
          { src: "/images/v4/homepage/program/voice-portrait.webp", left: -1, top: -1, width: 341, height: 452, story: "portrait" },
          { video: "https://play.gumlet.io/embed/6aeb36cff042e05e23079b13?background=true&autoplay=true&loop=false&disable_player_controls=false", left: 2.41, top: -1, width: 344.4, height: 459.2, story: "clip" },
        ],
      },
      art: [
        { src: "/images/v4/homepage/program/voice-portrait.webp", left: -16, top: -12, width: 448, height: 594, story: "portrait" },
        { video: "https://play.gumlet.io/embed/6aeb36cff042e05e23079b13?background=true&autoplay=true&loop=false&disable_player_controls=false", left: -11.52, top: -12, width: 452.5, height: 603.3, story: "clip" },
      ],
    },
  ],

  eng: [
    {
      title: "Agentic coding",
      sub: "Hand Cursor or Claude Code a whole task, not one line of autocomplete.",
      span: 6,
      bg: "#08090a",
      art: [],
      scene: "agentic",
      designWidth: 606,
      mobile: { order: 0, height: 416, designWidth: 291 },
    },
    {
      title: "MCP",
      sub: "Wire GitHub, your DB, Slack and your own APIs into your AI, once.",
      span: 4,
      bg: "#08090a",
      art: [],
      scene: "mcp",
      designWidth: 375,
      mobile: { order: 1, height: 326 },
    },
    {
      title: "Building agentic workflows",
      sub: "Hand an agent a ticket and it plans, writes, tests and opens the PR. You review.",
      span: 3,
      bg: "#08090a",
      art: [],
      scene: "workflows",
      designWidth: 318,
      mobile: { order: 2, height: 416 },
    },
    {
      title: "Inside the agent loop",
      sub: "Context, memory, tools, review: how agents actually work, not magic.",
      span: 3,
      bg: "#0b0c0d",
      art: [],
      scene: "agentLoop",
      designWidth: 318,
      mobile: { order: 4, height: 392 },
    },
    {
      title: "Orchestrating multi-agent systems",
      sub: "Coordinate a team of agents running tasks in parallel while you're away.",
      span: 4,
      bg: "#08090a",
      art: [],
      scene: "multiAgent",
      mobile: { order: 3, height: 416 },
    },
  ],
};
