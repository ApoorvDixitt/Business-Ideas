import PropTypes from "prop-types";
import { CurriculumCard } from "./CurriculumCard";
import "./curriculum.css";
import { useTimezoneText } from "../../../hooks/useTimezoneText";

/**
 * Program schedule: one bar of unit tabs (days, months or levels) over a card.
 * Works for accelerators (days in weeks) and fellowships (months / levels).
 *
 * tone="dark"  — dark section background (#08090a), light header text (default)
 * tone="light" — white section background, dark header text
 *
 * Pass `content` matching the CurriculumContent shape (slots, weeks, days or levels, logos, backgrounds, labels).
 */
export function Curriculum({ content: rawContent, tone = "dark" }) {
  const content = useTimezoneText(rawContent);

  const bg = tone === "light" ? "#ffffff" : "#08090a";
  const toneClass = tone === "light" ? "cu-light" : "";

  const lightText = tone === "light" ? { color: "#08090a" } : {};
  const lightSub  = tone === "light" ? { color: "rgba(8,9,10,.6)" } : {};

  return (
    <section id="v4-curriculum" className={`cu ${toneClass}`} style={{ background: bg, overflow: tone === "light" ? "clip" : undefined, position: "relative", zIndex: 1 }} aria-labelledby="cu-h">
      <div className="cu-w">
        <div className="mx-auto w-full max-w-[1440px] grid grid-cols-12 gap-x-[36px] px-[36px] mobile:grid-cols-6 mobile:gap-x-5 mobile:pl-[max(24px,env(safe-area-inset-left))] mobile:pr-[max(24px,env(safe-area-inset-right))]">
          <div className="col-start-2 col-end-12 min-w-0 mobile:col-span-full">
            <header className="cu-hd">
              <p className="cu-ey" style={lightText}>{content.eyebrow}</p>
              <h2 id="cu-h" className="cu-ti" style={lightText}>{content.title}</h2>
              <p className="cu-su" style={lightSub}>{content.sub}</p>
            </header>
            <CurriculumCard content={content} />
          </div>
        </div>
      </div>
    </section>
  );
}

Curriculum.propTypes = {
  content: PropTypes.object.isRequired,
  tone: PropTypes.oneOf(["dark", "light"]),
};
