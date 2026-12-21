import { useEffect, useRef, useState, useCallback } from "react";
import PropTypes from "prop-types";
import { Container } from "../homepage/shared/Container";
import "./css/how-we-work.css";

// ─── data ─────────────────────────────────────────────────────────────────────
const W = [
  {
    label: "Ownership",
    hl: "You’ll own things visibly bigger than your title. ",
    body: "You’ll have room to make decisions, solve problems, and take on more responsibility as you grow.",
    icon: "flag",
  },
  {
    label: "Accountability",
    hl: "Every problem is somebody’s. Usually yours.",
    body: "We don’t pass along problems until the ‘right PoC’ is assigned. If you find a loophole, you fix it with the necessary help. ",
    icon: "hand-pointing",
  },
  {
    label: "Decision-making",
    hl: "Think data-first ",
    body: "Always be ready to explain your thinking, question an assumption, and change your mind when the data tells a certain story.",
    icon: "chart-bar",
  },
  {
    label: "Speed & experiments",
    hl: "Weeks, not quarters.",
    body: "There's no thick layer of process between an idea and it going live. Some experiments fail publicly, and we talk about them openly on Monday.",
    icon: "flask",
  },
  {
    label: "Collaboration",
    hl: "One team on the field.",
    body: "Sales, programs, product, tech and success work toward the same learner outcome and are measured on it together.",
    icon: "handshake",
  },
  {
    label: "Learning & growth",
    hl: "We teach AI. So we live it.",
    body: "Free access to every GrowthSchool and Outskill program, the AI tools we run on, and some of India's best AI minds.",
    icon: "graduation-cap",
  },
];

// ─── inline SVG icons (256×256 Phosphor) ──────────────────────────────────────
const PATHS = {
  flag: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z",
  "hand-pointing":
    "M196,88a27.86,27.86,0,0,0-13.35,3.39A28,28,0,0,0,144,74.7V44a28,28,0,0,0-56,0v80l-3.82-6.13A28,28,0,0,0,35.73,146l4.67,8.23C74.81,214.89,89.05,240,136,240a88.1,88.1,0,0,0,88-88V116A28,28,0,0,0,196,88Zm12,64a72.08,72.08,0,0,1-72,72c-37.63,0-47.84-18-81.68-77.68l-4.69-8.27,0-.05A12,12,0,0,1,54,121.61a11.88,11.88,0,0,1,6-1.6,12,12,0,0,1,10.41,6,1.76,1.76,0,0,0,.14.23l18.67,30A8,8,0,0,0,104,152V44a12,12,0,0,1,24,0v68a8,8,0,0,0,16,0V100a12,12,0,0,1,24,0v20a8,8,0,0,0,16,0v-4a12,12,0,0,1,24,0Z",
  "chart-bar":
    "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z",
  flask:
    "M221.69,199.77,160,96.92V40h8a8,8,0,0,0,0-16H88a8,8,0,0,0,0,16h8V96.92L34.31,199.77A16,16,0,0,0,48,224H208a16,16,0,0,0,13.72-24.23ZM110.86,103.25A7.93,7.93,0,0,0,112,99.14V40h32V99.14a7.93,7.93,0,0,0,1.14,4.11L183.36,167c-12,2.37-29.07,1.37-51.75-10.11-15.91-8.05-31.05-12.32-45.22-12.81ZM48,208l28.54-47.58c14.25-1.74,30.31,1.85,47.82,10.72,19,9.61,35,12.88,48,12.88a69.89,69.89,0,0,0,19.55-2.7L208,208Z",
  handshake:
    "M254.3,107.91,228.78,56.85a16,16,0,0,0-21.47-7.15L182.44,62.13,130.05,48.27a8.14,8.14,0,0,0-4.1,0L73.56,62.13,48.69,49.7a16,16,0,0,0-21.47,7.15L1.7,107.9a16,16,0,0,0,7.15,21.47l27,13.51,55.49,39.63a8.06,8.06,0,0,0,2.71,1.25l64,16a8,8,0,0,0,7.6-2.1l55.07-55.08,26.42-13.21a16,16,0,0,0,7.15-21.46Zm-54.89,33.37L165,113.72a8,8,0,0,0-10.68.61C136.51,132.27,116.66,130,104,122L147.24,80h31.81l27.21,54.41ZM41.53,64,62,74.22,36.43,125.27,16,115.06Zm116,119.13L99.42,168.61l-49.2-35.14,28-56L128,64.28l9.8,2.59-45,43.68-.08.09a16,16,0,0,0,2.72,24.81c20.56,13.13,45.37,11,64.91-5L188,152.66Zm62-57.87-25.52-51L214.47,64,240,115.06Zm-87.75,92.67a8,8,0,0,1-7.75,6.06,8.13,8.13,0,0,1-1.95-.24L80.41,213.33a7.89,7.89,0,0,1-2.71-1.25L51.35,193.26a8,8,0,0,1,9.3-13l25.11,17.94L126,208.24A8,8,0,0,1,131.82,217.94Z",
  "graduation-cap":
    "M251.76,88.94l-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V240a8,8,0,0,0,16,0V199.51a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12ZM128,200c-43.27,0-68.72-21.14-80-33.71V126.4l76.24,40.66a8,8,0,0,0,7.52,0L176,143.47v46.34C163.4,195.69,147.52,200,128,200Zm80-33.75a97.83,97.83,0,0,1-16,14.25V134.93l16-8.53ZM188,118.94l-.22-.13-56-29.87a8,8,0,0,0-7.52,14.12L171,128l-43,22.93L25,96,128,41.07,231,96Z",
};

function Icon({ name, size = 24, className = "" }) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden="true"
      style={{ width: size, height: size, flex: "none" }}
      className={className}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

// ─── Desktop panel: swaps with crossfade ──────────────────────────────────────
function DesktopPanel({ panelRef }) {
  return (
    <div
      ref={panelRef}
      className="relative min-h-[392px] pt-3"
      role="tabpanel"
      aria-live="polite"
    />
  );
}

function useDesktop(reduced) {
  const panelRef = useRef(null);
  const barRef = useRef(null);
  const keysRef = useRef([]);
  const curRef = useRef(-1);
  const autoRef = useRef(true);
  const timers = useRef([]);

  const later = useCallback(
    (ms, fn) => {
      const id = setTimeout(fn, reduced ? 0 : ms);
      timers.current.push(id);
      return id;
    },
    [reduced],
  );

  const placeBar = useCallback((i) => {
    const k = keysRef.current[i];
    if (!k || !barRef.current) return;
    barRef.current.style.transform = `translateY(${k.offsetTop + k.offsetHeight / 2 - 12}px)`;
  }, []);

  const setItem = useCallback(
    (i, user) => {
      if (i === curRef.current) return;
      curRef.current = i;
      keysRef.current.forEach((k, n) => {
        k.classList.toggle("hww-k-cur", n === i);
        k.setAttribute("aria-selected", n === i);
      });
      placeBar(i);
      const pn = panelRef.current;
      if (!pn) return;
      pn.querySelectorAll(".hww-xf:not(.leave)").forEach((old) => {
        old.classList.add("leave");
        setTimeout(() => old.remove(), reduced ? 0 : 180);
      });
      const el = document.createElement("div");
      el.className = "hww-xf enter";
      el.innerHTML = `
      <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class="hww-big-ico mb-10" style="width:56px;height:56px">
        <path d="${PATHS[W[i].icon]}"/>
      </svg>
      <span class="block text-[16px] leading-[160%] tracking-[1.75px] uppercase text-[rgba(8,9,10,.52)] mb-2">${W[i].label}</span>
      <h3 class="text-[24px] leading-[120%] font-medium mt-2 mb-4 max-w-[18ch]">${W[i].hl}</h3>
      <p class="text-base leading-[150%] text-[rgba(8,9,10,.6)] max-w-[48ch]">${W[i].body}</p>`;
      pn.appendChild(el);
      void el.offsetWidth;
      el.classList.remove("enter");
    },
    [reduced, placeBar],
  );

  const intro = useCallback(() => {
    const bar = barRef.current;
    if (bar) {
      bar.classList.add("hww-nt");
      placeBar(0);
      void bar.offsetWidth;
      bar.classList.remove("hww-nt");
      bar.style.opacity = 1;
    }
    setItem(0, false);
    for (let n = 1; n <= W.length; n++) {
      later(n * 1700, () => {
        if (!autoRef.current) return;
        setItem(n % W.length, false);
        if (n === W.length) autoRef.current = false;
      });
    }
  }, [setItem, placeBar, later]);

  const onKeyClick = useCallback(
    (i) => {
      autoRef.current = false;
      setItem(i, true);
    },
    [setItem],
  );

  const cleanup = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    autoRef.current = true;
    curRef.current = -1;
  }, []);

  return { panelRef, barRef, keysRef, intro, onKeyClick, cleanup };
}

// ─── Mobile typer ─────────────────────────────────────────────────────────────
function buildTyper(items, reduced) {
  const caret = document.createElement("span");
  caret.className = "hww-caret";
  caret.setAttribute("aria-hidden", "true");
  let busy = false;
  const timers = [];
  const later = (ms, fn) => {
    const id = setTimeout(fn, reduced ? 0 : ms);
    timers.push(id);
  };

  const type = (it, done) => {
    busy = true;
    caret.className = "hww-caret";
    const hl = it.querySelector(".hww-ty");
    const chs = [...hl.querySelectorAll(".hww-ch")];
    it.querySelectorAll(".hww-fx.k").forEach((x) => x.classList.add("on"));
    hl.prepend(caret);
    let t = 240,
      seed = +it.dataset.i * 7 + 3;
    chs.forEach((ch) => {
      seed = (seed * 9301 + 49297) % 233280;
      t += 26 + (seed / 233280) * 16 + (/[.,']/.test(ch.textContent) ? 150 : 0);
      later(t, () => {
        ch.classList.add("on");
        ch.after(caret);
      });
    });
    later(t + 220, () =>
      it.querySelectorAll(".hww-fx.b").forEach((x) => x.classList.add("on")),
    );
    later(t + 480, () => {
      busy = false;
      done && done();
    });
  };

  const queue = [];
  let left = items.length;
  const next = () => {
    if (!queue.length) return;
    const it = queue.shift();
    type(it, () => {
      if (--left === 0) {
        caret.classList.add("blink");
        later(3000, () => caret.classList.add("gone"));
      }
      next();
    });
  };

  return {
    enqueue(it) {
      queue.push(it);
      queue.sort((a, b) => +a.dataset.i - +b.dataset.i);
      if (!busy) next();
    },
    destroy() {
      timers.forEach(clearTimeout);
    },
  };
}

// ─── Desktop layout ───────────────────────────────────────────────────────────
function DesktopHWW({ onReady }) {
  const { panelRef, barRef, keysRef, intro, onKeyClick, cleanup } = useDesktop(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion:reduce)").matches,
  );
  const fine =
    typeof window !== "undefined" &&
    window.matchMedia("(hover:hover) and (pointer:fine)").matches;

  useEffect(() => {
    onReady(intro);
    return cleanup;
  }, [onReady, intro, cleanup]);

  return (
    <div
      className="grid gap-9"
      style={{ gridTemplateColumns: "4fr 6fr", alignItems: "start" }}
    >
      {/* left: tab list */}
      <div className="relative" role="tablist" aria-label="How we work">
        {W.map((w, i) => (
          <button
            key={i}
            ref={(el) => {
              keysRef.current[i] = el;
            }}
            role="tab"
            aria-selected="false"
            className="hww-k flex items-center gap-4 w-full pl-6 py-3 text-2xl leading-[130%] text-left bg-transparent border-0 cursor-pointer font-[inherit]"
            onClick={() => onKeyClick(i)}
            onPointerEnter={fine ? () => onKeyClick(i) : undefined}
          >
            <Icon name={w.icon} size={24} />
            <span>{w.label}</span>
          </button>
        ))}
        {/* sliding bar */}
        <span
          ref={barRef}
          aria-hidden="true"
          className="hww-bar pointer-events-none absolute left-0 top-0 w-0.5 h-6 rounded-sm bg-[#08090a]"
          style={{ opacity: 0 }}
        />
      </div>
      {/* right: panel */}
      <div
        ref={panelRef}
        className="relative min-h-[392px] pt-3"
        role="tabpanel"
        aria-live="polite"
      />
    </div>
  );
}

// ─── Mobile layout ────────────────────────────────────────────────────────────
function chars(s) {
  return s
    .split(" ")
    .map(
      (word, wi) =>
        `<span class="hww-w">${[...word].map((ch) => `<span class="hww-ch">${ch === "&" ? "&amp;" : ch === "'" ? "'" : ch}</span>`).join("")}</span>`,
    )
    .join(" ");
}

function MobileHWW({ onReady }) {
  const itemRefs = useRef([]);
  const typerRef = useRef(null);
  const ioRef = useRef(null);
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion:reduce)").matches;

  const intro = useCallback(() => {
    const items = itemRefs.current.filter(Boolean);
    typerRef.current = buildTyper(items, reduced);
    ioRef.current = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.intersectionRatio < 0.6 && e.boundingClientRect.bottom > 0)
            return;
          ioRef.current.unobserve(e.target);
          typerRef.current.enqueue(e.target);
        });
      },
      { threshold: [0, 0.6] },
    );
    items.forEach((el) => ioRef.current.observe(el));
  }, [reduced]);

  useEffect(() => {
    onReady(intro);
    return () => {
      ioRef.current?.disconnect();
      typerRef.current?.destroy();
    };
  }, [onReady, intro]);

  return (
    <div className="flex flex-col gap-10">
      {W.map((w, i) => (
        <article
          key={i}
          ref={(el) => {
            itemRefs.current[i] = el;
          }}
          data-i={i}
          className="mw-it"
        >
          <div className="hww-fx k flex items-center gap-2.5 h-5">
            <Icon name={w.icon} size={20} className="text-[#08090a]" />
            <span className="text-xs leading-[150%] tracking-[1px] uppercase text-[rgba(8,9,10,.52)]">
              {w.label}
            </span>
          </div>
          <h3
            className="hww-ty text-[20px] leading-[130%] font-medium mt-3 mb-2"
            aria-label={w.hl}
            dangerouslySetInnerHTML={{ __html: chars(w.hl) }}
          />
          <p className="hww-fx b text-sm leading-[145%] text-[rgba(8,9,10,.6)]">
            {w.body}
          </p>
        </article>
      ))}
    </div>
  );
}

// ─── PropTypes ────────────────────────────────────────────────────────────────
Icon.propTypes = {
  name: PropTypes.oneOf(Object.keys(PATHS)).isRequired,
  size: PropTypes.number,
  className: PropTypes.string,
};

DesktopPanel.propTypes = {
  panelRef: PropTypes.shape({ current: PropTypes.instanceOf(Element) }),
};

DesktopHWW.propTypes = {
  onReady: PropTypes.func.isRequired,
};

MobileHWW.propTypes = {
  onReady: PropTypes.func.isRequired,
};

// ─── Section ──────────────────────────────────────────────────────────────────
export function PeopleHowWeWork() {
  const sectionRef = useRef(null);
  const hdRef = useRef(null);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 900,
  );
  const introFnRef = useRef(null);
  const hasPlayed = useRef(false);

  // breakpoint listener
  useEffect(() => {
    const mq = window.matchMedia("(max-width:899px)");
    const onChange = () => setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // intersection: fire header fade + intro once
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || hasPlayed.current) return;
        hasPlayed.current = true;
        io.disconnect();
        hdRef.current?.classList.add("in");
        setTimeout(() => introFnRef.current?.(), 240);
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handleReady = useCallback((fn) => {
    introFnRef.current = fn;
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white font-fira-sans pt-[120px] pb-0 mobile:pt-16"
      aria-labelledby="hww-t"
    >
      <Container>
        <header
          ref={hdRef}
          className="hww-hd flex flex-col gap-2 mb-14 mobile:mb-8"
        >
          <p className="text-base leading-[160%] tracking-[1.75px] uppercase text-[rgba(8,9,10,.52)] mobile:text-xs mobile:tracking-[1.5px]">
            How we work
          </p>
          <h2
            id="hww-t"
            className="text-[40px] leading-[120%] font-medium mobile:text-[28px]"
          >
            Here, you write the playbook.
          </h2>
        </header>

        {isMobile ? (
          <MobileHWW onReady={handleReady} key="mobile" />
        ) : (
          <DesktopHWW onReady={handleReady} key="desktop" />
        )}
      </Container>
    </section>
  );
}
