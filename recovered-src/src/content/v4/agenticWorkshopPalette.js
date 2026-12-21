// The Agentic AI Workshop palette, taken from its hero photograph (a misty alpine lake): dusk rose,
// lilac, periwinkle and lake blue, with night navy for the dark bands. Lime stays the CTA colour.
// Ported from the reference repo's content/agentic-ai-workshop/palette.ts.

/** On white (Who it's for): text is AA on white; a / b are the rising tint. */
export const LIGHT_LAKE = {
  rose: { text: "#9c4a6f", line: "#cf86a8", a: "#fdf4f8", b: "#f7d9e7", glow: "rgba(207,134,168,.32)", edge: "rgba(207,134,168,.6)" },
  lilac: { text: "#6a589c", line: "#9a87c6", a: "#f7f5fb", b: "#e7e0f3", glow: "rgba(154,135,198,.32)", edge: "rgba(154,135,198,.6)" },
  periwinkle: { text: "#4f5d93", line: "#727eae", a: "#f4f5fa", b: "#e0e4f1", glow: "rgba(114,126,174,.3)", edge: "rgba(114,126,174,.55)" },
  lake: { text: "#2f5583", line: "#4e6da0", a: "#f2f6fa", b: "#d8e3f0", glow: "rgba(78,109,160,.3)", edge: "rgba(78,109,160,.55)" },
};

/** On the dark bands (What you'll learn): ink for glyphs, deep for the card tint. */
export const DARK_LAKE = {
  rose: { ink: "#f4bed5", deep: "rgb(60,32,48)" },
  lilac: { ink: "#bbaad6", deep: "rgb(42,34,62)" },
  periwinkle: { ink: "#9aa4d4", deep: "rgb(30,36,64)" },
  lake: { ink: "#7d9cc9", deep: "rgb(18,36,60)" },
};

/** Why it's free: the lake alone; the section accent is `sky`. */
export const WATER = {
  sky: { ink: "#9dbbe6", deep: "rgb(20,38,64)" },
  ice: { ink: "#c4d6ee", deep: "rgb(24,40,62)" },
  lake: { ink: "#7d9cc9", deep: "rgb(18,36,60)" },
  mist: { ink: "#b9c4d4", deep: "rgb(26,34,46)" },
};

/** Hero card: lilac haze over night navy, with cool muted text (the Orchestrator's is warm). */
export const HERO_CARD = {
  tint: ["rgba(84,72,122,.58)", "rgba(14,30,50,.84)"],
  ink: "232,226,250",
};
