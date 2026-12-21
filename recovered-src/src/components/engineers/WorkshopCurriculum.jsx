import { useState } from "react";

const WorkshopCurr = () => {
  const [openSession, setOpenSession] = useState(null);

  const toggleSession = (index) => {
    setOpenSession(openSession === index ? null : index);
  };

const day1Sessions = [
  {
    session: "SESSION 1 • 7 PM - 11 PM IST",
    title: "Introduction to LLMs, Prompt Engineering, AI Led Coding & Building AI Agents",
    details: [
      "Learn how LLMs like GPT-4 work and power AI-driven automation.",
      "Practice prompt engineering to generate optimized code.",
      "Integrate OpenAI APIs into real-world coding projects.",
      "Build and deploy your own AI-powered coding agents.",
    ],
  },
  //  {
  //       session: "SESSION 2 • 3 PM - 7 PM IST",
  //       title: " Advanced AI Applications & Automation",
  //     details: [
  //        "Complete understanding of agentic AI architecture",
  //       "Skills to design and deploy multi-step AI workflows",
  //       "Ability to build self-improving AI applications",
  //       "Techniques for optimizing and scaling agentic systems",
  //       "Frameworks for connecting multiple AI agents together"
  //     ],
  //   },
];

const day2Sessions = [
  {
    session: "SESSION 2 • 10 AM - 2 PM IST",
    title: "Agentic AI Workflow Demo & Agentic AI use-cases",
    details: [
      "Understand the fundamentals of Agentic AI and autonomous agents.",
      "Learn how to design, deploy, and connect AI agents to real-world tools.",
      "Explore industry use cases for automation and intelligent assistants.",
      "Build multi-agent workflows for efficient, autonomous AI systems.",
    ],
  },
  {
    session: "SESSION 3 • 3 PM - 7 PM IST",
    title: "Deep Dive on MCPs & Agentic Orchestration",
    details: [
      "Learn how Model Context Protocols (MCPs) enable coordination among AI agents.",
      "Understand how MCPs support scalable, context-aware agent orchestration.",
      "Explore how Agentic Orchestration manages reasoning, memory, and task flow.",
      "Gain skills to design and implement MCP-driven multi-agent architectures.",
    ],
  },
];

  const renderSessions = (sessions, day) => {
    return sessions.map((session, index) => (
      <div
        key={index}
        className="border border-gray-300 mb-4 cursor-pointer transition-all duration-300 ease-in-out"
        onClick={() => toggleSession(`${day}-${index}`)}
      >
        <div className="flex justify-between items-center bg-gray-50 p-4">
          <div>
            <p className="text-[12px] md:text-sm font-medium font-figtree text-gray-600 mb-2">
              {session.session}
            </p>
            <h3 className="md:text-xl text-base font-medium font-figtree">
              {session.title}
            </h3>
          </div>
          <div>
            {openSession === `${day}-${index}` ? (
              <img
                src="/up.svg"
                className="text-gray-600 text-xl"
                alt="Collapse"
              />
            ) : (
              <img
                src="/downa.svg"
                className="text-gray-600 text-xl"
                alt="Expand"
              />
            )}
          </div>
        </div>
        {openSession === `${day}-${index}` && (
          <div className="mt-4 bg-white p-4 rounded-lg shadow-sm">
            <ul className="list-decimal list-inside text-sm text-gray-700">
              {session.details.map((detail, idx) => (
                <li
                  key={idx}
                  className="text-sm font-normal md:text-base font-figtree"
                >
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    ));
  };

  return (
    <div className="w-full py-10 sm:py-20 flex items-center justify-center">
      <div className="w-[90%] md:w-4/5">
        <div className="text-left mb-8">
          <h3 className="text-sm font-figtree font-medium text-gray-600 uppercase">
            Curriculum
          </h3>
          <h2 className="text-[28px] sm:text-[36px] font-medium font-mackinac mt-2">
            What will you learn in 12 hours?
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <h4 className="text-lg font-medium font-figtree mb-4">Day 1</h4>
            {renderSessions(day1Sessions, "day1")}
          </div>

          <div className="flex-1">
            <h4 className="text-lg font-medium font-figtree mb-4">Day 2</h4>
            {renderSessions(day2Sessions, "day2")}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkshopCurr;
