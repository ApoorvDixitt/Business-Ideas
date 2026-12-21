import { useState, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import SkillsOverlay from "./SkillsOverlay";

const SkillCard = ({ skill, onIconClick = () => {}, disableOverlay = false, grayscale = false, cardHeight = "416px" }) => {
  const cardRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (cardRef.current) {
        const imageUrl = mobile
          ? skill.mobileImage || skill.image
          : skill.image;
        cardRef.current.style.backgroundImage = `url(${imageUrl})`;
      }
    };

    if (cardRef.current) {
      const mobile = window.innerWidth < 768;
      const imageUrl = mobile ? skill.mobileImage || skill.image : skill.image;
      cardRef.current.style.backgroundImage = `url(${imageUrl})`;
      setIsMobile(mobile);
    }

    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [skill.image, skill.mobileImage]);

  return (
    <div
      ref={cardRef}
      className={`skill-card relative ${skill.width} rounded-[4px] overflow-hidden ${!disableOverlay ? "cursor-pointer" : ""} ${grayscale ? "grayscale-card" : ""}`}
      style={{
        height: cardHeight,
        border: "1px solid rgba(255, 255, 255, 0.16)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundImage: `url(${isMobile ? skill.mobileImage || skill.image : skill.image})`,
      }}
    >
      <div className="relative h-full flex flex-col justify-between p-4">
        <div className="flex justify-between items-start gap-4">
          <div className="min-w-0 flex-1">
            <h3 className="text-white text-base md:text-[18px] font-normal mb-2">
              {skill.title}
            </h3>
            <p className="text-white/50 text-xs md:text-sm">
              {skill.subtitle}
            </p>
          </div>
          {!disableOverlay && (
            <div
              className="icon-box w-7 h-7 min-w-[28px] flex-shrink-0 rounded flex items-center justify-center cursor-pointer"
              onClick={onIconClick}
            >
              <img src="/home/exp.svg" alt="Icon" className="w-3 h-3 object-contain" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const { shape, string, func, bool } = PropTypes;

SkillCard.propTypes = {
  skill: shape({
    title: string.isRequired,
    subtitle: string.isRequired,
    image: string.isRequired,
    width: string.isRequired,
  }).isRequired,
  onIconClick: func,
  disableOverlay: bool,
  grayscale: bool,
  cardHeight: string,
};

const defaultSkills = [
  {
    title: "Generate Professional Visuals",
    subtitle:
      "Create, refine, and produce work-ready images and videos with AI tools",
    image: "/home/nhc1.webp",
    mobileImage: "/home/mskill1.webp",
    width: "md:w-[60%]",
    overlay: {
      heading: "Generate Professional Visuals",
      subheading:
        "Create, refine, and produce work-ready images and videos with AI tools.",
      points: [
        "Text-to-image prompting with Midjourney",
        "Image-to-image editing and refinement techniques",
        "Video generation and manipulation with Runway",
        "Building consistent visual styles across outputs",
      ],
      imageLayout: "three",
      images: ["/home/hc1.webp", "/home/hc8.webp", "/home/hc9.webp"],
    },
  },
  {
    title: "Build AI Applications",
    subtitle: "Create custom GPTs and AI tools",
    image: "/home/hc20.webp",
    mobileImage: "/home/mskill2.webp",
    width: "md:w-[40%]",
    overlay: {
      heading: "Build AI Applications",
      subheading:
        "Create custom AI assistants and intelligent workflows that solve real problems - no coding required.",
      points: [
        "Build your first custom GPT from scratch",
        "Create a writing bot that matches your voice",
        "Write custom instructions to control AI behavior",
        "Deploy working applications in hours",
      ],
      imageLayout: "two",
      images: ["/home/hc13.webp", "/home/hc14.webp"],
    },
  },
  {
    title: "Automate Workflow",
    subtitle: "Connect AI tools, save hours",
    image: "/home/hc6.webp",
    mobileImage: "/home/mskill3.webp",
    width: "md:w-1/3",
    overlay: {
      heading: "Automate Your Workflow",
      subheading:
        "Connect AI to your tools and eliminate repetitive tasks - save hours every week without hiring",
      points: [
        "Connect 100+ apps in one automated workflow",
        "Auto-transcribe and summarize meetings with Fireflies",
        "Build AI triggers that extract insights and take action",
        "Automate email, notes, research, and content tasks",
      ],
      imageLayout: "two",
      images: ["/home/hc15.webp", "/home/hc22.webp"],
    },
  },
  {
    title: "Master Prompt Engineering",
    subtitle: "Get 10x better outputs",
    image: "/home/hc2.webp",
    mobileImage: "/home/mskill4.webp",
    width: "md:w-1/3",
    overlay: {
      heading: "Master Prompt Engineering",
      subheading:
        "Write prompts that produce consistent, high-quality outputs across any AI model - 10x better results.",
      points: [
        "Master the framework (Context + Task + Instruction + Delta)",
        "Get 10x better outputs with proper prompt structure",
        "Apply the formula across writing, code, analysis, design",
        "Build reusable prompt templates for months of use",
      ],
      imageLayout: "two",
      images: ["/home/hc19.webp", "/home/hc18.webp"],
    },
  },
  {
    title: "Make AI speak or sing",
    subtitle: "AI voiceovers and music creation",
    image: "/home/hc3.webp",
    mobileImage: "/home/mskill5.webp",
    width: "md:w-1/3",
    overlay: {
      heading: "Make AI speak or sing",
      subheading:
        "Write prompts that produce consistent, high-quality outputs across any AI model - 10x better results.",
      points: [
        "Master the framework (Context + Task + Instruction + Delta)",
        "Get 10x better outputs with proper prompt structure",
        "Apply the formula across writing, code, analysis, design",
        "Build reusable prompt templates for months of use",
      ],
      imageLayout: "three",
      images: ["/home/hc3.webp", "/home/hc11.webp", "/home/hc12.webp"],
    },
  },
];

const ProgramSkills = ({
  skills = defaultSkills,
  sectionLabel = "THE PROGRAM",
  heading = "One Weekend. Lifetime of AI Skills.",
  subheading = "While others debate if AI will take their jobs, you'll learn to make AI work for you. This isn't theory – it's a hands-on workshop that delivers real transformation.",
  disableOverlay = false,
  grayscale = false,
  footerBanner,
  row2CardHeight = "416px",
  row1CardHeight = "416px",
}) => {
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const [selectedOverlay, setSelectedOverlay] = useState(null);

  return (
    <div
      className="w-full bg-[#08090A] font-fira-sans "
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.20)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.20)",
      }}
    >
      <style>{`
        @media (max-width: 767px) {
          .skill-card {
            filter: grayscale(0%) !important;
          }
        }
        @media (min-width: 768px) {
          .skill-card.grayscale-card {
            filter: grayscale(100%);
            transition: filter 0.4s ease;
          }
          .skill-card.grayscale-card:hover {
            filter: grayscale(0%);
          }
        }
        @media (min-width: 1450px) {
          .skill-card {
            height: 570px !important;
          }
        }
      `}</style>
      {/* Container with left and right borders */}
      <div
        className="gutter-x"
        style={{
          borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
          borderRight: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        {/* Content with padding */}
        <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px] py-16">
          {/* Heading Section */}
          <div className="mb-12">
            <p className="text-white text-[16px] tracking-[1.75px] leading-[160%] font-normal uppercase mb-4">
              {sectionLabel}
            </p>
            <h2 className="text-white text-[30px] md:text-[38px] leading-[120%] font-medium">
              {heading}
            </h2>
            <p className="text-white/50 text-[14px] font-normal md:text-base mt-4 max-w-3xl">
              {subheading}
            </p>
          </div>

          {/* Cards Container */}
          <div className="space-y-8">
            {/* Row 1 - 60/40 split */}
            <div className="flex flex-col md:flex-row gap-8">
              {skills.slice(0, 2).map((skill, index) => (
                <SkillCard
                  key={index}
                  skill={skill}
                  disableOverlay={disableOverlay}
                  grayscale={grayscale}
                  cardHeight={row1CardHeight}
                  onIconClick={() => {
                    if (!disableOverlay) {
                      setSelectedOverlay(skill.overlay);
                      setIsOverlayOpen(true);
                    }
                  }}
                />
              ))}
            </div>

            {/* Row 2 - 3 equal cards */}
            <div className="flex flex-col md:flex-row gap-8">
              {skills.slice(2, 5).map((skill, index) => (
                <SkillCard
                  key={index}
                  skill={skill}
                  disableOverlay={disableOverlay}
                  grayscale={grayscale}
                  cardHeight={row2CardHeight}
                  onIconClick={() => {
                    if (!disableOverlay) {
                      setSelectedOverlay(skill.overlay);
                      setIsOverlayOpen(true);
                    }
                  }}
                />
              ))}
            </div>
          </div>

          {footerBanner && <div className="mt-8">{footerBanner}</div>}
        </div>
      </div>

      {/* Skills Overlay */}
      {!disableOverlay && (
        <SkillsOverlay
          isOpen={isOverlayOpen}
          onClose={() => {
            setIsOverlayOpen(false);
            setSelectedOverlay(null);
          }}
          content={selectedOverlay}
        />
      )}
    </div>
  );
};

ProgramSkills.propTypes = {
  skills: PropTypes.arrayOf(PropTypes.object),
  sectionLabel: PropTypes.string,
  heading: PropTypes.string,
  subheading: PropTypes.string,
  disableOverlay: PropTypes.bool,
  grayscale: PropTypes.bool,
  footerBanner: PropTypes.node,
  row1CardHeight: PropTypes.string,
  row2CardHeight: PropTypes.string,
};

export default ProgramSkills;
