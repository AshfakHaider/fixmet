// Renders the sharing pictures (1200 x 630) for the contractor pages into
// assets/contractors/: <slug>.jpg for each local page in
// src/contractors-local.mjs, and contractors.jpg for /contractors/.
// No prices in the pictures: prices change and shared previews are cached.
// The fee range comes from the contractor terms; re-run if it changes:
//   node scripts/contractor-images.mjs
// Needs Google Chrome (macOS: sips makes the JPEG).
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync, statSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { contractorRoles } from '../src/contractors-local.mjs';
import { icon } from '../src/icons.mjs';
import { markSvg } from '../src/logo.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'assets/contractors');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const work = join(tmpdir(), `fixmet-contractor-images-${process.pid}`);
mkdirSync(outDir, { recursive: true });
mkdirSync(work, { recursive: true });

const font = (f) => `data:font/woff2;base64,${readFileSync(join(root, 'assets/fonts', f)).toString('base64')}`;

const page = ({ heading, tile }) => `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face { font-family: Inter; font-weight: 100 900; src: url(${font('inter-latin.woff2')}) format('woff2'); }
  @font-face { font-family: Sora; font-weight: 100 800; src: url(${font('sora-latin.woff2')}) format('woff2'); }
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body { font-family: Inter, sans-serif; color: #fff; position: relative;
    background: radial-gradient(80% 90% at 95% 0%, rgba(127,224,211,.22), transparent 60%),
                radial-gradient(60% 70% at 0% 100%, rgba(14,124,123,.55), transparent 65%),
                linear-gradient(135deg, #0b4f55, #071d21 70%); }
  .wrap { position: absolute; inset: 60px 72px; display: grid; grid-template-columns: 1fr 250px; gap: 40px; }
  .left { display: flex; flex-direction: column; }
  .brand { display: flex; align-items: center; gap: 14px; font: 700 34px Sora; letter-spacing: -.5px; }
  .brand small { font: 500 26px Inter; letter-spacing: 0; color: #7fe0d3; }
  h1 { margin-top: 52px; font: 700 74px/1.08 Sora; letter-spacing: -2px; }
  h1 span { color: #7fe0d3; }
  .keep { margin-top: 30px; font: 600 38px/1.25 Inter; }
  .foot { margin-top: auto; font: 500 25px Inter; color: rgba(255,255,255,.82); }
  .tile { align-self: center; height: 250px; border-radius: 44px; display: grid; place-items: center; background: rgba(127,224,211,.16); border: 1px solid rgba(255,255,255,.18); }
  .tile svg { width: 128px; height: 128px; stroke-width: 1.5; }
</style></head><body><div class="wrap">
  <div class="left">
    <div class="brand">${markSvg({ size: 46, variant: 'white', title: '' })}<span>Fixmet <small>Contractors</small></span></div>
    <h1>${heading}</h1>
    <p class="keep">Keep 80–90% of each job</p>
    <div class="foot">Free to join · No lead fees · See your pay first</div>
  </div>
  <div class="tile">${icon(tile, 128)}</div>
</div></body></html>`;

const cards = [
  { name: 'contractors', heading: 'Local jobs for <span>tradespeople</span>', tile: 'phone' },
  ...contractorRoles.map((r) => ({
    name: r.slug,
    heading: r.h1.replace(' in <span class="accent">', '<br>in <span>'),
    tile: r.trade,
  })),
];
for (const card of cards) {
  const html = join(work, `${card.name}.html`);
  const png = join(work, `${card.name}.png`);
  const jpg = join(outDir, `${card.name}.jpg`);
  writeFileSync(html, page(card));
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--virtual-time-budget=3000', '--window-size=1200,630', `--user-data-dir=${join(work, 'chrome')}`, `--screenshot=${png}`, `file://${html}`], { stdio: 'ignore', timeout: 60000 });
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '85', png, '--out', jpg], { stdio: 'ignore' });
  console.log(`${card.name}: ${Math.round(statSync(jpg).size / 1024)} KB`);
}
rmSync(work, { recursive: true, force: true });
