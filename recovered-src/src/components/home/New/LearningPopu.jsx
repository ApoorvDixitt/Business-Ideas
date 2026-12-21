import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { buildRedirectWithUTM } from "../../../context/UTM";

const LearningPathPopup = ({
  isOpen,
  onClose,
  programType = "mastermind",
  startAtQuestion2 = false,
}) => {
  const [step, setStep] = useState("choose");
  const [selectedPath, setSelectedPath] = useState(null);
  const navigate = useNavigate();

  // Reset popup state when programType changes or popup opens
  useEffect(() => {
    if (isOpen) {
      setStep(startAtQuestion2 ? "question2" : "choose");
      setSelectedPath(null);
    }
  }, [isOpen, programType, startAtQuestion2]);

  // Path cards data
  const pathCards = [
    {
      id: "nocode",
      icon: "/home/popup1.svg",
      title: "Without coding involved",
      description: "Using no-code tools such as n8n etc",
      gradient: "from-[#4a5c3a] to-black",
      hoverGradient: "from-transparent via-[#6b8c4a]/50 to-[#6b8c4a]",
    },
    {
      id: "engineering",
      icon: "/home/popup2.svg",
      title: "With Code",
      description: "Programming languages such as Python, Java etc",
      gradient: "from-[#4a5c3a] to-black",
      hoverGradient: "from-transparent via-[#6b8c4a]/50 to-[#6b8c4a]",
    },
  ];

  // Question 1 options
  const question1Options = [
    { id: "regular", text: "Yes, I write Python regularly" },
    { id: "not-often", text: "Yes, but not often" },
    { id: "tried", text: "No, but I've tried it before" },
    { id: "never", text: "No, I've never coded" },
  ];

  // Question 2 options
  const question2Options = [
    { id: "code", text: "Learning to code AI solutions" },
    { id: "tools", text: "Using ready-made AI tools" },
  ];

  // Stats icons (reusable)
  const statsIcons = {
    clock: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/Clock.svg",
    monitor:
      "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/Monitor.svg",
    country:
      "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/country.svg",
  };

  // Result cards data
  const resultCards = {
    mastermind: {
      nocode: {
        title: "2 Day Gen-AI Mastermind",
        route: "/2-day-ai-mastermind",
        matchText: (
          <>
            Based on your preferences,{" "}
            <strong>2 Day Gen-AI Generalist Mastermind</strong> is your match.
            Master AI tools, automate workflows, get results - no coding
            required.
          </>
        ),
        image: "/homepage/osww1.webp",
        description:
          "Build your own AI-driven apps, create stunning visuals, and automate workflows.",
        stats: [
          { icon: statsIcons.clock, text: "16 hours", alt: "clock logo" },
          {
            icon: statsIcons.monitor,
            text: "Hybrid Mode",
            alt: "Monitor logo",
          },
          {
            icon: statsIcons.country,
            text: "150+ Countries",
            alt: "Country logo",
          },
        ],
      },
      engineering: {
        title: "2 Day Gen-AI Engineering Mastermind",
        route: "/2-day-ai-engineering-mastermind",
        matchText: (
          <>
            Based on your coding background,{" "}
            <strong>2 Day AI Engineering Mastermind</strong> is your match.
            Build AI solutions, master APIs, become the AI expert your team
            needs.
          </>
        ),
        image: "/aief/wengw.webp",
        description:
          "Boost your engineering skills with hands-on learning, whether you're a beginner or already working with Gen AI.",
        stats: [
          { icon: statsIcons.clock, text: "12 Hours", alt: "clock logo" },
          {
            icon: statsIcons.monitor,
            text: "Hybrid Mode",
            alt: "Monitor logo",
          },
          {
            icon: statsIcons.country,
            text: "150+ Countries",
            alt: "Country logo",
          },
        ],
      },
    },
    fellowship: {
      nocode: {
        title: "AI Generalist Fellowship",
        route: "/6-month-ai-generalist-fellowship",
        matchText: (
          <>
            Based on your preferences, <strong>AI Generalist Fellowship</strong>{" "}
            is your match. Master the Fundamentals and Advanced Concepts of AI
            Through a Hybrid Learning Experience.
          </>
        ),
        image: "/home/ncourse1.webp",
        description:
          "Master the Fundamentals and Advanced Concepts of AI Through a Hybrid Learning Experience",
        stats: [
          { icon: statsIcons.clock, text: "6 Months", alt: "clock logo" },
          {
            icon: statsIcons.monitor,
            text: "Hybrid Mode",
            alt: "Monitor logo",
          },
          {
            icon: statsIcons.country,
            text: "150+ Countries",
            alt: "Country logo",
          },
        ],
      },
      engineering: {
        title: "AI Engineering Fellowship",
        route: "/6-month-ai-engineering",
        matchText: (
          <>
            Based on your coding background,{" "}
            <strong>AI Engineering Fellowship</strong> is your match. Turn AI
            Concepts into Reality—Build & Deploy AI Models Like a Pro.
          </>
        ),
        image: "/home/ncourse1.webp",
        description:
          "Turn AI Concepts into Reality—Build & Deploy AI Models Like a Pro",
        stats: [
          { icon: statsIcons.clock, text: "6 Months", alt: "clock logo" },
          {
            icon: statsIcons.monitor,
            text: "Hybrid Mode",
            alt: "Monitor logo",
          },
          {
            icon: statsIcons.country,
            text: "150+ Countries",
            alt: "Country logo",
          },
        ],
      },
    },
    accelerator: {
      nocode: {
        title: "AI Accelerator",
        route: "/ai-accelerator",
        matchText: (
          <>
            Based on your preferences, <strong>AI Accelerator</strong> is your
            match. Build your own AI-driven apps, create stunning visuals, and
            automate workflows.
          </>
        ),
        image: "/home/ncourse2.webp",
        description:
          "Build your own AI-driven apps, create stunning visuals, and automate workflows.",
        stats: [
          { icon: statsIcons.clock, text: "16 hours", alt: "clock logo" },
          {
            icon: statsIcons.monitor,
            text: "Hybrid Mode",
            alt: "Monitor logo",
          },
          {
            icon: statsIcons.country,
            text: "150+ Countries",
            alt: "Country logo",
          },
        ],
      },
      engineering: {
        title: "Engineering Accelerator",
        route: "/engineering-accelerator",
        matchText: (
          <>
            Based on your coding background,{" "}
            <strong>Engineering Accelerator</strong> is your match. Build AI
            solutions, master APIs, become the AI expert your team needs.
          </>
        ),
        image: "/home/ncourse2.webp",
        description:
          "Build AI solutions, master APIs, become the AI expert your team needs.",
        stats: [
          { icon: statsIcons.clock, text: "16 hours", alt: "clock logo" },
          {
            icon: statsIcons.monitor,
            text: "Hybrid Mode",
            alt: "Monitor logo",
          },
          {
            icon: statsIcons.country,
            text: "150+ Countries",
            alt: "Country logo",
          },
        ],
      },
    },
  };

  if (!isOpen) return null;

  const handleReset = () => {
    setStep("choose");
    setSelectedPath(null);
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  const navigateToRoute = (path) => {
    // Preserve UTM parameters from homepage when navigating to destination pages
    const programCards = resultCards[programType] || resultCards.mastermind;
    const routeWithUTM = buildRedirectWithUTM(programCards[path].route);
    navigate(routeWithUTM);
    requestAnimationFrame(() => {
      const html = document.documentElement;
      const prevBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
      html.scrollTop = 0;
      document.body.scrollTop = 0;
      html.style.scrollBehavior = prevBehavior;
    });
    handleClose();
  };

  const handlePathSelect = (path) => {
    navigateToRoute(path);
  };

  const handleHelpMeChoose = () => {
    setStep("question1");
  };

  const handleQuestion1Answer = (answer) => {
    if (answer === "regular" || answer === "not-often") {
      navigateToRoute("engineering");
    } else if (answer === "never") {
      navigateToRoute("nocode");
    } else if (answer === "tried") {
      setStep("question2");
    }
  };

  const handleQuestion2Answer = (answer) => {
    if (answer === "code") {
      navigateToRoute("engineering");
    } else {
      navigateToRoute("nocode");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center font-fira-sans">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Overlay Content */}
      <div
        className="relative w-[90%] max-w-3xl max-h-[90vh] overflow-y-auto"
        style={{
          backgroundColor: "#141516",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          borderRadius: "2px",
        }}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-[2px] bg-white/10 hover:bg-white/20 transition-colors z-10"
          aria-label="Close"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 5L5 15M5 5L15 15"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className="p-4 md:p-8">
          {/* Choose Path Screen */}
          {step === "choose" && (
            <>
              <h2 className="text-xl md:text-2xl font-fira-sans font-medium mb-2 text-white">
                Choose your Learning Path
              </h2>
              <p className="text-sm md:text-base text-white/50 mb-12">
                Which AI learning path aligns with your goal?
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {pathCards.map((card) => (
                  <div
                    key={card.id}
                    onClick={() => handlePathSelect(card.id)}
                    className="relative rounded-[2px] p-5 cursor-pointer overflow-hidden group border border-white/50"
                    style={{ backgroundColor: "#141414" }}
                  >
                    {/* Base background - #141414 (idle state) */}
                    <div
                      className="absolute inset-0 transition-opacity duration-500 ease-in-out group-hover:opacity-0"
                      style={{ backgroundColor: "#141414" }}
                    />

                    {/* Hover gradient overlay - green gradient fades in on hover */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${card.hoverGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out`}
                    />

                    {/* Content */}
                    <div className="relative z-10">
                      <div className="text-[#B8EF43] mb-3">
                        <img
                          src={card.icon}
                          alt={`${card.title} Icon`}
                          className="h-8 w-8 md:w-12 md:h-12  grayscale"
                        />
                      </div>
                      <h3 className="text-base font-medium text-white mb-1">
                        {card.title}
                      </h3>
                      <p className="text-white/60 text-sm">
                        {card.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-base text-white/50">
                Not sure which one fits you?{" "}
                <button
                  onClick={handleHelpMeChoose}
                  className="font-semibold underline hover:text-white/70 transition-colors text-white"
                >
                  Help me choose
                </button>
              </p>
            </>
          )}

          {/* Question 1 */}
          {step === "question1" && (
            <>
              <h2 className="text-xl md:text-2xl  font-medium mb-2 text-white">
                Help me Choose
              </h2>
              <p className="text-base text-white/50 mb-8">
                Choose one of the following options
              </p>

              <h3 className="text-base font-medium mb-6 text-white">
                Do you currently write Python code?
              </h3>

              <div className="space-y-4">
                {question1Options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleQuestion1Answer(option.id)}
                    className="w-full text-left p-4 rounded-[2px] border-[0.5px] border-white/16 hover:bg-white/10 transition-all text-white/50 hover:text-white text-sm"
                  >
                    {option.text}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Question 2 */}
          {step === "question2" && (
            <>
              <h2 className="text-xl md:text-2xl font-fira-sans font-medium mb-2 text-white">
                Help me Choose
              </h2>
              <p className="text-base text-white/50 mb-8">
                Choose one of the following options
              </p>

              <h3 className="text-xl font-medium mb-6 text-white">
                What interests you more?
              </h3>

              <div className="space-y-4">
                {question2Options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleQuestion2Answer(option.id)}
                    className="w-full text-left p-4 rounded-[2px] border-[0.5px] border-white/16 hover:bg-white/10 transition-all text-white/50 hover:text-white text-sm"
                  >
                    {option.text}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

LearningPathPopup.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  programType: PropTypes.oneOf(["mastermind", "fellowship", "accelerator"]),
  startAtQuestion2: PropTypes.bool,
};

export default LearningPathPopup;
