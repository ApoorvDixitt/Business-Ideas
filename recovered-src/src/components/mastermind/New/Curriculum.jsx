import { useState, useEffect } from "react";
import {
  getDay1Sessions,
  getDay2Sessions,
  getEngineeringDay1Sessions,
  getEngineeringDay2Sessions,
} from "../../../utils/curriculumData";

const Curriculum = () => {
  const [openSession, setOpenSession] = useState(null);
  const [timezone, setTimezone] = useState("IST");
  const [useEngineering, setUseEngineering] = useState(false);

  useEffect(() => {
    const url = window.location.href;
    setTimezone(url.includes("mastermind-usd") ? "EST" : "IST");
    setUseEngineering(url.includes("2-day-ai-engineering-mastermind"));
  }, []);

  const toggleSession = (sessionId) =>
    setOpenSession(openSession === sessionId ? null : sessionId);

  const day1Sessions = useEngineering
    ? getEngineeringDay1Sessions(timezone)
    : getDay1Sessions(timezone);

  const day2Sessions = useEngineering
    ? getEngineeringDay2Sessions(timezone)
    : getDay2Sessions(timezone);

  /* ...the rest of your component exactly the same... */
  // (no changes below this line)
  const ChevronDown = () => (
    <svg className="w-5 h-5 text-white transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
  const ChevronUp = () => (
    <svg className="w-5 h-5 text-white transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
    </svg>
  );

  const renderSessions = (sessions, day) => (
    sessions.map((session, index) => {
      const sessionId = `${day}-${index}`;
      const isOpen = openSession === sessionId;
      return (
        <div key={sessionId} className="rounded-xl mb-4 cursor-pointer transition-all duration-300 ease-in-out">
          <div
            className="flex justify-between items-center border border-white/40 rounded-xl bg-[#303030] p-4 hover:bg-[#404040] transition-colors duration-200"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleSession(sessionId); }}
          >
            <div className="flex-1 pr-4">
              <p className="text-[12px] md:text-sm font-medium font-figtree text-white mb-2">{session.session}</p>
              <h3 className="md:text-xl text-base font-medium font-figtree text-white">{session.title}</h3>
            </div>
            <div className="flex-shrink-0">{isOpen ? <ChevronUp /> : <ChevronDown />}</div>
          </div>
          {isOpen && (
            <div className="mt-4 bg-[#303030] border border-white/40 p-4 rounded-xl shadow-sm animate-in slide-in-from-top-2 duration-300">
              <ul className="list-decimal list-inside text-sm text-white space-y-2">
                {session.details.map((detail, idx) => (
                  <li key={idx} className="text-sm font-normal md:text-base font-figtree">{detail}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      );
    })
  );

  return (
    <div className="w-full py-10 sm:py-20 flex items-center justify-center bg-[#121212]">
      <div className="w-[90%] md:w-4/5">
        <div className="text-left mb-8">
          <h3 className="text-sm font-figtree font-medium text-white uppercase">Curriculum</h3>
          <h2 className="text-[28px] sm:text-[36px] text-white font-medium font-mackinac mt-2">
            What will you learn in {useEngineering ? "12" : "16"} hours?
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <h4 className="text-lg font-medium font-figtree mb-4 text-white">Day 1</h4>
            {renderSessions(day1Sessions, "day1")}
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-medium font-figtree mb-4 text-white">Day 2</h4>
            {renderSessions(day2Sessions, "day2")}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Curriculum;
