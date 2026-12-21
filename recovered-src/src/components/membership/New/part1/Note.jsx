import ToolCard from "./ToolCard";

const Note = () => {
  // Icons for NoteBook LM card
  const icons = {
    chat: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac2.svg"
        className="h-6 w-6"
      />
    ),
    edit: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac16.svg"
        className="h-6 w-6"
      />
    ),
    document: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac15.svg"
        className="h-6 w-6"
      />
    ),
    bulb: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac13.svg"
        className="h-6 w-6"
      />
    ),
    gear: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac14.svg"
        className="h-6 w-6"
      />
    ),
    shield: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac12.svg"
        className="h-6 w-6"
      />
    ),
  };

  // Use cases data with icons
  const useCases = [
    {
      icon: "chat",
      text: "Summarize and organize research notes quickly and accurately",
    },
    {
      icon: "shield",
      text: "Collaborate on academic or project-based content with AI assistance",
    },
    {
      icon: "bulb",
      text: "Manage large sets of information for reports, articles, or studies",
    },
    {
      icon: "gear",
      text: "Integrate with Google Workspace for seamless document handling",
    },
    {
      icon: "document",
      text: "Use AI to search, query, and extract insights from personal notes",
    },
    {
      icon: "edit",
      text: "Customize notebooks for specific industries, topics, or workflows",
    },
  ];

  // What you'll learn data
  const learningPoints = [
    "Key features of NotebookLM and how it enhances knowledge work",
    "How to use it for summarization, research support, and organization",
    "Collaborative tools and integration with Google Docs and Drive",
    "Building AI-powered notebooks for specific use cases and domains",
    "Ensuring privacy and control over your content while working with AI",
  ];

  return (
    <ToolCard
      title="NoteBook LM"
      backgroundImage="/tools/toolsnote.svg"
      useCases={useCases}
      learningPoints={learningPoints}
      icons={icons}
    />
  );
};

export default Note;
