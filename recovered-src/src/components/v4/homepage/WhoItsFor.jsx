import { useEffect, useId, useRef, useState } from "react";
import { whoItsFor } from "../../../content/v4/whoItsFor";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { useSound } from "../../../hooks/useSound";
import { Container } from "./shared/Container";
import { Bands } from "./whoItsFor/Bands";
import "./whoItsFor/bands.css";

/** Description block under the chart (mobile). Swaps 200ms after stage changes. */
function MobileDescription({ stage, reduce }) {
  const [shown, setShown] = useState(stage);
  const [out, setOut] = useState(false);
  useEffect(() => {
    if (stage === shown) return;
    if (reduce) { setShown(stage); return; }
    setOut(true);
    const t = setTimeout(() => { setShown(stage); setOut(false); }, 160);
    return () => clearTimeout(t);
  }, [stage, shown, reduce]);
  const s = whoItsFor.stages[shown];
  return (
    <div className="relative mt-5 min-h-[84px]">
      <div className={`v4-bands-pn ${out ? "out" : ""}`} aria-live="polite">
        <p className="text-[12px] leading-[150%] text-v4-lime">{s.name}</p>
        <p className="mt-1 text-[14px] leading-[145%] font-medium">{s.line1}</p>
        <p className="mt-0.5 text-[12px] leading-[150%] text-[rgba(255,255,253,.64)]">{s.line2}</p>
      </div>
    </div>
  );
}

export function WhoItsFor() {
  const isMobile = useIsMobile();
  // Remount across breakpoint — mobile and desktop are different DOM trees
  return <WhoItsForView key={isMobile ? "m" : "d"} isMobile={isMobile} />;
}

function WhoItsForView({ isMobile }) {
  const reduce = useReducedMotion();
  const sound = useSound();
  const uid = useId().replace(/:/g, "");
  const chartRef = useRef(null);
  const svgRef = useRef(null);
  const headsRef = useRef(null);
  const hitsRef = useRef(null);
  const bandsRef = useRef(null);
  const [stage, setStage] = useState(0);
  useEffect(() => {
    const chart = chartRef.current;
    const bands = new Bands({
      chart,
      svg: svgRef.current,
      heads: headsRef.current,
      hits: hitsRef.current,
      stages: whoItsFor.stages,
      reduce,
      id: uid,
      // `user`: a real click/tap. The one-time demo steps stay silent.
      onStage: (i, user) => {
        setStage(i);
        if (user) {
          sound.stageTick();
          sound.vibrate(8);
        }
      },
    });
    bandsRef.current = bands;

    let size = "";
    let t;
    const ro = new ResizeObserver(() => {
      const next = `${chart.clientWidth}`;
      if (next === size) return;
      size = next;
      clearTimeout(t);
      t = setTimeout(() => bands.layout(), 50);
    });
    ro.observe(chart);
    // Every time the chart comes into view the line draws in and the demo plays;
    // when it leaves the screen it resets, ready for the next visit.
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.intersectionRatio >= 0.55 && !bands.revealed) bands.reveal();
          else if (!e.isIntersecting && bands.revealed) bands.reset();
        }),
      { threshold: [0, 0.55] },
    );
    io.observe(chart);
    document.fonts?.ready.then(() => bands.layout());
    return () => {
      ro.disconnect();
      io.disconnect();
      clearTimeout(t);
      bands.destroy();
      bandsRef.current = null;
    };
  }, [reduce, sound, uid]);

  const current = whoItsFor.stages[stage];

  if (isMobile) {
    return (
      <div className="relative isolate overflow-clip bg-v4-near-black">
        <div className="v4-bands-bgfx" aria-hidden="true" />
        <section className="v4-bands relative isolate font-fira-sans" aria-labelledby={`${uid}-title`}>
          <Container className="relative py-16">
            <header className="flex flex-col gap-2" style={{ fontFeatureSettings: '"salt" 1' }}>
              <p className="text-[12px] leading-[160%] tracking-[1.2px] uppercase text-[rgba(255,255,253,.52)]">
                {whoItsFor.eyebrow}
              </p>
              <h2 id={`${uid}-title`} className="text-[28px] leading-[120%] font-medium whitespace-pre-line">
                {whoItsFor.title}
              </h2>
            </header>
            <div className="mt-8">
              <div ref={chartRef} className="relative">
                <svg ref={svgRef} className="v4-bands-plot" aria-hidden="true" />
                <div ref={headsRef} className="v4-bands-heads" aria-hidden="true" />
                <div ref={hitsRef} className="v4-bands-hits" role="group" aria-label={whoItsFor.groupLabel} />
              </div>
              <MobileDescription stage={stage} reduce={reduce} />
            </div>
          </Container>
        </section>
      </div>
    );
  }

  return (
    <div className="relative isolate overflow-clip bg-v4-near-black">
      <div className="v4-bands-bgfx" aria-hidden="true" />
      <section className="v4-bands relative isolate font-fira-sans" aria-labelledby={`${uid}-title`}>
        <Container grid className="py-[120px]">
          <header className="col-span-7 flex flex-col gap-2" style={{ fontFeatureSettings: '"salt" 1' }}>
            <p className="text-[16px] leading-[160%] tracking-[1.75px] uppercase">
              {whoItsFor.eyebrow}
            </p>
            <h2 id={`${uid}-title`} className="text-[40px] leading-[120%] font-medium whitespace-pre-line">
              {whoItsFor.title}
            </h2>
          </header>
          <div ref={chartRef} className="relative col-span-10 mt-10">
            <svg ref={svgRef} className="v4-bands-plot" aria-hidden="true" />
            <div ref={headsRef} className="v4-bands-heads" aria-hidden="true" />
            <div ref={hitsRef} className="v4-bands-hits" role="group" aria-label={whoItsFor.groupLabel} />
          </div>
        </Container>
        <p className="sr-only" aria-live="polite">
          {`${current.name}. ${current.line1}. ${current.line2}`}
        </p>
      </section>
    </div>
  );
}
