// Shared Web Audio engine — synthesised sounds, no audio files.
// Browsers only allow audio after a real gesture. Until then every call is a silent no-op.

const MASTER_GAIN = 0.9;
const TICK_THROTTLE_MS = 36;
const UNLOCK_EVENTS = ["pointerdown", "touchend", "keydown", "click"];

let ctx = null;
let master = null;
let lastTickAt = 0;
let listenerCount = 0;

export function unlockAudio() {
  const AudioContextClass = window.AudioContext ?? window.webkitAudioContext;
  if (!AudioContextClass) return;
  if (!ctx) {
    ctx = new AudioContextClass();
    master = ctx.createGain();
    master.gain.value = MASTER_GAIN;
    master.connect(ctx.destination);
  }
  if (ctx.state !== "running") ctx.resume().catch(() => {});
}

export function installUnlockListeners() {
  if (listenerCount++ === 0) {
    UNLOCK_EVENTS.forEach((type) => window.addEventListener(type, unlockAudio, { passive: true, capture: true }));
  }
  return () => {
    if (--listenerCount === 0) {
      UNLOCK_EVENTS.forEach((type) => window.removeEventListener(type, unlockAudio, { capture: true }));
    }
  };
}

function running() {
  return ctx && master && ctx.state === "running" ? { ctx, master } : null;
}

export function vibrate(ms) {
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  try { navigator.vibrate?.(ms); } catch { /* unsupported */ }
}

function envelope(gain, at, peak, duration, attack = 0.002) {
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(peak, at + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
}

export function playTick(onTheHour) {
  const audio = running();
  if (!audio) return;
  const now = performance.now();
  if (now - lastTickAt < TICK_THROTTLE_MS) return;
  lastTickAt = now;

  const { ctx, master } = audio;
  const t = ctx.currentTime;
  const frequency = onTheHour ? 1250 : 2400;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  osc.type = "square";
  osc.frequency.value = frequency;
  filter.type = "bandpass";
  filter.frequency.value = frequency;
  filter.Q.value = 5;
  envelope(gain, t, onTheHour ? 0.16 : 0.08, onTheHour ? 0.045 : 0.025);
  osc.connect(filter).connect(gain).connect(master);
  osc.start(t);
  osc.stop(t + 0.06);
  if (onTheHour) vibrate(4);
}

export function playChime() {
  const audio = running();
  if (!audio) return;
  const { ctx, master } = audio;
  const t = ctx.currentTime;
  [660, 990].forEach((frequency, i) => {
    const at = t + i * 0.07;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = frequency;
    envelope(gain, at, 0.12, 0.22);
    osc.connect(gain).connect(master);
    osc.start(at);
    osc.stop(at + 0.25);
  });
}

export function playThunk() {
  const audio = running();
  if (!audio) return;
  const { ctx, master } = audio;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(150, t);
  osc.frequency.exponentialRampToValueAtTime(55, t + 0.18);
  envelope(gain, t, 0.35, 0.22);
  osc.connect(gain).connect(master);
  osc.start(t);
  osc.stop(t + 0.25);
  vibrate(12);
}

/* ---------- Who it's for ---------- */

let lastStageTickAt = 0;
const STAGE_TICK_THROTTLE_MS = 60;

export function playStageTick() {
  const audio = running();
  if (!audio) return;
  const now = performance.now();
  if (now - lastStageTickAt < STAGE_TICK_THROTTLE_MS) return;
  lastStageTickAt = now;
  const { ctx, master } = audio;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  osc.type = "square";
  osc.frequency.value = 1700;
  filter.type = "bandpass";
  filter.frequency.value = 1700;
  filter.Q.value = 5;
  envelope(gain, t, 0.12, 0.035, 0.003);
  osc.connect(filter).connect(gain).connect(master);
  osc.start(t);
  osc.stop(t + 0.05);
}

/* ---------- UI micro-interactions (hero, nav) ---------- */

/**
 * A crisp, quiet snap: a short glassy tick (filtered noise) over a soft knock, with a faint pitched body
 * that drops as it decays. No notes, no echo, so it stays subtle however often it plays. `k` tunes it a few
 * percent up or down: moving forward rises and moving back falls, enough to feel the direction, never
 * enough to become a melody.
 */
const step = (k) => ({
  masterGain: 0.3,
  layers: [
    { kind: "noise", filterType: "bandpass", filterFrequency: 3400 * k, filterQ: 1.1, attack: 0.0008, decay: 0.011, peak: 0.09 },
    { kind: "tone", waveform: "sine", frequency: 1480 * k, glideTo: 1180 * k, glideTime: 0.03, attack: 0.001, decay: 0.034, peak: 0.022 },
    { kind: "noise", filterType: "bandpass", filterFrequency: 700 * k, filterQ: 0.9, attack: 0.001, decay: 0.016, peak: 0.035 },
  ],
});

const UI_RECIPES = {
  tick: {
    masterGain: 0.4,
    layers: [
      { kind: "noise", filterType: "bandpass", filterFrequency: 5400, filterQ: 1.8, attack: 0.001, decay: 0.018, peak: 0.14 },
      { kind: "tone", waveform: "sine", frequency: 2600, attack: 0.001, decay: 0.012, peak: 0.018 },
    ],
  },
  press: {
    masterGain: 0.4,
    layers: [{ kind: "noise", filterType: "bandpass", filterFrequency: 1700, filterQ: 1.4, attack: 0.001, decay: 0.02, peak: 0.13 }],
  },
  release: {
    masterGain: 0.4,
    layers: [
      { kind: "noise", filterType: "bandpass", filterFrequency: 4600, filterQ: 1.8, attack: 0.001, decay: 0.016, peak: 0.12 },
      { kind: "tone", waveform: "sine", frequency: 3200, offset: 0.006, attack: 0.001, decay: 0.05, peak: 0.02 },
    ],
  },
  pulse: {
    masterGain: 0.42,
    layers: [
      { kind: "noise", filterType: "bandpass", filterFrequency: 2600, filterQ: 2.4, attack: 0.001, decay: 0.022, peak: 0.08 },
      { kind: "tone", waveform: "triangle", frequency: 620, glideTo: 1240, glideTime: 0.07, attack: 0.002, decay: 0.085, peak: 0.055 },
    ],
  },
  // Moving forward (next hero learner) or opening (the menu): the snap, a touch higher.
  stepNext: step(1.04),
  // Moving back or closing: the same snap, a touch lower.
  stepPrev: step(0.96),
};

const STOP_PADDING = 0.05;
let uiOutput = null;

function getUiOutput(c) {
  if (uiOutput) return uiOutput;
  const output = c.createGain();
  output.gain.value = 4;
  const limiter = c.createDynamicsCompressor();
  limiter.threshold.value = -8;
  limiter.knee.value = 6;
  limiter.ratio.value = 12;
  limiter.attack.value = 0.002;
  limiter.release.value = 0.08;
  output.connect(limiter).connect(c.destination);
  uiOutput = output;
  return output;
}

function renderRecipe(c, recipe) {
  const now = c.currentTime;
  const output = getUiOutput(c);
  const bus = c.createGain();
  bus.gain.value = recipe.masterGain;
  bus.connect(output);
  const extra = [];
  if (recipe.shimmer) {
    const { delay: d, feedback, wet, lowpass } = recipe.shimmer;
    const delay = c.createDelay(1);
    delay.delayTime.value = d;
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = lowpass;
    const fb = c.createGain();
    fb.gain.value = feedback;
    const wetGain = c.createGain();
    wetGain.gain.value = wet;
    bus.connect(delay);
    delay.connect(lp);
    lp.connect(fb);
    fb.connect(delay);
    lp.connect(wetGain);
    wetGain.connect(output);
    extra.push(delay, lp, fb, wetGain);
  }
  let end = 0;
  for (const layer of recipe.layers) {
    const at = now + (layer.offset ?? 0);
    const duration = layer.attack + layer.decay;
    end = Math.max(end, (layer.offset ?? 0) + duration + STOP_PADDING);
    const gain = c.createGain();
    envelope(gain, at, layer.peak, duration, layer.attack);
    if (layer.kind === "tone") {
      const osc = c.createOscillator();
      osc.type = layer.waveform;
      osc.frequency.setValueAtTime(layer.frequency, at);
      if (layer.glideTo !== undefined) {
        osc.frequency.exponentialRampToValueAtTime(layer.glideTo, at + (layer.glideTime ?? duration));
      }
      osc.connect(gain).connect(bus);
      osc.start(at);
      osc.stop(at + duration + STOP_PADDING);
    } else {
      const length = Math.max(1, Math.floor((duration + STOP_PADDING) * c.sampleRate));
      const buffer = c.createBuffer(1, length, c.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) data[i] = 2 * Math.random() - 1;
      const source = c.createBufferSource();
      source.buffer = buffer;
      const filter = c.createBiquadFilter();
      filter.type = layer.filterType;
      filter.frequency.value = layer.filterFrequency;
      if (layer.filterQ !== undefined) filter.Q.value = layer.filterQ;
      source.connect(filter).connect(gain).connect(bus);
      source.start(at);
      source.stop(at + duration + STOP_PADDING);
    }
  }
  const tail = recipe.shimmer
    ? recipe.shimmer.delay * (1 + Math.ceil(Math.log(0.001) / Math.log(recipe.shimmer.feedback)))
    : 0;
  setTimeout(() => {
    bus.disconnect();
    extra.forEach((n) => n.disconnect());
  }, (end + tail + 0.05) * 1000);
}

export function playUi(name) {
  if (navigator.userActivation?.hasBeenActive === false) return;
  unlockAudio();
  if (!ctx) return;
  const c = ctx;
  if (c.state === "running") renderRecipe(c, UI_RECIPES[name]);
  else c.resume().then(() => c.state === "running" && renderRecipe(c, UI_RECIPES[name]), () => {});
}

const HOVER_GAP_MS = 150;
let lastHoverAt = -Infinity;
let uiBound = false;

export function bindUiSounds() {
  if (uiBound) return () => {};
  uiBound = true;
  installUnlockListeners();
  const listen = (event, attr, fallback, mouseOnly = false) => {
    document.addEventListener(
      event,
      (e) => {
        const target = e.target instanceof Element ? e.target.closest(`[${attr}]`) : null;
        if (!target) return;
        if (mouseOnly && !(e.pointerType === "mouse" && matchMedia("(hover: hover) and (pointer: fine)").matches)) return;
        if (event === "pointerenter") {
          if (e.relatedTarget instanceof Node && target.contains(e.relatedTarget)) return;
          const now = performance.now();
          if (now - lastHoverAt < HOVER_GAP_MS) return;
          lastHoverAt = now;
        }
        const requested = target.getAttribute(attr);
        playUi(UI_RECIPES[requested] ? requested : fallback);
      },
      true,
    );
  };
  listen("pointerenter", "data-sound-hover", "tick", true);
  listen("pointerdown", "data-sound-press", "press");
  listen("pointerup", "data-sound-release", "release");
  return () => {};
}

export const sound = {
  tick: playTick,
  chime: playChime,
  thunk: playThunk,
  stageTick: playStageTick,
  ui: playUi,
  vibrate,
};
