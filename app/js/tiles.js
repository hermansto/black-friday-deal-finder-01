// tiles.js — original product art. Every deal tile is drawn here as a small
// inline SVG pictogram (one per category), on a flat colour tile. No photos,
// no brand logos, no outside images: the site never loads a picture file.
const S = (inner) =>
  `<svg viewBox="0 0 120 90" aria-hidden="true" focusable="false">${inner}</svg>`;

const ICONS = {
  Audio: S(
    `<path d="M38 34a22 22 0 0 1 44 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` +
      `<rect x="26" y="32" width="18" height="34" rx="9" fill="#fff"/>` +
      `<rect x="76" y="32" width="18" height="34" rx="9" fill="#fff"/>` +
      `<path d="M35 66h10M75 66h10" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  ),
  Phones: S(
    `<rect x="42" y="10" width="36" height="70" rx="9" fill="none" stroke="#fff" stroke-width="5"/>` +
      `<circle cx="60" y="66" r="4" fill="#fff"/>` +
      `<path d="M52 22h16" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  ),
  "Smart home": S(
    `<circle cx="60" cy="45" r="26" fill="none" stroke="#fff" stroke-width="5"/>` +
      `<circle cx="60" cy="45" r="10" fill="#fff"/>` +
      `<path d="M60 19v-8M60 82v-8M34 45H26M94 45h-8" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  ),
  Reading: S(
    `<path d="M60 26c-8-9-22-12-32-6v52c10-6 24-3 32 6 8-9 22-12 32-6V20c-10-6-24-3-32 6z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M60 26v52" stroke="#fff" stroke-width="5"/>`,
  ),
  Computers: S(
    `<rect x="28" y="18" width="64" height="42" rx="6" fill="none" stroke="#fff" stroke-width="5"/>` +
      `<path d="M18 70h84" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  ),
  TVs: S(
    `<rect x="16" y="20" width="88" height="50" rx="6" fill="none" stroke="#fff" stroke-width="5"/>` +
      `<path d="M50 78h20M60 70v8" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M28 32l14 12-14 12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  ),
  Gaming: S(
    `<path d="M30 32h60l8 16-14 22a10 10 0 0 1-16-4H52a10 10 0 0 1-16 4L22 48z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M42 44h12M48 38v12" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` +
      `<circle cx="76" cy="42" r="3" fill="#fff"/><circle cx="84" cy="50" r="3" fill="#fff"/>`,
  ),
  Home: S(
    `<path d="M30 62V38l30-22 30 22v24" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<circle cx="60" cy="56" r="12" fill="none" stroke="#fff" stroke-width="5"/>` +
      `<path d="M60 50v6l4 3" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
  ),
  Kitchen: S(
    `<path d="M34 22h52v30a14 14 0 0 1-14 14H48a14 14 0 0 1-14-14z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M86 28h6a8 8 0 0 1 0 16h-6M44 74h28" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  ),
  Toys: S(
    `<rect x="30" y="34" width="26" height="26" rx="4" fill="#fff"/>` +
      `<rect x="62" y="22" width="26" height="26" rx="4" fill="none" stroke="#fff" stroke-width="5"/>` +
      `<rect x="62" y="54" width="26" height="26" rx="4" fill="#fff" opacity=".65"/>` +
      `<circle cx="43" cy="47" r="5" fill="#123"/>`,
  ),
  Wearable: S(
    `<circle cx="60" cy="45" r="24" fill="none" stroke="#fff" stroke-width="5"/>` +
      `<circle cx="60" cy="45" r="4" fill="#fff"/>` +
      `<path d="M60 31v10M60 49l8 5" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` +
      `<path d="M50 24h20M50 66h20" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  ),
  Storage: S(
    `<rect x="34" y="14" width="52" height="62" rx="8" fill="none" stroke="#fff" stroke-width="5"/>` +
      `<path d="M46 14v14h14V14" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>` +
      `<circle cx="60" cy="52" r="10" fill="none" stroke="#fff" stroke-width="4"/>` +
      `<circle cx="60" cy="52" r="3" fill="#fff"/>`,
  ),
  Tablet: S(
    `<rect x="26" y="12" width="68" height="66" rx="8" fill="none" stroke="#fff" stroke-width="5"/>` +
      `<rect x="34" y="22" width="52" height="42" rx="3" fill="none" stroke="#fff" stroke-width="3"/>` +
      `<circle cx="60" cy="71" r="3" fill="#fff"/>`,
  ),
  Laptop: S(
    `<rect x="28" y="18" width="64" height="42" rx="6" fill="none" stroke="#fff" stroke-width="5"/>` +
      `<path d="M18 70h84" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  ),
  "PC Components": S(
    `<rect x="38" y="30" width="44" height="34" rx="4" fill="none" stroke="#fff" stroke-width="5"/>` +
      `<rect x="50" y="42" width="20" height="12" rx="2" fill="#fff"/>` +
      `<path d="M48 30v-8M60 30v-8M72 30v-8M48 72v-8M60 72v-8M72 72v-8M30 42h-8M30 52h-8M90 42h-8M90 52h-8" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
  ),
  Fashion: S(
    `<path d="M28 70V44c0-8 6-14 12-18 4 6 10 8 16 6 8-3 16 1 20 8l6 30z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M28 70h72" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  ),
};

export function tileIcon(category) {
  return ICONS[category] || ICONS.Home;
}

// Flat tile colours, one per category — the site's own palette.
export const TILE_COLORS = {
  Audio: "#5b4bc4",
  Phones: "#0e7490",
  "Smart home": "#b45309",
  Reading: "#4d7c0f",
  Computers: "#1d4ed8",
  TVs: "#7c3aed",
  Gaming: "#be185d",
  Home: "#0f766e",
  Kitchen: "#c2410c",
  Toys: "#b91c1c",
  Fashion: "#9d174d",
  Wearable: "#0f766e",
  Storage: "#0369a1",
  Tablet: "#6d28d9",
  Laptop: "#1d4ed8",
  "PC Components": "#334155",
};
