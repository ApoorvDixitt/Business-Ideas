import { useRef, useContext } from "react";
import { Helmet } from "react-helmet";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { Nav } from "../../../components/v4/homepage/Nav";
import { AcceleratorHero } from "../../../components/v4/accelerator/Hero";
import { WhatCanDo } from "../../../components/v4/fellowship/WhatCanDo";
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
  engineeringFellowshipHero,
  engineeringFellowshipCertificate,
  engineeringFellowshipCurriculum,
  // engineeringFellowshipMentors,
  engineeringFellowshipPricing,
  engineeringFellowshipStickyBar,
  engineeringFellowshipFaq,
  engineeringFellowshipWhoItsFor,
  engineeringFellowshipWhatCanDo,
} from "../../../content/v4/fellowship";
import { Acclaimed } from "../../../components/v4/homepage/Acclaimed";
import { MondayMorning } from "../../../components/v4/homepage/MondayMorning";
import { B2B } from "../../../components/v4/homepage/B2B";

export default function EngineeringFellowship() {
  const footerRef = useRef(null);
  const { currency } = useContext(CurrencyContext);
  const isUSD = currency === "USD";

  const ctaHref = isUSD
    ? "https://applications.outskill.com/2021/24476?utm_source=ai_eng_fellowship_usd"
    : "https://applications.outskill.com/2021/24476?utm_source=ai_eng_fellowship_inr";

  const hero = {
    ...engineeringFellowshipHero,
    primary: { ...engineeringFellowshipHero.primary, href: ctaHref },
    secondary: { ...engineeringFellowshipHero.secondary, href: ctaHref },
  };

  const bar = {
    ...engineeringFellowshipStickyBar,
    cta: { ...engineeringFellowshipStickyBar.cta, href: ctaHref },
    mobile: { ...engineeringFellowshipStickyBar.mobile, cta: { ...engineeringFellowshipStickyBar.mobile.cta, href: ctaHref } },
  };

  const pricing = {
    ...engineeringFellowshipPricing,
    fullFee: isUSD ? "$9,995" : engineeringFellowshipPricing.fullFee,
    plansLine: isUSD ? "For the 6-month program" : engineeringFellowshipPricing.plansLine,
    primaryCta: { ...engineeringFellowshipPricing.primaryCta, href: ctaHref },
  };

  return (
    <div className="bg-v4-ink font-fira-sans text-v4-cream">
      <Helmet>
        <title>AI Engineering Fellowship: LLMs &amp; RAG | Outskill</title>
        <meta name="description" content="Fine-tune LLMs, build RAG systems, and deploy production-ready AI in Outskill's 6-month AI Engineering Fellowship, with mentoring and a capstone project." />
        <meta property="og:title" content="AI Engineering Fellowship: LLMs & RAG | Outskill" />
        <meta property="og:description" content="Fine-tune LLMs, build RAG systems, and deploy production-ready AI in Outskill's 6-month AI Engineering Fellowship, with mentoring and a capstone project." />
        <meta property="og:image" content="https://www.outskill.com/og/og-ai-engineering-fellowship.jpg" />
        <meta property="og:url" content="https://www.outskill.com/courses/ai-engineering-fellowship" />
        <link rel="canonical" href="https://www.outskill.com/courses/ai-engineering-fellowship" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Engineering Fellowship: LLMs & RAG | Outskill" />
        <meta name="twitter:description" content="Fine-tune LLMs, build RAG systems, and deploy production-ready AI in Outskill's 6-month AI Engineering Fellowship, with mentoring and a capstone project." />
        <meta name="twitter:image" content="https://www.outskill.com/og/og-ai-engineering-fellowship.jpg" />
      </Helmet>
      <div className="relative">
        <Nav />
        <AcceleratorHero content={hero} />
      </div>
      <WhatCanDo content={engineeringFellowshipWhatCanDo} />
      <WhoItsFor content={engineeringFellowshipWhoItsFor} />
      <Curriculum content={engineeringFellowshipCurriculum} tone="dark" />
      <Acclaimed />
      <MondayMorning />
      {/* Mentor section hidden for now (new v4 pages). Restore: uncomment the imports above and this block.
      <Mentors content={engineeringFellowshipMentors} placeholder="Mentor photo" compact />
      */}
      <Certificate content={engineeringFellowshipCertificate} />
      <Nsdc programName="Gen AI for Tech Professionals - On Demand" />
      <Pricing content={pricing} />
      <B2B />
      <Faq content={engineeringFellowshipFaq} tone="dark" />
      <Footer ref={footerRef} />
      <StickyCta footerRef={footerRef} bar={bar} />
    </div>
  );
}
