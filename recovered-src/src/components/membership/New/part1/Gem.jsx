import ToolCard from "./ToolCard";

const Gem = () => {
  // Icons for Gemini card
  const icons = {
    chat: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 13.8214 2.48697 15.5291 3.33782 17L2.5 21.5L7 20.6622C8.47087 21.513 10.1786 22 12 22Z"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    edit: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M17 3.5L20.5 7M18.5 2L7 13.5L3.5 20.5L10.5 17L22 5.5L18.5 2Z"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    document: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V4C20 2.89543 19.1046 2 18 2Z"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 7H16"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 12H16"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 17H12"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    bulb: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9.66347 17H14.3364M12 3V4M18.364 5.63604L17.6569 6.34315M21 12H20M4 12H3M6.34309 6.34315L5.63599 5.63604M8 17.732C5.56108 16.2994 4 13.7843 4 11C4 6.58172 7.58172 3 12 3C16.4183 3 20 6.58172 20 11C20 13.7843 18.4389 16.2994 16 17.732V20C16 21.1046 15.1046 22 14 22H10C8.89543 22 8 21.1046 8 20V17.732Z"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    graduate: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 14L3 9L12 4L21 9L12 14Z"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19 11V16"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5 11V16L12 20L19 16"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    gear: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19.4 15C19.1277 15.8135 19.2583 16.7051 19.749 17.4155L19.81 17.4965C20.1658 17.9899 20.1797 18.6346 19.845 19.1424C19.5103 19.6501 18.8983 19.8922 18.3126 19.7682L18.22 19.75C17.3964 19.5323 16.5335 19.7129 15.9 20.23C15.2881 20.7336 14.9939 21.5228 15.1 22.3L15.12 22.395C15.2077 22.9921 14.9368 23.5897 14.3998 23.9044C13.8627 24.2191 13.1865 24.1916 12.678 23.835L12.597 23.775C11.8979 23.279 11.0027 23.279 10.3035 23.775L10.2225 23.835C9.71406 24.1916 9.03787 24.2191 8.50082 23.9044C7.96376 23.5897 7.69288 22.9921 7.7805 22.395L7.8005 22.3C7.90662 21.5228 7.61241 20.7336 7.0005 20.23C6.36694 19.7129 5.50405 19.5323 4.6805 19.75L4.5805 19.77C3.99466 19.8925 3.38297 19.6498 3.04866 19.1421C2.71435 18.6344 2.72828 17.9902 3.0835 17.497L3.1445 17.416C3.63519 16.7056 3.7658 15.814 3.4935 15.0005C3.23467 14.208 2.62882 13.5878 1.8505 13.315L1.7555 13.285C1.17356 13.1402 0.769508 12.625 0.742533 12.0269C0.715558 11.4287 1.07258 10.8796 1.636 10.68L1.7305 10.645C2.50453 10.3579 3.08349 9.71722 3.3105 8.9155C3.5424 8.10263 3.39091 7.21126 2.898 6.503L2.837 6.422C2.48115 5.92864 2.46722 5.28397 2.80195 4.77625C3.13669 4.26853 3.74841 4.02647 4.334 4.15L4.4265 4.168C5.24999 4.38562 6.11297 4.20497 6.7465 3.688C7.35838 3.18439 7.65259 2.39523 7.5465 1.618L7.5265 1.523C7.43975 0.926937 7.71024 0.330449 8.24694 0.0161329C8.78364 -0.298183 9.45905 -0.270976 9.9665 0.0849971L10.0475 0.145C10.7466 0.640984 11.6418 0.640984 12.341 0.145L12.422 0.085C12.9304 -0.271634 13.6066 -0.299504 14.1437 0.0153323C14.6808 0.330169 14.9517 0.927569 14.864 1.525L14.8475 1.618C14.7413 2.39523 15.0355 3.18439 15.6475 3.688C16.2809 4.20497 17.1439 4.38562 17.9675 4.168L18.06 4.148C18.6455 4.02439 19.2571 4.26391 19.5914 4.77058C19.9257 5.27724 19.9119 5.91989 19.557 6.414L19.496 6.495C19.0053 7.20541 18.8747 8.097 19.147 8.9105C19.4058 9.703 19.9939 10.351 20.778 10.625L20.865 10.655C21.4474 10.7994 21.8517 11.3158 21.8786 11.9151C21.9054 12.5144 21.5476 13.0643 20.983 13.264L20.8885 13.299C20.1145 13.5861 19.5355 14.2268 19.3085 15.0285L19.4 15Z"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    shield: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  };

  // Use cases data with icons
  const useCases = [
    {
      icon: "chat",
      text: "Power advanced reasoning and multi-step problem-solving tasks",
    },
    {
      icon: "shield",
      text: "Generate high-quality text content across business and creative contexts",
    },
    {
      icon: "bulb",
      text: "Process and interpret multimodal inputs like text, images, and code",
    },
    {
      icon: "gear",
      text: "Support research and development in AI, science, and engineering",
    },
    {
      icon: "document",
      text: "Integrate with Google Cloud for enterprise-grade AI solutions",
    },
    {
      icon: "edit",
      text: "Use in sensitive environments with built-in ethical and safety controls",
    },
  ];

  const learningPoints = [
    "The architecture and innovations behind Gemini and how it differs from other LLMs",
    "How to fine-tune Gemini for specialized tasks and industries",
    "Using Gemini's advanced reasoning capabilities for complex workflows",
    "Handling multi-modal inputs and real-world integration use cases",
    "Understanding Gemini's ethical framework and safety features in AI deployment",
  ];

  return (
    <ToolCard
      title="Gemini"
      backgroundImage="/tools/toolsgem.svg"
      useCases={useCases}
      learningPoints={learningPoints}
      icons={icons}
    />
  );
};

export default Gem;
