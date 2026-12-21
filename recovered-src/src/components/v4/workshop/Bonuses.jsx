import PropTypes from "prop-types";
import { Container } from "../homepage/shared/Container";
import { useReveal } from "../../../hooks/useReveal";
import "./bonuses.css";

/**
 * Bonuses (Claude Workshop): what you take home, as a photo of the thing itself, then the title,
 * line and value. A dark band on the white page. Each photo settles in as the cards reveal.
 */
export function Bonuses({ content }) {
  const head = useReveal();
  const cards = useReveal();
  const one = useReveal();
  // One bonus: the whole section is one card. The bonus is the heading (eyebrow, its name, its line)
  // on the left, the photo on the right fading into the card. Mobile: the photo on top.
  if (content.items.length === 1) {
    const it = content.items[0];
    return (
      <section id="bonuses" aria-labelledby="bonuses-title" className="bg-v4-ink py-[120px] text-v4-cream mobile:py-20">
        <Container>
          <div ref={one} data-reveal="" className="bo-card bo-solo grid grid-cols-[5fr_7fr] overflow-clip rounded-[12px] border border-white/[.08] bg-[var(--dark-card,#0b0b0b)] mobile:flex mobile:flex-col-reverse">
            <div className="flex flex-col justify-center p-12 mobile:p-6 mobile:pt-2">
              <header className="flex flex-col gap-2" style={{ fontFeatureSettings: '"salt" 1' }}>
                <p className="text-[16px] leading-[160%] tracking-[1.75px] uppercase mobile:text-[12px] mobile:tracking-[1.5px]">{content.eyebrow}</p>
                <h2 id="bonuses-title" className="text-[40px] leading-[120%] font-medium mobile:text-[28px]">{it.title}</h2>
                <p className="mt-2 max-w-[40ch] text-[16px] leading-[150%] text-pretty text-white/[.64]">{it.line}</p>
              </header>
            </div>
            {it.image && (
              <div className="bo-photo">
                <img
                  src={it.image.src}
                  srcSet={`${it.image.srcMobile} 900w, ${it.image.src} 1600w`}
                  sizes="(max-width: 899px) 100vw, 680px"
                  alt={it.image.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            )}
          </div>
        </Container>
      </section>
    );
  }
  return (
    <section id="bonuses" aria-labelledby="bonuses-title" className="bg-v4-ink py-[120px] text-v4-cream mobile:py-20">
      <Container>
        <div ref={head} data-reveal="" className="mb-8 flex items-end justify-between gap-6 mobile:mb-6 mobile:flex-col mobile:items-start mobile:gap-3">
          <header className="flex flex-col gap-2" style={{ fontFeatureSettings: '"salt" 1' }}>
            <p className="text-[16px] leading-[160%] tracking-[1.75px] uppercase mobile:text-[12px] mobile:tracking-[1.5px]">{content.eyebrow}</p>
            <h2 id="bonuses-title" className="text-[40px] leading-[120%] font-medium mobile:text-[28px]">{content.title}</h2>
          </header>
          {content.delivery && (
            <p className="flex shrink-0 items-center gap-2 pb-2 text-[16px] leading-[150%] text-white/[.64] mobile:pb-0">
              <span aria-hidden="true" className="size-[6px] rounded-full bg-v4-lime" />
              {content.delivery}
            </p>
          )}
        </div>
        <ul ref={cards} data-reveal="" className="grid grid-cols-2 gap-5 mobile:grid-cols-1 mobile:gap-3">
          {content.items.map((it) => (
            <li key={it.title} className="bo-card flex flex-col overflow-clip rounded-[12px] border border-white/[.08] bg-[var(--dark-card,#0b0b0b)]">
              {it.image && (
                <div className="bo-photo">
                  <img
                    src={it.image.src}
                    srcSet={`${it.image.srcMobile} 900w, ${it.image.src} 1600w`}
                    sizes="(max-width: 899px) 100vw, 560px"
                    alt={it.image.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              )}
              <div className="flex flex-col gap-3 p-8 mobile:p-6">
                <div className="flex items-start justify-between gap-4 mobile:flex-col mobile:gap-2">
                  <h3 className="text-[24px] leading-[120%] font-medium mobile:text-[20px]">{it.title}</h3>
                  {it.value && (
                    <span className="mt-1 shrink-0 rounded-[8px] bg-v4-lime/[.12] px-3 py-1 text-[12px] leading-[150%] font-medium text-v4-lime tabular-nums mobile:order-first mobile:mt-0">
                      {it.value}
                    </span>
                  )}
                </div>
                <p className="text-[16px] leading-[150%] text-white/[.64]">{it.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

Bonuses.propTypes = { content: PropTypes.object.isRequired };
