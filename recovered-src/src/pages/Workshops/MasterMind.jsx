import { useLocation } from "react-router-dom";
import Navbar from "../../components/home/New/Navbar";
import MasterHero from "../../components/mastermind/New/Hero";
import MasterHeroPost from "../../components/mastermind/New/HeroPost";
import Brand from "../../components/referral/New/Brands";
import MasterMarquee from "../../components/mastermind/New/Marquee";
import Slider from "../../components/mastermind/New/Slider";
import Who from "../../components/home/New/Who";
import WhoMobile from "../../components/home/New/Whom";
import OutskillJourney from "../../components/home/New/Journey";
import CurriculumHome from "../../components/home/New/Curriculum";
import CurriculumMastermind from "../../components/mastermind/New/Curriculum";
import MasterTools from "../../components/home/New/MasterTools";
import ToolsMastermind from "../../components/mastermind/New/Tools";
import SwipeCards from "../../components/home/New/swipecards";
import Testimonials from "../../components/home/New/VIdeoSlider";
import TestimonialsSection from "../../components/home/New/Testimonials";
import Mentor from "../../components/mastermind/New/Mentor";
import TimePost from "../../components/mastermind/New/TimePost";
import Business from "../../components/home/New/Business";
import BusinessV2 from "../../components/home/New/BusinessV2";
import Faq from "../../components/mastermind/New/Faq";
import FaqSection from "../../components/home/New/FaqSection";
import { FreeSessions } from "../../components/v4/homepage/FreeSessions";
import Footer from "../../components/home/New/Footer";
import WorkshopSticky from "../../components/shared/WorkshopSticky";
import StickyPost from "../../components/mastermind/New/StickyPost";
import MastermindDarkUkNavbar from "../../components/mastermind/New/MastermindDarkUkNavbar";
import Mentors from "../../components/home/New/Mentors";
import { getMentorsConfig } from "../../utils/mentorsConfig";

const GROWTH_SCHOOL_MASTERMIND_PATHS = new Set([
  "/mastermind-ind",
  "/mastermind-usd",
]);

const MASTERMIND_DARK_UK_PATH = "/mastermind-dark-uk";

const MasterMind = () => {
  const { pathname } = useLocation();
  const isGrowthSchoolMastermind =
    GROWTH_SCHOOL_MASTERMIND_PATHS.has(pathname);
  const isDarkUk = pathname === MASTERMIND_DARK_UK_PATH;

  if (isGrowthSchoolMastermind) {
    return (
      <>
        <MasterHeroPost />
        <Brand />
        <MasterMarquee />
        <Slider />
        <div className="hidden md:block">
          <Who />
        </div>
        <div className="block md:hidden">
          <WhoMobile />
        </div>
        <CurriculumMastermind />
        <ToolsMastermind />
        <TestimonialsSection />
        <Mentor />
        <TimePost />
        <Business />
        <Faq />
        <StickyPost />
      </>
    );
  }

  return (
    <>
      {isDarkUk ? <MastermindDarkUkNavbar /> : <Navbar />}
      <MasterHero />
      <Brand />
      <Slider />
      <CurriculumHome
        variant={isDarkUk ? "mastermindDarkUk" : "mastermind"}
      />
      <OutskillJourney />
      <div className="hidden md:block">
        <MasterTools />
      </div>
      <div className="block md:hidden">
        <SwipeCards />
      </div>
      <Testimonials />
      <Mentors mentorImages={getMentorsConfig("/2-day-ai-mastermind")} />
      {!isDarkUk && <BusinessV2 />}
      <FreeSessions variant="old" />
      <FaqSection slug="2-day-ai-mastermind" />
      {!isDarkUk && <Footer />}
      <WorkshopSticky />
    </>
  );
};

export default MasterMind;
