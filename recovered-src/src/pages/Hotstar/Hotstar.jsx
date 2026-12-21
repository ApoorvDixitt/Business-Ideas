import { useEffect } from "react";
import { trackPostHogPageView } from "../../utils/analytics";
// import HotstarHero from "../../components/gpt/Hero";
import Hero2 from "../../components/gpt/Hero2";
import HotstarMarquee from "../../components/gpt/Marquee";
// import RatedSection from "../../components/gpt/RatedSection";
import GPTCurriculum from "../../components/gpt/Curriculum";
import GPTFaqSection from "../../components/gpt/FaqSection";
import Mentors from "../../components/gpt/Mentor";
import GPTTestimonials from "../../components/gpt/Testimonials";
// import PaymentCard from "../../components/gpt/PaymentCard";
// import ConvinceSection from "../../components/gpt/ConvinceSection";
import GPTFooter from "../../components/gpt/Footer";
import GPTSticky from "../../components/gpt/Sticky";
import InvestorsSection from "../../components/home/New/Investors";
import ToolsSection from "../../components/gpt/Tools";
import BonusLearningSection from "../../components/gpt/Bonus";

const Hotstar = () => {
  useEffect(() => {
    // Defer PostHog tracking to avoid critical path
    if (window.requestIdleCallback) {
      window.requestIdleCallback(() => {
        setTimeout(() => {
          trackPostHogPageView().catch(() => {}); // Handle async properly
        }, 1000); // Delay 1 second after idle
      }, { timeout: 2000 });
    } else {
      setTimeout(() => {
        trackPostHogPageView().catch(() => {});
      }, 1500);
    }
  }, []);

  useEffect(() => {
    // Load Trackier Web SDK
    const script = document.createElement("script");
    script.src = "https://static-cdn.trackier.com/js/trackier-web-sdk.js";
    script.async = true;
    script.onload = () => {
      // Fire conversion event when SDK is loaded
      if (window.TrackierWebSDK) {
        window.TrackierWebSDK.trackConv(
          "t.jiocoupons.in",
          "68ef70d450a7cd07b023dc2e",
          { goal_value: "Event_Registered" },
        );
      }
    };
    document.body.appendChild(script);

    // Cleanup
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <>
      {/* <HotstarHero /> */}
      <Hero2 />
      <div id="sticky-sentinel" data-sticky-trigger="first-section-end"></div>
      <InvestorsSection showFeaturedIn={true} />
      {/* <RatedSection /> */}
      <HotstarMarquee />
      <GPTCurriculum />
      <ToolsSection />
      <Mentors />
      <GPTTestimonials />
      <BonusLearningSection />
      {/* <PaymentCard /> */}
      <GPTFaqSection />
      {/* <ConvinceSection /> */}
      <GPTFooter />
      <GPTSticky />
    </>
  );
};

export default Hotstar;
