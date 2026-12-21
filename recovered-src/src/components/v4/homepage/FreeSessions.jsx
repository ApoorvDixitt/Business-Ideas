import PropTypes from "prop-types";
import { freeSessions as c } from "../../../content/v4/freeSessions";
import { Container } from "./shared/Container";

// The copy, laid out with the styles of whichever site it is on.
function Copy({ cls }) {
  return (
    <>
      {c.intro.map((t) => (
        <p key={t} className={cls.body}>{t}</p>
      ))}

      <p className={cls.lead}>{c.choicesLead}</p>
      <ol className={`${cls.body} flex list-decimal flex-col gap-2 pl-5`}>
        {c.choices.map((t) => (
          <li key={t} className="pl-1">{t}</li>
        ))}
      </ol>

      {c.afterChoices.map((t) => (
        <p key={t} className={cls.body}>{t}</p>
      ))}

      <p className={cls.lead}>{c.getsLead}</p>
      <ul className={`${cls.body} flex list-disc flex-col gap-2 pl-5`}>
        {c.gets.map((g) => (
          <li key={g.lead} className="pl-1">
            <strong className={cls.strong}>{g.lead}</strong> {g.text}
          </li>
        ))}
      </ul>

      <h3 className={cls.sub}>{c.offersTitle}</h3>
      {c.offersIntro.map((t) => (
        <p key={t} className={cls.body}>{t}</p>
      ))}
      <p className={cls.body}>{c.offersLead}</p>
      <ul className={`${cls.body} flex list-disc flex-col gap-2 pl-5`}>
        {c.offersList.map((t) => (
          <li key={t} className="pl-1">{t}</li>
        ))}
      </ul>
      {c.offers.map((t) => (
        <p key={t} className={cls.body}>{t}</p>
      ))}
    </>
  );
}

Copy.propTypes = { cls: PropTypes.object.isRequired };

// New site: same type scale and colours as the v4 FAQ answers.
const NEW = {
  body: "text-[16px] leading-[150%] text-[rgba(8,9,10,0.64)]",
  lead: "text-[16px] leading-[150%] font-medium text-v4-ink",
  strong: "font-medium text-v4-ink",
  sub: "mt-4 text-[24px] leading-[120%] font-medium text-v4-ink mobile:text-[20px]",
};

// Dark program pages: cream text on ink, like their dark FAQ.
const DARK = {
  body: "text-[16px] leading-[150%] text-[rgba(250,254,241,0.64)]",
  lead: "text-[16px] leading-[150%] font-medium text-v4-cream",
  strong: "font-medium text-v4-cream",
  sub: "mt-4 text-[24px] leading-[120%] font-medium text-v4-cream mobile:text-[20px]",
};

// Old site: same look as its FAQ section (black text, 30/38px heading, black/70 body).
const OLD = {
  body: "text-black/70",
  lead: "font-medium text-black",
  strong: "font-medium text-black",
  sub: "mt-4 text-[22px] md:text-[26px] font-medium text-black",
};

// Text-only section that sits above the FAQ on both homepages.
export function FreeSessions({ variant = "new", tone = "light" }) {
  const dark = tone === "dark";
  if (variant === "old") {
    // Full-width section with lines and side gutters, like the old FAQ below it (which draws the bottom line).
    return (
      <div
        data-section-theme="light"
        className="w-full bg-white font-fira-sans"
        style={{ borderTop: "1px solid #08090A33" }}
      >
        <div className="gutter-x" style={{ borderLeft: "1px solid #08090A33", borderRight: "1px solid #08090A33" }}>
          <div className="px-4 py-16 md:pl-[60px] md:pr-[60px]">
            <div className="flex flex-col gap-12 md:flex-row">
              <div className="md:w-[35%]">
                <h2 id="free-sessions-title" className="text-[30px] font-medium text-black md:text-[38px]">
                  {c.title}
                </h2>
              </div>
              <div className="flex flex-col gap-4 md:w-[65%]">
                <Copy cls={OLD} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-labelledby="v4-free-sessions-title"
      className={`relative z-10 pt-[120px] font-fira-sans mobile:pt-[60px] ${dark ? "bg-v4-ink text-v4-cream" : "bg-white text-v4-ink"}`}
    >
      <Container>
        {/* The box hangs 48px outside the container so the title and text line up with the FAQ below (370px + 610px columns). */}
        <div className={`-mx-12 flex items-start justify-between gap-9 rounded-[12px] border p-12 mobile:mx-0 mobile:flex-col mobile:justify-start mobile:gap-6 mobile:p-5 ${dark ? "border-white/[.16] bg-white/[.04]" : "border-[rgba(8,9,10,0.16)] bg-[rgba(8,9,10,0.04)]"}`}>
          <h2
            id="v4-free-sessions-title"
            className="w-[370px] shrink-0 text-[40px] leading-[120%] font-medium mobile:w-full mobile:text-[28px]"
            style={{ fontFeatureSettings: '"salt" 1' }}
          >
            {c.title}
          </h2>
          <div className="flex w-[610px] shrink-0 flex-col gap-4 mobile:w-full">
            <Copy cls={dark ? DARK : NEW} />
          </div>
        </div>
      </Container>
    </section>
  );
}

FreeSessions.propTypes = { variant: PropTypes.oneOf(["old", "new"]), tone: PropTypes.oneOf(["light", "dark"]) };
