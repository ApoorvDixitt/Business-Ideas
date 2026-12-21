import { useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { installUnlockListeners, playTick } from "../../../lib/v4/sound";
import { buildUnits, clamp, useDaySwap } from "./model";
import { TabBar } from "./TabBar";
import { Tools } from "./Tools";

const ACCS = ["196,214,74", "80,150,180", "50,110,180", "110,90,200", "170,110,150"];
const SWIPE_PX = 40;

const Check = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M4.5 10.5l3.5 3.5 7.5-8" stroke="rgba(255,255,255,.72)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TapIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M5.5 7V3.2a1 1 0 0 1 2 0V6l2.6.5a1.4 1.4 0 0 1 1.1 1.6l-.5 3.1a1.6 1.6 0 0 1-1.6 1.3H7a1.6 1.6 0 0 1-1.3-.7L3.6 8.6a.9.9 0 0 1 1.3-1.2z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

function Panel({ content, u, real }) {
  const sw = real ? { "data-swap": "" } : {};
  return (
    <div className="cu-pn">
      <div>
        {u.time && <p className="cu-wl" {...sw}>{u.time}</p>}
        <h3 className="cu-ttl" {...sw}>{u.title}</h3>
        <p className="cu-dsc" {...sw}>{u.desc}</p>
        <Tools content={content} tools={u.tools} swap={real} ghost={!real} />
      </div>
      <div className="cu-rc">
        {u.lists.map((l, k) => (
          <div key={k}>
            {l.label && <p className="cu-lb" {...sw}>{l.label}</p>}
            <ul className="cu-bul">
              {l.items.map((x, i) => (
                <li key={i} {...sw}>
                  {l.num ? <b className="no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</b> : <Check />}
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

Panel.propTypes = {
  content: PropTypes.object.isRequired,
  u: PropTypes.object.isRequired,
  real: PropTypes.bool,
};

export function CurriculumCard({ content }) {
  const mobile = useIsMobile();
  const reduced = useReducedMotion();
  const { unitName, groups, units } = useMemo(() => buildUnits(content), [content]);
  const tabs = useMemo(() => units.map(({ tab, open, aria }) => ({ tab, open, aria })), [units]);
  const starts = useMemo(
    () => units.reduce((a, u, k) => (k === 0 || u.group !== units[k - 1].group ? [...a, k] : a), []),
    [units],
  );
  const groupLabels = useMemo(() => groups && starts.map((i) => ({ label: groups[units[i].group], i })), [groups, starts, units]);
  const dividers = useMemo(() => (groups ? starts.slice(1) : []), [groups, starts]);

  useEffect(() => installUnlockListeners(), []);

  const [sel, setSel] = useState(0);
  const liveRef = useRef(null);
  const swipe = useRef(null);
  const shown = useDaySwap(liveRef, sel);

  const bgs = content.gradients ?? (mobile ? content.backgrounds.mobile : content.backgrounds.desktop);
  const bgIdx = units[sel].bg % bgs.length;
  // bgMotion: which way the last change went (+1 forward, -1 back), for the settle drift.
  const prevSel = useRef(sel);
  const bgDir = useRef(1);
  if (sel !== prevSel.current) {
    bgDir.current = sel > prevSel.current ? 1 : -1;
    prevSel.current = sel;
  }

  const go = (i) => {
    const n = clamp(i, 0, units.length - 1);
    if (n === sel) return;
    setSel(n);
    playTick(true);
  };

  const onPointerDown = (e) => { swipe.current = { x: e.clientX, y: e.clientY }; };
  const onPointerUp = (e) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5) go(sel + (dx < 0 ? 1 : -1));
  };

  return (
    <div className="cu-card" style={{ "--acc": ACCS[bgIdx % ACCS.length] }}>
      <div className={`cu-bgs${content.bgMotion ? " cu-drift" : ""}`} style={content.bgMotion ? { "--cu-dir": bgDir.current } : undefined} aria-hidden="true">
        {bgs.map((src, k) => (
          <div key={k} className={`${content.gradients ? "cu-g " : ""}${k === bgIdx ? "on" : ""}`} style={{ backgroundImage: content.gradients ? src : `url(${src})` }} />
        ))}
      </div>
      <TabBar tabs={tabs} groups={groupLabels} dividers={dividers} sel={sel} reduced={reduced} onPick={go} />
      <div
        className="cu-stack touch-pan-y"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { swipe.current = null; }}
      >
        <div ref={liveRef}>
          <Panel content={content} u={units[shown]} real />
        </div>
        {units.map((u) => (
          <div key={u.open} className="cu-ghost" aria-hidden="true" inert="">
            <Panel content={content} u={u} />
          </div>
        ))}
      </div>
      <p className="cu-hint">
        <TapIcon />
        {content.hint ?? `Tap a ${unitName.toLowerCase()} to see what it covers`}
      </p>
    </div>
  );
}

CurriculumCard.propTypes = {
  content: PropTypes.object.isRequired,
};
