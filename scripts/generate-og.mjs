/**
 * Kitu Jaba — social share card.
 * Renders the concept bottle on the brand ground and writes public/og-image.png.
 *
 * Run: node scripts/generate-og.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const tmp = path.join(root, '.taste-skill', 'og');
fs.mkdirSync(tmp, { recursive: true });

const displayFont = path.join(
  root,
  'node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2',
);

const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
  @font-face { font-family:'Bricolage'; src:url('file://${displayFont}') format('woff2'); font-weight:200 800; }
  html,body{margin:0;padding:0;width:1200px;height:630px;overflow:hidden;background:#07251A}
  .card{position:relative;width:1200px;height:630px;display:flex;align-items:center;padding:72px 76px;box-sizing:border-box;background:
    radial-gradient(60% 70% at 78% 30%, rgba(184,240,74,.22), transparent 62%), #07251A;overflow:hidden}
  .kicker{font-family:'Bricolage';font-size:20px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:rgba(244,239,227,.62);margin:0}
  h1{font-family:'Bricolage';font-size:78px;font-weight:800;line-height:.95;letter-spacing:-.035em;color:#F4EFE3;margin:24px 0 0;max-width:620px}
  h1 em{font-style:normal;color:#B8F04A}
  p{font-family:'Bricolage';font-size:22px;font-weight:500;color:rgba(244,239,227,.72);margin:22px 0 0;max-width:520px;line-height:1.35}
  .mark{position:absolute;right:88px;top:50%;transform:translateY(-50%);height:480px}
  .foot{position:absolute;left:76px;bottom:40px;font-family:'Bricolage';font-size:17px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:rgba(244,239,227,.45)}
</style></head>
<body><div class="card">
  <div>
    <p class="kicker">Kitu Jaba · Website concept</p>
    <h1>Kenyan botanicals, bottled for the <em>everyday</em> table.</h1>
    <p>A complete e-commerce concept for a Kenyan beverage brand — flavour journey, catalogue, cart, checkout and WhatsApp ordering.</p>
  </div>
  <img class="mark" src="file://${root}/public/images/bottles/forest-grove.png">
  <div class="foot">Demonstration catalogue · Demo prices · Not live</div>
</div></body></html>`;

const htmlPath = path.join(tmp, 'og.html');
const pngPath = path.join(root, 'public', 'og-image.png');
fs.writeFileSync(htmlPath, html, 'utf8');

execFileSync(
  'google-chrome',
  [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--hide-scrollbars',
    '--allow-file-access-from-files',
    '--window-size=1200,630',
    `--screenshot=${pngPath}`,
    `file://${htmlPath}`,
  ],
  { stdio: 'ignore' },
);

process.stdout.write(`og-image.png ${(fs.statSync(pngPath).size / 1024).toFixed(0)} KiB\n`);
