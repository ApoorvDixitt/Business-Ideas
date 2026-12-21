import PropTypes from "prop-types";
import { useReveal } from "../../../hooks/useReveal";
import { PH } from "../orchestrator/tasks-outcomes-icons";

const slot = (i) => ({ "--i": i });

/**
 * What You'll Learn as four steps in order (Agentic AI Workshop): one row of tall cards on desktop,
 * numbered 01-04: the glyph and number at the top, then the copy; a row subgrid keeps titles and
 * lines level across the row, with each card's hue rising from the bottom (index.css .tint-rise).
 * Two columns from 900 to 1199px; one column on mobile.
 */
export function LearnSteps({ cards, hues }) {
  const r = useReveal();
  return (
    <ol
      ref={r}
      data-reveal=""
      className="mt-12 grid grid-cols-4 gap-5 min-[900px]:max-[1199px]:grid-cols-2 mobile:mt-8 mobile:grid-cols-1 mobile:gap-3"
    >
      {cards.map((c, i) => {
        const h = hues[c.hue];
        return (
          <li
            key={c.b}
            style={{ ...slot(i), "--tint": h.deep }}
            className="tint-rise row-span-3 grid [grid-template-rows:subgrid] gap-y-3 rounded-[12px] border border-white/[.08] bg-[var(--dark-card,#0b0b0b)] p-6 pb-10 mobile:pb-6"
          >
            <div className="flex items-start justify-between pb-[68px] mobile:pb-5">
              <svg viewBox="0 0 256 256" aria-hidden="true" className="size-7" style={{ color: h.ink }} fill="currentColor" stroke="currentColor" strokeWidth={9} strokeLinejoin="round">
                <path d={PH[c.icon] ?? ""} />
              </svg>
              <span aria-hidden="true" className="text-[16px] leading-[100%] font-medium tabular-nums" style={{ color: h.ink }}>
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="text-[20px] leading-[130%] font-medium text-white mobile:text-[16px] mobile:leading-[140%]">{c.b}</h3>
            <p className="text-[16px] leading-[150%] text-white/[.64]">{c.t}</p>
          </li>
        );
      })}
    </ol>
  );
}

LearnSteps.propTypes = {
  cards: PropTypes.array.isRequired,
  hues: PropTypes.object.isRequired,
};
