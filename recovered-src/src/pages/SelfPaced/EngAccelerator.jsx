// import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import Hero from "../../components/shared/SelfPacedHero";
import Navbar from "../../components/home/New/Navbar";
import OutskillJourney from "../../components/home/New/Journey";
import Bootcamp from "../../components/engaccelerator/BootCamp";
import TransformationJourney from "../../components/engaccelerator/Impact";
import Text from "../../components/engaccelerator/Text";
import Mastery from "../../components/accelerator/New/Mastery";
import Mba from "../../components/accelerator/New/Mba";
import Money from "../../components/accelerator/New/Money";
import Sync from "../../components/accelerator/New/Sync";
import Business from "../../components/home/New/BusinessV2";
// import { trackPageView } from "../../utils/analytics";
import Footer from "../../components/home/New/Footer";
import SelfPacedSticky from "../../components/shared/SelfPacedSticky";
import PricingSection from "../../components/engaccelerator/Pricing";
import FaqSection from "../../components/home/New/FaqSection";
import { FreeSessions } from "../../components/v4/homepage/FreeSessions";
import NsdcSection from "../../components/mastermind/New/nsdc";
import Testimonials from "../../components/home/New/VIdeoSlider";
import Mentors from "../../components/home/New/Mentors";
import { getMentorsConfig } from "../../utils/mentorsConfig";

const EngAccelerator = () => {
  const location = useLocation();
  // useEffect(() => {
  //   trackPageView();
  // }, []);

  return (
    <>
      <Helmet>
        <title>AI for Tech Professionals Ondemand</title>
      </Helmet>
      <Navbar />
      <Hero />
      <OutskillJourney />
      <TransformationJourney />
      <Bootcamp />
      <Text />
      <Mastery />
      <Mba />
      <Money />
      <Sync />
      <Testimonials />
      <Mentors mentorImages={getMentorsConfig(location.pathname)} />
      <PricingSection />
      <NsdcSection
        programName="Generative AI (Tech Professionals) (previously called - Gen AI for Tech Professionals - On Demand)"
        slug={location.pathname}
      />
      <Business />
      <FreeSessions variant="old" />
      <FaqSection slug="engineering-accelerator" />
      <SelfPacedSticky />
      <Footer />
    </>
  );
};

export default EngAccelerator;
