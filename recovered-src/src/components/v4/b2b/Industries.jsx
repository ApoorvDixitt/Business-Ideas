import { useEffect, useRef } from "react";

const INDUSTRIES = [
  {
    label: "IT Services & Consulting", a: "#7b5cff", b: "#ff4d6d",
    icon: <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" className="block w-8 h-8 mobile:w-7 mobile:h-7 text-white flex-none"><path d="M208,138H48a14,14,0,0,0-14,14v48a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V152A14,14,0,0,0,208,138Zm2,62a2,2,0,0,1-2,2H48a2,2,0,0,1-2-2V152a2,2,0,0,1,2-2H208a2,2,0,0,1,2,2ZM208,42H48A14,14,0,0,0,34,56v48a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V56A14,14,0,0,0,208,42Zm2,62a2,2,0,0,1-2,2H48a2,2,0,0,1-2-2V56a2,2,0,0,1,2-2H208a2,2,0,0,1,2,2ZM190,80a10,10,0,1,1-10-10A10,10,0,0,1,190,80Zm0,96a10,10,0,1,1-10-10A10,10,0,0,1,190,176Z"/></svg>,
  },
  {
    label: "Banking, Finance & Insurance", a: "#ff6a2b", b: "#5a1408",
    icon: <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" className="block w-8 h-8 mobile:w-7 mobile:h-7 text-white flex-none"><path d="M24,102H50v68H32a6,6,0,0,0,0,12H224a6,6,0,0,0,0-12H206V102h26a6,6,0,0,0,3.14-11.11l-104-64a6,6,0,0,0-6.28,0l-104,64A6,6,0,0,0,24,102Zm38,0H98v68H62Zm84,0v68H110V102Zm48,68H158V102h36ZM128,39l82.8,51H45.2ZM246,208a6,6,0,0,1-6,6H16a6,6,0,0,1,0-12H240A6,6,0,0,1,246,208Z"/></svg>,
  },
  {
    label: "Pharma & Healthcare", a: "#c43dd6", b: "#3b1a6b",
    icon: <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" className="block w-8 h-8 mobile:w-7 mobile:h-7 text-white flex-none"><path d="M215,41a51.28,51.28,0,0,0-72.5,0L41,142.5A51.26,51.26,0,0,0,113.49,215L215,113.5A51.31,51.31,0,0,0,215,41ZM105,206.5A39.26,39.26,0,0,1,49.48,151L96,104.49,151.52,160ZM206.52,105,160,151.51,104.48,96,151,49.5A39.26,39.26,0,0,1,206.52,105ZM188.26,83.76a6,6,0,0,1,0,8.48l-24,24a6,6,0,0,1-8.49-8.48l24-24A6,6,0,0,1,188.26,83.76Z"/></svg>,
  },
  {
    label: "Manufacturing & Engineering", a: "#ff9a1f", b: "#7a2e00",
    icon: <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" className="block w-8 h-8 mobile:w-7 mobile:h-7 text-white flex-none"><path d="M114,176a6,6,0,0,1-6,6H80a6,6,0,0,1,0-12h28A6,6,0,0,1,114,176Zm62-6H148a6,6,0,0,0,0,12h28a6,6,0,0,0,0-12Zm62,46a6,6,0,0,1-6,6H24a6,6,0,0,1,0-12H34V88a6,6,0,0,1,9.6-4.8L98,124V88a6,6,0,0,1,9.6-4.8L149,114.28l12-84.26a14.07,14.07,0,0,1,13.86-12h18.12a14.07,14.07,0,0,1,13.86,12l15,105.13s.06.59.06.85v74h10A6,6,0,0,1,238,216Zm-78-93.51L170,130h39.08L195,31.72a2,2,0,0,0-2-1.72H174.94a2,2,0,0,0-2,1.72ZM46,210H210V142H168a6,6,0,0,1-3.6-1.2L150,130l0,0L110,100v36a6,6,0,0,1-9.6,4.8L46,100Z"/></svg>,
  },
  {
    label: "FMCG & Retail", a: "#1fb8a6", b: "#0b3d3a",
    icon: <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" className="block w-8 h-8 mobile:w-7 mobile:h-7 text-white flex-none"><path d="M26.22,94.41A6,6,0,0,0,26,96v16A38,38,0,0,0,42,143V216a6,6,0,0,0,6,6H208a6,6,0,0,0,6-6V143A38,38,0,0,0,230,112V96a5.91,5.91,0,0,0-.23-1.64L215.43,44.15A14.07,14.07,0,0,0,202,34H54A14.07,14.07,0,0,0,40.57,44.15Zm25.89-47A2,2,0,0,1,54,46H202a2,2,0,0,1,1.92,1.45L216.05,90H40ZM102,102h52v10a26,26,0,0,1-52,0Zm-64,0H90v10a26,26,0,0,1-38.18,23,6,6,0,0,0-1.65-1A26,26,0,0,1,38,112ZM202,210H54V148.66a38,38,0,0,0,42-16.21,37.95,37.95,0,0,0,64,0,38,38,0,0,0,42,16.21Zm3.83-76a6,6,0,0,0-1.65,1A26,26,0,0,1,166,112V102h52v10A26,26,0,0,1,205.83,134Z"/></svg>,
  },
  {
    label: "E-commerce & Consumer Internet", a: "#e33fb2", b: "#3a0f35",
    icon: <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" className="block w-8 h-8 mobile:w-7 mobile:h-7 text-white flex-none"><path d="M236.78,68.37A6,6,0,0,0,232,66H55.67L45.78,30.39A6,6,0,0,0,40,26H16a6,6,0,0,0,0,12H35.44L71,165.89A22.08,22.08,0,0,0,92.16,182H191a22.08,22.08,0,0,0,21.2-16.11l25.63-92.28A6,6,0,0,0,236.78,68.37Zm-36.2,94.31A10,10,0,0,1,191,170H92.16a10,10,0,0,1-9.63-7.32L59,78H224.11ZM102,216a14,14,0,1,1-14-14A14,14,0,0,1,102,216Zm104,0a14,14,0,1,1-14-14A14,14,0,0,1,206,216Z"/></svg>,
  },
  {
    label: "Technology & Software", a: "#8f5bff", b: "#1a1440",
    icon: <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" className="block w-8 h-8 mobile:w-7 mobile:h-7 text-white flex-none"><path d="M67.84,92.61,25.37,128l42.47,35.39a6,6,0,1,1-7.68,9.22l-48-40a6,6,0,0,1,0-9.22l48-40a6,6,0,0,1,7.68,9.22Zm176,30.78-48-40a6,6,0,1,0-7.68,9.22L230.63,128l-42.47,35.39a6,6,0,1,0,7.68,9.22l48-40a6,6,0,0,0,0-9.22Zm-81.79-89A6,6,0,0,0,154.36,38l-64,176A6,6,0,0,0,94,221.64a6.15,6.15,0,0,0,2,.36,6,6,0,0,0,5.64-3.95l64-176A6,6,0,0,0,162.05,34.36Z"/></svg>,
  },
  {
    label: "Logistics & Supply Chain", a: "#3a63ff", b: "#0c1440",
    icon: <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" className="block w-8 h-8 mobile:w-7 mobile:h-7 text-white flex-none"><path d="M253.57,117.78l-14-35a13.93,13.93,0,0,0-13-8.8H190V64a6,6,0,0,0-6-6H32A14,14,0,0,0,18,72V184a14,14,0,0,0,14,14H50.6a30,30,0,0,0,58.8,0h53.2a30,30,0,0,0,58.8,0H240a14,14,0,0,0,14-14V120A6,6,0,0,0,253.57,117.78ZM190,86h36.58a2,2,0,0,1,1.86,1.26L239.14,114H190ZM30,72a2,2,0,0,1,2-2H178v68H30ZM80,210a18,18,0,1,1,18-18A18,18,0,0,1,80,210Zm82.6-24H109.4a30,30,0,0,0-58.8,0H32a2,2,0,0,1-2-2V150H178v15.48A30.1,30.1,0,0,0,162.6,186ZM192,210a18,18,0,1,1,18-18A18,18,0,0,1,192,210Zm50-26a2,2,0,0,1-2,2H221.4A30.05,30.05,0,0,0,192,162c-.67,0-1.34,0-2,.07V126h52Z"/></svg>,
  },
  {
    label: "Telecom & Media", a: "#ff4d6d", b: "#3b0c18",
    icon: <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" className="block w-8 h-8 mobile:w-7 mobile:h-7 text-white flex-none"><path d="M128,90a38,38,0,1,0,38,38A38,38,0,0,0,128,90Zm0,64a26,26,0,1,1,26-26A26,26,0,0,1,128,154Zm78-26a77.74,77.74,0,0,1-19.86,52,6,6,0,0,1-8.94-8,65.93,65.93,0,0,0,0-88,6,6,0,1,1,8.94-8A77.74,77.74,0,0,1,206,128ZM67.18,102.31A65.93,65.93,0,0,0,78.8,172a6,6,0,0,1-.47,8.47,6,6,0,0,1-8.47-.47,77.93,77.93,0,0,1,0-104,6,6,0,1,1,8.94,8A66.21,66.21,0,0,0,67.18,102.31ZM246,128a117.71,117.71,0,0,1-33.71,82.58,6,6,0,0,1-8.58-8.4,105.88,105.88,0,0,0,0-148.36,6,6,0,0,1,8.58-8.4A117.71,117.71,0,0,1,246,128ZM52.29,202.18a6,6,0,0,1-8.58,8.4,117.92,117.92,0,0,1,0-165.16,6,6,0,1,1,8.58,8.4,105.88,105.88,0,0,0,0,148.36Z"/></svg>,
  },
  {
    label: "Professional Services & BPO", a: "#22a7c9", b: "#0a2a3a",
    icon: <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" className="block w-8 h-8 mobile:w-7 mobile:h-7 text-white flex-none"><path d="M106,112a6,6,0,0,1,6-6h32a6,6,0,0,1,0,12H112A6,6,0,0,1,106,112ZM230,72V200a14,14,0,0,1-14,14H40a14,14,0,0,1-14-14V72A14,14,0,0,1,40,58H82V48a22,22,0,0,1,22-22h48a22,22,0,0,1,22,22V58h42A14,14,0,0,1,230,72ZM94,58h68V48a10,10,0,0,0-10-10H104A10,10,0,0,0,94,48ZM38,72v42.79A186,186,0,0,0,128,138a185.91,185.91,0,0,0,90-23.22V72a2,2,0,0,0-2-2H40A2,2,0,0,0,38,72ZM218,200V128.37A198.12,198.12,0,0,1,128,150a198.05,198.05,0,0,1-90-21.62V200a2,2,0,0,0,2,2H216A2,2,0,0,0,218,200Z"/></svg>,
  },
  {
    label: "Conglomerates & Diversified Groups", a: "#b65cff", b: "#ff7a3d",
    icon: <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" className="block w-8 h-8 mobile:w-7 mobile:h-7 text-white flex-none"><path d="M240,210H222V96a14,14,0,0,0-14-14H142V32a14,14,0,0,0-21.77-11.64l-80,53.33A14,14,0,0,0,34,85.34V210H16a6,6,0,0,0,0,12H240a6,6,0,0,0,0-12ZM208,94a2,2,0,0,1,2,2V210H142V94ZM46,85.34a2,2,0,0,1,.89-1.66l80-53.34A2,2,0,0,1,130,32V210H46ZM110,112v16a6,6,0,0,1-12,0V112a6,6,0,0,1,12,0Zm-32,0v16a6,6,0,0,1-12,0V112a6,6,0,0,1,12,0Zm0,56v16a6,6,0,0,1-12,0V168a6,6,0,0,1,12,0Zm32,0v16a6,6,0,0,1-12,0V168a6,6,0,0,1,12,0Z"/></svg>,
  },
  {
    label: "Startups & Scale-ups", a: "#ff7a3d", b: "#7b5cff",
    icon: <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" className="block w-8 h-8 mobile:w-7 mobile:h-7 text-white flex-none"><path d="M221.86,47.24a14,14,0,0,0-13.11-13.1c-12.31-.73-43.77.39-69.88,26.5L133.52,66H74.35a13.9,13.9,0,0,0-9.89,4.1L30.11,104.44a14,14,0,0,0,7.94,23.76l39.13,5.46,45.16,45.16L127.8,218a14,14,0,0,0,23.76,7.92l34.35-34.35a13.91,13.91,0,0,0,4.1-9.89V122.48l5.35-5.35h0C221.46,91,222.59,59.56,221.86,47.24ZM38.11,115a2,2,0,0,1,.49-2L72.94,78.58A2,2,0,0,1,74.35,78h47.17L77.87,121.64l-38.14-5.32A1.93,1.93,0,0,1,38.11,115ZM178,181.65a2,2,0,0,1-.59,1.41L143.08,217.4a2,2,0,0,1-3.4-1.11l-5.32-38.16L178,134.48Zm8.87-73h0L128,167.51,88.49,128l58.87-58.88a78.47,78.47,0,0,1,60.69-23A2,2,0,0,1,209.88,48,78.47,78.47,0,0,1,186.88,108.64ZM100,190.31C95.68,199.84,81.13,222,40,222a6,6,0,0,1-6-6c0-41.13,22.16-55.68,31.69-60a6,6,0,1,1,5,10.92c-7,3.17-22.53,13.52-24.47,42.91,29.39-1.94,39.74-17.52,42.91-24.47a6,6,0,1,1,10.92,5Z"/></svg>,
  },
];

const EO = "cubic-bezier(.23,1,.32,1)";
const ROT = [-7, 5, -4, 8, -6, 3, 7, -5, 4, -8, 6, -3];
const NOISE_URL = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

function playDeal(sec) {
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const its = [...sec.querySelectorAll("[data-tile]")];
  sec.removeAttribute("data-armed");

  if (rm) {
    its.forEach(li => li.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: "ease", fill: "both" }));
    sec.setAttribute("data-ready", "1");
    return;
  }

  const ul = sec.querySelector("[data-grid]");
  const g = ul.getBoundingClientRect();
  const s = (g.width / ul.offsetWidth) || 1;
  const cx = g.left + g.width / 2;
  const cy = g.top + g.height / 2;
  const G = 220, S = 48, F = 640;

  its.forEach((li, i) => {
    const r = li.getBoundingClientRect();
    const dx = (cx - (r.left + r.width / 2)) / s;
    const dy = (cy - (r.top + r.height / 2)) / s;
    const rot = ROT[i];
    const T = G + i * S + F;
    const at = t => t / T;
    const pose = sc => `translate(${dx + (i % 3 - 1) * 2}px,${dy - Math.min(i, 4) * 2}px) rotate(${rot * 0.6}deg) scale(${sc})`;
    const show = at(G + Math.max(0, i - 4) * S);
    const lift = at(G + i * S);

    li.style.zIndex = 30 - i;

    const k = [
      { transform: pose(1), opacity: i < 5 ? 1 : 0, offset: 0, easing: EO },
      { transform: pose(0.94), opacity: i < 5 ? 1 : 0, offset: at(G * 0.8), easing: "linear" },
    ];
    if (i >= 5) {
      k.push({ transform: pose(0.94), opacity: 0, offset: Math.max(at(G * 0.8), show - 0.0001) });
      k.push({ transform: pose(0.94), opacity: 1, offset: show, easing: "linear" });
    }
    k.push({ transform: pose(0.94), opacity: 1, offset: Math.max(lift, show), easing: EO });
    k.push({ transform: `rotate(${-rot * 0.12}deg) scale(1.02)`, opacity: 1, offset: at(G + i * S + F * 0.72), easing: "cubic-bezier(.33,0,.2,1)" });
    k.push({ transform: "none", opacity: 1, offset: 1 });

    const anim = li.animate(k, { duration: T, fill: "both" });
    anim.finished.then(() => { li.style.zIndex = ""; }).catch(() => {});

    // Flight shadow
    const sh = li.querySelector("[data-sh]");
    if (sh) sh.animate([{ opacity: 1 }, { opacity: 1, offset: at(G + i * S + F * 0.55) / 1 }, { opacity: 0 }], { duration: T, fill: "both" });

    // Colour crossfade
    const back = li.querySelector("[data-back]");
    const face = li.querySelector("[data-face]");
    const fl = G + i * S;
    if (back) back.animate([{ opacity: 1 }, { opacity: 1, offset: at(fl + F * 0.4) }, { opacity: 0, offset: at(fl + F * 0.8) }, { opacity: 0 }], { duration: T, fill: "both", easing: "ease" });
    if (face) face.animate([{ opacity: 0, filter: "blur(3px)" }, { opacity: 0, filter: "blur(3px)", offset: at(fl + F * 0.45) }, { opacity: 1, filter: "blur(0px)", offset: at(fl + F * 0.82) }, { opacity: 1, filter: "blur(0px)" }], { duration: T, fill: "both", easing: "ease" });

    // Icon stamp
    const ico = li.querySelector("[data-ico]");
    if (ico) ico.animate(
      [{ transform: "scale(1.45)", opacity: 0, filter: "blur(4px)" }, { transform: "scale(.94)", opacity: 1, filter: "blur(0px)", offset: 0.62 }, { transform: "none", opacity: 1, filter: "blur(0px)" }],
      { duration: 380, delay: fl + F * 0.62, easing: EO, fill: "both" }
    );
  });

  setTimeout(() => {
    sec.setAttribute("data-ready", "1");
    sec.getAnimations({ subtree: true }).forEach(a => a.finished.then(() => a.cancel()).catch(() => {}));
  }, G + 12 * S + F + 500);
}

export function Industries() {
  const secRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;

    sec.setAttribute("data-armed", "1");
    const panel = sec.querySelector("[data-panel]");
    if (!panel) return;

    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          io.disconnect();
          requestAnimationFrame(() => playDeal(sec));
        }
      });
    }, { threshold: 0.3 });
    io.observe(panel);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={secRef}
      className="bg-[#0a0a0a] text-white font-fira-sans py-[120px] mobile:py-16 [&[data-armed]_[data-tile]]:opacity-0 [@media(hover:hover)_and_(pointer:fine)]:[[data-ready]_[data-tile]:hover_[data-wash]]:opacity-100"
      aria-labelledby="ind-title"
    >
      <div className="mx-auto w-full max-w-[1440px] grid grid-cols-12 gap-x-9 px-9 mobile:grid-cols-6 mobile:gap-x-5 mobile:px-6">
        <div className="col-start-2 col-end-12 min-w-0 mobile:col-span-full">

          {/* Header */}
          <header className="flex flex-col gap-2 mb-14 mobile:mb-8">
            <p className="text-[16px] leading-[160%] tracking-[1.75px] uppercase mobile:text-[12px] mobile:tracking-[1.5px]">
              BUILT FOR EVERY SECTOR
            </p>
            <h2 id="ind-title" className="text-[40px] leading-[120%] font-medium mobile:text-[28px]">
              Industries we&apos;ve worked with
            </h2>
            <p className="text-[16px] leading-[150%] mobile:leading-[140%] text-white/[.52] max-w-[600px]">
              Different industries need different AI use cases. We build each programme around yours
            </p>
          </header>

          {/* Panel */}
          <div
            data-panel
            className="relative rounded-xl overflow-hidden isolation-isolate border border-white/[.08]"
            style={{ background: "#141414" }}
          >
            {/* Noise overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[inherit] pointer-events-none z-40"
              style={{ backgroundImage: NOISE_URL, mixBlendMode: "soft-light", opacity: 0.18 }}
            />

            {/* Tile grid */}
            <ul
              data-grid
              className="list-none grid grid-cols-6 gap-3 p-6 mobile:grid-cols-2 mobile:gap-2 mobile:p-4"
              style={{ margin: 0, padding: undefined }}
            >
              {INDUSTRIES.map((ind, i) => (
                <li
                  key={ind.label}
                  data-tile
                  className="relative aspect-square mobile:aspect-auto mobile:min-h-[120px] rounded-lg border will-change-transform transition-[border-color] duration-[280ms] ease-in-out hover:duration-[480ms]"
                  style={{ background: "#1a1a1a", borderColor: "#262626" }}
                  onMouseEnter={e => {
                    if (!secRef.current?.hasAttribute("data-ready")) return;
                    e.currentTarget.style.borderColor = "rgba(255,255,255,.14)";
                    const wash = e.currentTarget.querySelector("[data-wash]");
                    if (wash) { wash.style.transition = "opacity 480ms cubic-bezier(.23,1,.32,1)"; wash.style.opacity = "1"; }
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "#262626";
                    const wash = e.currentTarget.querySelector("[data-wash]");
                    if (wash) { wash.style.transition = "opacity 280ms ease"; wash.style.opacity = "0"; }
                  }}
                >
                  {/* Card back (colour, visible during deal) */}
                  <span
                    data-back
                    aria-hidden="true"
                    className="absolute pointer-events-none rounded-[inherit] opacity-0"
                    style={{
                      inset: -1,
                      background: `radial-gradient(90% 70% at 15% 100%,${ind.a} 0%,transparent 70%),radial-gradient(80% 70% at 100% 0%,${ind.b} 0%,transparent 70%),#151515`,
                    }}
                  />
                  {/* Hover wash */}
                  <span
                    data-wash
                    aria-hidden="true"
                    className="absolute pointer-events-none rounded-[inherit] opacity-0 transition-opacity duration-[280ms] ease-in-out"
                    style={{
                      inset: -1,
                      background: `radial-gradient(120% 100% at 0% 0%,color-mix(in oklab,${ind.a} 30%,transparent) 0%,transparent 70%),radial-gradient(110% 90% at 100% 100%,color-mix(in oklab,${ind.b} 22%,transparent) 0%,transparent 70%)`,
                    }}
                  />
                  {/* Flight shadow */}
                  <span
                    data-sh
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[inherit] pointer-events-none opacity-0"
                    style={{ boxShadow: "0 24px 48px rgba(0,0,0,.55),0 8px 16px rgba(0,0,0,.4)" }}
                  />
                  {/* Face */}
                  <span
                    data-face
                    className="relative h-full p-5 flex flex-col justify-between mobile:p-4 mobile:gap-3"
                  >
                    <span data-ico>{ind.icon}</span>
                    <span className="text-[16px] leading-[150%] font-medium mobile:text-[14px] mobile:leading-[145%]">
                      {ind.label}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            {/* Footer note */}
            <p className="relative border-t border-white/[.06] px-6 py-4 text-[12px] leading-[150%] text-white/[.52] mobile:px-4">
              Not an exhaustive list. We tailor every program to your industry.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
