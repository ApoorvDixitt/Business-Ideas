import { useEffect, useRef } from "react";
import { Container } from "../homepage/shared/Container";
import "./b2b-hero.css";

const C = "/images/v4/b2b/clients";

const LOGOS = [
  { name: "Uber",                  src: `${C}/uber.png`,                 ratio: 2.969,  weight: 0.86 },
  { name: "Adobe",                 src: `${C}/adobe.png`,                ratio: 4.186,  weight: 0.84 },
  { name: "Shell",                 src: `${C}/shell.png`,                ratio: 1.094,  weight: 1    },
  { name: "Tata Communications",   src: `${C}/tata-communications.png`,  ratio: 16.364, weight: 1.08 },
  { name: "Domino's",              src: `${C}/dominos.png`,              ratio: 5.373,  weight: 0.88 },
  { name: "Razorpay",              src: `${C}/razorpay.png`,             ratio: 4.675,  weight: 0.94 },
  { name: "Motorola",              src: `${C}/motorola.png`,             ratio: 4.444,  weight: 1    },
  { name: "Kimberly-Clark",        src: `${C}/kimberly-clark.png`,       ratio: 8.780,  weight: 1    },
  { name: "Shiprocket",            src: `${C}/shiprocket.png`,           ratio: 1.073,  weight: 1.08 },
  { name: "Fresenius Medical Care",src: `${C}/fresenius-medical-care.png`,ratio: 4.865, weight: 1    },
  { name: "Indegene",              src: `${C}/indegene.png`,             ratio: 4.932,  weight: 1    },
  { name: "Aditya Birla Group",    src: `${C}/aditya-birla-group.png`,   ratio: 1.781,  weight: 1.1  },
  { name: "KFintech",              src: `${C}/kfintech.png`,             ratio: 5.070,  weight: 1.06 },
  { name: "SBC Tanzania",          src: `${C}/sbc-tanzania.png`,         ratio: 2.406,  weight: 1.04 },
  { name: "Tolaram",               src: `${C}/tolaram.png`,              ratio: 4.800,  weight: 0.9  },
  { name: "EZE Cloud",             src: `${C}/eze-cloud.png`,            ratio: 6.102,  weight: 0.88 },
  { name: "Dhruva",                src: `${C}/dhruva.png`,               ratio: 5.806,  weight: 1.12 },
];

const MOBILE_WIDE = new Set(["Tata Communications", "Kimberly-Clark"]);
const T0 = 900;
const STEP = 55;

function computeSpring() {
  const k = 170, c = 19, dt = 1 / 120;
  let x = 0, v = 0;
  const p = [];
  for (let t = 0; t <= 1.1; t += dt) {
    v += (-k * (x - 1) - c * v) * dt;
    x += v * dt;
    p.push(x);
  }
  const step = Math.ceil(p.length / 80);
  const s = [];
  for (let i = 0; i < p.length; i += step) s.push(p[i].toFixed(4));
  s.push("1");
  try {
    if (CSS.supports("transition-timing-function", "linear(0, 1)"))
      return "linear(0, " + s.join(", ") + ")";
  } catch (_) {}
  return "cubic-bezier(.34,1.3,.4,1)";
}

function pixelIn(canvas, img, delay, rm) {
  const ctx = canvas.getContext("2d");
  const off = document.createElement("canvas");
  const oc = off.getContext("2d");

  const draw = (f) => {
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (f <= 1) {
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return;
    }
    const ow = Math.max(1, Math.ceil(canvas.width / f));
    const oh = Math.max(1, Math.ceil(canvas.height / f));
    off.width = ow; off.height = oh;
    oc.imageSmoothingEnabled = true;
    oc.drawImage(img, 0, 0, ow, oh);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, 0, 0, ow, oh, 0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = "source-in";
    ctx.fillStyle = f > 6 ? "#7d8c4e" : "#b9c2a0";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = "source-over";
  };

  if (rm) { draw(1); canvas.classList.add("b2b-lg-done"); return; }

  const steps = [24, 12, 6, 3, 1];
  setTimeout(() => {
    canvas.style.opacity = "1";
    let k = 0;
    draw(steps[k++]);
    const timer = setInterval(() => {
      draw(steps[k]);
      if (++k >= steps.length) {
        clearInterval(timer);
        canvas.style.opacity = "";
        canvas.classList.add("b2b-lg-done");
      }
    }, 64);
  }, delay);
}

export function B2BHero() {
  const sectionRef = useRef(null);
  const cardWrapRef = useRef(null);
  const ctaRef = useRef(null);
  const rosterRef = useRef(null);
  const canvasRefs = useRef(LOGOS.map(() => null));

  // Physics spring easing + glass shimmer mouse tracking
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    section.style.setProperty("--b2b-spring", computeSpring());

    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      const wrap = cardWrapRef.current;
      if (!wrap) return;
      const r = wrap.getBoundingClientRect();
      wrap.style.setProperty("--mx", e.clientX - r.left + "px");
      wrap.style.setProperty("--my", e.clientY - r.top + "px");
    };
    document.addEventListener("pointermove", onMove);
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  // Entrance animation — trigger immediately on mount
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rm) { el.classList.add("b2b-in"); return; }
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("b2b-in")));
  }, []);

  // Pixel-dissolve logos
  useEffect(() => {
    const roster = rosterRef.current;
    if (!roster) return;
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mob = innerWidth < 900;
    const A = mob ? 950 : 1800;
    const CAP = mob ? 26 : 36;
    const dpr = Math.min(2, devicePixelRatio || 1);
    const cols = mob ? 3 : 6;
    const cellWidth = roster.clientWidth / cols;

    canvasRefs.current.forEach((canvas, i) => {
      if (!canvas) return;
      const logo = LOGOS[i];
      const isWide = mob && MOBILE_WIDE.has(logo.name);
      const span = isWide ? 2 : 1;
      const a = logo.ratio;
      let h = Math.min(CAP, Math.sqrt(A / a)) * logo.weight;
      let w = h * a;
      const mw = cellWidth * span * (a > 10 ? 0.92 : 0.8);
      if (w > mw) { h *= mw / w; w = mw; }
      h = Math.round(h); w = Math.round(w);

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";

      const img = new Image();
      img.onload = () => pixelIn(canvas, img, T0 + i * STEP, rm);
      img.src = logo.src;
    });

  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-v4-ink font-fira-sans text-v4-cream"
    >
      <div style={{ padding: "100px 0 72px" }} className="relative z-[2] mobile:pb-12 mobile:pt-[84px]">
        <Container>
          {/* Glass card wrapper — shimmer border must be a DOM sibling after the card so it composites above the iframe */}
          <div ref={cardWrapRef} className="relative">
          <div
            className="b2b-glass b2b-sp relative overflow-hidden"
            style={{ minHeight: 420, display: "flex", alignItems: "center", padding: "64px" }}
          >
            {/* Sky video (Gumlet) + gradient */}
            <div className="b2b-vidw absolute inset-0 overflow-hidden rounded-[12px]">
              {/* 16:9 wrapper centered vertically — card overflow:hidden clips top/bottom giving cover effect */}
              <div style={{ position: "absolute", left: 0, width: "100%", aspectRatio: "16/9", top: "50%", transform: "translateY(-50%)" }}>
                <iframe
                  title="B2B hero background"
                  src="https://play.gumlet.io/embed/6ad8e02eaf81996f3b4fa2a6?autoplay=true&loop=false&disable_player_controls=true&preload=true"
                  style={{ border: "none", position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                  referrerPolicy="origin"
                  allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write"
                />
              </div>
              {/* gradient overlays — pointer-events:none so iframe controls are reachable */}
              <div
                className="pointer-events-none absolute inset-0 mobile:hidden"
                style={{ background: "linear-gradient(90deg, rgba(8,9,10,.92) 0, rgba(8,9,10,.7) 38%, rgba(8,9,10,0) 72%)" }}
              />
              <div
                className="pointer-events-none absolute inset-0 hidden mobile:block"
                style={{ background: "linear-gradient(180deg, rgba(8,9,10,0) 0, rgba(8,9,10,.55) 110px, rgba(8,9,10,.94) 230px)" }}
              />
            </div>

            {/* Tracks pointer over iframe area — document.pointermove never fires inside cross-origin iframes */}
            <div
              className="b2b-track absolute inset-0"
              onPointerMove={(e) => {
                const wrap = cardWrapRef.current;
                if (!wrap) return;
                const r = wrap.getBoundingClientRect();
                wrap.style.setProperty("--mx", (e.clientX - r.left) + "px");
                wrap.style.setProperty("--my", (e.clientY - r.top) + "px");
              }}
            />

            {/* Copy */}
            <div className="relative z-[3]" style={{ maxWidth: 520 }}>
              <h1
                className="b2b-r text-[48px] font-normal leading-[108%] tracking-[-0.96px] text-v4-cream mobile:text-[32px] mobile:leading-[110%]"
                style={{ textWrap: "balance", "--i": 1 }}
              >
                Upskill your Enterprise with AI
              </h1>
              <p
                className="b2b-r mt-4 text-[16px] leading-[150%] mobile:mt-3 mobile:text-[14px] mobile:leading-[145%]"
                style={{ color: "#c4c4bd", maxWidth: "40ch", "--i": 2 }}
              >
                Hands-on AI training tailored to your organisation&apos;s workflows and goals
              </p>
              <div
                className="b2b-r mt-8 flex gap-3 mobile:mt-6 mobile:flex-col"
                style={{ "--i": 3 }}
              >
                <a
                  ref={ctaRef}
                  href="#b2b-form"
                  className="b2b-cta-primary block rounded-[8px] px-5 py-4 text-[16px] font-medium leading-[120%] text-center no-underline select-none transition-[background,box-shadow] duration-[180ms] ease-linear whitespace-nowrap hover:bg-white active:bg-[#e6eadc]"
                  style={{
                    background: "#fafef1",
                    color: "#08090a",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,.9), inset 0 -1px 0 rgba(0,0,0,.14)",
                  }}
                >
                  Request a callback
                </a>
                {/* TODO: link the brochure later
                <a
                  href="#"
                  className="block rounded-[8px] px-5 py-4 text-[16px] font-medium leading-[120%] text-center no-underline select-none text-v4-cream whitespace-nowrap transition-[background,box-shadow] duration-[180ms] ease-linear"
                  style={{
                    background: "rgba(255,255,255,.04)",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,.10), inset 0 0 0 1px rgba(255,255,255,.12)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,.07)";
                    e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,.18), inset 0 0 0 1px rgba(255,255,255,.18)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,.04)";
                    e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,.10), inset 0 0 0 1px rgba(255,255,255,.12)";
                  }}
                >
                  Download the brochure
                </a>
                */}
              </div>
            </div>
          </div>
          {/* shimmer border — sibling after card, paints above iframe */}
          <div className="b2b-border-shimmer" aria-hidden="true" />
          </div>

          {/* Roster */}
          <div style={{ marginTop: 56 }} className="mobile:mt-10">
            <p
              className="b2b-r text-[16px] font-medium leading-[140%] mobile:text-[14px] mobile:leading-[145%]"
              style={{ color: "rgba(250,254,241,.6)", "--i": 6 }}
            >
              Trusted by teams at
            </p>
            <ul ref={rosterRef} className="b2b-roster" role="list">
              {LOGOS.map((logo, i) => (
                <li
                  key={logo.name}
                  className="b2b-cell"
                  data-wide={MOBILE_WIDE.has(logo.name) ? "true" : undefined}
                >
                  <canvas
                    ref={(el) => { canvasRefs.current[i] = el; }}
                    className="b2b-lg"
                    role="img"
                    aria-label={logo.name}
                  />
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </div>
    </section>
  );
}
