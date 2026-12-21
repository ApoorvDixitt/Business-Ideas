import { useContext, useRef } from "react";
import { Helmet } from "react-helmet";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { toIntl } from "../../../utils/intlTime";
import { Nav } from "../../../components/v4/homepage/Nav";
import { AcceleratorHero } from "../../../components/v4/accelerator/Hero";
import { Included } from "../../../components/v4/workshop/Included";
import { WhoItsFor } from "../../../components/v4/accelerator/WhoItsFor";
import { Curriculum } from "../../../components/v4/curriculum/Curriculum";
import { MondayMorning } from "../../../components/v4/homepage/MondayMorning";
import { Pricing } from "../../../components/v4/accelerator/Pricing";
import { Faq } from "../../../components/v4/homepage/Faq";
import { LeadPopupRoot } from "../../../components/v4/workshop/LeadPopupRoot";
import { Footer } from "../../../components/v4/homepage/Footer";
import { StickyCta } from "../../../components/v4/accelerator/StickyCta";
import { Bonuses } from "../../../components/v4/workshop/Bonuses";
import { WhyFree } from "../../../components/v4/workshop/WhyFree";
import { orchestratorStories } from "../../../content/v4/orchestrator";
import {
  claudeWorkshopHero,
  claudeWorkshopWhoItsFor,
  claudeWorkshopIncluded,
  claudeWorkshopCurriculum,
  claudeWorkshopBonuses,
  claudeWorkshopPricing,
  claudeWorkshopWhyFree,
  claudeWorkshopFaq,
} from "../../../content/v4/claudeWorkshop";
import "./claude-workshop.css";

const TITLE = "Claude Workshop | Outskill";
const DESC =
  "A free 2-hour Claude Workshop. Master practical AI skills you can use right away to work faster, smarter and better, even if you're new to AI.";
const URL = "https://www.outskill.com/workshops/claude-workshop";
const OG_IMAGE = "https://www.outskill.com/og/og-claude-workshop.jpg";

// Sticky bar: "Claude Workshop · 2 Dec · 7–9 PM IST · ₹499 → Free" + "Register for Free".
const barTitle = "Claude Workshop";
const barStarts = "2 Dec · 7–9 PM IST · ₹499 → Free";
const barCta = { label: "Register for Free", href: "#register" }; 
const bar = {
  title: barTitle,
  starts: barStarts,
  cta: barCta,
  mobile: { title: barTitle, starts: "2 Dec · 7–9 PM IST", cta: barCta },
  blurMobile: true,
  blurMobileScale: 2,
  compactMobile: true,
  silent: true,
  hideOver: [], // keep the bar up over the curriculum
};

export default function ClaudeWorkshop() {
  const { currency } = useContext(CurrencyContext);
  const intl = (c) => (currency === "USD" ? toIntl(c) : c);
  const footerRef = useRef(null);
  return (
    <LeadPopupRoot formId={25235} programId={1426} className="theme-forest bg-white font-fira-sans text-v4-ink">
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <meta property="og:url" content={URL} />
        <link rel="canonical" href={URL} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />
      </Helmet>
      <div className="relative">
        <Nav />
        <AcceleratorHero content={intl(claudeWorkshopHero)} />
      </div>
      <WhoItsFor content={claudeWorkshopWhoItsFor} />
      <Included content={claudeWorkshopIncluded} />
      <Curriculum content={claudeWorkshopCurriculum} />
      <div className="forest-keep">
        <MondayMorning content={orchestratorStories} storiesOnly light />
      </div>
      <Bonuses content={claudeWorkshopBonuses} />
      <Pricing content={intl(claudeWorkshopPricing)} />
      <WhyFree content={claudeWorkshopWhyFree} />
      <div className="mobile:[&>section]:py-20!">
        <Faq content={intl(claudeWorkshopFaq)} />
      </div>
      <Footer ref={footerRef} />
      <StickyCta footerRef={footerRef} bar={intl(bar)} />
    </LeadPopupRoot>
  );
}
