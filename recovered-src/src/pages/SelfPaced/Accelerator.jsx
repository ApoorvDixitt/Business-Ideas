// import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import Bootcamp from "../../components/accelerator/New/Bootcamp";
import Builder from "../../components/accelerator/New/Builder";
import FaqSection from "../../components/home/New/FaqSection";
import { FreeSessions } from "../../components/v4/homepage/FreeSessions";
import Hero from "../../components/shared/SelfPacedHero";
import Mastery from "../../components/accelerator/New/Mastery";
import Mba from "../../components/accelerator/New/Mba";
import Money from "../../components/accelerator/New/Money";
import PricingSection from "../../components/accelerator/New/Pricing";
import SelfPacedSticky from "../../components/shared/SelfPacedSticky";
import Sync from "../../components/accelerator/New/Sync";
import TransformationJourney from "../../components/accelerator/New/Transform";
import Mentors from "../../components/home/New/Mentors";
import Testimonials from "../../components/home/New/VIdeoSlider";
import Navbar from "../../components/home/New/Navbar";
import Business from "../../components/home/New/BusinessV2";
// import { trackPageView } from "../../utils/analytics";
import Footer from "../../components/home/New/Footer";
import Text from "../../components/accelerator/New/Text";
import NsdcSection from "../../components/mastermind/New/nsdc";
import OutskillJourney from "../../components/home/New/Journey";

const Accelerator = () => {
  const location = useLocation();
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
      <Hero />
      <OutskillJourney />
      <TransformationJourney />
      <Bootcamp />
      <Text />
      <Builder />
      <Mastery />
      <Mba />
      <Money />
      <Sync />
      <Testimonials />
      <Mentors />
      <PricingSection />
      <NsdcSection
        programName="Artificial Intelligence Applications for Business Leaders (previously called - AI for Founders and Business)"
        slug={location.pathname}
      />
      <Business />
      <FreeSessions variant="old" />
      <FaqSection slug="ai-accelerator" />
      <SelfPacedSticky />
      <Footer />
    </>
  );
};

export default Accelerator;
