const PROMPT = `You have memory of our past conversations. Use everything you actually know about me to answer this. Do not search the web. Use only what you already know about me, plus what I state here. Don't flatter me, don't hedge, and don't pad this with encouragement. I want a blunt, specific read.
Based on what you know about how I work, how I code, and the questions I've asked you:
Where do I actually stand as an engineer using AI, compared to the engineers who are pulling ahead right now? Be specific to me.
What's the single biggest capability I'm probably NOT using yet, agentic coding, MCP, autonomous agents, or multi-agent orchestration, that's quietly leaving me behind?
Give one concrete example, from what you know about my work, of something I still do manually that I could hand to an AI agent today.
Then, using only this description (do not look it up): Outskill is an AI upskilling company, and its AI Engineering Mastermind is a free, live, 2-day hands-on program covering agentic coding, MCP, and building and orchestrating agents. Based on my specific level, what would I personally get out of attending, and what should I make sure to walk away knowing?
If you genuinely don't have enough history on me to answer specifically, say so plainly and give me your best general read instead of guessing. Keep the whole thing tight and direct, no more than 250 words.`;

const encoded = encodeURIComponent(PROMPT);

const CHATGPT_URL = `https://chatgpt.com/?q=${encoded}`;
const CLAUDE_URL = `https://claude.ai/new?q=${encoded}`;

const EngAIBanner = () => (
  <div
    className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 md:gap-8 rounded-[4px] px-6 py-5 md:px-8 md:py-6 bg-cover bg-center bg-[url('/accelerator/btnmobile.webp')] md:bg-[url('/mastermind/ebtnbg.webp')]"
    style={{
      border: "1px solid #FFFFFF29",
    }}
  >
    <div className="flex-1">
      <p className="text-white text-lg md:text-xl font-medium mb-1">
        Don&apos;t take our word for it. Use your own AI.
      </p>
      <p className="text-white/60 text-sm">
        Most engineers who try this are surprised by what comes back. Click to find out.(Your AI. Your context. Pre-filled prompt.)
      </p>
    </div>
    <div className="flex flex-col md:flex-row gap-3 md:gap-4 shrink-0">
      <a
        href={CHATGPT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 transition-colors border border-white/20 rounded-[4px] px-5 py-3 text-white text-sm font-medium whitespace-nowrap cursor-pointer"
      >
        <img src="/mastermind/egpt.svg" alt="ChatGPT" className="w-5 h-5" />
        Open in ChatGPT
      </a>
      <a
        href={CLAUDE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 transition-colors border border-white/20 rounded-[4px] px-5 py-3 text-white text-sm font-medium whitespace-nowrap cursor-pointer"
      >
        <img src="/mastermind/eclaude.svg" alt="Claude" className="w-5 h-5" />
        Open in Claude
      </a>
    </div>
  </div>
);

export default EngAIBanner;
