import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { CtaLink } from "../shared/CtaLink";
import { useTimezoneText } from "../../../hooks/useTimezoneText";

function useInView(target, key) {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = target();
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [target, key]);
  return inView;
}

const heroCta = () => document.getElementById("hero-cta");

function BarDesktop({ bar }) {
  return (
    <div className="absolute inset-y-0 -inset-x-5 flex items-center">
      <div className="mx-auto w-full max-w-[1440px] grid grid-cols-12 gap-x-[36px] px-[36px] flex h-full items-center justify-between">
        <div className="col-start-2 col-end-12 min-w-0 flex w-full items-center justify-between">
          <div className="flex flex-col gap-[5px]">
            <p className="text-[24px] leading-[130%] font-medium tracking-[0.084px] whitespace-nowrap text-white">{bar.title}</p>
            <p className="text-[16px] leading-[120%] text-white/[.52] tabular-nums">{bar.starts}</p>
          </div>
          <div className="flex items-center gap-[22px]">
            <CtaLink
              href={bar.cta.href}
              onClick={bar.cta.onClick}
              className="flex h-[46px] w-[251px] items-center justify-center rounded-[8px] bg-v4-lime text-[16px] leading-none font-medium text-v4-ink transition-transform duration-200 ease-out hover-fine:hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]"
            >
              {bar.cta.label}
            </CtaLink>
            {bar.price && (
              <p className="flex w-[150px] items-baseline justify-end gap-2 whitespace-nowrap tabular-nums">
                {bar.price.was && (
                  <>
                    <span className="sr-only">{bar.price.wasLabel}</span>
                    <s className="text-[16px] leading-[120%] text-white/[.52]">{bar.price.was}</s>
                    <span aria-hidden="true" className="text-[16px] leading-[120%] text-white/[.52]">→</span>
                  </>
                )}
                <span className="text-[24px] leading-[130%] font-medium text-white">{bar.price.now}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function BarMobile({ bar }) {
  const m = bar.mobile;
  return (
    <div className="-mx-[10px]">
      <div className="mx-auto w-full max-w-[1440px] px-6 flex min-h-[57px] flex-wrap items-center gap-x-4 gap-y-3 py-2">
        <div className="flex grow-[999] flex-col gap-[5px]">
          <p className="text-[16px] leading-[130%] font-medium tracking-[0.0035em] whitespace-nowrap text-white">{m.title}</p>
          <p className="text-[12px] leading-[120%] whitespace-nowrap text-white/[.60] tabular-nums">{m.starts}</p>
        </div>
        <CtaLink
          href={m.cta.href}
          onClick={m.cta.onClick}
          className="flex h-8 grow items-center justify-center rounded-[8px] bg-v4-lime px-5 text-[12px] leading-[100%] font-medium whitespace-nowrap text-v4-ink transition-transform duration-200 ease-out hover-fine:hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]"
        >
          {m.cta.label}
        </CtaLink>
      </div>
    </div>
  );
}

/** Compact mobile bar (compactMobile): one line of title + date, then the CTA, 12px all round. */
function BarMobileCompact({ bar }) {
  const m = bar.mobile;
  return (
    <div className="flex flex-col gap-[10px] p-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="text-[16px] leading-[130%] font-medium tracking-[0.0035em] whitespace-nowrap text-white">{m.title}</p>
        <p className="text-[12px] leading-[120%] whitespace-nowrap text-white/[.64] tabular-nums">{m.starts}</p>
      </div>
      <CtaLink
        href={m.cta.href}
        onClick={m.cta.onClick}
        className="flex h-9 items-center justify-center rounded-[8px] bg-v4-lime px-5 text-[12px] leading-[100%] font-medium whitespace-nowrap text-v4-ink transition-transform duration-200 ease-out hover-fine:hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]"
      >
        {m.cta.label}
      </CtaLink>
    </div>
  );
}

/** Mobile progressive blur: four stacked backdrop blurs (1 to 8px), each masked to start a band
 *  lower, so the page softens gradually towards the bar rather than at one edge. */
const BLUR_STEPS = [
  { px: 1, from: 0, to: 25 },
  { px: 2, from: 20, to: 45 },
  { px: 4, from: 40, to: 70 },
  { px: 8, from: 65, to: 100 },
];
function ProgressiveBlur({ scale = 1 }) {
  return (
    <>
      {BLUR_STEPS.map((st) => {
        const mask = `linear-gradient(to bottom, transparent ${st.from}%, #000 ${st.to}%)`;
        const blur = `blur(${st.px * scale}px)`;
        return (
          <div
            key={st.px}
            aria-hidden="true"
            className="absolute inset-0"
            style={{ backdropFilter: blur, WebkitBackdropFilter: blur, maskImage: mask, WebkitMaskImage: mask }}
          />
        );
      })}
    </>
  );
}

const ctaShape = PropTypes.shape({
  label: PropTypes.string.isRequired,
  href: PropTypes.string.isRequired,
  onClick: PropTypes.func,
});

const priceShape = PropTypes.shape({
  now: PropTypes.string.isRequired,
  was: PropTypes.string,
  wasLabel: PropTypes.string,
});

const barShape = PropTypes.shape({
  title: PropTypes.string.isRequired,
  starts: PropTypes.string.isRequired,
  cta: ctaShape.isRequired,
  price: priceShape,
  hideOver: PropTypes.arrayOf(PropTypes.string),
  hideOverDesktop: PropTypes.arrayOf(PropTypes.string),
  blurMobile: PropTypes.bool,
  blurMobileScale: PropTypes.number,
  compactMobile: PropTypes.bool,
  mobile: PropTypes.shape({
    title: PropTypes.string.isRequired,
    starts: PropTypes.string.isRequired,
    cta: ctaShape.isRequired,
  }).isRequired,
});

export function StickyCta({ footerRef, bar: rawBar }) {
  const bar = useTimezoneText(rawBar);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const heroCtaInView = useInView(heroCta, isMobile);
  const [footerInView, setFooterInView] = useState(false);

  useEffect(() => {
    const el = footerRef?.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [footerRef]);

  const [overHidden, setOverHidden] = useState(false);
  // The pinned curriculum hides the bar by default; a page can pass its own `hideOver` list (e.g. []) to replace that.
  const hideOver = [...(bar.hideOver ?? ["#v4-curriculum"]), ...(isMobile ? [] : (bar.hideOverDesktop ?? []))].join("|");
  useEffect(() => {
    const els = (hideOver ? hideOver.split("|") : []).flatMap((sel) => [...document.querySelectorAll(sel)]);
    if (!els.length) return setOverHidden(false);
    const on = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? on.add(e.target) : on.delete(e.target)));
      setOverHidden(on.size > 0);
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [hideOver]);

  const shown = !heroCtaInView && !footerInView && !overHidden;
  const move = reducedMotion
    ? ""
    : shown
      ? "translate-y-0"
      : "translate-y-[calc(100%+20px)] mobile:translate-y-[calc(100%+18px+env(safe-area-inset-bottom))]";
  const transition = reducedMotion
    ? "[transition:opacity_200ms_ease-out]"
    : "[transition:translate_300ms_ease-out,opacity_300ms_ease-out]";

  return (
    <div
      inert={!shown ? "" : undefined}
      aria-hidden={!shown}
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[196px] mobile:h-[calc(196px+env(safe-area-inset-bottom))] ${shown ? "opacity-100" : "opacity-0"} ${transition}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,9,10,.1),rgba(8,9,10,.5))] [mask-image:linear-gradient(to_bottom,transparent,#000_60%)] backdrop-blur-[32px] mobile:backdrop-blur-none"
      />
      {bar.blurMobile && isMobile && <ProgressiveBlur scale={bar.blurMobileScale} />}
      <aside
        aria-label={isMobile ? bar.mobile.title : bar.title}
        className={`pointer-events-auto absolute inset-x-5 bottom-5 h-[100px] overflow-clip rounded-[12px] border border-[var(--sticky-edge,rgba(255,255,255,.2))] bg-[var(--sticky-bg,rgba(18,18,18,.8))] [box-shadow:var(--sticky-shadow,none)] backdrop-blur-[var(--sticky-blur,12px)] ${bar.compactMobile ? "mobile:inset-x-3 mobile:bottom-[calc(12px+env(safe-area-inset-bottom))]" : "mobile:inset-x-[10px] mobile:bottom-[calc(18px+env(safe-area-inset-bottom))]"} mobile:h-auto mobile:[border-width:var(--sticky-bw-m,0px)] mobile:bg-[var(--sticky-bg-m,rgba(18,18,18,.7))] mobile:backdrop-blur-[var(--sticky-blur-m,7px)] ${move} ${transition}`}
      >
        {isMobile ? bar.compactMobile ? <BarMobileCompact bar={bar} /> : <BarMobile bar={bar} /> : <BarDesktop bar={bar} />}
      </aside>
    </div>
  );
}

BarDesktop.propTypes = { bar: barShape.isRequired };
BarMobile.propTypes  = { bar: barShape.isRequired };
BarMobileCompact.propTypes = { bar: barShape.isRequired };
StickyCta.propTypes  = {
  footerRef: PropTypes.shape({ current: PropTypes.instanceOf(Element) }),
  bar: barShape.isRequired,
};
