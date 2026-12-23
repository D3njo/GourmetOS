#!/usr/bin/env node
/**
 * Generates editorial SVG cover illustrations for each dish family + AI Chef.
 * Run: node scripts/generate-dish-svgs.cjs
 */

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'assets', 'dishes');
fs.mkdirSync(OUT_DIR, { recursive: true });

const CARDS = [
  {
    id: 'soup_stew',
    title: 'BROTH & SIMMER',
    bg1: '#1d241c',
    bg2: '#352a1e',
    accent: '#E8B84B',
    accent2: '#7CB342',
    motif: `<ellipse cx="400" cy="270" rx="150" ry="62" fill="none" stroke="#E8B84B" stroke-width="3" opacity="0.85"/>
    <ellipse cx="400" cy="260" rx="125" ry="44" fill="#E8B84B" opacity="0.16"/>
    <path d="M350 215 Q340 180 356 155 M400 205 Q390 165 406 135 M450 215 Q440 180 456 155" fill="none" stroke="#7CB342" stroke-width="3" stroke-linecap="round" opacity="0.75"/>`
  },
  {
    id: 'pasta_noodle',
    title: 'PASTA & NOODLE',
    bg1: '#231d19',
    bg2: '#3b2c1d',
    accent: '#E8B84B',
    accent2: '#D97757',
    motif: `<circle cx="400" cy="255" r="118" fill="none" stroke="#E8B84B" stroke-width="2.5" opacity="0.75"/>
    <path d="M315 245 Q360 190 400 245 T485 245 M320 272 Q365 220 405 272 T480 272 M335 298 Q375 250 415 298 T465 298" fill="none" stroke="#E8B84B" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>`
  },
  {
    id: 'salad_bowl',
    title: 'BOWL & HARVEST',
    bg1: '#15241b',
    bg2: '#233b28',
    accent: '#7CB342',
    accent2: '#E8B84B',
    motif: `<path d="M270 250 A130 105 0 0 0 530 250 Z" fill="#7CB342" opacity="0.18" stroke="#7CB342" stroke-width="3"/>
    <circle cx="355" cy="225" r="24" fill="#7CB342" opacity="0.45"/>
    <circle cx="410" cy="215" r="28" fill="#E8B84B" opacity="0.4"/>
    <circle cx="458" cy="230" r="20" fill="#7CB342" opacity="0.55"/>`
  },
  {
    id: 'stir_fry_wok',
    title: 'WOK & SEAR',
    bg1: '#241819',
    bg2: '#3a221d',
    accent: '#E8744B',
    accent2: '#E8B84B',
    motif: `<path d="M265 265 Q400 350 535 265" fill="none" stroke="#E8B84B" stroke-width="4" stroke-linecap="round"/>
    <line x1="535" y1="265" x2="605" y2="230" stroke="#E8B84B" stroke-width="5" stroke-linecap="round"/>
    <path d="M350 230 Q365 185 385 215 Q405 165 425 215 Q445 185 455 230" fill="none" stroke="#E8744B" stroke-width="3" stroke-linecap="round"/>`
  },
  {
    id: 'roast_bake',
    title: 'OVEN & ROAST',
    bg1: '#211b17',
    bg2: '#3b2b20',
    accent: '#E8B84B',
    accent2: '#C87D4B',
    motif: `<rect x="275" y="195" width="250" height="125" rx="22" fill="#E8B84B" opacity="0.12" stroke="#E8B84B" stroke-width="3"/>
    <line x1="305" y1="235" x2="495" y2="235" stroke="#C87D4B" stroke-width="2.5" opacity="0.7"/>
    <line x1="305" y1="275" x2="495" y2="275" stroke="#C87D4B" stroke-width="2.5" opacity="0.7"/>`
  },
  {
    id: 'curry_braise',
    title: 'SPICE & BRAISE',
    bg1: '#261b14',
    bg2: '#422c17',
    accent: '#F0B43C',
    accent2: '#E06B3B',
    motif: `<circle cx="400" cy="255" r="105" fill="#F0B43C" opacity="0.14" stroke="#F0B43C" stroke-width="3"/>
    <circle cx="400" cy="255" r="68" fill="none" stroke="#E06B3B" stroke-width="2" stroke-dasharray="6 8"/>
    <circle cx="400" cy="255" r="18" fill="#F0B43C" opacity="0.7"/>`
  },
  {
    id: 'grill_sear',
    title: 'CHAR & GRILL',
    bg1: '#1f191a',
    bg2: '#382220',
    accent: '#E06D53',
    accent2: '#E8B84B',
    motif: `<ellipse cx="400" cy="255" rx="135" ry="85" fill="#E06D53" opacity="0.15" stroke="#E06D53" stroke-width="3"/>
    <path d="M325 215 L375 295 M370 198 L425 305 M420 202 L470 292" stroke="#E8B84B" stroke-width="3.5" stroke-linecap="round" opacity="0.8"/>`
  },
  {
    id: 'flatbread_wrap_taco',
    title: 'FLATBREAD & TACO',
    bg1: '#242018',
    bg2: '#3d3321',
    accent: '#E8B84B',
    accent2: '#7CB342',
    motif: `<path d="M275 295 A125 125 0 0 1 525 295 Z" fill="#E8B84B" opacity="0.18" stroke="#E8B84B" stroke-width="3"/>
    <path d="M310 295 A90 90 0 0 1 490 295" fill="none" stroke="#7CB342" stroke-width="3" stroke-dasharray="8 6"/>`
  },
  {
    id: 'grain_risotto_rice',
    title: 'GRAIN & RISOTTO',
    bg1: '#1e221b',
    bg2: '#333625',
    accent: '#DFC068',
    accent2: '#7CB342',
    motif: `<circle cx="400" cy="255" r="112" fill="#DFC068" opacity="0.12" stroke="#DFC068" stroke-width="3"/>
    <ellipse cx="375" cy="245" rx="14" ry="7" transform="rotate(-25 375 245)" fill="#DFC068" opacity="0.7"/>
    <ellipse cx="420" cy="235" rx="14" ry="7" transform="rotate(20 420 235)" fill="#7CB342" opacity="0.7"/>
    <ellipse cx="405" cy="275" rx="14" ry="7" transform="rotate(-10 405 275)" fill="#DFC068" opacity="0.7"/>`
  },
  {
    id: 'egg_breakfast',
    title: 'MORNING & BRUNCH',
    bg1: '#242118',
    bg2: '#3c311b',
    accent: '#F2C14E',
    accent2: '#7CB342',
    motif: `<circle cx="400" cy="255" r="115" fill="none" stroke="#F2C14E" stroke-width="2.5" opacity="0.65"/>
    <circle cx="400" cy="255" r="46" fill="#F2C14E" opacity="0.75"/>
    <circle cx="400" cy="255" r="78" fill="#ffffff" opacity="0.12"/>`
  },
  {
    id: 'seafood_pan',
    title: 'COAST & SEAFOOD',
    bg1: '#142028',
    bg2: '#1d3442',
    accent: '#5DB7DE',
    accent2: '#E8B84B',
    motif: `<path d="M275 255 Q335 190 435 230 Q495 255 525 220 L525 290 Q495 255 435 280 Q335 320 275 255 Z" fill="#5DB7DE" opacity="0.2" stroke="#5DB7DE" stroke-width="3"/>
    <circle cx="335" cy="248" r="6" fill="#E8B84B"/>`
  },
  {
    id: 'dessert_sweet',
    title: 'PATISSERIE',
    bg1: '#251923',
    bg2: '#3d2434',
    accent: '#E8A5B8',
    accent2: '#E8B84B',
    motif: `<path d="M315 305 L400 185 L485 305 Z" fill="#E8A5B8" opacity="0.2" stroke="#E8A5B8" stroke-width="3"/>
    <circle cx="400" cy="175" r="14" fill="#E8B84B" opacity="0.85"/>`
  },
  {
    id: 'ai_chef',
    title: 'AI CHEF CREATION',
    bg1: '#16241f',
    bg2: '#293a24',
    accent: '#7CB342',
    accent2: '#E8B84B',
    motif: `<circle cx="400" cy="255" r="108" fill="none" stroke="#7CB342" stroke-width="2.5" stroke-dasharray="10 6"/>
    <path d="M400 175 L418 237 L480 255 L418 273 L400 335 L382 273 L320 255 L382 237 Z" fill="#E8B84B" opacity="0.32" stroke="#E8B84B" stroke-width="2.5"/>`
  },
  {
    id: 'other',
    title: 'CHEF SELECTION',
    bg1: '#1c211d',
    bg2: '#2f3427',
    accent: '#7CB342',
    accent2: '#E8B84B',
    motif: `<circle cx="400" cy="255" r="110" fill="none" stroke="#7CB342" stroke-width="3" opacity="0.75"/>
    <circle cx="400" cy="255" r="76" fill="none" stroke="#E8B84B" stroke-width="1.8" opacity="0.6"/>`
  }
];

for (const c of CARDS) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500" role="img" aria-label="${c.title}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c.bg1}"/>
      <stop offset="100%" stop-color="${c.bg2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="48%" r="48%">
      <stop offset="0%" stop-color="${c.accent}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${c.accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="500" fill="url(#bg)"/>
  <rect width="800" height="500" fill="url(#glow)"/>
  <rect x="28" y="28" width="744" height="444" rx="20" fill="none" stroke="${c.accent}" stroke-opacity="0.22" stroke-width="1.5"/>
  ${c.motif}
  <text x="400" y="422" text-anchor="middle" fill="${c.accent}" font-family="Georgia, serif" font-size="22" letter-spacing="6" opacity="0.88">${c.title}</text>
  <text x="400" y="448" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="11" letter-spacing="4" opacity="0.45">GOURMETOS ORIGINAL</text>
</svg>
`;
  fs.writeFileSync(path.join(OUT_DIR, `${c.id}.svg`), svg, 'utf8');
}

console.log(`Generated ${CARDS.length} dish SVGs in assets/dishes/`);
