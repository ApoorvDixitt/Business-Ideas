import { useEffect, useRef } from "react";
import "./careers-hero.css";

export function CareersHero() {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      card.classList.add("ch-in");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !card.classList.contains("ch-in")) {
            card.classList.remove("ch-in");
            void card.offsetWidth;
            requestAnimationFrame(() => card.classList.add("ch-in"));
          }
        });
      },
      { threshold: 0.2 },
    );
    io.observe(card);
    return () => io.disconnect();
  }, []);

  return (
    <section className="ch-sec font-fira-sans" aria-labelledby="careers-h1">
      <div ref={cardRef} className="ch-card">

        {/* Media */}
        <div className="ch-media">
          <img
            src="/careers/hero.webp"
            alt=""
            aria-hidden="true"
            decoding="async"
            className="ch-img"
          />
          {/* Progressive blur — mobile only */}
          <div className="ch-blur-wrap" aria-hidden="true">
            <i className="ch-pb ch-pb1" />
            <i className="ch-pb ch-pb2" />
            <i className="ch-pb ch-pb3" />
            <i className="ch-pb ch-pb4" />
            <i className="ch-pb ch-pb5" />
            <i className="ch-pb ch-pb6" />
          </div>
        </div>

        {/* Scrim */}
        <div className="ch-scrim" aria-hidden="true" />

        {/* Copy */}
        <div className="ch-copy">
          <h1 id="careers-h1" className="ch-h1 ch-r">
            Join a Culture of{" "}
            <span className="ch-br">Figuring Things Out</span>
          </h1>
          <p className="ch-sub ch-r">
            If that sounds like the way you work, take a look at the roles we're hiring for.
          </p>
          <div className="ch-ctas ch-r">
            <a href="#open-roles" className="ch-btn">
              View open roles
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
