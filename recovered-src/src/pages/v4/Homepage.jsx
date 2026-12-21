import { lazy, Suspense, useRef } from "react";
import { Helmet } from "react-helmet";
import { TrackProvider } from "../../hooks/useTrack";
import { Nav } from "../../components/v4/homepage/Nav";
import { Hero } from "../../components/v4/homepage/Hero";
import { Logos } from "../../components/v4/homepage/Logos";
import { Program } from "../../components/v4/homepage/Program";
import { WhoItsFor } from "../../components/v4/homepage/WhoItsFor";
import { StickyCta } from "../../components/v4/homepage/StickyCta";

const Curriculum    = lazy(() => import("../../components/v4/homepage/Curriculum").then(m => ({ default: m.Curriculum })));
const Tools         = lazy(() => import("../../components/v4/homepage/Tools").then(m => ({ default: m.Tools })));
const Acclaimed     = lazy(() => import("../../components/v4/homepage/Acclaimed").then(m => ({ default: m.Acclaimed })));
const Advanced      = lazy(() => import("../../components/v4/homepage/Advanced").then(m => ({ default: m.Advanced })));
const MondayMorning = lazy(() => import("../../components/v4/homepage/MondayMorning").then(m => ({ default: m.MondayMorning })));
// const Mentors       = lazy(() => import("../../components/v4/homepage/Mentors").then(m => ({ default: m.Mentors })));
const B2B           = lazy(() => import("../../components/v4/homepage/B2B").then(m => ({ default: m.B2B })));
const Faq           = lazy(() => import("../../components/v4/homepage/Faq").then(m => ({ default: m.Faq })));
const Footer        = lazy(() => import("../../components/v4/homepage/Footer").then(m => ({ default: m.Footer })));

export default function HomepageV4() {
  const footerRef = useRef(null);
  const curriculumRef = useRef(null);
  return (
    <TrackProvider>
      <Helmet>
        <title>Outskill | Practical AI Courses &amp; Training</title>
        <meta name="description" content="Learn to build AI apps, agents, and automations with Outskill. Explore hands-on workshops, bootcamps, and fellowships for professionals and developers." />
        <meta property="og:title" content="Outskill | Practical AI Courses & Training" />
        <meta property="og:description" content="Learn to build AI apps, agents, and automations with Outskill. Explore hands-on workshops, bootcamps, and fellowships for professionals and developers." />
        <meta property="og:image" content="https://www.outskill.com/og/og-home.jpg" />
        <meta property="og:url" content="https://www.outskill.com/" />
        <link rel="canonical" href="https://www.outskill.com/" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Outskill | Practical AI Courses & Training" />
        <meta name="twitter:description" content="Learn to build AI apps, agents, and automations with Outskill. Explore hands-on workshops, bootcamps, and fellowships for professionals and developers." />
        <meta name="twitter:image" content="https://www.outskill.com/og/og-home.jpg" />
      </Helmet>
    <div className="relative overflow-x-clip bg-v4-ink">
      <Nav />
      <Hero />
      <Logos />
      <Program />
      <WhoItsFor />
      <Suspense fallback={null}>
        <div ref={curriculumRef}><Curriculum /></div>
        <Tools />
        <Acclaimed />
        <Advanced />
        <MondayMorning />
        {/* Mentor section hidden for now (new v4 pages). Restore: uncomment the imports above and this block.
        <Mentors />
        */}
        <B2B />
        <Faq />
        <Footer ref={footerRef} />
      </Suspense>
      <StickyCta footerRef={footerRef} curriculumRef={curriculumRef} />
    </div>
    </TrackProvider>
  );
}
