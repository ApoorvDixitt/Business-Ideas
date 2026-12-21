import { useCallback, useEffect, useRef, useState } from "react";
import { installUnlockListeners, playTick } from "../../../lib/v4/sound";
import "./b2b-who.css";

const CARDS = [
  {
    image: "/images/v4/b2b/logos/people/people1.webp",
    title: "Leadership & CXOs",
    description: "Learn where AI creates business value, and use it to make faster, sharper decisions.",
    chips: ["CEO", "Founder", "Business head"],
  },
  {
    image: "/images/v4/b2b/logos/people/people2.webp",
    title: "Team Leads & Managers",
    description: "Optimise your team's workflows with AI, and plan, track and report faster.",
    chips: ["Program managers", "Operations Manager", "Project managers"],
  },
  {
    image: "/images/v4/b2b/logos/people/people3.webp",
    title: "Tech, Product & IT",
    description: "Build and ship faster with AI, from first prototype to working product.",
    chips: ["IT professionals", "Software engineers", "Developers"],
  },
  {
    image: "/images/v4/b2b/logos/people/people4.webp",
    title: "Sales",
    description: "Close more deals with AI, from prospect research to personalised outreach and call prep.",
    chips: ["SDRs", "Sales manager", "Customer success", "BDRs"],
  },
  {
    image: "/images/v4/b2b/logos/people/people5.webp",
    title: "Growth & Marketing",
    description: "Plan, create and scale campaigns with AI, from content and visuals to influencer partnerships.",
    chips: ["SEO", "Influencer marketing", "Creative strategist", "Brand Manager"],
  },
  {
    image: "/images/v4/b2b/logos/people/people6.webp",
    title: "HR, Finance & Operations",
    description: "Streamline hiring, reporting and everyday operations with AI, and reduce manual effort across teams.",
    chips: ["Talent acquisition", "Supply chain", "Customer support", "Procurement"],
  },
  {
    image: "/images/v4/b2b/logos/people/people7.webp",
    title: "Consultants & Analysts",
    description: "Analyse data, research faster and build client-ready insights with AI.",
    chips: ["Research analysts", "Financial analysts", "Management consultants"],
  },
  {
    image: "/images/v4/b2b/logos/people/people8.webp",
    title: "Legal & Compliance",
    description: "Review contracts, policies and regulations faster with AI, while keeping every judgement call with your experts.",
    chips: ["Contract managers", "Company secretaries", "Risk management", "Regulatory affairs"],
  },
];

const MOBILE_BP = 899;
const N = CARDS.length;

export function WhoItsFor() {
  const trackRef = useRef(null);
  const barRefs = useRef([]);
  const imgRefs = useRef([]);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const segRef = useRef(0);
  const ready = useRef(false);
  const [isMobile, setIsMobile] = useState(false);
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= MOBILE_BP);
    onResize();
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const vh = window.innerHeight;
      const top = track.getBoundingClientRect().top;
      const total = Math.max(1, track.offsetHeight - vh);
      const p = Math.min(1, Math.max(0, -top / total));
      const x = Math.min(p * N, N - 0.0001);
      const i = Math.floor(x);
      const seg = x - i;
      segRef.current = seg;
      if (i !== activeRef.current) {
        activeRef.current = i;
        setActive(i);
        if (ready.current) playTick(false);
      }
      barRefs.current.forEach((b, k) => {
        if (b) b.style.transform = `scaleX(${k === i ? seg.toFixed(4) : 0})`;
      });
      // Scroll-linked art scale on open card
      const scale = (1.08 - 0.08 * seg).toFixed(4);
      imgRefs.current.forEach((img, k) => {
        if (img) img.style.transform = k === i ? `scale(${scale})` : "";
      });
    };
    const cleanup = installUnlockListeners();
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    ready.current = true;
    return () => {
      window.removeEventListener("scroll", onScroll);
      cleanup();
    };
  }, []);

  const jump = useCallback(
    (i) => {
      const track = trackRef.current;
      if (!track) return;
      const total = Math.max(1, track.offsetHeight - window.innerHeight);
      const y =
        window.scrollY +
        track.getBoundingClientRect().top +
        total * ((i + 0.5) / N);
      window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
    },
    [reduced]
  );

  const activeRow = active < 4 ? 0 : 1;

  const renderCard = (card, i) => (
    <div
      key={card.title}
      className={`bwif-card${active === i ? " on" : ""}`}
    >
      <div className="bwif-bg">
        <img
          src={card.image}
          alt=""
          draggable={false}
          ref={(el) => { imgRefs.current[i] = el; }}
        />
      </div>

      <div
        className="bwif-prog"
        ref={(el) => { barRefs.current[i] = el; }}
      />

      {/* Mobile: separate collapsed label that fades out on open */}
      {isMobile && (
        <div className="bwif-lbl">{card.title}</div>
      )}

      {/* Mobile: counter badge (transitions opacity via CSS) */}
      {isMobile && (
        <div className="bwif-counter">
          {String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
        </div>
      )}

      {/* Desktop panel (also used on mobile for open state) */}
      {!isMobile ? (
        <div className="bwif-panel">
          <h3>{card.title}</h3>
          <div className="bwif-detail">
            <div className="bwif-detail-in">
              <div className="bwif-body">
                <p className="bwif-desc">{card.description}</p>
                <ul className="bwif-chips">
                  {card.chips.map((chip) => (
                    <li key={chip}>{chip}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Mobile open panel */
        <div className="bwif-mpanel">
          <div className="bwif-mitem">
            <h3>{card.title}</h3>
            <p className="bwif-desc">{card.description}</p>
            <ul className="bwif-chips">
              {card.chips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {active !== i && (
        <button
          className="bwif-hit"
          aria-label={`View ${card.title}`}
          onClick={() => { playTick(false); jump(i); }}
        />
      )}
    </div>
  );

  return (
    <section className={`bwif bg-v4-ink font-fira-sans${isMobile ? " is-m" : ""}`}>
      <div className="bwif-track" ref={trackRef}>
        <div className="bwif-pin">
          <div className="mx-auto w-full max-w-[1440px] grid grid-cols-12 gap-x-[36px] px-[36px] mobile:grid-cols-6 mobile:gap-x-5 mobile:pl-[max(24px,env(safe-area-inset-left))] mobile:pr-[max(24px,env(safe-area-inset-right))]">
            <div className="col-start-2 col-end-12 min-w-0 mobile:col-span-full bwif-inner">
              <div className="bwif-head">
                <p className="mb-3 text-[16px] leading-[160%] tracking-[1.75px] uppercase mobile:text-[12px]">
                  Built for your people
                </p>
                <h2>AI training for every desk in your organisation</h2>
              </div>

              {isMobile ? (
                /* Mobile: single column of 8 */
                <div className="bwif-row">
                  {CARDS.map((card, i) => renderCard(card, i))}
                </div>
              ) : (
                /* Desktop: two rows of 4 */
                <div className="d-rows">
                  <div className={`d-sub${activeRow === 1 ? " dim" : ""}`}>
                    {CARDS.slice(0, 4).map((card, i) => renderCard(card, i))}
                  </div>
                  <div className={`d-sub${activeRow === 0 ? " dim" : ""}`}>
                    {CARDS.slice(4).map((card, i) => renderCard(card, i + 4))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
