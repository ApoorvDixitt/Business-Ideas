import { useEffect, useRef, useState } from "react";
import { useIsMobile } from "../../../hooks/useIsMobile";

const ROWS = [
  { label: "Your audience pays", value: "Nothing" },
  { label: "Time they give", value: "One weekend" },
  { label: "Who it's for", value: "Anyone, no coding" },
  { label: "Who runs it", value: "Outskill, end to end" },
];

const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";

export function PromoteSection() {
  const sectionRef = useRef(null);
  const [triggered, setTriggered] = useState(false);
  const isMobile = useIsMobile();
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduced) {
      setTriggered(true);
      return;
    }
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const bgStyle = reduced
    ? {}
    : {
        transform: triggered ? "scale(1)" : "scale(1.08)",
        transition: triggered ? `transform 1600ms ${EASE}` : "none",
      };

  const cardStyle = reduced
    ? { opacity: 1 }
    : {
        opacity: triggered ? 1 : 0,
        transform: triggered ? "translateY(0)" : "translateY(24px)",
        filter: triggered ? "blur(0px)" : "blur(4px)",
        transition: triggered
          ? `opacity 700ms ${EASE}, transform 900ms ${EASE}, filter 700ms ${EASE}`
          : "none",
      };

  const staggeredStyle = (index) =>
    reduced
      ? { opacity: 1 }
      : {
          opacity: triggered ? 1 : 0,
          transform: triggered ? "translateY(0)" : "translateY(8px)",
          transition: triggered
            ? `opacity 500ms ${EASE} ${250 + index * 60}ms, transform 600ms ${EASE} ${250 + index * 60}ms`
            : "none",
        };

  const dividerStyle = reduced
    ? { opacity: 1 }
    : {
        transformOrigin: "top",
        transform: triggered ? "scaleY(1)" : "scaleY(0)",
        transition: triggered ? `transform 900ms ${EASE} 300ms` : "none",
      };

  const hairlineStyle = (rowIndex) =>
    reduced
      ? { opacity: 1 }
      : {
          transformOrigin: "left",
          transform: triggered ? "scaleX(1)" : "scaleX(0)",
          transition: triggered
            ? `transform 700ms ${EASE} ${500 + rowIndex * 70}ms`
            : "none",
        };

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Fira Sans', sans-serif",
        padding: isMobile ? "96px 24px" : "160px 0",
      }}
    >
      {/* Background */}
      <div style={{ position: "absolute", inset: 0, ...bgStyle }}>
        <img
          src="/images/v4/creator-partnership/promote-bg.webp"
          alt=""
          aria-hidden="true"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
          }}
        />
      </div>

      {/* Card container */}
      <div
        style={{
          position: "relative",
          maxWidth: isMobile ? "100%" : 900,
          margin: "0 auto",
        }}
      >
        {/* Eyebrow + Heading above the card */}
        <div style={{ marginBottom: isMobile ? 32 : 40, ...staggeredStyle(0) }}>
          <p
            style={{
              font: `500 ${isMobile ? 12 : 13}px/160% 'Fira Sans'`,
              letterSpacing: "1.75px",
              textTransform: "uppercase",
              color: "rgba(0,0,0,.55)",
              margin: "0 0 10px",
            }}
          >
            Flagship Program
          </p>
          <h2
            style={{
              font: `500 ${isMobile ? 28 : 40}px/115% 'Fira Sans'`,
              letterSpacing: isMobile ? "-0.3px" : "-0.5px",
              color: "#0a0a0a",
              margin: 0,
            }}
          >
            The Product you&apos;ll be Promoting
          </h2>
        </div>
        <div
          style={{
            borderRadius: 12,
            background:
              "linear-gradient(160deg, rgba(28,28,28,.94), rgba(12,12,12,.96))",
            border: "1px solid rgba(255,255,255,.08)",
            boxShadow: "0 24px 64px rgba(0,0,0,.4)",
            padding: isMobile ? 24 : 48,
            ...cardStyle,
          }}
        >
          {!isMobile ? (
            /* Desktop: 2-col grid */
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1px 300px",
                gap: 48,
                alignItems: "stretch",
              }}
            >
              {/* Left column */}
              <div style={{ display: "flex", flexDirection: "column" }}>
                <p
                  style={{
                    font: "500 16px/150% 'Fira Sans'",
                    color: "rgba(255,255,255,.52)",
                    margin: 0,
                    ...staggeredStyle(0),
                  }}
                >
                  Generalist AI Mastermind
                </p>
                <h2
                  style={{
                    font: "400 48px/110% 'Fira Sans'",
                    letterSpacing: "-0.5px",
                    color: "#fff",
                    margin: "20px 0 0",
                    ...staggeredStyle(1),
                  }}
                >
                  Your audience learns AI in a weekend. Free.
                </h2>
                <p
                  style={{
                    font: "400 16px/150% 'Fira Sans'",
                    color: "rgba(255,255,255,.64)",
                    margin: "auto 0 0",
                    paddingTop: 64,
                    maxWidth: 380,
                    ...staggeredStyle(2),
                  }}
                >
                  A 2-day Mastermind for anyone who works. You share it, we
                  run it.
                </p>
              </div>

              {/* Vertical divider */}
              <div
                style={{
                  width: 1,
                  background: "rgba(255,255,255,.08)",
                  ...dividerStyle,
                }}
              />

              {/* Right column — rows */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                {ROWS.map((row, i) => (
                  <div key={row.label}>
                    <div
                      style={{
                        height: 1,
                        background: "rgba(255,255,255,.12)",
                        ...hairlineStyle(i),
                      }}
                    />
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "16px 0",
                        ...staggeredStyle(3 + i),
                      }}
                    >
                      <span
                        style={{
                          font: "400 16px/150% 'Fira Sans'",
                          color: "rgba(255,255,255,.52)",
                        }}
                      >
                        {row.label}
                      </span>
                      <span
                        style={{
                          font: "500 16px/150% 'Fira Sans'",
                          color: "#fff",
                        }}
                      >
                        {row.value}
                      </span>
                    </div>
                  </div>
                ))}
                <div
                  style={{
                    height: 1,
                    background: "rgba(255,255,255,.12)",
                    ...hairlineStyle(ROWS.length),
                  }}
                />
                <div
                  style={{ paddingTop: 20, ...staggeredStyle(3 + ROWS.length) }}
                >
                  <a
                    href="/"
                    style={{
                      font: "400 16px/150% 'Fira Sans'",
                      color: "#fff",
                      textDecoration: "underline",
                      textUnderlineOffset: 4,
                      opacity: 0.32,
                      transition: "opacity 200ms ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.opacity = "0.32")
                    }
                  >
                    See the Mastermind →
                  </a>
                </div>
              </div>
            </div>
          ) : (
            /* Mobile: single column */
            <div>
              <p
                style={{
                  font: "500 14px/150% 'Fira Sans'",
                  color: "rgba(255,255,255,.52)",
                  margin: 0,
                  ...staggeredStyle(0),
                }}
              >
                Generalist AI Mastermind
              </p>
              <h2
                style={{
                  font: "400 28px/115% 'Fira Sans'",
                  letterSpacing: "-0.3px",
                  color: "#fff",
                  margin: "12px 0 0",
                  ...staggeredStyle(1),
                }}
              >
                Your audience learns AI in a weekend. Free.
              </h2>
              <p
                style={{
                  font: "400 14px/145% 'Fira Sans'",
                  color: "rgba(255,255,255,.64)",
                  margin: "20px 0 0",
                  ...staggeredStyle(2),
                }}
              >
                A 2-day Mastermind for anyone who works. You share it, we
                run it.
              </p>
              <div style={{ marginTop: 28 }}>
                <div
                  style={{
                    height: 1,
                    background: "rgba(255,255,255,.12)",
                    ...hairlineStyle(0),
                  }}
                />
                {ROWS.map((row, i) => (
                  <div key={row.label}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "14px 0",
                        ...staggeredStyle(3 + i),
                      }}
                    >
                      <span
                        style={{
                          font: "400 13px/145% 'Fira Sans'",
                          color: "rgba(255,255,255,.52)",
                        }}
                      >
                        {row.label}
                      </span>
                      <span
                        style={{
                          font: "500 13px/145% 'Fira Sans'",
                          color: "#fff",
                        }}
                      >
                        {row.value}
                      </span>
                    </div>
                    <div
                      style={{
                        height: 1,
                        background: "rgba(255,255,255,.12)",
                        ...hairlineStyle(i + 1),
                      }}
                    />
                  </div>
                ))}
                <div
                  style={{ paddingTop: 18, ...staggeredStyle(3 + ROWS.length) }}
                >
                  <a
                    href="/"
                    style={{
                      font: "400 13px/145% 'Fira Sans'",
                      color: "#fff",
                      textDecoration: "underline",
                      textUnderlineOffset: 4,
                      opacity: 0.32,
                    }}
                  >
                    See the Mastermind →
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
        {/* end card */}
      </div>
    </section>
  );
}
