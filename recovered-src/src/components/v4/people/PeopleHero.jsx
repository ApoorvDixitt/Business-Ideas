import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { Container } from "../homepage/shared/Container";
import "./people-hero.css";

// Gumlet player, plays once. Not background=true: that mode forces the video to loop.
const VIDEO_SRC =
  "https://play.gumlet.io/embed/6ae98f0a11835e0e95468b50?autoplay=true&loop=false&disable_player_controls=true";
const POSTER = "/people-culture/hero-poster.webp";

export function PeopleHero({ headline, sub }) {
  const secRef = useRef(null);

  // Reveal once the player has loaded (or after 700ms if it is slow).
  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;
    const show = () => requestAnimationFrame(() => requestAnimationFrame(() => sec.classList.add("pch-ready")));
    const t = setTimeout(show, 700);
    sec.addEventListener("pch-video-load", show, { once: true });
    return () => {
      clearTimeout(t);
      sec.removeEventListener("pch-video-load", show);
    };
  }, []);

  return (
    <section
      ref={secRef}
      className="pch-sec bg-white font-fira-sans"
      aria-label="About Us"
    >
      <Container>
        <div className="pch-card" style={{ padding: "64px" }}>
          {/* Video --------------------------------------------------------- */}
          <div className="pch-media" style={{ backgroundImage: `url(${POSTER})` }}>
            <div className="pch-embed">
              <iframe
                title="About Outskill hero video"
                src={VIDEO_SRC}
                loading="lazy"
                referrerPolicy="origin"
                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write"
                onLoad={() => secRef.current?.dispatchEvent(new Event("pch-video-load"))}
              />
            </div>
          </div>

          {/* Scrim --------------------------------------------------------- */}
          <div className="pch-scrim" aria-hidden="true" />

          {/* Copy ---------------------------------------------------------- */}
          <div className="pch-content">
            <h1
              className="pch-anim pch-h1 m-0 text-[48px] font-normal leading-[108%] text-[#fafef1] mobile:text-[32px] mobile:leading-[110%]"
              style={{ "--d": "380ms" }}
            >
              {headline ?? (
                <>
                  The People making{" "}
                  <br className="mobile:hidden" />
                  100 million People{" "}
                  <span style={{ whiteSpace: "nowrap" }}>AI-ready.</span>
                </>
              )}
            </h1>
            <p
              className="pch-anim m-0 mt-4 text-[16px] leading-[150%] mobile:mt-3 mobile:text-[14px] mobile:leading-[145%]"
              style={{ color: "#c4c4bd", maxWidth: "46ch", "--d": "520ms" }}
            >
              {sub ?? "We build practical, implementation-first AI education for professionals and teams. This page is about the people doing it, and how we work."}
            </p>
            <div
              className="pch-anim mt-8 flex gap-3 mobile:mt-6 mobile:flex-col"
              style={{ "--d": "640ms" }}
            >
              {/* Hidden with the "Our leadership" section. Restore both together.
              <a href="#people" className="pch-btn-primary">
                Meet the leadership team
              </a>
              */}
              <a href="/careers" className="pch-btn-ghost">
                Explore open roles
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

PeopleHero.propTypes = {
  headline: PropTypes.node,
  sub: PropTypes.string,
};
