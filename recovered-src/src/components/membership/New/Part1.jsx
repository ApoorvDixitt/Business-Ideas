import ToolCard from "./part1/ToolCard";
import Claude from "./part1/Claude";
import Note from "./part1/Note";
import Per from "./part1/Per";
import Gem from "./part1/Gem";
import Not from "./part1/Not";
import Google from "./part1/Google";
import Make from "./part1/Make";
import Manus from "./part1/Manus";
import Hug from "./part1/Hug";
import Zapier from "./part1/Zap";
import Cop from "./part1/Cop";
import Gen from "./part1/Gen";

const Part1 = () => {
  // Icons components
  const icons = {
    chat: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac1.svg"
        className="h-6 w-6"
      />
    ),
    edit: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac2.svg"
        className="h-6 w-6"
      />
    ),
    document: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac3.svg"
        className="h-6 w-6"
      />
    ),
    bulb: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac4.svg"
        className="h-6 w-6"
      />
    ),
    education: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac5.svg"
        className="h-6 w-6"
      />
    ),
    gear: (
      <img
        src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ac6.svg"
        className="h-6 w-6"
      />
    ),
  };

  // Use cases data
  const useCases = [
    {
      icon: "chat",
      text: "Automate customer support conversations",
    },
    {
      icon: "edit",
      text: "Generate high-quality content",
    },
    {
      icon: "document",
      text: "Summarize articles, research papers, documents",
    },
    {
      icon: "bulb",
      text: "Brainstorm ideas for marketing, writing, product",
    },
    {
      icon: "education",
      text: "Create personalized tutoring and learning",
    },
    {
      icon: "gear",
      text: "Integrate into tools and workflows to automate",
    },
  ];

  // What you'll learn data
  const learningPoints = [
    "How ChatGPT works and where it fits in the AI ecosystem",
    "Prompt engineering techniques to get more accurate and useful outputs",
    "Using ChatGPT for business tasks like content creation, research, and communication",
    "Best practices for managing context, memory, and ensuring ethical AI use",
  ];

  return (
    <div
      id="part1-section"
      className="w-full bg-white font-fira-sans"
    >
      {/* Container with left and right borders */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid #08090A33",
          borderRight: "1px solid #08090A33",
        }}
      >
        {/* Content with 60px left padding */}
        <div className="px-4 md:px-[60px] py-8">
          {/* ChatGPT Section */}
          <ToolCard
            title="ChatGPT"
            backgroundImage="/tools/toolsgpt.svg"
            useCases={useCases}
            learningPoints={learningPoints}
            icons={icons}
          />

          <Claude />
          <Note />
          <Per />
          <Gem />
          <Not />
          <Google />
          <Make />
          <Manus />
          <Hug />
          <Zapier />
          <Cop />
          <Gen />
        </div>
      </div>
    </div>
  );
};

export default Part1;
