import { Suspense, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import LoadingFallback from "./components/LoadingFallback";
import { lazyWithRetry as lazy } from "./utils/lazyWithRetry";
import NotFound from "./pages/NotFound";

// Lazy-loaded pages (loaded only when route is visited)
const TermsPage = lazy(() => import("./pages/Policy/TermsPage"));
const PrivacyPage = lazy(() => import("./pages/Policy/PrivacyPage"));
const Accelerator = lazy(() => import("./pages/SelfPaced/Accelerator"));
const EngAccelerator = lazy(() => import("./pages/SelfPaced/EngAccelerator"));
const Tools = lazy(() => import("./pages/SelfPaced/Tools"));
const MasterMind = lazy(() => import("./pages/Workshops/MasterMind"));
const ThreeDayBootcamp = lazy(
  () => import("./pages/Workshops/ThreeDayBootcamp"),
);
const EnginnerWorkshop = lazy(
  () => import("./pages/Workshops/EnginnerWorkshop"),
);
const Bootcamp = lazy(() => import("./pages/Workshops/Bootcamp"));
const RefundPage = lazy(() => import("./pages/Policy/RefundPage"));
const TransparencyPage = lazy(() => import("./pages/Policy/TransparencyPage"));
const Generalist = lazy(() => import("./pages/Fellowship/Generalist"));
const Engineer = lazy(() => import("./pages/Fellowship/Engineer"));
const Alumni = lazy(() => import("./pages/Resource/AlumniPage"));
const Partnerships = lazy(() => import("./pages/Resource/Partnerships"));
const ContactPage = lazy(() => import("./pages/Policy/ContactPage"));
const EngineerWorkshopNew = lazy(() => import("./pages/EngineerWorkshopNew"));
const EngineerWorkshopV3 = lazy(() => import("./pages/EngineerWorkshopV3"));
const Certificate = lazy(() => import("./pages/New/Certificate"));
const Home = lazy(() => import("./pages/New/HomePage"));
const Referral = lazy(() => import("./pages/Resource/ReferralPage"));
const Cohort = lazy(() => import("./pages/Resource/CohortPage"));
const AccReferral = lazy(() => import("./pages/Resource/AccReferral"));
const GeneralistInfl = lazy(
  () => import("./pages/Fellowship/Influencer/GeneralistInfl"),
);
const Credcertificate = lazy(() => import("./pages/New/Credcertificate"));
const MasterMindRef = lazy(() => import("./pages/Workshops/MasterMindRef"));
const MasterMindB2b = lazy(() => import("./pages/Workshops/MasterMindB2b"));
const Certificateeng = lazy(() => import("./pages/New/Certificateeng"));
const AI = lazy(() => import("./pages/Resource/AI"));
const Hotstar = lazy(() => import("./pages/Hotstar/Hotstar"));
const BusinessPage = lazy(() => import("./pages/New/BusinessPage"));
const HomepageV4 = lazy(() => import("./pages/v4/Homepage"));

import { useDispatch } from "react-redux";
import { initAnalytics, trackPostHogPageView } from "./utils/analytics";
import { useUTMPreservation } from "./hooks/useUTMPreservation";
import { useSiteMediumTagging } from "./hooks/useSiteMediumTagging";
import { VARIANT_DEPENDENT_PATHS, equivalentPathFor, getVariant, siteVersionForPath } from "./utils/variant";
import { useVariant } from "./hooks/useVariant";
import { detectCountry } from "./store/slices/countrySlice";
import CurrencyProvider from "./context/CurrencyProvider";
import { Helmet, HelmetProvider } from "react-helmet-async";
import B2Bpage from "./pages/New/B2Bpage";
// import GeneralistAccelerator from "./pages/v4/accelerator/GeneralistAccelerator";
// import EngineeringAccelerator from "./pages/v4/accelerator/EngineeringAccelerator";
import GeneralistFellowshipV4 from "./pages/v4/Fellowship/GeneralistFellowship";
import EngineeringFellowshipV4 from "./pages/v4/Fellowship/EngineeringFellowship";
import GeneralistBootcampV4 from "./pages/v4/bootcamp/GeneralistBootcamp";
import EngineeringBootcampV4 from "./pages/v4/bootcamp/EngineeringBootcamp";
// import FourteenDayBootcampV4 from "./pages/v4/bootcamp/FourteenDayBootcamp";
import Orchestrator from "./pages/v4/orchestrator/Orchestrator";
import ClaudeWorkshop from "./pages/v4/workshops/ClaudeWorkshop";
import AgenticAiWorkshop from "./pages/v4/workshops/AgenticAiWorkshop";
import CreatorPartnership from "./pages/v4/business/CreatorPartnership";
import B2BNew from "./pages/v4/business/B2BNew";
import People from "./pages/v4/business/People";
import Careers from "./pages/v4/business/Careers";
// import ToolsDeepdive from "./pages/v4/bootcamp/ToolsDeepdive";
import WisprFlow from "./pages/WisprFlow";

// ✅ Additional lazy-loaded pages
const EngineerFellowship = lazy(
  () => import("./pages/Fellowship/EngineerFellowship"),
);
const SoloIndex = lazy(() => import("./pages/SoloIndex"));
const SoloDesk = lazy(() => import("./pages/SoloDesk"));
const GeneralistFellowship = lazy(
  () => import("./pages/Fellowship/GeneralistFellowship"),
);

// Keeps campaign / variant pages out of search results while still following their links
function NoIndex({ children }) {
  return (
    <>
      <Helmet>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      {children}
    </>
  );
}

NoIndex.propTypes = {
  children: PropTypes.node.isRequired,
};

// Old-site pages that should be indexed get a canonical pointing at themselves
// (clean path, no query string). New-site pages set their own in their Helmet.
const OLD_SITE_CANONICAL_PATHS = new Set([
  "/ai-accelerator",
  "/engineering-accelerator",
  "/6-month-ai-generalist-fellowship",
  "/6-month-ai-engineering",
  "/6-month-ai-engineering-fellowship",
  "/ai-generalist-bootcamp",
  "/ai-tools-deepdive",
  "/3-day-generative-ai-bootcamp",
  "/2-day-ai-mastermind",
  "/2-day-ai-engineering-mastermind",
  "/b2b",
]);

function OldSiteCanonical() {
  const { pathname } = useLocation();
  if (!OLD_SITE_CANONICAL_PATHS.has(pathname)) return null;
  return (
    <Helmet>
      <link rel="canonical" href={`https://www.outskill.com${pathname}`} />
    </Helmet>
  );
}

// Decides which site a visitor sees. The cookie (or, for a first-time visitor, PostHog's
// experiment) says old (A) or new (B):
//  - shared pages (policies, contact, campaigns, ...) show for everyone straight away;
//  - a page of the visitor's own site shows;
//  - a page of the other site shows the 404 page if they already had a cookie, or sends a
//    first-time visitor to the equivalent page of their site;
//  - "/" and "/creator-partnerships" show the old or new page by the visitor's site;
//  - "/home" (an old address of the new homepage) goes to "/".
// The pageview is sent here, once a real page (or the 404) is shown.
function VariantGate({ children }) {
  const { pathname, search, hash } = useLocation();
  const variant = useVariant();
  const hadCookieOnLoad = useRef(getVariant()).current !== null;
  const site = siteVersionForPath(pathname);

  const needsVariant = site !== "shared" || VARIANT_DEPENDENT_PATHS.has(pathname);

  let view = "show";
  let redirectTo = null;
  if (pathname === "/home") {
    view = "redirect";
    redirectTo = "/";
  } else if (needsVariant && !variant) view = "loading";
  else if (site !== "shared" && site !== (variant === "A" ? "old" : "new")) {
    if (hadCookieOnLoad) view = "notfound";
    else {
      view = "redirect";
      redirectTo = equivalentPathFor(pathname, variant);
    }
  }

  useEffect(() => {
    if (view === "show" || view === "notfound") trackPostHogPageView().catch(() => {});
  }, [view, pathname]);

  if (view === "loading") return <LoadingFallback />;
  if (view === "redirect") return <Navigate to={`${redirectTo}${search}${hash}`} replace />;
  if (view === "notfound") return <NotFound />;
  return children;
}

VariantGate.propTypes = {
  children: PropTypes.node.isRequired,
};

// Same route, different page per site: version B sees `next`, everyone else sees `old`.
function ByVariant({ old, next }) {
  const variant = useVariant();
  if (!variant) return <LoadingFallback />;
  return variant === "B" ? next : old;
}

ByVariant.propTypes = {
  old: PropTypes.node.isRequired,
  next: PropTypes.node.isRequired,
};

// ✅ Main App Component
const OLD_TO_NEW = [
  ["/3-day-ai-engineering-bootcamp", "/workshops/engineering-ai-bootcamp"],
  ["/about-us", "/about"],
];

function RedirectKeepQuery({ to }) {
  const { search, hash } = useLocation();
  return <Navigate to={`${to}${search}${hash}`} replace />;
}

RedirectKeepQuery.propTypes = {
  to: PropTypes.string.isRequired,
};

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // Defer ALL non-critical operations significantly to remove from critical path
    // Critical path is typically 0-1000ms, so we delay beyond that

    // Defer analytics initialization significantly to avoid critical path
    // Wait for page to be fully loaded and idle before initializing
    const loadAnalytics = () => {
      if (window.requestIdleCallback) {
        window.requestIdleCallback(
          () => {
            setTimeout(() => {
              initAnalytics();
            }, 2000); // Delay 2 seconds after idle to ensure out of critical path
          },
          { timeout: 3000 },
        );
      } else {
        // Fallback: delay significantly after mount
        setTimeout(() => {
          initAnalytics();
        }, 3000);
      }
    };

    // Wait for page to be fully loaded before scheduling analytics
    if (document.readyState === "complete") {
      loadAnalytics();
    } else {
      window.addEventListener("load", loadAnalytics, { once: true });
    }

    // Defer country detection significantly to avoid critical path
    // Delay significantly to ensure ipapi.co call doesn't block critical path
    const loadCountryDetection = () => {
      if (window.requestIdleCallback) {
        window.requestIdleCallback(
          () => {
            setTimeout(() => {
              dispatch(detectCountry());
            }, 4000); // Delay 4 seconds after idle to ensure out of critical path
          },
          { timeout: 5000 },
        );
      } else {
        // Fallback: delay significantly after mount
        setTimeout(() => {
          dispatch(detectCountry());
        }, 5000);
      }
    };

    // Wait for page to be fully loaded + additional delay before scheduling country detection
    if (document.readyState === "complete") {
      setTimeout(loadCountryDetection, 1000); // Additional 1 second delay
    } else {
      window.addEventListener(
        "load",
        () => {
          setTimeout(loadCountryDetection, 1000); // Additional 1 second delay after load
        },
        { once: true },
      );
    }
  }, [dispatch]);

  // Preserve UTM parameters across all internal navigation
  useUTMPreservation();

  // Tag shared form/payment links with utm_medium=old_… / new_…
  useSiteMediumTagging();

  return (
    <HelmetProvider>
      <CurrencyProvider>
        <Router>
          <OldSiteCanonical />
          <VariantGate>
          <Suspense fallback={<LoadingFallback />}>
            <main id="main-content">
              <Routes>
                <Route path="/terms-and-conditions" element={<TermsPage />} />
                <Route path="/privacy-policy" element={<PrivacyPage />} />
                <Route path="/refund-policy" element={<RefundPage />} />
                <Route path="/transparency-policy" element={<TransparencyPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/mastermind-ind" element={<NoIndex><MasterMind /></NoIndex>} />
                <Route path="/mastermind-usd" element={<NoIndex><MasterMind /></NoIndex>} />
                <Route path="/mastermind-dark-uk" element={<NoIndex><MasterMind /></NoIndex>} />
                <Route
                  path="/engineer-workshop-v2"
                  element={<NoIndex><EngineerWorkshopNew /></NoIndex>}
                />
                <Route
                  path="/engineer-workshop-v3"
                  element={<NoIndex><EngineerWorkshopV3 /></NoIndex>}
                />
                <Route
                  path="/engineer-workshop-v4"
                  element={<NoIndex><EngineerWorkshopV3 /></NoIndex>}
                />
                <Route
                  path="/engineer-workshop-v5"
                  element={<NoIndex><EngineerWorkshopV3 /></NoIndex>}
                />
                <Route
                  path="/engineer-workshop-gpay"
                  element={<NoIndex><EngineerWorkshopV3 /></NoIndex>}
                />
                <Route
                  path="/engineer-workshop-zomato"
                  element={<NoIndex><EngineerWorkshopV3 /></NoIndex>}
                />
                <Route
                  path="/engineer-workshop-swiggy"
                  element={<NoIndex><EngineerWorkshopV3 /></NoIndex>}
                />
                <Route
                  path="/engineer-workshop-zepto"
                  element={<NoIndex><EngineerWorkshopV3 /></NoIndex>}
                />
                <Route
                  path="/engineer-workshop-blinkit"
                  element={<NoIndex><EngineerWorkshopV3 /></NoIndex>}
                />
                <Route
                  path="/engineer-workshop-usa"
                  element={<NoIndex><EngineerWorkshopV3 /></NoIndex>}
                />
                <Route
                  path="/engineer-workshop-uk"
                  element={<NoIndex><EngineerWorkshopV3 /></NoIndex>}
                />
                <Route
                  path="/engineer-workshop-quora"
                  element={<NoIndex><EngineerWorkshopV3 /></NoIndex>}
                />
                {/* NEW */}
              
                <Route
                  path="/6-month-ai-generalist-fellowship"
                  element={<Generalist />}
                />
                <Route path="/6-month-ai-engineering" element={<Engineer />} />
                <Route
                  path="/6-month-ai-engineering-fellowship"
                  element={<EngineerFellowship />}
                />
                <Route
                  path="/6-month-ai-generalist-fellowship-v2"
                  element={<NoIndex><GeneralistFellowship /></NoIndex>}
                />
                <Route path="/certificate" element={<Certificate />} />
                <Route
                  path="/moneycontrol-certificate"
                  element={<Certificate />}
                />
                <Route path="/ai-generalist-bootcamp" element={<Bootcamp />} />
                <Route path="/ai-accelerator" element={<Accelerator />} />
                <Route
                  path="/engineering-accelerator"
                  element={<EngAccelerator />}
                />
                <Route path="/ai-tools-deepdive" element={<Tools />} />
                <Route
                  path="/ai-generalist-review-alumni"
                  element={<Alumni />}
                />
                <Route path="/aigf-referral" element={<NoIndex><Referral /></NoIndex>} />
                <Route path="/acc-referral" element={<NoIndex><AccReferral /></NoIndex>} />
                <Route path="/cohort" element={<Cohort />} />
                <Route path="/2-day-ai-mastermind" element={<MasterMind />} />
                <Route
                  path="/3-day-generative-ai-bootcamp"
                  element={<ThreeDayBootcamp />}
                />
                <Route
                  path="/2-day-ai-engineering-mastermind"
                  element={<EnginnerWorkshop />}
                />
                <Route
                  path="/6-month-ai-generalist-fellowship-infl-v3"
                  element={<NoIndex><GeneralistInfl /></NoIndex>}
                />
                <Route path="/cred-certificate" element={<Credcertificate />} />
                <Route
                  path="/mastermind-referral"
                  element={<NoIndex><MasterMindRef /></NoIndex>}
                />
                <Route
                  path="/mastermind-referral-v2-utk"
                  element={<NoIndex><MasterMindB2b /></NoIndex>}
                />
                <Route path="/certificate-eng" element={<Certificateeng />} />
                <Route path="/ai" element={<NoIndex><AI /></NoIndex>} />
                {/* Hotstar Campaign Page */}
                <Route path="/cricket" element={<NoIndex><Hotstar /></NoIndex>} />
                <Route path="/business" element={<NoIndex><BusinessPage /></NoIndex>} />\
                <Route path="/b2b" element={<B2Bpage />} />
                <Route path="/contact-us" element={<ContactPage />} />

                {/* New Website Pages */}
                  <Route path="/" element={<ByVariant old={<Home />} next={<HomepageV4 />} />} />
                {/* <Route path="/courses/ai-generalist-accelerator" element={<GeneralistAccelerator />} /> */}
                {/* <Route path="/courses/ai-engineering-accelerator" element={<EngineeringAccelerator />} /> */}
                <Route path="/courses/ai-generalist-fellowship" element={<GeneralistFellowshipV4 />} />
                <Route path="/courses/ai-engineering-fellowship" element={<EngineeringFellowshipV4 />} />
                {/* <Route path="/courses/ai-generalist-bootcamp" element={<FourteenDayBootcampV4 />} /> */}
                <Route path="/courses/ai-orchestrator-program" element={<Orchestrator />} />
                {/* <Route path="/courses/ai-tools-mastery" element={<ToolsDeepdive />} /> */}
                <Route path="/workshops/claude-workshop" element={<ClaudeWorkshop />} />
                <Route path="/workshops/agentic-ai-workshop" element={<AgenticAiWorkshop />} />
                <Route path="/workshops/generative-ai-bootcamp" element={<GeneralistBootcampV4 />} />
                <Route path="/workshops/engineering-ai-bootcamp" element={<EngineeringBootcampV4 />} />
                <Route path="/for-business" element={<B2BNew />} />
                {/* Always the new B2B page, for every visitor (no A/B check). Not indexed. */}
                <Route path="/business-v2" element={<NoIndex><B2BNew /></NoIndex>} />
                {/* Solo Index: the same page for every visitor (no A/B split) */}
                <Route path="/soloindex" element={<SoloIndex />} />
                <Route path="/soloindex/desk" element={<NoIndex><SoloDesk /></NoIndex>} />
                <Route path="/about" element={<People />} />
                <Route path="/creator-partnerships" element={<ByVariant old={<Partnerships />} next={<CreatorPartnership />} />} />
                <Route path="/careers" element={<Careers />} />

                {/* Old URLs with no old-site page -> new URLs (UTMs and other query params are kept) */}
                {OLD_TO_NEW.map(([from, to]) => (
                  <Route key={from} path={from} element={<RedirectKeepQuery to={to} />} />
                ))}
                <Route path="/wisprflow" element={<NoIndex><WisprFlow /></NoIndex>} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
          </Suspense>
          </VariantGate>
        </Router>
      </CurrencyProvider>
    </HelmetProvider>
  );
};

export default App;
