import Navbar from "../../components/home/New/Navbar"
import Brand from "../../components/referral/New/Brands"
import Hero from "../../components/referral/New/Hero"
import TestimonialsSection from "../../components/home/New/Testimonials";
import Steps from "../../components/referral/New/Steps";
import Download from "../../components/referral/New/Download";
import Faq from "../../components/referral/New/Faq";
import Footer from "../../components/home/New/Footer";
import RefSticky from "../../components/referral/New/Sticky";
// import { useEffect } from "react";
// import { trackPageView } from "../../utils/analytics";

const Referral = () => {


//  useEffect(() => {
//     trackPageView();
//   }, []);

  return (
      <>
          <Navbar />
          <Hero />
          <Brand />
          <TestimonialsSection />
          <Steps />
          <Download />
          <Faq />
          <Footer />
          <RefSticky/>
    </>
  )
}

export default Referral