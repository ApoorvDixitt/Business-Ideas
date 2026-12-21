// utils/curriculumData.js

export const curriculumData = {
  generalist: {
    heading: {
      description: "A Step-by-Step Path to AI Mastery",
      title: "6-Month Online Deep-Dive",
    },
    topics: [
      {
        number: "01",
        title: "LEVEL 0: Foundations of AI & LLMs",
      },
      {
        number: "02",
        title: "LEVEL 1 & 2: Prompt Engineering & RAGS",
      },
      {
        number: "03",
        title: "LEVEL 3: AI for Image and Video Creation",
      },
      {
        number: "04",
        title: "LEVEL 4: Automating Tasks with AI Agents",
      },
      {
        number: "05",
        title: "LEVEL 5: Building AI-Powered Applications",
      },
      {
        number: "06",
        title: "LEVEL 6: Buildathon (Online Demo Day/Graduation)",
      },
    ],

    cards: [
      {
        title: "Level 0: Foundations of AI & LLMs",
        description:
          "Understand where you stand in the AI landscape and learn how AI really works — the foundation for everything that follows.",
        image: "/home/nc1.webp",
        learnings: [
          "What is AI, Generative AI and LLMs?",
          "Understand how LLMs work",
          "Basics of AI Agents (CustomGPTs)",
          "Basics of Automation.",
        ],
        tools: [
          {
            src: "https://www.outskill.com/cs4.svg",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft1.png",
            height: 40,
            width: 120,
          },
        ],
        assignments: [
          "Build a prompt that can write a Linkedin post in your own voice and a simple agent that write a post in any topic you share.",
          "Use the magic prompt to compose prompts that work for you and improve the output in LLM.",
          "Build a simple automation in make .com",
        ],
      },
      {
        title: "LEVEL 1 & 2: Prompt Engineering & RAGS",
        description:
          "Create custom AI assistants tailored to your exact needs — master prompt engineering, Custom GPTs, Gems, voice agents, and system prompts.",
        image: "/home/nc2.webp",
        learnings: [
          "Master advanced prompting techniques including chain-of-thought reasoning, few-shot learning, and meta-prompting strategies",
          "Understand Retrieval-Augmented Generation (RAG) architecture, vector embeddings, and semantic search principles",
          "Develop expertise in prompt optimization, iterative refinement, and systematic prompt chaining for complex workflows",
          "Learn to design context-aware AI systems that leverage external knowledge bases effectively",
        ],
        tools: [
          {
            src: "s1.svg",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft6.png",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft3.png",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft5.png",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft7.png",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft4.avif",
            height: 40,
            width: 120,
          },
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
        description:
          "Create professional images and videos for marketing, storytelling, and creative work — understand and master diffusion models.",
        image: "/home/nc3.webp",
        learnings: [
          "Generate high-quality images from text using tools like SDXL",
          "Video Creating & Film making using AI",
          "Ad film making using AI",
          "Manipulate images using img2img, inpainting, and style transfer techniques.",
          "Learn to generate 3D models and use AI for voice and video generation.",
        ],
        tools: [
          {
            src: "https://go.outskill.com/tools/aigft8.svg",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft9.png",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/s2.svg",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft10.png",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft11.avif",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft13.png",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft14.png",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft16.jpg",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft15.png",
            height: 40,
            width: 120,
          },
        ],
        assignments: [
          "Create a piece of digital art using an AI tool, blending abstract and realistic styles",
          "Develop a 30-second video with AI-generated content, incorporating human-like speech for a conversation",
          "Create a high-quality promotional image for a fictional product using AI design tools",
          "Fine-tune a pre-trained AI model for a specific business application, such as enhancing customer service",
        ],
      },
    ],
  },

  engineering: {
    heading: {
      description: "A Step-by-Step Path to AI Mastery",
      title: "6-Month Online Deep-Dive",
    },
    topics: [
      {
        number: "01",
        title: "LEVEL 0: Foundations of AI & LLMs",
      },
      { number: "02", title: "LEVEL 1: RAG - Retrieval Augmented Generation" },
      { number: "03", title: "LEVEL 3: Multimodal AI - Images, Video & Audio" },
      { number: "04", title: "LEVEL 4: LLM Protocols & Customization" },
    ],

    cards: [
      {
        title: "Level 0: Foundations of AI & LLMs",
        description:
          "Understand where you stand in the AI landscape and learn how AI really works — the foundation for everything that follows.",
        image: "/home/nc1.webp",
        learnings: [
          "What is AI, Generative AI and LLMs?",
          "Understand how LLMs work",
          "Basics of AI Agents (CustomGPTs)",
          "Basics of Automation.",
        ],
        tools: [
          {
            src: "https://www.outskill.com/cs4.svg",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft1.png",
            height: 40,
            width: 120,
          },
        ],
        assignments: [
          "Build a prompt that can write a Linkedin post in your own voice and a simple agent that write a post in any topic you share.",
          "Use the magic prompt to compose prompts that work for you and improve the output in LLM.",
          "Build a simple automation in make .com",
        ],
      },
      {
        title: "LEVEL 1 & 2: Prompt Engineering & RAGS",
        description:
          "Create custom AI assistants tailored to your exact needs — master prompt engineering, Custom GPTs, Gems, voice agents, and system prompts.",
        image: "/home/nc2.webp",
        learnings: [
          "Master advanced prompting techniques including chain-of-thought reasoning, few-shot learning, and meta-prompting strategies",
          "Understand Retrieval-Augmented Generation (RAG) architecture, vector embeddings, and semantic search principles",
          "Develop expertise in prompt optimization, iterative refinement, and systematic prompt chaining for complex workflows",
          "Learn to design context-aware AI systems that leverage external knowledge bases effectively",
        ],
        tools: [
          {
            src: "s1.svg",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft6.png",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft3.png",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft5.png",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft7.png",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft4.avif",
            height: 40,
            width: 120,
          },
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
        description:
          "Create professional images and videos for marketing, storytelling, and creative work — understand and master diffusion models.",
        image: "/home/nc3.webp",
        learnings: [
          "Generate high-quality images from text using tools like SDXL",
          "Video Creating & Film making using AI",
          "Ad film making using AI",
          "Manipulate images using img2img, inpainting, and style transfer techniques.",
          "Learn to generate 3D models and use AI for voice and video generation.",
        ],
        tools: [
          {
            src: "https://go.outskill.com/tools/aigft8.svg",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft9.png",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/s2.svg",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft10.png",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft11.avif",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft13.png",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft14.png",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft16.jpg",
            height: 40,
            width: 120,
          },
          {
            src: "https://go.outskill.com/tools/aigft15.png",
            height: 40,
            width: 120,
          },
        ],
        assignments: [
          "Create a piece of digital art using an AI tool, blending abstract and realistic styles",
          "Develop a 30-second video with AI-generated content, incorporating human-like speech for a conversation",
          "Create a high-quality promotional image for a fictional product using AI design tools",
          "Fine-tune a pre-trained AI model for a specific business application, such as enhancing customer service",
        ],
      },
    ],
  },
};

// Alias: /6-month-ai-engineering route uses the same curriculum as engineering (6-month deep-dive)
curriculumData["6-month-ai-engineering"] = curriculumData.engineering;
