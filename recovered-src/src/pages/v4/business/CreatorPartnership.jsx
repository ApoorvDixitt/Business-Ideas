import { useRef, useState } from "react";
import { Helmet } from "react-helmet";
import { Nav } from "../../../components/v4/homepage/Nav";
import { CreatorHero } from "../../../components/v4/creatorpartnership/CreatorHero";
import { TrustedPartners } from "../../../components/v4/creatorpartnership/TrustedPartners";
import { PromoteSection } from "../../../components/v4/creatorpartnership/PromoteSection";
import { PartnershipModels } from "../../../components/v4/creatorpartnership/PartnershipModels";
import { Benefits } from "../../../components/v4/creatorpartnership/Benefits";
import { Eligibility } from "../../../components/v4/creatorpartnership/Eligibility";
import { HowItWorks } from "../../../components/v4/creatorpartnership/HowItWorks";
// import { Mentors } from "../../../components/v4/b2b/Mentors";
import { Faq } from "../../../components/v4/homepage/Faq";
import { creatorPartnershipFaq } from "../../../components/v4/creatorpartnership/FAQ";
import { StickyCta } from "../../../components/v4/accelerator/StickyCta";
import { Footer } from "../../../components/v4/homepage/Footer";
import PartnershipForm from "../../../components/partnerships/Form";
import { creatorPartnershipStickyCta } from "../../../content/v4/creatorPartnership";

export default function CreatorPartnership() {
  const footerRef = useRef(null);
  const [formOpen, setFormOpen] = useState(false);

  const openForm = (e) => {
    e?.preventDefault();
    setFormOpen(true);
  };

  const stickyBar = {
    ...creatorPartnershipStickyCta,
    cta: { ...creatorPartnershipStickyCta.cta, onClick: openForm },
    mobile: {
      ...creatorPartnershipStickyCta.mobile,
      cta: { ...creatorPartnershipStickyCta.mobile.cta, onClick: openForm },
    },
  };

  return (
    <div className="bg-v4-ink font-fira-sans text-v4-cream">
      <Helmet>
        <title>Creator Partnerships &amp; Affiliate Program | Outskill</title>
        <meta name="description" content="Partner with Outskill through paid brand collaborations and affiliate campaigns. Explore flexible deals, dedicated support, and AI learning for creators." />
        <meta property="og:title" content="Creator Partnerships & Affiliate Program | Outskill" />
        <meta property="og:description" content="Partner with Outskill through paid brand collaborations and affiliate campaigns. Explore flexible deals, dedicated support, and AI learning for creators." />
        <meta property="og:image" content="https://www.outskill.com/og/og-creator-partnerships.jpg" />
        <meta property="og:url" content="https://www.outskill.com/creator-partnerships" />
        <link rel="canonical" href="https://www.outskill.com/creator-partnerships" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Creator Partnerships & Affiliate Program | Outskill" />
        <meta name="twitter:description" content="Partner with Outskill through paid brand collaborations and affiliate campaigns. Explore flexible deals, dedicated support, and AI learning for creators." />
        <meta name="twitter:image" content="https://www.outskill.com/og/og-creator-partnerships.jpg" />
      </Helmet>
      <Nav />
      <CreatorHero onApply={openForm} />
      <TrustedPartners />
      <PartnershipModels />
      <Benefits />
      <Eligibility />
      <HowItWorks />
      <PromoteSection />
      {/* Mentor section hidden for now (new v4 pages). Restore: uncomment the imports above and this block.
      <Mentors />
      */}
      <Faq content={creatorPartnershipFaq} tone="dark" />
      <Footer ref={footerRef} />
      <StickyCta footerRef={footerRef} bar={stickyBar} />
      {formOpen && <PartnershipForm onClose={() => setFormOpen(false)} />}
    </div>
  );
}
