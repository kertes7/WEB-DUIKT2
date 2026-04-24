export const SKINS = [
  {
    id: "ember",
    name: "Ember",
    accent: "#ff8c42",
    glow: "rgba(255, 140, 66, 0.34)",
    panel: "rgba(41, 24, 18, 0.8)",
    background: "linear-gradient(180deg, #190f0b 0%, #2a1810 100%)",
    price: 0,
  },
  {
    id: "mint",
    name: "Mint Byte",
    accent: "#4ed8b7",
    glow: "rgba(78, 216, 183, 0.28)",
    panel: "rgba(14, 36, 34, 0.82)",
    background: "linear-gradient(180deg, #081616 0%, #102726 100%)",
    price: 700,
  },
  {
    id: "aurora",
    name: "Aurora",
    accent: "#7cb7ff",
    glow: "rgba(124, 183, 255, 0.28)",
    panel: "rgba(16, 24, 42, 0.82)",
    background: "linear-gradient(180deg, #0a1020 0%, #14213c 100%)",
    price: 1200,
  },
  {
    id: "sunset",
    name: "Sunset Tape",
    accent: "#ff5d9e",
    glow: "rgba(255, 93, 158, 0.3)",
    panel: "rgba(37, 16, 31, 0.82)",
    background: "linear-gradient(180deg, #1d0c17 0%, #35152c 100%)",
    price: 1900,
  },
  {
    id: "mono",
    name: "Mono",
    accent: "#d9e0ea",
    glow: "rgba(217, 224, 234, 0.22)",
    panel: "rgba(24, 24, 24, 0.84)",
    background: "linear-gradient(180deg, #111111 0%, #1f1f1f 100%)",
    price: 2600,
  },
];

export function getSkinById(skinId) {
  return SKINS.find((skin) => skin.id === skinId) ?? SKINS[0];
}
