import ToolCard from "./part1/ToolCard";
import Job from "./part2/Job";
import Research from "./part2/Research";
import Marketing from "./part2/Marketing";
import Design from "./part2/Design";
import Content from "./part2/Content";

const Part2AIToolsComponent = () => {
  // Icons components
  const icons = {
    chat: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 13.8214 2.48697 15.5291 3.33782 17L2.5 21.5L7 20.6622C8.47087 21.513 10.1786 22 12 22Z"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    edit: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M17 3.5L20.5 7M18.5 2L7 13.5L3.5 20.5L10.5 17L22 5.5L18.5 2Z"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    document: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V4C20 2.89543 19.1046 2 18 2Z"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 7H16"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 12H16"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 17H12"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    bulb: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9.66347 17H14.3364M12 3V4M18.364 5.63604L17.6569 6.34315M21 12H20M4 12H3M6.34309 6.34315L5.63599 5.63604M8 17.732C5.56108 16.2994 4 13.7843 4 11C4 6.58172 7.58172 3 12 3C16.4183 3 20 6.58172 20 11C20 13.7843 18.4389 16.2994 16 17.732V20C16 21.1046 15.1046 22 14 22H10C8.89543 22 8 21.1046 8 20V17.732Z"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    education: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 14L3 9L12 4L21 9L12 14Z"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19 11V16"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5 11V16L12 20L19 16"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    gear: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  };

  // Use cases data
  const useCases = [
    {
      icon: "chat",
      text: "Clean and organize messy datasets using AI tools",
    },
    {
      icon: "edit",
      text: "Summarize large datasets or reports in seconds",
    },
    {
      icon: "bulb",
      text: "Generate charts, tables, and insights without coding",
    },
    {
      icon: "gear",
      text: "Automate recurring analytics reports and dashboards",
    },
  ];

  const learningPoints = [
    "How to use AI tools like ChatGPT and Google AI Studio for analysis",
    "Automating data cleaning, sorting, and formatting with no-code workflows",
    "Extracting insights from spreadsheets, CSVs, and databases",
    "Using AI to build dashboards and visual summaries for reporting",
  ];

  return (
    <div
      id="part2-section"
      className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
      style={{
        borderLeft: "1px solid #08090A33",
        borderRight: "1px solid #08090A33",
      }}
    >
      <div className="px-4 md:px-[60px] py-8">
        {/* Data Analysis Section */}
        <ToolCard
          title="Data Analysis"
          useCases={useCases}
          learningPoints={learningPoints}
          icons={icons}
        />

        <Job />
        <Research />
        <Marketing />
        <Design />
        <Content />
      </div>
    </div>
  );
};

export default Part2AIToolsComponent;
