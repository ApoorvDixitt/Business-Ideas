import { useEffect, useRef } from "react";
import { acclaimed, acclaimedMobile } from "../../../content/v4/acclaimed";
import { useAutoAdvance } from "../../../hooks/useAutoAdvance";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { Art } from "./shared/Art";
import { Container } from "./shared/Container";

const FADE_MS = 700;
const FRAME_W = 375;
const FRAME_H = 697;
const FADES = {
  a: "linear-gradient(to top, #08090a 0%, rgba(8,9,10,0) 96.37%)",
  b: "linear-gradient(358.78deg, #08090a 20.29%, rgba(8,9,10,0) 95.7%)",
};

export function Acclaimed() {
  const isMobile = useIsMobile();
  return isMobile ? <AcclaimedMobile /> : <AcclaimedDesktop />;
}

function AcclaimedMobile() {
  const { creators } = acclaimedMobile;
  const cycle = useAutoAdvance({ count: creators.length, durationMs: acclaimed.advanceMs, trackProgress: false });
  const { index: active, reducedMotion } = cycle;
  const ref = useRef(null);

  // Preload photos when section is near
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        creators.forEach((c) => { const img = new Image(); img.src = c.photo.src; });
        io.disconnect();
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [creators]);

  const fade = (on) => ({
    opacity: on ? 1 : 0,
    transition: reducedMotion ? "none" : `opacity ${FADE_MS}ms var(--v4-ease-in-out)`,
  });

  return (
    <section
      ref={ref}
      {...cycle.hoverProps}
      aria-labelledby="v4-acclaimed-title"
      className="relative overflow-hidden bg-[#0d0d0d] text-white font-fira-sans"
      style={{ height: FRAME_H }}
    >
      {/* Shared glow behind portraits */}
      <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2" style={{ width: FRAME_W, height: FRAME_H }}>
        <img src="/images/v4/homepage/acclaimed/mobile/glow.svg" alt="" loading="lazy" decoding="async" className="absolute max-w-none" style={{ left: -126.48, top: 160.76, width: 627.49, height: 611.55 }} />
      </div>

      {creators.map((c, i) => (
        <div key={c.name} aria-hidden={i !== active} className="absolute inset-0" style={fade(i === active)}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2" style={{ width: FRAME_W, height: FRAME_H }}>
            <Art layers={[c.photo]} />
          </div>
          <div aria-hidden="true" className="absolute inset-x-0 top-[425px] h-[272px]" style={{ backgroundImage: FADES[c.fade] }} />
          <div className="absolute top-[618px] left-1/2 flex -translate-x-1/2 items-center gap-[11px]">
            <p
              className="text-[12px] leading-[130%] tracking-[1.5px] text-white uppercase"
              style={{ width: Math.ceil((c.nameWidth * 12) / 14) + 2, fontFeatureSettings: "'ss04' 1" }}
            >
              {c.name}
            </p>
            <span aria-hidden="true" className="h-[34px] w-px bg-white/30" />
            <div className="flex flex-col gap-[2px] whitespace-nowrap" style={{ fontFeatureSettings: "'salt' 1" }}>
              <span className="text-[20px] leading-[130%] font-medium text-[#fffffd] tabular-nums">{c.stat}</span>
              <span className="text-[12px] leading-[120%] text-[rgba(255,255,253,0.52)]">{acclaimedMobile.statUnit}</span>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute inset-x-0 top-[60px]">
        <Container>
          <header className="flex max-w-[250px] flex-col gap-2" style={{ fontFeatureSettings: '"salt" 1' }}>
            <p className="text-[12px] leading-[160%] tracking-[1.75px] uppercase">{acclaimed.eyebrow}</p>
            <h2 id="v4-acclaimed-title" className="text-[28px] leading-[120%] font-medium">{acclaimed.title}</h2>
          </header>
        </Container>
      </div>
    </section>
  );
}

function AcclaimedDesktop() {
  const { creators } = acclaimed;
  const cycle = useAutoAdvance({ count: creators.length, durationMs: acclaimed.advanceMs, trackProgress: false });
  const { index: active, reducedMotion } = cycle;

  useEffect(() => {
    creators.forEach((c) => { const img = new Image(); img.src = c.image; });
  }, [creators]);

  return (
    <section
      {...cycle.hoverProps}
      aria-labelledby="v4-acclaimed-title"
      className="relative z-10 h-[444px] overflow-hidden bg-[#09090d] text-white font-fira-sans"
    >
      <div className="relative mx-auto h-full max-w-[1440px]">
        <div aria-hidden="true" className="absolute inset-0">
          {creators.map((c, i) => (
            <img
              key={c.image}
              src={c.image}
              alt={c.name}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover"
              style={{
                opacity: i === active ? 1 : 0,
                transition: reducedMotion ? "none" : `opacity ${FADE_MS}ms var(--v4-ease-in-out)`,
              }}
            />
          ))}
        </div>

        <div className="absolute inset-x-0 top-20">
          <Container>
            <header className="flex max-w-[418px] flex-col gap-2" style={{ fontFeatureSettings: '"salt" 1' }}>
              <p className="text-[16px] leading-[160%] tracking-[1.75px] uppercase">{acclaimed.eyebrow}</p>
              <h2 id="v4-acclaimed-title" className="text-[40px] leading-[120%] font-medium">{acclaimed.title}</h2>
            </header>
            <ul className="sr-only">
              {creators.map((c) => (
                <li key={c.name}>{c.name}, {c.stat}</li>
              ))}
            </ul>
          </Container>
        </div>
      </div>
    </section>
  );
}
