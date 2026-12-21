import { useRef } from "react";
import { Art } from "../shared/Art";
import { EASE_OUT, arrive, flare, hide, shimmer, show, spring, travel, useStory } from "./useStory";

// Non-coding outcome cards whose screens are rebuilt as live UI (Build Apps,
// Automate Workflow) or that need more than their art layers (Master Prompt
// Engineering's rim light). Each scene draws the card's art layers and its own
// UI over them, in one box Program scales to the card, and plays one story when
// the card comes into view (useStory). Decorative (aria-hidden on Program's wrapper).

const G = "/assets/program/gen";
const MOCK_TEXT = { fontFeatureSettings: '"salt" 1' };
const SETTLE = spring({ stiffness: 220, damping: 22 });

function rise(el, delay, { from = "translateY(8px)", dim = 0, duration = 560 } = {}) {
  const cs = getComputedStyle(el);
  return el.animate(
    [
      { opacity: dim, transform: from, filter: "blur(3px)" },
      { opacity: cs.opacity, transform: "none", filter: "none" },
    ],
    { duration, delay, easing: EASE_OUT, fill: "both" },
  );
}

function wake(el, delay, dim) {
  return el.animate(
    [
      { opacity: dim, transform: "none", filter: "brightness(1)" },
      { opacity: 1, transform: "scale(1.03)", filter: "brightness(1.6)", offset: 0.3 },
      { opacity: 1, transform: "none", filter: "none" },
    ],
    { duration: 720, delay, easing: "ease-out", fill: "both" },
  );
}

const glint = (el, delay, duration = 600) =>
  el.animate({ filter: ["brightness(1)", "brightness(1.9)", "brightness(1)"], offset: [0, 0.35, 1] }, { duration, delay, easing: "ease-out" });

function Light({ path, story, length, thickness }) {
  return (
    <span
      data-story={story}
      className="pointer-events-none absolute top-0 left-0 rounded-full opacity-0"
      style={{
        width: length,
        height: thickness,
        offsetPath: `path("${path}")`,
        offsetRotate: "auto",
        background: "linear-gradient(90deg, rgba(255,255,255,0), #fff 70%)",
        boxShadow: `0 0 ${thickness * 2}px rgba(255,255,255,.9)`,
      }}
    />
  );
}

function SceneRoot({ story, live, slot, layers, width, height, children }) {
  const root = useRef(null);
  useStory(root, live, story, slot);
  return (
    <div ref={root} className="absolute inset-0">
      <Art layers={layers} width={width} height={height} style={{ position: "absolute", top: 0, left: 0 }} />
      {children}
    </div>
  );
}

/* ---------- Build Apps with AI ---------- */

const APPS_SCREEN = {
  desktop: { left: 40, top: 100, width: 420, height: 367, backdrop: 12, x: -22.01, y: -18.42, scale: 0.73734 },
  mobile: { left: 31, top: 97, width: 322, height: 281, backdrop: 14, x: -13.27, y: -10.23, scale: 0.55903 },
};

const icon = (children, size, style) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="absolute" style={style}>
    {children}
  </svg>
);

const ICONS = {
  overview: (
    <>
      <rect x="3" y="3" width="7.5" height="7.5" rx="3.25" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="3.25" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="3.25" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="3.25" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14a8 3 0 0 0 16 0V5" />
      <path d="M4 12a8 3 0 0 0 16 0" />
    </>
  ),
  sql: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="m7.5 9.5 2.5 2.5-2.5 2.5" />
      <path d="M12.5 15h4" />
    </>
  ),
  users: (
    <>
      <circle cx="8" cy="7.5" r="3.5" />
      <circle cx="16.5" cy="7.5" r="3.5" />
      <path d="M2 20.5c0-3.3 2.7-6 6-6 .9 0 1.8.2 2.6.6" />
      <path d="M10 20.5c0-3.3 2.9-6 6.5-6s6.5 2.7 6.5 6Z" />
    </>
  ),
  storage: (
    <>
      <rect x="2.5" y="4" width="19" height="16" rx="2.5" />
      <path d="M2.5 11h19" />
      <path d="M6.5 7.5h.01M6.5 14.5h.01" strokeWidth={2.25} />
    </>
  ),
  edge: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M9.5 17c1.7 0 2.4-.9 2.4-2.4V9.6c0-1.7.8-2.8 2.6-2.6" />
      <path d="M9.5 11.5h5" />
    </>
  ),
  ai: (
    <>
      <path d="M12 2.5c1.6 0 2.4 1.6 2.9 3.2.4 1.3 1.5 2.4 2.8 2.8 1.6.5 3.3 1.3 3.3 3.5s-1.7 3-3.3 3.5c-1.3.4-2.4 1.5-2.8 2.8-.5 1.6-1.3 3.2-2.9 3.2s-2.4-1.6-2.9-3.2c-.4-1.3-1.5-2.4-2.8-2.8C4.7 15 3 14.2 3 12s1.7-3 3.3-3.5c1.3-.4 2.4-1.5 2.8-2.8.5-1.6 1.3-3.2 2.9-3.2Z" />
      <path d="M12 8.5c.4 1.6 1.4 2.8 3 3.5-1.6.7-2.6 1.9-3 3.5-.4-1.6-1.4-2.8-3-3.5 1.6-.7 2.6-1.9 3-3.5Z" />
    </>
  ),
  secrets: (
    <>
      <path d="M2.6 17.4A2 2 0 0 0 2 18.8V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.2a2 2 0 0 0 1.4-.6l.8-.8a6.5 6.5 0 1 0-4-4Z" />
      <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
    </>
  ),
  logs: (
    <>
      <path d="M13 6h8M13 12h8M13 18h8" />
      <path d="M3 6h1M8 6h1M3 12h1M8 12h1M3 18h1M8 18h1" />
    </>
  ),
  table: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M3 9h18M9 9v12" />
    </>
  ),
  settings: (
    <>
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
};

const NAV = [
  ["Overview", "overview"],
  ["Database", "database"],
  ["SQL editor", "sql"],
  ["Users", "users"],
  ["Storage", "storage"],
  ["Edge functions", "edge"],
  ["AI", "ai"],
  ["Secrets", "secrets"],
  ["Logs", "logs"],
];
const NAV_Y = (i) => 83 + 55 * i;
const SECTIONS = [
  { name: "Database", sub: "View tables and edit data", top: 61, height: 251.5, rows: [["messages", "table"], ["conversations", "table"]], nav: 1 },
  { name: "Users", sub: "View user data and config", top: 343, height: 191, rows: [["Auth settings", "settings"]], nav: 3 },
  { name: "Storage", sub: "", top: 565, height: 220, rows: [], nav: 4 },
];
const CREAM = "#fcfbf8";
const MUTED = "#c6c2b9";
const LINE = "#282825";

function AppsDashboard() {
  return (
    <div className="absolute top-0 left-0 overflow-hidden bg-[#1c1c1c]" style={{ ...MOCK_TEXT, width: 576, height: 620 }}>
      <div className="absolute rounded-[20px] border" style={{ left: 23.5, top: 20, width: 640, height: 700, borderColor: LINE }} />
      <div data-story="a-pill" className="absolute rounded-[12px] border bg-[#282825]" style={{ left: 64.5, top: 61, width: 239.5, height: 44.5, borderColor: "#41413f" }} />
      {NAV.map(([label, ic], i) => (
        <div key={label} data-story="a-nav" data-nav={i} className="absolute" style={{ left: 0, top: NAV_Y(i) - 15, width: 300, height: 30, color: CREAM, transformOrigin: "82px 50%" }}>
          {icon(ICONS[ic], 22, { left: 81.5, top: 4 })}
          <span data-story="a-nav-label" className="absolute top-0 text-[18px] leading-[30px] whitespace-nowrap" style={{ left: 116 }}>
            {label}
          </span>
        </div>
      ))}
      {SECTIONS.map((s) => (
        <div key={s.name} data-story="a-card" className="absolute rounded-[16px] border" style={{ left: 354.5, top: s.top, width: 300, height: s.height, borderColor: LINE }}>
          <span className="absolute text-[22px] leading-none font-medium whitespace-nowrap" style={{ left: 31.5, top: 35.5, color: CREAM }}>
            {s.name}
          </span>
          {s.sub && (
            <span className="absolute text-[17px] leading-none whitespace-nowrap" style={{ left: 31, top: 70, color: MUTED }}>
              {s.sub}
            </span>
          )}
          {s.rows.map(([label, ic], r) => (
            <div key={label} data-story="a-row" data-nav={s.nav} className="absolute rounded-[10px] bg-[#282825]" style={{ left: 30, top: 110 + 60 * r, width: 300, height: 50 }}>
              {icon(ICONS[ic], 18, { left: 22, top: 16, color: MUTED })}
              <span data-story="a-row-label" className="absolute text-[17px] leading-[50px] whitespace-nowrap" style={{ left: 52, top: 0, color: CREAM }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

const APPS = {
  eager: true,
  idle: (q) => {
    hide([...q("plate"), ...q("a-screen"), ...q("a-pill"), ...q("a-row")]);
    hide(q("a-nav"), "0.3");
    hide(q("a-card"), "0.35");
  },
  done: (q) => show([...q("plate"), ...q("a-screen"), ...q("a-pill"), ...q("a-row"), ...q("a-nav"), ...q("a-card")]),
  play: (q, lead) => {
    show([...q("plate"), ...q("a-screen"), ...q("a-pill"), ...q("a-row"), ...q("a-nav"), ...q("a-card")]);
    const navAt = lead + 260;
    const nav = q("a-nav");
    const anims = [
      ...q("plate").map((el) => arrive(el, lead, { from: "scale(.96)", blur: 8, duration: 760 })),
      ...q("a-screen").map((el) => arrive(el, lead + 120, { from: "translateY(28px)", blur: 6, duration: 900 })),
      ...nav.map((el, i) => rise(el, navAt + i * 50, { from: "translateX(-10px)", dim: 0.3 })),
      ...q("a-pill").map((el) => el.animate({ opacity: [0, 1], transform: ["scale(.94)", "none"] }, { ...SETTLE, delay: navAt + 60, fill: "both" })),
      ...q("a-card").map((el, i) => rise(el, navAt + 260 + i * 160, { from: "translateY(10px)", dim: 0.35, duration: 700 })),
    ];
    const rowAt = navAt + 760;
    q("a-row").forEach((row, r) => {
      const at = rowAt + r * 380;
      anims.push(arrive(row, at, { from: "translateY(12px) scale(.98)", blur: 5, duration: 640 }));
      row.querySelectorAll('[data-story="a-row-label"]').forEach((t) => anims.push(shimmer(t, at + 80, 900)));
      const item = nav[Number(row.dataset.nav)];
      if (item) anims.push(glint(item, at + 300));
    });
    return { anims };
  },
  hover: (q) => {
    const nav = q("a-nav");
    return q("a-row").flatMap((row, r) => [
      ...Array.from(row.querySelectorAll('[data-story="a-row-label"]'), (t) => shimmer(t, r * 160, 900)),
      glint(nav[Number(row.dataset.nav)], r * 160 + 200, 560),
    ]);
  },
};

function Apps({ mobile, layers, height, live, slot }) {
  const b = mobile ? APPS_SCREEN.mobile : APPS_SCREEN.desktop;
  return (
    <SceneRoot story={APPS} live={live} slot={slot} layers={layers} width={mobile ? 327 : 432} height={height}>
      <div
        data-story="a-screen"
        className="absolute overflow-hidden rounded-[8px]"
        style={{ left: b.left, top: b.top, width: b.width, height: b.height, opacity: 0.8, backdropFilter: `blur(${b.backdrop}px)`, WebkitBackdropFilter: `blur(${b.backdrop}px)` }}
      >
        <div className="absolute top-0 left-0" style={{ transform: `translate(${b.x}px, ${b.y}px) scale(${b.scale})`, transformOrigin: "0 0" }}>
          <AppsDashboard />
        </div>
      </div>
    </SceneRoot>
  );
}

/* ---------- Automate Workflow ---------- */

const WF = { left: 27, top: 128, width: 320, height: 380, sx: 320 / 846, sy: 380 / 1024 };
const WF_EDGE = "#bbc2d9";
const WF_PORT = "#868eb9";
const WF_TEXT = "#f2f2f4";
const WF_LINK = {
  model: "M631 478C601 537 472 553 417 611",
  memory: "M775 481C747 541 659.5 549 611.5 609",
};
const WF_WIRE = "M297 365H552";
const wfNode = "absolute border-[3px] bg-[#242424]";

function WorkflowCanvas() {
  const label = "absolute text-center whitespace-nowrap leading-[29px]";
  return (
    <div
      className="absolute top-0 left-0 overflow-hidden bg-[#1a1a1a]"
      style={{
        ...MOCK_TEXT,
        width: 846,
        height: 1024,
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,.4) 1.4px, transparent 1.9px)",
        backgroundSize: "28px 28.676px",
        backgroundPosition: "5px 6.66px",
      }}
    >
      <div data-story="wf-trigger" className="absolute inset-0" style={{ transformOrigin: "216px 365px" }}>
        <img data-story="wf-bolt" alt="" src={`${G}/wf-bolt.webp`} className="absolute max-w-none" style={{ left: 98, top: 345, width: 30, height: 40, transformOrigin: "50% 50%" }} />
        <div className={wfNode} style={{ left: 145.5, top: 293.5, width: 141, height: 143, borderColor: WF_EDGE, borderRadius: "48px 14px 14px 48px" }}>
          <img alt="" src={`${G}/wf-form.webp`} className="absolute max-w-none" style={{ left: 39.5, top: 39.5, width: 62, height: 58 }} />
        </div>
        <div className="absolute rounded-full" style={{ left: 275.5, top: 354, width: 22, height: 22, background: WF_EDGE }} />
        <p className={label} style={{ left: 216, top: 445, transform: "translateX(-50%)", fontSize: 24, color: WF_TEXT }}>
          On 'Create User' form
          <br />
          submission
        </p>
      </div>
      <div className="absolute" style={{ left: 297, top: 363.5, width: 252, height: 3, background: WF_EDGE }} />
      <svg className="absolute top-0 left-0 overflow-visible" width="1" height="1">
        <path d="M547 356.5L562 365L547 373.5Z" fill={WF_EDGE} />
      </svg>
      <Light path={WF_WIRE} story="wf-l-wire" length={48} thickness={5} />
      <div data-story="wf-agent" className="absolute inset-0" style={{ transformOrigin: "736px 365px" }}>
        <div className="absolute" style={{ left: 559.5, top: 353.5, width: 9, height: 23, background: WF_EDGE, borderRadius: 2 }} />
        <div className={wfNode} style={{ left: 566.5, top: 293.5, width: 340, height: 143, borderColor: WF_EDGE, borderRadius: 14 }}>
          <img alt="" src={`${G}/wf-robot.webp`} className="absolute max-w-none" style={{ left: 38.5, top: 41.5, width: 64, height: 54 }} />
          <span className="absolute text-[27px] leading-none font-medium whitespace-nowrap" style={{ left: 129, top: 43, color: WF_TEXT }}>
            AI Agent
          </span>
          <span className="absolute text-[22px] leading-none whitespace-nowrap text-[#9b9daf]" style={{ left: 123, top: 79 }}>
            Tools Agent
          </span>
        </div>
        {[638, 782].map((x) => (
          <div key={x} className="absolute" style={{ left: x - 8, top: 429, width: 16, height: 16, background: WF_PORT, transform: "rotate(45deg)", borderRadius: 2 }} />
        ))}
        <span className="absolute text-[22px] leading-[29px] whitespace-nowrap" style={{ left: 590, top: 444, color: WF_PORT }}>
          Chat Model<span className="text-[#ff5a5a]">*</span>
        </span>
        <span className="absolute text-[22px] leading-[29px] whitespace-nowrap" style={{ left: 751, top: 444, color: WF_PORT }}>
          Memory
        </span>
      </div>
      <svg className="absolute top-0 left-0 overflow-visible" width="1" height="1" fill="none">
        {Object.entries(WF_LINK).map(([k, d]) => (
          <path key={k} data-story="wf-dash" d={d} stroke={WF_PORT} strokeOpacity={0.85} strokeWidth={3} strokeDasharray="13 9" strokeLinecap="round" />
        ))}
      </svg>
      <Light path={WF_LINK.model} story="wf-l-model" length={40} thickness={5} />
      <Light path={WF_LINK.memory} story="wf-l-memory" length={40} thickness={5} />
      {[
        ["wf-model", 399, "Model", "wf-anthropic.webp", [372, 704, 52, 40], ["Anthropic Chat", "Model"]],
        ["wf-memory", 596, "Memory", "wf-postgres.webp", [572, 700, 46, 48], ["Postgres Chat", "Memory"]],
      ].map(([story, cx, port, logo, [lx, ly, lw, lh], [l1, l2]]) => (
        <div key={story} data-story={story} className="absolute inset-0" style={{ transformOrigin: `${cx}px 723px` }}>
          <span className="absolute -translate-x-1/2 text-[22px] leading-[29px] whitespace-nowrap" style={{ left: cx, top: 620, color: WF_PORT }}>
            {port}
          </span>
          <div className="absolute" style={{ left: cx - 1.5, top: 646, width: 3, height: 12, background: WF_PORT }} />
          <div className="absolute rounded-full border-[3px] bg-[#181a25]" style={{ left: cx - 56.5, top: 666.5, width: 113, height: 113, borderColor: "#94939f" }} />
          <img alt="" src={`${G}/${logo}`} className="absolute max-w-none" style={{ left: lx, top: ly, width: lw, height: lh }} />
          <div className="absolute" style={{ left: cx - 8, top: 657, width: 16, height: 16, background: WF_PORT, transform: "rotate(45deg)", borderRadius: 2 }} />
          <p className={label} style={{ left: cx, top: 790, transform: "translateX(-50%)", fontSize: 24, color: WF_TEXT }}>
            {l1}
            <br />
            {l2}
          </p>
        </div>
      ))}
    </div>
  );
}

const flow = (el, delay, duration) =>
  el.animate({ strokeDashoffset: [0, -22 * Math.round(duration / 120)] }, { duration, delay, easing: "linear" });

const WORKFLOW = {
  eager: true,
  idle: (q) => {
    hide([...q("plate"), ...q("wf-screen")]);
    hide([...q("wf-trigger"), ...q("wf-agent"), ...q("wf-model"), ...q("wf-memory")], "0.45");
    hide(q("wf-dash"), "0.35");
  },
  done: (q) => show([...q("plate"), ...q("wf-screen"), ...q("wf-trigger"), ...q("wf-agent"), ...q("wf-model"), ...q("wf-memory"), ...q("wf-dash")]),
  play: (q, lead) => {
    show([...q("plate"), ...q("wf-screen"), ...q("wf-trigger"), ...q("wf-agent"), ...q("wf-model"), ...q("wf-memory"), ...q("wf-dash")]);
    const t = lead + 760;
    return {
      anims: [
        ...q("plate").map((el) => arrive(el, lead, { from: "scale(.96)", blur: 8, duration: 760 })),
        ...q("wf-screen").map((el) => arrive(el, lead + 120, { from: "translateY(28px)", blur: 6, duration: 900 })),
        ...q("wf-bolt").map((el) => flare(el, t, { scale: 1.4, duration: 560 })),
        ...q("wf-trigger").map((el) => wake(el, t + 60, 0.45)),
        ...q("wf-l-wire").map((el) => travel(el, t + 320, 560)),
        ...q("wf-agent").map((el) => wake(el, t + 780, 0.45)),
        ...q("wf-dash").map((el) => el.animate({ opacity: [0.35, 1] }, { duration: 300, delay: t + 1000, fill: "both" })),
        ...q("wf-dash").map((el) => flow(el, t + 1000, 1700)),
        ...q("wf-l-model").map((el) => travel(el, t + 1040, 640)),
        ...q("wf-l-memory").map((el) => travel(el, t + 1220, 640)),
        ...q("wf-model").map((el) => wake(el, t + 1580, 0.45)),
        ...q("wf-memory").map((el) => wake(el, t + 1760, 0.45)),
        ...q("wf-l-model").map((el) => travel(el, t + 2000, 560, { reverse: true })),
        ...q("wf-l-memory").map((el) => travel(el, t + 2140, 560, { reverse: true })),
        ...q("wf-agent").map((el) => flare(el, t + 2600, { scale: 1.02, duration: 640 })),
      ],
    };
  },
  hover: (q) => [
    ...q("wf-bolt").map((el) => flare(el, 0, { scale: 1.4, duration: 480 })),
    ...q("wf-l-wire").map((el) => travel(el, 120, 460)),
    ...q("wf-agent").map((el) => flare(el, 520, { scale: 1.02, duration: 520 })),
    ...q("wf-dash").map((el) => flow(el, 620, 1100)),
    ...q("wf-l-model").map((el) => travel(el, 640, 520)),
    ...q("wf-l-memory").map((el) => travel(el, 780, 520)),
    ...q("wf-model").map((el) => flare(el, 1120, { scale: 1.02, duration: 520 })),
    ...q("wf-memory").map((el) => flare(el, 1260, { scale: 1.02, duration: 520 })),
  ],
};

function Workflow({ mobile, layers, height, live, slot }) {
  return (
    <SceneRoot story={WORKFLOW} live={live} slot={slot} layers={layers} width={mobile ? 327 : 315} height={height}>
      <div
        data-story="wf-screen"
        className="absolute overflow-hidden rounded-[8px]"
        style={{ left: WF.left, top: WF.top, width: WF.width, height: WF.height, backdropFilter: "blur(7px)", WebkitBackdropFilter: "blur(7px)" }}
      >
        <div className="absolute top-0 left-0" style={{ transform: `scale(${WF.sx}, ${WF.sy})`, transformOrigin: "0 0" }}>
          <WorkflowCanvas />
        </div>
      </div>
    </SceneRoot>
  );
}

/* ---------- Master Prompt Engineering ---------- */

const RIM = "M30 135H446A8 8 0 0 1 454 143V305A8 8 0 0 1 446 313H30A8 8 0 0 1 22 305V143A8 8 0 0 1 30 135Z";
const RIM_HEAD = 70;
const RIM_TAIL = 190;
const WORD_MS = 36;
const WORD_IN_MS = 460;
const RIM_MS = 1600;

function RimLight() {
  return (
    <svg data-story="p-light" aria-hidden="true" className="pointer-events-none absolute top-0 left-0 overflow-visible opacity-0" width="1" height="1">
      <defs>
        <filter id="prompt-rim-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>
      <g fill="none" strokeLinecap="round">
        <path data-dash="tail" d={RIM} pathLength={1000} stroke="#e4ffd8" strokeOpacity={0.3} strokeWidth={3} strokeDasharray={`${RIM_TAIL} ${1000 - RIM_TAIL}`} />
        <path data-dash="glow" d={RIM} pathLength={1000} stroke="#d8ffc8" strokeWidth={5} strokeDasharray={`${RIM_HEAD} ${1000 - RIM_HEAD}`} filter="url(#prompt-rim-glow)" />
        <path data-dash="head" d={RIM} pathLength={1000} stroke="#ffffff" strokeWidth={2} strokeDasharray={`${RIM_HEAD} ${1000 - RIM_HEAD}`} />
      </g>
    </svg>
  );
}

function orbitRim(svg, delay, duration) {
  const timing = { duration, delay, easing: "cubic-bezier(.45,0,.25,1)", fill: "both" };
  const dashes = Array.from(svg.querySelectorAll("[data-dash]"), (el) => {
    const back = el.dataset.dash === "tail" ? RIM_TAIL - RIM_HEAD : 0;
    return el.animate({ strokeDashoffset: [back, back - 1000] }, timing);
  });
  const fade = svg.animate({ opacity: [0, 1, 1, 0], offset: [0, 0.08, 0.85, 1] }, timing);
  return [...dashes, fade];
}

const glowUp = (el, delay, duration) =>
  el.animate({ filter: ["brightness(1)", "brightness(2.6) saturate(1.3)", "none"], offset: [0, 0.4, 1] }, { duration, delay, easing: "ease-in-out" });

function words(q) {
  return q("p-type").flatMap((p) => {
    if (!p.dataset.split) {
      const text = p.textContent ?? "";
      p.textContent = "";
      for (const part of text.split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) p.append(part);
        else {
          const w = document.createElement("span");
          w.textContent = part;
          w.dataset.w = "";
          w.style.display = "inline-block";
          p.append(w);
        }
      }
      p.dataset.split = "1";
    }
    return Array.from(p.querySelectorAll("[data-w]"));
  });
}

const PROMPT = {
  eager: true,
  idle: (q) => {
    hide([...q("p-past"), ...q("p-next"), ...q("p-rim"), ...q("p-box"), ...words(q)]);
  },
  done: (q) => show([...q("p-past"), ...q("p-next"), ...q("p-rim"), ...q("p-box"), ...words(q)]),
  play: (q, lead) => {
    const w = words(q);
    show([...q("p-past"), ...q("p-next"), ...q("p-rim"), ...q("p-box"), ...w]);
    const typeAt = lead + 520;
    const typed = typeAt + w.length * WORD_MS + WORD_IN_MS * 0.6;
    return {
      anims: [
        ...q("p-past").map((el) => arrive(el, lead, { from: "translateY(36px)", blur: 6, duration: 1300 })),
        ...q("p-next").map((el) => arrive(el, lead + 200, { from: "translateY(20px)", blur: 6, duration: 1100 })),
        ...[...q("p-rim"), ...q("p-box")].map((el) => arrive(el, lead + 120, { from: "scale(.97)", blur: 10, duration: 820 })),
        ...w.map((el, i) =>
          el.animate(
            [
              { opacity: 0, transform: "translateY(.2em)", filter: "blur(6px)" },
              { opacity: 1, transform: "none", filter: "blur(0)" },
            ],
            { duration: WORD_IN_MS, delay: typeAt + i * WORD_MS, easing: EASE_OUT, fill: "both" },
          ),
        ),
        ...q("p-light").flatMap((el) => orbitRim(el, typed, RIM_MS)),
        ...q("p-rim").map((el) => glowUp(el, typed + RIM_MS * 0.25, RIM_MS * 0.9)),
      ],
    };
  },
  hover: (q) => [...q("p-light").flatMap((el) => orbitRim(el, 0, 1300)), ...q("p-rim").map((el) => glowUp(el, 300, 1100))],
};

function PromptScene({ layers, height, live, slot, mobile }) {
  return (
    <SceneRoot story={PROMPT} live={live} slot={slot} layers={layers} width={mobile ? 327 : 315} height={height}>
      <RimLight />
    </SceneRoot>
  );
}

export function GenSceneArt({ scene, ...props }) {
  switch (scene) {
    case "apps":
      return <Apps {...props} />;
    case "workflow":
      return <Workflow {...props} />;
    case "prompt":
      return <PromptScene {...props} />;
    default:
      return null;
  }
}

export const isGenScene = (s) => s === "apps" || s === "workflow" || s === "prompt";
