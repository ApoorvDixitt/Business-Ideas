import { useState } from "react";
import PropTypes from "prop-types";
import testimonials from "../../../data/cohortTestimonials.json";

const PAGE_SIZE = 8;
const MOBILE_INITIAL = 6;

function TestimonialCard({ item }) {
  return (
    <div
      className="bg-white rounded-[4px] p-5 flex flex-col gap-3 break-inside-avoid mb-4"
      style={{ border: "1px solid rgba(8,9,10,0.12)" }}
    >
      <div className="flex items-center gap-3">
        {item.image && (
          <div className="w-10 h-10 flex-shrink-0 rounded-full overflow-hidden">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover object-top grayscale"
              loading="lazy"
            />
          </div>
        )}
        <div>
          <p className="text-black md:text-base text-sm font-semibold leading-snug">
            {item.name}
          </p>
          {item.designation && (
            <p className="text-black/40 text-xs md:text-sm font-normal mt-[2px] leading-snug">
              {item.designation}
            </p>
          )}
        </div>
      </div>
      <p className="text-black/70 text-sm font-normal leading-relaxed">
        {item.text}
      </p>
    </div>
  );
}

TestimonialCard.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number,
    image: PropTypes.string,
    name: PropTypes.string,
    designation: PropTypes.string,
    text: PropTypes.string,
  }).isRequired,
};

export default function CohortTestimonials() {
  const [visible, setVisible] = useState(MOBILE_INITIAL);
  const hasMore = visible < testimonials.length;

  return (
    <div
      id="testimonials"
      data-section-theme="light"
      className="w-full bg-white font-fira-sans"
      style={{
        borderTop: "1px solid #08090A33",
        borderBottom: "1px solid #08090A33",
      }}
    >
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid #08090A33",
          borderRight: "1px solid #08090A33",
        }}
      >
        <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px] py-14">
          {/* Header */}
          <div className="mb-10">
            <p className="text-black text-sm tracking-[1.75px] font-normal uppercase mb-3">
              Hear from learners
            </p>
            <h2 className="text-black text-[22px] md:text-[32px] font-medium leading-tight mb-2">
              From stuck to shipping.
            </h2>
            <p className="text-black/50 text-sm md:text-base font-normal max-w-xl">
              Feedback and outcomes from fellows and mentors across our cohorts.
            </p>
          </div>

          {/* Mobile: paginated */}
          <div className="md:hidden columns-1 gap-4">
            {testimonials.slice(0, visible).map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>

          {/* Desktop: all cards, masonry */}
          <div className="hidden md:block columns-2 xl:columns-4 gap-4">
            {testimonials.map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>

          {/* Load more: mobile only */}
          {hasMore && (
            <div className="flex md:hidden justify-center mt-10">
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="bg-transparent border border-black/20 text-black font-normal px-8 py-[10px] rounded-[4px] text-sm hover:bg-black/5 transition-all duration-300"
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
