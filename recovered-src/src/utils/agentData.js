import { getISTCalendarMonthYear } from "./time";

export const generalistAgentData = {
  buttonType: "download",
  headerDescription:
    "In simple terms: an agentic workflow automates processes that previously required manual effort, allowing you to focus on strategy, creativity, and growth.",
  functions: [
    {
      title: "Function: Data Analysis",
      description:
        "Transform traditional analysis into strategic insights with AI-powered tools and automation.",
      oldWayImage: "/aigf/ogf1.webp",
      oldWayDescription:
        "Analysts spend hours gathering and cleaning data, then generating reports.",
      agenticImage: "/aigf/ogf2.webp",
      agenticDescription:
        "AI streamlines data synthesis, generates detailed reports, and delivers insights via natural language prompts.",
      hasGradient: true,
    },
    {
      title: "Function: Marketing",
      description:
        "Leverage AI to streamline workflows, optimize campaigns, and drive impactful results.",
      oldWayImage: "/aigf/ogf3.webp",
      oldWayDescription:
        "Marketers manually research, draft content, and A/B test campaigns over weeks.",
      agenticImage: "/aigf/ogf4.webp",
      agenticDescription:
        "AI assists campaign ideas, drafts engaging copy, and analyzes metrics for real-time adjustments.",
      hasGradient: false,
    },
    {
      title: "Function: Tech",
      description:
        "Enhancing tech workflows through AI-driven automation, insights, and predictions.",
      oldWayImage: "/aigf/ogf5.webp",
      oldWayDescription:
        "Analysts spend hours gathering and cleaning data, then generating reports.",
      agenticImage: "/aigf/ogf6.webp",
      agenticDescription:
        "AI streamlines data synthesis, generates detailed reports, and delivers insights via natural language prompts.",
      hasGradient: false,
    },
  ],
  mainBgColor: "bg-[#121212]",
  cardBgColor: "bg-[#1c1c1c]",
  cardBorderColor: "border-[#FFFFFF99]/60",
  backgroundImage: "/aigf/bgblur.webp",
};

export const engineerAgentData = {
  buttonType: "apply",
  headerDescription:
    "Agentic workflows in AI engineering automate LLM development, deployment, and monitoring, allowing engineers to focus on scalability, efficiency, and innovation.",
  functions: [
    {
      title: "Function: AI Model Development",
      description:
        "Automating model training, fine-tuning, and optimization for efficient AI workflows.",
      oldWayImage: "/aief/esa1.webp",
      oldWayDescription:
        "Engineers manually preprocess data, fine-tune models, and conduct extensive hyperparameter tuning.",
      agenticImage: "/aief/esa2.webp",
      agenticDescription:
        "AI automates data processing, retrieval-augmented generation (RAG), and real-time model optimization.",
      hasGradient: true,
    },
    {
      title: "Function: AI Deployment & Scaling",
      description:
        "Seamlessly deploying AI models with automated scaling and real-time monitoring.",
      oldWayImage: "/aief/esa3.webp",
      oldWayDescription:
        "Engineers manually handle CI/CD pipelines, model versioning, and performance monitoring.",
      agenticImage: "/aief/esa4.webp",
      agenticDescription:
        "AI enables automated deployment using FastAPI, real-time scaling, and monitoring with MLFlow.",
      hasGradient: false,
    },
    {
      title: "Function: AI Systems & Infrastructure",
      description:
        "Enhancing reliability and efficiency with AI-powered cloud and database automation.",
      oldWayImage: "/aief/esa5.webp",
      oldWayDescription:
        "Engineers spend hours debugging API integrations, managing cloud infrastructure, and troubleshooting issues.",
      agenticImage: "/aief/esa6.webp",
      agenticDescription:
        "AI automates API integration, vector DB management (e.g., Pinecone), and cloud resource optimization.",
      hasGradient: false,
    },
  ],
  mainBgColor: "bg-black",
  cardBgColor: "bg-[#121212]",
  cardBorderColor: "border-white/40",
  backgroundImage: "/aigf/bgblur.webp",
};

const eventsCards = [
  {
    icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/dd2.svg",
    alt: "Icon 1",
    title: "Present Your Capstone Project",
    description: "Demonstrate the skills you've mastered over the program.",
  },
  {
    icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/dd3.svg",
    alt: "Icon 2",
    title: "Get Feedback from Industry Experts",
    description: "Gain actionable insights to further enhance your impact.",
  },
  {
    icon: "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/dd4.svg",
    alt: "Icon 3",
    title: "Celebrate the Success of a 6-Month Long Journey",
    description: "Mark the beginning of your AI-driven career journey.",
  },
];

export const generalistEventsData = {
  backgroundImage: "/aigf/dd1.webp",
  subtitle: "Where Learning Meets Impact",
  title: "Final Stop: Demo Day Event in Bangalore",
  cards: eventsCards,
};

export const engineerEventsData = {
  backgroundImage:
    "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/dd1.webp",
  subtitle: "Where Learning Meets Impact",
  title: "Final Stop: Demo Day Event in Bangalore",
  cards: eventsCards,
};

export const generalistHeroData = {
  backgroundImage: "/aigf/aigfdesk.webp",
  badge: "6 LEVELS ◆ HYBRID MODE",
  title: "AI Generalist Program",
  subtitle:
    "Master the Fundamentals and Advanced Concepts<br />of AI Through a Hybrid Learning Experience",
  startDate: getISTCalendarMonthYear(),
  startTime: "11 AM IST",
  showDownloadButton: true,
  popupType: "fellowship",
};

export const engineerHeroData = {
  backgroundImage: "/aief/aiefheron.webp",
  badge: "4 LEVELS ◆ HYBRID MODE",
  title: "AI Engineering Program",
  subtitle:
    "Turn AI Concepts into Reality— <br /> Build & Deploy AI Models Like a Pro",
  startTime: "7 PM IST",
  showDownloadButton: false,
  popupType: "engineer",
};

export const generalistFaqData = {
  faqs: [
    {
      question:
        "When are the classes scheduled? Will they be on weekdays or weekends?",
      answer:
        "Classes are scheduled over the weekends to maximize convenience for working professionals. You'll need to commit around 8 hours on weekends to engage fully with the material. During the week, plan for approximately 2-3 additional hours to complete assignments and reinforce what you've learned. We might have some optional guest sessions and keynotes happening on the weekdays.",
    },
    {
      question: "Will recordings of the sessions be provided?",
      answer:
        "Yes, recordings of each session will be made available on the LMS we provide. This allows you to revisit the material at your convenience and catch up on any sessions you might have missed.",
    },
    {
      question: "Will I have mentors guiding me throughout the cohort?",
      answer:
        "While you will not have direct, continuous mentorship, you will have teaching assistants (TAs) assigned to support you throughout the program. They will be available to answer questions, provide guidance on assignments, and help you stay on track with the learning objectives.",
    },
    {
      question: "Will I be able to build something by the end of this cohort?",
      answer:
        "Yes, this program is designed to empower you to create AI-based solutions by the end of the cohort. If your goal is to build something, you'll gain the skills, knowledge, and practical experience necessary to bring your project ideas to life using AI.",
    },
    {
      question: "I'm not a coder. Will I still benefit from this cohort?",
      answer:
        "Absolutely. This program is structured to be accessible to non-coders. You'll learn fundamental AI concepts without needing a technical background, and we'll teach you how to leverage prompts and no-code or low-code tools to apply AI in your work.",
    },
    {
      question:
        "Do I need a high-performance laptop to complete the AI use-cases in this program?",
      answer:
        "No, a high-performance laptop is not a requirement. Your current laptop should be more than sufficient to handle the AI tools and projects we'll cover in the program.",
    },
    {
      question: "Is access to the AI community limited to six months?",
      answer:
        "No, you'll enjoy lifetime access to the AI community, allowing you to continue networking, learning, and collaborating with fellow cohort members long after the program concludes.",
    },
    {
      question: "How long will I have access to the cohort recordings?",
      answer:
        "You will have access to all session recordings on the LMS for one full year after the cohort ends. This gives you ample time to review the material and reinforce your learning at your own pace",
    },
    {
      question:
        "I'm a business owner and don't think I'll have enough time to participate. Can I still benefit from the program?",
      answer:
        "That's completely understandable. If you're unable to commit the time yourself, I'd recommend enrolling a team member instead. They can gain the skills from the program and bring back the insights to your business. We will conduct an interview with them as well to ensure a good fit for the program.",
    },
    {
      question: "How can I enrol for the program?",
      answer:
        "You can't enrol for the program directly. Kindly register your interest and a member of the team will reach out and check your fitment for the program.",
    },
  ],
  iconColor: "text-white/60",
  answerColor: "text-white/60",
};

export const engineerFaqData = {
  faqs: [
    {
      question: "Who is this program for?",
      answer:
        "Software developers, ML engineers, and AI professionals looking to advance their careers.",
    },
    {
      question: "Do I need AI experience?",
      answer:
        "Yes, recordings of each session will be made available on the LMS we provide. This allows you to revisit the material at your convenience and catch up on any sessions you might have missed.",
    },
    {
      question: "Will I have mentors guiding me throughout the cohort?",
      answer:
        " Basic programming knowledge is required; AI expertise is helpful but not mandatory.",
    },
    {
      question: "What will I build in the capstone project?",
      answer:
        " A production-ready AI-powered application integrating LLMs, automation, and cloud deployment.",
    },
    {
      question: " Is the program self-paced?",
      answer:
        " It's a hybrid model—live weekend sessions with self-paced modules.",
    },
    {
      question: " How do I apply for a scholarship?",
      answer:
        "Submit an application outlining your background and motivation for joining.",
    },
    {
      question: " What happens after the program?",
      answer:
        "Gain access to job opportunities, a strong AI network, and career support.",
    },
  ],
  iconColor: "text-gray-500",
  answerColor: "text-white/50",
};

const priceFeatures = [
  "Additional 6 months of AI updates",
  "Offline Induction & Demo day in Bangalore",
  "5 months of becoming a Full-Stack AI Innovator",
  "Month-long Hackathon to execute & build a Capstone project",
  "Learn directly from industry experts & future-proof your skills",
  "Be part of a global AI community driving innovation",
];

const scholarshipCards = [
  {
    icon: "/p1.svg",
    webkitMask: "/p1.svg",
    title: "Professional Excellence",
    description:
      "For professionals with a proven track record of exceptional achievements in their career.",
  },
  {
    icon: "/p2.svg",
    webkitMask: "/p2.svg",
    title: "Academic Excellence",
    description:
      "Awarded to individuals with outstanding academic performance or credentials.",
  },
  {
    icon: "/p3.svg",
    webkitMask: "/p3.svg",
    title: "Powerful Outskill Learner",
    description:
      "Recognizing high-performing alumni or exceptional participants from Outskill programs.",
  },
  {
    icon: "/p4.svg",
    webkitMask: "/p4.svg",
    title: "Student Quota",
    description:
      "For students with a proven track record of exceptional achievements in their academic journey.",
  },
  {
    icon: "/p5.svg",
    webkitMask: "/p5.svg",
    title: "Economic Grant",
    description:
      "Supporting individuals with financial constraints to ensure equal opportunities for all.",
  },
];

export const generalistPriceData = {
  features: priceFeatures,
  scholarshipCards: scholarshipCards,
  popupType: "fellowship",
  pricingData: {
    INR: { price: "₹3,50,000", strikePrice: "₹6,00,000" },
    USD: { price: "$9995" },
  },
};

const engineerScholarshipCards = [
  {
    icon: "/p1.svg",
    webkitMask: "/p1.svg",
    title: "Professional Excellence",
    description:
      "For professionals with a proven track record of exceptional achievements in their career.",
  },
  {
    icon: "/p2.svg",
    webkitMask: "/p2.svg",
    title: "Academic Excellence",
    description:
      "Awarded to individuals with outstanding academic performance or credentials.",
  },
  {
    icon: "/p3.svg",
    webkitMask: "/p3.svg",
    title: "Powerful Outskill Learner",
    description:
      "Recognizing high-performing alumni or exceptional participants",
  },
  {
    icon: "/p4.svg",
    webkitMask: "/p4.svg",
    title: "Student Quota",
    description:
      "For students with a proven track record of exceptional achievements in their academic journey.",
  },
  {
    icon: "/p5.svg",
    webkitMask: "/p5.svg",
    title: "Economic Grant",
    description:
      "Supporting individuals with financial constraints to ensure equal opportunities for all.",
  },
];

export const engineerPriceData = {
  features: priceFeatures,
  scholarshipCards: engineerScholarshipCards,
  popupType: "engineer",
  pricingData: {
    INR: { price: "₹3,50,000", strikePrice: "₹6,00,000" },
    USD: { price: "$9995" },
  },
};

/** New price data for AIGF fellowship – use with shared Price component */
export const aigfFellowshipPriceData = {
  price: "₹200,000",
  applyLink: "https://applications.outskill.com/1426/18801",
  features: [
    "EMI available",
    "50% scholarship if the application is shortlisted (50% of ₹3,95,000)",
  ],
  scholarshipCards: scholarshipCards,
  popupType: "fellowship",
  pricingData: {
    INR: { price: "₹200,000", strikePrice: "₹3,95,000" },
    USD: { price: "$2495" },
  },
};

/** New price data for AIEF fellowship – use with shared Price component */
export const aiefFellowshipPriceData = {
  price: "₹200,000",
  applyLink: "https://applications.outskill.com/1426/18967",
  features: [
    "EMI available",
    "50% scholarship if the application is shortlisted (50% of ₹3,95,000)",
  ],
  scholarshipCards: engineerScholarshipCards,
  popupType: "engineer",
  pricingData: {
    INR: { price: "₹200,000", strikePrice: "₹3,95,000" },
    USD: { price: "$2495" },
  },
};

export const generalistStickyData = {
  title: "6 Months AI Generalist Program",
  dateText: "",
  showDownloadButton: true,
  popupType: "fellowship",
  applyButtonText: "Apply Now",
  applyButtonWidth: "md:w-[213px]",
  downloadButtonWidth: "md:w-[213px]",
  pricingData: {
    INR: { price: "₹5k" },
    USD: { price: "$495" },
  },
};

export const engineerStickyData = {
  title: "6 Months AI Engineering Program",
  dateText: "",
  showDownloadButton: false,
  popupType: "engineer",
  applyButtonText: "Apply Now ({price} Booking Fee)",
  applyButtonWidth: "w-[300px]",
  downloadButtonWidth: "md:w-[213px]",
  pricingData: {
    INR: { price: "₹5k" },
    USD: { price: "$495" },
  },
};

/** Sticky bar config for shared StickySection (programType aigf / aief) */
export const stickyFellowshipConfig = {
  aigf: {
    title: "6 Months AI Generalist Fellowship",
    applyLink: "https://applications.outskill.com/1426/18801",
    downloadLink: "https://applications.outskill.com/1426/18338",
    showDownloadButton: true,
    priceText: "₹200,000",
    strikePriceText: "₹3,95,000",
  },
  aief: {
    title: "6 Months AI Engineering Fellowship",
    applyLink: "https://applications.outskill.com/1426/18967",
    downloadLink: "https://applications.outskill.com/1426/18371",
    showDownloadButton: true,
    priceText: "₹200,000",
    strikePriceText: "₹3,95,000",
  },
};

export const generalistMentorData = {
  mentorGroup: "generalist",
  gridCols: 5,
  logoInvertClass: "invert",
};

export const engineerMentorData = {
  mentorGroup: "engineers",
  gridCols: 4,
  logoInvertClass: "brightness-0 invert",
};

/** Mentors for /6-month-ai-engineering-fellowship (12 mentors) */
export const engineerFellowshipMentorData = {
  mentorGroup: "engineerFellowship",
  gridCols: 4,
  logoInvertClass: "brightness-0 invert",
};

/**
 * Single config for shared fellowship page layout (AIGF v2 & AIEF).
 * Use with FellowshipPageLayout and programType "aigf" | "aief".
 */
export const fellowshipPageConfig = {
  aigf: {
    agentData: generalistAgentData,
    eventsData: generalistEventsData,
    faqData: generalistFaqData,
    priceData: aigfFellowshipPriceData,
    applyLink: "https://applications.outskill.com/1426/18801",
  },
  aief: {
    agentData: engineerAgentData,
    eventsData: engineerEventsData,
    faqData: engineerFaqData,
    priceData: aiefFellowshipPriceData,
    applyLink: "https://applications.outskill.com/1426/18967",
  },
};
