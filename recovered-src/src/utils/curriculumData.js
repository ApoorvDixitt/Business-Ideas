// existing exports (keep as-is)
export const getDay1Sessions = (timezone) => [
  {
    session: `SESSION 1 • 11 AM - 2 PM ${timezone}`,
    title: "Generative AI Fundamentals",
    details: [
      "What are Neural Networks",
      "Correlation between NLP and LLM",
      "Probability Distribution",
      "Tokenization",
      "Thought Generation",
    ],
  },
  {
    session: `SESSION 2 • 3 PM - 4 PM ${timezone}`,
    title: "Introduction to Diffusion Models",
    details: [
      "Introduction to the concept of diffusion",
      "The math behind diffusion",
      "Categories of diffusion models",
      "The future of diffusion models",
      "Introduction to different proprietary AI models",
      "Touch base on open source AI tools",
    ],
  },
  {
    session: `SESSION 3 • 4 PM - 7 PM ${timezone}`,
    title: "Image and Video Manipulation",
    details: [
      "Dive into every feature of MidJourney",
      "Text to image prompting",
      "Image to image prompting",
      "Generating consistent images using AI",
      "Building realistic images",
      "Introduction to Runway ML",
      "Text to video prompting",
      "Audio generation using AI",
      "Connecting all dots for a bigger picture",
    ],
  },
];

export const getDay2Sessions = (timezone) => [
  {
    session: `SESSION 4 • 11 AM - 2 PM ${timezone}`,
    title: "Building Custom GPTs and Agentic Workflows",
    details: [
      "Connecting all dots for a bigger picture",
      "Build Your First Custom GPT",
      "Build an AI Bot that writes like you",
      "Fine Tuning Custom GPTs",
      "Future of Generative AI",
      "Roadmap for you to become an AI Generalist",
    ],
  },
  {
    session: `SESSION 5 • 3 PM - 5 PM ${timezone}`,
    title: "AI Automations with No-Code",
    details: [
      "Introduction to Make.com",
      "Trigger Actions: Automate based on events",
      "Connect Multiple Apps with AI",
      "Integrate ChatGPT API for Automation for Conversational Capabilities",
      "Build Your First AI Workflow",
    ],
  },
  {
    session: `SESSION END • AFTER 5 PM ${timezone}`,
    title: "Workbook-Led Activity",
    details: ["Hands-on exercises", "Interactive learning"],
  },
];

/* ----------------- ONLY ADDITIONS BELOW ----------------- */
/* Engineering track (3 sessions exactly as shared) */
export const getEngineeringDay1Sessions = (timezone) => [
  {
    session: `SESSION 1 • 7 PM - 11 PM ${timezone}`,
    title: "Introduction to LLMs, OpenAI APIs & Prompt Engineering",
    details: [
      "Deep understanding of LLM architecture and capabilities",
      "Hands-on experience with OpenAI APIs (GPT-3, GPT-4)",
      "Advanced prompt engineering techniques that get consistent results",
      "Skills to build powerful conversational agents from scratch",
      "Practical methods for optimizing AI outputs for different use cases",
    ],
  },
];

export const getEngineeringDay2Sessions = (timezone) => [
  {
    session: `SESSION 2 • 10 PM - 2 PM ${timezone}`,
    title: "Advanced AI Applications & Automation",
    details: [
      "Complete understanding of agentic AI architecture",
      "Skills to design and deploy multi-step AI workflows",
      "Ability to build self-improving AI applications",
      "Techniques for optimizing and scaling agentic systems",
      "Frameworks for connecting multiple AI agents together",
    ],
  },
  {
    session: `SESSION 3 • 3 PM - 7 PM ${timezone}`,
    title: "Multi-Agent AI Systems",
    details: [
      "Complete blueprint for creating multi-agent AI teams",
      "Skills to develop an MVP application using only AI agents",
      "Techniques for role-based agents (ideation, coding, testing, deployment)",
      "Methods for coordinating agent communication and collaboration",
      "Real-world implementation patterns that boost development productivity",
    ],
  },
];
