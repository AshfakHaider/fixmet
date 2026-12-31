// Renders each blog post's featured image (1200 x 630) into assets/blog/:
// <slug>.jpg for social previews (Open Graph) and <slug>.webp for the page.
// Branded cards only: no prices or years in images (prices change; pages
// read live data). Re-run after adding a post or changing a title:
//   node scripts/blog-images.mjs            (every post)
//   node scripts/blog-images.mjs <slug>...  (only these)
// Needs Google Chrome and cwebp (brew install webp).
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { posts } from '../src/blog.mjs';
import { icon } from '../src/icons.mjs';
import { markSvg } from '../src/logo.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'assets/blog');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
mkdirSync(outDir, { recursive: true });
const work = join(tmpdir(), `fixmet-blog-images-${process.pid}`);
mkdirSync(work, { recursive: true });

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// Titles in images never carry a year: "(2026 prices)" would go stale.
const imageTitle = (t) => t.replace(/\s*\(\{YEAR\} [^)]*\)/, '').replace(/\{YEAR\}/g, '').trim();

const page = (post) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600&family=Sora:wght@700&display=block" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body { font-family: Inter, system-ui, sans-serif; color: #fff; position: relative;
    background: radial-gradient(80% 90% at 95% 0%, rgba(127,224,211,.22), transparent 60%),
                radial-gradient(60% 70% at 0% 100%, rgba(14,124,123,.55), transparent 65%),
                linear-gradient(135deg, #0b4f55, #071d21 70%); }
  body::after { content: ''; position: absolute; inset: 0; opacity: .14;
    background-image: linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px);
    background-size: 56px 56px; -webkit-mask-image: radial-gradient(60% 70% at 80% 40%, #000, transparent 75%); }
  .wrap { position: absolute; inset: 64px 72px; display: grid; grid-template-columns: 1fr 330px; gap: 48px; z-index: 1; }
  .left { display: flex; flex-direction: column; }
  .brand { display: flex; align-items: center; gap: 14px; font: 700 34px Sora, sans-serif; letter-spacing: -.5px; }
  .pill { align-self: flex-start; margin-top: 44px; padding: 9px 18px; border-radius: 999px; background: rgba(127,224,211,.16);
    border: 1px solid rgba(127,224,211,.45); color: #7fe0d3; font: 600 20px Inter, sans-serif; letter-spacing: .3px; }
  h1 { margin-top: 22px; font: 700 56px/1.12 Sora, sans-serif; letter-spacing: -1.2px; }
  .url { margin-top: auto; color: rgba(255,255,255,.7); font: 500 22px Inter, sans-serif; }
  .tiles { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 18px; align-self: center; height: 330px; }
  .tile { border-radius: 28px; display: grid; place-items: center; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); color: #7fe0d3; }
  .tile:first-child { grid-row: span 2; background: rgba(127,224,211,.16); color: #fff; }
  .tile svg { width: 64px; height: 64px; }
  .tile:first-child svg { width: 120px; height: 120px; stroke-width: 1.5; }
</style></head><body>
<div class="wrap">
  <div class="left">
    <div class="brand">${markSvg({ size: 46, variant: 'white', title: '' })}Fixmet</div>
    <span class="pill">${esc(post.image.eyebrow)}</span>
    <h1>${esc(imageTitle(post.title))}</h1>
    <div class="url">fixmet.co.uk · Home repairs, priced from your photos</div>
  </div>
  <div class="tiles">${post.image.icons.slice(0, 3).map((n) => `<div class="tile">${icon(n, 64)}</div>`).join('')}</div>
</div></body></html>`;

const only = process.argv.slice(2);
for (const post of posts.filter((p) => p.image && (!only.length || only.includes(p.slug)))) {
  const html = join(work, `${post.slug}.html`);
  const png = join(work, `${post.slug}.png`);
  const jpg = join(outDir, `${post.slug}.jpg`);
  const webp = join(outDir, `${post.slug}.webp`);
  writeFileSync(html, page(post));
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--virtual-time-budget=4000', '--window-size=1200,630', `--screenshot=${png}`, `file://${html}`], { stdio: 'ignore' });
  execFileSync('cwebp', ['-quiet', '-q', '82', png, '-o', webp]);
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '85', png, '--out', jpg], { stdio: 'ignore' });
  console.log(`${post.slug}: jpg ${Math.round(statSync(jpg).size / 1024)} KB, webp ${Math.round(statSync(webp).size / 1024)} KB`);
}
rmSync(work, { recursive: true, force: true });
