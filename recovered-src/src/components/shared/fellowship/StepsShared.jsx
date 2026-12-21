import { useState, useEffect, useRef } from "react";
import PropTypes from "prop-types";

const StepsSection = ({ programType = "aigf", showCtaSection = true }) => {
  // Configuration based on program type
  const config = {
    aigf: {
      levels: [
        "Level 0: Foundations of AI & LLMs",
        "Level 1 & 2: Prompt Engineering, RAGs & MCPs",
        "Level 3: AI for Image and Video Creation",
        "Level 4: Automating Tasks with AI Agents",
        "Level 5: Building AI-Powered Applications",
        "Level 6: Final Project – Build Your AI Solution",
      ],
      cards: [
        {
          title: "Level 0: Foundations of AI & LLMs",
          learnings: [
            "What is AI, Generative AI & LLMs",
            "How Large Language Models process and generate language",
            "Basics of AI Agents (CustomGPTs)",
            "Using Perplexity for AI-powered search and research",
            'Writing better prompts using "Magic Prompting"',
          ],
          tools: [
            "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/gpt.png",
            "/tools/aigft1.png",
          ],
          assignments: [
            "Build a prompt that writes LinkedIn posts in your own voice",
            "Create a simple agent that generates posts for any topic",
            "Compose and refine prompts that improve AI outputs",
          ],
        },
        {
          title: "Level 1 & 2: Prompt Engineering, RAGs & MCPs",
          learnings: [
            "Advanced prompting techniques (chain-of-thought, few-shot, meta-prompting)",
            "Retrieval-Augmented Generation (RAG) architecture & vector embeddings",
            "Designing context-aware AI systems using external knowledge bases",
            "Optimizing prompts and chaining for complex workflows",
          ],
          tools: [
            "/tools/aigft2.png",
            "/tools/aigft3.png",
            "/tools/aigft4.avif",
            "/tools/aigft5.png",
            "/tools/aigft6.png",
            "/tools/aigft7.png",
          ],
          assignments: [
            "Design a domain-specific AI assistant that answers technical questions",
            "Create a comprehensive prompt library (10+ reusable templates)",
            "Build a RAG system to analyze and summarize 100+ documents",
            "Develop a research assistant that extracts insights from academic papers",
          ],
        },
        {
          title: "Level 3: AI for Image and Video Creation",
          learnings: [
            "Text-to-image generation using SDXL, Stable Diffusion & ComfyUI",
            "Image editing: img2img, inpainting, and style transfer",
            "Fine-tuning diffusion models and creating 3D models",
            "AI-based video creation & filmmaking (ads, storytelling, avatars)",
            "Voice generation and multi-language video productionl",
          ],
          tools: [
            "/tools/aigft8.svg",
            "/s2.svg",
            "/tools/aigft9.png",
            "/tools/aigft10.png",
            "/tools/aigft11.avif",
            "/tools/aigft13.png",
            "/tools/aigft14.png",
            "/tools/aigft16.jpg",
            "/tools/aigft15.png",
          ],
          assignments: [
            "Create digital art blending abstract & realistic styles",
            "Develop a 30-sec AI-generated video with realistic human speech",
            "Design a high-quality promotional image using AI tools",
            "Fine-tune a pre-trained model for a specific use case",
          ],
        },
      ],
    },
    aief: {
      levels: [
        "Level 1: Foundations - Python, LLMs & Prompt Engineering",
        "Level 2: RAG - Retrieval Augmented Generation",
        "Level 3: Multimodal AI - Images, Video & Audio",
        "Level 4: LLM Protocols & Customization",
        "Level 5: Agentic AI - Building Autonomous Systems",
        "Level 6: Capstone - Production Deployment",
      ],
      cards: [
        {
          title: "Level 1: Foundations - Python, LLMs & Prompt Engineering",
          learnings: [
            "Build a complete development environment with VS Code, Jupyter Lab, GitHub, and professional LLM tooling.",
            "Create text-processing pipelines with embeddings, tokenization, and Hugging Face transformers.",
            "Build a chatbot using pre-trained Hugging Face models and extend it to advanced conversational AI using Groq + LLaMA.",
            "Master prompt engineering and create a reusable library of 20+ high-quality prompt templates.",
          ],
          tools: [
            // Add your tool images here for AIEF
            "/tools/gef1.png",
            "/tools/gef2.png",
            "/tools/gef3.png",
            "/tools/gef4.png",
            "/tools/gef5.svg",
            "/tools/gef6.png",
            "/tools/gef7.webp",
            "/tools/aigft5.png",
            "/s2.svg",
          ],
          assignments: [
            "Build a context-aware conversational AI capable of generating code and handling multi-turn dialogues.",
          ],
        },
        {
          title: "Level 2: RAG - Retrieval Augmented Generation",
          learnings: [
            "Build a complete RAG pipeline from ingestion to retrieval and response generation.",
            "Implement semantic search for document knowledge bases with 1000+ docs.",
            "Create a knowledge-based chatbot using fusion, re-ranking, and hybrid RAG methods.",
            "Build a Text2SQL system converting natural language queries into SQL for structured databases.",
          ],
          tools: [
            "/tools/gef8.png",
            "/tools/gef9.svg",
            "/tools/gef10.png",
            "/tools/gef11.png",
            "/tools/gef12.png",
          ],
          assignments: [
            "Students build AI research assistants processing 500+ documents with 95%+ retrieval accuracy",
          ],
        },
        {
          title: "Level 3: Multimodal AI - Images, Video & Audio",
          learnings: [
            "Build a visual question-answering system using CLIP, BLIP, and transformer-based vision models.",
            "Implement image and video captioning pipelines using Hugging Face vision architectures.",
            "Build multimodal RAG capable of retrieving and reasoning across text + images + video.",
            "Use audio embeddings for voice-based search and build cross-modal AI assistants.",
          ],
          tools: [
            // Add your tool images here for AIEF
            "/gef22.png",
            "/s2.svg",
          ],
          assignments: [
            "Build a multimodal AI assistant that answers questions about images, generates captions, and searches through video content",
          ],
        },
      ],
    },
  };

  const currentConfig = config[programType];
  const [activeLevel, setActiveLevel] = useState(0);
  const cardRefs = useRef([]);

  const aigfBrochureLink = "https://applications.outskill.com/1426/18338";
  const aiefBrochureLink = "https://applications.outskill.com/1426/18371";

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
              {currentConfig.levels.map((level, index) => (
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
            <div className="space-y-8 md:max-w-[550px]">
              {currentConfig.cards.map((card, index) => (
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
                      <div
                        key={idx}
                        className="flex-shrink-0 w-[80px] h-[40px] md:w-[100px] md:h-[40px] bg-white rounded-lg p-2 flex items-center justify-center"
                      >
                        <img
                          src={tool || "/placeholder.svg"}
                          alt={`Tool ${idx + 1}`}
                          className="w-full h-full object-contain rounded-lg"
                        />
                      </div>
                    ))}
                  </div>

                  <h4 className="text-lg font-medium text-white mb-2 flex items-center">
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

        {showCtaSection && (
          <div className="text-center py-16 relative flex flex-col items-center justify-center">
            <p className="text-white text-lg mb-1">
              To know more about other Levels
            </p>
            {programType === "aigf" ? (
              <a
                href={aigfBrochureLink}
                className="text-white mt-6 text-base px-6 py-3 border flex items-center gap-2 justify-center border-white/50 rounded-md font-figtree font-normal w-full md:w-auto hover:bg-white/10 transition-colors"
              >
                Download Brochure
              </a>
            ) : (
              <a
                href={aiefBrochureLink}
                className="text-white mt-6 text-base px-6 py-3 border flex items-center gap-2 justify-center border-white/50 rounded-md font-figtree font-normal w-full md:w-auto hover:bg-white/10 transition-colors"
              >
                Download Brochure
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

StepsSection.propTypes = {
  programType: PropTypes.string,
};

StepsSection.propTypes = {
  showCtaSection: PropTypes.bool,
};

export default StepsSection;
