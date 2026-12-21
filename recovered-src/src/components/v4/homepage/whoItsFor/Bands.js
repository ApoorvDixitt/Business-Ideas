// Bands chart controller — ported from OS-NEW bands.ts (TypeScript stripped).
// Owns the chart DOM (SVG, labels, hit areas); React only mounts it.
// Not scroll-driven: a click/tap glides the highlight to a stage. Each time the chart
// comes into view the line draws in and a demo steps through the stages, then rests on
// the first and waits for clicks. Leaving the screen resets it (see reset()).

const NS = "http://www.w3.org/2000/svg";
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const easeIO = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const ss = (a) => (a <= 0 ? 0 : a >= 1 ? 1 : a * a * (3 - 2 * a));
const f = (u) => 0.04 + 0.42 * ss(u / 0.55) + 0.46 * ss((u - 0.5) / 0.5);
const easeOut = (k) => 1 - Math.pow(1 - k, 3);

function el(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  if (parent) parent.appendChild(e);
  return e;
}

const MOBILE_QUERY = "(max-width: 899px)";
// Mobile chart: 208px plot, then a 52px strip below the baseline for the year labels.
const M_PLOT = 208;
const M_LABELS = 52;
const M_TOP = 30;
const DEMO_START = 1100;
const DEMO_STEP = 560;

export class Bands {
  constructor({ chart, svg, heads, hits, stages, reduce, id, onStage }) {
    this.chart = chart;
    this.svg = svg;
    this.heads = heads;
    this.hits = hits;
    this.stages = stages;
    this.reduce = reduce;
    this.onStage = onStage;
    this.id = id;

    this.pos = 0;
    this.cur = -1;
    this.drawK = 0;
    this.revealed = false;
    this.touched = false;
    this.demoTimers = [];
    this.glideRaf = 0;
    this.drawRaf = 0;
    this.W = 0; this.H = 0; this.PB = 0; this.CW = 0; this.g = 36;
    this.p = 0; this.headH = 88; this.plotH = 315; this.desk = true;
    this.bands = [];
    this.bbg = []; this.litLayers = []; this.cum = []; this.L = 0; this.N = 220;
    this.bh = []; this.bts = []; this.hitEls = [];

    this.layout();
    this.setStage(0, true);
  }

  layout() {
    const W = this.chart.clientWidth;
    this.desk = !window.matchMedia(MOBILE_QUERY).matches;
    const desk = this.desk;
    const g = desk ? 36 : 20;
    const n = desk ? 10 : 6;
    const colW = (W - (n - 1) * g) / n;
    const p = (colW + g) / 2;
    const spans = desk ? [2, 2, 3, 3] : [1, 1, 2, 2];
    let c = 0;
    const bands = spans.map((sp) => {
      const x0 = c * (colW + g);
      const x1 = x0 + sp * colW + (sp - 1) * g;
      c += sp;
      return { x0, x1, r0: 0, r1: 0 };
    });
    bands.forEach((b, i) => {
      b.r0 = i === 0 ? 0 : b.x0 - g / 2;
      b.r1 = i === 3 ? W : b.x1 + g / 2;
    });
    const headH = desk ? 88 : 0;
    const plotH = desk ? 315 : M_PLOT;
    const PB = Math.round(headH + plotH);
    let footH = desk ? 80 : M_LABELS;
    let H = Math.round(PB + footH);
    const CW = W - (desk ? 8 : 4);
    Object.assign(this, { CW, W, g, p, bands, headH, plotH, H, PB });
    this.chart.style.height = H + "px";
    this.render();
    if (desk) {
      const need = Math.ceil(24 + Math.max(...this.bts.map((t) => t.offsetHeight)) + 24);
      if (need > footH) {
        footH = need;
        H = PB + footH;
        this.H = H;
        this.chart.style.height = H + "px";
        this.render();
      }
    }
    this.applyPos(this.pos);
    this.applyDraw(this.drawK);
    if (this.cur >= 0) this.mark(this.cur);
  }

  yAt(u) {
    const top = this.desk ? this.headH + this.plotH * 0.08 : M_TOP;
    const bot = this.PB - 2;
    return bot - f(u) * (bot - top);
  }

  render() {
    const { svg, W, H, p, bands, headH, PB } = this;
    const id = this.id;
    svg.innerHTML = "";
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const defs = el("defs", {}, svg);

    const bgr = el("linearGradient", { id: "bg" + id, x1: 0, x2: 1, y1: 0, y2: 0 }, defs);
    el("stop", { offset: 0, "stop-color": "#fffffd", "stop-opacity": 0.05 }, bgr);
    el("stop", { offset: 0.35, "stop-color": "#fffffd", "stop-opacity": 0.42 }, bgr);
    el("stop", { offset: 1, "stop-color": "#fffffd", "stop-opacity": 0.6 }, bgr);

    const ag = el("linearGradient", { id: "ag" + id, x1: 0, x2: 0, y1: 0, y2: 1 }, defs);
    el("stop", { offset: 0, "stop-color": "#c4f64a", "stop-opacity": 0.2 }, ag);
    el("stop", { offset: 1, "stop-color": "#c4f64a", "stop-opacity": 0 }, ag);

    const fm = el("linearGradient", { id: "fm" + id, x1: 0, x2: 0, y1: 0, y2: 1 }, defs);
    el("stop", { offset: 0, "stop-color": "#fff", "stop-opacity": 0.1 }, fm);
    el("stop", { offset: 0.45, "stop-color": "#fff", "stop-opacity": 1 }, fm);

    const mask = el("mask", { id: "mk" + id, maskUnits: "userSpaceOnUse", x: -20, y: headH, width: W + 40, height: H - headH }, defs);
    el("rect", { x: -20, y: headH, width: W + 40, height: H - headH, fill: `url(#fm${id})` }, mask);

    const bt = el("filter", { id: "bt" + id, filterUnits: "userSpaceOnUse", x: -40, y: -40, width: W + 80, height: H + 80 }, defs);
    el("feGaussianBlur", { stdDeviation: 1 }, bt);

    const clip = el("clipPath", { id: "cl" + id }, defs);
    this.clipR = el("rect", { x: 0, y: 0, width: 0, height: H }, clip);

    const wg = el("linearGradient", { id: "wg" + id, gradientUnits: "userSpaceOnUse", x1: 0, x2: 0, y1: 0, y2: H }, defs);
    el("stop", { offset: 0, "stop-color": "#fffffd", "stop-opacity": 0.06 }, wg);
    el("stop", { offset: (PB / H).toFixed(3), "stop-color": "#fffffd", "stop-opacity": 0.02 }, wg);
    el("stop", { offset: 1, "stop-color": "#fffffd", "stop-opacity": 0 }, wg);

    const rr = 12;
    const shape = (x0, x1, tl, tr, br) => {
      const a = tl ? rr : 0;
      const b = tr ? rr : 0;
      const c = br ? rr : 0;
      return (
        `M${x0 + a},0 H${x1 - b}` +
        (b ? ` Q${x1},0 ${x1},${b}` : "") +
        ` V${H - c}` +
        (c ? ` Q${x1},${H} ${x1 - c},${H}` : "") +
        ` H${x0} V${a}` +
        (a ? ` Q${x0},0 ${x0 + a},0` : "") +
        " Z"
      );
    };
    this.bbg = bands.map((b, i) =>
      el("path", { d: shape(b.r0, b.r1, i === 0, i === 3, i === 3), fill: `url(#wg${id})`, class: "bandbg" }, svg),
    );

    const gg = el("g", { mask: `url(#mk${id})` }, svg);
    for (let n = 1; ; n++) {
      const x = -this.g / 2 + n * p;
      if (x > W + 1) break;
      el("line", { x1: x, x2: x, y1: headH, y2: PB, class: "gl" }, gg);
    }
    for (let k = 0; PB - k * p >= headH - 1; k++) {
      const y = Math.round(PB - k * p) + 0.5;
      el("line", { x1: 0, x2: W, y1: y, y2: y, class: "gl" }, gg);
    }

    const dg = el("linearGradient", { id: "dg" + id, gradientUnits: "userSpaceOnUse", x1: 0, x2: 0, y1: 0, y2: H }, defs);
    el("stop", { offset: 0, "stop-color": "#fffffd", "stop-opacity": 0.12 }, dg);
    el("stop", { offset: (PB / H).toFixed(3), "stop-color": "#fffffd", "stop-opacity": 0.12 }, dg);
    el("stop", { offset: 1, "stop-color": "#fffffd", "stop-opacity": 0 }, dg);
    bands.slice(1).forEach((b) => el("rect", { x: Math.round(b.r0), y: 0, width: 1, height: H, fill: `url(#dg${id})` }, svg));

    const N = this.N;
    const pts = [];
    const cum = [0];
    for (let i = 0; i <= N; i++) pts.push([i / N * this.CW, this.yAt(i / N)]);
    for (let i = 1; i <= N; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    this.cum = cum;
    this.L = cum[N];
    const d = "M" + pts.map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join("L");
    el("path", { d: `${d}L${this.CW},${PB}L0,${PB}Z`, fill: `url(#ag${id})`, "clip-path": `url(#cl${id})` }, svg);
    this.base = el("path", { d, class: "base", stroke: `url(#bg${id})` }, svg);
    this.litLayers = [
      el("path", { d, class: "lithalo", filter: `url(#bt${id})` }, svg),
      el("path", { d, class: "lit" }, svg),
      el("path", { d, class: "litcore" }, svg),
    ];
    this.base.style.strokeDasharray = `${this.L} ${this.L}`;

    el("rect", { x: 0.5, y: 0.5, width: W - 1, height: H - 1, rx: 12, ry: 12, fill: "none", stroke: "#333", "stroke-width": 1 }, svg);

    this.heads.innerHTML = "";
    this.hits.innerHTML = "";
    this.bh = bands.map((b, i) => {
      const h = document.createElement("div");
      h.className = "bh";
      h.style.left = (i === 0 ? (this.desk ? 20 : 10) : b.x0) + "px";
      h.style.top = (this.desk ? 20 : PB + 12) + "px";
      const n = document.createElement("span");
      n.className = "bh-n";
      n.textContent = this.desk ? this.stages[i].label : (this.stages[i].labelShort ?? this.stages[i].label);
      const u = document.createElement("span");
      u.className = "bh-u";
      u.textContent = this.desk ? this.stages[i].unit : (this.stages[i].unitShort ?? this.stages[i].unit);
      h.append(n, u);
      this.heads.appendChild(h);
      return h;
    });
    this.bts = bands.map((b, i) => {
      const t = document.createElement("div");
      t.className = "bt" + (i === this.cur ? " on" : "");
      const w = document.createElement("p");
      w.className = "bt-w";
      w.textContent = this.stages[i].line1;
      const a = document.createElement("p");
      a.className = "bt-a";
      a.textContent = this.stages[i].line2;
      t.append(w, a);
      const lx = i === 0 ? 20 : b.x0;
      t.style.left = lx + "px";
      t.style.width = b.x1 - lx + "px";
      t.style.top = PB + 24 + "px";
      this.heads.appendChild(t);
      return t;
    });
    this.hitEls = bands.map((b, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hit";
      btn.style.left = b.r0 + "px";
      btn.style.width = b.r1 - b.r0 + "px";
      btn.setAttribute("aria-label", this.stages[i].name);
      btn.addEventListener("click", () => this.select(i));
      btn.addEventListener("pointerenter", () => {
        this.bh[i].classList.add("hov");
        this.bbg[i].classList.add("hov");
      });
      btn.addEventListener("pointerleave", () => {
        this.bh[i].classList.remove("hov");
        this.bbg[i].classList.remove("hov");
      });
      btn.addEventListener("keydown", (e) => {
        const m = { ArrowRight: 1, ArrowLeft: -1 };
        if (!(e.key in m)) return;
        e.preventDefault();
        const j = clamp(i + m[e.key], 0, 3);
        this.hitEls[j].focus();
        this.select(j);
      });
      this.hits.appendChild(btn);
      return btn;
    });
  }

  lenAtX(x) {
    const k = clamp(x / this.CW, 0, 1) * this.N;
    const i = Math.floor(k);
    const fr = k - i;
    return i >= this.N ? this.L : this.cum[i] + (this.cum[i + 1] - this.cum[i]) * fr;
  }

  applyPos(pos) {
    this.pos = pos;
    const i = Math.min(2, Math.floor(pos));
    const e = pos - i;
    const A = this.bands[i];
    const B = this.bands[Math.min(3, i + 1)];
    const lerp = (a, b) => a + (b - a) * e;
    const r0 = lerp(A.r0, B.r0);
    const r1 = lerp(A.r1, B.r1);
    const a = this.lenAtX(r0);
    const b = this.lenAtX(r1);
    const len = Math.max(0.01, b - a);
    this.litLayers.forEach((q) => {
      q.style.strokeDasharray = `${len} ${this.L * 3}`;
      q.style.strokeDashoffset = String(-a);
    });
    this.clipR.setAttribute("x", String(r0));
    this.clipR.setAttribute("width", String(Math.max(0, r1 - r0)));
  }

  applyDraw(k) {
    this.drawK = k;
    this.base.style.strokeDashoffset = String(this.L * (1 - k));
    const on = k >= 1 ? "1" : "0";
    this.litLayers.forEach((q) => (q.style.opacity = on));
    this.clipR.style.opacity = on;
  }

  mark(i) {
    this.bh.forEach((h, j) => h.classList.toggle("on", j === i));
    this.bts.forEach((t, j) => t.classList.toggle("on", j === i));
    this.bbg.forEach((r, j) => r.classList.toggle("on", j === i));
    this.hitEls.forEach((b, j) => b.setAttribute("aria-pressed", j === i ? "true" : "false"));
  }

  setStage(i, quiet) {
    if (i === this.cur) return;
    this.cur = i;
    this.mark(i);
    if (!quiet) this.onStage(i, false);
  }

  get stage() { return this.cur; }

  // Glide the highlight to stage i. `user`: a real click, so the page plays its tick.
  goTo(i, user) {
    if (i === this.cur) return;
    this.cur = i;
    this.mark(i);
    this.onStage(i, user);
    cancelAnimationFrame(this.glideRaf);
    const from = this.pos;
    if (this.reduce || from === i) { this.applyPos(i); return; }
    const dur = this.desk ? 600 : 480;
    const t0 = performance.now();
    const step = (now) => {
      const k = clamp((now - t0) / dur, 0, 1);
      this.applyPos(from + (i - from) * easeOut(k));
      if (k < 1) this.glideRaf = requestAnimationFrame(step);
    };
    this.glideRaf = requestAnimationFrame(step);
  }

  // A real click/tap/key press: it takes over, and the demo stops for good.
  select(i) {
    this.touched = true;
    this.clearDemo();
    this.goTo(i, true);
  }

  clearDemo() {
    this.demoTimers.forEach(clearTimeout);
    this.demoTimers = [];
  }

  // Demo once the chart is on view: 1 -> 2 -> 3 -> back to the first. No sound.
  startDemo() {
    if (this.reduce || this.touched) return;
    [1, 2, 3, 0].forEach((st, j) => {
      this.demoTimers.push(window.setTimeout(() => { if (!this.touched) this.goTo(st, false); }, DEMO_START + j * DEMO_STEP));
    });
  }

  reveal() {
    this.revealed = true;
    if (this.reduce) { this.applyDraw(1); return; }
    const t0 = performance.now();
    const D = 1000;
    const step = (now) => {
      const k = clamp((now - t0) / D, 0, 1);
      this.applyDraw(easeIO(k));
      if (k < 1) this.drawRaf = requestAnimationFrame(step);
    };
    this.drawRaf = requestAnimationFrame(step);
    this.startDemo();
  }

  // Section left the screen: back to the first stage with the line undrawn, so the
  // next visit plays the intro again.
  reset() {
    this.clearDemo();
    cancelAnimationFrame(this.glideRaf);
    cancelAnimationFrame(this.drawRaf);
    this.revealed = false;
    this.touched = false;
    this.applyDraw(0);
    if (this.cur !== 0) {
      this.cur = 0;
      this.mark(0);
      this.onStage(0, false);
    }
    this.applyPos(0);
  }

  destroy() {
    this.clearDemo();
    cancelAnimationFrame(this.glideRaf);
    cancelAnimationFrame(this.drawRaf);
  }
}
