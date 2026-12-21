import PropTypes from "prop-types";
import { Fragment } from "react";

const DEFAULT_PROGRAM_NAME = "Artificial Intelligence Applications for Business Leaders (previously called - AI for Founders and Business)";

const content = {
  title: "NSDC Recognised Program",
  lines: [
    "This course is delivered under our NSDC Training Partnership.",
  ],
  logos: [
    { src: "/images/v4/nsdc/nsdc1-dark.png", alt: "NSDC", w: 209, h: 209 },
    { src: "/images/v4/nsdc/nsdc2-dark.png", alt: "Emblem of India", w: 131, h: 206 },
    { src: "/images/v4/nsdc/nsdc3-dark.png", alt: "Skill India", w: 209, h: 178 },
  ],
};

// `content` replaces the default copy and logos; its lines are shown as given.
export function Nsdc({ programName = DEFAULT_PROGRAM_NAME, content: custom }) {
  const c = custom ?? content;
  const lines = custom ? c.lines : [...c.lines, `The corresponding NSDC program name is ${programName}`];
  return (
    <section aria-labelledby="nsdc-title" className="-mt-[84px] bg-black pb-[120px] text-white mobile:-mt-[60px] mobile:pb-20">
      <div className="mx-auto w-full max-w-[1440px] grid grid-cols-12 gap-x-[36px] px-[36px] mobile:grid-cols-6 mobile:gap-x-5 mobile:pl-[max(24px,env(safe-area-inset-left))] mobile:pr-[max(24px,env(safe-area-inset-right))]">
        <div className="col-start-2 col-end-12 min-w-0 mobile:col-span-full">
          <div className="flex items-center justify-between gap-12 rounded-[12px] border border-white/[.08] bg-[#0b0b0b] px-[72px] py-12 mobile:flex-col mobile:items-start mobile:gap-8 mobile:px-6 mobile:py-10">
            <div className="max-w-[640px]">
              <h2 id="nsdc-title" className="text-[24px] leading-[130%] font-medium">
                {c.title}
              </h2>
              {lines.map((l) => (
                <p key={l} className="mt-3 text-[16px] leading-[150%] text-white/[.64]">
                  {l}
                </p>
              ))}
            </div>
            <ul className="flex flex-none items-center gap-6 mobile:w-full mobile:justify-between mobile:gap-0">
              {c.logos.map((l, i) => (
                <Fragment key={l.src}>
                  {i > 0 && <li aria-hidden="true" className="h-16 w-px bg-white/[.12] mobile:h-12" />}
                  <li className="flex items-center">
                    <img src={l.src} alt={l.alt} width={l.w} height={l.h} loading="lazy" className="h-16 w-auto mobile:h-12" />
                  </li>
                </Fragment>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

Nsdc.propTypes = {
  programName: PropTypes.string,
  content: PropTypes.shape({
    title: PropTypes.string.isRequired,
    lines: PropTypes.arrayOf(PropTypes.string).isRequired,
    logos: PropTypes.array.isRequired,
  }),
};
