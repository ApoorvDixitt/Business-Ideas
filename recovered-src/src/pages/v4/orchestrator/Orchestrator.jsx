import { useContext, useRef } from "react";
import { Helmet } from "react-helmet";
import "../../../components/v4/orchestrator/rhythm.css";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { toUsdFee } from "../../../utils/intlTime";
import { Nav } from "../../../components/v4/homepage/Nav";
import { AcceleratorHero } from "../../../components/v4/accelerator/Hero";
import { TasksOutcomes } from "../../../components/v4/orchestrator/TasksOutcomes";
import { WhoItsFor } from "../../../components/v4/accelerator/WhoItsFor";
import { Framework } from "../../../components/v4/orchestrator/Framework";
import { Curriculum } from "../../../components/v4/curriculum/Curriculum";
import { Certificate } from "../../../components/v4/accelerator/Certificate";
import { Nsdc } from "../../../components/v4/accelerator/Nsdc";
import { Pricing } from "../../../components/v4/accelerator/Pricing";
import { Faq } from "../../../components/v4/homepage/Faq";
import { WhyNow } from "../../../components/v4/orchestrator/WhyNow";
import { B2B } from "../../../components/v4/homepage/B2B";
import { MondayMorning } from "../../../components/v4/homepage/MondayMorning";
import { usePageMotion } from "../../../components/v4/orchestrator/usePageMotion";
import { Footer } from "../../../components/v4/homepage/Footer";
import { StickyCta } from "../../../components/v4/accelerator/StickyCta";
import { Acclaimed } from "../../../components/v4/homepage/Acclaimed";
import { orchestratorHero, orchestratorWhyNow, orchestratorTasksOutcomes, orchestratorWhoItsFor, orchestratorFramework, orchestratorCurriculum, orchestratorCurriculumIntl, orchestratorCertificate, orchestratorNsdc, orchestratorPricing, orchestratorFaq, orchestratorStories } from "../../../content/v4/orchestrator";

const TITLE = "AI Orchestrator Program | Outskill";
const DESC =
  "Stop doing tasks with AI. Start running it. Build AI assistants, automations, apps and agents that do real work for you. No coding needed.";
const URL = "https://www.outskill.com/courses/ai-orchestrator-program";

const PAY_INR = "https://payments.outskill.com/pay/188b3ac8-c94b-4862-a1bb-21e1c55a7515/INR"; // India
const PAY_USD = "https://payments.outskill.com/pay/b2dcac65-2068-411a-9382-08f075b1eef4/USD"; // International

export default function Orchestrator() {
  const footerRef = useRef(null);
  const rootRef = useRef(null);
  usePageMotion(rootRef);
  const { currency } = useContext(CurrencyContext);
  const usd = currency === "USD";
  const intl = (c) => (usd ? toUsdFee(c) : c);
  const payHref = currency === "USD" ? PAY_USD : PAY_INR;
  const hero = { ...orchestratorHero, primary: { ...orchestratorHero.primary, href: payHref } };
  const pricing = { ...orchestratorPricing, primaryCta: { ...orchestratorPricing.primaryCta, href: payHref } };
  const barTitle = "AI Orchestrator Program";
  const barStarts = "Next cohort 12 Dec · ₹49,999";
  const barCta = { label: "Apply now", href: payHref };
  const bar = {
    title: barTitle,
    starts: barStarts,
    cta: barCta,
    mobile: { title: barTitle, starts: barStarts, cta: barCta },
    silent: true,
    hideOver: [], // keep the bar up over the curriculum
  };
  return (
    <div ref={rootRef} className="orch-rhythm bg-v4-ink font-fira-sans text-v4-cream">
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:image" content="https://www.outskill.com/og/og-ai-orchestrator-program.jpg" />
        <meta name="twitter:image" content="https://www.outskill.com/og/og-ai-orchestrator-program.jpg" />
        <meta property="og:url" content={URL} />
        <link rel="canonical" href={URL} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />
      </Helmet>
      <div className="relative">
        <Nav />
        <AcceleratorHero content={hero} />
      </div>
      <WhyNow content={orchestratorWhyNow} />
      <TasksOutcomes content={orchestratorTasksOutcomes} />
      <WhoItsFor content={orchestratorWhoItsFor} />
      <Framework content={orchestratorFramework} />
      <Curriculum content={currency === "USD" ? orchestratorCurriculumIntl : orchestratorCurriculum} tone="dark" />
      <Acclaimed />
      <MondayMorning content={orchestratorStories} />
      <Certificate content={orchestratorCertificate} />
      <Nsdc content={orchestratorNsdc} />
      <Pricing content={intl(pricing)} />
      <B2B />
      <Faq content={intl(orchestratorFaq)} tone="dark" />
      <Footer ref={footerRef} />
      <StickyCta footerRef={footerRef} bar={intl(bar)} />
    </div>
  );
}
