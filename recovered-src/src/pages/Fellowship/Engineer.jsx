// import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Hero from "../../components/shared/fellowship/Hero";
import { engineerHeroData } from "../../utils/agentData";
import { getISTCalendarMonthYear } from "../../utils/time";
// import { trackPageView } from "../../utils/analytics";
import Navbar from "../../components/home/New/Navbar";
import What from "../../components/engineers/New/What";
// import Who from "../../components/home/New/Who";
// import WhoMobile from "../../components/home/New/Whom";
import Agent from "../../components/shared/fellowship/Agent";
import { engineerAgentData } from "../../utils/agentData";
// import QuoteSlider from "../../components/home/New/Slider";
// import Steps from "../../components/engineers/New/Steps";
// import Events from "../../components/shared/fellowship/Events";
// import { engineerEventsData } from "../../utils/agentData";
import Mentors from "../../components/home/New/Mentors";
import { getMentorsConfig } from "../../utils/mentorsConfig";
// import TestimonialsSection from "../../components/home/New/Testimonials";
// import CommunityDashboard from "../../components/home/New/Community";
import Alum from "../../components/generalist/New/Alum";
import Price from "../../components/shared/fellowship/Price";
import { engineerPriceData } from "../../utils/agentData";
// import Faq from "../../components/shared/fellowship/Faq";
// import { engineerFaqData } from "../../utils/agentData";
import FellowshipSticky from "../../components/shared/FellowshipSticky";
import Business from "../../components/home/New/BusinessV2";
import Footer from "../../components/home/New/Footer";
import NsdcSection from "../../components/mastermind/New/nsdc";
import OutskillJourney from "../../components/home/New/Journey";
import FaqSection from "../../components/home/New/FaqSection";
import Curriculum from "../../components/generalist/New/Curriculum";
import Testimonials from "../../components/home/New/VIdeoSlider";

const Engineer = () => {
  // useEffect(() => {
  //   trackPageView();
  // }, []);

  return (
    <>
      <Helmet>
        <title>AI for Tech Professionals Ondemand</title>
      </Helmet>
      <Navbar />
      <Hero
        backgroundImage={engineerHeroData.backgroundImage}
        badge={engineerHeroData.badge}
        title={engineerHeroData.title}
        subtitle={engineerHeroData.subtitle}
        startDate={getISTCalendarMonthYear()}
        startTime={engineerHeroData.startTime}
        showDownloadButton={engineerHeroData.showDownloadButton}
        popupType={engineerHeroData.popupType}
      />
      <What />
      {/* <div className="hidden md:block">
        <Who />
      </div>
      <div className="block md:hidden">
        <WhoMobile />
      </div> */}

      <Agent
        buttonType={engineerAgentData.buttonType}
        headerDescription={engineerAgentData.headerDescription}
        functions={engineerAgentData.functions}
        mainBgColor={engineerAgentData.mainBgColor}
        cardBgColor={engineerAgentData.cardBgColor}
        cardBorderColor={engineerAgentData.cardBorderColor}
        backgroundImage={engineerAgentData.backgroundImage}
        showCtaSection={false}
      />
      <OutskillJourney />
      {/* <QuoteSlider /> */}
      {/* <Steps /> */}
      <Curriculum slug="6-month-ai-engineering" />
      {/* <Events
        backgroundImage={engineerEventsData.backgroundImage}
        subtitle={engineerEventsData.subtitle}
        title={engineerEventsData.title}
        cards={engineerEventsData.cards}
      /> */}
      <Mentors mentorImages={getMentorsConfig("/6-month-ai-engineering")} />
      <Testimonials />
      {/* <TestimonialsSection />
      <CommunityDashboard /> */}
      <Alum />
      <Price
        features={engineerPriceData.features}
        scholarshipCards={engineerPriceData.scholarshipCards}
        popupType={engineerPriceData.popupType}
        pricingData={engineerPriceData.pricingData}
      />
      <NsdcSection
        programName="Generative AI (Tech Professionals) (previously called - Gen AI for Tech Professionals - On Demand)"
        slug="6-month-ai-engineering"
      />

      <Business />
      {/* <Faq
        faqs={engineerFaqData.faqs}
        iconColor={engineerFaqData.iconColor}
        answerColor={engineerFaqData.answerColor}
      /> */}
      <FaqSection slug="6-month-ai-engineering/" />
      <FellowshipSticky />
      <Footer />
    </>
  );
};

export default Engineer;
