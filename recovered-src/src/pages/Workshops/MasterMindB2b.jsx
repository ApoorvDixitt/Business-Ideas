import { useContext } from "react";
import { CurrencyContext } from "../../context/CurrencyContext";
import Brand from "../../components/referral/New/Brands";
import MasterMarquee from "../../components/mastermind/New/Marquee";
import Slider from "../../components/mastermind/New/Slider";
import Who from "../../components/home/New/Who";
import WhoMobile from "../../components/home/New/Whom";
import Curriculum from "../../components/mastermind/New/Curriculum";
import Tools from "../../components/mastermind/New/Tools";
import TestimonialsSection from "../../components/home/New/Testimonials";
import Mentor from "../../components/mastermind/New/Mentor";
import Time from "../../components/mastermind/New/TimeRef";
import Business from "../../components/home/New/Business";
import Faq from "../../components/mastermind/New/Faq";
import Footer from "../../components/home/New/Footer";
import StickyRef from "../../components/mastermind/New/StickyRef";
// import { useEffect } from "react";
// import { trackPageView } from "../../utils/analytics";
import MasterHeroRef from "../../components/mastermind/New/HeroRef";

const MasterMindB2b = () => {
  // useEffect(() => {
  //   trackPageView();
  // }, []);

  const { currency } = useContext(CurrencyContext);

  return (
    <>
      <MasterHeroRef currency={currency} />
      <Brand />
      <MasterMarquee />
      <Slider />
      <div className="hidden md:block">
        <Who />
      </div>
      <div className="block md:hidden">
        <WhoMobile />
      </div>
      <Curriculum />
      <Tools />
      <TestimonialsSection />
      <Mentor />
      <Time />
      <Business />
      <Faq />
      <Footer />
      <StickyRef />
    </>
  );
};

export default MasterMindB2b;
