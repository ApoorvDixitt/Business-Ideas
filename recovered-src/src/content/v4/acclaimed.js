const A = "/images/v4/homepage/acclaimed";
const M = `${A}/mobile`;

export const acclaimed = {
  eyebrow: "Globally acclaimed",
  title: "Supported by your Favourite Influencers and Creators",
  advanceMs: 3000,
  creators: [
    { name: "Investing Simplified",  stat: "350K+ subscribers",   image: `${A}/creator-1.webp` },
    { name: "Hasan Minhaj",          stat: "2.12M+ subscribers",  image: `${A}/creator-2.webp` },
    { name: "Sahil Bloom",           stat: "7M+ subscribers",     image: `${A}/creator-3.webp` },
    { name: "Silicon Valley Girl",   stat: "1.47M+ subscribers",  image: `${A}/creator-4.webp` },
    { name: "Raj Shamani",           stat: "14.8M+ subscribers",  image: `${A}/creator-5.webp` },
  ],
};

// Mobile (Figma 279:1230 / 327:3659). Each creator: 375×697 frame, photo placed
// in px from frame top-left, shared glow, bottom fade, name | count | "subscribers".
// nameWidth = Figma name box width at 14px (controls where it wraps).
export const acclaimedMobile = {
  statUnit: "subscribers",
  creators: [
    { name: "Anastasi in Tech",      stat: "303K+",   nameWidth: 74,  fade: "a", photo: { src: `${M}/creator-01.webp`, left: -134, top: 285, width: 667, height: 412, clip: true, crop: { left: "0%", top: "0.05%", width: "100%", height: "99.95%" } } },
    { name: "Investing Simplified",  stat: "350K+",   nameWidth: 98,  fade: "b", photo: { src: `${M}/creator-02.webp`, left: -126, top: 307, width: 638, height: 365 } },
    { name: "Farron Balanced",       stat: "924K+",   nameWidth: 85,  fade: "b", photo: { src: `${M}/creator-03.webp`, left: -179, top: 287, width: 777, height: 444 } },
    { name: "Hasan Minhaj",          stat: "2.12M+",  nameWidth: 78,  fade: "b", photo: { src: `${M}/creator-04.webp`, left: -82,  top: 287, width: 454, height: 520, fit: "fill" } },
    { name: "Matthew Berman",        stat: "515K+",   nameWidth: 85,  fade: "b", photo: { src: `${M}/creator-05.webp`, left: -173, top: 252, width: 754, height: 430 } },
    { name: "DeVory Darkins",        stat: "1.04M+",  nameWidth: 79,  fade: "b", photo: { src: `${M}/creator-06.webp`, left: -61,  top: 200, width: 497, height: 497 } },
    { name: "Cyrus Janssen",         stat: "2.79M+",  nameWidth: 96,  fade: "b", photo: { src: `${M}/creator-07.webp`, left: -47,  top: 229, width: 468, height: 468 } },
    { name: "Sahil Bloom",           stat: "7M+",     nameWidth: 61,  fade: "b", photo: { src: `${M}/creator-08.webp`, left: -33,  top: 229, width: 474, height: 452, clip: true, crop: { left: "2.95%", top: "0.66%", width: "101.05%", height: "100%" } } },
    { name: "Matt Wolfe",            stat: "899K+",   nameWidth: 61,  fade: "b", photo: { src: `${M}/creator-09.webp`, left: -8,   top: 243, width: 447, height: 447 } },
    { name: "Ali Abdaal",            stat: "6.54M+",  nameWidth: 61,  fade: "b", photo: { src: `${M}/creator-10.webp`, left: -17,  top: 229, width: 442, height: 570, fit: "fill" } },
    { name: "Justin Welsh",          stat: "1.6M+",   nameWidth: 61,  fade: "b", photo: { src: `${M}/creator-11.webp`, left: -78,  top: 197, width: 506, height: 727, clip: true, crop: { left: "0%", top: "-0.02%", width: "108.1%", height: "100.03%" } } },
    { name: "Silicon Valley Girl",   stat: "1.47M+",  nameWidth: 99,  fade: "b", photo: { src: `${M}/creator-12.webp`, left: -19,  top: 182, width: 432, height: 569, fit: "fill" } },
    { name: "Raj Shamani",           stat: "14.8M+",  nameWidth: 77,  fade: "b", photo: { src: `${M}/creator-13.webp`, left: -60,  top: 238, width: 470, height: 634, clip: true, crop: { left: "0%", top: "0%", width: "109.79%", height: "100%" } } },
    { name: "Ganesh Prasad",         stat: "5.4M+",   nameWidth: 99,  fade: "b", photo: { src: `${M}/creator-14.webp`, left: -58,  top: 206, width: 510, height: 521, clip: true, crop: { left: "-62.55%", top: "0%", width: "181.56%", height: "100%" } } },
    { name: "Akshat Shrivastava",    stat: "2.27M+",  nameWidth: 108, fade: "b", photo: { src: `${M}/creator-15.webp`, left: 13,   top: 231, width: 406, height: 466, clip: true, crop: { left: "-45.43%", top: "0%", width: "183.36%", height: "91.42%" } } },
  ],
};
