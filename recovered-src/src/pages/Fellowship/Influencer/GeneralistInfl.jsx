// import { useEffect } from "react";
import Hero from "../../../components/shared/fellowship/Hero";
import { generalistHeroData } from "../../../utils/agentData";
// import { trackPageView } from "../../../utils/analytics";
import What from "../../../components/generalist/New/What";
import Who from "../../../components/home/New/Who";
import WhoMobile from "../../../components/home/New/Whom";
import Agent from "../../../components/shared/fellowship/Agent";
import { generalistAgentData } from "../../../utils/agentData";
import QuoteSlider from "../../../components/home/New/Slider";
import GenSteps from "../../../components/generalist/New/Steps";
import Events from "../../../components/shared/fellowship/Events";
import { generalistEventsData } from "../../../utils/agentData";
import Mentor from "../../../components/shared/fellowship/Mentor";
import { generalistMentorData } from "../../../utils/agentData";
import TestimonialsSection from "../../../components/home/New/Testimonials";
import CommunityDashboard from "../../../components/home/New/Community";
import Alum from "../../../components/generalist/New/Alum";
import Price from "../../../components/shared/fellowship/Price";
import { generalistPriceData } from "../../../utils/agentData";
import Faq from "../../../components/shared/fellowship/Faq";
import { generalistFaqData } from "../../../utils/agentData";
import Sticky from "../../../components/shared/fellowship/Sticky";
import { generalistStickyData } from "../../../utils/agentData";
import Business from "../../../components/home/New/Business";
import Progress from "../../../components/generalist/New/Progress";
import NsdcSection from "../../../components/mastermind/New/nsdc";
import Footer from "../../../components/home/New/Footer";

const GeneralistInfl = () => {
  // useEffect(() => {
  //   trackPageView();
  // }, []);

  return (
    <>
      <Hero
        backgroundImage={generalistHeroData.backgroundImage}
        badge={generalistHeroData.badge}
        title={generalistHeroData.title}
        subtitle={generalistHeroData.subtitle}
        startDate={generalistHeroData.startDate}
        startTime={generalistHeroData.startTime}
        showDownloadButton={generalistHeroData.showDownloadButton}
        popupType={generalistHeroData.popupType}
      />
      <What />
      <div className="hidden md:block">
        <Who />
      </div>
      <div className="block md:hidden">
        <WhoMobile />
      </div>
      <Agent
        buttonType={generalistAgentData.buttonType}
        headerDescription={generalistAgentData.headerDescription}
        functions={generalistAgentData.functions}
        mainBgColor={generalistAgentData.mainBgColor}
        cardBgColor={generalistAgentData.cardBgColor}
        cardBorderColor={generalistAgentData.cardBorderColor}
        backgroundImage={generalistAgentData.backgroundImage}
      />
      <QuoteSlider />
      <GenSteps />
      <Progress />
      <Events
        backgroundImage={generalistEventsData.backgroundImage}
        subtitle={generalistEventsData.subtitle}
        title={generalistEventsData.title}
        cards={generalistEventsData.cards}
      />
      <Mentor
        mentorGroup={generalistMentorData.mentorGroup}
        gridCols={generalistMentorData.gridCols}
        logoInvertClass={generalistMentorData.logoInvertClass}
      />
      <TestimonialsSection />
      <CommunityDashboard />
      <Alum />
      <Price
        features={generalistPriceData.features}
        scholarshipCards={generalistPriceData.scholarshipCards}
        popupType={generalistPriceData.popupType}
        pricingData={generalistPriceData.pricingData}
      />
      <NsdcSection programName="Artificial Intelligence Applications for Business Leaders (previously called - AI for Founders and Business)" />

      <Business />
      <Faq
        faqs={generalistFaqData.faqs}
        iconColor={generalistFaqData.iconColor}
        answerColor={generalistFaqData.answerColor}
      />
      <Sticky
        title={generalistStickyData.title}
        dateText={generalistStickyData.dateText}
        showDownloadButton={generalistStickyData.showDownloadButton}
        popupType={generalistStickyData.popupType}
        applyButtonText={generalistStickyData.applyButtonText}
        applyButtonWidth={generalistStickyData.applyButtonWidth}
        downloadButtonWidth={generalistStickyData.downloadButtonWidth}
        pricingData={generalistStickyData.pricingData}
      />
      <Footer />
    </>
  );
};

export default GeneralistInfl;
