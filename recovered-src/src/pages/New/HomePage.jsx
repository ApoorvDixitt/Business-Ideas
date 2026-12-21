import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
// import { useState, useEffect } from "react";
// import CommunityDashboard from "../../components/home/New/Community";
// import Fellowship from "../../components/home/New/Fellowship";
import HeroComponent from "../../components/home/New/Hero";
import ProgramSkills from "../../components/home/New/ProgramSkills";
import Curriculum from "../../components/home/New/Curriculum";
import MasterTools from "../../components/home/New/MasterTools";
import Mentors from "../../components/home/New/Mentors";
import Courses from "../../components/home/New/Courses";
import FaqSection from "../../components/home/New/FaqSection";
import SwipeCards from "../../components/home/New/swipecards";
// import QuoteSlider from "../../components/home/New/Slider";
// import Who from "../../components/home/New/Who";
// import WhoMobile from "../../components/home/New/Whom";
// import WorkshopsSection from "../../components/home/New/Workshop";
// import Directory from "../../components/alumini/DirectoryNew";
// import { parseJSONToProfiles } from "../../utils/dataParser";
// import { trackPageView } from "../../utils/analytics";
import { trackPostHogPageView } from "../../utils/analytics";
import Business from "../../components/home/New/BusinessV2";
import InvestorsSection from "../../components/home/New/Investors";
// import Ready from "../../components/home/New/Ready";
// import NewsletterSection from "../../components/home/New/Subs";
// import TestimonialsSection from "../../components/home/New/Testimonials";
import Navbar from "../../components/home/New/Navbar";
import Footer from "../../components/home/New/Footer";
// import InfiniteMarquee from "../../components/home/New/Marquee";
// import TrustedPartners from "../../components/home/New/Partners";
// import What from "../../components/home/New/Skills";
// import HomepageSchedule from "../../components/home/New/Curriculum";
// import Mentor from "../../components/mastermind/New/Mentor";
// import ToolsComponent from "../../components/home/New/Tools";
// import Faq from "../../components/mastermind/New/Faq";
// import Time from "../../components/mastermind/New/TimePost";
import WorkshopSticky from "../../components/shared/WorkshopSticky";
import LearningPathPopup from "../../components/home/New/LearningPopu";
import Testimonials from "../../components/home/New/VIdeoSlider";
import OutskillJourney from "../../components/home/New/Journey";
import InfluencerSection from "../../components/home/New/InfluencerSection";

// import NsdcSection from "../../components/mastermind/New/nsdc";

// Fallback profile data in case JSON loading fails
// const fallbackProfiles = Array(6).fill({
//   name: "Shanshank Mukherjee",
//   cohort: "AIGF Cohort 1",
//   title: "Software Developer",
//   company: "Atlassian",
//   location: "Netherlands",
//   experience: "5+ Years",
//   languages: ["English", "French", "Bengali"],
//   consulting: "Open for Consulting",
//   imageUrl: "/default-profile.jpg",
//   linkedin: "https://linkedin.com",
// });

const Home = () => {
  const [showLearningPopup, setShowLearningPopup] = useState(false);
  // const [profilesData, setProfilesData] = useState([]);
  // const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Defer PostHog tracking to avoid critical path
    // This prevents PostHog collector from blocking initial render
    if (window.requestIdleCallback) {
      window.requestIdleCallback(() => {
        setTimeout(() => {
          trackPostHogPageView().catch(() => {}); // Handle async properly
        }, 1000); // Delay 1 second after idle
      }, { timeout: 2000 });
    } else {
      // Fallback: delay after mount
      setTimeout(() => {
        trackPostHogPageView().catch(() => {});
      }, 1500);
    }
  }, []);

  // useEffect(() => {
  //   // trackPageView();

  //   // Load profiles from JSON
  //   const loadProfiles = async () => {
  //     try {
  //       const profiles = await parseJSONToProfiles();
  //       if (profiles && profiles.length > 0) {
  //         setProfilesData(profiles);
  //       } else {
  //         setProfilesData(fallbackProfiles);
  //       }
  //     } catch (error) {
  //       console.error("Error loading profiles:", error);
  //       setProfilesData(fallbackProfiles);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   loadProfiles();
  // }, []);

  return (
    <>
      <Helmet>
        <title>Outskill: AI Upskilling for Modern Careers</title>
        <meta
          name="description"
          content="Transform your career with Outskill’s expert-led AI training. Our courses empower professionals with cutting-edge AI skills for today's market."
        />

        {/* Open Graph Meta Tags for Social Media */}
        <meta
          property="og:title"
          content="Outskill: AI Upskilling for Modern Careers"
        />
        <meta
          property="og:description"
          content="Transform your career with Outskill’s expert-led AI training. Our courses empower professionals with cutting-edge AI skills for today's market."
        />
        <meta
          property="og:image"
          content="https://www.outskill.com/og/og-home.jpg"
        />
        <meta property="og:url" content="https://www.outskill.com/" />
        <link rel="canonical" href="https://www.outskill.com/" />
        <meta property="og:type" content="website" />

        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Outskill: AI Upskilling for Modern Careers"
        />
        <meta
          name="twitter:description"
          content="Transform your career with Outskill’s expert-led AI training. Our courses empower professionals with cutting-edge AI skills for today's market."
        />
        <meta
          name="twitter:image"
          content="https://www.outskill.com/og/og-home.jpg"
        />
      </Helmet>
      <div className="relative">
        <Navbar />
        <HeroComponent onCTAClick={() => setShowLearningPopup(true)} />
      </div>
      <InvestorsSection />
      <ProgramSkills />
      <Curriculum />
      <OutskillJourney />
      <div className="hidden md:block">
        <MasterTools />
      </div>
      <div className="block md:hidden">
        <SwipeCards />
      </div>
      <InfluencerSection />
      <Mentors />
      <Testimonials />
      <Courses />
      <Business />
      <FaqSection slug="/" />
      {/* <TrustedPartners />

      <What />
      <div className="hidden md:block">
        <Who />
      </div>
      <div className="block md:hidden">
        <WhoMobile />
      </div> */}
      {/* <HomepageSchedule />
      <ToolsComponent /> */}
      {/* <Mentor />
      <TestimonialsSection /> */}
      {/* <Fellowship />
      <WorkshopsSection />
      <QuoteSlider /> */}
      {/* <CommunityDashboard /> */}
      {/* {!loading && <Directory profiles={profilesData} />} */}

      {/* <InfiniteMarquee /> */}

      {/* <Faq isHomePage={true} /> */}
      {/* <NsdcSection /> */}
      {/* <Time /> */}

      {/* <InvestorsSection /> */}
      {/* <Ready /> */}
      {/* <NewsletterSection /> */}
      <Footer />
      <WorkshopSticky onLearningPopupOpen={() => setShowLearningPopup(true)} />
      <LearningPathPopup
        isOpen={showLearningPopup}
        onClose={() => setShowLearningPopup(false)}
        programType="mastermind"
      />
    </>
  );
};

export default Home;
