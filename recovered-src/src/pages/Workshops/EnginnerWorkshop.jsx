import { useContext } from "react";
import { CurrencyContext } from "../../context/CurrencyContext";
import Navbar from "../../components/home/New/Navbar";
import MasterHero from "../../components/mastermind/New/Hero";
// import { useEffect } from "react";
// import { trackPageView } from "../../utils/analytics";
// import Brand from "../../components/referral/New/Brands";
import ProgramSkills from "../../components/home/New/ProgramSkills";
// import MasterMarquee from "../../components/mastermind/New/Marquee";
// import Slider from "../../components/mastermind/New/Slider";
import Curriculum from "../../components/home/New/Curriculum";
import Testimonials from "../../components/home/New/VIdeoSlider";
// import EngineerTools from "../../components/engineers/EngineerTools";
// import Time from "../../components/mastermind/New/Time";
import FaqSection from "../../components/home/New/FaqSection";
import { FreeSessions } from "../../components/v4/homepage/FreeSessions";
import WorkshopSticky from "../../components/shared/WorkshopSticky";
import Footer from "../../components/home/New/Footer";
import OutskillJourney from "../../components/home/New/Journey";
import Mentors from "../../components/home/New/Mentors";
import { getMentorsConfig } from "../../utils/mentorsConfig";
import InvestorsSection from "../../components/home/New/Investors";
import MasterTools from "../../components/home/New/MasterTools";
import SwipeCards from "../../components/home/New/swipecards";
import EngAIBanner from "../../components/mastermind/New/EngAIBanner";
import InfluencerSection from "../../components/home/New/InfluencerSection";
import EngCourses from "../../components/mastermind/New/EngCourses";
const EnginnerWorkshop = () => {
  // useEffect(() => {
  //   trackPageView();
  // }, []);

  const { currency } = useContext(CurrencyContext);

  return (
    <>
      <Navbar />
      <MasterHero currency={currency} />
      {/* <Brand /> */}
      <InvestorsSection showInvestors={false} compact />
      <ProgramSkills
        disableOverlay
        grayscale
        row1CardHeight="390px"
        row2CardHeight="390px"
        heading="One Weekend. A New Way to Ship"
        subheading="Most engineers think using AI means autocomplete and assume they're keeping up. The ones pulling ahead stopped typing: they delegate whole tasks to agents, wire their tools in once, and review the output. Here's the gap - and how you close it in 48 hours."
        skills={[
          { title: "Agentic coding", subtitle: "Hand Cursor or Claude Code a whole task, not one line of autocomplete.", image: "/mastermind/efd1.webp", mobileImage: "/mastermind/efm1.webp", width: "md:w-[60%]" },
          { title: "MCP", subtitle: "Wire GitHub, your DB, Slack and your own APIs into your AI — once.", image: "/mastermind/efd2.webp", mobileImage: "/mastermind/efm2.webp", width: "md:w-[40%]" },
          { title: "Building agentic workflows", subtitle: "Hand an agent a ticket and it plans, writes, tests and opens the PR. You review.", image: "/mastermind/efd3.webp", mobileImage: "/mastermind/efd3.webp", width: "md:w-1/3" },
          { title: "Orchestrating Multi-Agent systems", subtitle: "Coordinate a team of agents running tasks in parallel while you're away.", image: "/mastermind/efd4.webp", mobileImage: "/mastermind/efd4.webp", width: "md:w-1/3" },
          { title: "Inside the agent loop", subtitle: "Context, memory, tools, review — how agents actually work, not magic.", image: "/mastermind/efd5.webp", mobileImage: "/mastermind/efd5.webp", width: "md:w-1/3" },
        ]}
        footerBanner={<EngAIBanner />}
      />
      {/* <MasterMarquee />
      <Slider /> */}
      <Curriculum variant="engineering" />
      <OutskillJourney />
     <div className="hidden md:block">
        <MasterTools images={Array.from({ length: 15 }, (_, i) => `/eng-tools/eng-tools${i + 1}.webp`)} />
      </div>
      <div className="block md:hidden">
        <SwipeCards images={Array.from({ length: 15 }, (_, i) => `/eng-tools/eng-mobile-tool${i + 1}.webp`)} />
      </div>
      <InfluencerSection />
      <EngCourses />
      <Testimonials />
      <Mentors mentorImages={getMentorsConfig("/2-day-ai-engineering-mastermind")} />
      {/* <Time /> */}
      <FreeSessions variant="old" />
      <FaqSection slug="2-day-ai-engineering-mastermind" />
      <Footer />
      <WorkshopSticky />
    </>
  );
};

export default EnginnerWorkshop;
