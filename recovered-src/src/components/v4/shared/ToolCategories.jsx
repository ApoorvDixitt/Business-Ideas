import { Container } from "../homepage/shared/Container";

const ACC = "/images/v4/accelerator/curriculum/logos";
const FEL = "/images/v4/fellowship/curriculum/logos";

const CATEGORIES = [
  {
    eyebrow: "AI Assistants",
    title: "Put the leading AI models to work",
    points: [
      "Draft, research, summarise and analyse everyday work in minutes",
      "Pick the right model for each task and prompt it for reliable output",
      "Turn rough notes into emails, briefs and reports ready to send",
    ],
    tools: [
      { name: "ChatGPT", logo: `${ACC}/chatgpt.webp` },
      { name: "Claude", logo: `${ACC}/claude.webp` },
      { name: "Perplexity", logo: `/images/v4/homepage/tools/logo-perplexity.png` },
      { name: "Copilot", logo: `${ACC}/copilot.png` },
      { name: "Gemini", logo: `${FEL}/gemini.svg` },
      { name: "Meta AI", logo: `${ACC}/metaai.png` },
      { name: "DeepSeek", logo: `${ACC}/deepseek.png` },
    ],
  },
  {
    eyebrow: "Builds Without Code",
    title: "Go from idea to a working product",
    points: [
      "Describe what you need and get a working app, dashboard or internal tool",
      "Iterate in plain English, with or without coding experience",
      "Go from idea to a working prototype in hours, not weeks",
    ],
    tools: [
      { name: "Lovable", logo: `${ACC}/lovable.webp` },
      { name: "Bolt", logo: `${ACC}/bolt.webp` },
      { name: "Claude Code", logo: `${ACC}/claude-code.webp` },
      { name: "Codex", logo: `${ACC}/codex.webp` },
      { name: "Cursor", logo: `${ACC}/cursor.webp` },
      { name: "v0", logo: `${FEL}/v0.svg` },
      { name: "Replit", logo: `${ACC}/replit.webp` },
    ],
  },
  {
    eyebrow: "Agents & Automation",
    title: "Automate the work that repeats",
    points: [
      "Connect your apps so data moves between them without copy-paste",
      "Automate recurring reports, emails and follow-ups",
      "Build chat and voice agents that handle multi-step tasks, with you in control",
    ],
    tools: [
      { name: "N8n", logo: `${ACC}/n8n.webp` },
      { name: "Make", logo: `${FEL}/make.svg` },
      { name: "Zapier", logo: `${FEL}/zapier.svg` },
      { name: "Custom GPTs", logo: `${ACC}/chatgpt.webp` },
      { name: "Relevance AI", logo: `${ACC}/relevance-ai.webp` },
      { name: "Vapi", logo: `${ACC}/vapi.webp` },
      { name: "LangChain", logo: `${FEL}/langchain.svg` },
      { name: "Hugging Face", logo: `${ACC}/hugging-face.webp` },
    ],
  },
  {
    eyebrow: "Media & Content",
    title: "Create visuals, video and audio with AI",
    points: [
      "Generate on-brand images, videos and voiceovers in minutes",
      "Turn a script into a polished video with AI avatars and voices",
      "Produce ads, social posts and training content without a studio",
    ],
    tools: [
      { name: "HeyGen", logo: `/images/v4/creator-partnership/heygen.webp` },
      { name: "Higgsfield", logo: `${ACC}/higgsfield.webp` },
      { name: "Midjourney", logo: `${ACC}/midjourney.webp` },
      { name: "Runway", logo: `${FEL}/runway.svg` },
      { name: "Kling", logo: `${ACC}/kling-ai.webp` },
      { name: "ElevenLabs", logo: `${FEL}/elevenlabs.svg` },
      { name: "Suno", logo: `${ACC}/suno.webp` },
      { name: "Canva AI", logo: `${ACC}/canva.png` },
    ],
  },
  {
    eyebrow: "Meeting, Notes & Voice",
    title: "Capture and recall everything",
    points: [
      "Get summaries and action items from every meeting automatically",
      "Dictate emails, docs and messages as fast as you speak",
      "Ask questions across your documents and get cited answers",
    ],
    tools: [
      { name: "Granola", logo: `${ACC}/granola.avif` },
      { name: "Wispr Flow", logo: `${ACC}/wisprflow.png` },
      { name: "Fireflies", logo: `${ACC}/fireflies.webp` },
      { name: "NotebookLM", logo: `${FEL}/notebooklm.svg` },
    ],
  },
];

function ToolIcon({ tool }) {
  if (tool.logo) {
    return (
      <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-[10px] border border-white/[0.08] bg-[#242424]">
        <img src={tool.logo} alt={tool.name} className="h-7 w-7 object-contain" />
      </div>
    );
  }
  const initials = tool.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#242424]">
      <span className="text-[11px] font-medium text-white/40">{initials}</span>
    </div>
  );
}

function CategoryCard({ cat, toolCols = 4 }) {
  return (
    <div className="flex h-full flex-col rounded-[16px] border border-white/[0.08] bg-[#161616] p-5">
      <p className="mb-2 text-[11px] font-medium leading-[160%] tracking-[1.75px] text-white/40 uppercase">
        {cat.eyebrow}
      </p>
      <h3 className="mb-4 text-[18px] font-semibold leading-[130%] text-v4-cream">
        {cat.title}
      </h3>

      <ul className="mb-5 flex flex-col gap-3">
        {cat.points.map((point) => (
          <li key={point} className="flex items-start gap-2.5 text-[13px] leading-[150%] text-white/55">
            <svg className="mt-[2px] shrink-0" width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M2.5 7L5.5 10L11.5 4"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {point}
          </li>
        ))}
      </ul>

      <div className="mt-auto border-t border-white/[0.08] pt-4">
        <p className="mb-3 text-[10px] font-medium tracking-[1.75px] text-white/30 uppercase">
          Tools
        </p>
        <div className={toolCols === 4 ? "grid grid-cols-4 gap-x-2 gap-y-3" : "flex flex-wrap gap-x-3 gap-y-3"}>
          {cat.tools.map((tool) => (
            <div key={tool.name} className="flex flex-col items-center gap-1.5">
              <ToolIcon tool={tool} />
              <span className="w-full text-center text-[9px] leading-[130%] text-white/35">
                {tool.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ToolCategories({ eyebrow = "The Tools", heading = "Hands-on with AI tools that fit your work." }) {
  return (
    <section className="bg-v4-ink py-20 font-fira-sans mobile:py-14">
      <Container>
        <div className="mb-12 mobile:mb-8">
          <p className="mb-3 text-[16px] leading-[160%] tracking-[1.75px] uppercase mobile:text-[12px]">
            {eyebrow}
          </p>
          <h2 className="text-[40px] font-medium leading-[120%] text-v4-cream mobile:text-[28px]">
            {heading}
          </h2>
        </div>

        {/* Desktop: 3+2 layout */}
        <div className="hidden md:flex md:flex-col md:gap-4">
          <div className="grid grid-cols-3 gap-4">
            {CATEGORIES.slice(0, 3).map((cat) => (
              <CategoryCard key={cat.eyebrow} cat={cat} toolCols={4} />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {CATEGORIES.slice(3).map((cat) => (
              <CategoryCard key={cat.eyebrow} cat={cat} toolCols={0} />
            ))}
          </div>
        </div>
      </Container>

      {/* Mobile: horizontal scroll */}
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-6 px-6 pb-1 [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden">
        {CATEGORIES.map((cat) => (
          <div key={cat.eyebrow} className="w-[78vw] max-w-[300px] flex-none snap-start">
            <CategoryCard cat={cat} />
          </div>
        ))}
      </div>
    </section>
  );
}
