import { useRef, useContext } from "react";
import { Helmet } from "react-helmet";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { Nav } from "../../../components/v4/homepage/Nav";
import { AcceleratorHero } from "../../../components/v4/accelerator/Hero";
import { WhatCanDo } from "../../../components/v4/fellowship/WhatCanDo";
import { AgenticWorkflows } from "../../../components/v4/fellowship/AgenticWorkflows";
import { WhoItsFor } from "../../../components/v4/accelerator/WhoItsFor";
import { Curriculum } from "../../../components/v4/curriculum/Curriculum";
// import { Mentors } from "../../../components/v4/accelerator/Mentors";
import { Certificate } from "../../../components/v4/accelerator/Certificate";
import { Nsdc } from "../../../components/v4/accelerator/Nsdc";
import { Pricing } from "../../../components/v4/accelerator/Pricing";
import { Faq } from "../../../components/v4/homepage/Faq";
import { Footer } from "../../../components/v4/homepage/Footer";
import { StickyCta } from "../../../components/v4/accelerator/StickyCta";
import {
  fellowshipHero,
  fellowshipWhatCanDo,
  fellowshipAgentic,
  fellowshipWhoItsFor,
  fellowshipCurriculum,
  // fellowshipMentors,
  fellowshipCertificate,
  fellowshipPricing,
  fellowshipFaq,
  fellowshipStickyBar,
} from "../../../content/v4/fellowship";
import { Acclaimed } from "../../../components/v4/homepage/Acclaimed";
import { MondayMorning } from "../../../components/v4/homepage/MondayMorning";
import { B2B } from "../../../components/v4/homepage/B2B";

export default function GeneralistFellowship() {
  const footerRef = useRef(null);
  const { currency } = useContext(CurrencyContext);
  const isUSD = currency === "USD";

  const ctaHref = isUSD
    ? "https://applications.outskill.com/1426/24443?utm_source=ai_gen_fellowship_usd"
    : "https://applications.outskill.com/1426/24443?utm_source=ai_gen_fellowship_inr";

  const hero = {
    ...fellowshipHero,
    primary: { ...fellowshipHero.primary, href: ctaHref },
    secondary: { ...fellowshipHero.secondary, href: ctaHref },
  };

  const bar = {
    ...fellowshipStickyBar,
    cta: { ...fellowshipStickyBar.cta, href: ctaHref },
    mobile: { ...fellowshipStickyBar.mobile, cta: { ...fellowshipStickyBar.mobile.cta, href: ctaHref } },
  };

  const pricing = {
    ...fellowshipPricing,
    fullFee: isUSD ? "$9,995" : fellowshipPricing.fullFee,
    plansLine: isUSD ? "For the 6-month program" : fellowshipPricing.plansLine,
    primaryCta: { ...fellowshipPricing.primaryCta, href: ctaHref },
  };

  return (
    <div className="bg-v4-ink font-fira-sans text-v4-cream">
      <Helmet>
        <title>AI Generalist Fellowship: 6-Month Program | Outskill</title>
        <meta name="description" content="Join Outskill's 6-month AI Generalist Fellowship to build agents, automations, and an AI product, with mentor guidance and a month-long capstone project." />
        <meta property="og:title" content="AI Generalist Fellowship: 6-Month Program | Outskill" />
        <meta property="og:description" content="Join Outskill's 6-month AI Generalist Fellowship to build agents, automations, and an AI product, with mentor guidance and a month-long capstone project." />
        <meta property="og:image" content="https://www.outskill.com/og/og-ai-generalist-fellowship.jpg" />
        <meta property="og:url" content="https://www.outskill.com/courses/ai-generalist-fellowship" />
        <link rel="canonical" href="https://www.outskill.com/courses/ai-generalist-fellowship" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Generalist Fellowship: 6-Month Program | Outskill" />
        <meta name="twitter:description" content="Join Outskill's 6-month AI Generalist Fellowship to build agents, automations, and an AI product, with mentor guidance and a month-long capstone project." />
        <meta name="twitter:image" content="https://www.outskill.com/og/og-ai-generalist-fellowship.jpg" />
      </Helmet>
      <div className="relative">
        <Nav />
        <AcceleratorHero content={hero} />
      </div>
      <WhatCanDo content={fellowshipWhatCanDo} />
      <AgenticWorkflows content={fellowshipAgentic} />
      <WhoItsFor content={fellowshipWhoItsFor} />
      <Curriculum content={fellowshipCurriculum} tone="dark" />
      <Acclaimed />
      <MondayMorning />
      {/* Mentor section hidden for now (new v4 pages). Restore: uncomment the imports above and this block.
      <Mentors content={fellowshipMentors} photoDir="/images/v4/fellowship/mentors" placeholder="Mentor photo" compact />
      */}
      <Certificate content={fellowshipCertificate} />
      <Nsdc />
      <Pricing content={pricing} />
      <B2B />
      <Faq content={fellowshipFaq} tone="dark" />
      <Footer ref={footerRef} />
      <StickyCta footerRef={footerRef} bar={bar} />
    </div>
  );
}
