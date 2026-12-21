import ToolCard from "./ToolCard";

const Claude = () => {
  // Icons for Claude card
  const icons = {
    chat: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac1.svg"
        className="h-6 w-6"
      />
    ),
    edit: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac11.svg"
        className="h-6 w-6"
      />
    ),
    document: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac8.svg"
        className="h-6 w-6"
      />
    ),
    bulb: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac8.svg"
        className="h-6 w-6"
      />
    ),
    gear: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac9.svg"
        className="h-6 w-6"
      />
    ),
    shield: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac7.svg"
        className="h-6 w-6"
      />
    ),
  };

  // Use cases data with icons
  const useCases = [
    {
      icon: "chat",
      text: "Handle complex customer or internal queries with thoughtful, accurate responses",
    },
    {
      icon: "shield",
      text: "Automate content moderation and ensure compliance with policies",
    },
    {
      icon: "bulb",
      text: "Assist teams with productivity tasks through seamless integrations",
    },
    {
      icon: "gear",
      text: "Power enterprise-level workflows with high-performance AI",
    },
    {
      icon: "document",
      text: "Provide safe, privacy-conscious responses in sensitive environments",
    },
    {
      icon: "edit",
      text: "Support ethical AI deployment in regulated industries",
    },
  ];

  // What you'll learn data
  const learningPoints = [
    "The core features of Claude and how it differs from models like GPT",
    "How to fine-tune Claude for enterprise or industry-specific tasks",
    "Using Claude for content moderation, compliance, and internal knowledge support",
    "Integrating Claude into workflows and productivity tools",
    "Understanding Claude's approach to safety, privacy, and reinforcement learning from human feedback (RLHF)",
  ];

  return (
    <ToolCard
      title="Claude"
      backgroundImage="/tools/tooldclaude.svg"
      useCases={useCases}
      learningPoints={learningPoints}
      icons={icons}
    />
  );
};

export default Claude;
