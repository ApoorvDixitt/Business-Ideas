// The Claude Workshop palette, taken from its hero photograph (a misty terracotta pine forest):
// sun (peach), haze (coral), rust (brick) and umber (dark bark). Lime stays the CTA colour.
// Ported from the reference repo's content/claude-workshop/palette.ts.

/** On white (Who it's for): text is AA on white; a / b are the rising tint. */
export const LIGHT_FOREST = {
  sun: { text: "#b55517", line: "#eb9a65", a: "#fef8f4", b: "#fae6d9", glow: "rgba(235,154,101,.3)", edge: "rgba(235,154,101,.55)" },
  haze: { text: "#8c4a2b", line: "#cc7f5b", a: "#fcf7f5", b: "#f5e5de", glow: "rgba(204,127,91,.3)", edge: "rgba(204,127,91,.55)" },
  rust: { text: "#663d2e", line: "#9f5f47", a: "#fbf8f6", b: "#f2e6e1", glow: "rgba(159,95,71,.3)", edge: "rgba(159,95,71,.55)" },
  umber: { text: "#4a2b26", line: "#6f4139", a: "#fbf7f7", b: "#f0e4e2", glow: "rgba(111,65,57,.3)", edge: "rgba(111,65,57,.55)" },
};

/** On the dark bands (Why free's perks): ink for glyphs, deep for the card tint. */
export const DARK_FOREST = {
  sun: { ink: "#f7d8c4", deep: "#3b281c" },
  haze: { ink: "#d89e82", deep: "#3b261c" },
  rust: { ink: "#ba7b64", deep: "#3b241c" },
  umber: { ink: "#d9bab5", deep: "#3b201c" },
};

/** Hero card: coral haze over the ground's dark bark, with ivory muted text. */
export const HERO_CARD = {
  tint: ["rgba(117,62,36,.55)", "rgba(40,24,21,.84)"],
  ink: "252,240,229",
};

/** Why-free globe: the ground's dark bark instead of grey. */
export const GLOBE_TONE = { seaA: "#2c1a17", seaB: "#140c0a", land: "#43261e" };

// The lessons card: one flat sweep per lesson, each a horizontal strip of the hero photo (sky at
// lesson 1 down to the ground at the last), set in OKLCH with lifted chroma so nothing reads grey and
// white text holds (7:1 or more).
const LESSON_STRIPS = [
  ["#75452b", "#7a4628", "#7e431f", "#7b4c31", "#794b30"],
  ["#752d05", "#7b3f1d", "#7f4521", "#7c4d33", "#7b4c31"],
  ["#702400", "#7b3000", "#80431c", "#7d4e33", "#7c4d32"],
  ["#681d00", "#722900", "#7f3800", "#7d4828", "#7b4c31"],
  ["#651b00", "#712800", "#732c00", "#823a00", "#823e0c"],
  ["#551c08", "#6a1f00", "#722b00", "#7f3200", "#803501"],
  ["#481813", "#5e1800", "#722900", "#783001", "#7d2f00"],
  ["#461615", "#501a0c", "#621e00", "#742b00", "#752d00"],
  ["#451514", "#491912", "#521808", "#641f00", "#5e1e00"],
  ["#441413", "#471714", "#491a11", "#501a0a", "#4b1c11"],
];

export function lessonGradients(n) {
  return Array.from({ length: n }, (_, i) => {
    const s = LESSON_STRIPS[Math.round((n > 1 ? i / (n - 1) : 0) * (LESSON_STRIPS.length - 1))];
    // A soft fall from top to bottom for depth (a straight shade, not a glow), over the sweep.
    return [
      "linear-gradient(180deg, rgba(255,240,229,.05) 0%, rgba(18,12,10,0) 40%, rgba(18,12,10,.32) 100%)",
      `linear-gradient(100deg, ${s[0]} 0%, ${s[1]} 25%, ${s[2]} 50%, ${s[3]} 75%, ${s[4]} 100%)`,
    ].join(", ");
  });
}
