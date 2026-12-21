import { useRef } from "react";
import { arrive, breathe, driver, flare, hide, light, progressOf, shimmer, show, spring, travel, useStory } from "./useStory";

// Coding track outcome cards: the art behind each card's title, transcribed from
// Figma. Positions are px on the Figma card; Program scales each scene to its card.
// Decorative: aria-hidden on the wrapper.

const E = "/assets/program/eng";
const MOCK_TEXT = { fontFeatureSettings: '"salt" 1' };

function Img({ src, className = "", style, story }) {
  return <img alt="" data-story={story} src={`${E}/${src}`} className={`pointer-events-none absolute block max-w-none ${className}`} style={style} />;
}

function Glow({ src, left, top, width, height, inner, transform, inset, className = "", story, light: lightProp }) {
  return (
    <div data-story={story} className={`absolute flex items-center justify-center ${className}`} style={{ left, top, width, height }}>
      <div className="flex-none" style={{ transform }}>
        <div className="relative" style={{ width: inner[0], height: inner[1] }}>
          <div className="absolute" style={{ inset }}>
            <img alt="" src={`${E}/${src}`} className="block size-full max-w-none" />
            {lightProp && <LightWire {...lightProp} />}
          </div>
        </div>
      </div>
    </div>
  );
}

const FLIP_90 = "rotate(90deg) scaleY(-1)";

function LightWire({ path, story, length = 18 }) {
  return (
    <span
      data-story={story}
      className="pointer-events-none absolute top-0 left-0 h-[2px] rounded-full opacity-0"
      style={{
        width: length,
        offsetPath: `path("${path}")`,
        offsetRotate: "auto",
        background: "linear-gradient(90deg, rgba(255,255,255,0), #fff 70%)",
        boxShadow: "0 0 4px rgba(255,255,255,.9)",
      }}
    />
  );
}

const WIRE = {
  m952: "M1.33 1.33C13.29 8.34 23.23 7.46 32.33 5.33C34.6 4.79 36.82 4.18 39 3.6C41.19 3.01 43.33 2.44 45.47 2C49.74 1.11 53.96 .71 58.33 1.33",
  m955: "M1.33 3.35C18.33 5.85 30.86 4.47 41.31 2.9C51.77 1.33 60.09 -.41 68.83 1.33",
  m956: "M1.33 1.33C10.26 1.33 15.35 4.55 18.86 8.94C20.63 11.14 22.01 13.71 23.28 16.45C24.52 19.24 25.75 22.12 27.04 25.03C29.71 30.84 33.06 36.58 39.38 40.66C45.69 44.74 54.94 47.13 69.33 46.06",
  w951: "M1.33 1.33C4.47 1.58 6.87 2.58 8.7 4.33C10.55 6.08 11.85 8.61 12.76 11.68C14.6 17.83 14.86 26.1 14.94 34.55C15.02 42.98 14.92 51.59 16.02 58.36C17.13 65.11 19.46 70.19 24.54 71.34",
  w952: "M1.33 1.33C4.5 1.58 6.92 2.15 8.78 3.12C10.63 4.1 11.93 5.49 12.86 7.18C14.71 10.57 15.04 15.13 15.18 19.84C15.32 24.52 15.27 29.35 16.44 33.15C17.02 35.06 17.91 36.73 19.3 38C20.69 39.27 22.56 40.13 25.06 40.45",
};

const SETTLE = spring({ stiffness: 220, damping: 22 });
const POP_SPRING = spring({ stiffness: 420, damping: 18 });

const popIn = (el, delay) =>
  el.animate({ opacity: [0, 1, 1], transform: ["scale(.3)", "scale(1)"] }, { ...POP_SPRING, delay, fill: "both" });

/* ---------- Agentic coding ---------- */

const RUN = [
  { label: "Planned the change", secs: 0.4, ms: 380 },
  { label: "Edited 3 files", secs: 2.1, ms: 720 },
  { label: "Ran the test suite", secs: 5.0, ms: 1000 },
  { label: "Fixed 1 failure, re-ran", secs: 3.2, ms: 820 },
];
const RUN_GAP_MS = 60;
const CHECK_TICK =
  "M12.8888 7.29867C12.944 7.35382 12.9878 7.4193 13.0177 7.49138C13.0476 7.56346 13.063 7.64072 13.063 7.71875C13.063 7.79678 13.0476 7.87404 13.0177 7.94612C12.9878 8.0182 12.944 8.08368 12.8888 8.13883L8.73258 12.2951C8.67743 12.3503 8.61195 12.3941 8.53987 12.424C8.46779 12.4538 8.39053 12.4692 8.3125 12.4692C8.23447 12.4692 8.15721 12.4538 8.08513 12.424C8.01305 12.3941 7.94757 12.3503 7.89242 12.2951L6.11117 10.5138C5.99976 10.4024 5.93717 10.2513 5.93717 10.0938C5.93717 9.93619 5.99976 9.78508 6.11117 9.67367C6.22258 9.56226 6.37369 9.49967 6.53125 9.49967C6.68881 9.49967 6.83992 9.56226 6.95133 9.67367L8.3125 11.0356L12.0487 7.29867C12.1038 7.24347 12.1693 7.19967 12.2414 7.16979C12.3135 7.13991 12.3907 7.12453 12.4688 7.12453C12.5468 7.12453 12.624 7.13991 12.6961 7.16979C12.7682 7.19967 12.8337 7.24347 12.8888 7.29867Z";
const CHECK_RING =
  "M17.2188 9.5C17.2188 11.0266 16.7661 12.519 15.9179 13.7883C15.0698 15.0576 13.8643 16.047 12.4538 16.6312C11.0434 17.2154 9.49144 17.3683 7.99415 17.0704C6.49686 16.7726 5.12151 16.0375 4.04202 14.958C2.96253 13.8785 2.22739 12.5031 1.92956 11.0059C1.63173 9.50856 1.78459 7.95658 2.3688 6.54616C2.95302 5.13574 3.94235 3.93024 5.21169 3.08209C6.48103 2.23395 7.97338 1.78125 9.5 1.78125C11.5465 1.78341 13.5085 2.59733 14.9556 4.04441C16.4027 5.49148 17.2166 7.45352 17.2188 9.5ZM16.0313 9.5C16.0313 8.20824 15.6482 6.94549 14.9305 5.87143C14.2129 4.79737 13.1928 3.96025 11.9994 3.46591C10.806 2.97158 9.49275 2.84224 8.22582 3.09425C6.95888 3.34626 5.79512 3.9683 4.88171 4.88171C3.9683 5.79512 3.34626 6.95888 3.09425 8.22582C2.84224 9.49275 2.97158 10.806 3.46591 11.9994C3.96025 13.1928 4.79737 14.2129 5.87143 14.9305C6.94549 15.6482 8.20824 16.0312 9.5 16.0312C11.2316 16.0293 12.8917 15.3405 14.1161 14.1161C15.3405 12.8917 16.0293 11.2316 16.0313 9.5Z";
const CHECK_DISC =
  "M16.625 9.5C16.625 10.9092 16.2071 12.2867 15.4242 13.4584C14.6413 14.6301 13.5285 15.5434 12.2266 16.0826C10.9247 16.6219 9.4921 16.763 8.10998 16.4881C6.72787 16.2132 5.45831 15.5346 4.46186 14.5381C3.46542 13.5417 2.78682 12.2721 2.5119 10.89C2.23699 9.5079 2.37808 8.0753 2.91736 6.77338C3.45663 5.47146 4.36986 4.35868 5.54156 3.57578C6.71326 2.79287 8.09081 2.375 9.5 2.375C11.3897 2.375 13.2019 3.12567 14.5381 4.46186C15.8743 5.79806 16.625 7.61033 16.625 9.5Z";

const fmtSecs = (s) => `${s.toFixed(1)} s`;

const AGENTIC = {
  idle: (q) =>
    q("run-row").forEach((row) => {
      hide([row], "0.4");
      hide([row.querySelector("[data-time]"), row.querySelector("[data-tick]")]);
      hide([row.querySelector("[data-ring]")], "0.35");
      row.querySelector("[data-time]").textContent = fmtSecs(0);
    }),
  done: (q) =>
    q("run-row").forEach((row, i) => {
      show([row, ...row.querySelectorAll("[data-time], [data-tick], [data-ring]")]);
      row.querySelector("[data-time]").textContent = fmtSecs(RUN[i].secs);
    }),
  play: (q, lead) => {
    const anims = [];
    const counts = [];
    const arc = "conic-gradient(from 0deg, transparent 0 30%, #000 100%)";
    let t = lead;
    q("run-row").forEach((row, i) => {
      const { secs, ms } = RUN[i];
      const icon = row.querySelector("svg");
      const ring = row.querySelector("[data-ring]");
      const tick = row.querySelector("[data-tick]");
      const time = row.querySelector("[data-time]");
      const label = row.querySelector("[data-label]");
      show([row, ring, tick, time]);
      anims.push(row.animate({ opacity: [0.4, 1] }, { duration: 260, delay: t, easing: "ease-out", fill: "both" }));
      anims.push(ring.animate({ opacity: [0.35, 1] }, { duration: 200, delay: t, fill: "both" }));
      anims.push(time.animate({ opacity: [0, 1], transform: ["translateY(4px)", "none"] }, { duration: 260, delay: t, easing: "ease-out", fill: "both" }));
      const turns = Math.max(1, Math.round(ms / 650));
      anims.push(
        icon.animate(
          [
            { transform: "rotate(0deg)", maskImage: arc, webkitMaskImage: arc },
            { transform: "rotate(360deg)", maskImage: arc, webkitMaskImage: arc },
          ],
          { duration: ms / turns, iterations: turns, delay: t, easing: "linear" },
        ),
      );
      anims.push(shimmer(label, t, ms));
      const count = driver(time, t, ms, "cubic-bezier(.3,0,.2,1)");
      anims.push(count);
      counts.push({ a: count, time, secs });
      anims.push(popIn(tick, t + ms));
      t += ms + RUN_GAP_MS;
    });
    const status = q("run-status");
    show(status);
    status.forEach((el) => anims.push(arrive(el, t + 120, { duration: 700 })));
    const frame = () => counts.forEach(({ a, time, secs }) => (time.textContent = fmtSecs(secs * progressOf(a))));
    return { anims, frame };
  },
  hover: (q) =>
    q("run-row").flatMap((row, i) => [
      shimmer(row.querySelector("[data-label]"), i * 130, 900),
      flare(row.querySelector("svg"), i * 130 + 320, { scale: 1.15 }),
    ]),
};

function Agentic({ dx = 0, live, slot }) {
  const root = useRef(null);
  useStory(root, live, AGENTIC, slot);
  return (
    <div ref={root} className="absolute inset-0">
      <Img src="a-bg.webp" className="rounded-[6px] object-cover" style={{ left: -188, top: -68, width: 982, height: 491 }} />
      <Glow src="a-ellipse24.svg" left={-62} top={-81} width={395} height={201} inner={[201, 395]} transform={FLIP_90} inset="-27.85% -54.73%" />
      <Glow src="a-ellipse25.svg" left={-171} top={-80} width={532} height={201} inner={[201, 532]} transform={FLIP_90} inset="-39.47% -104.48%" />
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${dx}px)` }}>
        <div
          className="absolute rounded-[12px] border border-white/30 backdrop-blur-[17px]"
          style={{
            left: 47,
            top: 120,
            width: 572,
            height: 329,
            backgroundImage: "linear-gradient(-59.94deg, rgba(23,23,27,0.46) 5.69%, rgb(21,23,132) 107.26%)",
          }}
        />
        {[185, 367].map((top) => (
          <div key={top} className="absolute h-0" style={{ left: 55, top, width: 551 }}>
            <div className="absolute" style={{ inset: "-0.71px 0 0 0" }}>
              <img alt="" src={`${E}/a-line.svg`} className="block size-full max-w-none" />
            </div>
          </div>
        ))}
        <div className="absolute flex items-start gap-[6px]" style={{ left: 69, top: 140 }}>
          <img alt="" src={`${E}/a-cube.svg`} className="size-8" />
          <div className="flex w-[95px] flex-col gap-[2px] leading-[110%] text-white/[.88]" style={MOCK_TEXT}>
            <p className="text-[14px] font-semibold tracking-[0.14px] whitespace-nowrap">payments-api</p>
            <p className="text-[12px] tracking-[0.12px] whitespace-nowrap">agent • run#128</p>
          </div>
        </div>
        <p
          className="absolute -translate-x-1/2 text-[12px] leading-[135%] tracking-[0.12px] whitespace-nowrap text-white/[.88]"
          style={{ left: 192.5, top: 206, ...MOCK_TEXT }}
        >
          {"> Add rate limiting to /login and write tests"}
        </p>
        <div className="absolute flex flex-col gap-[10px]" style={{ left: 71, top: 237, width: 511 }}>
          {RUN.map(({ label, secs }) => (
            <div key={label} data-story="run-row" className="flex items-center justify-between">
              <div className="flex items-center gap-[6px]">
                <svg viewBox="0 0 19 19" fill="white" className="size-[19px] overflow-visible">
                  <path d={CHECK_DISC} opacity={0.2} />
                  <path data-ring="" d={CHECK_RING} />
                  <path data-tick="" d={CHECK_TICK} style={{ transformBox: "fill-box", transformOrigin: "center" }} />
                </svg>
                <p data-label="" className="text-[12px] leading-[135%] tracking-[0.12px] whitespace-nowrap text-white/[.88]" style={MOCK_TEXT}>
                  {label}
                </p>
              </div>
              <p data-time="" className="text-[10px] leading-[135%] tracking-[0.1px] whitespace-nowrap text-white/[.88] tabular-nums" style={MOCK_TEXT}>
                {fmtSecs(secs)}
              </p>
            </div>
          ))}
        </div>
        <div data-story="run-status" className="absolute flex items-center gap-[6px]" style={{ left: 73, top: 381 }}>
          <img alt="" src={`${E}/a-status.svg`} className="size-[14px]" />
          <p className="text-[12px] leading-[135%] tracking-[0.12px] whitespace-nowrap text-white/[.88]" style={MOCK_TEXT}>
            You: Review and Merge
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- MCP ---------- */

const MCP_ROW = { 74: 0, 127: 1, 180: 2 };
const MCP_STORY = {
  idle: (q) => {
    hide(q("m-tile"), "0.25");
    hide(q("m-box"), "0.45");
  },
  done: (q) => show([...q("m-tile"), ...q("m-box")]),
  play: (q, lead) => {
    show([...q("m-tile"), ...q("m-box")]);
    const anims = [];
    q("m-node").forEach((el) =>
      anims.push(el.animate({ transform: ["none", "scale(1.18)", "none"] }, { duration: 520, delay: lead, easing: "cubic-bezier(.3,0,.2,1)", fill: "both" })),
    );
    q("m-in-light").forEach((el) => anims.push(travel(el, lead + 160, 560, { reverse: true })));
    const lit = lead + 620;
    q("m-box").forEach((el) => {
      anims.push(el.animate({ opacity: [0.45, Number(getComputedStyle(el).opacity)] }, { duration: 200, delay: lit, fill: "both" }));
      anims.push(el.animate({ transform: ["scale(.9)", "none"] }, { ...SETTLE, delay: lit, fill: "both" }));
      anims.push(el.animate({ filter: ["brightness(1.9)", "none"] }, { duration: 700, delay: lit, easing: "ease-out", fill: "both" }));
    });
    ["m-out-0", "m-out-1", "m-out-2"].forEach((name, row) => {
      const send = lit + 260 + row * 130;
      q(name).forEach((el) => anims.push(travel(el, send, 640, { reverse: true })));
      q("m-tile")
        .filter((el) => MCP_ROW[el.offsetTop] === row)
        .forEach((el, j) => {
          const at = send + 560 + j * 70;
          anims.push(el.animate({ opacity: [0.25, Number(getComputedStyle(el).opacity)] }, { duration: 240, delay: at, fill: "both" }));
          anims.push(el.animate({ transform: ["scale(.82)", "none"] }, { ...POP_SPRING, delay: at, fill: "both" }));
        });
    });
    return { anims };
  },
  hover: (q) => [
    ...q("m-in-light").map((el) => travel(el, 0, 460, { reverse: true })),
    ...q("m-box").map((el) => flare(el, 380, { scale: 1.04 })),
    ...["m-out-0", "m-out-1", "m-out-2"].flatMap((name, row) => [
      ...q(name).map((el) => travel(el, 520 + row * 90, 520, { reverse: true })),
      ...q("m-tile")
        .filter((el) => MCP_ROW[el.offsetTop] === row)
        .map((el, j) => flare(el, 960 + row * 90 + j * 50, { scale: 1.06 })),
    ]),
  ],
};

function Tile({ x, y, children }) {
  return (
    <div data-story="m-tile" className="absolute size-[35px]" style={{ left: x, top: y }}>
      <img alt="" src={`${E}/m-tile.svg`} className="absolute inset-0 block size-full max-w-none" />
      {children}
    </div>
  );
}

function Mcp({ live, slot }) {
  const root = useRef(null);
  useStory(root, live, MCP_STORY, slot);
  const empty = [
    [0, 21, "m-tile-empty.svg"],
    [51, 21, "m-tile-empty.svg"],
    [102, 21, "m-tile-empty.svg"],
    [0, 233, "m-tile-empty.svg"],
    [51, 233, "m-tile-empty.svg"],
    [102, 233, "m-tile-empty.svg"],
    [0, 283, "m-tile-fade.svg"],
    [51, 283, "m-tile-fade.svg"],
    [102, 283, "m-tile-fade.svg"],
  ];
  return (
    <div ref={root} className="absolute inset-0">
      <div className="absolute flex items-center justify-center" style={{ left: 0, top: -12, width: 480, height: 428 }}>
        <div className="flex-none -rotate-90">
          <div className="relative blur-[2px]" style={{ width: 428, height: 480 }}>
            <img alt="" src={`${E}/m-image.webp`} className="absolute inset-0 size-full max-w-none object-cover" />
          </div>
        </div>
      </div>
      <Img story="m-node" src="m-node.svg" style={{ left: 35, top: 254, width: 35, height: 35 }} />
      <p data-story="m-box" className="absolute -translate-x-1/2 text-[8px] leading-[135%] font-medium whitespace-nowrap text-white" style={{ left: 155, top: 224 }}>
        MCP
      </p>
      <div className="absolute" style={{ left: 127, top: 242, width: 56, height: 57 }}>
        <Img story="m-box" src="m-mcp-icon.svg" className="mix-blend-overlay" style={{ left: 11, top: 15, width: 32, height: 32 }} />
        <div data-story="m-box" className="absolute top-0 left-0 size-14 rounded-[9px] bg-[rgba(124,176,100,0.67)] mix-blend-color-dodge" />
      </div>
      <Glow light={{ path: WIRE.m952, story: "m-in-light" }} src="m-v952.svg" left={70} top={270.01} width={57} height={5.781} inner={[57, 5.781]} transform="rotate(180deg) scaleY(-1)" inset="-14.65% -2.34% -4.32% -2.34%" />
      <Glow src="m-e30.svg" left={-55} top={47.12} width={370.044} height={128.144} inner={[108.042, 364.602]} transform="rotate(86.81deg) scaleY(-1)" inset="-10.73% -36.22%" />
      <Glow src="m-e28.svg" left={223} top={22} width={201} height={532} inner={[201, 532]} transform="rotate(180deg) scaleY(-1)" inset="-20.68% -54.73%" />
      <Glow src="m-e27.svg" left={223} top={-31} width={201} height={532} inner={[201, 532]} transform="rotate(180deg) scaleY(-1)" inset="-20.68% -54.73%" />
      <Glow src="m-e31.svg" left={147} top={340} width={302.12} height={164.826} inner={[108.042, 285.961]} transform="rotate(-101.93deg)" inset="-20.68% -54.73%" />
      <div className="absolute" style={{ left: 251, top: 127, width: 124, height: 290 }}>
        {empty.map(([x, y, src]) => (
          <div key={`${x}-${y}`} className="absolute size-[35px]" style={{ left: x, top: y }}>
            <div className="absolute" style={{ inset: "-1.43%" }}>
              <img alt="" src={`${E}/${src}`} className="block size-full max-w-none" />
            </div>
          </div>
        ))}
        <Img src="m-grid.svg" style={{ left: 0, top: 0, width: 124, height: 9 }} />
        <Tile x={0} y={74}>
          <div className="absolute overflow-clip" style={{ left: 6.45, top: 6.38, width: 21.55, height: 21.11 }}>
            <div
              className="absolute"
              style={{
                inset: "0 0 1.12% 0",
                maskImage: `url(${E}/m-sym-mask.svg)`,
                WebkitMaskImage: `url(${E}/m-sym-mask.svg)`,
                maskSize: "21.55px 21.11px",
                WebkitMaskSize: "21.55px 21.11px",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
              }}
            >
              <img alt="" src={`${E}/m-sym.svg`} className="absolute inset-0 block size-full max-w-none" />
            </div>
          </div>
        </Tile>
        <Tile x={51} y={74}>
          <div className="absolute overflow-hidden opacity-40" style={{ left: 7, top: 7, width: 22, height: 22 }}>
            <img alt="" src={`${E}/m-logo.webp`} className="absolute top-0 left-0 max-w-none" style={{ width: "380%", height: "135.85%" }} />
          </div>
        </Tile>
        <Tile x={102} y={74}>
          <Img src="m-supabase.webp" className="object-contain opacity-40" style={{ left: 7, top: 6, width: 20, height: 21 }} />
        </Tile>
        <Img story="m-tile" src="m-int-a.svg" style={{ left: 0, top: 127, width: 35, height: 35 }} />
        <Tile x={51} y={127}>
          <div className="absolute overflow-clip" style={{ inset: "25.88% 17.21% 26.34% 14.49%" }}>
            <div className="absolute" style={{ inset: "0.26% 0.31% 0.03% 0.02%" }}>
              <img alt="" src={`${E}/m-salesforce.svg`} className="absolute inset-0 block size-full max-w-none" />
            </div>
          </div>
        </Tile>
        <Tile x={102} y={127}>
          <div className="absolute overflow-clip opacity-40" style={{ left: 0, top: 9, width: 34.744, height: 16.326 }}>
            <div className="absolute" style={{ inset: "16.41% 11.54% 15.29% 11.54%" }}>
              <img alt="" src={`${E}/m-logo-b.svg`} className="absolute inset-0 block size-full max-w-none" />
            </div>
          </div>
        </Tile>
        <Img story="m-tile" src="m-int-b.svg" style={{ left: 0, top: 180, width: 35, height: 35 }} />
        <Img story="m-tile" src="m-int-c.svg" style={{ left: 51, top: 180, width: 35, height: 35 }} />
        <div data-story="m-tile" className="absolute size-[35px]" style={{ left: 102, top: 180 }}>
          <div className="absolute" style={{ inset: "0 -37.48% 0 0" }}>
            <img alt="" src={`${E}/m-int-d.svg`} className="block size-full max-w-none" />
          </div>
        </div>
      </div>
      <Glow src="m-e29.svg" left={147} top={38} width={302.12} height={164.826} inner={[108.042, 285.961]} transform="rotate(101.93deg) scaleY(-1)" inset="-13.68% -36.22%" />
      <div data-story="m-node" className="absolute size-4" style={{ left: 44, top: 264 }}>
        <div className="absolute" style={{ inset: "-49.97% -50% -49.97% -49.97%" }}>
          <img alt="" src={`${E}/m-star.svg`} className="block size-full max-w-none" />
        </div>
      </div>
      <Glow light={{ path: WIRE.m955, story: "m-out-1" }} src="m-v955.svg" left={183} top={269.77} width={67.5} height={4.117} inner={[67.5, 4.117]} transform="rotate(180deg) scaleY(-1)" inset="-14.68% -1.98% -6.08% -1.98%" />
      <Glow light={{ path: WIRE.m956, story: "m-out-0" }} src="m-v956.svg" left={183} top={216} width={68} height={44.889} inner={[68, 44.889]} transform="rotate(180deg) scaleY(-1)" inset="-2.97% -1.96% -2.61% -1.96%" />
      <Glow light={{ path: WIRE.m956, story: "m-out-2" }} src="m-v956.svg" left={183} top={280} width={68} height={44.889} inner={[68, 44.889]} transform="rotate(180deg)" inset="-2.97% -1.96% -2.61% -1.96%" />
      <Glow src="m-e26.svg" left={-107} top={-75} width={532} height={201} inner={[201, 532]} transform={FLIP_90} inset="-24.44% -64.68%" />
    </div>
  );
}

/* ---------- Building agentic workflows ---------- */

const AMBER = "bg-[rgba(213,146,13,0.26)]";

function Skeleton({ className, style }) {
  return <div className={`absolute ${className}`} style={style} />;
}

function SkeletonCard({ w, h, scale, bg, border, lines, chips, head, lineSrc }) {
  const k = (n) => n * scale;
  return (
    <div className="relative shrink-0" style={{ width: w, height: h }}>
      {bg && <div className={`absolute top-0 left-0 size-full backdrop-blur-[3px] ${bg} ${border}`} style={{ borderRadius: k(6.185), borderWidth: k(0.71) }} />}
      <div className="absolute flex items-center" style={{ left: k(19.88), top: k(62.49), gap: k(2.84) }}>
        <div className={`border-[0.5px] ${chips[0]}`} style={{ width: k(17.8), height: k(13.15), borderRadius: k(2.84) }} />
        <div className={`border-[0.5px] ${chips[1]}`} style={{ width: k(50.46), height: k(13.15), borderRadius: k(2.84) }} />
      </div>
      <Skeleton className={head} style={{ left: k(19.88), top: k(8.52), width: k(46.87), height: k(7.1), borderRadius: k(1.42) }} />
      <div className="absolute h-0" style={{ left: k(8.52), top: k(22.72), width: k(143.44) }}>
        <div className="absolute" style={{ inset: "-0.71px 0 0 0" }}>
          <img alt="" src={`${E}/${lineSrc}`} className="block size-full max-w-none" />
        </div>
      </div>
      <Skeleton className={lines} style={{ left: k(19.88), top: k(29.82), width: k(119.29), height: k(7.1), borderRadius: k(1.42) }} />
      <Skeleton className={lines} style={{ left: k(19.88), top: k(41.18), width: k(62.49), height: k(7.1), borderRadius: k(1.42) }} />
    </div>
  );
}

const GREY_CHIP = "bg-[#343534] border-white/10";
const AMBER_CHIP = `${AMBER} border-white/50`;
const AMBER_LINE = `${AMBER} border-[0.5px] border-white/50`;
const PANEL_FADE = "bg-gradient-to-b from-[rgba(48,48,48,0)] to-[rgba(150,150,150,0.2)]";

const WORKFLOWS = {
  idle: (q) => {
    hide([...q("w-pr"), ...q("w-check")]);
    q("w-col").forEach((el) => (el.style.transform = "translateY(100.5px)"));
  },
  done: (q) => {
    show([...q("w-pr"), ...q("w-check")]);
    q("w-col").forEach((el) => (el.style.transform = ""));
  },
  play: (q, lead) => {
    show([...q("w-pr"), ...q("w-check")]);
    const anims = [];
    q("w-issue").forEach((el) =>
      anims.push(el.animate({ transform: ["none", "translateY(-5px) scale(1.03)", "none"] }, { duration: 700, delay: lead, easing: "cubic-bezier(.3,0,.2,1)" })),
    );
    q("w-in-light").forEach((el) => anims.push(travel(el, lead + 260, 720)));
    const think = lead + 900;
    q("w-orb").forEach((el) => anims.push(breathe(el, think, 1200, [0.5, 1], 0.3)));
    q("w-out-light").forEach((el) => anims.push(travel(el, think + 900, 600)));
    const land = think + 1400;
    q("w-col").forEach((el) => {
      el.style.transform = "";
      anims.push(el.animate({ transform: ["translateY(100.5px)", "none"] }, { ...SETTLE, delay: land, fill: "both" }));
    });
    q("w-pr").forEach((el) => anims.push(el.animate({ opacity: [0, 1], transform: ["scale(.94)", "none"] }, { ...SETTLE, delay: land, fill: "both" })));
    q("w-check").forEach((el) => anims.push(popIn(el, land + 380)));
    return { anims };
  },
  hover: (q) => [
    ...q("w-in-light").map((el) => travel(el, 0, 600)),
    ...q("w-orb").map((el) => breathe(el, 450, 800, [1], 0.45)),
    ...q("w-out-light").map((el) => travel(el, 1100, 500)),
    ...q("w-check").map((el) => flare(el, 1550, { scale: 1.25 })),
  ],
};

function WorkflowsScene({ live, slot }) {
  const root = useRef(null);
  useStory(root, live, WORKFLOWS, slot);
  const R = 165.445 / 151.958;
  return (
    <div ref={root} className="absolute inset-0">
      <div className="absolute -scale-y-100" style={{ left: 0, top: 116, width: 318, bottom: 0 }}>
        <img alt="" src={`${E}/w-bg.webp`} className="absolute inset-0 size-full max-w-none object-cover" />
      </div>
      <div className="absolute overflow-clip" style={{ left: 0, top: 116, width: 318, bottom: 0 }}>
        <div className="absolute flex -translate-y-1/2 items-center justify-center" style={{ left: 2, top: "calc(50% - 6.5px)", width: 320, height: 339 }}>
          <div className="flex-none rotate-90">
            <div className="relative opacity-5" style={{ width: 339, height: 320 }}>
              <div className="absolute" style={{ left: 0, top: 4.62, width: 338.942, height: 288.147 }}>
                <div className="absolute" style={{ inset: "-0.16% -0.14%" }}>
                  <img alt="" src={`${E}/w-vgrid.svg`} className="block size-full max-w-none" />
                </div>
              </div>
              <div className="absolute" style={{ left: 0, top: 4.62, width: 336.172, height: 311.236 }}>
                <div className="absolute" style={{ inset: "-0.15% -0.14%" }}>
                  <img alt="" src={`${E}/w-hgrid.svg`} className="block size-full max-w-none" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute overflow-clip" style={{ left: -39, top: 29, width: 169, height: 403.328 }}>
          <div className="absolute flex flex-col" style={{ left: 5.68, top: 14.2, width: 151.958, gap: 5.681 }}>
            <div data-story="w-issue" className="relative shrink-0" style={{ width: 151.958, height: 86.63 }}>
              <div className="absolute top-0 left-0 size-full rounded-[5.681px] border-[0.71px] border-white/20 bg-[rgba(93,67,15,0.53)] backdrop-blur-[2.84px]" />
              <div className="absolute flex items-center gap-[2.84px]" style={{ left: 40.32, top: 62.49 }}>
                <div className={`flex items-center justify-center rounded-[2.84px] border-[0.535px] border-white/50 px-[5.348px] py-[3.025px] ${AMBER}`}>
                  <img alt="" src={`${E}/w-chart.svg`} className="size-[7.1px]" />
                </div>
                <div className={`flex items-center justify-center rounded-[2.84px] border-[0.535px] border-white/50 px-[5.348px] py-[3.025px] ${AMBER}`}>
                  <p className="text-[5.68px] leading-[120%] font-medium whitespace-nowrap text-white uppercase opacity-50">onboarding</p>
                </div>
              </div>
              <p className="absolute text-[10px] leading-[135%] tracking-[0.1px] whitespace-nowrap text-white/40" style={{ left: 40.32, top: 5.68, ...MOCK_TEXT }}>
                Issue #42
              </p>
              <p className="absolute text-[10px] leading-[135%] tracking-[0.1px] text-white/[.88]" style={{ left: 40.32, top: 29.82, width: 95.15, ...MOCK_TEXT }}>
                Add rate limiting to /login endpoints
              </p>
              <div className="absolute h-0" style={{ left: 8.52, top: 22.72, width: 143.44 }}>
                <div className="absolute" style={{ inset: "-0.71px 0 0 0" }}>
                  <img alt="" src={`${E}/w-line341.svg`} className="block size-full max-w-none" />
                </div>
              </div>
            </div>
            <SkeletonCard w={151.958} h={86.63} scale={1} bg="bg-[rgba(93,67,15,0.53)]" border="border-white/10" lines={AMBER_LINE} chips={[GREY_CHIP, AMBER_CHIP]} head={`${AMBER} border-[0.5px] border-transparent`} lineSrc="w-line341.svg" />
            <SkeletonCard w={151.958} h={86.63} scale={1} bg="bg-[rgba(93,67,15,0.53)]" border="border-white/10" lines={AMBER_LINE} chips={[GREY_CHIP, AMBER_CHIP]} head={AMBER_LINE} lineSrc="w-line341.svg" />
            <SkeletonCard w={151.958} h={86.63} scale={1} lines="bg-[#828282]" chips={[GREY_CHIP, GREY_CHIP]} head="bg-[rgba(130,130,130,0.4)]" lineSrc="w-line341.svg" />
          </div>
          <div className={`absolute ${PANEL_FADE}`} style={{ left: -140.6, top: 129.24, width: 447.353, height: 311.017 }} />
        </div>
        <div className="absolute size-[42px]" style={{ left: 150, top: 124 }}>
          <div data-story="w-orb" className="absolute top-0 left-0 size-[42px] shadow-[0_4px_33px_rgba(0,0,0,0.5)] blur-[5px]">
            <img alt="" src={`${E}/w-orb.webp`} className="absolute inset-0 size-full max-w-none object-bottom opacity-10" />
          </div>
          <div data-story="w-orb" className="absolute overflow-hidden mix-blend-luminosity" style={{ left: -8, top: -8, width: 58, height: 58 }}>
            <img alt="" src={`${E}/w-glow.webp`} className="absolute max-w-none" style={{ left: "-133.46%", top: "-50.83%", width: "360.26%", height: "201.67%" }} />
          </div>
        </div>
        <p className="absolute -translate-x-1/2 text-[8px] leading-[135%] font-medium whitespace-nowrap text-white" style={{ left: 171, top: 176, ...MOCK_TEXT }}>
          Agent
        </p>
        <div className="absolute" style={{ left: 117.5, top: 73.5, width: 25.5, height: 70 }}>
          <div className="absolute" style={{ inset: "-1.9% 0 -1.67% -5.23%" }}>
            <img alt="" src={`${E}/w-v951.svg`} className="block size-full max-w-none" />
            <LightWire path={WIRE.w951} story="w-in-light" />
          </div>
        </div>
        <div className="absolute" style={{ left: 199.5, top: 145, width: 26, height: 39 }}>
          <div className="absolute" style={{ inset: "-3.42% 0 -3.31% -5.13%" }}>
            <img alt="" src={`${E}/w-v952.svg`} className="block size-full max-w-none" />
            <LightWire path={WIRE.w952} story="w-out-light" />
          </div>
        </div>
        <div data-story="w-col" className="absolute" style={{ left: 221, top: -184, width: 184, height: 439.126 }}>
          <div className="absolute flex flex-col" style={{ left: 6.18, top: 15.46, width: 165.445, gap: 6.185 }}>
            <SkeletonCard w={165.445} h={94.319} scale={R} bg="bg-[rgba(29,29,29,0.5)]" border="border-white/20" lines="bg-[#828282]" chips={[GREY_CHIP, GREY_CHIP]} head="bg-[rgba(130,130,130,0.4)]" lineSrc="w-line342.svg" />
            <SkeletonCard w={165.445} h={94.319} scale={R} bg="bg-[rgba(29,29,29,0.5)]" border="border-white/20" lines="bg-[#828282]" chips={[GREY_CHIP, GREY_CHIP]} head="bg-[rgba(130,130,130,0.4)]" lineSrc="w-line342.svg" />
            <SkeletonCard w={165.445} h={94.319} scale={R} bg="bg-[rgba(93,67,15,0.53)]" border="border-white/10" lines={AMBER_LINE} chips={[`${AMBER} border-white/10`, `${AMBER} border-white/10`]} head="bg-[rgba(130,130,130,0.4)]" lineSrc="w-line342.svg" />
            <div data-story="w-pr" className="relative shrink-0" style={{ width: 165.445, height: 94.319 }}>
              <div className="absolute top-0 left-0 size-full rounded-[6.185px] border-[0.773px] border-white/10 bg-[rgba(93,67,15,0.53)] backdrop-blur-[3px]" />
              <div className="absolute flex items-center" style={{ left: 9.28, top: 68.03 }}>
                <div className={`flex items-center justify-center rounded-[3.092px] border-[0.582px] border-white/50 px-[5.823px] py-[3.293px] ${AMBER}`}>
                  <p className="text-[6.18px] leading-[120%] font-medium whitespace-nowrap text-white uppercase opacity-50">test passing</p>
                </div>
              </div>
              <img alt="" data-story="w-check" src={`${E}/w-check.svg`} className="absolute size-[12.37px]" style={{ left: 7.73, top: 6.18 }} />
              <p className="absolute text-[10.8px] leading-[135%] tracking-[0.1px] whitespace-nowrap text-white" style={{ left: 23.19, top: 6.18, ...MOCK_TEXT }}>
                PR #43
              </p>
              <div className="absolute h-0" style={{ left: 9.28, top: 24.74, width: 156.17 }}>
                <div className="absolute" style={{ inset: "-0.77px 0 0 0" }}>
                  <img alt="" src={`${E}/w-line342.svg`} className="block size-full max-w-none" />
                </div>
              </div>
              <p className="absolute text-[10.8px] leading-[135%] tracking-[0.1px] whitespace-nowrap text-white/[.88]" style={{ left: 9.28, top: 32.47, ...MOCK_TEXT }}>
                3 files changed
              </p>
              <p className="absolute text-[10.8px] leading-[135%] tracking-[0.1px] whitespace-nowrap text-white/40 tabular-nums" style={{ left: 9.28, top: 46.39, ...MOCK_TEXT }}>
                +42 -8 lines
              </p>
            </div>
          </div>
          <div className={`absolute -scale-y-100 ${PANEL_FADE}`} style={{ left: -40, top: 110, width: 145, height: 169 }} />
        </div>
      </div>
      <Glow src="w-e26.svg" left={-222} top={-43} width={532} height={201} inner={[201, 532]} transform={FLIP_90} inset="-9.4% -24.88%" />
      <Glow src="w-e26.svg" left={-20} top={-49} width={532} height={201} inner={[201, 532]} transform={FLIP_90} inset="-9.4% -24.88%" />
      <Glow src="w-e28.svg" left={-222} top={-108} width={532} height={201} inner={[201, 532]} transform={FLIP_90} inset="-9.4% -24.88%" />
      <Glow src="w-e28.svg" left={-20} top={-114} width={532} height={201} inner={[201, 532]} transform={FLIP_90} inset="-9.4% -24.88%" />
    </div>
  );
}

/* ---------- Orchestrating multi-agent systems ---------- */

const TASKS = [
  { icon: "t-file.svg", label: "Update the API docs", status: "working" },
  { icon: "t-play.svg", label: "Write the missing tests", status: "working" },
  { icon: "t-warning.svg", label: "Triage Sentry errors", status: "working" },
  { icon: "t-check.svg", label: "Draft the standup summary", status: "done" },
  { icon: "t-branch.svg", label: "Open PRs for review", status: "Queued" },
];

const MULTI = {
  idle: (q) => {
    hide(q("t-row"), "0.5");
    hide([...q("t-dot"), ...q("t-done"), ...q("t-done-text")]);
    hide(q("t-was"), "1");
    q("t-row").forEach((el) => el.dataset.working !== undefined && (el.style.borderColor = "rgba(255,255,255,.2)"));
  },
  done: (q) => {
    show([...q("t-row"), ...q("t-dot"), ...q("t-done"), ...q("t-done-text"), ...q("t-was")]);
    q("t-row").forEach((el) => (el.style.borderColor = ""));
  },
  play: (q, lead) => {
    show([...q("t-row"), ...q("t-dot"), ...q("t-done"), ...q("t-done-text"), ...q("t-was")]);
    const anims = [];
    const dots = q("t-dot");
    const working = q("t-working");
    let w = 0;
    q("t-row").forEach((row, i) => {
      const at = lead + i * 140;
      const cs = getComputedStyle(row);
      const rest = { opacity: cs.opacity, border: (row.style.borderColor = "", getComputedStyle(row).borderColor) };
      anims.push(row.animate({ opacity: [0.5, Number(rest.opacity)] }, { duration: 260, delay: at, fill: "both" }));
      anims.push(row.animate({ transform: ["translateX(-10px)", "none"] }, { ...SETTLE, delay: at, fill: "both" }));
      if (row.dataset.working !== undefined) {
        anims.push(row.animate({ borderColor: ["rgba(255,255,255,.2)", rest.border] }, { duration: 420, delay: at, fill: "both" }));
        const dot = dots[w];
        const label = working[w++];
        anims.push(popIn(dot, at + 140));
        anims.push(dot.animate({ opacity: [1, 0.25, 1] }, { duration: 900, delay: at + 560, iterations: 2, easing: "ease-in-out" }));
        anims.push(shimmer(label, at + 140, 2000));
      }
    });
    const was = q("t-was");
    const finish = lead + 3 * 140 + 1500;
    was.forEach((el) => {
      anims.push(shimmer(el, lead + 3 * 140 + 140, 1360));
      anims.push(el.animate({ opacity: [1, 0], transform: ["none", "translateY(-6px)"] }, { duration: 200, delay: finish, easing: "ease-in", fill: "both" }));
    });
    q("t-done-text").forEach((el) => anims.push(el.animate({ opacity: [0, 1], transform: ["translateY(6px)", "none"] }, { ...SETTLE, delay: finish + 120, fill: "both" })));
    q("t-done").forEach((el) => anims.push(popIn(el, finish + 60)));
    return { anims };
  },
  hover: (q) => [
    ...q("t-dot").map((el, i) => el.animate({ opacity: [1, 0.25, 1] }, { duration: 700, delay: i * 120, iterations: 2, easing: "ease-in-out" })),
    ...q("t-working").map((el, i) => shimmer(el, i * 120, 1400)),
  ],
};

function MultiAgent({ width, live, slot }) {
  const root = useRef(null);
  useStory(root, live, MULTI, slot);
  return (
    <div ref={root} className="absolute inset-0">
      <Img src="t-bg.webp" className="object-cover object-bottom" style={{ left: -31, top: -1, width: width + 55, height: 417 }} />
      <Glow src="t-e27.svg" left={-117} top={-89} width={532} height={201} inner={[201, 532]} transform={FLIP_90} inset="-24.44% -64.68%" />
      <p data-story="t-count" className="absolute text-[10px] leading-[135%] tracking-[0.1px] whitespace-nowrap text-white/40" style={{ left: 20, top: 122, ...MOCK_TEXT }}>
        12 tasks
      </p>
      <div className="absolute flex flex-col gap-[6px]" style={{ left: 20, top: 149, width: width - 40 }}>
        {TASKS.map((t) => {
          const working = t.status === "working";
          const queued = t.status === "Queued";
          return (
            <div
              key={t.label}
              data-story="t-row"
              data-working={working || undefined}
              className={`relative flex h-[43px] items-center justify-between rounded-[12px] border-[0.5px] bg-[rgba(29,29,29,0.4)] px-[13px] backdrop-blur-[5px] ${
                working ? "border-white/60" : "border-white/20"
              } ${queued ? "opacity-50" : ""}`}
            >
              <div className="flex items-center gap-[6px]">
                <img alt="" data-story={t.status === "done" ? "t-done" : undefined} src={`${E}/${t.icon}`} className="size-[19px]" />
                <p className="text-[12px] leading-[135%] font-medium tracking-[0.12px] whitespace-nowrap text-white/[.88]" style={MOCK_TEXT}>
                  {t.label}
                </p>
              </div>
              <div className="flex items-center gap-[5px]">
                {working && <img alt="" data-story="t-dot" src={`${E}/t-dot.svg`} className="size-1" />}
                <p
                  data-story={working ? "t-working" : t.status === "done" ? "t-done-text" : undefined}
                  className={`relative text-[10px] leading-[135%] tracking-[0.1px] whitespace-nowrap ${working ? "text-white/30" : "text-white/[.88]"}`}
                  style={MOCK_TEXT}
                >
                  {t.status}
                </p>
                {t.status === "done" && (
                  <span data-story="t-was" aria-hidden="true" className="absolute top-1/2 right-[13px] -translate-y-1/2 text-[10px] leading-[135%] tracking-[0.1px] whitespace-nowrap text-white/30 opacity-0" style={MOCK_TEXT}>
                    working
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Inside the agent loop ---------- */

const RING = { cx: 159.0, cy: 230.01, rx: 90.01, ry: 90.01 };
const RING_PATH = `M${RING.cx} ${RING.cy - RING.ry}A${RING.rx} ${RING.ry} 0 1 1 ${RING.cx} ${RING.cy + RING.ry}A${RING.rx} ${RING.ry} 0 1 1 ${RING.cx} ${RING.cy - RING.ry}`;
const HEAD = 14;
const TAIL = 50;
const RING_GAPS = [
  [0.222, 0.27],
  [0.446, 0.55],
  [0.712, 0.788],
];
const PLAN_GAP = 0.03;

function RingLight() {
  return (
    <svg data-story="l-comet" aria-hidden="true" className="pointer-events-none absolute top-0 left-0 overflow-visible opacity-0" width="1" height="1">
      <defs>
        <filter id="ring-light-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
      </defs>
      <g fill="none" strokeLinecap="round">
        <path data-dash="tail" d={RING_PATH} pathLength={1000} stroke="white" strokeOpacity={0.28} strokeWidth={1.5} strokeDasharray={`${TAIL} ${1000 - TAIL}`} />
        <path data-dash="glow" d={RING_PATH} pathLength={1000} stroke="white" strokeWidth={3} strokeDasharray={`${HEAD} ${1000 - HEAD}`} filter="url(#ring-light-glow)" />
        <path data-dash="head" d={RING_PATH} pathLength={1000} stroke="white" strokeWidth={1.5} strokeDasharray={`${HEAD} ${1000 - HEAD}`} />
      </g>
    </svg>
  );
}

function orbit(svg, delay, duration, easing) {
  const timing = { duration, delay, easing, fill: "both" };
  const dashes = Array.from(svg.querySelectorAll("[data-dash]")).map((el) => {
    const back = el.dataset.dash === "tail" ? TAIL - HEAD : 0;
    return el.animate({ strokeDashoffset: [back, back - 1000] }, timing);
  });
  const ramp = 0.015;
  const frames = [{ offset: 0, opacity: 0 }, { offset: PLAN_GAP, opacity: 0 }, { offset: PLAN_GAP + ramp, opacity: 1 }];
  for (const [a, b] of RING_GAPS) frames.push({ offset: a - ramp, opacity: 1 }, { offset: a, opacity: 0 }, { offset: b, opacity: 0 }, { offset: b + ramp, opacity: 1 });
  frames.push({ offset: 1 - PLAN_GAP - ramp, opacity: 1 }, { offset: 1 - PLAN_GAP, opacity: 0 }, { offset: 1, opacity: 0 });
  const fade = svg.animate(frames, timing);
  return [...dashes, fade];
}

const ORBIT_MS = 2600;
const LOOP_BEATS = [0.25, 0.5, 0.75, 0.97];
const LOOP = {
  idle: (q) => hide(q("l-step"), "0.15"),
  done: (q) => show(q("l-step")),
  play: (q, lead) => {
    show(q("l-step"));
    return {
      anims: [
        ...q("l-comet").flatMap((el) => orbit(el, lead, ORBIT_MS, "linear")),
        ...q("l-step").map((el) => light(el, lead + ORBIT_MS * (Number(el.dataset.step) / 8))),
        ...q("l-orb").map((el) => breathe(el, lead, ORBIT_MS, LOOP_BEATS, 0.82, 1.06)),
      ],
    };
  },
  hover: (q) => [
    ...q("l-comet").flatMap((el) => orbit(el, 0, 1700, "linear")),
    ...q("l-step").map((el) => flare(el, 1700 * (Number(el.dataset.step) / 8), { scale: 1.1 })),
    ...q("l-orb").map((el) => breathe(el, 0, 1700, LOOP_BEATS, 0.9, 1.04)),
  ],
};

function AgentLoop({ live, slot }) {
  const root = useRef(null);
  useStory(root, live, LOOP, slot);
  const cx = 71.58 + 176.75 / 2;
  const cy = 141.01 + 174.55 / 2;
  const r = 174.55 / 2;
  const label = "absolute text-[12px] leading-none whitespace-nowrap text-white/[.72]";
  const arrows = {
    plan: [212.27, 155.27, "rotate(45deg)", "l-arrow0.svg"],
    act: [212.27, 279, "rotate(135deg) scaleY(-1)", "l-arrow1.svg"],
    observe: [81, 280, "rotate(-135deg)", "l-arrow3.svg"],
    review: [81, 155.27, "rotate(-45deg) scaleY(-1)", "l-arrow2.svg"],
  };
  const arrow = (key, step) => {
    const [x, y, transform, src] = arrows[key];
    return (
      <div key={key} data-story="l-step" data-step={step} className="absolute flex size-[25.456px] items-center justify-center" style={{ left: x, top: y }}>
        <div className="flex-none" style={{ transform }}>
          <img alt="" src={`${E}/${src}`} className="block size-[18px] max-w-none" />
        </div>
      </div>
    );
  };
  return (
    <div ref={root} className="absolute inset-0">
      <Img src="l-bg.webp" className="object-cover" style={{ left: -131, top: 20, width: 657, height: 492 }} />
      <Img story="l-orb" src="l-orb.webp" className="mix-blend-hard-light object-bottom" style={{ left: 92, top: 163, width: 134, height: 134 }} />
      <Glow src="l-e26.svg" left={-107} top={-75} width={532} height={201} inner={[201, 532]} transform={FLIP_90} inset="-24.44% -64.68%" />
      <div className="absolute" style={{ left: 71.58, top: 141.01, width: 176.75, height: 174.553 }}>
        <div className="absolute" style={{ inset: "-0.28% -0.28% -0.27% -0.27%" }}>
          <img alt="" src={`${E}/l-e105.svg`} className="block size-full max-w-none" />
        </div>
      </div>
      {arrow("plan", 1)}
      {arrow("act", 3)}
      {arrow("observe", 5)}
      {arrow("review", 7)}
      <RingLight />
      <Img src="l-e106.svg" className="mix-blend-color-burn" style={{ left: 93, top: 165, width: 128, height: 128 }} />
      <span data-story="l-step" data-step={0} className={`${label} -translate-x-1/2 -translate-y-1/2`} style={{ left: cx, top: cy - r }}>
        Plan
      </span>
      <span data-story="l-step" data-step={2} className={`${label} -translate-x-1/2 -translate-y-1/2 rotate-90`} style={{ left: cx + r, top: cy }}>
        Act
      </span>
      <span data-story="l-step" data-step={4} className={`${label} -translate-x-1/2 -translate-y-1/2`} style={{ left: cx, top: cy + r }}>
        Observe
      </span>
      <span data-story="l-step" data-step={6} className={`${label} -translate-x-1/2 -translate-y-1/2 -rotate-90`} style={{ left: cx - r, top: cy }}>
        Review
      </span>
    </div>
  );
}

export function EngSceneArt({ scene, width, mobile, live, slot }) {
  switch (scene) {
    case "agentic":
      return <Agentic dx={mobile ? -27 : 0} live={live} slot={slot} />;
    case "mcp":
      return <Mcp live={live} slot={slot} />;
    case "workflows":
      return <WorkflowsScene live={live} slot={slot} />;
    case "multiAgent":
      return <MultiAgent width={width} live={live} slot={slot} />;
    case "agentLoop":
      return <AgentLoop live={live} slot={slot} />;
    default:
      return null;
  }
}
