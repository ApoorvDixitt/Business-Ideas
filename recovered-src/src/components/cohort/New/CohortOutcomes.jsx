import { useRef } from "react";
import PropTypes from "prop-types";
import outcomes from "../../../data/cohortOutcomes.json";

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const ArrowIcon = ({ dir }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {dir === "left" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
  </svg>
);

ArrowIcon.propTypes = { dir: PropTypes.oneOf(["left", "right"]).isRequired };

function OutcomeCard({ outcome }) {
  return (
    <div
      data-card=""
      className="bg-[#111111] border border-white/10 rounded-[4px] p-5 flex flex-col gap-4 flex-shrink-0 w-[85vw] md:w-[360px] snap-start"
    >
      {/* Person header */}
      <div className="flex items-center gap-3">
        <div className="w-[52px] h-[52px] flex-shrink-0 rounded-[4px] overflow-hidden border border-white/20">
          <img
            src={outcome.image}
            alt={outcome.name}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
        </div>
        <div className="min-w-0">
          <p className="text-white text-sm font-semibold leading-snug truncate">{outcome.name}</p>
          <p className="text-white/40 text-xs leading-snug mt-0.5 truncate">{outcome.designation}</p>
        </div>
        <a
          href={outcome.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto text-white/20 hover:text-white/60 transition-colors flex-shrink-0"
          aria-label={`${outcome.name} LinkedIn`}
        >
          <LinkedInIcon />
        </a>
      </div>

      <div className="h-px bg-white/10" />

      {/* Before */}
      <div>
        <p className="text-white/30 text-xs font-medium tracking-widest uppercase mb-1.5">Before</p>
        <p className="text-white/55 text-sm leading-relaxed">{outcome.before}</p>
      </div>

      {/* After */}
      <div className="flex-1">
        <p className="text-white/60 text-xs font-medium tracking-widest uppercase mb-1.5">After</p>
        <ul className="space-y-1.5">
          {outcome.after.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-white/65 text-sm leading-relaxed">
              <span className="text-white/40 flex-shrink-0 mt-0.5">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Product link */}
      <div className="pt-2 border-t border-white/10">
        <a
          href={outcome.productLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-xs font-normal transition-colors"
        >
          View Product
          <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 13L13 3M13 3H6M13 3V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  );
}

OutcomeCard.propTypes = {
  outcome: PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
    designation: PropTypes.string,
    linkedin: PropTypes.string,
    image: PropTypes.string,
    before: PropTypes.string,
    after: PropTypes.arrayOf(PropTypes.string),
    productLink: PropTypes.string,
  }).isRequired,
};

export default function CohortOutcomes() {
  const sliderRef = useRef(null);

  const scroll = (dir) => {
    const el = sliderRef.current;
    if (!el) return;
    const card = el.querySelector("[data-card]");
    const cardWidth = card ? card.offsetWidth + 16 : 376;
    el.scrollBy({ left: dir * cardWidth, behavior: "smooth" });
  };

  return (
    <div
      className="bg-[#08090A] w-full font-fira-sans"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.10)" }}
    >
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid rgba(255,255,255,0.10)",
          borderRight: "1px solid rgba(255,255,255,0.10)",
        }}
      >
        {/* Header row — padded */}
        <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px] pt-14 pb-8">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-white/30 text-xs tracking-widest font-normal uppercase mb-3">
                Outcomes achieved
              </p>
              <h2 className="text-white text-[22px] md:text-[32px] font-medium leading-tight mb-2">
                Beyond the Classroom: Real-World Outcomes
              </h2>
              <p className="text-white/40 text-sm md:text-base font-normal max-w-xl">
                Real outcomes from learners who turned their ideas into solutions, products, and opportunities.
              </p>
            </div>

            {/* Arrow buttons — desktop only */}
            <div className="hidden md:flex items-center gap-2 flex-shrink-0 mt-2">
              <button
                type="button"
                onClick={() => scroll(-1)}
                className="w-9 h-9 flex items-center justify-center rounded-[4px] border border-white/20 text-white/50 hover:border-white/50 hover:text-white transition-colors"
                aria-label="Previous"
              >
                <ArrowIcon dir="left" />
              </button>
              <button
                type="button"
                onClick={() => scroll(1)}
                className="w-9 h-9 flex items-center justify-center rounded-[4px] border border-white/20 text-white/50 hover:border-white/50 hover:text-white transition-colors"
                aria-label="Next"
              >
                <ArrowIcon dir="right" />
              </button>
            </div>
          </div>
        </div>

        {/* Slider — first card aligns with heading, subsequent cards snap to left border */}
        <div
          ref={sliderRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-8 scroll-pl-4 md:scroll-pl-[60px]"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div className="flex-shrink-0 w-4 md:w-[60px]" />
          {outcomes.map((o) => (
            <OutcomeCard key={o.id} outcome={o} />
          ))}
          <div className="flex-shrink-0 w-4 md:w-[60px]" />
        </div>

        {/* Mobile arrows + bottom spacing */}
        <div className="px-4 md:px-[60px] pb-14">
          <div className="flex md:hidden items-center justify-center gap-3 mt-6">
            <button
              type="button"
              onClick={() => scroll(-1)}
              className="w-9 h-9 flex items-center justify-center rounded-[4px] border border-white/20 text-white/50 hover:border-white/50 hover:text-white transition-colors"
              aria-label="Previous"
            >
              <ArrowIcon dir="left" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              className="w-9 h-9 flex items-center justify-center rounded-[4px] border border-white/20 text-white/50 hover:border-white/50 hover:text-white transition-colors"
              aria-label="Next"
            >
              <ArrowIcon dir="right" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
