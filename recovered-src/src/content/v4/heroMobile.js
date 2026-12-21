// Mobile-only hero fields per learner, keyed by slug.
// image  — 750x1320 portrait; avatar — 96x96 face crop for the avatar rail.
// wall   — the learner's colour: tints the progressive blur and headline area.
// edge   — edge fill gradient (5 stops, left / right) for narrow portraits.
// face   — face box as fractions of the image (cx, top, bottom, width); drives the fit.

const M = "/images/v4/homepage/hero/mobile";

export const heroMobile = {
  manisha: {
    image: `${M}/manisha-gupta.webp`,
    avatar: `${M}/avatars/manisha-gupta.webp`,
    wall: "#b77c65",
    edge: { left: ["#482d22", "#724d3d", "#956655", "#9f6f5d", "#5b372e"], right: ["#3c231a", "#654438", "#f0ccb5", "#eec9b0", "#c3937c"] },
    face: { cx: 0.508, top: 0.613, bottom: 0.748, width: 0.237 },
  },
  vidhya: {
    image: `${M}/vidhya-govindan.webp`,
    avatar: `${M}/avatars/vidhya-govindan.webp`,
    wall: "#b7714e",
    edge: { left: ["#4e2818", "#6d3d29", "#864d39", "#6f3d29", "#5a2f1f"], right: ["#5c3323", "#673a2b", "#af6c4a", "#8a533d", "#90553d"] },
    face: { cx: 0.553, top: 0.563, bottom: 0.725, width: 0.285 },
  },
  parimala: {
    image: `${M}/parimala-marpaka.webp`,
    avatar: `${M}/avatars/parimala-marpaka.webp`,
    wall: "#68b78f",
    edge: { left: ["#10201b", "#1a3428", "#214135", "#254539", "#204135"], right: ["#0d1815", "#12221d", "#182d26", "#14211f", "#111818"] },
    face: { cx: 0.531, top: 0.624, bottom: 0.784, width: 0.281 },
  },
  lan: {
    image: `${M}/lan-xie.webp`,
    avatar: `${M}/avatars/lan-xie.webp`,
    wall: "#b71e2f",
    edge: { left: ["#080001", "#1e0304", "#490a13", "#36060c", "#150205"], right: ["#090100", "#21070a", "#c96e5d", "#c86c5c", "#bd5d4f"] },
    face: { cx: 0.548, top: 0.578, bottom: 0.713, width: 0.237 },
  },
  naveli: {
    image: `${M}/naveli-garg.webp`,
    avatar: `${M}/avatars/naveli-garg.webp`,
    wall: "#b86a2a",
    edge: { left: ["#000000", "#060100", "#170703", "#2f1305", "#130401"], right: ["#000000", "#0d0201", "#5b3316", "#5d3417", "#100300"] },
    face: { cx: 0.514, top: 0.596, bottom: 0.752, width: 0.273 },
  },
  shreenidhi: {
    image: `${M}/shreenidhi-sudhakar.webp`,
    avatar: `${M}/avatars/shreenidhi-sudhakar.webp`,
    wall: "#6f86a8",
    edge: { left: ["#070a11", "#0e1520", "#121c28", "#15212f", "#070a15"], right: ["#04070d", "#0b131d", "#18222e", "#172432", "#0c1826"] },
    face: { cx: 0.531, top: 0.641, bottom: 0.783, width: 0.251 },
  },
  rahul: {
    image: `${M}/rahul-kapoor.webp`,
    avatar: `${M}/avatars/rahul-kapoor.webp`,
    wall: "#b79366",
    edge: { left: ["#221706", "#694d26", "#6a491d", "#503309", "#221402"], right: ["#2a200f", "#6a5234", "#bb986c", "#b18c5f", "#342007"] },
    face: { cx: 0.499, top: 0.577, bottom: 0.723, width: 0.257 },
  },
  piyush: {
    image: `${M}/piyush-malik.webp`,
    avatar: `${M}/avatars/piyush-malik.webp`,
    wall: "#b75e78",
    edge: { left: ["#3a1a25", "#401f29", "#48232f", "#45212c", "#391a24"], right: ["#3f1e29", "#43212c", "#4f2732", "#522934", "#462834"] },
    face: { cx: 0.532, top: 0.567, bottom: 0.769, width: 0.361 },
  },
  sambit: {
    image: `${M}/sambit-swarup.webp`,
    avatar: `${M}/avatars/sambit-swarup.webp`,
    wall: "#93abb7",
    edge: { left: ["#070a0b", "#0f1315", "#151a1d", "#13181a", "#0b0f12"], right: ["#0b0e0f", "#1b1e20", "#393632", "#453e37", "#25282a"] },
    face: { cx: 0.535, top: 0.595, bottom: 0.741, width: 0.258 },
  },
  vignesh: {
    image: `${M}/vignesh-murthy.webp`,
    avatar: `${M}/avatars/vignesh-murthy.webp`,
    wall: "#4f9eb7",
    edge: { left: ["#081416", "#0b1e24", "#10262d", "#0b2d38", "#022631"], right: ["#0a1618", "#11242b", "#263b41", "#264650", "#0f3540"] },
    face: { cx: 0.533, top: 0.596, bottom: 0.744, width: 0.26 },
  },
  nimith: {
    image: `${M}/nimith-jain.webp`,
    avatar: `${M}/avatars/nimith-jain.webp`,
    wall: "#8bb798",
    edge: { left: ["#101416", "#18211e", "#222d26", "#222d26", "#1a2420"], right: ["#101415", "#151c19", "#212a22", "#393f2f", "#474935"] },
    face: { cx: 0.525, top: 0.599, bottom: 0.74, width: 0.247 },
  },
  tamara: {
    image: `${M}/tamara-gordon.webp`,
    avatar: `${M}/avatars/tamara-gordon.webp`,
    wall: "#b7523d",
    edge: { left: ["#732c1e", "#8b3929", "#983f2e", "#8a3829", "#5f2118"], right: ["#944533", "#ad5842", "#fabea1", "#fab697", "#fbaf8c"] },
    face: { cx: 0.534, top: 0.595, bottom: 0.745, width: 0.264 },
  },
  angela: {
    image: `${M}/angela-k.webp`,
    avatar: `${M}/avatars/angela-k.webp`,
    wall: "#547eb7",
    edge: { left: ["#0c111a", "#0f1824", "#121d2c", "#111d2b", "#0a0f19"], right: ["#0b0f18", "#141d29", "#1e2634", "#1d2736", "#111f2e"] },
    face: { cx: 0.527, top: 0.593, bottom: 0.748, width: 0.274 },
  },
  max: {
    image: `${M}/max-miller.webp`,
    avatar: `${M}/avatars/max-miller.webp`,
    wall: "#b7581e",
    edge: { left: ["#170b05", "#241106", "#311708", "#371a08", "#351908"], right: ["#1e0e06", "#31190b", "#8c603d", "#f4bd84", "#f1b67c"] },
    face: { cx: 0.532, top: 0.602, bottom: 0.744, width: 0.25 },
  },
  paavani: {
    image: `${M}/paavani-jella.webp`,
    avatar: `${M}/avatars/paavani-jella.webp`,
    wall: "#b76b5b",
    edge: { left: ["#301915", "#512d25", "#6c3f36", "#4d2b25", "#231310"], right: ["#3c211b", "#5b352c", "#945d4b", "#b0715b", "#b37761"] },
    face: { cx: 0.523, top: 0.593, bottom: 0.75, width: 0.276 },
  },
};
