import { useId, useState } from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { faq as defaultFaq } from "../../../content/v4/faq";
import { v4EngMastermindFaq } from "../../../data/faqs";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { useReveal } from "../../../hooks/useReveal";
import { playTick } from "../../../lib/v4/sound";
import { useTrack } from "../../../hooks/useTrack";
import { Container } from "./shared/Container";
import { useTimezoneText } from "../../../hooks/useTimezoneText";

const EASE_OUT = [0.23, 1, 0.32, 1];

export function Faq({ content: rawContent, tone = "light" }) {
  const content = useTimezoneText(rawContent);
  const [open, setOpen] = useState(null);
  const reducedMotion = useReducedMotion();
  const uid = useId();
  const items = useReveal();
  const dark = tone === "dark";
  const { track } = useTrack();
  // When no content is passed (homepage), swap based on track
  const data = content ?? (track === "eng" ? v4EngMastermindFaq : defaultFaq);
  // Program pages: optional topic filter. Items carry a `topic`; the first filter is selected on load.
  const [filter, setFilter] = useState(0);
  const filters = data.filters;
  const shown = filters ? data.items.filter((it) => it.topic === filters[filter]) : data.items;
  const pick = (k) => {
    if (k === filter) return;
    setFilter(k);
    setOpen(null);
    playTick(false);
  };

  const skin = dark
    ? {
        section: "bg-v4-ink text-v4-cream",
        item: "border-white/[.16] bg-white/[.04]",
        icon: "invert",
        answer: "text-[rgba(250,254,241,0.64)]",
      }
    : {
        section: "bg-white text-v4-ink",
        item: "border-[rgba(8,9,10,0.3)] bg-[rgba(8,9,10,0.04)] mobile:bg-[rgba(255,255,255,0.04)]",
        icon: "",
        answer: "text-[rgba(8,9,10,0.64)]",
      };

  return (
    <section
      aria-labelledby="v4-faq-title"
      className={`relative z-10 pt-[120px] pb-[120px] font-fira-sans mobile:pt-[60px] mobile:pb-[93px] ${skin.section}`}
    >
      <Container className="flex items-start justify-between gap-9 mobile:flex-col mobile:justify-start mobile:gap-8">
        <div className="w-[370px] shrink-0 flex flex-col gap-2 mobile:w-full" style={{ fontFeatureSettings: '"salt" 1' }}>
          <p className="text-[16px] leading-[160%] tracking-[1.75px] uppercase mobile:text-[12px]">
            {data.eyebrow}
          </p>
          <h2 id="v4-faq-title" className="text-[40px] leading-[120%] font-medium mobile:text-[28px]">
            {data.title}
          </h2>
        </div>

        <div className={filters ? "w-[610px] min-w-0 shrink mobile:w-full" : "contents"}>
        {filters && <FaqFilters filters={filters} active={filter} onPick={pick} />}
        <ul ref={items} data-reveal="" className={`flex ${filters ? "w-full" : "w-[610px]"} flex-col gap-[14.4px] [--reveal-step:50ms] [--reveal-y:12px] mobile:w-full mobile:gap-4`}>
          {shown.map((item, i) => {
            const isOpen = open === i;
            const panelId = `${uid}-panel-${i}`;
            return (
              <li
                key={filters ? `${filter}-${item.q}` : item.q}
                className={`rounded-[12px] border ${skin.item}${filters ? " faq-in" : ""}`}
                style={filters ? { animationDelay: `${i * 35}ms` } : undefined}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-[12px] p-4 text-left text-[16px] leading-[135%] tracking-[0.08px] focus-visible:-outline-offset-2 mobile:items-start"
                  >
                    <span>{item.q}</span>
                    <img
                      src="/images/v4/homepage/faq/plus.svg"
                      alt=""
                      width={16}
                      height={16}
                      className={`mr-[6px] size-4 shrink-0 mobile:mt-[2px] mobile:mr-0 mobile:size-[13.71px] ${skin.icon}`}
                      style={{
                        transform: isOpen ? "rotate(45deg)" : "none",
                        transition: reducedMotion ? "none" : "transform 300ms cubic-bezier(0.23, 1, 0.32, 1)",
                      }}
                    />
                  </button>
                </h3>
                <motion.div
                  id={panelId}
                  role="region"
                  aria-hidden={!isOpen}
                  initial={false}
                  animate={
                    isOpen
                      ? { height: "auto", opacity: 1 }
                      : { height: 0, opacity: 0, transitionEnd: { visibility: "hidden" } }
                  }
                  style={isOpen ? { visibility: "visible" } : undefined}
                  transition={{ duration: reducedMotion ? 0 : 0.3, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <div className={`px-4 pb-4 text-[16px] leading-[150%] ${skin.answer}`}>
                    {item.a}
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ul>
        </div>
      </Container>
    </section>
  );
}

/** Topic filter (dark program pages): a row of tabs above the questions. The selected tab fills cream;
 *  the rest are outlined. Mobile: the same row, scrolling sideways. */
function FaqFilters({ filters, active, onPick }) {
  return (
    <div className="mb-6 flex overflow-x-auto [scrollbar-width:none] mobile:-mx-6 mobile:mb-4 mobile:px-6 [&::-webkit-scrollbar]:hidden">
      <div role="group" aria-label="Topics" className="flex shrink-0 gap-2">
        {filters.map((f, k) => (
          <button
            key={f}
            type="button"
            aria-pressed={k === active}
            onClick={() => onPick(k)}
            className={`h-10 cursor-pointer rounded-[8px] border px-4 text-[16px] leading-[100%] font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[.97] ${
              k === active ? "border-v4-cream bg-v4-cream text-v4-ink" : "border-white/[.16] text-v4-cream/[.64] hover-fine:hover:border-white/[.32] hover-fine:hover:text-v4-cream"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <span aria-hidden="true" className="hidden w-6 shrink-0 mobile:block" />
    </div>
  );
}

FaqFilters.propTypes = {
  filters: PropTypes.arrayOf(PropTypes.string).isRequired,
  active: PropTypes.number.isRequired,
  onPick: PropTypes.func.isRequired,
};
