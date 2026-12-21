import HeroSection from "../../components/shared/fellowship/HeroShared";
import LogoMarquee from "../../components/shared/fellowship/LogoMarquee";
import VideoSection from "../../components/shared/fellowship/VideoSection";
import WhatGeneralist from "../../components/generalist/New/What";
import WhatEngineer from "../../components/engineers/New/What";
import Who from "../../components/home/New/Who";
import WhoMobile from "../../components/home/New/Whom";
import {
  fellowshipPageConfig,
  engineerFellowshipMentorData,
} from "../../utils/agentData";
import Agent from "../../components/shared/fellowship/Agent";
import QuoteSlider from "../../components/home/New/Slider";
import StepsSection from "../../components/shared/fellowship/StepsShared";
import ToolsMarquee from "../../components/shared/fellowship/ToolsMarquee";
import Events from "../../components/shared/fellowship/Events";
import Mentor from "../../components/shared/fellowship/Mentor";
import TestimonialsSection from "../../components/home/New/Testimonials";
import CommunityDashboard from "../../components/home/New/Community";
import Price from "../../components/shared/fellowship/PriceShared";
import ApplicationProcess from "../../components/shared/fellowship/ApplicationProcess";
import Faq from "../../components/shared/fellowship/Faq";
import StickySection from "../../components/shared/fellowship/StickySection";
import PropTypes from "prop-types";
import NsdcSection from "../../components/mastermind/New/nsdc";

/**
 * Shared layout for 6-month fellowship pages (AIGF v2 & AIEF).
 * Renders the same section order with program-specific data and "What" section.
 */
const FellowshipPageLayout = ({ programType }) => {
  const config = fellowshipPageConfig[programType];
  const WhatSection = programType === "aigf" ? WhatGeneralist : WhatEngineer;

  return (
    <>
      <HeroSection programType={programType} />
      <LogoMarquee />
      <VideoSection />
      <WhatSection />
      <div className="hidden md:block">
        <Who />
      </div>
      <div className="block md:hidden">
        <WhoMobile />
      </div>
      <Agent
        buttonType="download"
        headerDescription={config.agentData.headerDescription}
        functions={config.agentData.functions}
        mainBgColor={config.agentData.mainBgColor}
        cardBgColor={config.agentData.cardBgColor}
        cardBorderColor={config.agentData.cardBorderColor}
        backgroundImage={config.agentData.backgroundImage}
        showCtaSection={false}
      />
      <QuoteSlider />
      <StepsSection programType={programType} showCtaSection={false} />
      <ToolsMarquee programType={programType} />
      <Events
        backgroundImage={config.eventsData.backgroundImage}
        subtitle={config.eventsData.subtitle}
        title={config.eventsData.title}
        cards={config.eventsData.cards}
      />
      <Mentor
        mentorGroup={engineerFellowshipMentorData.mentorGroup}
        gridCols={engineerFellowshipMentorData.gridCols}
        logoInvertClass={engineerFellowshipMentorData.logoInvertClass}
      />
      <TestimonialsSection />
      <CommunityDashboard />
      <ApplicationProcess />
      <Price
        features={config.priceData.features}
        scholarshipCards={config.priceData.scholarshipCards}
        popupType={config.priceData.popupType}
        pricingData={config.priceData.pricingData}
        applyLink={config.applyLink}
      />
      <NsdcSection
        programName={
          programType === "aigf"
            ? "Artificial Intelligence Applications for Business Leaders (previously called - AI for Founders and Business)"
            : "Generative AI (Tech Professionals) (previously called - Gen AI for Tech Professionals - On Demand)"
        }
        slug={
          programType === "aigf"
            ? "6-month-ai-generalist-fellowship-v2"
            : "6-month-ai-engineering-fellowship"
        }
      />
      <Faq
        faqs={config.faqData.faqs}
        iconColor={config.faqData.iconColor}
        answerColor={config.faqData.answerColor}
      />
      <StickySection programType={programType} />
    </>
  );
};

FellowshipPageLayout.propTypes = {
  programType: PropTypes.string.isRequired,
};

export default FellowshipPageLayout;
