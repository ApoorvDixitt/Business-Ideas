import { useState, useEffect, useRef } from "react";
import DownloadPopup from "../../DownloadPopup";
import { trackCTAClick } from "../../../utils/analytics";
import { getISTTime } from "../../../utils/time";

const GenSteps = () => {
  const [isDownloadPopupOpen, setIsDownloadPopupOpen] = useState(false);

  const openDownloadPopup = (e) => {
    trackCTAClick(e, "download_brochure", {
      page: window.location.pathname,
      timestamp: getISTTime(),
    });

    setIsDownloadPopupOpen(true);
  };

  const closeDownloadPopup = () => setIsDownloadPopupOpen(false);

  const levels = [
    "Level 0: Foundations of AI & LLMs",
    "LEVEL 1 & 2: Prompt Engineering & RAGS",
    "LEVEL 3: AI for Image and Video Creation",
    "LEVEL 4: Automating Tasks with AI Agents",
    "LEVEL 5: Building AI-Powered Applications",
    "LEVEL 6: Buildathon (Online Demo Day/Graduation)",
  ];

  const cards = [
    {
      title: "Level 0: Foundations of AI & LLMs",
      learnings: [
        "What is AI, Generative AI and LLMs?",
        "Understand how LLMs work",
        "Basics of AI Agents (CustomGPTs)",
        "Basics of Automation.",
      ],
      tools: [
        "https://www.outskill.com/cs4.svg",
        "https://go.outskill.com/tools/aigft1.png",
      ],
      assignments: [
        "Build a prompt that can write a Linkedin post in your own voice and a simple agent that write a post in any topic you share.",
        "Use the magic prompt to compose prompts that work for you and improve the output in LLM.",
        "Build a simple automation in make .com",
      ],
    },
    {
      title: "LEVEL 1 & 2: Prompt Engineering & RAGS",
      learnings: [
        "Master advanced prompting techniques including chain-of-thought reasoning, few-shot learning, and meta-prompting strategies",
        "Understand Retrieval-Augmented Generation (RAG) architecture, vector embeddings, and semantic search principles",
        "Develop expertise in prompt optimization, iterative refinement, and systematic prompt chaining for complex workflows",
        "Learn to design context-aware AI systems that leverage external knowledge bases effectively",
      ],
      tools: [
        "/s1.svg",
        "https://go.outskill.com/tools/aigft6.png",
        "https://go.outskill.com/tools/aigft3.png",
        "https://go.outskill.com/tools/aigft5.png",
        "https://go.outskill.com/tools/aigft7.png",
        "https://go.outskill.com/tools/aigft4.avif",
      ],
      assignments: [
        "Design and deploy a domain-specific AI assistant capable of answering complex technical queries",
        "Create a comprehensive prompt library with reusable templates for 10+ different use cases",
        "Build a functional RAG system that can analyze and synthesize information from 100+ document corpus",
        "Develop a research assistant that can summarize academic papers and extract key insights",
      ],
    },
    {
      title: "LEVEL 3: AI for Image and Video Creation",
      learnings: [
        "Generate high-quality images from text using tools like SDXL",
        "Video Creating & Film making using AI",
        "Ad film making using AI",
        "Manipulate images using img2img, inpainting, and style transfer techniques.",
        "Learn to generate 3D models and use AI for voice and video generation.",
      ],
      tools: [
        "https://go.outskill.com/tools/aigft8.svg",
        "https://go.outskill.com/tools/aigft9.png",
        "https://go.outskill.com/s2.svg",
        "https://go.outskill.com/tools/aigft10.png",
        "https://go.outskill.com/tools/aigft11.avif",
        "https://go.outskill.com/tools/aigft13.png",
        "https://go.outskill.com/tools/aigft14.png",
        "https://go.outskill.com/tools/aigft16.jpg",
        "https://go.outskill.com/tools/aigft15.png",
      ],
      assignments: [
        "Create a piece of digital art using an AI tool, blending abstract and realistic styles",
        "Develop a 30-second video with AI-generated content, incorporating human-like speech for a conversation",
        "Create a high-quality promotional image for a fictional product using AI design tools",
        "Fine-tune a pre-trained AI model for a specific business application, such as enhancing customer service",
      ],
    },
  ];

  const [activeLevel, setActiveLevel] = useState(0);
  const cardRefs = useRef([]);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.5,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = cardRefs.current.findIndex(
            (ref) => ref === entry.target
          );
          if (index !== -1) {
            setActiveLevel(index);
          }
        }
      });
    }, options);

    const currentRefs = cardRefs.current;
    currentRefs.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      currentRefs.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <div className="w-full bg-[#121212] py-10 sm:py-20 relative">
      <div className="absolute bottom-0 left-0  z-0 w-full h-full flex items-end justify-center">
        <img src="/levelbg.svg" className="w-full md:h-auto h-[500px] invert" />
      </div>
      <div className="w-full px-4 md:px-0 md:max-w-[80%] mx-auto">
        {/* Heading Section */}
        <div className="mb-10">
          <p className="text-sm uppercase font-figtree tracking-wide text-white mb-2">
            A Step-by-Step Path to AI Mastery
          </p>
          <h2 className="text-[28px] text-white md:text-[42px] font-mackinac font-medium leading-tight">
            6-Month Online Deep-Dive
          </h2>
        </div>

        {/* Main Content */}
        <div className="flex flex-col md:flex-row gap-8 justify-between">
          {/* Left Sidebar - Hidden on mobile */}
          <div className="hidden md:block w-1/3 max-w-[400px]">
            <div className="sticky top-20">
              {levels.map((level, index) => (
                <div
                  key={index}
                  className={`py-4 border-b border-white/40 transition-colors duration-300 font-figtree text-base uppercase ${
                    activeLevel === index
                      ? "text-white border-black font-semibold font-figtree"
                      : "text-gray-500 font-figtree"
                  }`}
                >
                  {level}
                </div>
              ))}
            </div>
          </div>

          {/* Right Cards */}
          <div className="flex-1 md:max-w-[550px] relative">
            {/* <div className="absolute bottom-0 left-0  z-10 w-full h-full flex items-end justify-center rounded-full -mb-4">
              <img
                src="/levelbg3.svg"
                className="w-full md:h-auto h-auto rounded-xl "
              />
            </div> */}
            <div className="space-y-8 md:max-w-[550px]">
              {cards.map((card, index) => (
                <div
                  key={index}
                  ref={(el) => (cardRefs.current[index] = el)}
                  className="w-full p-3 md:p-6 md:border border-white/60 rounded-xl md:bg-[url('/aigf/curros.webp')] md:bg-cover md:bg-center"
                >
                  <h3 className="text-[24px] font-mackinac font-medium text-white mb-4 border-b border-black pb-2">
                    {card.title}
                  </h3>

                  <h4 className="text-base md:text-xl font-figtree font-medium text-white mb-2 flex items-center">
                    What will you learn?
                  </h4>
                  <ul className="list-disc list-inside text-white mb-8 space-y-2">
                    {card.learnings.map((learning, idx) => (
                      <li
                        key={idx}
                        className="leading-relaxed font-figtree text-sm md:text-base font-normal"
                      >
                        {learning}
                      </li>
                    ))}
                  </ul>
                  <h4 className="text-base md:text-xl font-figtree font-medium text-white mb-2 flex items-center">
                    Tools
                  </h4>
                  <div className="flex flex-wrap gap-3 md:gap-4 mb-7">
                    {card.tools.map((tool, idx) => (
                      <div key={idx} className="flex-shrink-0">
                        <img
                          src={tool || "/placeholder.svg"}
                          alt={`Tool ${idx + 1}`}
                          className="w-24 md:w-28  md:max-h-20 object-contain rounded-md opacity-90 bg-white/90 p-1"
                        />
                      </div>
                    ))}
                  </div>
                  <h4 className="text-lg font-medium text-white mb-2 flex items-center">
                    <span></span>
                    Assignments
                  </h4>
                  <ul className="list-disc list-inside text-white space-y-2">
                    {card.assignments.map((assignment, idx) => (
                      <li
                        key={idx}
                        className="leading-relaxed font-figtree text-sm md:text-base font-normal"
                      >
                        {assignment}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="text-center py-16 relative">
          <p className="text-white text-lg mb-6">
            To know more about other Levels
          </p>
          <button
            onClick={openDownloadPopup}
            className="inline-flex items-center text-white rounded-[8px] gap-2 px-6 py-3 border border-white/40 hover:bg:white/10 transition-colors"
          >
            Download Brochure
          </button>
        </div>
      </div>

      <DownloadPopup
        isOpen={isDownloadPopupOpen}
        onClose={closeDownloadPopup}
      />
    </div>
  );
};

export default GenSteps;
