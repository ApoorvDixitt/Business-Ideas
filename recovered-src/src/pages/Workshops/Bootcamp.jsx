import Hero from "../../components/genbootcamp/New/Hero";
import Navbar from "../../components/home/New/Navbar";
// import { useEffect } from "react";
// import { trackPageView } from "../../utils/analytics";
import UnlockAIComponent from "../../components/genbootcamp/New/Unlock";
import Curriculum from "../../components/generalist/New/Curriculum";
import CompleteTransformation from "../../components/genbootcamp/New/Complete";
import Pricing from "../../components/genbootcamp/New/Pricing";
import FaqSection from "../../components/home/New/FaqSection";
import { FreeSessions } from "../../components/v4/homepage/FreeSessions";
import Footer from "../../components/home/New/Footer";
import OutskillJourney from "../../components/home/New/Journey";
import WorkshopSticky from "../../components/shared/WorkshopSticky";
import Mentors from "../../components/home/New/Mentors";
import InfluencerSection from "../../components/home/New/InfluencerSection";


const Bootcamp = () => {
  // useEffect(() => {
  //   trackPageView();
  // }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <UnlockAIComponent />
      <Curriculum slug="bootcamp" />
      <OutskillJourney />
      <Mentors />
      <CompleteTransformation />
      <InfluencerSection />
      <FreeSessions variant="old" />
      <FaqSection slug="ai-generalist-bootcamp" />
      <Pricing />
      <Footer />
      <WorkshopSticky />
    </>
  );
};

export default Bootcamp;
