import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Container } from "../homepage/shared/Container";
import { playTick, installUnlockListeners } from "../../../lib/v4/sound";

// ─── constants ────────────────────────────────────────────────────────────────
const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
const EIO = "cubic-bezier(.77,0,.175,1)";
const EO = "cubic-bezier(.23,1,.32,1)";
const MUT = "rgba(255,255,253,.52)";

// ─── icon paths (256×256 phosphor icons) ─────────────────────────────────────
const IC = {
  a: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H53.39a8,8,0,0,0,7.23-4.57,48,48,0,0,1,86.76,0,8,8,0,0,0,7.23,4.57H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM80,144a24,24,0,1,1,24,24A24,24,0,0,1,80,144Zm136,56H159.43a64.39,64.39,0,0,0-28.83-26.16,40,40,0,1,0-53.2,0A64.39,64.39,0,0,0,48.57,200H40V56H216ZM56,96V80a8,8,0,0,1,8-8H192a8,8,0,0,1,8,8v96a8,8,0,0,1-8,8H176a8,8,0,0,1,0-16h8V88H72v8a8,8,0,0,1-16,0Z",
  b: "M251.34,112,183.88,44.08a96.1,96.1,0,0,0-135.77,0l-.09.09L34.25,58.4A8,8,0,0,0,45.74,69.53L59.47,55.35a79.92,79.92,0,0,1,18.71-13.9L124.68,88l-96,96a16,16,0,0,0,0,22.63l20.69,20.69a16,16,0,0,0,22.63,0l96-96,14.34,14.34h0L200,163.3a16,16,0,0,0,22.63,0l28.69-28.69A16,16,0,0,0,251.34,112ZM60.68,216,40,195.31l68-68L128.68,148ZM162.34,114.32,140,136.67,119.31,116l22.35-22.35a8,8,0,0,0,0-11.32L94.32,35a80,80,0,0,1,78.23,20.41l44.22,44.51L188,128.66l-14.34-14.34A8,8,0,0,0,162.34,114.32Zm49,37.66-12-12L228,111.25l12,12Z",
  c: "M244.8,150.4a8,8,0,0,1-11.2-1.6A51.6,51.6,0,0,0,192,128a8,8,0,0,1-7.37-4.89,8,8,0,0,1,0-6.22A8,8,0,0,1,192,112a24,24,0,1,0-23.24-30,8,8,0,1,1-15.5-4A40,40,0,1,1,219,117.51a67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,244.8,150.4ZM190.92,212a8,8,0,1,1-13.84,8,57,57,0,0,0-98.16,0,8,8,0,1,1-13.84-8,72.06,72.06,0,0,1,33.74-29.92,48,48,0,1,1,58.36,0A72.06,72.06,0,0,1,190.92,212ZM128,176a32,32,0,1,0-32-32A32,32,0,0,0,128,176ZM72,120a8,8,0,0,0-8-8A24,24,0,1,1,87.24,82a8,8,0,1,0,15.5-4A40,40,0,1,0,37,117.51,67.94,67.94,0,0,0,9.6,139.19a8,8,0,1,0,12.8,9.61A51.6,51.6,0,0,1,64,128,8,8,0,0,0,72,120Z",
};

const PILLARS = [
  {
    icon: "a",
    title: "Access",
    desc: "Direct access to real practitioners — the top 1% who do the work, not just teach it.",
  },
  {
    icon: "b",
    title: "Learn by doing",
    desc: "No passive lectures. Learners build real things, on real projects, while they learn.",
  },
  {
    icon: "c",
    title: "Powerful community",
    desc: "Learners grow alongside like-minded peers. The community is part of the curriculum.",
  },
];

// ─── Card shell ───────────────────────────────────────────────────────────────
function Card({ children, className = "", style = {} }) {
  return (
    <article
      className={`relative isolate overflow-hidden rounded-xl border flex flex-col ${className}`}
      style={{
        background: "#141414",
        borderColor: "rgba(255,255,255,.08)",
        color: "#fffffd",
        ...style,
      }}
    >
      {/* noise overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-[-1]"
        style={{
          opacity: 0.18,
          mixBlendMode: "soft-light",
          backgroundImage: NOISE,
        }}
      />
      {children}
    </article>
  );
}
Card.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  style: PropTypes.object,
};

// ─── Mission card ─────────────────────────────────────────────────────────────
function MissionCard({ played, reduced, delay = 0 }) {
  const [camOn, setCamOn] = useState(false);
  const [tgtOn, setTgtOn] = useState(false);
  const timers = useRef([]);

  useEffect(() => {
    if (!played) return;
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms));
    if (reduced) {
      setCamOn(true);
      setTgtOn(true);
      return;
    }
    at(500 + delay, () => {
      setCamOn(true);
      playTick(false);
    });
    at(2100 + delay, () => {
      setTgtOn(true);
      playTick(true);
    });
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [played, reduced, delay]);

  return (
    <Card style={{ padding: "32px", minHeight: 640 }}>
      <div
        style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1 }}
      >
        <p
          style={{
            fontSize: 16,
            lineHeight: "150%",
            fontWeight: 500,
            color: MUT,
          }}
        >
          Our mission
        </p>
        <h2
          style={{
            fontSize: "clamp(28px,2.78vw,40px)",
            lineHeight: "120%",
            fontWeight: 500,
            letterSpacing: "-.005em",
          }}
        >
         Equip 100 million people with practical AI skills by 2028.
        </h2>
        <p
          style={{
            fontSize: 16,
            lineHeight: "150%",
            color: MUT,
            maxWidth: "40ch",
          }}
        >
          Help people use AI in their everyday work - to build something, solve a problem, or pursue an opportunity they couldn’t before.
        </p>

        {/* zoom visual */}
        <div
          style={{ marginTop: "auto", paddingTop: 32, position: "relative" }}
        >
          <div
            role="img"
            aria-label="20 million learners today, of 100 million by 2028"
            style={{
              position: "relative",
              height: "clamp(200px,19.4vw,280px)",
              overflow: "hidden",
              borderRadius: 8,
            }}
          >
            {/* zooming camera */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                transformOrigin: "0 100%",
                transform: camOn ? "scale(1)" : "scale(2.236)",
                transition: reduced ? "none" : `transform 1.8s ${EIO}`,
              }}
            >
              {/* inner frame border */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 8,
                  background: "rgba(255,255,255,.04)",
                  border: "1px solid #262626",
                }}
              />
              {/* lime block: 20M+ */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  bottom: 0,
                  width: "44.72%",
                  height: "44.72%",
                  borderRadius: 8,
                  background: "#c4f64a",
                  padding: "12px 16px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  color: "#08090a",
                }}
              >
                <div
                  style={{
                    fontSize: "clamp(24px,2.78vw,40px)",
                    lineHeight: "100%",
                    fontWeight: 600,
                    letterSpacing: -1,
                  }}
                >
                  20M+
                </div>
                <div
                  style={{ fontSize: 12, lineHeight: "150%", fontWeight: 500 }}
                >
                  learners today
                </div>
              </div>
            </div>

            {/* top-right target */}
            <div
              style={{
                position: "absolute",
                right: 16,
                top: 12,
                textAlign: "right",
                opacity: tgtOn ? 1 : 0,
                transition: reduced ? "none" : `opacity .5s ${EO}`,
              }}
            >
              <div
                style={{
                  fontSize: "clamp(24px,2.78vw,40px)",
                  lineHeight: "100%",
                  fontWeight: 600,
                  letterSpacing: -1,
                  color: "#fffffd",
                }}
              >
                100M
              </div>
              <div
                style={{
                  fontSize: 12,
                  lineHeight: "150%",
                  fontWeight: 500,
                  color: MUT,
                }}
              >
                by 2028
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
MissionCard.propTypes = { played: PropTypes.bool, reduced: PropTypes.bool, delay: PropTypes.number };

// ─── Vision card ──────────────────────────────────────────────────────────────
function VisionCard({ played, reduced, rowsDelay }) {
  const [onRows, setOnRows] = useState([false, false, false]);
  const timers = useRef([]);

  useEffect(() => {
    if (!played) return;
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms));
    if (reduced) {
      setOnRows([true, true, true]);
      return;
    }
    PILLARS.forEach((_, i) => {
      at(rowsDelay + i * 260, () => {
        setOnRows((prev) => {
          const n = [...prev];
          n[i] = true;
          return n;
        });
        playTick(i === 2);
      });
    });
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [played, reduced, rowsDelay]);

  return (
    <Card style={{ padding: "32px", minHeight: 640 }}>
      <div
        style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1 }}
      >
        <p
          style={{
            fontSize: 16,
            lineHeight: "150%",
            fontWeight: 500,
            color: MUT,
          }}
        >
          Our vision
        </p>
        <h2
          style={{
            fontSize: "clamp(28px,2.78vw,40px)",
            lineHeight: "120%",
            fontWeight: 500,
            letterSpacing: "-.005em",
          }}
        >
          Build a future-ready workforce through upskilling.
        </h2>

        <div
          style={{
            marginTop: "auto",
            paddingTop: 32,
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          {PILLARS.map((p, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "20px 1fr",
                gap: 12,
                alignItems: "start",
              }}
            >
              <svg
                viewBox="0 0 256 256"
                fill="currentColor"
                aria-hidden="true"
                style={{
                  width: 20,
                  height: 20,
                  marginTop: 6,
                  color: "#fffffd",
                  opacity: onRows[i] ? 1 : 0.32,
                  transition: "opacity .3s ease",
                }}
              >
                <path d={IC[p.icon]} />
              </svg>
              <div>
                <div
                  style={{
                    fontSize: "clamp(20px,1.67vw,24px)",
                    lineHeight: "130%",
                    fontWeight: 500,
                    color: onRows[i] ? "#fffffd" : MUT,
                    transition: "color .3s ease",
                  }}
                >
                  {p.title}
                </div>
                <p
                  style={{
                    fontSize: 16,
                    lineHeight: "150%",
                    color: MUT,
                    marginTop: 4,
                    maxWidth: "44ch",
                  }}
                >
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
VisionCard.propTypes = {
  played: PropTypes.bool,
  reduced: PropTypes.bool,
  rowsDelay: PropTypes.number,
};

// ─── Section ──────────────────────────────────────────────────────────────────
export function PeopleMission() {
  const [played, setPlayed] = useState(false);
  const sectionRef = useRef(null);
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion:reduce)").matches;

  useEffect(() => {
    const cleanup = installUnlockListeners();
    const el = sectionRef.current;
    if (!el) return cleanup;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPlayed(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cleanup();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white font-fira-sans py-[120px] mobile:py-16"
      aria-label="Mission and vision"
    >
      <Container>
        <div className="grid grid-cols-2 gap-9 mobile:grid-cols-1 mobile:gap-4">
          <VisionCard played={played} reduced={reduced} rowsDelay={500} />
          <MissionCard played={played} reduced={reduced} delay={1500} />
        </div>
      </Container>
    </section>
  );
}
