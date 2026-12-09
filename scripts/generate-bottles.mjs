/**
 * Kitu Jaba — concept bottle artwork generator.
 *
 * Renders one original SVG per demonstration flavour and rasterises it to a
 * transparent PNG with headless Chromium. Every bottle shares the exact same
 * geometry and label layout so the scroll-driven flavour showcase can
 * crossfade between them without any proportion shift.
 *
 * Run: node scripts/generate-bottles.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'public', 'images', 'bottles');
const tmpDir = path.join(root, '.taste-skill', 'bottle-render');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(tmpDir, { recursive: true });

const displayFont = path.join(
  root,
  'node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2',
);

const VIEW_W = 720;
const VIEW_H = 1920;

const flavours = [
  {
    id: 'forest-grove',
    code: 'CONCEPT 01',
    name: 'FOREST GROVE',
    glass: '#0E3B2A',
    glassLight: '#1D6349',
    liquid: '#123F2C',
    liquidDeep: '#072018',
    cap: '#B8F04A',
    capDark: '#7FB526',
  },
  {
    id: 'golden-hour',
    code: 'CONCEPT 02',
    name: 'GOLDEN HOUR',
    glass: '#B4611A',
    glassLight: '#E08A32',
    liquid: '#C06E1E',
    liquidDeep: '#7A3D0D',
    cap: '#0E3B2A',
    capDark: '#072018',
  },
  {
    id: 'hibiscus-red',
    code: 'CONCEPT 03',
    name: 'HIBISCUS RED',
    glass: '#8A2436',
    glassLight: '#C2414F',
    liquid: '#93293B',
    liquidDeep: '#57121E',
    cap: '#F0E3CF',
    capDark: '#CBB69C',
  },
  {
    id: 'citrus-spring',
    code: 'CONCEPT 04',
    name: 'CITRUS SPRING',
    glass: '#E9F2D6',
    glassLight: '#FFFFFF',
    liquid: '#C7E63C',
    liquidDeep: '#93B41B',
    cap: '#0E3B2A',
    capDark: '#072018',
    translucent: true,
  },
];

/** Bottle silhouette, shared by every flavour. */
const BODY_PATH = [
  'M 292 176',
  'L 292 296',
  'C 292 352 208 372 208 470',
  'L 208 1662',
  'C 208 1718 252 1752 306 1752',
  'L 414 1752',
  'C 468 1752 512 1718 512 1662',
  'L 512 470',
  'C 512 372 428 352 428 296',
  'L 428 176',
  'Z',
].join(' ');

const CAP_PATH = [
  'M 284 54',
  'L 436 54',
  'L 428 186',
  'L 292 186',
  'Z',
].join(' ');

function ribs(colour) {
  const lines = [];
  for (let i = 0; i < 9; i += 1) {
    const x = 298 + i * 14.4;
    lines.push(
      `<rect x="${x.toFixed(1)}" y="62" width="3.4" height="116" rx="1.7" fill="${colour}" opacity="0.30"/>`,
    );
  }
  return lines.join('\n      ');
}

function labelMark() {
  return `
      <g>
        <rect x="222" y="906" width="276" height="424" fill="#F3EADB"/>
        <rect x="222" y="906" width="276" height="424" fill="url(#labelCurve)"/>
        <rect x="222" y="906" width="276" height="424" fill="none" stroke="rgba(16,35,27,0.16)" stroke-width="2"/>
        <text x="360" y="1036" text-anchor="middle" class="kj-label-kicker">BOTANICAL BEVERAGE</text>
        <rect x="268" y="1066" width="184" height="2" fill="#0E3B2A" opacity="0.30"/>
        <text x="360" y="1146" text-anchor="middle" class="kj-label-brand">KITU JABA</text>
        <text x="360" y="1196" text-anchor="middle" class="kj-label-code">%CODE%</text>
        <rect x="268" y="1228" width="184" height="2" fill="#0E3B2A" opacity="0.30"/>
        <text x="360" y="1278" text-anchor="middle" class="kj-label-flavour">%NAME%</text>
        <text x="360" y="1306" text-anchor="middle" class="kj-label-demo">CONCEPT PACKAGING</text>
      </g>`;
}

function buildSvg(f) {
  const label = labelMark().replace('%CODE%', f.code).replace('%NAME%', f.name);
  const liquidTop = 520;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${VIEW_W}" height="${VIEW_H}" viewBox="0 0 ${VIEW_W} ${VIEW_H}">
  <defs>
    <linearGradient id="liquidGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${f.liquidDeep}"/>
      <stop offset="0.18" stop-color="${f.liquid}"/>
      <stop offset="0.62" stop-color="${f.liquid}"/>
      <stop offset="1" stop-color="${f.liquidDeep}"/>
    </linearGradient>
    <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${f.glass}" stop-opacity="0.92"/>
      <stop offset="0.14" stop-color="${f.glassLight}" stop-opacity="0.55"/>
      <stop offset="0.38" stop-color="${f.glass}" stop-opacity="0.16"/>
      <stop offset="0.74" stop-color="${f.glass}" stop-opacity="0.30"/>
      <stop offset="1" stop-color="${f.glass}" stop-opacity="0.95"/>
    </linearGradient>
    <linearGradient id="capGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${f.capDark}"/>
      <stop offset="0.22" stop-color="${f.cap}"/>
      <stop offset="0.5" stop-color="${f.cap}" stop-opacity="0.82"/>
      <stop offset="0.82" stop-color="${f.capDark}"/>
      <stop offset="1" stop-color="${f.capDark}"/>
    </linearGradient>
    <linearGradient id="labelCurve" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000000" stop-opacity="0.20"/>
      <stop offset="0.16" stop-color="#000000" stop-opacity="0.04"/>
      <stop offset="0.46" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="0.78" stop-color="#000000" stop-opacity="0.06"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0.26"/>
    </linearGradient>
    <linearGradient id="shine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="0.5" stop-color="#FFFFFF" stop-opacity="0.62"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.05"/>
      <stop offset="0.5" stop-color="#FFFFFF" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0.05"/>
    </linearGradient>
    <linearGradient id="meniscus" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${f.liquidDeep}" stop-opacity="0.85"/>
      <stop offset="0.3" stop-color="${f.glassLight}" stop-opacity="0.75"/>
      <stop offset="0.7" stop-color="${f.glassLight}" stop-opacity="0.45"/>
      <stop offset="1" stop-color="${f.liquidDeep}" stop-opacity="0.85"/>
    </linearGradient>
    <clipPath id="bodyClip"><path d="${BODY_PATH}"/></clipPath>
    <style>
      @font-face {
        font-family: 'Bricolage';
        src: url('file://${displayFont}') format('woff2');
        font-weight: 200 800;
      }
      .kj-label-kicker { font-family: 'Bricolage', sans-serif; font-size: 17px; font-weight: 600; letter-spacing: 2.6px; fill: #4A5A50; }
      .kj-label-brand { font-family: 'Bricolage', sans-serif; font-size: 46px; font-weight: 800; letter-spacing: 1px; fill: #0E3B2A; }
      .kj-label-code { font-family: 'Bricolage', sans-serif; font-size: 17px; font-weight: 600; letter-spacing: 6px; fill: #6A756C; }
      .kj-label-flavour { font-family: 'Bricolage', sans-serif; font-size: 27px; font-weight: 700; letter-spacing: 0.8px; fill: #10231B; }
      .kj-label-demo { font-family: 'Bricolage', sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 1.7px; fill: #9AA39C; }
    </style>
  </defs>

  <g clip-path="url(#bodyClip)">
    <rect x="180" y="${liquidTop}" width="360" height="1600" fill="url(#liquidGrad)"/>
    <ellipse cx="360" cy="${liquidTop}" rx="152" ry="16" fill="url(#meniscus)"/>
    <rect x="180" y="140" width="360" height="1640" fill="url(#glassGrad)"/>
  </g>

  <path d="${BODY_PATH}" fill="none" stroke="#0A1A13" stroke-opacity="0.24" stroke-width="3"/>

  <g>
    <rect x="240" y="430" width="30" height="1240" rx="15" fill="url(#shine)" opacity="0.50"/>
    <rect x="288" y="250" width="14" height="176" rx="7" fill="url(#shine)" opacity="0.36"/>
    <rect x="474" y="452" width="10" height="1180" rx="5" fill="url(#rim)" opacity="0.50"/>
  </g>

  ${label}

  <g>
    <path d="${CAP_PATH}" fill="url(#capGrad)"/>
    ${ribs('#0A1A13')}
    <path d="${CAP_PATH}" fill="none" stroke="#0A1A13" stroke-opacity="0.30" stroke-width="2"/>
    <ellipse cx="360" cy="56" rx="75" ry="13" fill="${f.cap}"/>
    <ellipse cx="360" cy="56" rx="75" ry="13" fill="none" stroke="#0A1A13" stroke-opacity="0.22" stroke-width="2"/>
    <ellipse cx="360" cy="190" rx="69" ry="9" fill="#0A1A13" opacity="0.18"/>
  </g>
</svg>`;
}function htmlFor(svg) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    html,body{margin:0;padding:0;background:transparent}
    svg{display:block}
  </style></head><body>${svg}</body></html>`;
}

function rasterise(name, svg) {
  const svgPath = path.join(tmpDir, `${name}.svg`);
  const htmlPath = path.join(tmpDir, `${name}.html`);
  const pngPath = path.join(outDir, `${name}.png`);
  fs.writeFileSync(svgPath, svg, 'utf8');
  fs.writeFileSync(htmlPath, htmlFor(svg), 'utf8');

  execFileSync(
    'google-chrome',
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      '--default-background-color=00000000',
      '--force-device-scale-factor=1.5',
      `--window-size=${VIEW_W},${VIEW_H}`,
      `--screenshot=${pngPath}`,
      `file://${htmlPath}`,
    ],
    { stdio: 'ignore' },
  );

  // WebP with alpha keeps the cut-out crisp at a fraction of the PNG weight.
  const webpPath = path.join(outDir, `${name}.webp`);
  execFileSync(
    'ffmpeg',
    ['-y', '-loglevel', 'error', '-i', pngPath, '-c:v', 'libwebp', '-quality', '88', '-pix_fmt', 'yuva420p', webpPath],
    { stdio: 'ignore' },
  );
  return { pngPath, webpPath };
}

for (const flavour of flavours) {
  const svg = buildSvg(flavour);
  fs.writeFileSync(path.join(outDir, `${flavour.id}.svg`), svg, 'utf8');
  const { pngPath, webpPath } = rasterise(flavour.id, svg);
  const kb = (p) => (fs.statSync(p).size / 1024).toFixed(0);
  process.stdout.write(`${flavour.id}: png ${kb(pngPath)} KiB / webp ${kb(webpPath)} KiB\n`);
}

process.stdout.write('bottles rendered\n');
