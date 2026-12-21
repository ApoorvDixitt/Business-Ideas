const B = "/images/v4/homepage/b2b";

const mobileWidth = (px) => `${(px / 327) * 100}%`;

const glow = (n) => ({
  src: `${B}/glow-${n}.svg`,
  left: 47.5,
  top: -255.5,
  width: 201,
  height: 532,
  transform: "rotate(90deg) scaleY(-1)",
  crop: { left: "-19.9%", top: "-7.52%", width: "139.8%", height: "115.04%" },
});

const bgBrand = (width) => ({ src: `${B}/bg-brand.webp`, left: -1, top: -1, width, height: 382, filter: "blur(15px)", radius: 8, fit: "fill" });
const bgRoleA = (width) => ({ src: `${B}/bg-role-a.webp`, left: -1, top: -1, width, height: 416, filter: "blur(15px)", radius: 8, fit: "fill" });
const bgRoleB = (width) => ({
  src: `${B}/bg-role-b.webp`, left: -1, top: -1, width, height: 382,
  transform: "scaleX(-1)", filter: "blur(32px)", border: "1px solid rgba(255,255,255,0.2)", radius: 8,
  crop: { left: "0%", top: "-10.71%", width: "100%", height: "86.87%" },
});
const bgTop = (width) => ({
  src: `${B}/bg-top.webp`, left: -1, top: -1, width, height: 382,
  filter: "blur(32px)", border: "1px solid rgba(255,255,255,0.2)", radius: 8, opacity: 0.8,
  crop: { left: "-24.4%", top: "-18.47%", width: "148.8%", height: "129.27%" },
});
const bgPartner = (width) => ({
  src: `${B}/bg-partner.webp`, left: -1, top: -1, width, height: 382,
  filter: "blur(32px)", border: "1px solid rgba(255,255,255,0.2)", radius: 8, fit: "fill",
});

const C = "/images/v4/b2b/clients";

const TATA_ZOOM = 120.943 / 125.843;

export const b2b = {
  eyebrow: "FOR TEAMS & ENTERPRISES",
  title: "Upskill your Enterprise with AI",
  sub: "Hands-on AI training tailored to your organisation's workflows and goals.",
  cta: { label: "Get Started", href: "/for-business" },
  mobile: { title: "Upskill your Enterprise with AI" },

  builder: {
    title: "Tailored to your business",
    sub: "We study your workflows, map where AI fits, and build training around your real problems.",
    art: [bgBrand("100%"), glow(1)],
    mobileArt: [bgBrand(mobileWidth(252)), glow(1)],
    teamSizeLabel: "Team size",
    teamSize: "120 people",
    functionsLabel: "Functions",
    functions: [
      { label: "Engineering", on: true },
      { label: "Marketing", on: true },
      { label: "Leadership", on: false },
      { label: "Ops", on: false },
    ],
    formatLabel: "Format",
    formats: [
      { label: "Online", on: false },
      { label: "Offline", on: false },
      { label: "Hybrid", on: true },
    ],
  },

  roster: {
    title: "AI training for every desk",
    sub: "Equip your leadership, sales, tech, HR teams and more with AI skills built around their everyday work.",
    art: [bgRoleA("100%"), bgRoleB("100%"), glow(2)],
    mobileArt: [bgRoleA(mobileWidth(252)), bgRoleB(mobileWidth(250)), glow(2)],
    rows: [
      { icon: `${B}/icon-terminal.svg`, title: "Engineering", sub: "Ships AI agents" },
      { icon: `${B}/icon-megaphone.svg`, title: "Marketing", sub: "Campaigns in hours" },
      { icon: `${B}/icon-compass.svg`, title: "Leadership", sub: "AI strategy for the org" },
      { icon: `${B}/icon-gear.svg`, title: "Operations", sub: "Automates repeat work" },
    ],
    check: `${B}/icon-check.svg`,
  },

  experts: {
    title: "Taught by the Top 1%",
    sub: "Your team learns directly from leading AI practitioners who've already solved the problems your team is facing.",
    art: [bgTop("100%"), glow(3)],
    mobileArt: [bgTop(mobileWidth(250)), glow(3)],
    mobileScale: 269 / 216,
    stat: "Top 1%",
    statLabel: "of AI practitioners",
    cluster: [
      { src: `${B}/cluster.svg`, inset: "4% 46.3% 40% 1.85%", fit: "fill" },
      { src: `${B}/cluster-arc.svg`, inset: "4.95% 53.89% 87.8% 34.49%", crop: { left: "-5.98%", top: "-10.35%", width: "111.96%", height: "120.7%" } },
    ],
    portraits: [
      { src: `${B}/portrait-1.jpg`, left: 124, top: 32, size: 48 },
      { src: `${B}/portrait-2.jpg`, left: 116, top: 100, size: 88 },
      { src: `${B}/portrait-3.jpg`, left: 24, top: 128, size: 64 },
    ],
  },

  partner: {
    title: "End-to-end support",
    sub: "From the first call to the last session, we handle the planning and delivery as part of your L&D team.",
    art: [bgPartner("100%"), glow(4)],
    mobileArt: [bgPartner(mobileWidth(250)), glow(4)],
    rows: ["Completion", "Sessions attended", "Projects shipped", "Feedback received", "Skills acquired", "Milestones reached", "Peer collaborations"],
    emptyValue: "—",
  },

  brandsTitle: "Brands in Collaboration",
  mobileBrandsFrame: { width: 295.943, height: 80.454 },
  brands: [
    { name: "Uber", width: 55.371, height: 18.457, clip: true, layers: [{ src: `${B}/uber.svg`, inset: "0 0 -0.19% 0", fit: "fill" }], mobile: { x: 4.215, y: 12.814, zoom: 38.443 / 55.371 } },
    { name: "Aditya Birla Group", width: 73.864, height: 45.303, layers: [{ src: `${B}/aditya-birla.webp`, inset: "0" }], mobile: { x: 69, y: 4, zoom: 51.283 / 73.864 } },
    {
      name: "Shiprocket",
      width: 58.938,
      height: 55.371,
      layers: [
        { src: `${B}/shiprocket.png`, inset: "0", clip: true, crop: { left: "-43.66%", top: "-15.95%", width: "186.17%", height: "132.06%" } },
        { src: `${B}/shiprocket-triangle.svg`, left: 20.8, top: 14, width: 13.037, height: 13.037, transform: "rotate(90deg)", crop: { left: "11.4%", top: "6.44%", width: "77.2%", height: "68.56%" } },
      ],
      mobile: { x: 152, y: 0, zoom: 40.919 / 58.938 },
    },
    { name: "Domino's", width: 74.667, height: 24.33, clip: true, layers: [{ src: `${B}/dominos.svg`, inset: "34.19% -0.18% 9.08% 0.15%", fit: "fill" }], mobile: { x: 1, y: 56, zoom: 52.32 / 74.667 } },
    { name: "Shell", width: 41.109, height: 37.753, clip: true, layers: [{ src: `${B}/shell.svg`, inset: "2.2% 1.99% 2.23% 2.38%", fit: "fill" }], mobile: { x: 233, y: 7, zoom: 28.805 / 41.109 } },
    { name: "Fresenius Medical Care", width: 115.775, height: 37.753, clip: true, layers: [{ src: `${B}/fresenius.svg`, inset: "23.18% 5.8% 23.18% 8.7%", fit: "fill" }], mobile: { x: 75, y: 54, zoom: 81.125 / 115.775 } },
    { name: "Tata Communications", width: 125.843, height: 41.109, layers: [{ src: `${B}/tata.svg`, left: 0.24, top: 16.77, width: 125.843, height: 7.697, fit: "fill" }], mobile: { x: 174 - 0.24 * TATA_ZOOM, y: 65 - 16.77 * TATA_ZOOM, zoom: TATA_ZOOM } },
    { name: "Motorola", width: 110, height: 24.75, layers: [{ src: `${C}/motorola.png`, inset: "0", fit: "fill" }], mobile: { x: 5, y: 10, zoom: 70 / 110 } },
    { name: "Adobe", width: 96, height: 22.93, layers: [{ src: `${C}/adobe.png`, inset: "0", fit: "fill" }], mobile: { x: 160, y: 8, zoom: 62 / 96 } },
    { name: "KFintech", width: 108, height: 21.27, layers: [{ src: `${C}/kfintech.png`, inset: "0", fit: "fill" }], mobile: { x: 5, y: 50, zoom: 70 / 108 } },
    { name: "Tolaram", width: 100, height: 20.83, layers: [{ src: `${C}/tolaram.png`, inset: "0", fit: "fill" }], mobile: { x: 164, y: 50, zoom: 64 / 100 } },
  ],
};
