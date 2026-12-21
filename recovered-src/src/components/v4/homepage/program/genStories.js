import { arrive, hide, show } from "./useStory";

// Non-coding outcome cards drawn from art layers alone: the two portraits
// (the rebuilt cards' stories are in GenScenes). A portrait is a photo, so a
// story can only move it, never what's inside it.

export const GEN_STORIES = {
  // Generate Professional Visuals: the portrait develops, from a grey blur to sharp colour, the way a generated image resolves.
  visuals: {
    eager: true,
    idle: (q) => hide(q("portrait")),
    done: (q) => show(q("portrait")),
    play: (q, lead) => {
      show(q("portrait"));
      return { anims: q("portrait").map((el) => arrive(el, lead, { from: "scale(1.07)", filter: "blur(18px) saturate(0) brightness(1.2)", duration: 1700 })) };
    },
  },
  // Make AI speak or sing: the portrait comes up out of the dark, like a stage light.
  voice: {
    eager: true,
    idle: (q) => hide(q("portrait")),
    done: (q) => show(q("portrait")),
    play: (q, lead) => {
      show(q("portrait"));
      return { anims: q("portrait").map((el) => arrive(el, lead, { from: "scale(1.08)", filter: "brightness(.12) blur(6px)", duration: 1800 })) };
    },
  },
};
