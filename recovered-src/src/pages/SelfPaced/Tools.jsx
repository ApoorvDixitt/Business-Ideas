// import { useEffect } from "react";
import Navbar from "../../components/home/New/Navbar";
import Hero from "../../components/shared/SelfPacedHero";
import TransformationJourney from "../../components/membership/New/Transform";
import Part1 from "../../components/membership/New/Part1";
import Part2AIToolsComponent from "../../components/membership/New/Part2";
import Part3 from "../../components/membership/New/part3";
import Mentors from "../../components/home/New/Mentors";
import MemberPrice from "../../components/membership/New/Price";
import Business from "../../components/home/New/BusinessV2";
import FaqSection from "../../components/home/New/FaqSection";
import { FreeSessions } from "../../components/v4/homepage/FreeSessions";
import SelfPacedSticky from "../../components/shared/SelfPacedSticky";
// import { trackPageView } from "../../utils/analytics";
import Footer from "../../components/home/New/Footer";
import OutskillJourney from "../../components/home/New/Journey";
import Part1Banner from "../../components/membership/New/Part1Banner";
import Part2Banner from "../../components/membership/New/Part2Banner";
import Part3Banner from "../../components/membership/New/Part3Banner";
import InfluencerSection from "../../components/home/New/InfluencerSection";


const Tools = () => {

  // useEffect(() => {
  //   trackPageView();
  // }, []);


  return (
    <>
      <Navbar />
      <Hero />
      <OutskillJourney />
      <TransformationJourney />
      <Part1Banner />
      <Part1 />
      <Part2Banner />
      <Part2AIToolsComponent />
      <Part3Banner />
      <Part3 />
      <Business />
      <Mentors />
      <InfluencerSection />
      <FreeSessions variant="old" />
      <FaqSection slug="/ai-tools-deepdive" />
      <MemberPrice />
      <SelfPacedSticky />
      <Footer />
    </>
  );
};

export default Tools;
