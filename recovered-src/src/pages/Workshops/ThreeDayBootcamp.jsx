import Navbar from "../../components/home/New/Navbar";
import MasterHero from "../../components/mastermind/New/Hero";
import Brand from "../../components/referral/New/Brands";
import Slider from "../../components/mastermind/New/Slider";
import CurriculumHome from "../../components/home/New/Curriculum";
import OutskillJourney from "../../components/home/New/Journey";
import MasterTools from "../../components/home/New/MasterTools";
import SwipeCards from "../../components/home/New/swipecards";
import Testimonials from "../../components/home/New/VIdeoSlider";
import Mentors from "../../components/home/New/Mentors";
import BusinessV2 from "../../components/home/New/BusinessV2";
import FaqSection from "../../components/home/New/FaqSection";
import Footer from "../../components/home/New/Footer";
import WorkshopSticky from "../../components/shared/WorkshopSticky";
import { getMentorsConfig } from "../../utils/mentorsConfig";

const ThreeDayBootcamp = () => {
  return (
    <>
      <Navbar />
      <MasterHero />
      <Brand />
      <Slider />
      <CurriculumHome variant="bootcamp3day" />
      <OutskillJourney />
      <div className="hidden md:block">
        <MasterTools />
      </div>
      <div className="block md:hidden">
        <SwipeCards />
      </div>
      <Testimonials />
      <Mentors mentorImages={getMentorsConfig("/2-day-ai-mastermind")} />
      <BusinessV2 />
      <FaqSection slug="3-day-generative-ai-bootcamp" />
      <Footer />
      <WorkshopSticky />
    </>
  );
};

export default ThreeDayBootcamp;
