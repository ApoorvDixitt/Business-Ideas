import { useLayoutEffect, useState } from "react";
import { b2b } from "../../../content/v4/b2b";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { useReveal } from "../../../hooks/useReveal";
import { Art } from "./shared/Art";
import { Button } from "./shared/Button";
import { Container } from "./shared/Container";

const PANEL = "absolute rounded-[12px] border border-white/10 backdrop-blur-[18px]";
const MOCK_LABEL = "text-[12px] leading-[140%] text-[#9a9a9a]";
const MOBILE_CARD_W = 327;

const panel = (offset, mobile) =>
  mobile
    ? { left: `calc(50% + ${offset}px)`, transform: "translateX(-50%) scale(var(--mock, 1))", transformOrigin: "50% 0" }
    : { left: `calc(50% + ${offset}px)`, transform: "translateX(-50%)" };

function Card({ title, sub, art, wide, children }) {
  return (
    <li className="relative isolate h-[382px] overflow-hidden rounded-[12px] border border-white/20 bg-[#1c1c1c] text-white">
      <Art layers={art} />
      <div aria-hidden="true">{children}</div>
      <div className={`absolute top-[19px] left-[19px] flex w-[211px] flex-col gap-[2px] ${wide ? "mobile:right-[19px] mobile:w-auto" : ""}`}>
        <h3 className="text-[16px] leading-[135%] font-medium whitespace-nowrap">{title}</h3>
        <p className="text-[12px] leading-[140%] text-white/[.52] opacity-80">{sub}</p>
      </div>
    </li>
  );
}

function Builder() {
  const m = b2b.builder;
  const isMobile = useIsMobile();
  return (
    <div className={`${PANEL} top-[100px] h-[337px] w-[259px] bg-[rgba(18,19,20,0.9)] px-[18px] pt-[32px]`} style={panel(isMobile ? 0 : 23.5, isMobile)}>
      <p className={MOCK_LABEL}>{m.teamSizeLabel}</p>
      <div className="mt-[6px] flex h-[33.6px] items-center rounded-[4px] border border-white/[.12] bg-white/5 px-[9.6px] text-[12px] text-white">
        {m.teamSize}
      </div>
      <p className={`${MOCK_LABEL} mt-[14px]`}>{m.functionsLabel}</p>
      <div className="mt-[6px] flex flex-wrap gap-[4.8px]">
        {m.functions.map((f) => (
          <span
            key={f.label}
            className={`flex h-[28.8px] items-center rounded-[4px] border px-[9.6px] text-[12px] ${
              f.on ? "border-white/50 text-white" : "border-white/[.12] text-[#d0d0d0]"
            }`}
          >
            {f.label}
          </span>
        ))}
      </div>
      <p className={`${MOCK_LABEL} mt-[14px]`}>{m.formatLabel}</p>
      <div className="mt-[6px] flex h-[28.8px] overflow-hidden rounded-[4px] border border-white/[.12]">
        {m.formats.map((f, i) => (
          <span
            key={f.label}
            className={`flex flex-1 items-center justify-center text-[12px] ${i > 0 ? "border-l border-white/[.12]" : ""} ${
              f.on ? "bg-white/[.12] text-white" : "text-[#d0d0d0]"
            }`}
          >
            {f.label}
          </span>
        ))}
      </div>
    </div>
  );
}

function Roster() {
  const m = b2b.roster;
  const isMobile = useIsMobile();
  return (
    <div
      className={`${PANEL} top-[140px] h-[253px] w-[216px] bg-[rgba(18,19,20,0.8)] px-[18.22px] pt-[15.22px] mobile:h-[337.33px] mobile:w-[288px] mobile:pt-[20.29px] mobile:pr-[27.5px] mobile:pl-[24.3px] mobile:backdrop-blur-[22.78px]`}
      style={panel(isMobile ? 0.5 : 2, isMobile)}
    >
      <ul className="flex flex-col gap-[13px] mobile:gap-[17.33px]">
        {m.rows.map((row, i) => (
          <li key={row.title} className="flex flex-col gap-[13px] mobile:gap-[17.33px]">
            {i > 0 && <span className="h-px w-[172px] self-end bg-[rgba(208,208,208,0.3)] mobile:h-[1.33px] mobile:w-[229.33px]" />}
            <div className="relative flex h-[34px] items-start gap-3 mobile:h-[45.33px] mobile:gap-4">
              <img src={row.icon} alt="" width={32} height={32} loading="lazy" decoding="async" className="mt-px size-8 shrink-0 mobile:mt-[1.33px] mobile:size-[42.67px]" />
              <div className="flex flex-col text-[12px] leading-[140%] whitespace-nowrap mobile:text-[16px]">
                <span className="text-white">{row.title}</span>
                <span className="text-[#9a9a9a] mobile:text-[12px] mobile:leading-[186.67%]">{row.sub}</span>
              </div>
              <img src={m.check} alt="" width={16} height={16} loading="lazy" decoding="async" className="absolute top-[0.64px] right-0 size-4 mobile:top-[0.85px] mobile:size-[21.33px]" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Experts() {
  const m = b2b.experts;
  const isMobile = useIsMobile();
  const k = (px) => `calc(${px}px * var(--k, 1))`;
  return (
    <div
      className="absolute top-[140px] h-[200px] w-[216px] mobile:h-[249.07px] mobile:w-[269px]"
      style={{ ...panel(isMobile ? 0 : 2, isMobile), ...(isMobile ? { "--k": m.mobileScale } : {}) }}
    >
      <Art layers={m.cluster} />
      <div className="absolute top-2 left-1 flex size-[112px] flex-col items-center justify-center text-center mobile:top-[9.96px] mobile:left-[4.98px] mobile:size-[139.48px]">
        <p className="text-[20px] leading-[120%] text-white mobile:text-[24px]">{m.stat}</p>
        <p className="pt-1 text-[12px] leading-[140%] text-[#9a9a9a] mobile:pt-[4.98px] mobile:leading-[174%]">{m.statLabel}</p>
      </div>
      {m.portraits.map((p) => (
        <span
          key={p.src}
          className="absolute overflow-hidden rounded-full border border-white/[.12] mobile:border-[1.25px]"
          style={{ left: k(p.left), top: k(p.top), width: k(p.size), height: k(p.size) }}
        >
          <img src={p.src} alt="" loading="lazy" decoding="async" className="absolute top-0 left-0 h-[133.89%] w-full max-w-none" />
        </span>
      ))}
    </div>
  );
}

function Report() {
  const m = b2b.partner;
  const isMobile = useIsMobile();
  return (
    <div
      className={`${PANEL} top-[140px] h-[251px] w-[216px] bg-[rgba(18,19,20,0.8)] px-[18.22px] pt-[16.22px] mobile:h-[332.34px] mobile:w-[286px] mobile:pt-[21.48px] mobile:pr-[16.24px] mobile:pl-[24.13px] mobile:backdrop-blur-[22.62px]`}
      style={panel(isMobile ? -0.5 : 2, isMobile)}
    >
      <ul className="flex flex-col gap-[2px] mobile:gap-[2.65px]">
        {m.rows.map((row) => (
          <li key={row} className="flex flex-col pt-3 mobile:pt-[15.89px]">
            <span className="flex items-start justify-between text-[12px] leading-[140%] mobile:text-[16px]">
              <span className="text-[#d0d0d0]">{row}</span>
              <span className="font-medium text-[#9a9a9a]">{m.emptyValue}</span>
            </span>
            <span className="mt-1 h-1 rounded-[2px] bg-white/[.08] mobile:mt-[5.3px] mobile:h-[5.3px] mobile:rounded-[2.65px]" />
          </li>
        ))}
      </ul>
    </div>
  );
}

function useMockScale(listRef, isMobile) {
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const card = listRef.current?.firstElementChild;
    if (!isMobile || !card) return;
    const ro = new ResizeObserver(() => setScale(Math.min(1, card.offsetWidth / MOBILE_CARD_W)));
    ro.observe(card);
    return () => ro.disconnect();
  }, [listRef, isMobile]);
  return scale;
}

export function B2B() {
  const cards = useReveal();
  const brands = useReveal();
  const isMobile = useIsMobile();
  const frame = b2b.mobileBrandsFrame;
  const mockScale = useMockScale(cards, isMobile);
  return (
    <section aria-labelledby="v4-b2b-title" className="relative z-10 bg-v4-ink pt-20 pb-14 text-white font-fira-sans mobile:pt-[55px] mobile:pb-[55px]">
      <Container>
        <div className="flex items-start justify-between gap-9">
          <div className="flex max-w-[923px] flex-col gap-2" style={{ fontFeatureSettings: '"salt" 1' }}>
            <p className="text-[16px] leading-[160%] tracking-[1.75px] uppercase mobile:text-[12px]">{b2b.eyebrow}</p>
            <h2 id="v4-b2b-title" className="whitespace-pre-line text-[40px] leading-[120%] font-medium mobile:text-[28px]">
              {isMobile ? b2b.mobile.title : b2b.title}
            </h2>
            <p className="text-[16px] leading-[150%] text-[#d0d0d0] mobile:text-white/[.52] mobile:opacity-80">{b2b.sub}</p>
          </div>
          <Button
            variant="glass"
            href={b2b.cta.href}
            className="mt-[42px] shrink-0 mobile:hidden"
            style={{ background: "rgba(16,17,11,0.2)" }}
          >
            {b2b.cta.label}
          </Button>
        </div>

        <ul
          ref={cards}
          data-reveal=""
          className="mt-11 grid grid-cols-4 gap-[36px] [--reveal-step:80ms] [--reveal-y:24px] mobile:mt-8 mobile:flex mobile:flex-col mobile:gap-6"
          style={isMobile ? { "--mock": mockScale } : undefined}
        >
          <Card title={b2b.builder.title} sub={b2b.builder.sub} art={isMobile ? b2b.builder.mobileArt : b2b.builder.art}>
            <Builder />
          </Card>
          <Card title={b2b.roster.title} sub={b2b.roster.sub} art={isMobile ? b2b.roster.mobileArt : b2b.roster.art} wide>
            <Roster />
          </Card>
          <Card title={b2b.experts.title} sub={b2b.experts.sub} art={isMobile ? b2b.experts.mobileArt : b2b.experts.art} wide>
            <Experts />
          </Card>
          <Card title={b2b.partner.title} sub={b2b.partner.sub} art={isMobile ? b2b.partner.mobileArt : b2b.partner.art} wide>
            <Report />
          </Card>
        </ul>

        <div className="mt-[60px] flex flex-col gap-4 mobile:mt-[55px]">
          <h3 className="text-[16px] leading-[120%] font-medium">{b2b.brandsTitle}</h3>
          <ul
            ref={brands}
            data-reveal=""
            className="flex flex-wrap items-center gap-x-[58px] gap-y-[36px] [--reveal-step:50ms] [--reveal-y:8px] mobile:gap-x-8 mobile:gap-y-6 mobile:justify-center mobile:[zoom:0.68] max-[343px]:[zoom:0.58]"
          >
            {b2b.brands.map((brand) => (
              <li key={brand.name}>
                <span className="sr-only">{brand.name}</span>
                <Art
                  width={brand.width}
                  height={brand.height}
                  clip={brand.clip}
                  layers={brand.layers}
                />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
