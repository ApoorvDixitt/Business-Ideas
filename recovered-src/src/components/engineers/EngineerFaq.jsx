import { useState, useEffect } from "react";

const SPECIAL_SLUG = "2-day-ai-engineering-mastermind";

const EngineerFaq = () => {
  const faqs = [
    {
      question: "Do I need prior AI experience to join this workshop?",
      answer:
        " Basic programming knowledge (preferably Python) is required, but no advanced AI experience is necessary. We'll guide you from fundamentals to advanced implementations.",
    },
    {
      question: "How will the workshop sessions be conducted?",
      answer:
        " All sessions are LIVE via Zoom with interactive coding, real-time Q&A, and hands-on project implementation. This is not a passive webinar - you'll be building real AI systems.",
    },
    {
      question: "Will I receive recordings of the sessions?",
      answer:
        " No, to ensure maximum engagement and protect proprietary techniques, we don't provide recordings. This workshop is designed for active participation and implementation.",
    },
    {
      question: "What makes this different from other AI workshops?",
      answer:
        "  Unlike theoretical courses, our workshop focuses on building production-ready AI systems. You'll implement actual RAG systems and agentic AI solutions that solve real engineering problems.",
    },
    {
      question: " Will I be able to apply these skills immediately after the workshop?",
      answer:
        "  Absolutely. Every technique taught is designed for immediate implementation. Our engineers typically deploy their first AI system within a week of completing the workshop.",
    },
    {
      question: " Is there post-workshop support available?",
      answer:
        " Yes, you'll get access to our private community where mentors provide guidance for 30 days after the workshop.",
    },
    {
      question: " What if I can't attend the full workshop?",
      answer:
        " We strongly recommend attending all sessions as each builds on previous knowledge. However, we understand emergencies happen and will do our best to help you catch up.",
    },
    {
      question: " What if I can't attend the full workshop?",
      answer:
        " We strongly recommend attending all sessions as each builds on previous knowledge. However, we understand emergencies happen and will do our best to help you catch up.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);
  const [isEngineering, setIsEngineering] = useState(false);

  useEffect(() => {
    const slug = (window.location.pathname.split("/").pop() || "").trim();
    setIsEngineering(slug === SPECIAL_SLUG);
  }, []);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      className={
        "w-full py-10 " + (isEngineering ? "bg-[#121212]" : "bg-white")
      }
    >
      <div className="w-[90%] md:w-[80%] mx-auto">
        {/* Heading */}
        <div className="mb-6">
          <p
            className={
              "text-sm font-medium uppercase tracking-wide mb-2 " +
              (isEngineering ? "text-white/70" : "text-gray-600")
            }
          >
            More Doubts?
          </p>
          <h2
            className={
              "text-[30px] md:text-[36px] font-mackinac font-medium " +
              (isEngineering ? "text-white" : "text-black")
            }
          >
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className={
                  "overflow-hidden rounded-md border " +
                  (isEngineering ? "border-white/30" : "border-gray-300")
                }
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-4 py-3 flex items-center justify-between"
                >
                  <span
                    className={
                      "text-base font-figtree font-medium " +
                      (isEngineering ? "text-white" : "text-black")
                    }
                  >
                    {faq.question}
                  </span>
                  <span className="text-xl">
                    {isOpen ? (
                      <img src="/up.svg" alt="collapse" className={isEngineering? "invert" : "invert-0"} />
                    ) : (
                      <img src="/downa.svg" alt="expand" className={isEngineering? "invert" : "invert-0"} />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    className={
                      "px-4 py-3 text-base transition-all " +
                      (isEngineering ? "text-white/80 bg-transparent" : "text-gray-800 bg-white")
                    }
                    style={{ animation: "fadeIn 0.3s ease-in-out" }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EngineerFaq;
