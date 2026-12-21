import PropTypes from "prop-types";
import { CtaLink } from "../shared/CtaLink";
import { useTimezoneText } from "../../../hooks/useTimezoneText";

function Icon({ src, size = 20, className = "" }) {
  const mask = `url(${src}) center / contain no-repeat`;
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{ width: size, height: size, mask, WebkitMask: mask }}
    />
  );
}


// White-page variant (content.light): the same markup, with the dark palette's classes swapped.
const LIGHT_MAP = [
  [/(?<![\w-])text-white\/\[\.44\]/g, "text-[rgba(8,9,10,.52)]"],
  [/(?<![\w-])text-white\/\[\.64\]/g, "text-[rgba(8,9,10,.64)]"],
  [/(?<![\w-])text-white(?![\w/[-])/g, "text-v4-ink"],
  [/border-white\/\[\.08\]/g, "border-[rgba(8,9,10,.08)]"],
  [/border-white\/\[\.16\]/g, "border-[rgba(8,9,10,.2)]"],
  [/bg-\[#0b0b0b\]/g, "bg-[var(--light-surface,#F3F3F1)]"],
  [/(?<![\w-])bg-black/g, "bg-white"],
  [/(?<![\w-])mb-12 mobile:mb-8/g, "mb-8"],
];
const lighten = (s) => LIGHT_MAP.reduce((out, [re, to]) => out.replace(re, to), s);

const btn =
  "flex h-12 items-center justify-center whitespace-nowrap rounded-[8px] border border-transparent px-6 text-[16px] leading-[100%] font-medium transition-[background-color,border-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-v4-lime";

export function Pricing({ content: rawContent }) {
  const c = useTimezoneText(rawContent);
  const rowCount = c.included[0].length;
  const flat = [...c.included[0], ...c.included[1]];
  const L = !!c.light;
  const k = (s) => (L ? lighten(s) : s);
  const iconTone = k(c.iconTone === "white" ? "text-white" : "text-v4-lime");

  return (
    <section
      id="pricing"
      aria-labelledby="enrol-title"
      className={k("bg-black py-[120px] text-white [font-variant-numeric:tabular-nums] mobile:py-20")}
    >
      <div className={k("mx-auto w-full max-w-[1440px] grid grid-cols-12 gap-x-[36px] px-[36px] mobile:grid-cols-6 mobile:gap-x-5 mobile:pl-[max(24px,env(safe-area-inset-left))] mobile:pr-[max(24px,env(safe-area-inset-right))]")}>
        <div className={k("col-start-2 col-end-12 min-w-0 mobile:col-span-full")}>
          <header className={k("mb-12 mobile:mb-8")}>
            <p className={k("text-[16px] leading-[160%] tracking-[1.75px] uppercase mobile:text-[12px] mobile:tracking-[1.5px]")}>{c.eyebrow}</p>
            <h2
              id="enrol-title"
              className={k("mt-2 text-[40px] leading-[120%] font-medium mobile:mt-2 mobile:text-[28px]")}
            >
              {c.title}
            </h2>
          </header>

          <div className={k("grid grid-cols-10 gap-x-[36px] overflow-hidden rounded-[12px] border border-white/[.08] bg-[#0b0b0b] mobile:flex mobile:flex-col")}>
            {/* Included */}
            <div className={k("col-span-6 flex flex-col py-10 pr-0 pl-10 mobile:order-2 mobile:px-6 mobile:pt-3 mobile:pb-5")}>
              <div className={k("flex items-baseline justify-between gap-4 border-b border-white/[.08] pb-5 mobile:flex-col mobile:items-stretch mobile:justify-start mobile:gap-1 mobile:pb-3")}>
                <p className={k("text-[20px] leading-[130%] font-medium")}>{c.cardTitle}</p>
                <p className={k("text-[12px] leading-[150%] text-white/[.44]")}>
                  {c.cohortMetaPrefix} {c.cohortStart}
                </p>
              </div>
              {/* desktop: 2 columns filled top to bottom */}
              <ul
                className={k("grid grid-flow-col grid-cols-2 gap-x-8 mobile:hidden")}
                style={{ gridTemplateRows: `repeat(${rowCount}, auto)` }}
              >
                {flat.map((it, i) => (
                  <li
                    key={it.label}
                    className={k(`flex items-center gap-3 py-4 text-[16px] leading-[140%] ${(i + 1) % rowCount === 0 ? "" : "border-b border-white/[.08]"}`)}
                  >
                    <Icon src={it.icon} className={iconTone} />
                    {it.label}
                  </li>
                ))}
              </ul>
              {/* mobile: one column */}
              <ul className={k("hidden mobile:block")}>
                {flat.map((it, i) => (
                  <li
                    key={it.label}
                    className={k(`flex items-center gap-3 py-3 text-[16px] leading-[140%] ${i === flat.length - 1 ? "" : "border-b border-white/[.08]"}`)}
                  >
                    <Icon src={it.icon} className={iconTone} />
                    {it.label}
                  </li>
                ))}
              </ul>
              {c.nsdc && <p className={k("mt-auto pt-5 text-[12px] leading-[150%] text-white/[.44]")}>{c.nsdc}</p>}
              {c.bonus && <Bonus b={c.bonus} />}
            </div>

            {/* Price panel */}
            <div
              className={k("relative col-span-4 m-4 ml-0 flex flex-col overflow-hidden rounded-[8px] border border-white/[.08] p-8 mobile:order-1 mobile:m-3 mobile:p-6")}
              style={{ background: L ? "#fff" : "linear-gradient(200deg,#1c1c1c 0%,#121212 38%,#0e0e0e 100%)" }}
            >
              <div
                aria-hidden="true"
                className={k("pointer-events-none absolute inset-0")}
                style={{
                  background:
                    L ? "none" : "radial-gradient(ellipse 60% 45% at 92% 0%, rgba(255,255,255,.07), rgba(255,255,255,0) 100%)",
                }}
              />
              <p className={k("relative text-[12px] leading-[150%] text-white/[.44]")}>{c.feeLabel}</p>
              <p className={k("relative mt-2 text-[48px] leading-[100%] font-medium tracking-[-.02em] [font-variant-numeric:tabular-nums]")}>
                {c.fullFee}
              </p>
              <p className={k("relative mt-3 text-[16px] leading-[150%] text-white/[.64]")}>{c.plansLine}</p>
              <div className={k("relative mt-auto flex flex-col gap-3 pt-8 mobile:pt-6")}>
                <CtaLink
                  href={c.primaryCta.href}
                  className={k(`${btn} bg-v4-lime text-black hover-fine:hover:bg-[#d3fa6f] active:bg-[#afe03a]`)}
                >
                  {c.primaryCta.label}
                </CtaLink>
                {c.secondaryCta && (
                  <CtaLink
                    href={c.secondaryCta.href}
                    className={k(`${btn} border-white/[.16] text-white hover-fine:hover:border-white/[.32] hover-fine:hover:bg-white/[.04] active:bg-white/[.08]`)}
                  >
                    {c.secondaryCta.label}
                  </CtaLink>
                )}
              </div>
              {c.refund && (
                <p className={k("relative mt-4 flex items-center justify-center gap-2 text-[12px] leading-[150%] text-white/[.44]")}>
                  <Icon src={c.refund.icon} size={16} />
                  {c.refund.label}
                </p>
              )}
            </div>

            {/* Steps */}
            {c.steps.length > 0 && (
            <ol
              aria-label={c.stepsLabel}
              className={k(`col-span-full grid border-t border-white/[.08] mobile:order-3 mobile:![grid-template-columns:repeat(1,minmax(0,1fr))] ${c.steps.length === 4 ? "grid-cols-4" : "grid-cols-3"}`)}
            >
              {c.steps.map((s, i) => (
                <li
                  key={s.title}
                  className={k(`flex gap-4 border-l border-white/[.08] px-8 py-6 first:border-l-0 mobile:border-l-0 mobile:px-6 mobile:py-4 ${i > 0 ? "mobile:border-t mobile:border-white/[.08]" : ""}`)}
                >
                  {s.number ? (
                    <span className={k("mt-0.5 w-5 shrink-0 text-[16px] leading-[140%] font-medium text-white/[.44] tabular-nums")}>{s.number}</span>
                  ) : (
                    s.icon && <Icon src={s.icon} className={k("mt-0.5 text-white/[.64]")} />
                  )}
                  <div>
                    <p className={k("text-[16px] leading-[140%] font-medium")}>{s.title}</p>
                    {(s.description || (i === 0 && c.bookingConfirmed)) && (
                      <p className={k("mt-1 text-[12px] leading-[150%] text-white/[.44] tabular-nums")}>
                        {i === 0 && c.bookingConfirmed ? `${c.bookingAmount} holds your place` : s.description}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            )}
          </div>

          {/* Scholarships (fellowship only) */}
          {c.scholarships && (
            <div className={k("mt-3 grid grid-cols-10 gap-x-[36px] rounded-[12px] border border-white/[.08] bg-[#0b0b0b] px-10 py-8 mobile:block mobile:p-6")}>
              <div className={k("col-span-3")}>
                <p className={k("text-[20px] leading-[130%] font-medium")}>{c.scholarships.title}</p>
                <p className={k("mt-2 text-[12px] leading-[150%] text-white/[.44]")}>{c.scholarships.note}</p>
              </div>
              <ul
                className={k("col-span-7 grid gap-x-6 mobile:mt-4 mobile:![grid-template-columns:repeat(1,minmax(0,1fr))] mobile:gap-0")}
                style={{ gridTemplateColumns: `repeat(${c.scholarships.categories.length}, minmax(0, 1fr))` }}
              >
                {c.scholarships.categories.map((cat) => (
                  <li
                    key={cat.title}
                    className={k("min-[1024px]:border-l min-[1024px]:border-white/[.08] min-[1024px]:pl-6 min-[1024px]:first:border-l-0 min-[1024px]:first:pl-0 mobile:flex mobile:gap-4 mobile:border-t mobile:border-white/[.08] mobile:py-4 mobile:last:pb-0")}
                  >
                    <Icon src={cat.icon} className={k("text-white mobile:mt-0.5")} />
                    <div>
                      <p className={k("mt-3 text-[16px] leading-[140%] font-medium mobile:mt-0")}>{cat.title}</p>
                      <p className={k("mt-2 text-[12px] leading-[150%] text-white/[.64] mobile:mt-1 mobile:text-white/[.44]")}>{cat.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {c.defer && <Defer d={c.defer} />}
        </div>
      </div>
    </section>
  );
}

/** Line under the included columns, with one linked phrase. */
function Bonus({ b }) {
  const at = b.link ? b.text.indexOf(b.link) : -1;
  const before = at < 0 ? b.text : b.text.slice(0, at);
  const after = at < 0 ? "" : b.text.slice(at + b.link.length);
  return (
    <p className="mt-auto pt-5 text-[12px] leading-[150%] text-white/[.64]">
      {before}
      {at >= 0 && (
        <a
          href={b.href}
          className="text-white underline decoration-white/[.32] underline-offset-4 transition-[text-decoration-color] duration-200 hover-fine:hover:decoration-v4-lime"
        >
          {b.link}
        </a>
      )}
      {after}
    </p>
  );
}

Bonus.propTypes = {
  b: PropTypes.shape({ text: PropTypes.string.isRequired, link: PropTypes.string, href: PropTypes.string }).isRequired,
};

/** Defer row: its own card 12px below the pricing card. Text left, "{from} → {to}" right; stacked on mobile. */
function Defer({ d }) {
  const pill = "inline-flex h-8 items-center rounded-[8px] border border-white/[.16] px-3 text-[12px] leading-[100%] font-medium whitespace-nowrap";
  return (
    <div className="mt-3 flex items-center justify-between gap-6 rounded-[12px] border border-white/[.08] bg-[#0b0b0b] px-10 py-8 mobile:flex-col mobile:items-start mobile:gap-4 mobile:p-6">
      <p className="text-[16px] leading-[150%] font-medium">{d.text}</p>
      <p className="flex shrink-0 items-center gap-2 text-white/[.64]">
        <span className={pill}>{d.from}</span>
        <span aria-hidden="true">→</span>
        <span className={`${pill} text-white`}>{d.to}</span>
      </p>
    </div>
  );
}

Defer.propTypes = {
  d: PropTypes.shape({ text: PropTypes.string.isRequired, from: PropTypes.string.isRequired, to: PropTypes.string.isRequired }).isRequired,
};
