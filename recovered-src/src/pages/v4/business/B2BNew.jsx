import { Helmet } from "react-helmet";
import { Nav } from "../../../components/v4/homepage/Nav";
import { Footer } from "../../../components/v4/homepage/Footer";
import { Faq } from "../../../components/v4/homepage/Faq";
import { v4B2BFaq } from "../../../data/faqs";
import { B2BHero } from "../../../components/v4/b2b/B2BHero";
import { Stats } from "../../../components/v4/b2b/Stats";
import { WhoItsFor } from "../../../components/v4/b2b/WhoItsFor";
import { ToolCategories } from "../../../components/v4/shared/ToolCategories";
import { HowItWorks } from "../../../components/v4/b2b/HowItWorks";
// import { Mentors } from "../../../components/v4/b2b/Mentors";
import B2BAssessmentForm from "../../../components/business/B2BAssessmentForm";
import { useRef } from "react";

const B2B_IMAGES = [
  ...Array.from({ length: 3 }, (_, i) => `/images/v4/testimonials/b2b/b2bt${i + 1}.webp`),
  ...Array.from({ length: 12 }, (_, i) => `/images/v4/testimonials/vaibhav/${i + 1}.webp`),
];
import { Acclaimed } from "../../../components/v4/homepage/Acclaimed";
import { B2BTestimonials } from "../../../components/v4/b2b/Testimonials";
import { Industries } from "../../../components/v4/b2b/Industries";
import { Community, CommunityMobile } from "../../../components/v4/homepage/mondayMorning/Community";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { Container } from "../../../components/v4/homepage/shared/Container";

export default function B2BNew() {
  const footerRef = useRef(null);
  const isMobile = useIsMobile();
  return (
    <div className="bg-v4-ink font-fira-sans text-v4-cream overflow-x-clip">
      <Helmet>
        <title>AI Training for Teams &amp; Businesses | Outskill</title>
        <meta name="description" content="Equip your team with practical AI skills through customized training. Build assistants, automate workflows, and apply AI to your business with Outskill." />
        <meta property="og:title" content="AI Training for Teams & Businesses | Outskill" />
        <meta property="og:description" content="Equip your team with practical AI skills through customized training. Build assistants, automate workflows, and apply AI to your business with Outskill." />
        <meta property="og:image" content="https://www.outskill.com/og/og-b2b.jpg" />
        <meta property="og:url" content="https://www.outskill.com/for-business" />
        <link rel="canonical" href="https://www.outskill.com/for-business" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Training for Teams & Businesses | Outskill" />
        <meta name="twitter:description" content="Equip your team with practical AI skills through customized training. Build assistants, automate workflows, and apply AI to your business with Outskill." />
        <meta name="twitter:image" content="https://www.outskill.com/og/og-b2b.jpg" />
      </Helmet>
      <Nav />
      <B2BHero />
      <Stats />
      <Industries />
      <WhoItsFor />
      <ToolCategories
        eyebrow="What your team will learn"
        heading="Hands-on with AI tools that fit your work."
      />
      <HowItWorks />
      {/* Mentor section hidden for now (new v4 pages). Restore: uncomment the imports above and this block.
      <Mentors />
      */}
      <div id="b2b-form"><B2BAssessmentForm /></div>
      <Acclaimed />
      <div className="overflow-x-clip"><B2BTestimonials /></div>
      <div className="overflow-x-clip">
        {isMobile
          ? <Container><CommunityMobile imagePool={B2B_IMAGES} /></Container>
          : <Community imagePool={B2B_IMAGES} />}
      </div>
      <Faq content={v4B2BFaq} tone="dark" />
      <Footer ref={footerRef} />
    </div>
  );
}
