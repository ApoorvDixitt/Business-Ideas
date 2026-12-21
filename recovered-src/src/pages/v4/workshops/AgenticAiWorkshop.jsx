import { useContext, useRef } from "react";
import { Helmet } from "react-helmet";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { toIntl } from "../../../utils/intlTime";
import { Nav } from "../../../components/v4/homepage/Nav";
import { AcceleratorHero } from "../../../components/v4/accelerator/Hero";
import { WhoItsFor } from "../../../components/v4/accelerator/WhoItsFor";
import { Curriculum } from "../../../components/v4/curriculum/Curriculum";
import { MondayMorning } from "../../../components/v4/homepage/MondayMorning";
import { Container } from "../../../components/v4/homepage/shared/Container";
import { LearnSteps } from "../../../components/v4/workshop/LearnSteps";
import { orchestratorStories } from "../../../content/v4/orchestrator";
import { Pricing } from "../../../components/v4/accelerator/Pricing";
import { agenticHero, agenticWhoItsFor, agenticCurriculum, agenticLearn, agenticPricing, agenticWhyFree, agenticFaq } from "../../../content/v4/agenticWorkshop";
import { WhyFree } from "../../../components/v4/workshop/WhyFree";
import { ToolsGrid } from "../../../components/v4/homepage/Tools";
import { agenticTools } from "../../../content/v4/tools";
import { Faq } from "../../../components/v4/homepage/Faq";
import { LeadPopupRoot } from "../../../components/v4/workshop/LeadPopupRoot";
import { Footer } from "../../../components/v4/homepage/Footer";
import { StickyCta } from "../../../components/v4/accelerator/StickyCta";
import "./agentic-ai-workshop.css";

const TITLE = "Agentic AI Workshop: Build Your First AI Agent | Outskill";
const DESC =
  "Learn to build your first AI agent: turn a recurring task into one that follows a brief, uses tools and brings back work you can review.";
const URL = "https://www.outskill.com/workshops/agentic-ai-workshop";
const BAR_TITLE = "Agentic AI Workshop";
const BAR_CTA = { label: "Register for Free", href: "#register" }; 
const bar = {
  title: BAR_TITLE,
  starts: "4 Dec · 7–9 PM IST · ₹499 → Free",
  cta: BAR_CTA,
  mobile: { title: BAR_TITLE, starts: "4 Dec · 7–9 PM IST", cta: BAR_CTA },
  silent: true,
  hideOver: [],
  blurMobile: true,
  blurMobileScale: 2,
  compactMobile: true,
};
const OG_IMAGE = "https://www.outskill.com/og/og-agentic-ai-workshop.jpg";

export default function AgenticAiWorkshop() {
  const { currency } = useContext(CurrencyContext);
  const intl = (c) => (currency === "USD" ? toIntl(c) : c);
  const footerRef = useRef(null);
  return (
    <LeadPopupRoot formId={25236} programId={1426} className="theme-lake bg-white font-fira-sans text-v4-ink">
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
        <AcceleratorHero content={intl(agenticHero)} />
      </div>
      <WhoItsFor content={agenticWhoItsFor} />
      <Curriculum content={agenticCurriculum} />
      <ToolsGrid content={agenticTools} cols={4} baseline />
      <div className="lake-keep">
        <MondayMorning content={orchestratorStories} storiesOnly light />
      </div>
      <section id="learn" aria-labelledby="learn-title" className="bg-v4-ink py-[120px] text-v4-cream mobile:py-20">
        <Container>
          <header className="flex flex-col gap-2" style={{ fontFeatureSettings: '"salt" 1' }}>
            <p className="text-[16px] leading-[160%] tracking-[1.75px] uppercase mobile:text-[12px] mobile:tracking-[1.5px]">{agenticLearn.eyebrow}</p>
            <h2 id="learn-title" className="text-[40px] leading-[120%] font-medium mobile:text-[28px]">{agenticLearn.title}</h2>
          </header>
          <LearnSteps cards={agenticLearn.cards} hues={agenticLearn.hues} />
        </Container>
      </section>
      <Pricing content={intl(agenticPricing)} />
      <WhyFree content={agenticWhyFree} />
      <div className="mobile:[&>section]:py-20!">
        <Faq content={intl(agenticFaq)} />
      </div>
      <Footer ref={footerRef} />
      <StickyCta footerRef={footerRef} bar={intl(bar)} />
    </LeadPopupRoot>
  );
}
