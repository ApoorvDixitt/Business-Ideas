import { useState } from "react";
import PropTypes from "prop-types";

const Faq = ({
  faqs,
  iconColor = "text-white/60",
  answerColor = "text-white/60",
}) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="w-full py-10 bg-[#121212]">
      <div className="w-[90%] md:w-[80%] mx-auto mb-12">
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
            <div
              key={index}
              className="border border-white/40 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full text-left px-4 py-3 flex items-center justify-between"
              >
                <span className="text-base font-figtree font-medium text-white">
                  {faq.question}
                </span>
                <span className={`text-xl ${iconColor}`}>
                  {activeIndex === index ? (
                    <img src="/up.svg" className="invert" alt="Collapse" />
                  ) : (
                    <img src="/downa.svg" className="invert" alt="Expand" />
                  )}
                </span>
              </button>
              {activeIndex === index && (
                <div
                  className={`px-4 py-3 text-base ${answerColor} transition-all`}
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

Faq.propTypes = {
  faqs: PropTypes.arrayOf(
    PropTypes.shape({
      question: PropTypes.string.isRequired,
      answer: PropTypes.string.isRequired,
    })
  ).isRequired,
  iconColor: PropTypes.string,
  answerColor: PropTypes.string,
};

export default Faq;
