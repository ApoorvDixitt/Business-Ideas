// import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Hero from "../../components/shared/fellowship/Hero";
import { generalistHeroData } from "../../utils/agentData";
// import { trackPageView } from "../../utils/analytics";
import Navbar from "../../components/home/New/Navbar";
import What from "../../components/generalist/New/What";

import Agent from "../../components/shared/fellowship/Agent";
import { generalistAgentData } from "../../utils/agentData";
// import QuoteSlider from "../../components/home/New/Slider";
// import { generalistEventsData } from "../../utils/agentData";
import Mentors from "../../components/home/New/Mentors";
import { getMentorsConfig } from "../../utils/mentorsConfig";
// import TestimonialsSection from "../../components/home/New/Testimonials";
// import CommunityDashboard from "../../components/home/New/Community";
import Alum from "../../components/generalist/New/Alum";
import Price from "../../components/shared/fellowship/Price";
import { generalistPriceData } from "../../utils/agentData";
// import { generalistFaqData } from "../../utils/agentData";
import FellowshipSticky from "../../components/shared/FellowshipSticky";
import Business from "../../components/home/New/BusinessV2";
import Progress from "../../components/generalist/New/Progress";
import Footer from "../../components/home/New/Footer";
import NsdcSection from "../../components/mastermind/New/nsdc";
import OutskillJourney from "../../components/home/New/Journey";
import InfluencerSection from "../../components/home/New/InfluencerSection";
import Testimonials from "../../components/home/New/VIdeoSlider";
import InvestorsSection from "../../components/home/New/Investors";
import FaqSection from "../../components/home/New/FaqSection";
import Curriculum from "../../components/generalist/New/Curriculum";

const Generalist = () => {
  // useEffect(() => {
  //   trackPageView();
  // }, []);

  return (
    <>
      <Helmet>
        <title>
          Artificial Intelligence Applications for Business Leaders (previously
          called - AI for Founders and Business)
        </title>
      </Helmet>
      <Navbar />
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

      <Agent
        buttonType={generalistAgentData.buttonType}
        headerDescription={generalistAgentData.headerDescription}
        functions={generalistAgentData.functions}
        mainBgColor={generalistAgentData.mainBgColor}
        cardBgColor={generalistAgentData.cardBgColor}
        cardBorderColor={generalistAgentData.cardBorderColor}
        backgroundImage={generalistAgentData.backgroundImage}
        showCtaSection={false}
      />
      <OutskillJourney />
      <Curriculum slug="generalist" />

      <InfluencerSection />
      <Progress />
      <Testimonials />

      <Mentors
        mentorImages={getMentorsConfig("/6-month-ai-generalist-fellowship")}
      />
      <InvestorsSection />

      <Alum />
      <Price
        features={generalistPriceData.features}
        scholarshipCards={generalistPriceData.scholarshipCards}
        popupType={generalistPriceData.popupType}
        pricingData={generalistPriceData.pricingData}
      />
      <NsdcSection
        programName="Artificial Intelligence Applications for Business Leaders (previously called - AI for Founders and Business)"
        slug="6-month-ai-generalist-fellowship"
      />

      <Business />


      <FaqSection slug="6-month-ai-generalist-fellowship/" />
      <FellowshipSticky />
      <Footer />
    </>
  );
};

export default Generalist;
