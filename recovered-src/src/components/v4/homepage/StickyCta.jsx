import { useContext, useEffect, useState } from "react";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { stickyCta } from "../../../content/v4/stickyCta";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { useTrack } from "../../../hooks/useTrack";
import { Container } from "./shared/Container";
import { LeadButton } from "./shared/LeadButton";

const ENG_TITLE = "Gen AI Training";

// True once the element with this id has scrolled up past the top of the screen.
// An element still below the fold (short phones) does not count, so the bar never shows on the first screen.
function useScrolledPast(id) {
  const [passed, setPassed] = useState(false);
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setPassed(!entry.isIntersecting && entry.boundingClientRect.bottom < 0));
    io.observe(el);
    return () => io.disconnect();
  }, [id]);
  return passed;
}

function BarDesktop({ startTime, priceWas, title }) {
  return (
    <div className="absolute inset-y-0 -inset-x-5 flex items-center">
      <Container className="flex h-full items-center justify-between">
        <div className="flex flex-col gap-[5px]">
          <p className="text-[24px] leading-[130%] font-medium tracking-[0.084px] whitespace-nowrap text-white font-fira-sans">
            {title}
          </p>
          <p className="text-[16px] leading-[120%] text-white/[.52] tabular-nums font-fira-sans">
            {stickyCta.starts(stickyCta.startDate, startTime)}
          </p>
        </div>
        <div className="flex items-center gap-[22px]">
          <LeadButton className="!h-[46px] !w-[251px] !text-[16px] !leading-none font-fira-sans">
            {stickyCta.cta.label}
          </LeadButton>
          <p className="flex w-[150px] items-baseline justify-end gap-2 whitespace-nowrap tabular-nums font-fira-sans">
            <span className="sr-only">{stickyCta.price.wasLabel}</span>
            <s className="text-[16px] leading-[120%] text-white/[.52]">{priceWas}</s>
            <span aria-hidden="true" className="text-[16px] leading-[120%] text-white/[.52]">→</span>
            <span className="text-[24px] leading-[130%] font-medium text-white">{stickyCta.price.now}</span>
          </p>
        </div>
      </Container>
    </div>
  );
}

function BarMobile({ startTime, title }) {
  const m = stickyCta.mobile;
  return (
    <div className="-mx-[10px]">
      <Container className="flex min-h-[57px] flex-wrap items-center gap-x-4 gap-y-3 py-2 font-fira-sans">
        <div className="flex grow-[999] items-center justify-between gap-3">
          <p className="text-[15px] leading-[130%] font-medium tracking-[0.0035em] whitespace-nowrap text-white">{title}</p>
          <p className="text-[12px] leading-[120%] whitespace-nowrap text-white/60 tabular-nums">
            {m.starts(stickyCta.startDate, startTime)}
          </p>
        </div>
        <LeadButton className="!h-8 grow !px-5 !text-[12px] !leading-[100%]">
          {m.cta.label}
        </LeadButton>
      </Container>
    </div>
  );
}

export function StickyCta({ footerRef, curriculumRef }) {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const { currency } = useContext(CurrencyContext);
  const { track } = useTrack();
  const isUSD = currency === "USD";
  const isEng = track === "eng";
  const title = isEng ? ENG_TITLE : stickyCta.title;
  const mobileTitle = isEng ? ENG_TITLE : stickyCta.mobile.title;
  const startTime = isUSD ? "11 AM EST" : stickyCta.startTime;
  const priceWas = isUSD ? "$1,499" : stickyCta.price.was;
  // The bar slides in once the hero CTA has scrolled up off the screen (never while it is below the fold).
  const heroCtaPassed = useScrolledPast("v4-hero-cta");
  const [curriculumInView, setCurriculumInView] = useState(false);
  const [footerInView, setFooterInView] = useState(false);

  useEffect(() => {
    const el = curriculumRef?.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setCurriculumInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [curriculumRef]);

  useEffect(() => {
    const el = footerRef?.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [footerRef]);

  const shown = heroCtaPassed && !curriculumInView && !footerInView;

  const outerTransition = reducedMotion
    ? "transition-opacity duration-[200ms]"
    : "transition-[opacity] duration-[300ms] [transition-timing-function:cubic-bezier(0.23,1,0.32,1)]";

  const innerTransition = reducedMotion
    ? ""
    : "transition-transform duration-[300ms] [transition-timing-function:cubic-bezier(0.23,1,0.32,1)]";

  const slide = reducedMotion
    ? ""
    : shown
      ? "translate-y-0"
      : "translate-y-[calc(100%+20px)] mobile:translate-y-[calc(100%+18px+env(safe-area-inset-bottom))]";

  return (
    <div
      inert={!shown ? "" : undefined}
      aria-hidden={!shown}
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[196px] mobile:h-[calc(196px+env(safe-area-inset-bottom))] ${outerTransition} ${shown ? "opacity-100" : "opacity-0"}`}
    >
      {/* Scrim: blurs + darkens behind the bar, fades upward. Mobile drops blur. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,9,10,.1),rgba(8,9,10,.5))] [mask-image:linear-gradient(to_bottom,transparent,#000_60%)] backdrop-blur-[32px] mobile:backdrop-blur-none"
      />
      <aside
        aria-label={isMobile ? mobileTitle : title}
        className={`pointer-events-auto absolute inset-x-5 bottom-5 h-[100px] overflow-clip rounded-[12px] border border-white/20 bg-[rgba(18,18,18,.8)] backdrop-blur-[12px] mobile:inset-x-[10px] mobile:bottom-[calc(18px+env(safe-area-inset-bottom))] mobile:h-auto mobile:border-0 mobile:bg-[rgba(18,18,18,.7)] mobile:backdrop-blur-[7px] ${innerTransition} ${slide}`}
      >
        {isMobile ? <BarMobile startTime={startTime} title={mobileTitle} /> : <BarDesktop startTime={startTime} priceWas={priceWas} title={title} />}
      </aside>
    </div>
  );
}
