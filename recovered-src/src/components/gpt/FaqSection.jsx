import { useState } from "react";

const GPTFaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "What is ChatGPT, and how can it benefit my business?",
      answer:
        "ChatGPT is an AI language model that can automate tasks, improve efficiency, and enhance customer engagement.",
    },
    {
      question:
        "Can I expect hands-on training and practical examples during the workshop?",
      answer:
        "Yes, the workshop includes hands-on training with practical examples.",
    },
    {
      question:
        "How can ChatGPT help me save time and resources in my business operations?",
      answer:
        "ChatGPT saves time and resources by automating content creation, customer support, and data analysis.",
    },
    {
      question:
        "What kind of support and resources will be available to me after the workshop ?",
      answer:
        "Post-workshop support includes access to resources, community forums, and email support.",
    },
    {
      question:
        "How can I stay updated on future developments, workshops, and courses related to ChatGPT?",
      answer:
        "Stay updated through our newsletter, website, and social media channels.",
    },
    {
      question: "When does the workshop start?",
      answer:
        "You can find all the details regarding the workshop dates and timings on the top of the page.",
    },
    {
      question: "Will this be live or pre-recorded?",
      answer:
        "No, this is not a live session but even better than that! Here's why :This is an Interactive GrowthSchool experience in which you will be learning practical concepts taught by your mentor. You will be attending this stream with like-minded doers like you, while participating in polls, answering thought-provoking questions, attempting quizzes, and doing many more exciting activities.By the end of the value-packed session, you will have a roadmap to reach your desired outcomes 🚀",
    },
    {
      question: "What are the timings?",
      answer:
        "You can get all the details related to the timings and dates of the workshop on the top of the page.",
    },
    {
      question:
        "I have a full time job, not sure if I can make it. Will you be sharing recordings?",
      answer:
        "The workshop is Live over the weekend, so your work will not be hampered. But the sessions will not be recorded.",
    },
    {
      question: "Would there be any certificate on completion?",
      answer:
        "Yes! You will receive a certificate on completion if you attend the entire live session.",
    },
    {
      question: "Do you have an affiliate program?",
      answer: "As of now. We don't.",
    },
    {
      question: "Can I download the videos?",
      answer: "No, you can only attend them live.",
    },
    {
      question: "I made the payment but didn't receive any email.",
      answer:
        "Please write to: hi@growthschool.io and our awesome support team will get back to you in under 6 hours.",
    },
    {
      question: "When can I receive the bonus?",
      answer:
        "You will receive all the bonuses within 48 hours once the workshop is done.",
    },
    {
      question: "What is the timezone?",
      answer: "It is IST(Indian Standard Time).",
    },
    {
      question: "Who should attend this workshop?",
      answer:
        "This workshop is designed for marketers of all levels and industries who want to harness the power of AI and ChatGPT to enhance their professional skills and success.",
    },
    {
      question: "Will I receive a certificate upon completion?",
      answer:
        "Absolutely! You'll get a virtual certificate signed by your mentor, verifying your completion of the course. It's a tangible way to showcase your newly acquired skills and expertise. ",
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div
      data-section-theme="light"
      className="w-full font-fira-sans"
      style={{
        borderTop: "1px solid #08090A33",
        borderBottom: "1px solid #08090A33",
      }}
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
        <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px] py-16">
          <div className="flex flex-col md:flex-row gap-12">
            {/* Left Side - Heading (35%) */}
            <div className="md:w-[35%]">
              <p className="text-black text-[16px] tracking-[1.75px] leading-[160%] font-normal uppercase mb-4">
                COMMON QUESTIONS
              </p>
              <h2 className="text-black text-[30px] md:text-[38px] leading-[120%] font-medium">
                Everything you&apos;re wondering about
              </h2>
            </div>

            {/* Right Side - FAQ Items (65%) */}
            <div className="md:w-[65%]">
              <div className="space-y-4">
                {faqData.map((faq, index) => (
                  <div
                    key={index}
                    className="border border-[#08090A4D] rounded-[2px] bg-[#F5F5F5]"
                  >
                    {/* Question */}
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full flex justify-between items-center p-6 py-3 text-left hover:bg-black/5 transition-colors"
                    >
                      <span className="text-black text-base font-medium pr-4">
                        {faq.question}
                      </span>
                      <span
                        className="text-2xl text-black flex-shrink-0 transition-transform duration-300"
                        style={{
                          transform:
                            openIndex === index
                              ? "rotate(45deg)"
                              : "rotate(0deg)",
                        }}
                      >
                        +
                      </span>
                    </button>

                    {/* Answer */}
                    {openIndex === index && (
                      <div className="px-6 pb-6 pt-2">
                        <p className="text-black/70 text-base leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GPTFaqSection;
