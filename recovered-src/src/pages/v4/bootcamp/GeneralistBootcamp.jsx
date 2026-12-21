import { useRef, useMemo, useContext } from "react";
import { Helmet } from "react-helmet";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { Nav } from "../../../components/v4/homepage/Nav";
import { AcceleratorHero } from "../../../components/v4/accelerator/Hero";
import { Curriculum } from "../../../components/v4/curriculum/Curriculum";
import { Footer } from "../../../components/v4/homepage/Footer";
import {
  generalistBootcampHero,
  generalistBootcampCurriculum,
  // generalistBootcampMentors,
  generalistBootcampFaq,
  generalistBootcampStickyBar,
  generalistBootcampWhoItsFor,
} from "../../../content/v4/bootcamp";
import { StickyCta } from "../../../components/v4/accelerator/StickyCta";
// import { Mentors } from "../../../components/v4/accelerator/Mentors";
import { Logos } from "../../../components/v4/homepage/Logos";
import { WhoItsFor } from "../../../components/v4/accelerator/WhoItsFor";
import { MondayMorning } from "../../../components/v4/homepage/MondayMorning";
import { B2B } from "../../../components/v4/homepage/B2B";
import { Faq } from "../../../components/v4/homepage/Faq";
import { getBootcampSaturday, formatBootcampSaturday, formatBootcampDate } from "../../../utils/dates";

export default function GeneralistBootcamp() {
  const footerRef = useRef(null);
  const { currency } = useContext(CurrencyContext);
  const isUSD = currency === "USD";
  const startDate = useMemo(() => formatBootcampSaturday(getBootcampSaturday()), []);
  const startDay = useMemo(() => formatBootcampDate(getBootcampSaturday()), []);

  const ctaHref = isUSD
    ? "https://payments.outskill.com/pay/00c0b432-e1a2-4e92-87dc-328923f776f1/USD"
    : "https://payments.outskill.com/pay/f2423142-4aa4-4c01-9b6b-cefa57d06eee/INR";

  const hero = useMemo(
    () => ({
      ...generalistBootcampHero,
      primary: { ...generalistBootcampHero.primary, href: ctaHref },
      secondary: { ...generalistBootcampHero.secondary, href: ctaHref },
      facts: generalistBootcampHero.facts.map((f) => {
        if (f.label === "Starts") return { ...f, value: startDay };
        if (f.label === "Start Time")
          return { ...f, value: isUSD ? "10 AM EST" : "10 AM IST" };
        return f;
      }),
    }),
    [startDate, startDay, isUSD],
  );

  const bar = useMemo(
    () => ({
      ...generalistBootcampStickyBar,
      starts: `Starts ${startDay} · ${isUSD ? "10 AM EST" : "10 AM IST"}`,
      price: { now: isUSD ? "$999" : "₹9,999" },
      mobile: { ...generalistBootcampStickyBar.mobile, starts: startDate },
      cta: { ...generalistBootcampStickyBar.cta, href: ctaHref },
    }),
    [startDate, startDay, isUSD],
  );

  const curriculum = isUSD
    ? {
        ...generalistBootcampCurriculum,
        labels: { ...generalistBootcampCurriculum.labels, timezone: "EST" },
      }
    : generalistBootcampCurriculum;

  return (
    <div className="bg-v4-ink font-fira-sans text-v4-cream">
      <Helmet>
        <title>3-Day Generative AI Bootcamp | Outskill</title>
        <meta name="description" content="Build an AI agent, a custom assistant, a web app, and an AI-generated ad film in Outskill's 3-day Generative AI Bootcamp. Learn by building." />
        <meta property="og:title" content="3-Day Generative AI Bootcamp | Outskill" />
        <meta property="og:description" content="Build an AI agent, a custom assistant, a web app, and an AI-generated ad film in Outskill's 3-day Generative AI Bootcamp. Learn by building." />
        <meta property="og:image" content="https://www.outskill.com/og/og-generative-ai-bootcamp.jpg" />
        <meta property="og:url" content="https://www.outskill.com/workshops/generative-ai-bootcamp" />
        <link rel="canonical" href="https://www.outskill.com/workshops/generative-ai-bootcamp" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="3-Day Generative AI Bootcamp | Outskill" />
        <meta name="twitter:description" content="Build an AI agent, a custom assistant, a web app, and an AI-generated ad film in Outskill's 3-day Generative AI Bootcamp. Learn by building." />
        <meta name="twitter:image" content="https://www.outskill.com/og/og-generative-ai-bootcamp.jpg" />
      </Helmet>
      <div className="relative">
        <Nav />
        <AcceleratorHero content={hero} />
      </div>
      <Logos />
      <WhoItsFor content={generalistBootcampWhoItsFor} />
      <Curriculum content={curriculum} tone="light" />
      <MondayMorning />
      {/* Mentor section hidden for now (new v4 pages). Restore: uncomment the imports above and this block.
      <Mentors
        content={generalistBootcampMentors}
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
