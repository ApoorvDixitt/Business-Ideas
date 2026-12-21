import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useReducedMotion } from "../../../hooks/useReducedMotion";

Certificate.propTypes = {
  content: PropTypes.shape({
    eyebrow: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    badge: PropTypes.string.isRequired,
    still: PropTypes.bool,
    image: PropTypes.shape({
      src: PropTypes.string.isRequired,
      alt: PropTypes.string.isRequired,
      width: PropTypes.number.isRequired,
      height: PropTypes.number.isRequired,
    }).isRequired,
  }).isRequired,
};

export function Certificate({ content }) {
  const reduced = useReducedMotion();
  const cardRef = useRef(null);
  const [seen, setSeen] = useState(false);
  const shown = seen || reduced || !!content.still;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (!e.isIntersecting) return; setSeen(true); io.disconnect(); },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const parts = content.body.split("**");

  return (
    <section aria-labelledby="cert-title" className="bg-black py-[120px] text-white mobile:py-20">
      <div className="mx-auto w-full max-w-[1440px] grid grid-cols-12 gap-x-[36px] px-[36px] mobile:grid-cols-6 mobile:gap-x-5 mobile:pl-[max(24px,env(safe-area-inset-left))] mobile:pr-[max(24px,env(safe-area-inset-right))]">
        <div className="col-start-2 col-end-12 min-w-0 mobile:col-span-full">
          <div
            ref={cardRef}
            className="relative overflow-hidden rounded-[12px] border border-white/[.08] bg-[#0b0b0b] min-h-[520px] grid grid-cols-10 gap-x-[36px] mobile:block mobile:min-h-0"
          >
            <div className="relative z-[1] col-span-5 flex flex-col justify-center py-[72px] pl-[72px] mobile:block mobile:px-6 mobile:pt-10 mobile:pb-0">
              <p className="text-[16px] leading-[160%] tracking-[1.75px] uppercase mobile:text-[12px] mobile:tracking-[1.5px]">{content.eyebrow}</p>
              <h2 id="cert-title" className="mt-2 text-[40px] leading-[120%] font-medium mobile:mt-2 mobile:text-[28px]">
                {content.title}
              </h2>
              <p className="mt-6 max-w-[440px] text-[16px] leading-[150%] text-white/[.64] mobile:mt-4">
                {parts.map((p, i) => (i % 2 ? <b key={i} className="font-medium text-white">{p}</b> : p))}
              </p>
              <div className="mt-8 flex mobile:mt-6">
                <span className="inline-flex h-9 items-center gap-2 rounded-[8px] border border-white/[.16] px-4 text-[12px] leading-[100%] font-medium tracking-[.04em] uppercase mobile:h-8 mobile:gap-1.5 mobile:px-2.5 mobile:tracking-[.02em]">
                  <svg viewBox="0 0 16 16" fill="none" className="size-4 flex-none" aria-hidden="true">
                    <circle cx="8" cy="8" r="7" stroke="#c4f64a" strokeWidth="1.2" />
                    <path d="M5 8.2l2 2 4-4.4" stroke="#c4f64a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {content.badge}
                </span>
              </div>
            </div>
            <div className="relative col-span-5 mobile:mt-10 mobile:h-[300px]">
              <div
                className={`absolute inset-x-0 top-16 mx-auto w-[min(440px,100%)] mobile:top-0 mobile:w-[min(280px,calc(100%-16px))] transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none ${
                  shown
                    ? "translate-y-0 opacity-100 hover-fine:-translate-y-2 hover-fine:duration-[400ms]"
                    : "translate-y-6 opacity-0"
                }`}
              >
                <div
                  className="relative rounded-[36px] p-[14px] mobile:rounded-[28px] mobile:p-2.5"
                  style={{
                    background: "linear-gradient(160deg,#2a2a2a,#121212 40%,#0e0e0e)",
                    boxShadow: "inset 0 0 0 1px rgba(255,255,255,.12),0 40px 80px -20px rgba(0,0,0,.8)",
                  }}
                >
                  <span aria-hidden="true" className="absolute left-1/2 top-1.5 -ml-0.5 size-1 rounded-full bg-[#2c2c2c] mobile:top-1" />
                  <div className="overflow-hidden rounded-[22px] mobile:rounded-[18px]" style={{ boxShadow: "0 0 0 1px rgba(196,246,74,.16)" }}>
                    <img
                      src={content.image.src}
                      alt={content.image.alt}
                      width={content.image.width}
                      height={content.image.height}
                      className="block h-auto w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
