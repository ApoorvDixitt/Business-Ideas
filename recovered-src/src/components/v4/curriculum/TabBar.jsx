import { Fragment, useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { clamp } from "./model";

const W = 36; // closed tab
const G = 2; // gap
const SEP = 13; // divider + its margins
const PAD = 4;
const easeOut = (x) => 1 - Math.pow(1 - x, 3);

function layout(ow, sel, divs) {
  const L = [];
  let x = PAD;
  ow.forEach((w, k) => {
    if (divs.has(k)) x += SEP + G;
    L.push(x);
    x += (k === sel ? w : W) + G;
  });
  return { L, total: x - G + PAD };
}

/**
 * One bar for every unit: glass slider that stretches then settles, selected tab opens to its name,
 * scrolls sideways inside itself when it is wider than the card.
 */
export function TabBar({ tabs, groups, dividers, sel, reduced, onPick }) {
  const rootRef = useRef(null);
  const pillRef = useRef(null);
  const btnRefs = useRef([]);
  const clip = useRef(null);
  const anim = useRef(null);
  const prev = useRef(sel);
  const kbd = useRef(false);
  const [ow, setOw] = useState(() => tabs.map((t) => t.open.length * 9 + 28));
  const [fade, setFade] = useState({ l: false, r: false });
  const [still, setStill] = useState(true);
  const divs = useMemo(() => new Set(dividers), [dividers]);
  const { L, total } = layout(ow, sel, divs);

  const measure = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const p = document.createElement("span");
    p.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;font-size:16px;font-weight:500";
    root.appendChild(p);
    const next = tabs.map((t) => {
      p.textContent = t.open;
      return Math.ceil(p.getBoundingClientRect().width) + 28;
    });
    p.remove();
    setOw((cur) => (cur.length === next.length && cur.every((v, i) => v === next[i]) ? cur : next));
  }, [tabs]);

  useLayoutEffect(() => {
    measure();
    document.fonts?.ready.then(measure);
  }, [measure]);

  // No transitions on first paint or when measured widths change.
  useLayoutEffect(() => {
    setStill(true);
    let id = requestAnimationFrame(() => { id = requestAnimationFrame(() => setStill(false)); });
    return () => cancelAnimationFrame(id);
  }, [ow]);

  const fades = useCallback(() => {
    const r = rootRef.current;
    if (!r) return;
    const m = r.scrollWidth - r.clientWidth;
    const l = m > 2 && r.scrollLeft > 2;
    const rt = m > 2 && r.scrollLeft < m - 2;
    setFade((f) => (f.l === l && f.r === rt ? f : { l, r: rt }));
  }, []);

  useLayoutEffect(() => {
    const r = rootRef.current;
    const ro = new ResizeObserver(fades);
    ro.observe(r);
    return () => ro.disconnect();
  }, [fades]);

  const paint = (c, base) => {
    const el = pillRef.current;
    if (!el) return;
    const w = c.r - c.l;
    const st = Math.max(0, w / base - 1);
    el.style.width = `${w}px`;
    el.style.transform = `translateX(${c.l}px) scaleY(${(1 - Math.min(0.12, st * 0.22)).toFixed(3)})`;
  };

  useLayoutEffect(() => {
    const to = { l: L[sel], r: L[sel] + ow[sel] };
    const moved = prev.current !== sel;
    const dir = sel > prev.current ? 1 : -1;
    prev.current = sel;
    anim.current?.();
    anim.current = null;

    if (!moved || reduced || !clip.current) {
      clip.current = to;
      paint(to, ow[sel]);
    } else {
      const from = { ...clip.current };
      const t0 = performance.now();
      let id = 0;
      const f = (t) => {
        const lead = clamp((t - t0) / 260, 0, 1);
        const trail = clamp((t - t0 - 70) / 330, 0, 1);
        clip.current = dir > 0
          ? { l: from.l + (to.l - from.l) * easeOut(trail), r: from.r + (to.r - from.r) * easeOut(lead) }
          : { l: from.l + (to.l - from.l) * easeOut(lead), r: from.r + (to.r - from.r) * easeOut(trail) };
        paint(clip.current, ow[sel]);
        if (lead < 1 || trail < 1) id = requestAnimationFrame(f);
      };
      id = requestAnimationFrame(f);
      anim.current = () => cancelAnimationFrame(id);
    }

    // Centre the selected tab when the bar scrolls.
    const root = rootRef.current;
    const vw = root.clientWidth;
    if (total > vw) {
      root.scrollTo({ left: clamp(L[sel] + ow[sel] / 2 - vw / 2, 0, total - vw), behavior: moved && !reduced ? "smooth" : "auto" });
    }
    fades();

    if (kbd.current) {
      kbd.current = false;
      btnRefs.current[sel]?.focus();
    }
    return () => anim.current?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel, ow, reduced]);

  const onKeyDown = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    kbd.current = true;
    onPick(sel + (e.key === "ArrowRight" ? 1 : -1));
  };

  return (
    <div className="cu-selw">
      <div
        ref={rootRef}
        onScroll={fades}
        className={`cu-sc${fade.l ? " fl" : ""}${fade.r ? " fr" : ""}`}
      >
        <div className="cu-barw">
          {groups && (
            <div className="cu-labels">
              {groups.map((g) => (
                <p key={g.label} className="cu-dl" style={{ transform: `translateX(${L[g.i] + 2}px)` }}>
                  {g.label}
                </p>
              ))}
            </div>
          )}
          <div className={`cu-tabs${still ? " cu-still" : ""}`} role="tablist">
            <span ref={pillRef} className="cu-pill" aria-hidden="true" />
            {tabs.map((t, k) => (
              <Fragment key={t.open}>
                {divs.has(k) && <span className="cu-sep" aria-hidden="true" />}
                <button
                  ref={(el) => { btnRefs.current[k] = el; }}
                  type="button"
                  role="tab"
                  aria-label={t.aria}
                  aria-selected={k === sel}
                  tabIndex={k === sel ? 0 : -1}
                  className={`cu-t${k === sel ? " open sel" : ""}`}
                  style={{ width: k === sel ? ow[k] : W }}
                  onClick={() => { kbd.current = false; onPick(k); }}
                  onKeyDown={onKeyDown}
                >
                  <span className="n">{t.tab}</span>
                  <span className="s">{t.open}</span>
                </button>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

TabBar.propTypes = {
  tabs: PropTypes.arrayOf(PropTypes.shape({
    tab: PropTypes.string.isRequired,
    open: PropTypes.string.isRequired,
    aria: PropTypes.string.isRequired,
  })).isRequired,
  groups: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.string, i: PropTypes.number })),
  dividers: PropTypes.arrayOf(PropTypes.number).isRequired,
  sel: PropTypes.number.isRequired,
  reduced: PropTypes.bool,
  onPick: PropTypes.func.isRequired,
};
