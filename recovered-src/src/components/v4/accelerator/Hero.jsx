import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { GlowButton } from "../homepage/shared/GlowButton";
import { useTimezoneText } from "../../../hooks/useTimezoneText";

const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
const DIGITS = "0123456789";
const pick = (c) =>
  /[0-9]/.test(c)
    ? DIGITS[(Math.random() * 10) | 0]
    : /[A-Za-z]/.test(c)
      ? LETTERS[(Math.random() * LETTERS.length) | 0]
      : c;

function Decode({ text, delay, run }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.textContent = text;
    if (!run) return;
    el.style.minWidth = el.offsetWidth + "px";
    const n = text.length;
    const frames = 16 + n;
    let t;
    const d = setTimeout(() => {
      let k = 0;
      t = setInterval(() => {
        const s = Math.floor((k / frames) * n * 1.35);
        el.replaceChildren(
          ...[...text].map((c, i) => {
            if (c === " " || i < s) return document.createTextNode(c);
            const g = document.createElement("span");
            g.className = "text-[#7d8c4e]";
            g.textContent = pick(c);
            return g;
          }),
        );
        if (++k > frames) {
          clearInterval(t);
          el.textContent = text;
        }
      }, 32);
    }, delay);
    return () => {
      clearTimeout(d);
      clearInterval(t);
      el.textContent = text;
    };
  }, [text, delay, run]);
  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">{text}</span>
    </>
  );
}

const HERO_CSS = `
.ph{--ph-out:cubic-bezier(.19,1,.22,1);--ph-spring:cubic-bezier(.34,1.3,.4,1)}
.ph-bg{position:absolute;inset:-48px;background-size:cover;background-position:center;opacity:0;filter:blur(28px) brightness(.75);transform:scale(1.08)}
.ph.in .ph-bg{opacity:1;filter:none;transform:none;transition:opacity 500ms ease,filter 1800ms var(--ph-out),transform 2200ms var(--ph-out)}
.ph-card{position:relative;isolation:isolate;opacity:0;transform:translateY(96px) scale(.94);
  background:var(--ph-card-bg,linear-gradient(180deg,rgba(22,22,20,.80),rgba(10,10,9,.88)));
  -webkit-backdrop-filter:blur(36px) saturate(120%);backdrop-filter:blur(36px) saturate(120%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.16),inset 0 0 0 1px rgba(255,255,255,.04),inset 0 -24px 48px -24px rgba(0,0,0,.6),0 2px 4px rgba(0,0,0,.18),0 40px 100px -40px rgba(0,0,0,.75)}
.ph.in .ph-card{opacity:1;transform:none;transition:opacity 500ms ease 150ms,transform 1100ms var(--ph-spring-l,var(--ph-spring)) 150ms}
.ph-card>*{position:relative;z-index:2}
.ph-card::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;opacity:.07;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.ph-card::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;z-index:1;
  background:linear-gradient(160deg,rgba(255,255,255,.30),rgba(255,255,255,.07) 28%,rgba(255,255,255,.02) 62%,rgba(255,255,255,.10));
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
@media (hover:hover) and (pointer:fine){
.ph-card::after{background:radial-gradient(180px circle at var(--mx,-999px) var(--my,-999px),rgba(255,255,255,.55),transparent 70%),linear-gradient(160deg,rgba(255,255,255,.30),rgba(255,255,255,.07) 28%,rgba(255,255,255,.02) 62%,rgba(255,255,255,.10))}
.ph-card:hover .ph-spec{opacity:1}}
.ph-spec{position:absolute!important;inset:0;border-radius:inherit;pointer-events:none;z-index:1!important;opacity:0;transition:opacity 400ms ease;
  background:radial-gradient(420px circle at var(--mx,50%) var(--my,0%),rgba(255,255,255,.05),transparent 65%)}
.ph-bg.has-m{background-image:var(--ph-bg-d)}
.ph-r{opacity:0;transform:translateY(12px) scale(.97)}
.ph.in .ph-r{animation:ph-rise 520ms cubic-bezier(.34,1.2,.4,1) both;animation-delay:calc(450ms + var(--i,0) * 70ms)}
@keyframes ph-rise{from{opacity:0;transform:translateY(12px) scale(.97)}to{opacity:1;transform:none}}
@media (max-width:899px){
.ph-bg.has-m{background-image:var(--ph-bg-m)}
.ph{overflow:visible!important;overflow:clip!important;display:block!important}
.ph-bgwrap{position:sticky!important;top:0;height:100svh;margin-bottom:-100svh;flex:none}
}
.ph-grain{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 90% at 50% 40%,rgba(0,0,0,0) 55%,rgba(0,0,0,.28) 100%)}
.ph-grain::after{content:"";position:absolute;inset:0;opacity:.16;mix-blend-mode:overlay;background-size:220px 220px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
@media (prefers-reduced-motion:reduce){.ph-r,.ph-card,.ph-bg{animation:none!important;transition:none!important;opacity:1!important;transform:none!important;filter:none!important}}
`;

export function AcceleratorHero({ content: rawContent }) {
  const content = useTimezoneText(rawContent);
  const reduced = useReducedMotion();
  const [entered, setEntered] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const k = 170, c = 19, dt = 1 / 120;
    const pts = [];
    let x = 0, v = 0;
    for (let t = 0; t <= 1.1; t += dt) {
      v += (-k * (x - 1) - c * v) * dt;
      x += v * dt;
      pts.push(x);
    }
    const st = Math.ceil(pts.length / 80);
    const s = [];
    for (let i = 0; i < pts.length; i += st) s.push(pts[i].toFixed(4));
    s.push("1");
    if (CSS.supports("transition-timing-function", "linear(0, 1)"))
      document.documentElement.style.setProperty("--ph-spring-l", `linear(0, ${s.join(", ")})`);
    let r2 = 0;
    const r1 = requestAnimationFrame(() => (r2 = requestAnimationFrame(() => setEntered(true))));
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
  }, []);

  const onMove = (e) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
  };
  const onLeave = () => {
    cardRef.current?.style.setProperty("--mx", "-999px");
    cardRef.current?.style.setProperty("--my", "-999px");
  };


  // ctaInCopy: on desktop the button sits under the headline copy, so the left column isn't empty.
  const split = !!content.ctaInCopy;
  const ctas = (
    <div className="flex flex-col gap-3">
      <div className="ph-r" style={{ "--i": 6 }}>
        <GlowButton variant="primary" id="hero-cta" href={content.primary.href}>
          {content.primary.label}
        </GlowButton>
      </div>
      {content.secondary?.label && (
        <div className="ph-r" style={{ "--i": 7 }}>
          <GlowButton variant="secondary" href={content.secondary.href}>
            {content.secondary.label}
          </GlowButton>
        </div>
      )}
    </div>
  );

  return (
    <section
      className={`ph relative flex min-h-svh flex-col overflow-hidden bg-v4-ink text-v4-cream ${entered || reduced ? "in" : ""}`}
    >
      <style>{HERO_CSS}</style>
      <div className="ph-bgwrap absolute inset-0 overflow-hidden" aria-hidden="true">
        {content.imageMobile ? (
          <div className="ph-bg has-m" style={{ "--ph-bg-d": `url(${content.image})`, "--ph-bg-m": `url(${content.imageMobile})` }} />
        ) : (
          <div className="ph-bg" style={{ backgroundImage: `url(${content.image})` }} />
        )}
        {content.grain && <div className="ph-grain" />}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(180deg,rgba(0,0,0,.55) 0,rgba(0,0,0,.25) 120px,rgba(0,0,0,0) 220px)" }}
        />
      </div>

      <div className="pointer-events-none relative z-[2] flex flex-1 items-center justify-center px-9 pt-[92px] pb-[112px] mobile:min-h-[calc(100svh-104px)] mobile:px-6 mobile:pt-[92px] mobile:pb-8">
        <div
          ref={cardRef}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          style={content.cardTint ? { "--ph-card-bg": `linear-gradient(180deg,${content.cardTint[0]},${content.cardTint[1]})`, ...(content.cardInk ? { "--ph-ink": content.cardInk } : {}) } : undefined}
          className={`ph-card pointer-events-auto grid w-[min(960px,100%)] grid-cols-[1.3fr_1fr] gap-x-14 rounded-[12px] p-12 mobile:grid-cols-1 mobile:gap-y-7 mobile:px-5 mobile:py-6 ${split ? "grid-rows-[auto_1fr] gap-y-10 mobile:grid-rows-none mobile:gap-y-7" : ""}`}
        >
          <span className="ph-spec" aria-hidden="true" />
          <div className={`flex flex-col justify-between gap-10 mobile:gap-3 ${split ? "col-start-1 row-start-1" : ""}`}>
            <div>
              {content.eyebrow && (
                <p className="ph-r mb-4 text-[16px] font-medium leading-[140%] text-v4-lime mobile:mb-3" style={{ "--i": 0 }}>
                  {content.eyebrow}
                </p>
              )}
              <h1 className="ph-r m-0 text-[48px] font-normal leading-[108%] tracking-[-0.02em] text-balance mobile:text-[32px] mobile:leading-[110%]" style={{ "--i": 1 }}>
                {content.headline}
              </h1>
              {content.subUnderHeadline && (
                <p
                  className={`ph-r m-0 mt-4 max-w-[40ch] text-[16px] leading-[150%] ${content.cardTint ? (content.cardInk ? "text-[rgba(var(--ph-ink),.72)]" : "text-[rgba(255,226,208,.72)]") : "text-[#c4c4bd]"} mobile:mt-3 mobile:max-w-none mobile:text-[14px] mobile:leading-[145%]`}
                  style={{ "--i": 2 }}
                >
                  {content.mobileSub ? (
                    <>
                      <span className="mobile:hidden">{content.sub}</span>
                      <span className="hidden mobile:inline">{content.mobileSub}</span>
                    </>
                  ) : (
                    content.sub
                  )}
                </p>
              )}
            </div>
            {!content.subUnderHeadline && (
              <p className="ph-r m-0 max-w-[34ch] text-[16px] leading-[150%] text-[#c4c4bd] mobile:max-w-none" style={{ "--i": 2 }}>
                {content.sub}
              </p>
            )}
          </div>

          <div className={`flex flex-col justify-between gap-10 border-l border-white/10 pl-14 mobile:gap-7 mobile:border-l-0 mobile:pl-0 ${split ? "col-start-2 row-span-2 row-start-1 justify-center mobile:col-start-1 mobile:row-span-1 mobile:row-start-2" : ""}`}>
            <dl className="m-0">
              {content.facts.map((f, i) => (
                <div
                  key={f.label}
                  className="ph-r flex items-baseline justify-between gap-4 border-b border-white/10 py-4 first:pt-0 mobile:py-3"
                  style={{ "--i": i + 2 }}
                >
                  <dt className={`text-[16px] leading-[140%] ${content.cardTint ? (content.cardInk ? "text-[rgba(var(--ph-ink),.6)]" : "text-[rgba(255,226,208,.6)]") : "text-[#9a9a93]"}`}>{f.label}</dt>
                  <dd className="m-0 whitespace-nowrap text-right text-[16px] font-medium leading-[140%] tabular-nums mobile:whitespace-normal">
                    <Decode text={f.value} delay={450 + (i + 2) * 70 + 120} run={!reduced} />
                  </dd>
                </div>
              ))}
            </dl>
            {!split && ctas}
          </div>
          {split && <div className="col-start-1 row-start-2 self-end mobile:row-start-3 [&>div]:max-w-[320px] mobile:[&>div]:max-w-none">{ctas}</div>}
        </div>
      </div>
    </section>
  );
}
