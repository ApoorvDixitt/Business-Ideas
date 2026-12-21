import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { faqsBySlug } from "../../../data/faqs";
import { faqShowInFreeMap } from "../../../data/faqShowInFree";

const Faq = ({ isHomePage = false }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isFreeVersion, setIsFreeVersion] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    const currentURL = window.location.href;
    setIsFreeVersion(currentURL.includes("mastermind-free"));

    // Get FAQs based on current route
    const pathname = window.location.pathname;
    const slug = pathname.split("/").filter(Boolean).pop() || "";
    const currentFaqs = faqsBySlug[slug] || faqsBySlug["2-day-ai-mastermind"] || [];
    setFaqs(currentFaqs);
  }, []);

  // Add showInFree property to FAQs based on mapping
  const faqsWithShowInFree = faqs.map((faq) => ({
    ...faq,
    showInFree: faqShowInFreeMap[faq.question] ?? true,
  }));

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  // First filter by free version
  const filteredFaqs = isFreeVersion
    ? faqsWithShowInFree.filter((faq) => faq.showInFree)
    : faqsWithShowInFree;

  // Then limit to 6 on homepage if not expanded
  const displayedFaqs =
    isHomePage && !showAll ? filteredFaqs.slice(0, 6) : filteredFaqs;

  return (
    <section className="w-full py-16 bg-[#121212]">
      <div className="w-[90%] md:w-[80%] mx-auto">
        {/* Heading */}
        <div className="mb-6">
          <p className="text-sm font-medium text-white uppercase tracking-wide mb-2">
            COMMON QUESTIONS
          </p>
          <h2 className="text-[30px] md:text-[36px] font-mackinac text-white font-medium">
            Everything you&apos;re wondering about
          </h2>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {displayedFaqs.map((faq, index) => (
            <div
              key={index}
              className="border border-white/40 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full text-left px-4 py-3 flex items-center justify-between "
              >
                <span className="text-base font-figtree font-medium text-white">
                  {faq.question}
                </span>
                <span className="text-xl text-white">
                  {activeIndex === index ? (
                    <img src="/up.svg" alt="Collapse" className="invert" />
                  ) : (
                    <img src="/downa.svg" alt="Expand" className="invert" />
                  )}
                </span>
              </button>
              {activeIndex === index && (
                <div
                  className="px-4 py-3 text-base text-white/80 transition-all"
                  style={{ animation: "fadeIn 0.3s ease-in-out" }}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Load More Button - Only show on homepage when not all FAQs are displayed */}
        {isHomePage && !showAll && filteredFaqs.length > 6 && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setShowAll(true)}
              className="bg-[#1c1c1c] border border-white/40 text-white px-8 py-3 rounded-xl font-medium font-figtree hover:bg-[#2c2c2c] transition-colors"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
Faq.propTypes = {
  isHomePage: PropTypes.bool,
};

export default Faq;
