import { useState } from "react";
import PropTypes from "prop-types";
import learners from "../../../data/cohortLearners.json";

const PAGE_SIZE = 8;
const MOBILE_INITIAL = 6;

const getInitialVisible = () =>
  typeof window !== "undefined" && window.innerWidth < 768 ? MOBILE_INITIAL : PAGE_SIZE;

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

function LearnerCard({ learner }) {
  return (
    <div className="bg-[#111111] border border-white/10 rounded-[4px] p-4 flex flex-col gap-4">
      <div className="flex items-start gap-3">
        <div className="w-[80px] h-[80px] flex-shrink-0 rounded-[4px] overflow-hidden">
          <img
            src={learner.image}
            alt={learner.name}
            className="w-full h-full object-cover object-top grayscale"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col justify-center pt-1">
          <p className="text-white text-sm md:text-base font-semibold leading-snug">
            {learner.name}
          </p>
          {learner.designation && (
            <p className="text-white/50 text-xs md:text-sm font-normal leading-snug mt-1">
              {learner.designation}
            </p>
          )}
        </div>
      </div>

      {learner.quote && (
        <p className="text-white/60 text-sm italic leading-relaxed flex-1">
          &ldquo;{learner.quote}&rdquo;
        </p>
      )}

      {learner.linkedin ? (
        <a
          href={learner.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 bg-[#1a1a1a] hover:bg-[#222] border border-white/10 rounded-[4px] px-4 py-[10px] transition-colors mt-auto"
        >
          <span className="bg-black text-white rounded-[4px] p-[4px] flex items-center justify-center">
            <LinkedInIcon />
          </span>
          <span className="text-white text-[13px] font-normal">LinkedIn</span>
        </a>
      ) : (
        <div className="w-full flex items-center justify-center gap-2 bg-[#1a1a1a] border border-white/10 rounded-[4px] px-4 py-[10px] opacity-30 cursor-default mt-auto">
          <span className="bg-black text-white rounded-[4px] p-[4px] flex items-center justify-center">
            <LinkedInIcon />
          </span>
          <span className="text-white text-[13px] font-normal">LinkedIn</span>
        </div>
      )}
    </div>
  );
}

LearnerCard.propTypes = {
  learner: PropTypes.shape({
    id: PropTypes.number,
    image: PropTypes.string,
    name: PropTypes.string,
    designation: PropTypes.string,
    quote: PropTypes.string,
    linkedin: PropTypes.string,
  }).isRequired,
};

export default function CohortDirectory() {
  const [visible, setVisible] = useState(getInitialVisible);
  const visibleLearners = learners.slice(0, visible);
  const hasMore = visible < learners.length;

  return (
    <div
      id="directory"
      className="bg-[#08090A] w-full font-fira-sans"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.20)" }}
    >
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid rgba(255,255,255,0.20)",
          borderRight: "1px solid rgba(255,255,255,0.20)",
        }}
      >
        <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px] py-14">
          {/* Header */}
          <div className="mb-10">
            <p className="text-white/40 text-[13px] tracking-[1.75px] font-normal uppercase mb-3">
              Cohort learners
            </p>
            <h2 className="text-white text-[22px] md:text-[32px] font-medium leading-tight mb-2">
              Fellows of AIGF Cohort 7
            </h2>
            <p className="text-white/50 text-sm md:text-base font-normal max-w-xl">
              The people behind the products — builders, thinkers, and domain experts from across the world.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {visibleLearners.map((learner) => (
              <LearnerCard key={learner.id} learner={learner} />
            ))}
          </div>

          {/* Load more */}
          {hasMore && (
            <div className="flex justify-center mt-10">
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="bg-transparent border border-white/30 text-white font-normal px-8 py-[10px] rounded-[4px] text-sm md:text-base hover:bg-white/10 transition-all duration-300"
              >
                Load more
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
