import { useState, useEffect, useRef } from "react";
import { getHotstarSchedule } from "../../utils/hotstarSchedule";


const GPTCurriculum = () => {
  const { mode } = getHotstarSchedule();
  const HIDDEN_IN_THREE_HOUR = [2, 3, 4, 8];


  const [activeCard, setActiveCard] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const cardRefs = useRef([]);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const topics = [
    {
      number: "01",
      title: "UNDERSTANDING GENERATIVE AI & PROMPT ENGINEERING",
    },
    {
      number: "02",
      title: "CHATGPT AND 20+ AI TOOLS",
    },
    {
      number: "03",
      title: "CREATE AI-POWERED WRITING ASSISTANTS",
    },
    {
      number: "04",
      title: "AUTOMATE WORKFLOWS WITH AI AND NO-CODE PLATFORMS",
    },
    {
      number: "05",
      title: "BUILD DIGITAL PRODUCTS WITHOUT CODE",
    },
    {
      number: "06",
      title: "USE AI FOR DATA ANALYSIS AND DECISION-MAKING",
    },
    {
      number: "07",
      title: "CONTENT CREATION USING GENAI",
    },
    {
      number: "08",
      title: "EMERGING AI TRENDS",
    },
    {
      number: "09",
      title: "MASTERMIND GRADUATION & NEXT STEPS",
    },
  ];

  const cards = [
    {
      title: "Understanding Generative AI & Prompt Engineering",
      description:
        "Gain a deep, working knowledge of how generative AI models function and master the art of prompt engineering to get precise, high-quality outputs from any AI tool.",
      points: [
        "Gain a deep, working knowledge of how generative AI models like ChatGPT, Claude, and Gemini function.",
        "Learn the key principles of prompt engineering to get precise, high-quality outputs from any AI tool.",
        "Understand how to effectively communicate with AI, whether for generating content, code, images, or strategy ideas.",
        "Walk away with practical skills to leverage AI for a variety of tasks and business needs.",
      ],
    },
    {
      title: "ChatGPT and 20+ AI Tools",
      description:
        "Explore a curated set of 20+ powerful AI tools designed to save you hours of manual work and transform your productivity across writing, research, brainstorming, and design.",
      points: [
        "Explore a curated set of 20+ powerful AI tools designed to save you hours of manual work.",
        "From writing and research to brainstorming, task management, and design—this session will give you the ultimate productivity toolkit.",
        "You'll not only discover which tools to use, but also learn how to integrate them into your daily workflow for maximum efficiency.",
      ],
    },
    {
      title: "Create AI-Powered Writing Assistants",
      description:
        "Build your own AI writing bot trained to sound just like you, using GPT-powered tools to fine-tune AI and replicate your unique tone and writing style.",
      points: [
        "Build your own AI writing bot trained to sound just like you.",
        "Use GPT-powered tools to fine-tune AI to replicate your unique tone and writing style.",
        "Easily write blogs, social posts, emails, or scripts that feel personal and on-brand.",
        "Learn the future of scalable, authentic content creation.",
      ],
    },
    {
      title: "Automate Workflows with AI and No-Code Platforms",
      description:
        "Learn to build AI-driven automations using no-code platforms like Make.com, automating tasks like posting content, sending emails, and updating databases.",
      points: [
        "Learn to build AI-driven automations using no-code platforms like Make.com.",
        "Automate tasks like posting content on LinkedIn, sending follow-up emails, and updating databases.",
        "Make AI work in the background so you can focus on big-picture thinking.",
      ],
    },
    {
      title: "Build Digital Products without Code",
      description:
        "No coding knowledge needed to build and launch products. Use no-code platforms and AI tools to create apps, landing pages, automations, and digital products.",
      points: [
        "No coding knowledge needed to build and launch products.",
        "Use no-code platforms like Vibe Coding and AI tools to create apps, landing pages, automations, and digital products.",
        "Gain the power to turn your ideas into working solutions without a developer.",
      ],
    },
    {
      title: "Use AI for Data Analysis and Decision-Making",
      description:
        "Learn how to clean, analyze, and make sense of raw data with AI, extracting insights and creating visual dashboards in minutes from sales data, survey results, and business metrics.",
      points: [
        "Learn how to clean, analyze, and make sense of raw data with AI.",
        "Extract insights and create visual dashboards in minutes from sales data, survey results, and business metrics.",
        "Use AI as your personal data analyst to make faster, smarter decisions.",
      ],
    },
    {
      title: "Content Creation Using GenAI",
      description:
        "Speed up content creation and improve quality with AI, generating scroll-stopping content for LinkedIn, Instagram, emails, and websites quickly while keeping the human touch intact.",
      points: [
        "Speed up content creation and improve quality with AI.",
        "Generate scroll-stopping content for LinkedIn, Instagram, emails, and websites quickly.",
        "Practice writing hooks, headlines, blogs, carousels, and scripts using AI, keeping the human touch intact.",
      ],
    },
    {
      title: "Emerging AI Trends",
      description:
        "Stay ahead in the rapidly evolving AI world by discovering the latest tools, innovations, and business applications you should watch, learning how top professionals use AI for growth.",
      points: [
        "Stay ahead in the rapidly evolving AI world.",
        "Discover the latest tools, innovations, and business applications you should watch.",
        "Learn how top professionals use AI for growth, cost-saving, and gaining a competitive edge.",
      ],
    },
    {
      title: "Mastermind Graduation & Next Steps",
      description:
        "Celebrate completing an intensive, transformative AI education, review core frameworks that will serve you forever, and connect with your cohort to continue learning together.",
      points: [
        "Celebrate completing an intensive, transformative AI education.",
        "Review core frameworks and mental models that will serve you forever.",
        "Connect with your cohort and continue learning together.",
        "Get resources and guidance for staying ahead in the rapidly evolving AI landscape.",
      ],
    },
  ];

  useEffect(() => {
    const observers = cardRefs.current.map((card, index) => {
      if (!card) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveCard(index);
          }
        },
        {
          root: null,
          threshold: 0.3,
          rootMargin: "-10% 0px -10% 0px",
        },
      );

      observer.observe(card);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, [cards.length]);

  const visibleTopics =
  mode === "three_hour"
    ? topics.filter((_, i) => !HIDDEN_IN_THREE_HOUR.includes(i))
    : topics;

const visibleCards =
  mode === "three_hour"
    ? cards.filter((_, i) => !HIDDEN_IN_THREE_HOUR.includes(i))
    : cards;


  return (
    <div
      data-section-theme="light"
      className="w-full bg-white font-fira-sans"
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
        {/* Header Section - sticky */}
        <div
          className="md:sticky md:top-0 z-10 bg-white px-4 md:px-0 md:pl-[60px] py-8"
          style={{
            borderBottom: "1px solid #08090A33",
          }}
        >
          <h2 className="text-black text-[30px] md:text-[38px] leading-[120%] font-medium">
  Here&apos;s What You&apos;ll Learn in the
  <br />
  {mode === "three_hour" ? "3 Hour AI Training" : "2-Day AI Mastermind"}
</h2>

        </div>

        {/* Content Section with bottom border */}
        <div
          className="md:px-0 md:pl-[60px]"
          style={{
            borderBottom: isMobile ? "none" : "1px solid #08090A33",
          }}
        >
          <div className="flex flex-col md:flex-row gap-8">
            {/* Left Side - Sticky Topics (35%) */}
            <div className="md:w-[35%] py-8 hidden md:block">
              <div className="md:sticky md:top-[200px] space-y-6">
                {visibleTopics.map((topic, index) => (
                  <div
                    key={index}
                    className="flex gap-4 transition-colors duration-300 cursor-pointer"
                    onClick={() => {
                      cardRefs.current[index]?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }}
                  >
                    <span
                      className="text-sm font-medium"
                      style={{
                        color:
                          activeCard === index
                            ? "#08090A"
                            : "rgba(8, 9, 10, 0.5)",
                      }}
                    >
                      {topic.number}
                    </span>
                    <p
                      className="text-[16px] font-medium uppercase tracking-[1px] leading-[120%]"
                      style={{
                        color:
                          activeCard === index
                            ? "#08090A"
                            : "rgba(8, 9, 10, 0.5)",
                      }}
                    >
                      {topic.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Cards (65%) */}
            <div
              className="md:w-[65%]"
              style={{
                borderLeft: isMobile ? "none" : "1px solid #08090A33",
              }}
            >
              <div className="space-y-12">
                {visibleCards.map((card, index) => (
                  <div
                    key={index}
                    ref={(el) => (cardRefs.current[index] = el)}
                    className="curriculum-card"
                  >
                    {/* Dark Background Box with Heading and Subtext */}
                    <div className="relative h-[184px] mb-6 bg-[#08090A] rounded-[2px] overflow-hidden">
                      <div className="absolute top-6 left-6 text-white max-w-[80%]">
                        <h3 className="text-xl md:text-2xl font-medium mb-2">
                          {card.title}
                        </h3>
                        <p className="text-xs md:text-base text-white/50 w-[80%]">
                          {card.description}
                        </p>
                      </div>
                    </div>

                    {/* Points below dark box with proper padding */}
                    <div className="space-y-4 p-5">
                      {card.points.map((point, pointIndex) => (
                        <div
                          key={pointIndex}
                          className="flex items-start gap-3"
                        >
                          <img
                            src="/home/gtick.png"
                            alt="Tick"
                            width="14"
                            height="11"
                            className="w-4 h-auto mt-1 flex-shrink-0"
                            style={{ filter: "grayscale(100%)" }}
                          />
                          <p className="text-black/70 text-base">{point}</p>
                        </div>
                      ))}
                    </div>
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

export default GPTCurriculum;
