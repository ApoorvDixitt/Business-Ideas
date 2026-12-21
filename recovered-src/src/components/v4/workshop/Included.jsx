import PropTypes from "prop-types";
import { Container } from "../homepage/shared/Container";
import { useReveal } from "../../../hooks/useReveal";
import { PH } from "../orchestrator/tasks-outcomes-icons";
import "./included.css";

// Phosphor Bold "check", for the ticks.
const CHECK = "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z";

/**
 * What's included (Claude Workshop): a checklist that makes a free session feel like a lot. Desktop:
 * the title on the left, sticky while the cards scroll past on the right. Each point is its own white
 * card; as the stack reveals, each card's box ticks in turn (fills with its hue, the check wipes in).
 * A Phosphor glyph in the card's hue closes each card; the tools card shows the tools' marks.
 * Reduced motion: ticked from the start. Mobile: one column, header then cards.
 */
export function Included({ content }) {
  const list = useReveal({ threshold: 0.15 });
  return (
    <section id="included" aria-labelledby="included-title" className="bg-[var(--light-surface,#F3F3F1)] py-[120px] text-v4-ink mobile:py-20">
      <Container grid>
        <div className="col-span-4">
          <div className="sticky top-[120px] mobile:static">
            <header className="flex flex-col gap-2" style={{ fontFeatureSettings: '"salt" 1' }}>
              <p className="text-[16px] leading-[160%] tracking-[1.75px] uppercase mobile:text-[12px] mobile:tracking-[1.5px]">{content.eyebrow}</p>
              <h2 id="included-title" className="text-[40px] leading-[120%] font-medium whitespace-pre-line mobile:text-[28px]">{content.title}</h2>
              {content.sub && <p className="text-[16px] leading-[150%] text-v4-ink/[.64]">{content.sub}</p>}
            </header>
          </div>
        </div>
        <ul ref={list} data-reveal="" className="in-list col-span-6 flex flex-col gap-3 mobile:mt-10">
          {content.items.map((it) => {
            const h = content.hues[it.hue];
            return (
              <li
                key={it.title}
                className="in-row grid grid-cols-[28px_1fr_28px] items-start gap-x-5 rounded-[12px] border border-v4-ink/[.08] bg-white px-8 py-7 mobile:grid-cols-[28px_1fr] mobile:gap-x-4 mobile:px-5 mobile:py-5"
                style={{ "--hl": h?.line, "--hg": h?.glow, "--ha": h?.a, "--he": h?.edge }}
              >
                <span className="in-box" aria-hidden="true">
                  <svg viewBox="0 0 256 256" fill="currentColor"><path d={CHECK} /></svg>
                </span>
                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="text-[20px] leading-[130%] font-medium text-balance">{it.title}</h3>
                  <p className="text-[16px] leading-[150%] text-pretty text-v4-ink/[.64]">{it.line}</p>
                  {it.logos && (
                    <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tools">
                      {it.logos.map((l) => (
                        <li key={l.name} title={l.name} className="grid size-8 place-items-center rounded-[8px] bg-v4-chip">
                          <img src={l.src} alt={l.name} className="size-[18px] object-contain" loading="lazy" />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <svg viewBox="0 0 256 256" aria-hidden="true" className="size-7 mobile:hidden" fill="currentColor" style={{ color: h?.text }}>
                  <path d={PH[it.icon] ?? ""} />
                </svg>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

Included.propTypes = { content: PropTypes.object.isRequired };
