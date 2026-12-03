// Renders the site's default sharing image (1200 x 630) to
// assets/fixmet-og.png. No prices, years or claims that could go stale.
//   node scripts/og-image.mjs
// Needs Google Chrome.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { markSvg } from '../src/logo.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const work = join(tmpdir(), `fixmet-og-${process.pid}`);
mkdirSync(work, { recursive: true });
const html = join(work, 'og.html');
const out = join(root, 'assets/fixmet-og.png');

writeFileSync(html, `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Sora:wght@700&display=block" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body { background: #0b4f55; color: #fff; display: flex; align-items: center; gap: 64px; padding: 0 80px; font-family: Inter, system-ui, sans-serif; }
  .icon { width: 360px; height: 360px; flex: none; border-radius: 84px; background: #0e7c7b; display: grid; place-items: center; }
  .icon svg { width: 230px; height: 230px; }
  h1 { font: 700 112px/1 Sora, sans-serif; letter-spacing: -4px; }
  p { margin-top: 30px; font: 500 40px/1.35 Inter, sans-serif; color: #cfeae6; max-width: 600px; }
</style></head><body>
  <div class="icon">${markSvg({ size: 230, variant: 'white', title: '' })}</div>
  <div><h1>Fixmet</h1><p>Home repairs, priced from your photos</p></div>
</body></html>`);
execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--virtual-time-budget=4000', '--window-size=1200,630', `--screenshot=${out}`, `file://${html}`], { stdio: 'ignore' });
console.log(`fixmet-og.png: ${Math.round(statSync(out).size / 1024)} KB`);
rmSync(work, { recursive: true, force: true });
