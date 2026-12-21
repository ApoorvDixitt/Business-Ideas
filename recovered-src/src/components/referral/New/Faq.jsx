import { useState, useEffect } from "react";

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isAccReferral, setIsAccReferral] = useState(false);

  useEffect(() => {
    // Check if URL contains acc-referral
    const currentUrl = window.location.href;
    if (currentUrl.includes("acc-referral")) {
      setIsAccReferral(true);
    }
  }, []);

  const faqs = [
    {
      question:
        "How long is the program?",
      answer: isAccReferral 
        ? "The program lasts 14 days."
        : "The program lasts 6 months.",
    },
    {
      question: "Is there any scholarship available?",
      answer:
        "Yes, we offer scholarships. Contact us to learn more.",
    },
    {
      question: "What is the process to get selected?",
      answer:
        "1️⃣ Book a call via Calendly. 2️⃣ Attend the interview. 3️⃣ Receive your offer letter if selected.",
    },
    {
      question: "Are all the sessions live?",
      answer:
        " Yes, all sessions are conducted live for an interactive learning experience.",
    },
    {
      question: " Do I get lifetime access to the content and communication?",
      answer:
        " Yes, you will have lifetime access to the program content and communication channels.",
    },
   
  ];

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="w-full py-16 bg-[#121212]">
      <div className="w-[90%] md:w-[80%] mx-auto">
        {/* Heading */}
        <div className="mb-6">
          <p className="text-sm font-medium text-white uppercase tracking-wide mb-2">
            More Doubts?
          </p>
          <h2 className="text-[30px] md:text-[36px] font-mackinac text-white font-medium">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-white/40 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleFaq(index)}
                className="w-full text-left px-4 py-3 flex items-center justify-between "
              >
                <span className="text-base font-figtree  font-medium text-white">
                  {faq.question}
                </span>
                <span className="text-xl text-gray-500">
                  {activeIndex === index ? (
                    <img src="/up.svg" className="invert"/>
                  ) : (
                    <img src="/downa.svg" className="invert"/>
                  )}
                </span>
              </button>
              {activeIndex === index && (
                <div
                  className="px-4 py-3 text-base text-white/60  transition-all"
                  style={{ animation: "fadeIn 0.3s ease-in-out" }}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;