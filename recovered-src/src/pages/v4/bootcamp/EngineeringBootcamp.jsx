import { useRef, useMemo, useContext } from "react";
import { Helmet } from "react-helmet";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { Nav } from "../../../components/v4/homepage/Nav";
import { AcceleratorHero } from "../../../components/v4/accelerator/Hero";
import { Curriculum } from "../../../components/v4/curriculum/Curriculum";
import { Footer } from "../../../components/v4/homepage/Footer";
import {
  engineeringBootcampHero,
  engineeringBootcampCurriculum,
  // engineeringBootcampMentors,
  generalistBootcampFaq,
  engineeringBootcampStickyBar,
  engineeringBootcampWhoItsFor,
} from "../../../content/v4/bootcamp";
// import { Mentors } from "../../../components/v4/accelerator/Mentors";
import { Faq } from "../../../components/v4/homepage/Faq";
import { StickyCta } from "../../../components/v4/accelerator/StickyCta";
import { Logos } from "../../../components/v4/homepage/Logos";
import { WhoItsFor } from "../../../components/v4/accelerator/WhoItsFor";
import { MondayMorning } from "../../../components/v4/homepage/MondayMorning";
import { B2B } from "../../../components/v4/homepage/B2B";
import { getBootcampSaturday, formatBootcampSaturday, formatBootcampDate } from "../../../utils/dates";

export default function EngineeringBootcamp() {
  const footerRef = useRef(null);
  const { currency } = useContext(CurrencyContext);
  const isUSD = currency === "USD";
  const startDate = useMemo(() => formatBootcampSaturday(getBootcampSaturday()), []);
  const startDay = useMemo(() => formatBootcampDate(getBootcampSaturday()), []);

  const ctaHref = isUSD
    ? "https://payments.outskill.com/pay/296ea27f-160c-4872-930d-ca34fb4180f6/USD"
    : "https://payments.outskill.com/pay/a71bcc8a-8ac4-4636-be55-f6c70ace98bc/INR";

  const hero = useMemo(() => ({
    ...engineeringBootcampHero,
    primary: { ...engineeringBootcampHero.primary, href: ctaHref },
    secondary: { ...engineeringBootcampHero.secondary, href: ctaHref },
    facts: engineeringBootcampHero.facts.map((f) => {
      if (f.label === "Starts") return { ...f, value: startDay };
      if (f.label === "Start Time") return { ...f, value: isUSD ? "10 AM EST" : "10 AM IST" };
      return f;
    }),
  }), [startDate, startDay, isUSD, ctaHref]);

  const bar = useMemo(() => ({
    ...engineeringBootcampStickyBar,
    starts: `Starts ${startDay} · ${isUSD ? "10 AM EST" : "10 AM IST"}`,
    price: { now: isUSD ? "$999" : "₹9,999" },
    cta: { ...engineeringBootcampStickyBar.cta, href: ctaHref },
    mobile: { ...engineeringBootcampStickyBar.mobile, starts: startDate, cta: { ...engineeringBootcampStickyBar.mobile.cta, href: ctaHref } },
  }), [startDate, startDay, isUSD, ctaHref]);

  const curriculum = isUSD
    ? { ...engineeringBootcampCurriculum, labels: { ...engineeringBootcampCurriculum.labels, timezone: "EST" } }
    : engineeringBootcampCurriculum;

  return (
    <div className="bg-v4-ink font-fira-sans text-v4-cream">
      <Helmet>
        <title>AI Engineering Bootcamp for Developers | Outskill</title>
        <meta name="description" content="Build AI agents, multi-agent pipelines, and RAG systems in Outskill's AI Engineering Bootcamp. Practice AI-assisted coding on hands-on projects." />
        <meta property="og:title" content="AI Engineering Bootcamp for Developers | Outskill" />
        <meta property="og:description" content="Build AI agents, multi-agent pipelines, and RAG systems in Outskill's AI Engineering Bootcamp. Practice AI-assisted coding on hands-on projects." />
        <meta property="og:image" content="https://www.outskill.com/og/og-ai-engineering-bootcamp.jpg" />
        <meta property="og:url" content="https://www.outskill.com/workshops/engineering-ai-bootcamp" />
        <link rel="canonical" href="https://www.outskill.com/workshops/engineering-ai-bootcamp" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Engineering Bootcamp for Developers | Outskill" />
        <meta name="twitter:description" content="Build AI agents, multi-agent pipelines, and RAG systems in Outskill's AI Engineering Bootcamp. Practice AI-assisted coding on hands-on projects." />
        <meta name="twitter:image" content="https://www.outskill.com/og/og-ai-engineering-bootcamp.jpg" />
      </Helmet>
      <div className="relative">
        <Nav />
        <AcceleratorHero content={hero} />
      </div>
      <Logos />
      <WhoItsFor content={engineeringBootcampWhoItsFor} />
      <Curriculum content={curriculum} tone="light" />
      <MondayMorning />
      {/* Mentor section hidden for now (new v4 pages). Restore: uncomment the imports above and this block.
      <Mentors
        content={engineeringBootcampMentors}
        placeholder="Mentor photo"
        compact
        tone="light"
      />
      */}
      <B2B />
      <Faq content={generalistBootcampFaq} />
      <Footer ref={footerRef} />
      <StickyCta footerRef={footerRef} bar={bar} />
    </div>
  );
}
