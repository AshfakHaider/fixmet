// Builds the static Fixmet service pages into ./dist:
//   /services/                 every trade
//   /areas/                    every town
//   /{trade}/                  one trade, every town
//   /{trade}/{town}/           one trade in one town (the pages people find on Google)
//   /areas/{town}/             every trade in one town
//   sitemap.xml, robots.txt and llms.txt
// No dependencies: `node build.mjs`.

import { cpSync, mkdirSync, rmSync, writeFileSync, copyFileSync, readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, trades, towns, boroughs, boroughTrades, cardiffDistricts, emergencies, jobPages } from './src/data.mjs';
import { lockup, logoFiles, markSvg } from './src/logo.mjs';
import { icon, storeGlyph } from './src/icons.mjs';
import { LEGAL_UPDATED, privacy, terms, cookies, contractorTerms } from './src/legal.mjs';
import { posts } from './src/blog.mjs';
import { photos } from './src/photos.mjs';
import { areaGuides, localGuides } from './src/local.mjs';
import { townLocal } from './src/towns-local.mjs';
import { contractorRoles } from './src/contractors-local.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');
const BUILD_DATE = new Date().toISOString().slice(0, 10);
// Each page's last real content change, for the sitemap's lastmod and the
// page's dateModified. src/page-dates.json keeps a fingerprint of every page;
// a page gets today's date only when its content changes. Local builds save the
// file (commit it with the change); Vercel's build reads it and, for a page it
// doesn't match, uses the build date.
const DATE_TOKEN = '@@DATE_MODIFIED@@';
const pageDatesFile = join(root, 'src/page-dates.json');
const pageDates = existsSync(pageDatesFile) ? JSON.parse(readFileSync(pageDatesFile, 'utf8')) : {};
const pageDate = (file) => pageDates[file]?.date ?? BUILD_DATE;
// Bump when the CSS or JS changes so browsers fetch the new files.
const V = Date.now().toString(36);

// ---------- CSS and JS minifying (no dependencies) ----------
// CSS: drop comments and spare spaces, leaving quoted strings alone.
function minifyCss(css) {
  let out = '';
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (c === '"' || c === "'") { const j = css.indexOf(c, i + 1); out += css.slice(i, j + 1); i = j; continue; }
    if (c === '/' && css[i + 1] === '*') { i = css.indexOf('*/', i + 2) + 1; continue; }
    if (/\s/.test(c)) { if (out && !/[\s{};,>:]$/.test(out)) out += ' '; continue; }
    if ('{};,>'.includes(c)) out = out.replace(/ $/, '');
    if (c === ':' && out.endsWith(' ') && /[{;] *$/.test(out)) out = out.replace(/ $/, '');
    out += c;
  }
  return out.replace(/;}/g, '}').trim();
}
// JS: drop whole-line comments, indentation and blank lines. Code is left
// as written, so this is safe without a parser.
function minifyJs(js) {
  const lines = [];
  let inBlock = false;
  for (const raw of js.split('\n')) {
    const line = raw.trim();
    if (inBlock) { if (line.includes('*/')) inBlock = false; continue; }
    if (line.startsWith('/*')) { if (!line.includes('*/')) inBlock = true; continue; }
    if (!line || line.startsWith('//')) continue;
    lines.push(line);
  }
  return lines.join('\n');
}
const CSS = minifyCss(readFileSync(join(root, 'src/styles.css'), 'utf8'));

// ---------- prices (same formula as the app) ----------

const round = (n) => Math.round(n);
// London and Cardiff have their own prices for each trade (from the price
// guides). Other towns use the national figures times their estimated
// price level (see towns in data.mjs) until we check them.
// Towns with their own price levels in the backend price guides.
const PRICE_CITIES = { london: 'London', cardiff: 'Cardiff', birmingham: 'Birmingham', sheffield: 'Sheffield',
  // Not open yet: prices are ready, from the backend's planned-cities.data.ts.
  manchester: 'Manchester', leeds: 'Leeds', liverpool: 'Liverpool', bristol: 'Bristol', nottingham: 'Nottingham', leicester: 'Leicester', reading: 'Reading' };
const cityOf = (town) =>
  town?.london
    ? 'london'
    : town?.slug === 'cardiff' || town?.parent === 'cardiff'
      ? 'cardiff'
      : PRICE_CITIES[town?.slug] && town?.slug !== 'london'
        ? town.slug
        : null;
const area = (town, trade) => {
  const city = cityOf(town);
  if (city) return trade.guideData.cityPercent[city] / 100;
  if (town?.londonShare) {
    const london = trade.guideData.cityPercent.london / 100;
    return 1 + (london - 1) * town.londonShare;
  }
  return (town?.priceLevel ?? 100) / 100;
};
// Towns where Fixmet doesn't take bookings yet. Their pages stay up with a
// "Coming soon" badge and expected prices, but are noindex and left out of the
// sitemap until the town has `live: true` (set it only when contractors there
// are ready, and check the town's prices first).
// A town may open trade by trade (`liveTrades`: trade slugs). Its other
// trade pages stay "Coming soon".
const isSoon = (town, trade) =>
  Boolean(trade?.soon) ||
  (Boolean(town) && (!town.live || Boolean(trade && town.liveTrades && !town.liveTrades.includes(trade.slug))));
const soonBadge = '<span class="badge badge--amber">Coming soon</span>';
const liveTowns = () => towns.filter((t) => t.live);
// General wording never lists the live cities, because more keep opening
// (owner, 1 Jan 2027). Say this and link to /areas/, which is always current.
const areasLink = (text) => `<a href="/areas/">${text}</a>`;
// Paths of pages written with noindex, so the sitemap can leave them out.
const noindexPaths = new Set();
// A city may set the call-out apart from the hourly level (Cardiff plumbers
// charge about £60 for the first hour with no call-out).
const calloutArea = (town, trade) => {
  const own = trade.guideData.calloutPercent?.[cityOf(town)];
  return own !== undefined ? own / 100 : area(town, trade);
};
const calloutFor = (trade, town) => round(trade.callout * calloutArea(town, trade));
const fromPrice = (trade, town) => round(trade.callout * calloutArea(town, trade) + trade.minHours * trade.rate * area(town, trade));
// Only plumbing, electrical and roofing cost more when instant: local firms
// in other trades charge no more for same-day work, so neither does Fixmet.
const INSTANT_TRADES = new Set(['plumbing', 'electrician', 'roofer']);
// Each emergency trade has its own instant extra per city, set from local
// firms' same-day prices (priceGuides.instantPercent, from the backend).
const LONDON = { london: true };
const CARDIFF = { slug: 'cardiff' };
const instantPctFor = (trade, town) => {
  if (!INSTANT_TRADES.has(trade.guide)) return 100;
  const own = priceGuides.instantPercent?.[trade.guide]?.[cityOf(town)];
  return Math.min(site.instantPercent, own ?? priceGuides.instantPercentElsewhere ?? site.instantPercent);
};
const instantExtraFor = (trade, town = null) => instantPctFor(trade, town) - 100;
// An instant job never costs more than a local firm's same-day price for it
// (job.instantMax), and never less than the booked price.
const instantPrice = (trade, job, town, booked) => {
  const raised = round((booked * instantPctFor(trade, town)) / 100);
  const max = job?.instantMax?.[cityOf(town)];
  return max ? Math.max(booked, Math.min(raised, max)) : raised;
};
// The lowest and highest instant extra across trades and cities, e.g. "5–15%".
const instantSentence = (trade, town = null) => {
  if (!INSTANT_TRADES.has(trade.guide) || (town && instantExtraFor(trade, town) <= 0)) return 'instant jobs cost the same as booking a time';
  if (!town) {
    const l = instantExtraFor(trade, LONDON);
    const c = instantExtraFor(trade, CARDIFF);
    return l === c ? `instant jobs cost ${l}% more` : `instant jobs cost ${l}% more in London and ${c}% more in Cardiff`;
  }
  return `instant jobs cost ${instantExtraFor(trade, town)}% more`;
};
// Cleaners bring their own products, so their prices carry no "plus parts".
const plusParts = (trade) => (trade.slug === 'cleaner' ? '' : 'plus parts');
// A full working day (8 hours on site) at Fixmet's rate card, plus the call-out.
const DAY_HOURS = 8;
const dayPrice = (trade, town) => round(trade.callout * calloutArea(town, trade) + DAY_HOURS * trade.rate * area(town, trade));
// The usual local day rate ("£330–£465 a day") from the price guide's own
// text for London or Cardiff, or null when the guide doesn't give one.
const localDayRange = (trade, town) => {
  const city = cityOf(town);
  if (!city) return null;
  const part = trade.guideData.rates.split(/[.;]\s*/).find((x) => x.startsWith(PRICE_CITIES[city]));
  const m = part?.match(/£([\d,]+)–£([\d,]+) a day/);
  return m ? `£${m[1]}–£${m[2]}` : null;
};

// Price guides: the same ranges the app's pricing model keeps quotes inside.
const priceGuides = JSON.parse(readFileSync(join(root, 'src/price-guides.json'), 'utf8'));
for (const trade of trades) {
  trade.guideData = priceGuides.guides.find((g) => g.categoryIds.includes(trade.guide));
  if (!trade.guideData) throw new Error(`No price guide for ${trade.slug} (${trade.guide})`);
  // Jobs priced per job (not per m² or per hour) feed the cards and schema.
  trade.jobs = trade.guideData.jobs.filter((j) => !j.unit);
}
// Small prices (per m²) keep their pence; job prices round to whole pounds.
const money = (v) => (v < 20 ? Math.round(v * 100) / 100 : round(v));
// A job's range for the town: its own London or Cardiff range when it has
// one, otherwise the national range times the trade's city percent (the
// same rule the app's pricing model uses).
const jobRange = (trade, job, town) => {
  const own = job.cities?.[cityOf(town)];
  const f = own ? 1 : area(town, trade);
  const from = own ?? job;
  const low = money(from.low * f);
  const high = money(from.high * f);
  const raw = money(from.typical * f);
  // A whole job's typical price is what Fixmet charges, so it's never below
  // Fixmet's minimum for the trade and town, and never above the range's high.
  // Low stays the market low ("Local firms charge").
  const typical = job.unit ? raw : Math.min(Math.max(raw, fromPrice(trade, town)), high);
  return { low, typical, high };
};
const jobPrice = (trade, job, town) => jobRange(trade, job, town).typical;
// Floor a job's low end at Fixmet's minimum for the trade and town (never above
// high). Per-unit jobs (per m², per metre, per hour) aren't whole-job prices.
const rangeLow = (trade, job, town, r = jobRange(trade, job, town)) =>
  job.unit ? r.low : Math.min(Math.max(r.low, fromPrice(trade, town)), r.high);
// What a booked job costs with Fixmet: the typical price, but never below the
// minimum charge ("From" in titles), unless the whole range is below it.
const bookedPrice = (trade, job, town) => {
  const r = jobRange(trade, job, town);
  return Math.max(r.typical, Math.min(fromPrice(trade, town), r.high));
};
// Coming-soon towns: say the prices are expected ones. Never turn cityPercent
// into "x% above or below the UK": it only scales the hourly rate card, and
// job prices in a city can move the other way.
const cityNote = (town) =>
  town && !town.live
    ? ` These are expected ${town.name} prices. We'll check them against local firms before we open in ${town.name}.`
    : '';
const gbp = (n) => `£${n.toLocaleString('en-GB', { maximumFractionDigits: 2, minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })}`;
// When the price guides were last updated. Never use the build date here: a
// rebuild doesn't mean the prices were checked again.
// Blog titles use {YEAR}: the year the prices were checked, never the build year.
const withYear = (s) => s.replaceAll('{YEAR}', priceGuides.updated.slice(0, 4));
const GUIDES_MONTH = new Date(`${priceGuides.updated}T00:00:00Z`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const hours = (h) => (h === 1 ? '1 hour' : `${h} hours`);
const instantExtra = site.instantPercent - 100;
const instantExtras = INSTANT_TRADES.size ? [...INSTANT_TRADES].flatMap((g) => [LONDON, CARDIFF].map((t) => instantPctFor({ guide: g }, t) - 100)) : [0];
const instantRange = `${Math.min(...instantExtras)}–${Math.max(...instantExtras)}%`;
const instantNote = `Instant plumbing, electrical and roofing jobs cost ${instantRange} more than booking a time, depending on the trade and city; other trades cost the same. You see the exact price before you book.`;

// ---------- helpers ----------

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const url = (path) => `${site.baseUrl}${path}`;
const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const who = (trade) => trade.person ?? lower(trade.name);
const an = (word) => (/^[aeiou]/i.test(word) ? `an ${word}` : `a ${word}`);
const listAnd = (xs) => xs.join(', ').replace(/, ([^,]*)$/, ' and $1');
const serviceJobs = (trade) => (/jobs$/.test(trade.service) ? trade.service : `${trade.service} jobs`);
const serviceWork = (trade) => (/(work|jobs)$/.test(trade.service) ? trade.service : `${trade.service} work`);
// London boroughs and Cardiff districts as towns: their city's prices, live,
// part of that city's service. Each has one page (/areas/camden/) covering the
// boroughTrades, and no place in the site menus. Trade links from it go to the
// parent city's trade page. Called "boroughs" in London and "areas" in Cardiff.
const boroughTowns = [
  ...boroughs.map((b) => ({ ...b, near: [...b.near, 'london'], region: 'Greater London', london: true, partOf: 'London', parent: 'london' })),
  ...cardiffDistricts.map((b) => ({ ...b, near: [...b.near, 'cardiff'], region: 'Wales', partOf: 'Cardiff', parent: 'cardiff' })),
].map((b) => ({ ...b, live: true, trades: boroughTrades }));
// Job pages (/plumber/london/blocked-drain/) are built for these cities.
// A job can name its own towns (job.towns) when people search for it elsewhere.
const JOB_TOWNS = ['london', 'cardiff', 'birmingham'];
const jobTowns = (job) => job.towns ?? JOB_TOWNS;
// A job named in job.onTradePage is a section of that city's trade page
// (/gutter-cleaning/cardiff/#gutter-repair) instead of a page of its own.
const jobSectionsFor = (trade, town) => jobPages.filter((j) => j.trade === trade.slug && j.onTradePage?.includes(town.slug));
// A town's link for a trade: boroughs use their city's trade page.
const tradeHref = (trade, town) => `/${trade.slug}/${town ? `${town.parent ?? town.slug}/` : ''}`;
// Price guides that are now part of a city's service page. The /blog/ price
// table links there, so the cell doesn't read "Coming soon".
const GUIDES_ON_SERVICE_PAGE = ['gutter-cleaning/cardiff', 'window-cleaner/cardiff'];
// Advice posts (not the per-city cost guides) for a trade, so service pages
// link to the how-to articles as well as the price guides.
const howToGuides = (tradeSlug) => posts.filter((p) => p.trade === tradeSlug && !/-cost-/.test(p.slug));
// ---------- Guide cards (home page "Before you book" and /blog/) ----------
// One card design for both pages. Every card is real HTML at build time; the
// filters in client.js only toggle `hidden`, so search engines see every link.
const GUIDE_TRADES = {
  plumber: 'Plumbing', electrician: 'Electrical', roofer: 'Roofing', 'gutter-cleaning': 'Gutters',
  carpenter: 'Carpentry', handyman: 'Handyman', cleaner: 'Cleaning', 'window-cleaner': 'Windows',
  removals: 'Removals', 'painter-decorator': 'Painting', gardener: 'Gardening', builder: 'Building',
};
const GUIDE_CITIES = { london: 'London', croydon: 'Croydon', cardiff: 'Cardiff', birmingham: 'Birmingham', sheffield: 'Sheffield' };
const guideCity = (p) => p.slug.match(new RegExp(`-(${Object.keys(GUIDE_CITIES).join('|')})$`))?.[1] ?? '';
const isPriceGuide = (p) => /-cost-|-prices-uk$/.test(p.slug);
const isLandlordGuide = (p) => /landlord|tenancy|eicr/.test(p.slug);
const guidesNewestFirst = () => [...posts].sort((a, b) => b.date.localeCompare(a.date));
const readMinsCache = new Map();
const readMins = (p) => {
  if (!readMinsCache.has(p.slug)) {
    const text = fillJobPrices(p.body(blogHelpers)).replace(/<[^>]+>/g, ' ');
    const words = text.split(/\s+/).filter(Boolean).length + (p.faqs ?? []).flat().join(' ').split(/\s+/).length;
    readMinsCache.set(p.slug, Math.max(2, Math.round(words / 220)));
  }
  return readMinsCache.get(p.slug);
};
// Responsive images: assets/blog/<name>-<w>w.webp copies (480/640/800 px,
// made once with an image tool and committed) let phones download a smaller
// file. srcsetFor lists the copies that exist plus the full-size file.
const VARIANT_WIDTHS = [480, 640, 800];
const srcsetFor = (src, fullW) => {
  const base = src.replace(/\.webp$/, '');
  const parts = VARIANT_WIDTHS.filter((w) => w < fullW && existsSync(join(root, `${base.slice(1)}-${w}w.webp`))).map((w) => `${base}-${w}w.webp ${w}w`);
  return [...parts, `${src} ${fullW}w`].join(', ');
};
const SIZES = {
  card: '(max-width: 640px) calc(100vw - 40px), (max-width: 960px) calc(50vw - 30px), 520px',
  bigCard: '(max-width: 960px) calc(100vw - 40px), 800px',
  article: '(max-width: 880px) calc(100vw - 40px), 820px',
  hero: '(max-width: 960px) calc(100vw - 40px), 520px',
};
const cardPhotoSrc = (key, big) => {
  // card-<key>.webp is an 800 px copy for normal cards; big cards and photos
  // that are already small use the full photo.
  const small = `assets/blog/card-${key}.webp`;
  return !big && existsSync(join(root, small)) ? `/${small}` : `/assets/blog/photo-${key}.webp`;
};
function guideCard(p, { big = false, row = false, kind = false, city = false, hidden = false, extra = false, coverFallback = false } = {}) {
  const label = GUIDE_TRADES[p.trade] ?? 'Guide';
  const town = guideCity(p);
  const title = withYear(p.title);
  const description = withYear(p.description);
  let media;
  if (p.cardPhoto) {
    if (!existsSync(join(root, `assets/blog/photo-${p.cardPhoto}.webp`))) throw new Error(`Blog: no photo ${p.cardPhoto} for ${p.slug}`);
    const full = `/assets/blog/photo-${p.cardPhoto}.webp`;
    media = `<img src="${cardPhotoSrc(p.cardPhoto, big)}" srcset="${srcsetFor(full, photos[p.cardPhoto].w)}" sizes="${big ? SIZES.bigCard : SIZES.card}" width="1200" height="630" alt="" loading="lazy" decoding="async">`;
  } else if (coverFallback && p.image) {
    media = `<img src="/assets/blog/${p.slug}.webp" srcset="${srcsetFor(`/assets/blog/${p.slug}.webp`, 1200)}" sizes="${big ? SIZES.bigCard : SIZES.card}" width="1200" height="630" alt="" loading="lazy" decoding="async">`;
  } else {
    media = `${icon(p.trade || 'tag', 34)}<b>${esc(label)}</b>`;
  }
  const tile = !p.cardPhoto && !(coverFallback && p.image);
  const meta = [
    `<span class="gcard__tag">${esc(label)}</span>`,
    city && town ? `<span class="gcard__city">${icon('pin', 13)}${GUIDE_CITIES[town]}</span>` : '',
    `<span>${kind ? `${isPriceGuide(p) ? 'Prices' : 'Fix it'} · ` : ''}${readMins(p)} min read</span>`,
    isPriceGuide(p) ? `<span class="gcard__date">Updated <time datetime="${p.updated || p.date}">${new Date(p.updated || p.date).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' })}</time></span>` : '',
  ].join('');
  const cls = ['gcard', big && 'gcard--big', row && 'gcard--row'].filter(Boolean).join(' ');
  const data = ` data-trade="${p.trade ?? ''}" data-city="${town}" data-text="${esc(`${title} ${description} ${label}`.toLowerCase())}"`;
  return `<a class="${cls}" href="/blog/${p.slug}/"${data}${extra ? ' data-extra' : ''}${hidden ? ' hidden' : ''}><div class="gcard__img${tile ? ' gcard__img--tile' : ''}">${media}</div><div class="gcard__body"><div class="gcard__meta">${meta}</div><h3>${esc(title)}</h3><p>${esc(description)}</p><span class="gcard__more">Read guide ${icon('arrow', 16)}</span></div></a>`;
}
const jobPagesFor = (trade, town) => {
  const city = town?.parent ?? town?.slug;
  return jobPages.filter((j) => j.trade === trade.slug && jobTowns(j).includes(city)).map((j) => ({ ...j, city }));
};
// Local advice for a trade in a live city, with {range:key} filled from the
// price guide. A wrong key stops the build, so no token reaches the page.
const rangeText = (trade, key, town) => {
  const job = trade.guideData.jobs.find((j) => j.key === key);
  if (!job) throw new Error(`No price-guide job ${key} (${trade.slug}, ${town.slug})`);
  const r = jobRange(trade, job, town);
  const low = rangeLow(trade, job, town, r);
  return low === r.high ? gbp(low) : `${gbp(low)}–${gbp(r.high)}`;
};
const localGuide = (trade, town) => {
  const guide = localGuides[trade.slug]?.[town.slug];
  if (!guide) return null;
  const fill = (text) => text.replace(/\{range:([a-z0-9-]+)\}/g, (_, key) => rangeText(trade, key, town));
  return { heading: guide.heading, text: guide.text.map(fill), more: (guide.more ?? []).map((x) => x.map(fill)), tips: guide.tips.map(fill), faqs: guide.faqs.map((qa) => qa.map(fill)) };
};
// The same for a live area's main page (/areas/croydon/), with example jobs.
// Each job links to its own page, or to the trade page if it has none.
const areaGuide = (town) => {
  const guide = areaGuides[town.slug];
  if (!guide) return null;
  const jobs = guide.jobs.map(([tradeSlug, key, page, label]) => {
    const trade = trades.find((t) => t.slug === tradeSlug);
    if (!trade) throw new Error(`No trade ${tradeSlug} (${town.slug} area guide)`);
    const job = trade.guideData.jobs.find((j) => j.key === key);
    if (!job || job.unit) throw new Error(`No whole-job price for ${key} (${town.slug} area guide)`);
    // Never below the minimum charge, so the price matches the job page's "From".
    const { low, high } = jobRange(trade, job, town);
    const from = Math.min(Math.max(low, fromPrice(trade, town)), high);
    const range = from === high ? gbp(from) : `${gbp(from)}–${gbp(high)}`;
    const jobCity = town.parent ?? town.slug;
    const section = page && jobPages.some((j) => j.slug === page && j.trade === tradeSlug && j.onTradePage?.includes(jobCity));
    if (page && !section && !jobPages.some((j) => j.slug === page && j.trade === tradeSlug && jobTowns(j).includes(jobCity))) {
      throw new Error(`No job page ${page} (${tradeSlug}, ${jobCity})`);
    }
    return { trade, name: label ?? job.name, range, path: section ? `/${tradeSlug}/${jobCity}/#${page}` : page ? `/${tradeSlug}/${jobCity}/${page}/` : `/${tradeSlug}/${jobCity}/` };
  });
  return { ...guide, jobs };
};
// City know-how (src/towns-local.mjs) for London, Croydon and Cardiff: the
// trade's own facts first, then ones about every trade, up to `max`.
const townFacts = (town, trade, max = 3) => {
  const local = townLocal[town?.slug];
  if (!local) return [];
  if (!trade) return [...local.facts.filter((f) => !f.trades), ...local.facts.filter((f) => f.trades)].slice(0, max);
  const own = local.facts.filter((f) => f.trades?.includes(trade.slug));
  const general = local.facts.filter((f) => !f.trades);
  return [...own, ...general].slice(0, max);
};
function knowHowSection(town, trade, tint = Boolean(trade)) {
  const facts = townFacts(town, trade, trade ? 4 : 6);
  if (!facts.length) return '';
  return `<section class="section${tint ? ' section--tint' : ''}" id="know-how" aria-labelledby="know-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">${esc(town.name)} know-how</span><h2 id="know-h">${trade ? `Before you book ${esc(an(who(trade)))} in ${esc(town.name)}` : `Getting work done in ${esc(town.name)}`}</h2></div>
    <div class="${facts.length % 3 && !(facts.length % 2) ? 'links-grid' : 'grid-3'}">${facts.map((f, i) => `<div class="card"${reveal(i % 3)}><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`).join('')}</div>
  </div>
</section>`;
}
// The kinds of home in each part of a city, in place of a bare list of
// neighbourhood names.
function homesCard(town) {
  const homes = townLocal[town?.slug]?.homes;
  if (!homes) return '';
  return `<div class="card"${reveal()}>
        <h3>Homes across ${esc(town.name)}</h3>
        <dl class="kv kv--stack">${homes.map(([where, what]) => `<div><dt>${esc(where)}</dt><dd>${esc(what)}</dd></div>`).join('')}</dl>
        <ul class="chips" style="margin-top:16px">${town.districts.map((d) => `<li><span>${esc(d)}</span></li>`).join('')}</ul>
      </div>`;
}

// What the minimum price pays for: "the visit and first hour", "the first 2 hours".
const minimumCovers = (trade) =>
  `the ${trade.callout ? 'visit and ' : ''}first ${trade.minHours === 1 ? 'hour' : hours(trade.minHours)}`;
// Roofing and building prices are guides until the pro sees the job, so
// those pages never promise a fixed price. Pages about every trade say "clear".
const priceWord = (trade) => (!trade ? 'clear' : trade.guidePrice ? 'guide' : 'fixed');
// What a city's parts are called in headings.
const partsWord = (town) => (town?.slug === 'london' ? 'borough' : 'area');
const townBySlug = Object.fromEntries([...towns, ...boroughTowns].map((t) => [t.slug, t]));
// Trades shown for this town (boroughs have a few; cities have all).
const tradesIn = (town) => (town?.trades ? trades.filter((t) => town.trades.includes(t.slug)) : trades);
const boroughsOf = (town, trade) =>
  boroughTowns.filter((b) => b.parent === town?.slug && (!trade || b.trades.includes(trade.slug)));
const emergencyFor = (trade, town) => {
  const slug = town?.parent ?? town?.slug;
  return emergencies.find((e) => e.trade === trade.slug && e.towns.includes(slug));
};
const reveal = (i = 0) => ` data-reveal${i ? ` style="--i:${i}"` : ''}`;

function write(path, html) {
  const file = join(out, path);
  mkdirSync(dirname(file), { recursive: true });
  if (!path.endsWith('.html')) return writeFileSync(file, html);
  html = hideEmails(html);
  // Fingerprint only the page's own title, description and main content (not
  // global header, footer, CSS, Organization schema, shared final CTA, or
  // blocks marked lastmod-ignore), so sitewide chrome updates never move
  // unchanged pages' lastmod dates.
  const titlePart = html.match(/<title>[\s\S]*?<\/title>/)?.[0] ?? '';
  const descPart = html.match(/<meta name="description" content="[^"]*">/)?.[0] ?? '';
  const mainPart = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? html;
  const fingerprint = createHash('sha256')
    .update(
      `${titlePart}\n${descPart}\n${mainPart}`
        .replace(/<section[^>]*id="get-app"[\s\S]*?<\/section>/g, '')
        .replace(/<!-- lastmod-ignore-start -->[\s\S]*?<!-- lastmod-ignore-end -->/g, '')
        .replace(/\?v=[a-z0-9]+/g, '')
        .replace(/\bfm\d+\b/g, 'fm')
        .replace(/<source srcset="[^"]*?([^ ,"]+\.webp) \d+w" sizes="[^"]*"/g, '<source srcset="$1"')
        .replace(/ srcset="[^"]*" sizes="[^"]*"/g, ''),
    )
    .digest('hex')
    .slice(0, 16);
  if (pageDates[path]?.hash !== fingerprint) pageDates[path] = { hash: fingerprint, date: BUILD_DATE };
  writeFileSync(file, html.replaceAll(DATE_TOKEN, pageDates[path].date));
}

/**
 * Keeps our email address out of the page source so address-collecting bots
 * can't read it. Links point to the contact page and text reads
 * "info [at] fixmet.co.uk"; the page script (src/client.js, "Email links")
 * turns them back into normal mailto links for people.
 */
function hideEmails(html) {
  const email = site.supportEmail;
  const reversed = email.split('').reverse().join('');
  const shown = email.replace('@', ' [at] ');
  const quoted = email.replace(/\./g, '\\.');
  const linkPattern = new RegExp('href="mailto:' + quoted + '(?:\\?subject=([^"]*))?"', 'g');
  const textPattern = new RegExp(quoted, 'g');
  // Structured data (JSON-LD) is JSON, not HTML: a <span> with quotes would
  // break it for Google, so there the address is only written as plain text.
  const jsonLd = /(<script[^>]*application\/ld\+json[^>]*>)([\s\S]*?)(<\/script>)/g;
  const result = html
    .replace(linkPattern, (_, subject) =>
      'href="/contact/" data-e="' + reversed + '"' + (subject ? ' data-s="' + subject + '"' : ''),
    )
    .split(jsonLd)
    .map((part, i) =>
      // split() with 3 groups gives [html, open, json, close, html, ...].
      i % 4 === 2
        ? part.replace(textPattern, shown)
        : i % 4 === 0
          ? part
              // Inside attribute values (meta descriptions, titles, alt text)
              // a <span> would show up as raw code, so use plain text there.
              .replace(/="[^"<>]*"/g, (attr) => attr.replace(textPattern, shown))
              .replace(
              textPattern,
              '<span class="js-email" data-e="' + reversed + '">' + shown + '</span>',
            )
          : part,
    )
    .join('');
  if (result.includes(email)) throw new Error('hideEmails: email still in page');
  return result;
}

// ---------- shared pieces ----------

const organization = {
  '@type': 'Organization',
  '@id': `${site.baseUrl}/#organization`,
  name: 'Fixmet',
  url: site.baseUrl,
  logo: { '@type': 'ImageObject', url: url('/assets/fixmet-logo.png'), width: 512, height: 512 },
  legalName: site.company.legalName,
  // The standard short description (ops/outreach/fixmet-description.md):
  // keep it identical on every profile so search engines and AI tools agree.
  description: `Fixmet is a UK home-repair app. Send photos, get a price in about a minute and book a local pro in ${site.areaLine}. You pay when the job is done.`,
  telephone: site.phone,
  // The whole UK: Fixmet is growing beyond its live cities.
  areaServed: { '@type': 'Country', name: 'United Kingdom' },
  // The contact page, not the email: the build hides the address from bots,
  // which would leave an invalid email here.
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', telephone: site.phone, url: url('/contact/'), areaServed: 'GB', availableLanguage: 'en-GB' },
  identifier: { '@type': 'PropertyValue', propertyID: 'Companies House number', value: site.company.number },
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.company.street,
    addressLocality: site.company.city,
    postalCode: site.company.postcode,
    addressCountry: 'GB',
  },
  // Profiles that are about Fixmet itself (App Store, Google Play, Companies House, official social profiles).
  sameAs: [site.appStoreUrl, site.playStoreUrl, site.company.companiesHouseUrl, ...site.socials.map((s) => s.url), ...(site.profiles ?? []).map((p) => p.url)],
};
const website = {
  '@type': 'WebSite',
  '@id': `${site.baseUrl}/#website`,
  name: 'Fixmet',
  url: site.baseUrl,
  inLanguage: 'en-GB',
  publisher: { '@id': organization['@id'] },
};

function storeButtons({ light = false } = {}) {
  const cls = light ? 'store store--light' : 'store';
  return `<a class="${cls}" href="${site.appStoreUrl}" rel="noopener">${storeGlyph.apple}<span><small>Download on the</small><b>App Store</b></span></a>
      <a class="${cls}" href="${site.playStoreUrl}" rel="noopener">${storeGlyph.play}<span><small>Get it on</small><b>Google Play</b></span></a>`;
}

const appButton = (label, cls = 'btn btn--primary') =>
  `<a class="${cls}" href="${site.appStoreUrl}" data-app-link rel="noopener">${esc(label)}${icon('arrow', 18).replace('<svg', '<svg class="i-arrow"')}</a>`;

const contractorAppButton = (label, cls = 'btn btn--primary') =>
  `<a class="${cls}" href="${site.contractorAppStoreUrl}" data-contractor-app-link rel="noopener">${esc(label)}${icon('arrow', 18).replace('<svg', '<svg class="i-arrow"')}</a>`;

// The main button. Coming-soon pages link to the live areas instead of the app.
const mainButton = (label, cls, town, trade) =>
  isSoon(town, trade)
    ? `<a class="${cls ?? 'btn btn--primary'}" href="${trade?.soon ? '/services/' : '/areas/'}">${trade?.soon ? 'See live services' : 'See live areas'}</a>`
    : appButton(label, cls);

function breadcrumbs(items) {
  const html = `<nav aria-label="Breadcrumb"><ol class="crumbs">${items
    .map((c, i) => (i === items.length - 1 ? `<li><span aria-current="page">${esc(c.name)}</span></li>` : `<li><a href="${c.path}">${esc(c.name)}</a></li>`))
    .join('')}</ol></nav>`;
  const last = items[items.length - 1];
  const ld = {
    '@type': 'BreadcrumbList',
    '@id': `${url(last.path)}#breadcrumb`,
    itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: url(c.path) })),
  };
  return { html, ld };
}

function faqLd(faqs) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

function itemListLd(name, items) {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: url(it.path) })),
  };
}

function webPageLd({ path, title, description, breadcrumb }) {
  return {
    '@type': 'WebPage',
    '@id': `${url(path)}#webpage`,
    url: url(path),
    name: title,
    description,
    inLanguage: 'en-GB',
    isPartOf: { '@id': website['@id'] },
    dateModified: DATE_TOKEN,
    breadcrumb: breadcrumb?.['@id'] ? { '@id': breadcrumb['@id'] } : breadcrumb,
    primaryImageOfPage: { '@type': 'ImageObject', url: url('/assets/fixmet-og.png'), width: 1200, height: 630 },
  };
}

// ---------- layout ----------

// A small "Coming soon" tag for town links in the menu, drawer and footer.
// (A function, not a const: towns' live flags are read at call time.)
function header(town, { contractor = false } = {}) {
  const tradeLinks = trades
    .map((t) => `<a href="/${t.slug}/"><span class="ico">${icon(t.slug, 20)}</span><span>${esc(t.name)}${t.soon ? '<span class="soon-tag">Coming soon</span>' : ''}<small>${t.soon ? 'Expected from' : 'From'} ${gbp(fromPrice(t, null))}</small></span></a>`)
    .join('');
  // Menus link to the live towns on every page; /areas/ lists the rest.
  const townLinks = liveTowns().map((t) => `<a href="/areas/${t.slug}/">${esc(t.name)}</a>`).join('');
  return `<a class="skip" href="#main">Skip to content</a>
<header class="header">
  <div class="wrap">
    <a href="/" class="brand-link" aria-label="Fixmet home">${lockup({ size: 32 })}</a>
    <nav class="nav" aria-label="Main">
      <div class="nav-item">
        <button class="nav-trigger" type="button" aria-expanded="false" aria-controls="mega-services">Services ${icon('down', 16)}</button>
        <div class="mega" id="mega-services">${tradeLinks}<a class="mega-all" href="/services/">See all services</a></div>
      </div>
      <div class="nav-item">
        <button class="nav-trigger" type="button" aria-expanded="false" aria-controls="mega-areas">Areas ${icon('down', 16)}</button>
        <div class="mega mega--areas" id="mega-areas">${townLinks}<a class="mega-all" href="/areas/">All areas and coming soon</a></div>
      </div>
      <a href="/how-it-works/">How it works</a>
      <a href="/pricing/">Pricing</a>
      <a href="/contractors/">For contractors</a>
    </nav>
    <div class="header-actions">
      <button class="search-btn" type="button" data-search aria-label="Search services or towns">${icon('search', 18)}<span>Search services or towns</span><kbd>/</kbd></button>
      ${contractor ? contractorAppButton('Join as a contractor', 'btn btn--primary btn--sm') : mainButton('Get a price', 'btn btn--primary btn--sm', town)}
      <button class="icon-btn" type="button" data-menu aria-expanded="false" aria-controls="menu" aria-label="Menu">${icon('menu', 22)}</button>
    </div>
  </div>
</header>
<div class="drawer" id="menu">
  ${contractor ? contractorAppButton('Join as a contractor', 'btn btn--primary btn--block') : mainButton('Get a price', 'btn btn--primary btn--block', town)}
  <p class="drawer-h">Services</p>
  <div class="drawer-grid">${trades.map((t) => `<a href="/${t.slug}/"><span class="ico">${icon(t.slug, 18)}</span><span>${esc(t.name)}${t.soon ? '<span class="soon-tag">Coming soon</span>' : ''}</span></a>`).join('')}</div>
  <p class="drawer-h">Areas</p>
  <div class="drawer-grid">${liveTowns().map((t) => `<a href="/areas/${t.slug}/"><span class="ico">${icon('pin', 18)}</span><span>${esc(t.name)}</span></a>`).join('')}<a href="/areas/"><span class="ico">${icon('pin', 18)}</span><span>All areas</span></a></div>
  <p class="drawer-h">Fixmet</p>
  <div class="drawer-grid"><a href="/how-it-works/">How it works</a><a href="/pricing/">Pricing</a><a href="/contractors/">For contractors</a><a href="/help/">Help &amp; FAQs</a><a href="/blog/">Blog</a><a href="/about/">About us</a><a href="/contact/">Contact us</a></div>
</div>`;
}

function footer(town) {
  return `<footer class="footer">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-about">
        ${lockup({ size: 32, variant: 'white' })}
        <p>${isSoon(town) ? `Book home repairs in ${areasLink(site.areaLine)}.` : "See a price for your home job in about a minute. Local tradespeople, and you're only charged when the job is done."}</p>
        ${isSoon(town) ? '' : `<div class="cta-row">${storeButtons({ light: true })}</div>`}
        <p style="margin-top:14px;font-size:.86rem">${site.socials.map((s) => `<a href="${s.url}" rel="noopener" style="color:inherit;margin-right:14px">${esc(s.name)}</a>`).join('')}</p>
        <p style="margin-top:8px;font-size:.86rem">Read and leave reviews on ${(site.profiles ?? []).map((p) => `<a href="${p.url}" rel="noopener" style="color:inherit;text-decoration:underline">${esc(p.name)}</a>`).join(' and ')}.</p>
      </div>
      <div>
        <h2>Services</h2>
        <ul>${trades.map((t) => `<li><a href="/${t.slug}/">${esc(t.name)}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h2>Areas</h2>
        <ul>${liveTowns().map((t) => `<li><a href="/areas/${t.slug}/">${esc(t.name)}</a></li>`).join('')}<li><a href="/areas/">All areas and coming soon</a></li></ul>
      </div>
      <div>
        <h2>Fixmet</h2>
        <ul>
          <li><a href="/how-it-works/">How it works</a></li>
          <li><a href="/pricing/">Pricing</a></li>
          <li><a href="/contractors/">Join as a contractor</a></li>
          <li><a href="/about/">About us</a></li>
          <li><a href="/help/">Help &amp; FAQs</a></li>
          <li><a href="/blog/">Blog</a></li>
          <li><a href="/contact/">Contact us</a></li>
          <li><a href="tel:${site.phone.replace(/\s/g, '')}">${site.phoneDisplay}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-base">
      <span>© ${new Date().getFullYear()} ${site.company.legalName}, trading as Fixmet. Registered in England &amp; Wales No. ${site.company.number}. ${esc(site.company.address)}.</span>
      <nav aria-label="Legal"><a href="/terms/">Terms</a><a href="/contractor-terms/">Contractor terms</a><a href="/privacy/">Privacy</a><a href="/cookies/">Cookies</a><a href="/cookies/" data-cookie-settings>Cookie settings</a><a href="/delete-account/">Delete your account</a><a href="/sitemap.xml">Sitemap</a></nav>
    </div>
  </div>
</footer>`;
}

function palette() {
  return `<dialog class="palette" id="search" aria-label="Search">
  <div class="palette-top">${icon('search', 20)}<input type="search" placeholder="Search a trade, job or town, e.g. plumber London" aria-label="Search" autocomplete="off" enterkeyhint="go"><button type="button" data-close>Esc</button></div>
  <ul class="palette-list" role="listbox" aria-label="Results"></ul>
</dialog>`;
}

function layout({ title, description, path, body, graph = [], mobileCta, cta, town, trade, contractor = false, noindex = isSoon(town, trade), image }) {
  if (noindex) noindexPaths.add(path);
  const ogImage = image ? url(image.path) : url('/assets/fixmet-og.png');
  const ogAlt = image ? image.alt : 'Fixmet: home repairs, priced from your photos';
  const ld = { '@context': 'https://schema.org', '@graph': [organization, website, ...graph] };
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url(path)}">
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}">
<meta name="google-site-verification" content="${site.googleVerification}">
<meta name="theme-color" content="#ffffff">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Fixmet">
<meta property="og:locale" content="en_GB">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url(path)}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${ogImage}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/fixmet-logo.png">
<link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/sora-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>${CSS}</style>
<!-- Changing this script? Update its sha256 in vercel.json's Content-Security-Policy. -->
<script>document.documentElement.classList.add('js')</script>
<script src="/assets/fixmet-pages.js?v=${V}" defer></script>
<!-- Vercel Web Analytics: counts page views without cookies (same origin, allowed by the CSP). -->
<script src="/_vercel/insights/script.js" defer></script>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body>
${header(town, { contractor })}
<main id="main">
${body}
${cta ?? finalCta(trade, town)}
</main>
${footer(town)}
<div class="mobile-cta">${mobileCta ?? ''}${contractor ? contractorAppButton('Join as a contractor') : mainButton(trade ? `Get a ${priceWord(trade)} price` : 'Get a price', undefined, town, trade)}</div>
${palette()}
</body>
</html>
`;
}

// ---------- sections ----------

function finder({ trade, town, heading = 'Find a tradesperson' } = {}) {
  const open = tradesIn(town).filter((t) => !isSoon(town, t));
  const popular = (open.length ? open : tradesIn(town)).slice(0, 5);
  return `<form class="finder" data-finder${trade ? ` data-trade="${trade.slug}"` : ''}${town ? ` data-town="${town.slug}"` : ''} role="search" aria-label="${esc(heading)}" action="/services/">
          <div class="finder-field">
            <label for="f-service">What do you need?</label>
            <input id="f-service" name="service" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="f-service-list" autocomplete="off" placeholder="e.g. plumber, leaking tap" value="${trade ? esc(trade.name) : ''}">
            <ul class="finder-list" id="f-service-list" role="listbox" aria-label="Services" hidden></ul>
          </div>
          <div class="finder-field">
            <label for="f-town">Where?</label>
            <input id="f-town" name="town" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="f-town-list" autocomplete="off" placeholder="Town or postcode" value="${town ? esc(town.name) : ''}">
            <ul class="finder-list" id="f-town-list" role="listbox" aria-label="Towns" hidden></ul>
          </div>
          <button class="btn btn--primary" type="submit">${icon('search', 20)}<span>Search</span></button>
        </form>
        <p class="finder-hint"><span>Popular:</span>${popular
          .map((t) => `<a href="${tradeHref(t, town)}">${esc(t.name)}</a>`)
          .join('')}</p>`;
}

// shown: the price-guide job the card shows (job and emergency pages pass
// theirs; other pages show the trade's first job).
function mockCard(trade, town, shown, { instant = false } = {}) {
  const job = shown ?? trade.jobs[0];
  const base = shown ? jobPrice(trade, job, town) : bookedPrice(trade, job, town);
  const shownPrice = instant ? instantPrice(trade, job, town, base) : base;
  return `<div class="mock" aria-hidden="true">
        <div class="mock-card">
          <div class="mock-head">${markSvg({ size: 36, title: '' }).replace('role="img" aria-label=""', 'aria-hidden="true"')}<span><b>${isSoon(town, trade) ? 'Example job' : 'Your Fixmet price'}</b><small>${isSoon(town, trade) ? 'Not open here yet' : 'From 3 photos'}</small></span><span class="badge">${isSoon(town, trade) ? 'Expected price' : trade.guidePrice ? 'Guide price' : 'Fixed price'}</span></div>
          <div class="mock-photos"><span>${icon('camera', 22)}</span><span>${icon(trade.slug, 22)}</span><span>${icon('chat', 22)}</span></div>
          <div class="mock-progress"><i></i></div>
          <div class="mock-price"><div><span>${esc(job.name)}</span><strong>${gbp(shownPrice)}</strong></div></div>
          <div class="mock-meta">
            <div><span>Area</span><b>${esc(town ? town.name : 'Near you')}</b></div>
            <div><span>Contractor</span><b>${isSoon(town, trade) ? 'Coming soon' : instant ? 'Available nearby' : 'At a time you pick'}</b></div>
            <div><span>Charged</span><b>When the job is done</b></div>
          </div>
        </div>
        ${isSoon(town, trade) ? '' : `<div class="mock-toast"><span class="ico">${icon('star', 18)}</span><span><b>See who's coming</b><small>Rating and any reviews</small></span></div>`}
      </div>`;
}

function trustBar(trade) {
  const items = [
    ['star', 'See who’s coming', 'Rating and any reviews'],
    ['tag', `A ${priceWord(trade)} price upfront`, 'Changes need your approval'],
    ['card', 'Pay when it’s done', 'Your card is only held'],
    ['shield', '7-day guarantee', 'We’ll put it right'],
  ];
  return `<section class="trustbar" aria-label="Why Fixmet">
  <div class="wrap"><ul>${items
    .map(([i, b, s], n) => `<li${reveal(n)}><span class="ico">${icon(i, 20)}</span><span><b>${b}</b>${s}</span></li>`)
    .join('')}</ul></div>
</section>`;
}

function howItWorks(trade, town) {
  const soon = isSoon(town, trade);
  const steps = [
    ['camera', 'Show us the job', 'Take a few photos and add a voice note or a line of text. No forms, and no waiting for call-backs.'],
    ['tag', `Get a ${priceWord(trade)} price`, `In about a minute you see a price based on typical UK ${trade ? trade.service : 'trade'} rates. ${soon ? 'Then pick a time.' : 'Then pick a time, or choose Instant to see if someone is free now.'}`],
    ['route', 'Track and pay after', `Follow the ${trade ? who(trade) : 'contractor'} on the way. Your card is only held, and it's charged when the work is finished.`],
  ];
  return `<section class="section section--tint" id="how-it-works" aria-labelledby="how-h">
  <div class="wrap">
    <div class="section-head section-head--center"${reveal()}>
      <span class="eyebrow">How it works</span>
      <h2 id="how-h">${soon ? "How Fixmet works where we're live" : `A ${priceWord(trade)} price before anyone comes round`}</h2>
      <p class="lead">${soon ? (trade?.soon ? `We're not taking ${esc(trade.service)} bookings yet. You can book other trades in ${areasLink(site.areaLine)}.` : (town?.liveTrades ? `Fixmet isn't open for ${esc(trade ? trade.service.replace(/ bookings$/, '') : 'these jobs')} in ${esc(town.name)} yet. You can book ${esc(town.liveTrades.map((s) => trades.find((x) => x.slug === s)?.service).filter(Boolean).join(' and '))} there, or any trade in ${areasLink('our other live cities')}.` : `Fixmet isn't open in ${esc(town.name)} yet. See ${areasLink('where you can book now')}.`)) : 'Three steps, all in the app. Most people have a price in about a minute.'}</p>
    </div>
    <ol class="grid-3 steps" style="list-style:none;padding:0">${steps
      .map(([i, h, p], n) => `<li class="card step"${reveal(n)}><div class="step-n">${n + 1}</div><h3>${h}</h3><p>${esc(p)}</p></li>`)
      .join('')}</ol>
  </div>
</section>`;
}

function requestForm(trade, town) {
  if (isSoon(town, trade)) return '';
  const liveTrades = trade ? [] : trades.filter((t) => !isSoon(town, t));
  if (!trade && !liveTrades.length) return '';
  const source = trade && town ? `/${trade.slug}/${town.slug}/` : trade ? `/${trade.slug}/` : `/areas/${town.slug}/`;
  const hiddenInputs = [
    trade ? `<input type="hidden" name="trade" value="${esc(trade.slug)}">` : '',
    town ? `<input type="hidden" name="town" value="${esc(town.name)}">` : '',
    `<input type="hidden" name="source" value="${esc(source)}">`,
    '<input type="hidden" name="t" value="">',
  ].filter(Boolean).join('\n      ');
  const tradeField = trade
    ? ''
    : `<div class="request-field request-field--full">
          <label for="req-trade">Service</label>
          <select id="req-trade" name="trade" required>
            <option value="">Choose a service</option>
            ${liveTrades.map((t) => `<option value="${esc(t.slug)}">${esc(t.name)}</option>`).join('')}
          </select>
        </div>`;
  const townField = town
    ? ''
    : `<div class="request-field">
          <label for="req-town">Town or city <span class="request-opt">(optional)</span></label>
          <input id="req-town" name="town" type="text" maxlength="80" autocomplete="address-level2">
        </div>`;
  return `<section class="section" id="request" aria-labelledby="request-h">
  <div class="wrap">
    <div class="section-head"${reveal()}>
      <span class="eyebrow">No app? No problem</span>
      <h2 id="request-h">Send us the job</h2>
      <p class="lead">Tell us what needs doing and we'll get back to you with a price, usually the same day. Nothing to pay now.</p>
    </div>
    <form method="post" action="https://api.fixmet.co.uk/api/v1/public/web-requests" class="request-form" data-request-form${reveal()}>
      <p class="request-error" role="alert" hidden></p>
      ${hiddenInputs}
      <div class="hp" aria-hidden="true">
        <label for="req-website">Leave this empty</label>
        <input id="req-website" name="website" type="text" tabindex="-1" autocomplete="off">
      </div>
      <div class="request-grid">
        ${tradeField}
        <div class="request-field request-field--full">
          <label for="req-description">What needs doing?</label>
          <textarea id="req-description" name="description" required minlength="5" maxlength="1500" rows="4" placeholder="e.g. Kitchen tap dripping, needs a new washer or cartridge"></textarea>
        </div>
        <div class="request-field">
          <label for="req-postcode">Postcode</label>
          <input id="req-postcode" name="postcode" type="text" required maxlength="10" autocomplete="postal-code">
        </div>
        ${townField}
        <div class="request-field${town ? '' : ' request-field--full'}">
          <label for="req-name">Your name</label>
          <input id="req-name" name="name" type="text" required maxlength="80" autocomplete="name">
        </div>
        <div class="request-field">
          <label for="req-phone">Phone</label>
          <input id="req-phone" name="phone" type="tel" autocomplete="tel">
        </div>
        <div class="request-field">
          <label for="req-email">Email</label>
          <input id="req-email" name="email" type="email" autocomplete="email">
        </div>
        <p class="request-hint request-field--full">Give a phone number or an email, or both.</p>
        <div class="request-field request-field--full">
          <label for="req-timing">When do you need it?</label>
          <select id="req-timing" name="timing">
            <option value="asap">As soon as possible</option>
            <option value="this-week">This week</option>
            <option value="flexible">I'm flexible</option>
          </select>
        </div>
        <div class="request-consent request-field--full">
          <input id="req-consent" type="checkbox" name="consent" value="yes" required>
          <label for="req-consent">I agree that Fixmet can use these details to reply about this job. See our <a href="/privacy/#web-requests">Privacy policy</a>.</label>
        </div>
      </div>
      <div class="request-actions">
        <button class="btn btn--primary" type="submit">Send request</button>
        <p class="request-alt">Prefer the app? You'll see a price in about a minute. <a href="${site.appStoreUrl}" data-app-link rel="noopener">Get the app</a></p>
      </div>
    </form>
  </div>
</section>`;
}

function whySection(trade, town) {
  const soon = isSoon(town, trade);
  const person = trade ? who(trade) : 'tradesperson';
  return `<section class="section" id="why" aria-labelledby="why-h">
  <div class="wrap">
    <div class="section-head"${reveal()}>
      <span class="eyebrow">Why Fixmet</span>
      <h2 id="why-h">Clear prices, no surprises</h2>
    </div>
    <div class="compare">
      <div class="card card--old"${reveal()}>
        <h3>Finding ${an(person)} the usual way</h3>
        <ul>
          <li>${icon('cross', 20)}Ring round and wait days for call-backs</li>
          <li>${icon('cross', 20)}Someone comes out just to give a quote</li>
          <li>${icon('cross', 20)}The price changes once the work starts</li>
          <li>${icon('cross', 20)}Pay upfront or chase an invoice</li>
        </ul>
      </div>
      <div class="card card--us"${reveal(1)}>
        <h3>With Fixmet${soon ? ", where we're live" : ''}</h3>
        <ul>
          <li>${icon('check', 20)}A ${priceWord(trade)} price from your photos in about a minute</li>
          <li>${icon('check', 20)}A local ${esc(person)} at a time you pick${soon ? '' : ', or today if one is free nearby'}</li>
          <li>${icon('check', 20)}Any change on the day needs your approval</li>
          <li>${icon('check', 20)}Charged only when the job is done</li>
        </ul>
      </div>
    </div>
    ${townLocal[town?.slug] && trade ? '' : `<div class="grid-3" style="margin-top:20px">
      <div class="card"${reveal()}><span class="ico ico--lg">${icon('star', 24)}</span><h3>See who's coming</h3><p>You see the contractor's rating and any reviews before they arrive. Ask them about insurance, and any registration or certificates the job needs.</p></div>
      <div class="card"${reveal(1)}><span class="ico ico--lg">${icon('tag', 24)}</span><h3>${!trade || trade.guidePrice ? 'You approve any change' : 'The price is fixed'}</h3><p>If the job turns out different on the day, the contractor has to ask you first. You only pay a new price if you approve it.</p></div>
      <div class="card"${reveal(2)}><span class="ico ico--lg">${icon('card', 24)}</span><h3>Pay after the work</h3><p>Nothing is charged until the job is done. Cancel for free in the first few minutes after a contractor accepts.</p></div>
    </div>`}
    <div class="band" style="margin-top:20px"${reveal()}>
      <span class="ico ico--lg">${icon('shield', 26)}</span>
      <div><h3 style="font-size:1.4rem;margin-bottom:8px">The Fixmet guarantee</h3><p>${esc(site.guarantee)}</p></div>
      ${mainButton('Get a price', 'btn btn--light', town, trade)}
      <div class="band-mark">${markSvg({ size: 260, variant: 'white', title: '' }).replace('role="img" aria-label=""', 'aria-hidden="true"')}</div>
    </div>
  </div>
</section>`;
}

function faqSection(faqs, heading, after = '') {
  return `<section class="section section--tint" id="faqs" aria-labelledby="faq-h">
  <div class="wrap faq-layout">
    <div class="section-head"${reveal()}>
      <span class="eyebrow">Questions</span>
      <h2 id="faq-h">${esc(heading)}</h2>
      <p class="lead">Can't find your answer? Email <a href="mailto:${site.supportEmail}">${site.supportEmail}</a>.</p>
    </div>
    <div class="faq">${faqs
      .map(([q, a], i) => `<details${i === 0 ? ' open' : ''}${reveal(Math.min(i, 4))}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`)
      .join('')}${after}</div>
  </div>
</section>`;
}

function finalCta(trade, town) {
  const soon = isSoon(town, trade);
  const tradeSoon = soon && Boolean(trade?.soon);
  const partialTown = soon && !tradeSoon && Boolean(town?.liveTrades);
  const partialServices = partialTown ? town.liveTrades.map((s) => trades.find((x) => x.slug === s)?.service).filter(Boolean).join(' and ') : '';
  return `<section class="section section--tight" id="get-app" aria-labelledby="cta-h">
  <div class="wrap">
    <div class="band cta-final"${reveal()}>
      <span class="mark-badge">${markSvg({ size: 44, title: '' }).replace('role="img" aria-label=""', 'aria-hidden="true"')}</span>
      <h2 id="cta-h">${tradeSoon ? `${esc(cap(trade.service))} is coming soon` : partialTown ? `${esc(cap(trade.service))} isn't in ${esc(town.name)} yet` : soon ? `Fixmet isn't in ${esc(town.name)} yet` : `Get a ${priceWord(trade)} price in about a minute`}</h2>
      <p>${tradeSoon ? `We're not taking ${esc(trade.service)} bookings yet. See our live services or ask us when ${esc(trade.service)} opens.` : partialTown ? `We're only taking ${esc(partialServices)} bookings in ${esc(town.name)} so far. You can book ${esc(an(who(trade)))} in <a href="/areas/" style="color:inherit;text-decoration:underline">our other live cities</a>, or ask us when ${esc(trade.service)} opens in ${esc(town.name)}.` : soon ? `We're not taking bookings here yet. See <a href="/areas/" style="color:inherit;text-decoration:underline">where you can book now</a>, or ask us to open in ${esc(town.name)}.` : 'Download Fixmet, take a few photos of the job and see your price straight away. No call-backs and no obligation.'}</p>
      <div class="cta-row" style="justify-content:center">${tradeSoon ? '<a class="btn btn--light" href="/services/">See live services</a>' : soon ? '<a class="btn btn--light" href="/contact/">Ask us to open here</a>' : storeButtons({ light: true })}</div>
      <div class="band-mark">${markSvg({ size: 320, variant: 'white', title: '' }).replace('role="img" aria-label=""', 'aria-hidden="true"')}</div>
    </div>
  </div>
</section>`;
}

function priceTable(trade, town, id) {
  return `<div class="panel"${reveal()}>
        <div class="panel-head">
          <h3>Common ${esc(serviceJobs(trade))}</h3>
          ${isSoon(town, trade) || !instantExtraFor(trade, town) ? '' : `<div class="toggle" data-price-toggle data-instant="${instantPctFor(trade, town)}" data-target="${id}" role="group" aria-label="Booking type" hidden>
            <span class="thumb"></span>
            <button type="button" data-mode="scheduled" aria-pressed="true">Book a time</button>
            <button type="button" data-mode="instant" aria-pressed="false">${icon('bolt', 14)}Instant +${instantExtraFor(trade, town)}%</button>
          </div>`}
        </div>
        <table class="prices" id="${id}">
          <caption class="sr-only">${isSoon(town, trade) ? 'Expected ' : ''}${esc(isSoon(town, trade) ? trade.name.toLowerCase() : trade.name)} prices${town ? ` in ${esc(town.name)}` : ''}</caption>
          <thead><tr><th scope="col">Job</th><th scope="col">Price range</th><th scope="col">Typical</th></tr></thead>
          <tbody aria-live="polite">${trade.guideData.jobs
            .map((job) => {
              const r = jobRange(trade, job, town);
              const lo = rangeLow(trade, job, town, r);
              const { high: hi, typical: typ } = r;
              const unit = job.unit ? ` <small class="unit">${esc(job.unit)}</small>` : '';
              const maxAttr = job.instantMax?.[cityOf(town)] ? ` data-max="${job.instantMax[cityOf(town)]}"` : '';
              const range = lo === hi
                ? `<span class="price-val" data-base="${lo}"${maxAttr}>${gbp(lo)}</span>`
                : `<span class="price-val" data-base="${lo}"${maxAttr}>${gbp(lo)}</span>–<span class="price-val" data-base="${hi}"${maxAttr}>${gbp(hi)}</span>`;
              return `<tr><td>${esc(job.name)}</td><td class="range">${range}${unit}</td><td><span class="price-val" data-base="${typ}"${maxAttr}>${gbp(typ)}</span>${unit}</td></tr>`;
            })
            .join('')}</tbody>
        </table>
      </div>`;
}

function breakdown(trade, town) {
  // dayRate is a national figure. When the guide's own text gives London and
  // Cardiff day rates, city pages show only those: scaling dayRate by the
  // city's overall price level gave a second, different range.
  const { dayRate, rates } = trade.guideData;
  const showDayRate = !(cityOf(town) && /\ba day\b/.test(rates));
  const rate = round(trade.rate * area(town, trade));
  const callout = calloutFor(trade, town);
  return `<div class="panel breakdown"${reveal(1)}>
        <h3>${isSoon(town, trade) ? 'How we estimate the minimum' : 'How the price is worked out'}</h3>
        <dl>
          <div><dt>Hourly rate</dt><dd>${gbp(rate)}</dd></div>
          <div><dt>Call-out fee</dt><dd>${callout ? gbp(callout) : 'None'}</dd></div>
          <div><dt>Minimum time</dt><dd>${hours(trade.minHours)}</dd></div>
          ${localDayRange(trade, town) ? `<div><dt>Typical day rate in ${PRICE_CITIES[cityOf(town)]}</dt><dd>${localDayRange(trade, town)}</dd></div>` : `<div><dt>Full day (${DAY_HOURS} hours)</dt><dd>${gbp(dayPrice(trade, town))}</dd></div>`}
          ${showDayRate ? `<div><dt>${isSoon(town, trade) ? 'Estimated' : 'Typical'} day rate${cityOf(town) ? ` in ${town.name}` : town ? '' : ' outside London'}</dt><dd>${gbp(round(dayRate.low * area(town, trade)))}–${gbp(round(dayRate.high * area(town, trade)))}</dd></div>` : ''}
          ${isSoon(town, trade) ? '' : `<div><dt>Instant jobs</dt><dd>${instantExtraFor(trade, town) ? `+${instantExtraFor(trade, town)}%` : 'Same price'}</dd></div>`}
        </dl>
        <p class="formula">${callout ? `${gbp(callout)} call-out + ` : ''}${hours(trade.minHours)} × ${gbp(rate)} = <strong>${gbp(fromPrice(trade, town))}</strong> ${isSoon(town, trade) ? 'expected ' : ''}minimum${plusParts(trade) ? ', plus any parts' : ''}.</p>
      </div>`;
}

// When a job costs more because of the time it starts (UK time). The
// percentages and each trade's group come from the backend's price data.
function outOfHoursNote(g) {
  const t = priceGuides.timePricing;
  const more = (p) => `${p - 100}% more`;
  if (g.timePricingGroup === 'emergency') {
    return `Ranges are for weekdays and Saturdays, 08:00 to 18:00. Evenings (18:00 to 22:00) cost ${more(t.evening)}, Sundays ${more(t.sunday)}, and nights (22:00 to 08:00) and bank holidays ${more(t.night)}. The app shows the price for the time you pick before you book.`;
  }
  if (g.timePricingGroup === 'removals') {
    return `Moves on a Saturday or Sunday cost ${more(t.removalsWeekend)}, and nights (22:00 to 08:00) and bank holidays ${more(t.plannedNight)}. Weekday evenings are the normal price. The app shows the price for the time you pick before you book.`;
  }
  return `Evenings and weekends are the normal price. Nights (22:00 to 08:00) and bank holidays cost ${more(t.plannedNight)}. The app shows the price for the time you pick before you book.`;
}

// The guide's rates text has a sentence per researched city ("London: ...",
// "Cardiff: ..."). A city page keeps its own sentence and the general ones,
// so a Birmingham page never quotes London or Cardiff rates.
function ratesFor(g, town, trade) {
  const city = PRICE_CITIES[cityOf(town)];
  if (!city) return g.rates;
  const named = Object.values(PRICE_CITIES);
  // Without its own sentence, a city gets its figures from the rate card.
  const own = named.some((n) => n === city && g.rates.startsWith(`${n}:`) || g.rates.includes(`. ${city}:`))
    ? []
    : [`${city}: Fixmet's rate is ${gbp(round(trade.rate * area(town, trade)))} an hour${calloutFor(trade, town) ? ` plus a ${gbp(calloutFor(trade, town))} call-out` : ''}, and a full ${DAY_HOURS}-hour day is ${gbp(dayPrice(trade, town))}.`];
  return [...own, ...g.rates
    .split(/(?<=\.)\s+(?=[A-Z])/)
    .filter((x) => { const who = named.find((n) => x.startsWith(`${n}:`) || x.startsWith(`${n} `)); return !who || who === city; })].join(' ');
}

function guideDetails(trade, town) {
  const g = trade.guideData;
  const soon = isSoon(town, trade);
  // London, Croydon and Cardiff pages link to the trade's main page for what
  // a price includes (the same for every city) and keep the city's own notes.
  const cards = !soon && townLocal[town?.slug]
    ? `<p class="note">What ${esc(an(who(trade)))}'s price includes, what it doesn't and what can raise it are the same everywhere: see <a href="/${trade.slug}/#prices">${esc(trade.name.toLowerCase())} prices</a>.</p>`
    : `<div class="guide-grid">
      <div class="card"${reveal()}><h3>${icon('check', 20)} What's included</h3><p>${esc(g.included)}</p></div>
      <div class="card"${reveal(1)}><h3>Not included</h3><p>${esc(g.notIncluded)}</p></div>
      <div class="card"${reveal(2)}><h3>What can raise the price</h3><ul class="raisers">${[...(soon ? [] : [{ label: 'Instant job: offered to available pros straight away' }]), ...g.raisers].map((r) => `<li>${esc(r.label)}</li>`).join('')}</ul></div>
    </div>`;
  return `${cards}
    ${soon ? `<p class="note">${trade?.soon ? `These are expected guide prices from our UK price guides. Fixmet isn't taking ${esc(trade.service)} bookings${town ? ` in ${esc(town.name)}` : ''} yet. Prices may also depend on the day and time.` : `These are estimates from our UK price guides. We haven't checked them against what firms in ${esc(town.name)} charge. Prices may also depend on the day and time.`}</p>` : `<p class="note">${esc(outOfHoursNote(g))}</p>
    <p class="note">${esc(ratesFor(g, town, trade))} Ranges are checked against what local firms charge, and there's no VAT on top (checked ${GUIDES_MONTH}). Your price in the app always sits inside the range for your area, unless your photos show something that changes the job; then you're told why. If the contractor finds more work on the day, they can suggest a new price, and you only pay it if you approve it in the app.</p>`}`;
}

// Questions for a coming-soon town: nothing here can be booked yet, so there
// are no booking, Instant or "today" answers.
function soonFaqs(trade, town) {
  if (trade?.soon) {
    const place = town ? ` in ${town.name}` : '';
    return [
      [
        `Can I book ${an(who(trade))}${place} with Fixmet?`,
        `Not yet. Fixmet isn't open for ${trade.service} bookings${place} yet. The prices on this page are expected guide prices so you can compare while we add contractors.`,
      ],
      [
        `How much is ${an(who(trade))} expected to cost${place}?`,
        `We expect ${serviceJobs(trade)}${place} to start from ${gbp(fromPrice(trade, town))}, plus materials. ${cap(trade.service)} prices are guides that a contractor confirms on site, and you must approve any change before work starts.`,
      ],
      [
        `When will Fixmet open ${trade.service} bookings${place}?`,
        `We're onboarding local contractors now. You can already book other home services in ${site.areaLine}, or message us on our contact page if you need ${trade.service}.`,
      ],
      ...trade.faqs.filter(([q]) => !/\btoday\b/i.test(q)),
    ];
  }
  const partialServices = town?.liveTrades
    ? town.liveTrades.map((s) => trades.find((x) => x.slug === s)?.service).filter(Boolean).join(' and ')
    : '';
  return [
    [
      `Can I book ${an(who(trade))} in ${town.name} with Fixmet?`,
      partialServices
        ? `Not yet. Fixmet only takes ${partialServices} bookings in ${town.name} so far. You can book ${an(who(trade))} in our other live cities. The prices on this page are what we expect jobs to cost in ${town.name}.`
        : `Not yet. We aren't taking bookings in ${town.name}. Fixmet is live in ${site.areaLine} and is coming to ${town.name} soon. The prices on this page are what we expect jobs to cost here.`,
    ],
    [
      `How much is ${an(who(trade))} expected to cost in ${town.name}?`,
      `We expect jobs to start from ${gbp(fromPrice(trade, town))}${plusParts(trade) ? `, ${plusParts(trade)}` : ''}. This is an estimate, and we'll check prices against local firms before we open.`,
    ],
    [
      `Will prices be fixed when Fixmet opens in ${town.name}?`,
      trade.guidePrice
        ? `${trade.name} jobs are hard to judge from photos, so we expect to show a guide price that the contractor confirms on site. Where we're live now, you must approve any change first.`
        : "We plan to work the same way as in our live areas. There, you see a fixed price before you book, and you must approve any change first.",
    ],
    ...trade.faqs.filter(([q]) => !/\btoday\b/i.test(q)),
  ];
}

// Questions people ask AI assistants and search engines, answered plainly
// (AI visibility baseline, 6 Dec 2026). Only for trades and areas where
// Fixmet takes bookings. Never promise "today". On checks, say only that we
// check contractors' documents (owner, 1 Jan 2027): never vetted or verified,
// and never that insurance is checked, because it's optional for contractors.
function answerFaqs(trade, town) {
  const where = town ? ` in ${town.name}` : '';
  const person = who(trade);
  // The set for every trade is built each time, so look prices up only for this one.
  const priceOf = (slug, key) => (trade.slug === slug ? rangeText(trade, key, town) : '');
  const book = [
    `Can I book ${an(person)} for a time that suits me?`,
    `Yes. In the Fixmet app you choose a date and time, from 2 hours ahead, and we offer the job to local ${trade.plural} who cover your area. If you need someone sooner, choose Instant: the job goes to the nearest available ${person}, and ${instantSentence(trade, town)}.`,
  ];
  const sets = {
    plumber: [
      [
        `Which plumbers offer fixed prices for common household repairs${where}?`,
        `Fixmet does${where || `, in ${site.areaLine}`}.${town ? ` Fixing a leaking tap or a leak under the sink is usually ${priceOf('plumber', 'fix-leak')}, and unblocking a sink or toilet ${priceOf('plumber', 'unblock-drain')}, plus parts.` : ''} Add a few photos and a short description of the job, such as a leaking tap, a leak under the sink, a blocked drain or a toilet that won't stop running, and the app shows a fixed price in about a minute, before you book. If the job turns out to be different on the day, the plumber has to send you a new price to approve, and if you decline, the agreed price stays.`,
      ],
      [
        'Can a plumber price a job from photos?',
        'For most small repairs, yes. A clear photo of the leak, tap, toilet or drain and a short description are usually enough to price the job. Hidden problems, such as a leak inside a wall, can change the job; then the plumber must ask you to approve any new price first. Fixmet plumbers don\u2019t do gas or boiler work.',
      ],
      [
        'How do I compare plumbers by reviews, availability and price?',
        'With Fixmet you don\u2019t need to collect quotes: you see one fixed price before you book, choose a time or Instant, and see the plumber\u2019s rating and any reviews before they arrive. If you compare other firms, ask each for a written fixed price that includes parts and any call-out fee, check recent reviews, and ask about insurance.',
      ],
      book,
    ],
    electrician: [
      [
        'Which electrical jobs can be priced from photos before a visit?',
        'Small jobs you can see, such as replacing a socket or light switch, fitting a new light or a ceiling fan, or a light that has stopped working. Add photos of the fitting and the area around it. New circuits, a new fuse box (consumer unit) and most work in bathrooms are notifiable under Part P of the Building Regulations and must be certified, so describe these fully and ask the electrician how the work will be certified.',
      ],
      [
        `Can I get a fixed price to replace a socket or light switch${where}?`,
        `Yes.${town ? ` Replacing a socket or light switch in ${town.name} is usually ${priceOf('electrician', 'socket-switch')}, and adding a new socket ${priceOf('electrician', 'new-socket')}, plus parts.` : ''} Add a photo of the socket or switch and the app shows a fixed price in about a minute, before you book. If the electrician finds a different problem on the day, they have to send you a new price to approve, and if you decline, the agreed price stays.`,
      ],
      [
        'How do I compare electricians by qualifications, reviews and price?',
        'Ask whether the electrician is registered with a Part P scheme such as NICEIC or NAPIT if the work is notifiable, and check the register yourself. With Fixmet you see one fixed price before you book and the electrician\u2019s rating and any reviews before they arrive. Fixmet also checks each contractor\u2019s documents before they can take jobs.',
      ],
      book,
    ],
    cleaner: [
      [
        `Can I book a home clean at a fixed price${where}?`,
        `Yes. Tell us the rooms and the kind of clean (regular, deep or end of tenancy) and add a few photos. The app works out the time needed and shows a fixed price before you book, with a minimum of ${hours(trade.minHours)}. If the cleaner finds much more to do on the day, they have to send you a new price to approve.`,
      ],
      [
        'How do I compare cleaners by reviews, availability and price?',
        'With Fixmet you see one fixed price before you book, choose a time that suits you, and see the cleaner\u2019s rating and any reviews before they arrive. If you compare other cleaners, ask for a fixed price for the whole clean rather than an hourly rate with no limit, check whether they bring their own products, and read recent reviews.',
      ],
      book,
    ],
  };
  return sets[trade.slug] ?? [];
}

function commonFaqs(trade, town) {
  const where = town ? ` in ${town.name}` : '';
  const from = fromPrice(trade, town);
  if (isSoon(town, trade)) return soonFaqs(trade, town);
  // London, Croydon and Cardiff pages keep only questions about that city;
  // the general ones (is the price fixed, when do I pay, are pros checked,
  // pricing from photos) are on the trade's main page, linked under the list.
  const cityOnly = Boolean(townLocal[town?.slug]);
  const general = new Set(['Is the price really fixed?', 'When do I pay?', `Are your ${trade.plural} checked?`]);
  const keep = cityOnly ? ([q]) => !general.has(q) && !/^(Can a plumber price|How do I compare|Which electrical jobs can be priced|Can I book an? .* for a time that suits me|Can an? [a-z ]+ come today)/.test(q) : () => true;
  return [
    [
      `How much does ${an(who(trade))} cost${where}?`,
      `Jobs start from ${gbp(from)}${town?.london ? ' at London prices' : ''}. The price is worked out from ${gbp(round(trade.rate * area(town, trade)))} an hour${calloutFor(trade, town) ? `, a ${gbp(calloutFor(trade, town))} call-out fee` : ''} and a minimum of ${hours(trade.minHours)}${plusParts(trade) ? `, ${plusParts(trade)}` : ''}. ${trade.guidePrice ? 'You see a guide price in the app before you book, and the contractor confirms it on site.' : 'You see the exact fixed price in the app before you book.'}`,
    ],
    [
      'Is the price really fixed?',
      trade.guidePrice
        ? `${trade.name} jobs are hard to judge from photos, so the price is a guide until the contractor sees the job. If it needs to change, you're asked to approve the new price first, and you're never charged more than you agreed.`
        : `Yes, unless the job turns out to be different on the day. Then the contractor has to send you a new price to approve. If you decline, the agreed price stays.`,
    ],
    ...answerFaqs(trade, town),
    ...(town
      ? [
          [
            `How do I find a good ${who(trade)} near me in ${town.name}?`,
            `Add a few photos and your postcode in the Fixmet app and we match you with a local ${who(trade)} who covers your part of ${town.name}${town.areas?.length ? `, including ${town.areas.slice(0, 4).join(', ')}` : ''}. Before they arrive you can see their rating and any reviews.`,
          ],
          [
            `How much does ${an(who(trade))} charge per day in ${town.name}?`,
            localDayRange(trade, town)
              ? `Most ${trade.plural} in ${PRICE_CITIES[cityOf(town)]} charge about ${localDayRange(trade, town)} a day. With Fixmet you don't pay a day rate: you pay one ${priceWord(trade)} price for the job, shown in the app before you book. Most small jobs take far less than a day.`
              : `With Fixmet you don't pay a day rate: you pay one ${priceWord(trade)} price for the job, shown in the app before you book. It's worked out from ${gbp(round(trade.rate * area(town, trade)))} an hour${calloutFor(trade, town) ? ` and a ${gbp(calloutFor(trade, town))} call-out` : ''}, and most small jobs take far less than a day.`,
          ],
          [
            `Can I get ${an(who(trade))} today in ${town.name}?`,
            `Yes, if one is free nearby. Choose Instant and the job goes to the nearest available ${who(trade)}; ${instantSentence(trade, town)}, so they start from ${gbp(round((from * instantPctFor(trade, town)) / 100))}${plusParts(trade) ? `, ${plusParts(trade)}` : ''}. You see the price before anyone is sent. Or book a time from 2 hours ahead.`,
          ],
        ]
      : []),
    ['When do I pay?', `Your card is held when you book and only charged when the work is finished. ${instantSentence(trade, town).replace(/^i/, 'I')}${instantExtraFor(trade, town) > 0 ? ' than booking a time' : ''}.`],
    [
      `Are your ${trade.plural} checked?`,
      `Yes. Fixmet checks each contractor's documents and approves their account before they can take jobs. The app shows their rating and any reviews before they arrive. You can also ask to see their insurance, and any registration or certificates the job needs.`,
    ],
    ...trade.faqs,
  ].filter(keep);
}

const tradeTile = (t, town) =>
  `<a class="tile" href="${tradeHref(t, town)}"><span class="ico">${icon(t.slug, 22)}</span><span><b>${esc(t.name)}${isSoon(town, t) ? ` ${soonBadge}` : ''}</b><small>${isSoon(town, t) ? 'Expected from' : 'From'} <strong>${gbp(fromPrice(t, town))}</strong></small></span><span class="tile-go">${icon('chevron', 20)}</span></a>`;
const townTile = (t, trade) =>
  `<a class="tile" href="${trade ? `/${trade.slug}/${t.slug}/` : `/areas/${t.slug}/`}"><span class="ico">${icon('pin', 22)}</span><span><b>${esc(trade ? `${trade.name} in ${t.name}` : t.name)}${isSoon(t, trade) ? ` ${soonBadge}` : ''}</b><small>${trade ? `${isSoon(t, trade) ? 'Expected from' : 'From'} <strong>${gbp(fromPrice(trade, t))}</strong>` : esc(t.partOf ? `Part of ${t.partOf}` : t.liveTrades ? `${t.region} · ${t.liveTrades.map((s) => trades.find((x) => x.slug === s)?.service).filter(Boolean).join(' and ')} only` : t.region)}</small></span><span class="tile-go">${icon('chevron', 20)}</span></a>`;

function simpleHero({ crumbs, eyebrow, h1, lead, extra = '' }) {
  return `<section class="hero">
  <div class="wrap">
    ${crumbs.html}
    <div class="hero-copy hero-copy--narrow">
      <span class="pill"><span class="dot">${icon('check', 14)}</span>${eyebrow}</span>
      <h1>${h1}</h1>
      <p class="lead">${lead}</p>
      ${extra}
    </div>
  </div>
</section>`;
}

// ---------- pages ----------

// What a coming-soon page offers instead of "book now": where you can book,
// and a way to ask for Fixmet here (which tells us where demand is).
function soonCta(trade, town) {
  if (trade?.soon) {
    return `<div class="soon-cta">
          <p>${esc(cap(trade.service))} isn't open for bookings yet${town ? ` in ${esc(town.name)}` : ''}. <a href="/services/">See live services</a> or <a href="/contact/">ask us when ${esc(trade.service)} opens</a>.</p>
        </div>`;
  }
  return `<div class="soon-cta">
          <p><a href="${trade ? `/${trade.slug}/#areas` : '/areas/'}">See where you can book${trade ? ` ${esc(an(who(trade)))}` : ''} now</a>, or <a href="/contact/">ask us to open in ${esc(town.name)}</a>.</p>
        </div>`;
}

// Live city titles lead with the search phrase people type ("plumber in
// London", "gutter cleaning Croydon"), then the price and why to click, and
// fall back to shorter forms to stay within about 60 characters.
function liveTownTitle(trade, town, from) {
  const name = trade.slug === 'gutter-cleaning' ? 'Gutter cleaners' : trade.name;
  const kind = trade.guidePrice ? 'Guide Price' : 'Fixed Price';
  return [
    `${name} in ${town.name} from ${gbp(from)} | ${kind}, Pay After | Fixmet`,
    `${name} in ${town.name} from ${gbp(from)} | ${kind} | Fixmet`,
    `${name} in ${town.name} from ${gbp(from)} | Fixmet`,
  ].find((t) => t.length <= 60) ?? `${name} in ${town.name} | Fixmet`;
}

// Compact booking summary for London borough and Cardiff district pages so
// they don't repeat the full How it works + Why Fixmet comparison boilerplate
// already on the city page and /how-it-works/.
function boroughBookingStrip(town) {
  const parent = townBySlug[town.parent];
  return `<section class="section section--tint" id="how-it-works" aria-labelledby="how-h">
  <div class="wrap">
    <div class="band"${reveal()}>
      <span class="ico ico--lg">${icon('shield', 26)}</span>
      <div>
        <h2 id="how-h" style="font-size:1.4rem;margin-bottom:8px">How booking works in ${esc(town.name)}</h2>
        <p>Send photos in the app for a ${priceWord(null)} ${esc(parent.name)} price in about a minute, pick a time or Instant, and pay only when the job is done. Backed by the 7-day Fixmet guarantee. See <a href="/how-it-works/" style="color:inherit;text-decoration:underline">how Fixmet works</a> or <a style="color:inherit;text-decoration:underline" href="/areas/${parent.slug}/">all ${esc(parent.name)} services</a>.</p>
      </div>
      ${mainButton('Get a price', 'btn btn--light', town)}
      <div class="band-mark">${markSvg({ size: 260, variant: 'white', title: '' }).replace('role="img" aria-label=""', 'aria-hidden="true"')}</div>
    </div>
  </div>
</section>`;
}

// Shared by a job's own page and its section on a trade page.
// Fixed-price add-ons for the job (e.g. appliances with an end of tenancy
// clean), at the app's price for the city (London's elsewhere).
const jobAddOns = (job, trade, town) => (trade.guideData.addOns ?? [])
  .filter((a) => a.forJobs.some((k) => job.jobKeys.includes(k)))
  .map((a) => ({ ...a, cost: a.price[cityOf(town) ?? 'london'] }));
const addOnWhat = (a) => a.name.replace(/^[^:]*:\s*/, '');
const addOnFaq = (a) => [
  'Can you clean inside the oven, fridge and washing machine?',
  `Yes. Add ${addOnWhat(a)} for ${gbp(a.cost)} on top of the clean. Ask for it when you send your photos and it's included in your fixed price.`,
];
const jobCostFaq = (job, trade, town) => {
  const main = trade.guideData.jobs.find((j) => j.key === job.jobKeys[0]);
  const r = jobRange(trade, main, town);
  const from = Math.min(Math.max(r.low, fromPrice(trade, town)), r.high);
  const typical = Math.max(r.typical, from);
  const parts = job.noParts ? '' : plusParts(trade);
  const name = job.faqName ?? job.name.toLowerCase();
  return [
    `How much does ${name} cost in ${town.name}?`,
    `With Fixmet, ${name} in ${town.name} costs from ${gbp(from)}, typically ${gbp(typical)}${parts ? `, ${parts}` : ''}. Local firms charge ${gbp(r.low)}–${gbp(r.high)}. ${trade.guidePrice ? 'Your photos give a guide price, and the contractor confirms it when they see the job.' : 'Your exact price is fixed from your photos before you book.'}`,
  ];
};
const jobSectionFaqs = (job, trade, town) => [jobCostFaq(job, trade, town), ...jobAddOns(job, trade, town).map(addOnFaq), ...job.faqs];
function jobSection(job, trade, town) {
  const list = (items) => `<ul class="ticks ticks--list">${items.map((x) => `<li>${icon('check', 18)}<span>${esc(x)}</span></li>`).join('')}</ul>`;
  const guides = (job.guides ?? []).map((slug) => {
    const g = posts.find((p) => p.slug === slug);
    if (!g) throw new Error(`Unknown guide ${slug} on job ${job.slug}`);
    return g;
  });
  return `<section class="section" id="${job.slug}" aria-labelledby="${job.slug}-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">${esc(job.name)}</span><h2 id="${job.slug}-h">${esc(job.name)} in ${esc(town.name)}</h2><p class="lead">${esc(job.what)} See the <a href="#prices">${esc(town.name)} price list</a>.</p></div>
    <div class="guide-grid">
      <div class="card"${reveal()}><h3>What's included</h3>${list(job.included)}<p class="note">${esc(job.time)}</p></div>
      <div class="card"${reveal(1)}><h3>What changes the price</h3>${list(job.factors)}</div>
      <div class="card"${reveal(2)}><h3>Before you book</h3>${list(job.tryFirst)}</div>
    </div>
    ${jobAddOns(job, trade, town).map((a) => `<p class="callout">${icon('tag', 20)}<span>Add-on: ${esc(addOnWhat(a))}, <strong>+${gbp(a.cost)}</strong>. Ask for it when you book.</span></p>`).join('')}
    ${guides.length ? `<p class="callout">${icon('tag', 20)}<span>Read first: ${guides.map((g) => `<a href="/blog/${g.slug}/">${esc(withYear(g.title))}</a>`).join(' · ')}</span></p>` : ''}
  </div>
</section>`;
}

function tradeTownPage(trade, town) {
  const path = `/${trade.slug}/${town.slug}/`;
  const from = fromPrice(trade, town);
  const crumbs = breadcrumbs([
    { name: 'Home', path: '/' },
    { name: trade.name, path: `/${trade.slug}/` },
    { name: town.name, path },
  ]);
  const local = localGuide(trade, town);
  const soon = isSoon(town, trade);
  const jobSections = soon ? [] : jobSectionsFor(trade, town);
  const faqs = [...(local?.faqs ?? []), ...jobSections.flatMap((j) => jobSectionFaqs(j, trade, town)), ...commonFaqs(trade, town)];
  const tradeSoon = soon && trade.soon;
  const title = soon
    ? `${trade.name} in ${town.name}: prices from ${gbp(from)} (coming soon) | Fixmet`
    : liveTownTitle(trade, town, from);
  const partialServices = town.liveTrades ? town.liveTrades.map((s) => trades.find((x) => x.slug === s)?.service).filter(Boolean).join(' and ') : '';
  const description = tradeSoon
    ? `Fixmet isn't taking ${trade.service} bookings in ${town.name} yet (coming soon). See expected prices for ${who(trade)} work from ${gbp(from)}.`
    : soon && partialServices
    ? `Fixmet isn't taking ${trade.service} bookings in ${town.name} yet (${partialServices} is live there). See expected ${who(trade)} prices from ${gbp(from)}.`
    : soon
    ? `Fixmet is coming to ${town.name} but isn't taking bookings there yet. See what ${an(who(trade))} is expected to cost, from ${gbp(from)}.`
    : [
        `Need ${an(who(trade))} near you in ${town.name}? Book local ${trade.plural} at a ${priceWord(trade)} price from ${gbp(from)}. Get a price from photos in a minute; pay when it's done.`,
        // Shorter form for long trade names, to stay within about 160 characters.
        `Book local ${trade.plural} in ${town.name} at a ${priceWord(trade)} price from ${gbp(from)}. Get a price from photos in a minute; pay when it's done.`,
      ].find((d) => d.length <= 160) ?? `Book local ${trade.plural} in ${town.name} from ${gbp(from)}. Pay when it's done.`;
  const otherTrades = tradesIn(town).filter((t) => t.slug !== trade.slug);
  const subAreas = boroughsOf(town, trade);
  const emergency = soon ? null : emergencyFor(trade, town);
  const costGuide = posts.find((p) => p.slug === `${trade.slug}-cost-${town.slug}`) ?? (cityOf(town) ? posts.find((p) => p.slug === `${trade.slug}-cost-${cityOf(town)}`) : undefined);
  const nearby = (town.near ?? []).map((s) => townBySlug[s]).filter((t) => t && (soon || t.live));

  const service = {
    '@type': 'Service',
    '@id': `${url(path)}#service`,
    name: `${trade.name} in ${town.name}`,
    serviceType: cap(trade.service),
    description,
    url: url(path),
    provider: { '@id': organization['@id'] },
    areaServed: {
      '@type': 'City',
      name: town.name,
      containedInPlace: { '@type': 'AdministrativeArea', name: town.region },
    },
    // lowPrice is the minimum charge, the same "from" price as the title:
    // no booked job costs less, even where local firms' ranges start lower.
    offers: { '@type': 'AggregateOffer', priceCurrency: 'GBP', lowPrice: from, highPrice: Math.max(from, ...trade.jobs.map((j) => jobRange(trade, j, town).high)), offerCount: trade.jobs.length },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${trade.name} prices in ${town.name}`,
      itemListElement: trade.jobs.map((job) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: job.name },
        price: bookedPrice(trade, job, town),
        priceCurrency: 'GBP',
      })),
    },
  };

  const body = `
<section class="hero">
  <div class="wrap">
    ${crumbs.html}
    <div class="hero-grid">
      <div class="hero-copy">
        ${soon ? `<span class="pill"><span class="dot">${icon('clock', 14)}</span>${tradeSoon ? `Coming soon · ${esc(town.name)}` : `Coming soon to ${esc(town.name)}`}</span>` : town.partOf ? `<span class="pill"><span class="dot">${icon('check', 14)}</span>Live now · part of our ${esc(town.partOf)} service</span>` : `<span class="pill"><span class="dot">${icon('pin', 14)}</span>${esc(cap(trade.plural))} across ${esc(town.name)}</span>`}
        <h1>${esc(trade.name)} in <span class="accent">${esc(town.name)}</span>${soon ? ': expected prices' : trade.guidePrice ? ': guide prices' : ' at a fixed price'}</h1>
        <p class="lead">${tradeSoon ? `${esc(trade.intro)} Fixmet isn't taking ${esc(trade.service)} bookings in ${esc(town.name)} yet. Here's what jobs are expected to cost when we open, so you can compare.` : soon && partialServices ? `${esc(trade.intro)} Fixmet isn't taking ${esc(trade.service)} bookings in ${esc(town.name)} yet (only ${esc(partialServices)} is live there). Here's what jobs are expected to cost when we open, so you can compare.` : soon ? `${esc(trade.intro)} Fixmet isn't taking bookings in ${esc(town.name)} yet. Here's what jobs are expected to cost when we open, so you can compare.` : `${townLocal[town.slug] ? `${esc(townLocal[town.slug].lead)} ${esc(trade.intro)} Get a ${priceWord(trade)} price from your photos in about a minute.` : `${esc(trade.intro)} Send a few photos and get a ${priceWord(trade)} price in about a minute, then book a local ${esc(who(trade))} for a time that suits you, or today if one is free nearby.`}`}</p>
        <p class="from">${soon ? 'Expected from' : 'From'} <strong>${gbp(from)}</strong>${trade.guidePrice ? '<small>guide price, confirmed on site</small>' : `<small>${[town.london ? 'London price' : '', plusParts(trade)].filter(Boolean).join(', ')}</small>`}</p>
        <div class="cta-row" data-hero-cta>${soon ? soonCta(trade, town) : storeButtons()}</div>
        ${soon ? '' : `<ul class="ticks"><li>${icon('check', 18)}See ratings and any reviews</li><li>${icon('check', 18)}Pay when the job is done</li><li>${icon('check', 18)}${esc(town.districts.slice(0, 3).join(', '))} and more</li></ul>`}
      </div>
      ${mockCard(trade, town)}
    </div>
  </div>
</section>

${soon ? '' : trustBar(trade)}

<nav class="subnav" aria-label="On this page">
  <div class="wrap">
    <ul>
      <li><a href="#prices">Prices</a></li>
      ${!soon && townLocal[town.slug] ? `<li><a href="#know-how">${esc(town.name)} know-how</a></li>` : ''}
      ${local ? '<li><a href="#local">Local advice</a></li>' : ''}
      ${jobSections.map((j) => `<li><a href="#${j.slug}">${esc(j.name)}</a></li>`).join('')}
      <li><a href="#how-it-works">How it works</a></li>
      <li><a href="#why">Why Fixmet</a></li>
      <li><a href="#faqs">Questions</a></li>
      <li><a href="#areas">${soon ? 'Planned areas' : 'Areas covered'}</a></li>
    </ul>
    ${mainButton(`From ${gbp(from)} · Get a price`, 'btn btn--primary btn--sm', town, trade)}
  </div>
</nav>

<section class="section" id="prices" aria-labelledby="prices-h">
  <div class="wrap">
    <div class="section-head section-head--row"${reveal()}>
      <div style="display:grid;gap:14px">
        <span class="eyebrow">${soon ? `Expected prices · ${GUIDES_MONTH}` : `Prices · checked ${GUIDES_MONTH}`}</span>
        <h2 id="prices-h">${soon ? `Expected ${esc(trade.name.toLowerCase())}` : esc(trade.name)} prices in ${esc(town.name)}</h2>
        <p class="lead">${soon ? `What common jobs are expected to cost in ${esc(town.name)}, estimated from UK trade rates. When we open here, we plan to price jobs from photos${trade.guidePrice ? ' and confirm the price on site' : ', with a fixed price before you book'}.` : `What most people pay for common jobs${town.london ? ', at London rates' : ''}. Fixmet's minimum for a booked job is ${gbp(from)} (${minimumCovers(trade)}). ${trade.guidePrice ? 'Your photos give a guide price, and the contractor confirms it when they see the job.' : 'Your exact price depends on the photos you send, sits inside these ranges and is fixed before you book.'}`}</p>
      </div>
    </div>
    <div class="price-layout">
      ${priceTable(trade, town, 'price-table')}
      ${breakdown(trade, town)}
    </div>
    ${guideDetails(trade, town)}
    <p class="note">${plusParts(trade) ? (soon ? 'Parts and materials are extra.' : 'Parts and materials are added at UK trade prices.') : (soon ? 'Cleaners usually bring their own products.' : 'Cleaners bring their own products; anything special is added to the price before you book.')}${cityNote(town)}${soon ? '' : " There's no booking fee."}</p>
    ${trade.guidePrice && !soon ? `<p class="callout">${icon('clock', 20)}<span>${esc(trade.name)} jobs are hard to price from photos, so these are guide prices. The contractor confirms the price when they see the job, and any change needs your approval.</span></p>` : ''}
    ${!soon && jobPagesFor(trade, town).length ? `<h3 style="margin:32px 0 16px">Popular ${esc(serviceJobs(trade))} in ${esc(town.name)}</h3><ul class="chips">${jobPagesFor(trade, town).map((j) => `<li><a href="/${trade.slug}/${j.city}/${j.slug}/">${esc(j.name)}</a></li>`).join('')}</ul>` : ''}
    ${!soon && costGuide ? `<p class="callout">${icon('tag', 20)}<span>Price guide: <a href="/blog/${costGuide.slug}/">${esc(withYear(costGuide.title))}</a>, job by job, and what makes a job cost more.</span></p>` : ''}
    ${!soon && howToGuides(trade.slug).length ? `<h3 style="margin:32px 0 16px">${esc(cap(trade.service))} advice</h3><ul class="chips">${howToGuides(trade.slug).map((g) => `<li><a href="/blog/${g.slug}/">${esc(withYear(g.title))}</a></li>`).join('')}</ul>` : ''}
    ${emergency ? `<p class="callout">${icon('bolt', 20)}<span>Emergency? See <a href="/${emergency.slug}/${town.slug}/">emergency ${esc(who(trade))}s in ${esc(town.name)}</a>: what to do right now, and how to ask for ${esc(an(who(trade)))} straight away.</span></p>` : ''}
  </div>
</section>

${soon ? '' : knowHowSection(town, trade)}
${local ? `<section class="section" id="local" aria-labelledby="local-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Local advice</span><h2 id="local-h">${esc(local.heading)}</h2></div>
    <div class="links-grid">
      <div class="card"${reveal()}>${local.text.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="card"${reveal(1)}><h3>Before you book</h3><ul class="ticks ticks--list">${local.tips.map((x) => `<li>${icon('check', 18)}${esc(x)}</li>`).join('')}</ul></div>
    </div>
    ${local.more.length ? `<div class="guide-grid${local.more.length === 4 ? ' guide-grid--two' : ''} local-more">${local.more.map(([h, html], i) => `<div class="card prose"${reveal(i)}><h3>${esc(h)}</h3>${html}</div>`).join('')}</div>` : ''}
  </div>
</section>` : ''}
${jobSections.map((j) => jobSection(j, trade, town)).join('\n')}
${howItWorks(trade, town)}
${requestForm(trade, town)}
${whySection(trade, town)}
${faqSection(faqs, `${trade.name} in ${town.name}: your questions`, townLocal[town.slug] ? `<p class="note">More about how booking, paying and contractor checks work: <a href="/${trade.slug}/#faqs">${esc(trade.name)} questions</a>.</p>` : '')}

<section class="section" id="areas" aria-labelledby="areas-h">
  <div class="wrap">
    <div class="section-head"${reveal()}>
      <span class="eyebrow">${soon ? 'Coming soon' : 'Areas covered'}</span>
      <h2 id="areas-h">${soon ? `Where we plan to open in ${esc(town.name)}` : `${esc(cap(trade.plural))} across ${esc(town.name)}`}</h2>
      ${town.note ? `<p class="lead">${esc(town.note)}</p>` : ''}
    </div>
    <div class="links-grid">
      ${homesCard(town) || `<div class="card"${reveal()}>
        <h3>Neighbourhoods and postcodes</h3>
        <ul class="chips">${town.areas.map((a) => `<li><span>${esc(a)}</span></li>`).join('')}${town.districts.map((d) => `<li><span>${esc(d)}</span></li>`).join('')}</ul>
      </div>`}
      <div class="card"${reveal(1)}>
        <h3>${soon ? 'Other areas' : `${esc(cap(trade.plural))} nearby`}</h3>
        <ul class="chips">${nearby.map((t) => `<li><a href="/${trade.slug}/${t.slug}/">${icon('pin', 15)}${esc(trade.name)} in ${esc(t.name)}${isSoon(t, trade) ? ' (soon)' : ''}</a></li>`).join('')}<li><a href="/areas/${town.slug}/">${icon('pin', 15)}All services in ${esc(town.name)}</a></li><li><a href="/${trade.slug}/">${esc(trade.name)}: all areas</a></li></ul>
      </div>
    </div>
    ${subAreas.length ? `<h3 style="margin:40px 0 16px"${reveal()}>${esc(cap(trade.plural))} by ${esc(town.name)} ${partsWord(town)}</h3>
    <ul class="chips">${subAreas.map((b) => `<li><a href="/areas/${b.slug}/#${trade.slug}">${icon('pin', 15)}${esc(trade.name)} in ${esc(b.name)}</a></li>`).join('')}</ul>` : ''}
    <h3 style="margin:40px 0 16px"${reveal()}>${soon ? 'Other services coming to' : 'Other services in'} ${esc(town.name)}</h3>
    <div class="tiles">${otherTrades.map((t) => tradeTile(t, town)).join('')}</div>
  </div>
</section>`;

  write(
    `${trade.slug}/${town.slug}/index.html`,
    layout({
      trade,
      town,
      title,
      description,
      path,
      body,
      // A coming-soon town has no Service or Offer markup: we don't sell
      // there yet, and the prices are estimates.
      graph: soon
        ? [webPageLd({ path, title, description, breadcrumb: crumbs.ld }), crumbs.ld, faqLd(faqs)]
        : [webPageLd({ path, title, description, breadcrumb: crumbs.ld }), crumbs.ld, service, faqLd(faqs)],
      mobileCta: `<span class="mobile-cta-price">${soon ? 'Expected from' : 'From'}<b>${gbp(from)}</b></span>`,
    }),
  );
  return path;
}

function tradeHubPage(trade) {
  const path = `/${trade.slug}/`;
  const from = fromPrice(trade, null);
  const soon = isSoon(null, trade);
  const crumbs = breadcrumbs([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services/' },
    { name: trade.name, path },
  ]);
  const faqs = commonFaqs(trade, null);
  const longTitle = `${trade.name} near you from ${gbp(from)} | ${cap(priceWord(trade))} prices | Fixmet`;
  const title = soon
    ? `${trade.name}: expected prices (coming soon) | Fixmet`
    : longTitle.length <= 60 ? longTitle : `${trade.name} near you from ${gbp(from)} | Fixmet`;
  const description = soon
    ? `Fixmet isn't taking ${trade.service} bookings yet (coming soon in all UK areas). See expected prices for ${who(trade)} jobs from ${gbp(from)}.`
    : `Book ${an(who(trade))} near you at a ${priceWord(trade)} price from ${gbp(from)}. Get a price from your photos in about a minute and pay only when the job is done.`;
  const openTowns = soon ? [] : towns.filter((t) => !isSoon(t, trade));
  const soonTowns = towns.filter((t) => isSoon(t, trade));
  const body = `
<section class="hero">
  <div class="wrap">
    ${crumbs.html}
    <div class="hero-grid">
      <div class="hero-copy">
        <span class="pill"><span class="dot">${icon(soon ? 'clock' : trade.slug, 14)}</span>${soon ? `${esc(trade.name)} · coming soon` : esc(trade.name)}</span>
        <h1>${soon ? `${esc(trade.name)}: <span class="accent">coming soon</span>` : `Book ${esc(an(who(trade)))} at a <span class="accent">${priceWord(trade)} price</span>`}</h1>
        <p class="lead">${soon ? `${esc(trade.intro)} Fixmet isn't taking ${esc(trade.service)} bookings yet. See what jobs are expected to cost across UK towns.` : `${esc(trade.intro)} Get a ${priceWord(trade)} price from your photos in about a minute.`}</p>
        <div data-hero-cta>${soon ? soonCta(trade, null) : finder({ trade, heading: `Find ${an(who(trade))}` })}</div>
        <p class="from">${soon ? 'Expected from' : 'From'} <strong>${gbp(from)}</strong><small>${trade.guidePrice ? 'guide price' : ['outside London', plusParts(trade)].filter(Boolean).join(', ')}</small></p>
      </div>
      ${heroVisual(trade, null)}
    </div>
  </div>
</section>
${soon ? '' : trustBar(trade)}
<section class="section" id="areas" aria-labelledby="towns-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Areas</span><h2 id="towns-h">${esc(cap(trade.plural))} by town</h2><p class="lead">${soon ? `${esc(cap(trade.service))} is coming soon across our UK cities and towns.` : 'Choose your town to see local prices and the areas covered.'}</p></div>
    ${openTowns.length ? `<div class="tiles">${openTowns.map((t) => townTile(t, trade)).join('')}</div>` : ''}
    <h3 style="margin:${openTowns.length ? '32px' : '0'} 0 16px">Coming soon</h3>
    <ul class="chips">${soonTowns.map((t) => `<li><a href="/${trade.slug}/${t.slug}/">${esc(trade.name)} in ${esc(t.name)}</a></li>`).join('')}</ul>
    ${(() => {
      const jobs = jobPages.filter((j) => j.trade === trade.slug);
      const em = emergencies.find((e) => e.trade === trade.slug);
      const guides = posts.filter((p) => p.trade === trade.slug);
      if (!jobs.length && !em && !guides.length) return '';
      return `<div class="links-grid" style="margin-top:40px">
      ${jobs.length || em ? `<div class="card"${reveal()}><h3>Popular jobs</h3><ul class="chips">${openTowns.map((t) => t.slug).flatMap((c) => jobs.filter((j) => jobTowns(j).includes(c)).map((j) => `<li><a href="/${trade.slug}/${c}/${j.slug}/">${esc(j.name)} in ${esc(townBySlug[c].name)}</a></li>`)).join('')}${em ? em.towns.map((c) => `<li><a href="/${em.slug}/${c}/">${icon('bolt', 15)}Emergency ${esc(who(trade))} in ${esc(townBySlug[c].name)}</a></li>`).join('') : ''}</ul></div>` : ''}
      ${guides.length ? `<div class="card"${reveal(1)}><h3>Guides</h3><ul class="chips">${guides.map((g) => `<li><a href="/blog/${g.slug}/">${esc(withYear(g.title))}</a></li>`).join('')}</ul></div>` : ''}
    </div>`;
    })()}
  </div>
</section>
<section class="section section--tint" id="prices" aria-labelledby="prices-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Prices · checked ${GUIDES_MONTH}</span><h2 id="prices-h">${esc(trade.name)} prices</h2><p class="lead">What most people pay outside London and Cardiff. Choose your town for local prices.</p></div>
    <div class="price-layout">${priceTable(trade, null, 'price-table')}${breakdown(trade, null)}</div>
    ${guideDetails(trade)}
  </div>
</section>
${howItWorks(trade)}
${requestForm(trade, null)}
${whySection(trade)}
${faqSection(faqs, `${trade.name}: your questions`)}`;
  write(
    `${trade.slug}/index.html`,
    layout({
      trade,
      title,
      description,
      path,
      body,
      graph: [
        webPageLd({ path, title, description, breadcrumb: crumbs.ld }),
        crumbs.ld,
        itemListLd(`${trade.name} by town`, towns.map((t) => ({ name: `${trade.name} in ${t.name}`, path: `/${trade.slug}/${t.slug}/` }))),
        faqLd(faqs),
      ],
      mobileCta: soon ? '' : `<span class="mobile-cta-price">From<b>${gbp(from)}</b></span>`,
    }),
  );
  return path;
}

function townHubPage(town) {
  const path = `/areas/${town.slug}/`;
  const parent = townBySlug[town.parent];
  const crumbs = breadcrumbs([
    { name: 'Home', path: '/' },
    { name: 'Areas', path: '/areas/' },
    ...(parent ? [{ name: parent.name, path: `/areas/${parent.slug}/` }] : []),
    { name: town.name, path },
  ]);
  const soon = isSoon(town);
  const partialTrades = town.liveTrades ? trades.filter((t) => town.liveTrades.includes(t.slug)) : null;
  const partialServices = partialTrades ? partialTrades.map((t) => t.service).join(' and ') : '';
  const partialPlurals = partialTrades ? partialTrades.map((t) => t.plural).join(' and ') : '';
  // Boroughs and districts only list fixed-price trades.
  const hasGuidePrices = (partialTrades ?? tradesIn(town)).some((t) => t.guidePrice);
  const title = soon
    ? `Tradespeople in ${town.name}: expected prices (coming soon) | Fixmet`
    : partialTrades
      ? `${cap(partialPlurals)} in ${town.name} | Fixed prices | Fixmet`
      : [
          `Tradespeople in ${town.name} ${hasGuidePrices ? '| Clear prices' : 'at fixed prices'} | Fixmet`,
          `Tradespeople in ${town.name} | Fixmet`,
        ].find((t) => t.length <= 60) ?? `${town.name} tradespeople | Fixmet`;
  const description = soon
    ? `Fixmet is coming to ${town.name} but isn't taking bookings there yet. See expected prices for plumbers, electricians, cleaners, handymen and more.`
    : partialTrades
      ? `Book ${partialPlurals} in ${town.name} at a fixed price from your photos and pay when the job is done. Other trades are coming soon.`
      : [
          `Plumbers, electricians, cleaners, handymen and more in ${town.name}. Get a ${hasGuidePrices ? '' : 'fixed '}price from your photos in about a minute and pay when the job is done.`,
          `Plumbers, electricians, cleaners and more in ${town.name}. Get a ${hasGuidePrices ? '' : 'fixed '}price from your photos and pay when the job is done.`,
        ].find((d) => d.length <= 155) ?? `Tradespeople in ${town.name}. Pay when the job is done.`;
  const nearby = (town.near ?? []).map((s) => townBySlug[s]).filter((t) => t && (soon || t.live));
  const guide = areaGuide(town);
  // A borough's advice for each of its trades, and their questions.
  const tradeGuides = parent ? tradesIn(town).map((t) => ({ trade: t, ...localGuide(t, town) })).filter((g) => g.heading) : [];
  const faqs = [...(guide?.faqs ?? []), ...tradeGuides.flatMap((g) => g.faqs)];
  const body = `
${simpleHero({
  crumbs,
  eyebrow: soon ? `${esc(town.region)} · coming soon` : partialTrades ? `${esc(town.region)} · ${esc(partialServices)} live now` : town.partOf ? `Live now · part of our ${esc(town.partOf)} service` : esc(town.region),
  h1: partialTrades ? `${esc(cap(partialServices))} in <span class="accent">${esc(town.name)}</span>` : `Home services in <span class="accent">${esc(town.name)}</span>`,
  lead: soon
    ? `Fixmet is coming to ${esc(town.areas.slice(0, 4).join(', '))} and the rest of ${esc(town.name)}, but isn't taking bookings here yet. Until we open, see what each service is expected to cost.`
    : partialTrades
      ? `Fixmet is open for ${esc(partialServices)} across ${esc(town.areas.slice(0, 4).join(', '))} and the rest of ${esc(town.name)}. Get a fixed price from your photos in about a minute. Other trades are coming soon.`
      : parent && townLocal[town.slug] ? `${esc(townLocal[town.slug].lead)} Get a fixed price from your photos in about a minute.`
      : `Local tradespeople across ${esc(town.areas.slice(0, 4).join(', '))} and the rest of ${esc(town.name)}. ${hasGuidePrices ? 'Get a price from your photos in about a minute. Most jobs have a fixed price; roofing and building prices are guides, confirmed on site.' : 'A fixed price from your photos in about a minute.'}`,
  extra: soon
    ? soonCta(null, town)
    : `<div data-hero-cta>${finder({ town, heading: `Find a tradesperson in ${town.name}` })}</div>`,
})}
${soon ? '' : trustBar()}
<section class="section" id="services" aria-labelledby="svc-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">${soon ? 'Coming soon' : `Services in ${esc(town.name)}`}</span><h2 id="svc-h">${soon ? `Expected prices in ${esc(town.name)}` : 'What do you need done?'}</h2></div>
    ${town.note ? `<p class="lead" style="margin-bottom:24px">${esc(town.note)}</p>` : ''}
    <div class="tiles">${tradesIn(town).map((t) => tradeTile(t, town)).join('')}</div>
    ${town.trades ? `<p class="note">Need another trade? See <a href="/areas/${esc(town.parent)}/">all services in ${esc(townBySlug[town.parent].name)}</a>, at the same ${esc(townBySlug[town.parent].name)} prices.</p>` : ''}
    ${!soon && !town.parent ? (() => {
      const cityJobs = jobPages.filter((j) => jobTowns(j).includes(town.slug));
      const cityEm = emergencies.filter((e) => e.towns.includes(town.slug));
      if (!cityJobs.length && !cityEm.length) return '';
      return `<h3 style="margin:40px 0 16px">Popular jobs in ${esc(town.name)}</h3><ul class="chips">${cityEm.map((e) => `<li><a href="/${e.slug}/${town.slug}/">${icon('bolt', 15)}Emergency ${esc(who(trades.find((t) => t.slug === e.trade)))}</a></li>`).join('')}${cityJobs.map((j) => `<li><a href="/${j.trade}/${town.slug}/${j.slug}/">${esc(j.name)}</a></li>`).join('')}</ul>`;
    })() : ''}
    ${boroughsOf(town).length ? `<h3 style="margin:40px 0 16px">${esc(town.name)} ${partsWord(town)}s</h3><ul class="chips">${boroughsOf(town).map((b) => `<li><a href="/areas/${b.slug}/">${icon('pin', 15)}${esc(b.name)}</a></li>`).join('')}</ul>` : ''}
    <div class="links-grid" style="margin-top:40px">
      ${homesCard(town) || `<div class="card"${reveal()}><h3>Neighbourhoods and postcodes</h3><ul class="chips">${town.areas.map((a) => `<li><span>${esc(a)}</span></li>`).join('')}${town.districts.map((d) => `<li><span>${esc(d)}</span></li>`).join('')}</ul></div>`}
      <div class="card"${reveal(1)}><h3>Nearby areas</h3><ul class="chips">${nearby.map((t) => `<li><a href="/areas/${t.slug}/">${icon('pin', 15)}${esc(t.name)}${isSoon(t) ? ' (soon)' : ''}</a></li>`).join('')}<li><a href="/areas/">All areas</a></li></ul></div>
    </div>
  </div>
</section>
${guide ? `<section class="section section--tint" id="local" aria-labelledby="local-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Local advice</span><h2 id="local-h">${esc(guide.heading)}</h2></div>
    <div class="links-grid">
      <div class="card"${reveal()}>${guide.text.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="panel"${reveal(1)}>
        <div class="panel-head"><h3>Example prices in ${esc(town.name)}</h3></div>
        <table class="prices">
          <caption class="sr-only">Example job prices in ${esc(town.name)}</caption>
          <thead><tr><th scope="col">Job</th><th scope="col">Usual price</th></tr></thead>
          <tbody>${guide.jobs.map((j) => `<tr><td><a href="${j.path}">${esc(j.name)}</a>${j.trade.guidePrice ? ' <small class="unit">guide price</small>' : ''}</td><td>${j.range}</td></tr>`).join('')}</tbody>
        </table>
      </div>
    </div>
    <p class="note">Booking a time, including our minimum charge but not parts. ${instantNote}${hasGuidePrices ? ' Roofing and building prices are guides until the contractor sees the job.' : ''}</p>
  </div>
</section>` : ''}
${tradeGuides.length ? `<section class="section" id="trades" aria-labelledby="trades-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Advice by trade</span><h2 id="trades-h">${esc(cap(listAnd(tradeGuides.map((g) => g.trade.plural))))} in ${esc(town.name)}</h2></div>
    <div class="links-grid area-trades">
      ${tradeGuides.map((g, i) => `<div class="card" id="${g.trade.slug}"${reveal(i % 2)}>
        <h3>${esc(g.heading)}</h3>
        ${g.text.map((p) => `<p>${esc(p)}</p>`).join('')}
        <h4>Before you book</h4>
        <ul class="ticks ticks--list">${g.tips.map((x) => `<li>${icon('check', 18)}<span>${esc(x)}</span></li>`).join('')}</ul>
        <p class="area-trades__link"><a href="${tradeHref(g.trade, town)}">${esc(g.trade.name)} prices in ${esc(parent.name)}</a>, from ${gbp(fromPrice(g.trade, town))}</p>
      </div>`).join('\n      ')}
    </div>
  </div>
</section>` : ''}
${soon ? '' : knowHowSection(town, null)}
${town.parent ? `${boroughBookingStrip(town)}\n${requestForm(null, town)}` : `${howItWorks(null, town)}\n${requestForm(null, town)}\n${whySection(null, town)}`}
${faqs.length ? faqSection(faqs, `${partialTrades ? cap(partialServices) : 'Home services'} in ${town.name}: your questions`) : ''}`;
  write(
    `areas/${town.slug}/index.html`,
    layout({
      town,
      title,
      description,
      path,
      body,
      graph: [
        webPageLd({ path, title, description, breadcrumb: crumbs.ld }),
        crumbs.ld,
        itemListLd(`${soon ? 'Services coming to' : 'Services in'} ${town.name}`, (partialTrades ?? tradesIn(town)).map((t) => ({ name: `${t.name} in ${(parent ?? town).name}`, path: tradeHref(t, town) }))),
        ...(faqs.length ? [faqLd(faqs)] : []),
      ],
    }),
  );
  return path;
}

function emergencyPage(e, town) {
  const trade = trades.find((t) => t.slug === e.trade);
  const person = who(trade);
  const path = `/${e.slug}/${town.slug}/`;
  const from = fromPrice(trade, town);
  const instantFrom = round((from * instantPctFor(trade, town)) / 100);
  const callout = calloutFor(trade, town);
  const t = priceGuides.timePricing;
  const jobs = e.jobKeys.map((k) => trade.guideData.jobs.find((j) => j.key === k)).filter(Boolean);
  const crumbs = breadcrumbs([
    { name: 'Home', path: '/' },
    { name: trade.name, path: `/${trade.slug}/` },
    { name: town.name, path: `/${trade.slug}/${town.slug}/` },
    { name: 'Emergency', path },
  ]);
  const title = [
    `Emergency ${person} ${town.name} | Book a Pro from ${gbp(instantFrom)} | Fixmet`,
    `Emergency ${person} ${town.name} | From ${gbp(instantFrom)} | Fixmet`,
  ].find((x) => x.length <= 60) ?? `Emergency ${person} in ${town.name} | Fixmet`;
  const description = `Need an emergency ${person} in ${town.name}? Choose Instant and we offer your job to ${trade.plural} free nearby. Fixed price first, from ${gbp(instantFrom)}; pay when it's fixed.`;
  // Local advice for this city (e.local[city]), written like job.local.
  const fill = (text) => text.replace(/\{range:([a-z0-9-]+)\}/g, (_, key) => rangeText(trade, key, town));
  const own = e.local?.[town.slug];
  const local = own && { heading: own.heading, text: own.text.map(fill), more: own.more.map((x) => x.map(fill)), faqs: own.faqs.map((qa) => qa.map(fill)) };
  const other = e.towns.filter((s) => s !== town.slug).map((s) => townBySlug[s]);
  const faqs = [
    [
      `How quickly can an emergency ${person} come in ${town.name}?`,
      `Choose Instant in the Fixmet app and the job goes straight to the nearest ${trade.plural} who are online. You see when one accepts and can follow them on the map. How soon they arrive depends on who is free nearby, so the app shows it rather than us promising a time.`,
    ],
    [
      `How much does an emergency ${person} cost in ${town.name}?`,
      `Instant jobs start from ${gbp(instantFrom)} in ${town.name}, plus parts. That's ${instantExtraFor(trade, town)}% more than booking a time. You see the exact fixed price in the app before anyone is sent, worked out from photos of the problem.`,
    ],
    [
      'Is there a call-out fee?',
      `The ${gbp(callout)} call-out is already part of the price you see. There is no extra fee on top, and you only pay when the job is done.`,
    ],
    [
      `Can I get ${an(person)} at night or on a Sunday?`,
      `Yes, if ${an(person)} is online. Evenings (18:00 to 22:00) cost ${t.evening - 100}% more, Sundays ${t.sunday - 100}% more, and nights (22:00 to 08:00) and bank holidays ${t.night - 100}% more. The app shows the price for the time before you book.`,
    ],
    ...(e.trade === 'plumber'
      ? [['Do you fix boilers or gas leaks?', 'No. Gas work must be done by a Gas Safe registered engineer, and Fixmet doesn\'t offer it. If you smell gas, call the National Gas Emergency Service on 0800 111 999.']]
      : [['Are your electricians qualified?', 'Fixmet checks each electrician\'s documents and approves their account before they can take jobs. For work that must be certified, you can also look them up on the website of their scheme, such as NICEIC or NAPIT, and ask to see their insurance.']]),
    ...(local?.faqs ?? []),
  ];
  const service = {
    '@type': 'Service',
    '@id': `${url(path)}#service`,
    name: `Emergency ${person} in ${town.name}`,
    serviceType: `Emergency ${trade.service}`,
    description,
    url: url(path),
    provider: { '@id': organization['@id'] },
    areaServed: { '@type': 'City', name: town.name, containedInPlace: { '@type': 'AdministrativeArea', name: town.region } },
    offers: { '@type': 'Offer', priceCurrency: 'GBP', price: instantFrom },
  };
  const subAreas = boroughsOf(town, trade);
  const body = `
<section class="hero">
  <div class="wrap">
    ${crumbs.html}
    <div class="hero-grid">
      <div class="hero-copy">
        <span class="pill"><span class="dot">${icon('bolt', 14)}</span>Instant jobs in ${esc(town.name)}</span>
        <h1>Emergency ${esc(person)} in <span class="accent">${esc(town.name)}</span></h1>
        <p class="lead">Got ${esc(e.problems)}? Choose Instant in the Fixmet app and the job goes straight to the nearest available ${esc(person)}. You see a fixed price first, and pay only when it's fixed.</p>
        <p class="from">Instant from <strong>${gbp(instantFrom)}</strong><small>${town.london ? 'London price, ' : ''}plus parts</small></p>
        <div class="cta-row" data-hero-cta>${storeButtons()}</div>
        <ul class="ticks"><li>${icon('check', 18)}See ratings and any reviews</li><li>${icon('check', 18)}Follow them on the map</li><li>${icon('check', 18)}Pay when it's fixed</li></ul>
      </div>
      ${mockCard(trade, town, jobs[0], { instant: true })}
    </div>
  </div>
</section>

${trustBar(trade)}

<section class="section" id="now" aria-labelledby="now-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Right now</span><h2 id="now-h">What to do while you wait</h2></div>
    <ol class="emergency-steps">${e.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
    <p class="callout">${icon('clock', 20)}<span>${esc(e.notCovered)}</span></p>
  </div>
</section>

<section class="section section--tint" id="prices" aria-labelledby="prices-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Prices · checked ${GUIDES_MONTH}</span><h2 id="prices-h">Emergency ${esc(person)} prices in ${esc(town.name)}</h2><p class="lead">Typical prices for urgent jobs${town.london ? ', at London rates' : ''}. Instant jobs cost up to ${instantExtraFor(trade, town)}% more than booking a time. Your exact price is fixed from your photos before anyone is sent.</p></div>
    <div class="panel"${reveal()}>
      <table class="prices">
        <caption class="sr-only">Emergency ${esc(person)} prices in ${esc(town.name)}</caption>
        <thead><tr><th scope="col">Job</th><th scope="col">Booked for a time</th><th scope="col">Instant</th></tr></thead>
        <tbody>${jobs.map((job) => { const booked = Math.max(jobRange(trade, job, town).typical, from); return `<tr><td>${esc(job.name)}</td><td>${gbp(booked)}</td><td>${gbp(instantPrice(trade, job, town, booked))}</td></tr>`; }).join('')}</tbody>
      </table>
    </div>
    <p class="note">Typical prices on weekdays and Saturdays, 08:00 to 18:00, plus parts. Evenings cost ${t.evening - 100}% more, Sundays ${t.sunday - 100}% and nights and bank holidays ${t.night - 100}%. See every <a href="/${trade.slug}/${town.slug}/">${esc(trade.service)} price in ${esc(town.name)}</a>${e.trade === 'plumber' ? ', or read our <a href="/blog/emergency-plumber-vs-booking-ahead/">emergency plumber vs booking ahead price guide</a>' : ''}.</p>
  </div>
</section>

${local ? `<section class="section" id="local" aria-labelledby="local-h">
  <div class="wrap prose-wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Local advice</span><h2 id="local-h">${esc(local.heading)}</h2></div>
    <div class="prose local-prose">${local.text.map((x) => `<p>${esc(x)}</p>`).join('')}${local.more.map(([h, html]) => `<h3>${esc(h)}</h3>${html}`).join('')}</div>
  </div>
</section>
` : ''}${knowHowSection(town, trade, false)}
${howItWorks(trade)}
${faqSection(faqs, `Emergency ${person} in ${town.name}: your questions`)}

<section class="section" id="areas" aria-labelledby="areas-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Areas covered</span><h2 id="areas-h">Emergency ${esc(trade.plural)} across ${esc(town.name)}</h2></div>
    <ul class="chips">${town.areas.map((a) => `<li><span>${esc(a)}</span></li>`).join('')}${town.districts.map((d) => `<li><span>${esc(d)}</span></li>`).join('')}</ul>
    ${subAreas.length ? `<h3 style="margin:32px 0 16px">${esc(cap(trade.plural))} by ${partsWord(town)}</h3><ul class="chips">${subAreas.map((b) => `<li><a href="/areas/${b.slug}/#${trade.slug}">${icon('pin', 15)}${esc(trade.name)} in ${esc(b.name)}</a></li>`).join('')}</ul>` : ''}
    <h3 style="margin:32px 0 16px">Not an emergency?</h3>
    <ul class="chips"><li><a href="/${trade.slug}/${town.slug}/">${esc(trade.name)} in ${esc(town.name)}: book a time</a></li>${other.map((o) => `<li><a href="/${e.slug}/${o.slug}/">${icon('pin', 15)}Emergency ${esc(person)} in ${esc(o.name)}</a></li>`).join('')}</ul>
  </div>
</section>`;
  write(
    `${e.slug}/${town.slug}/index.html`,
    layout({
      trade,
      title,
      description,
      path,
      body,
      graph: [webPageLd({ path, title, description, breadcrumb: crumbs.ld }), crumbs.ld, service, faqLd(faqs)],
      mobileCta: `<span class="mobile-cta-price">Instant from<b>${gbp(instantFrom)}</b></span>`,
    }),
  );
  return path;
}

function jobPage(job, trade, town) {
  const path = `/${trade.slug}/${town.slug}/${job.slug}/`;
  const jobs = job.jobKeys.map((k) => trade.guideData.jobs.find((j) => j.key === k)).filter(Boolean);
  if (!jobs.length) throw new Error(`No price-guide jobs for ${job.slug}`);
  const ranges = jobs.map((j) => ({ job: j, r: jobRange(trade, j, town) }));
  // The app prices from the rate card (minimum: call-out + first hour) and
  // keeps the price inside the job's range, so the lowest real price is the
  // minimum held inside the range.
  const minFor = (r) => Math.min(Math.max(r.low, fromPrice(trade, town)), r.high);
  const parts = job.noParts ? '' : plusParts(trade);
  const from = minFor(ranges[0].r);
  const typical = Math.max(ranges[0].r.typical, from);
  // Per-metre prices show in the table, but aren't a whole-job price.
  const whole = ranges.filter((x) => !x.job.unit);
  const instant = (n, j = job) => instantPrice(trade, j, town, n);
  const t = priceGuides.timePricing;
  const emergency = emergencyFor(trade, town);
  const siblings = jobPages.filter((j) => j.trade === trade.slug && j.slug !== job.slug && jobTowns(j).includes(town.slug));
  // Local advice for this job in this city (job.local[city]), with {range:key}
  // filled from the price guide, plus a link to the city's price guide post.
  const fillRange = (text) => text.replace(/\{range:([a-z0-9-]+)\}/g, (_, key) => rangeText(trade, key, town));
  const addOns = jobAddOns(job, trade, town);
  const jobLocal = job.local?.[town.slug] && { heading: job.local[town.slug].heading, text: job.local[town.slug].text.map(fillRange), more: (job.local[town.slug].more ?? []).map((x) => x.map(fillRange)), faqs: (job.local[town.slug].faqs ?? []).map((qa) => qa.map(fillRange)) };
  const costGuide = posts.find((p) => p.slug === `${trade.slug}-cost-${town.slug}`) ?? (cityOf(town) ? posts.find((p) => p.slug === `${trade.slug}-cost-${cityOf(town)}`) : undefined);
  const jobGuides = (job.guides ?? []).map((slug) => {
    const g = posts.find((p) => p.slug === slug);
    if (!g) throw new Error(`Unknown guide ${slug} on job ${job.slug}`);
    return g;
  });
  const crumbs = breadcrumbs([
    { name: 'Home', path: '/' },
    { name: trade.name, path: `/${trade.slug}/` },
    { name: town.name, path: `/${trade.slug}/${town.slug}/` },
    { name: job.name, path },
  ]);
  const fixedOrGuide = trade.guidePrice ? 'a guide price' : 'a fixed price';
  const own = job.local?.[town.slug] ?? {};
  const fillOwn = (text) => fillRange(text).replace('{from}', gbp(from));
  if (own.title && (fillOwn(own.title).length > 60 || fillOwn(own.description).length > 160)) throw new Error(`Title or description too long: ${path}`);
  const title = own.title ? fillOwn(own.title) : [
    ...(job.titleName ? [`${job.titleName} in ${town.name} | From ${gbp(from)} | Fixmet`, `${job.titleName} ${town.name} | From ${gbp(from)} | Fixmet`, `${job.titleName} ${town.name} | From ${gbp(from)}`] : []),
    `${job.name} in ${town.name} | From ${gbp(from)} | Fixmet`,
    `${job.name} ${town.name} | From ${gbp(from)} | Fixmet`,
    `${job.short ?? job.name} in ${town.name} | From ${gbp(from)} | Fixmet`,
    `${job.name} in ${town.name} | Fixmet`,
  ].find((x) => x.length <= 60) ?? `${job.name} | Fixmet`;
  const description = own.description ? fillOwn(own.description) : [
    `${job.name} in ${town.name} from ${gbp(from)}, typically ${gbp(typical)}. A local ${who(trade)}, ${fixedOrGuide} from your photos in about a minute, and you pay when it's done.`,
    `${job.name} in ${town.name} from ${gbp(from)}, typically ${gbp(typical)}. ${cap(fixedOrGuide)} from your photos in about a minute; pay when it's done.`,
  ].find((d) => d.length <= 160) ?? `${job.name} in ${town.name} from ${gbp(from)}. Pay when it's done.`;
  const [costQuestion, costAnswer] = jobCostFaq(job, trade, town);
  const localCost = jobLocal?.faqs.find(([x]) => x === costQuestion);
  const faqs = [
    // A city's own answer to the cost question replaces the general one.
    ...(localCost ? [localCost] : [[costQuestion, costAnswer]]),
    [
      'Can someone come today?',
      `Yes, if one is free nearby. Choose Instant and the job goes to the nearest available ${who(trade)}. ${instantSentence(trade, town).replace(/^i/, 'I')}. Or book a time from 2 hours ahead.`,
    ],
    ...addOns.map(addOnFaq),
    ...job.faqs,
    ...(jobLocal?.faqs ?? []).filter((x) => x !== localCost),
  ];
  const service = {
    '@type': 'Service',
    '@id': `${url(path)}#service`,
    name: `${job.name} in ${town.name}`,
    serviceType: job.name,
    description,
    url: url(path),
    provider: { '@id': organization['@id'] },
    areaServed: { '@type': 'City', name: town.name, containedInPlace: { '@type': 'AdministrativeArea', name: town.region } },
    offers: { '@type': 'AggregateOffer', priceCurrency: 'GBP', lowPrice: Math.min(...whole.map((x) => minFor(x.r))), highPrice: Math.max(...whole.map((x) => x.r.high)), offerCount: whole.length },
  };
  const list = (items) => `<ul class="ticks">${items.map((x) => `<li>${icon('check', 18)}${esc(x)}</li>`).join('')}</ul>`;
  const areaChips = boroughsOf(town, trade);
  const hasInstantExtra = instantExtraFor(trade, town) > 0;
  const body = `
<section class="hero">
  <div class="wrap">
    ${crumbs.html}
    <div class="hero-grid">
      <div class="hero-copy">
        <span class="pill"><span class="dot">${icon(trade.slug, 14)}</span>${esc(cap(trade.plural))} in ${esc(town.name)}</span>
        <h1>${esc(job.name)} in <span class="accent">${esc(town.name)}</span></h1>
        <p class="lead">${esc(job.what)} Send a few photos, get ${fixedOrGuide} in about a minute, then book a local ${esc(who(trade))} for a time that suits you, or today if one is free nearby.</p>
        <p class="from">From <strong>${gbp(from)}</strong><small>typically ${gbp(typical)}${parts ? `, ${parts}` : ''}</small></p>
        <div class="cta-row" data-hero-cta>${storeButtons()}</div>
      </div>
      ${mockCard(trade, town, jobs[0])}
    </div>
  </div>
</section>

${trustBar(trade)}

<section class="section" id="prices" aria-labelledby="prices-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Prices · checked ${GUIDES_MONTH}</span><h2 id="prices-h">${esc(job.name)} prices in ${esc(town.name)}</h2><p class="lead">What local firms charge${town.london ? ', at London rates' : ''}. Fixmet's minimum for a booked ${esc(who(trade))} is ${gbp(fromPrice(trade, town))} (${minimumCovers(trade)}); ${trade.guidePrice ? 'your guide price sits inside these ranges and is confirmed on site.' : 'your price sits inside these ranges and is fixed before you book.'}</p></div>
    <div class="panel"${reveal()}>
      <table class="prices${hasInstantExtra ? ' prices--job' : ''}">
        <caption class="sr-only">${esc(job.name)} prices in ${esc(town.name)}</caption>
        <thead><tr><th scope="col">Job</th><th scope="col">Price range</th><th scope="col">Typical</th>${hasInstantExtra ? '<th scope="col">Instant</th>' : ''}</tr></thead>
        <tbody>${ranges.map(({ job: j, r }) => {
          const lo = rangeLow(trade, j, town, r);
          const unit = j.unit ? ` <small class="unit">${esc(j.unit)}</small>` : '';
          return `<tr><td>${esc(j.name)}${unit}</td><td>${lo === r.high ? gbp(lo) : `${gbp(lo)}–${gbp(r.high)}`}</td><td>${gbp(r.typical)}</td>${hasInstantExtra ? `<td>${gbp(instant(r.typical, j))}</td>` : ''}</tr>`;
        }).join('')}</tbody>
      </table>
    </div>
    <p class="note">${trade.guideData.timePricingGroup === 'emergency' ? `Prices for weekdays and Saturdays, 08:00 to 18:00. Evenings cost ${t.evening - 100}% more, Sundays ${t.sunday - 100}%, and nights and bank holidays ${t.night - 100}%.` : `Evenings and weekends are the normal price; nights and bank holidays cost ${t.plannedNight - 100}% more.`} ${parts ? 'Parts and materials are added at trade prices.' : job.noParts ? 'Repairs found during the test are priced separately.' : 'Cleaners bring their own products; anything special is added to the price before you book.'} There's no booking fee.</p>
  </div>
</section>

<section class="section section--tint" id="details" aria-labelledby="details-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">The job</span><h2 id="details-h">What to expect</h2></div>
    <div class="guide-grid">
      <div class="card"${reveal()}><h3>What's included</h3>${list(job.included)}<p class="note">${esc(job.time)}</p></div>
      <div class="card"${reveal(1)}><h3>What changes the price</h3>${list(job.factors)}</div>
      <div class="card"${reveal(2)}><h3>Before you book</h3>${list(job.tryFirst)}</div>
    </div>
    ${addOns.map((a) => `<p class="callout">${icon('tag', 20)}<span>Add-on: ${esc(addOnWhat(a))}, <strong>+${gbp(a.cost)}</strong>. Ask for it when you book.</span></p>`).join('')}
    ${emergency ? `<p class="callout">${icon('bolt', 20)}<span>Urgent? See <a href="/${emergency.slug}/${town.slug}/">emergency ${esc(who(trade))}s in ${esc(town.name)}</a>.</span></p>` : ''}
    ${jobGuides.length ? `<p class="callout">${icon('tag', 20)}<span>Read first: ${jobGuides.map((g) => `<a href="/blog/${g.slug}/">${esc(withYear(g.title))}</a>`).join(' · ')}</span></p>` : ''}
  </div>
</section>
${jobLocal ? `<section class="section" id="local" aria-labelledby="local-h">
  <div class="wrap prose-wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Local advice</span><h2 id="local-h">${esc(jobLocal.heading)}</h2></div>
    ${jobLocal.more.length ? `<div class="prose local-prose">` : ''}${jobLocal.text.map((x) => `<p>${esc(x)}</p>`).join('')}
    ${jobLocal.more.length ? `${jobLocal.more.map(([h, html]) => `<h3>${esc(h)}</h3>${html}`).join('')}</div>` : ''}
    ${costGuide ? `<p class="callout">${icon('tag', 20)}<span>Price guide: <a href="/blog/${costGuide.slug}/">${esc(withYear(costGuide.title))}</a>.</span></p>` : ''}
  </div>
</section>` : ''}
${knowHowSection(town, trade, false)}
${howItWorks(trade)}
${faqSection(faqs, `${job.name} in ${town.name}: your questions`)}

<section class="section" id="more" aria-labelledby="more-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">More</span><h2 id="more-h">${siblings.length ? `Other ${esc(serviceJobs(trade))}` : `More ${esc(trade.service)}`} in ${esc(town.name)}</h2></div>
    <ul class="chips">${siblings.map((j) => `<li><a href="/${trade.slug}/${town.slug}/${j.slug}/">${esc(j.name)}</a></li>`).join('')}<li><a href="/${trade.slug}/${town.slug}/">All ${esc(trade.service)} prices in ${esc(town.name)}</a></li><li><a href="/areas/${town.slug}/">All services in ${esc(town.name)}</a></li></ul>
    ${jobTowns(job).filter((s) => s !== town.slug).length ? `<h3 style="margin:32px 0 16px">${esc(job.name)} in other cities</h3><ul class="chips">${jobTowns(job).filter((s) => s !== town.slug).map((s) => `<li><a href="/${trade.slug}/${s}/${job.slug}/">${icon('pin', 15)}${esc(job.name)} in ${esc(townBySlug[s].name)}</a></li>`).join('')}</ul>` : ''}
    ${areaChips.length ? `<h3 style="margin:32px 0 16px">${esc(cap(trade.plural))} by ${partsWord(town)}</h3><ul class="chips">${areaChips.map((b) => `<li><a href="/areas/${b.slug}/#${trade.slug}">${icon('pin', 15)}${esc(trade.name)} in ${esc(b.name)}</a></li>`).join('')}</ul>` : ''}
  </div>
</section>`;
  write(
    `${trade.slug}/${town.slug}/${job.slug}/index.html`,
    layout({
      trade,
      title,
      description,
      path,
      body,
      graph: [webPageLd({ path, title, description, breadcrumb: crumbs.ld }), crumbs.ld, service, faqLd(faqs)],
      mobileCta: `<span class="mobile-cta-price">From<b>${gbp(from)}</b></span>`,
    }),
  );
  return path;
}

function areasPage() {
  const path = '/areas/';
  const crumbs = breadcrumbs([
    { name: 'Home', path: '/' },
    { name: 'Areas', path },
  ]);
  const title = 'Areas we cover | Local tradespeople and prices | Fixmet';
  const live = liveTowns();
  const soon = towns.filter(isSoon);
  const description = `Fixmet works in ${site.areaLine}. Find your town or postcode to see which trades you can book and what jobs cost there.`;
  const body = `
${simpleHero({
  crumbs,
  eyebrow: `Live in ${live.length}, coming to ${soon.length} more`,
  h1: `Tradespeople <span class="accent">near you</span>`,
  lead: 'Find your town to see local prices for every service, or search by postcode.',
  extra: `<div data-hero-cta>${finder({ heading: 'Find a tradesperson near you' })}</div>`,
})}
<section class="section" aria-labelledby="towns-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Book now</span><h2 id="towns-h">Live now</h2></div>
    <div class="tiles">${live.map((t) => townTile(t)).join('')}</div>
    <h3 style="margin:36px 0 14px">London boroughs</h3>
    <ul class="chips">${boroughs.map((b) => `<li><a href="/areas/${b.slug}/">${icon('pin', 15)}${esc(b.name)}</a></li>`).join('')}</ul>
    <h3 style="margin:28px 0 14px">Cardiff areas</h3>
    <ul class="chips">${cardiffDistricts.map((b) => `<li><a href="/areas/${b.slug}/">${icon('pin', 15)}${esc(b.name)}</a></li>`).join('')}</ul>
    <div class="section-head" style="margin-top:48px"${reveal()}><span class="eyebrow">Coming soon</span><h2>Coming soon</h2><p class="lead">See what jobs are expected to cost before we open. <a href="/contact/">Tell us where you'd like Fixmet next</a>.</p></div>
    <div class="tiles">${soon.map((t) => townTile(t)).join('')}</div>
  </div>
</section>
${howItWorks(null)}`;
  write(
    'areas/index.html',
    layout({
      title,
      description,
      path,
      body,
      graph: [webPageLd({ path, title, description, breadcrumb: crumbs.ld }), crumbs.ld, itemListLd('Areas', towns.map((t) => ({ name: t.name, path: `/areas/${t.slug}/` })))],
    }),
  );
  return path;
}

function servicesPage() {
  const path = '/services/';
  const crumbs = breadcrumbs([
    { name: 'Home', path: '/' },
    { name: 'Services', path },
  ]);
  const title = 'Home services and prices | Plumbers, electricians | Fixmet';
  const description =
    'Plumbing, electrical work, cleaning, handyman jobs and more. Get a price from your photos in about a minute and pay when the job is done.';
  const body = `
${simpleHero({
  crumbs,
  eyebrow: `${trades.length} services, one app`,
  h1: `Home services, <span class="accent">priced from your photos</span>`,
  lead: 'Pick a service, send a few photos and get a price in about a minute. Most jobs have a fixed price. Roofing and building prices are guides, confirmed on site.',
  extra: `<div data-hero-cta>${finder({ heading: 'Find a service' })}</div>`,
})}
${trustBar()}
<section class="section" aria-labelledby="svc-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Services</span><h2 id="svc-h">What do you need done?</h2></div>
    <div class="tiles">${trades.map((t) => tradeTile(t)).join('')}</div>
    <div class="section-head" style="margin-top:72px"${reveal()}><span class="eyebrow">Areas</span><h2>Towns and cities</h2></div>
    <div class="tiles">${towns.map((t) => townTile(t)).join('')}</div>
  </div>
</section>
${howItWorks(null)}
${whySection(null)}`;
  write(
    'services/index.html',
    layout({
      title,
      description,
      path,
      body,
      graph: [webPageLd({ path, title, description, breadcrumb: crumbs.ld }), crumbs.ld, itemListLd('Services', trades.map((t) => ({ name: t.name, path: `/${t.slug}/` })))],
    }),
  );
  return path;
}

// ---------- site pages (home, company, help, legal) ----------

function contractorStoreButtons({ light = false } = {}) {
  const cls = light ? 'store store--light' : 'store';
  return `<a class="${cls}" href="${site.contractorAppStoreUrl}" rel="noopener">${storeGlyph.apple}<span><small>Download on the</small><b>App Store</b></span></a>
      <a class="${cls}" href="${site.contractorPlayStoreUrl}" rel="noopener">${storeGlyph.play}<span><small>Get it on</small><b>Google Play</b></span></a>`;
}

const generalFaqs = [
  ['How does Fixmet work out the price?', `Each trade has a rate card: an hourly rate, a call-out fee and a minimum time. When you send photos and a description, our system estimates the hours and parts, and the rate card turns that into a price. Most jobs have a fixed price; roofing and building prices are guides, confirmed on site. Each price is then checked against a price guide of typical UK prices for the job, so it's never below or above the usual range unless your photos show a clear reason, which you're told. ${instantNote} Prices in each city follow what local firms there charge for each trade.`],
  ['When am I charged?', 'Your card is held when you book and only charged the final price after the job is finished. If the contractor needs to change the price on the day, you have to approve it first.'],
  ['Are the tradespeople checked?', 'Yes. Fixmet checks each contractor\'s documents and approves their account before they can take jobs. The app shows their rating and any reviews before they arrive. You can also ask to see their insurance, and any registration or certificates the job needs.'],
  ['Can someone come today?', 'Choose Instant and we offer your job to available tradespeople near you straight away. Someone can come today if one of them is free and accepts. You can also pick a time that suits you.'],
  ['What if I need to cancel?', 'Cancelling is free until a contractor accepts and for 3 minutes after. After that a small fee applies, most of which goes to the contractor who set off.'],
  ['Do you do gas work?', 'No. By law, work on gas appliances and pipes must be done by a Gas Safe registered engineer, so Fixmet does not offer it.'],
];

function homePage() {
  const path = '/';
  const title = 'Local Plumbers, Electricians & More Near You | Fixmet';
  const description = 'Send a photo, get a price in about a minute and book a local tradesperson: plumbers, electricians, cleaners and more. Pay when it\'s done.';
  const plumber = trades.find((t) => t.slug === 'plumber') ?? trades[0];
  const body = `
<section class="hero hero--home">
  <div class="wrap">
    <div class="hero-grid">
      <div class="hero-copy">
        <span class="pill"><span class="dot">${icon('check', 14)}</span>Local tradespeople in ${esc(site.areaLine)}</span>
        <h1>Local tradespeople for your <span class="accent">home jobs</span></h1>
        <p class="lead">Snap a photo and see your price in about a minute. Most prices are fixed. Book a local pro and pay when it's done.</p>
        <div data-hero-cta>${finder({ heading: 'Find a tradesperson' })}</div>
        <div class="cta-row">${storeButtons()}</div>
      </div>
      ${heroVisual(plumber, null)}
    </div>
  </div>
</section>
${trustBar()}
<section class="section" id="services" aria-labelledby="svc-h">
  <div class="wrap">
    <div class="section-head section-head--row"${reveal()}>
      <div style="display:grid;gap:14px"><span class="eyebrow">Services</span><h2 id="svc-h">What do you need done?</h2><p class="lead">Tap a service to see local prices.</p></div>
      <a class="btn btn--outline btn--sm" href="/services/">All services ${icon('arrow', 16).replace('<svg', '<svg class="i-arrow"')}</a>
    </div>
    <div class="tiles">${trades.map((t) => tradeTile(t)).join('')}</div>
    <p class="note">Roofing prices are a guide until the roofer sees the job.</p>
  </div>
</section>
${howItWorks(null)}
<section class="section section--tint" id="areas" aria-labelledby="areas-h">
  <div class="wrap">
    <div class="section-head section-head--row"${reveal()}>
      <div style="display:grid;gap:14px"><span class="eyebrow">Areas</span><h2 id="areas-h">Tradespeople near you</h2></div>
      <a class="btn btn--outline btn--sm" href="/areas/">All areas ${icon('arrow', 16).replace('<svg', '<svg class="i-arrow"')}</a>
    </div>
    <div class="tiles">${liveTowns().map((t) => townTile(t)).join('')}</div>
    <p class="note">More UK cities are coming soon. <a href="/areas/">See all areas</a>.</p>
    <details class="home-links">
      <summary>Popular services and jobs near you</summary>
      <div class="grid-3" style="margin-top:20px">${liveTowns().map((t) => `<div><h3>Services in ${esc(t.name)}</h3><ul class="chips">${Object.keys(localGuides).map((slug) => trades.find((x) => x.slug === slug)).filter((x) => x && !isSoon(t, x)).map((x) => `<li><a href="/${x.slug}/${t.slug}/">${esc(x.name)} in ${esc(t.name)}</a></li>`).join('')}</ul></div>`).join('')}</div>
      <div class="links-grid" style="margin-top:20px">
        <div><h3>Popular jobs in London</h3><ul class="chips">${jobPages.filter((j) => jobTowns(j).includes('london') && !isSoon(townBySlug.london, trades.find((t) => t.slug === j.trade))).map((j) => `<li><a href="/${j.trade}/london/${j.slug}/">${esc(j.name)}</a></li>`).join('')}</ul></div>
        <div><h3>Popular jobs in Cardiff</h3><ul class="chips">${jobPages.filter((j) => jobTowns(j).includes('cardiff') && !isSoon(townBySlug.cardiff, trades.find((t) => t.slug === j.trade))).map((j) => `<li><a href="/${j.trade}/cardiff/${j.slug}/">${esc(j.name)}</a></li>`).join('')}</ul></div>
        <div><h3>Guides</h3><ul class="chips">${homeGuidePosts().map((p) => `<li><a href="/blog/${p.slug}/">${esc(withYear(p.title))}</a></li>`).join('')}</ul></div>
      </div>
    </details>
  </div>
</section>
<section class="section" id="contractors" aria-labelledby="pro-h">
  <div class="wrap">
    <div class="band band--split"${reveal()}>
      <div style="display:grid;gap:14px">
        <span class="eyebrow eyebrow--light">For tradespeople</span>
        <h2 id="pro-h">Get local jobs sent straight to your phone</h2>
        <p>Go online when you're free, accept the jobs you want and get paid to your bank after each job.</p>
        <div class="cta-row">${contractorStoreButtons({ light: true })}</div>
        <a class="btn btn--outline-light btn--sm" href="/contractors/" style="width:fit-content">How it works for contractors ${icon('arrow', 16).replace('<svg', '<svg class="i-arrow"')}</a>
      </div>
      <ul class="band-list">
        <li>${icon('pin', 20)}<span><b>Jobs near you</b>Offers based on your trade and location</span></li>
        <li>${icon('tag', 20)}<span><b>Pay shown upfront</b>Know what you'll earn before you accept</span></li>
        <li>${icon('card', 20)}<span><b>Paid after every job</b>Straight to your bank through Stripe</span></li>
      </ul>
      <div class="band-mark">${markSvg({ size: 300, variant: 'white', title: '' }).replace('role="img" aria-label=""', 'aria-hidden="true"')}</div>
    </div>
  </div>
</section>
${faqSection(generalFaqs, 'Common questions')}`;
  write('index.html', layout({
    title, description, path, body,
    graph: [webPageLd({ path, title, description, breadcrumb: undefined }), faqLd(generalFaqs), itemListLd('Services', trades.map((t) => ({ name: t.name, path: `/${t.slug}/` })))],
  }));
  return path;
}

function pageHero({ crumbs, eyebrow, h1, lead, extra = '' }) {
  return simpleHero({ crumbs, eyebrow, h1, lead, extra });
}

function howItWorksPage() {
  const path = '/how-it-works/';
  const crumbs = breadcrumbs([{ name: 'Home', path: '/' }, { name: 'How it works', path }]);
  const title = 'How Fixmet works | Book home jobs from a photo';
  const description = 'How Fixmet works: send a photo, get a price in about a minute, book a local tradesperson, track them on the way and pay only when the job is done.';
  const steps = [
    ['camera', 'Show us the job', 'Choose a service, then add a few photos, a voice note or a line of text. Tell us where the job is and whether you need someone now or at a time you pick.'],
    ['tag', 'Get a clear price', 'In about a minute you see a price worked out from typical UK rates for that trade. Most jobs have a fixed price. Roofing and building jobs show a guide price that the contractor confirms on site.'],
    ['card', 'Book, and your card is held', 'Nothing is taken yet. Your card is only held. For instant jobs you agree that work can start straight away.'],
    ['id', 'A local pro accepts', 'We offer your job to tradespeople nearby, closest and best-rated first. You see who is coming, with their rating and any reviews.'],
    ['route', 'Track them and chat', 'Follow them on the map as they travel to you, and message them in the app. If the job turns out different on the day, they must ask you to approve any new price.'],
    ['check', 'Pay when it\'s done', 'When the work is finished you confirm it and your card is charged the final price. Then rate your tradesperson. If something isn\'t right, our 7-day guarantee has you covered.'],
  ];
  const body = `
${pageHero({ crumbs, eyebrow: 'How it works', h1: 'From photo to <span class="accent">fixed</span> in six steps', lead: 'No ringing round, no waiting for quotes and no surprise bills. Here is exactly what happens when you book with Fixmet.', extra: `<div class="cta-row" data-hero-cta>${storeButtons()}</div>` })}
<section class="section" aria-label="Steps">
  <div class="wrap">
    <ol class="timeline">${steps.map(([i, h, p], n) => `<li${reveal(n % 3)}><span class="timeline-n">${n + 1}</span><div class="card"><span class="ico ico--lg">${icon(i, 24)}</span><h2 class="h3">${h}</h2><p>${esc(p)}</p></div></li>`).join('')}</ol>
  </div>
</section>
${whySection(null)}
${faqSection(generalFaqs, 'Questions about booking')}`;
  write('how-it-works/index.html', layout({ title, description, path, body, graph: [webPageLd({ path, title, description, breadcrumb: crumbs.ld }), crumbs.ld, faqLd(generalFaqs), {
    '@type': 'HowTo', name: 'How to book a tradesperson with Fixmet', step: steps.map(([, h, p], n) => ({ '@type': 'HowToStep', position: n + 1, name: h, text: p })),
  }] }));
  return path;
}

function pricingPage() {
  const path = '/pricing/';
  const crumbs = breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Pricing', path }]);
  const title = 'Fixmet pricing: rates, call-out fees and how prices work';
  const description = 'See how Fixmet prices home jobs: hourly rates, call-out fees and minimum times for every trade, plus instant and London prices. No booking fees.';
  const tp = priceGuides.timePricing;
  const body = `
${pageHero({ crumbs, eyebrow: 'Pricing', h1: 'Clear prices, <span class="accent">worked out the same way</span> every time', lead: 'Our system estimates the work from your photos. A rate card for each trade turns that into your price. It also depends on where you live and when you book.', extra: `<div class="cta-row" data-hero-cta>${storeButtons()}</div>` })}
<section class="section" aria-labelledby="rates-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Rate card</span><h2 id="rates-h">Rates for every trade</h2><p class="lead">Outside London, booked for a time that suits you. Parts and materials are added at UK trade prices.</p></div>
    <div class="panel panel--scroll"${reveal()}>
      <table class="prices">
        <caption class="sr-only">Fixmet rate card</caption>
        <thead><tr><th scope="col">Trade</th><th scope="col">Per hour</th><th scope="col">Call-out</th><th scope="col">Minimum</th><th scope="col">Full day</th><th scope="col">From</th></tr></thead>
        <tbody>${trades.map((t) => `<tr><td><a href="/${t.slug}/">${esc(t.name)}</a>${t.guidePrice ? '<span class="tag">Guide price</span>' : ''}${t.soon ? '<span class="soon-tag">Coming soon</span>' : ''}</td><td>${gbp(t.rate)}</td><td>${t.callout ? gbp(t.callout) : 'None'}</td><td>${hours(t.minHours)}</td><td>${gbp(dayPrice(t, null))}</td><td><span class="price-val">${gbp(fromPrice(t, null))}</span></td></tr>`).join('')}</tbody>
      </table>
    </div>
  </div>
</section>
<section class="section section--tint" aria-labelledby="calc-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">The formula</span><h2 id="calc-h">How your price is worked out</h2></div>
    <div class="grid-3">
      <div class="card"${reveal()}><span class="ico ico--lg">${icon('clock', 24)}</span><h3>Time × hourly rate</h3><p>We estimate the hours from your photos and description. You never pay for less than the trade's minimum time.</p></div>
      <div class="card"${reveal(1)}><span class="ico ico--lg">${icon('route', 24)}</span><h3>Plus call-out and parts</h3><p>Some trades add a call-out fee for travel and set-up. Parts are added at UK trade prices.</p></div>
      <div class="card"${reveal(2)}><span class="ico ico--lg">${icon('bolt', 24)}</span><h3>Instant and London</h3><p>${instantNote} London and Cardiff have their own prices for each trade, checked against local firms.</p></div>
    </div>
    <p class="formula" style="margin-top:20px"${reveal()}>${(() => { const t = trades.find((x) => x.guide === 'plumbing'); const london = towns.find((x) => x.slug === 'london'); const base = fromPrice(t, null); return `Example: a leak fixed outside London, booked for a time: ${gbp(t.callout)} call-out + ${hours(t.minHours)} × ${gbp(t.rate)} = <strong>${gbp(base)}</strong>. As an instant job: <strong>${gbp(round((base * instantPctFor(t, null)) / 100))}</strong>. In London, instant: <strong>${gbp(round((fromPrice(t, london) * instantPctFor(t, london)) / 100))}</strong>.`; })()}</p>
    <div class="card" style="margin-top:20px"${reveal()}><h3>${icon('shield', 20)} Checked against a price guide</h3><p>Every price is then checked against a price guide of what UK customers typically pay for that job (for example, fixing a leak: ${(() => { const t = trades.find((x) => x.guide === 'plumbing'); const j = t.guideData.jobs.find((x) => x.key === 'fix-leak'); const r = jobRange(t, j, null); const lo = rangeLow(t, j, null, r); return lo === r.high ? gbp(lo) : `${gbp(lo)}–${gbp(r.high)}`; })()} outside London and Cardiff). Your price never goes below the range, and only goes above it when your photos show a clear reason, such as hidden pipework or an emergency call-out, which the app tells you. Each trade's page shows its full price guide, what's included and what can raise the price.</p></div>
  </div>
</section>
<section class="section" aria-labelledby="pay-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Paying</span><h2 id="pay-h">When and how you pay</h2></div>
    <div class="grid-3">
      <div class="card"${reveal()}><span class="ico ico--lg">${icon('card', 24)}</span><h3>Card held, not charged</h3><p>When you book, the price is held on your card, not charged. If you approve a higher price on the day, we hold the new price on the same card instead (your bank may ask you to confirm). You're only charged when the job is done.</p></div>
      <div class="card"${reveal(1)}><span class="ico ico--lg">${icon('tag', 24)}</span><h3>Changes need your OK</h3><p>If the job is bigger than it looked, the contractor sends you a new price with a reason. Nothing changes unless you approve it.</p></div>
      <div class="card"${reveal(2)}><span class="ico ico--lg">${icon('check', 24)}</span><h3>Charged when it's done</h3><p>You're charged the final price after the job is finished. The rest of the hold is released. There's no booking fee.</p></div>
    </div>
  </div>
</section>
<section class="section" id="extras" aria-labelledby="extras-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Good to know</span><h2 id="extras-h">Out of hours, no-shows and VAT</h2></div>
    <div class="grid-3">
      <div class="card"${reveal()}><span class="ico ico--lg">${icon('clock', 24)}</span><h3>Out-of-hours prices</h3><p>For urgent trades (plumbing, electrical and roofing), evenings (18:00–22:00) add ${tp.evening - 100}%, Sundays ${tp.sunday - 100}%, and nights (22:00–08:00) and bank holidays ${tp.night - 100}%. Planned trades only add ${tp.plannedNight - 100}% on nights and bank holidays, and removals add ${tp.removalsWeekend - 100}% at weekends. These extras don't stack with Instant: you pay whichever is higher.</p></div>
      <div class="card"${reveal(1)}><span class="ico ico--lg">${icon('route', 24)}</span><h3>No-show fee</h3><p>If you're not there when the pro arrives, they wait 10 minutes and may then report a no-show. A no-show fee of 20% of the price applies (at least £10, never more than the price).</p></div>
      <div class="card"${reveal(2)}><span class="ico ico--lg">${icon('tag', 24)}</span><h3>VAT</h3><p>Prices shown are what you pay. There's no VAT added on top at checkout.</p></div>
    </div>
  </div>
</section>
${faqSection([
    ['Why do some trades show a guide price?', 'Roofing and building jobs are hard to judge from photos, so the price is a guide until the contractor sees the job. Any change still needs your approval.'],
    ['Is there a booking fee?', 'No. The price you see includes everything except parts, which are added at UK trade prices and shown in your price.'],
    ['What does cancelling cost?', 'Free until a contractor accepts and for 3 minutes after. After that, 10% of the price (at least £5) until work starts.'],
    ['Do prices change?', 'We review our rates against UK market prices. After you book, your price only changes if you approve a new one.'],
  ], 'Pricing questions')}`;
  write('pricing/index.html', layout({ title, description, path, body, graph: [webPageLd({ path, title, description, breadcrumb: crumbs.ld }), crumbs.ld] }));
  return path;
}

// Sharing picture for a contractor page (scripts/contractor-images.mjs).
const contractorImage = (name, alt) => {
  const path = `/assets/contractors/${name}.jpg`;
  if (!existsSync(join(root, path))) throw new Error(`No sharing picture ${path}: run node scripts/contractor-images.mjs`);
  return { path, alt };
};

function contractorsPage() {
  const path = '/contractors/';
  const crumbs = breadcrumbs([{ name: 'Home', path: '/' }, { name: 'For contractors', path }]);
  const title = 'Join Fixmet as a contractor | Local jobs sent to your phone';
  const description = 'Plumbers, electricians, cleaners, handymen and more: join Fixmet to get local jobs sent to your phone, see the pay upfront and get paid after every job.';
  const faqs = [
    ['What do I need to join?', 'To sign up, you need to upload proof of ID and proof of address. You can also upload a DBS check, public liability insurance and trade certificates, and we may need some of these before you can go online. We must approve your account before you can take jobs. You\'re responsible for having the insurance, registrations and qualifications your work needs.'],
    ['How do jobs reach me?', 'Switch online in the Fixmet Contractors app. When a job near you comes in, you get an offer with the details, photos and your pay. Accept it within the time shown, or let it pass to the next contractor.'],
    ['How much does Fixmet take?', 'New contractors pay 10% on every job until 3 months after their first finished job. After that, Fixmet keeps 20% of the job price, or 10% on Instant jobs. You see exactly what you\'ll earn before you accept.'],
    ['When do I get paid?', 'After the customer confirms the job is done, or 24 hours after you finish if they don\'t respond. Money goes to your bank through Stripe Connect.'],
    ['What if the job is bigger than expected?', 'Send the customer a new price with a reason from the app. If they decline, do the job at the agreed price or cancel without a penalty.'],
    ['Can I choose when I work?', 'Yes. Go online when you want work, and choose which instant and scheduled jobs to accept.'],
  ];
  const steps = [
    ['phone', 'Download the app', 'Get Fixmet Contractors and sign up with your trade, experience and area.'],
    ['id', 'Send your documents', 'Upload proof of ID and address, plus any DBS check, insurance and trade certificates you have. We must approve your account before you can take jobs.'],
    ['pin', 'Choose your areas', 'Request the areas you want to cover in the app.'],
    ['bolt', 'Go online and accept jobs', 'Offers arrive with photos, distance and pay. Do the work, finish in the app, get paid.'],
  ];
  const body = `
<section class="hero">
  <div class="wrap">
    ${crumbs.html}
    <div class="hero-grid">
      <div class="hero-copy">
        <span class="pill"><span class="dot">${icon('star', 14)}</span>For tradespeople</span>
        <h1>More local jobs, <span class="accent">less chasing</span></h1>
        <p class="lead">Fixmet sends you jobs from homeowners near you, already priced and with photos. No quotes to write, no invoices to chase, and you're paid after every job.</p>
        <div class="cta-row" data-hero-cta>${contractorStoreButtons()}</div>
        <ul class="ticks"><li>${icon('check', 18)}Free to join</li><li>${icon('check', 18)}Choose your jobs</li><li>${icon('check', 18)}Paid to your bank</li></ul>
      </div>
      <div class="mock" aria-hidden="true">
        <div class="mock-card">
          <div class="mock-head">${markSvg({ size: 36, title: '' }).replace('role="img" aria-label=""', 'aria-hidden="true"')}<span><b>New job request</b><small>1.8 km away · Plumbing</small></span><span class="badge">40s</span></div>
          <div class="mock-photos"><span>${icon('camera', 22)}</span><span>${icon('plumber', 22)}</span><span>${icon('chat', 22)}</span></div>
          <div class="mock-price"><div><span>Fix a leaking kitchen tap</span><strong>${gbp(Math.round(87 * 0.8))}</strong></div></div>
          <div class="mock-meta"><div><span>Customer pays</span><b>£87</b></div><div><span>You earn</span><b>${gbp(Math.round(87 * 0.8))}</b></div><div><span>Paid</span><b>After the job</b></div></div>
        </div>
        <div class="mock-toast"><span class="ico">${icon('card', 18)}</span><span><b>Payout sent</b><small>Straight to your bank</small></span></div>
      </div>
    </div>
  </div>
</section>
<section class="section" aria-labelledby="join-h">
  <div class="wrap">
    <div class="section-head section-head--center"${reveal()}><span class="eyebrow">Getting started</span><h2 id="join-h">Start taking jobs in four steps</h2></div>
    <ol class="grid-4 steps" style="list-style:none;padding:0">${steps.map(([i, h, p], n) => `<li class="card step"${reveal(n)}><div class="step-n">${n + 1}</div><h3>${h}</h3><p>${esc(p)}</p></li>`).join('')}</ol>
  </div>
</section>
<section class="section section--tint" aria-labelledby="trades-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Trades</span><h2 id="trades-h">Trades we need</h2><p class="lead">Fixmet is live in ${areasLink(site.areaLine)}, and we plan to open in more.</p></div>
    <ul class="chips">${trades.filter((t) => !t.soon).map((t) => `<li><span>${esc(t.name)}</span></li>`).join('')}</ul>
  </div>
</section>
<section class="section" aria-labelledby="roles-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">By trade &amp; city</span><h2 id="roles-h">Local contractor opportunities</h2><p class="lead">See what jobs pay, what you keep and what you need to join, by trade and city.</p></div>
    <ul class="chips">${contractorRoles.map((r) => {
      const tr = trades.find((t) => t.slug === r.trade);
      const tw = townBySlug[r.town];
      return `<li><a href="/contractors/${r.slug}/">${esc(tr.name)} jobs in ${esc(tw.name)}</a></li>`;
    }).join('')}</ul>
  </div>
</section>
${faqSection(faqs, 'Questions from tradespeople')}`;
  const cta = `<section class="section section--tight" id="get-app" aria-labelledby="cta-h">
  <div class="wrap"><div class="band cta-final"${reveal()}>
    <span class="mark-badge">${markSvg({ size: 44, title: '' }).replace('role="img" aria-label=""', 'aria-hidden="true"')}</span>
    <h2 id="cta-h">Ready for more work?</h2>
    <p>Download Fixmet Contractors and sign up in a few minutes.</p>
    <div class="cta-row" style="justify-content:center">${contractorStoreButtons({ light: true })}</div>
  </div></div>
</section>`;
  write('contractors/index.html', layout({ title, description, path, body, cta, contractor: true, graph: [webPageLd({ path, title, description, breadcrumb: crumbs.ld }), crumbs.ld, faqLd(faqs)],
    mobileCta: '', image: contractorImage('contractors', 'Fixmet Contractors: local jobs for tradespeople') }));
  return path;
}

function contractorRolePage(role) {
  const trade = trades.find((t) => t.slug === role.trade);
  const town = townBySlug[role.town];
  if (!trade || !town) throw new Error(`Unknown trade/town for contractor role: ${role.slug}`);
  const path = `/contractors/${role.slug}/`;
  const crumbs = breadcrumbs([
    { name: 'Home', path: '/' },
    { name: 'For contractors', path: '/contractors/' },
    { name: `${trade.name} in ${town.name}`, path },
  ]);
  const jobs = role.jobKeys.map((k) => {
    const j = trade.guideData.jobs.find((x) => x.key === k);
    if (!j) throw new Error(`Contractor role ${role.slug}: unknown job ${k}`);
    return { job: j, range: jobRange(trade, j, town) };
  });
  const first = jobs[0];
  const resolvedWhy = role.localWhy.map(([h, p]) => [h, fillJobPrices(p)]);
  const resolvedFaqs = role.faqs.map(([q, a]) => [fillJobPrices(q), fillJobPrices(a)]);
  const hourly = round(trade.rate * area(town, trade));
  const daily = dayPrice(trade, town);
  const siblings = contractorRoles
    .filter((r) => r.slug !== role.slug)
    .sort((a, b) => Number(b.town === role.town || b.trade === role.trade) - Number(a.town === role.town || a.trade === role.trade))
    .slice(0, 5);
  const body = `
<section class="hero">
  <div class="wrap">
    ${crumbs.html}
    <div class="hero-grid">
      <div class="hero-copy">
        <span class="pill"><span class="dot">${icon(trade.slug, 14)}</span>${role.eyebrow}</span>
        <h1>${role.h1}</h1>
        <p class="lead">${esc(fillJobPrices(role.heroLead))}</p>
        <div class="cta-row" data-hero-cta>${contractorStoreButtons()}</div>
        <ul class="ticks"><li>${icon('check', 18)}10% fee for your first 3 months</li><li>${icon('check', 18)}£0 lead fees</li><li>${icon('check', 18)}Paid to your bank</li></ul>
      </div>
      <div class="mock" aria-hidden="true">
        <div class="mock-card">
          <div class="mock-head">${markSvg({ size: 36, title: '' }).replace('role="img" aria-label=""', 'aria-hidden="true"')}<span><b>${esc(trade.name)} offer</b><small>${esc(town.name)} · Example</small></span><span class="badge">40s</span></div>
          <div class="mock-photos"><span>${icon('camera', 22)}</span><span>${icon(trade.slug, 22)}</span><span>${icon('pin', 22)}</span></div>
          <div class="mock-price"><div><span>${esc(first.job.name)}</span><strong>${gbp(Math.round(first.range.typical * 0.8))}–${gbp(Math.round(first.range.typical * 0.9))}</strong></div></div>
          <div class="mock-meta"><div><span>Customer pays</span><b>${gbp(first.range.typical)}</b></div><div><span>You keep</span><b>80–90%</b></div><div><span>Paid</span><b>After the job</b></div></div>
        </div>
        <div class="mock-toast"><span class="ico">${icon('card', 18)}</span><span><b>Payout sent</b><small>Straight to your bank</small></span></div>
      </div>
    </div>
  </div>
</section>
<section class="section" aria-labelledby="pay-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">${esc(town.name)} prices</span><h2 id="pay-h">What ${esc(lower(trade.name))} jobs pay in ${esc(town.name)}</h2><p class="lead">Fixmet's current prices for ${esc(town.name)}. New contractors pay a 10% fee on every job until 3 months after their first finished job. After that, it's 20% of the job price, or 10% on Instant jobs. For work that isn't in the table, the rate is ${gbp(hourly)} an hour, or about ${gbp(daily)} for a full 8-hour day, before the fee.</p></div>
    <div class="panel panel--scroll"><table class="prices prices--job"><caption class="sr-only">What you keep per ${esc(trade.service.replace(/ jobs$/, ''))} job in ${esc(town.name)}</caption><thead><tr><th scope="col">Job</th><th scope="col">Typical customer price</th><th scope="col">You keep at 20% fee</th><th scope="col">You keep at 10% fee</th></tr></thead><tbody>${jobs
      .map(({ job, range }) => { const lo = rangeLow(trade, job, town, range); return `<tr><td>${esc(job.name)}</td><td class="range">${gbp(range.typical)} <span class="unit">(${lo === range.high ? gbp(lo) : `${gbp(lo)}–${gbp(range.high)}`})</span></td><td class="range">${gbp(Math.round(range.typical * 0.8))}</td><td class="range"><strong>${gbp(Math.round(range.typical * 0.9))}</strong></td></tr>`; })
      .join('')}</tbody></table></div>
    <p class="note">Typical prices for a booked weekday, with the usual range in brackets. What you earn depends on the job, and the app shows the exact amount before you accept. These figures are before your own costs and tax. Fixmet is still new, so we can't promise how many jobs you will be offered. Tips go 100% to you.</p>
  </div>
</section>
<section class="section section--tint" aria-labelledby="demand-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">The work</span><h2 id="demand-h">${role.demandHeading}</h2></div>
    <div class="prose">${role.demandParagraphs.map((p) => `<p>${p}</p>`).join('')}</div>
    <div class="grid-4" style="margin-top:28px">${resolvedWhy.map(([h, p], i) => `<article class="card"${reveal(i)}><h3>${h}</h3><p>${esc(p)}</p></article>`).join('')}</div>
  </div>
</section>
<section class="section" aria-labelledby="docs-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Before you join</span><h2 id="docs-h">${role.docsHeading}</h2><p class="lead">Sign up free in the Fixmet Contractors app. We must approve your account before you can take jobs, and we may ask for more documents later. Read the <a href="/contractor-terms/">contractor terms</a> and <a href="/contractors/">how Fixmet works for contractors</a>.</p></div>
    <ul class="ticks" style="display:grid;gap:12px;max-width:72ch">${role.docs.map((d) => `<li>${icon('check', 18)}${d}</li>`).join('')}</ul>
  </div>
</section>
${faqSection(resolvedFaqs, `Questions from ${trade.plural} in ${town.name}`)}
<section class="section section--tint" aria-labelledby="more-roles-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Explore more</span><h2 id="more-roles-h">More Fixmet pages for ${esc(town.name)} &amp; ${esc(trade.service)}</h2></div>
    <ul class="chips">
      <li><a href="/contractors/">All contractor trades</a></li>
      ${siblings.map((r) => {
        const st = trades.find((t) => t.slug === r.trade);
        const sw = townBySlug[r.town];
        return `<li><a href="/contractors/${r.slug}/">${esc(st.name)} jobs in ${esc(sw.name)}</a></li>`;
      }).join('')}
      <li><a href="/${trade.slug}/${town.slug}/">${esc(trade.name)} prices in ${esc(town.name)}</a></li>
    </ul>
  </div>
</section>`;
  const cta = `<section class="section section--tight" id="get-app" aria-labelledby="cta-h">
  <div class="wrap"><div class="band cta-final"${reveal()}>
    <span class="mark-badge">${markSvg({ size: 44, title: '' }).replace('role="img" aria-label=""', 'aria-hidden="true"')}</span>
    <h2 id="cta-h">Ready to take ${esc(lower(trade.name))} jobs in ${esc(town.name)}?</h2>
    <p>Download Fixmet Contractors, upload your documents and go online when you want work.</p>
    <div class="cta-row" style="justify-content:center">${contractorStoreButtons({ light: true })}</div>
  </div></div>
</section>`;
  write(`contractors/${role.slug}/index.html`, layout({
    title: role.title,
    description: role.description,
    path,
    body,
    cta,
    contractor: true,
    graph: [webPageLd({ path, title: role.title, description: role.description, breadcrumb: crumbs.ld }), crumbs.ld, faqLd(resolvedFaqs)],
    mobileCta: '',
    image: contractorImage(role.slug, `Fixmet Contractors: ${role.h1.replace(/<[^>]+>/g, '')}`),
  }));
  return path;
}

function aboutPage() {
  const path = '/about/';
  const crumbs = breadcrumbs([{ name: 'Home', path: '/' }, { name: 'About us', path }]);
  const title = 'About Fixmet | Clear prices for home jobs';
  const description = 'Fixmet Solutions Ltd runs Fixmet from Cardiff: upfront prices from photos, local UK tradespeople, and clear editorial and price-research standards.';
  const values = [
    ['tag', 'Honest prices', 'Prices are worked out from a public rate card for each trade and checked against local UK firms. Any change on the day needs your approval.'],
    ['shield', 'Know who\'s coming', 'You see your contractor\'s rating and any reviews before they arrive, and can follow them on the map.'],
    ['star', 'Fair for tradespeople', 'Contractors see the pay before they accept, choose when to go online and are paid directly after every job.'],
  ];
  const body = `
${pageHero({ crumbs, eyebrow: 'About us', h1: 'Getting things fixed at home <span class="accent">shouldn\'t be hard</span>', lead: 'Ringing round, waiting for quotes and wondering what the final bill will be: we built Fixmet to end all of that.' })}
<section class="section" aria-labelledby="story-h">
  <div class="wrap prose-wrap">
    <h2 id="story-h"${reveal()}>Why we started Fixmet</h2>
    <div class="prose"${reveal()}>
      <p>Most people don't know what a fair price is for a leaking tap or a broken socket, and good tradespeople spend hours driving out to quote for jobs they never get. Fixmet was built to solve both sides of that problem.</p>
      <p>You show us the job with a few photos and a short description in the app. Our pricing system estimates the time and parts from typical UK trade rates, and offers the job to independent local tradespeople who can see the pay before they accept. You see the price before you book and who is coming before they arrive. Most jobs have a fixed price; roofing and building prices are guides confirmed on site. Any change on the day needs your approval in the app, and your card is only charged once the work is done.</p>
      <p>Fixmet is run by ${esc(site.company.legalName)} (company number ${site.company.number}), registered in England &amp; Wales and based in Cardiff. We open city by city and are live in ${areasLink(esc(site.areaLine))}. We check local trade rates before launching each area rather than guessing from London averages.</p>
    </div>
  </div>
</section>
<section class="section section--tint" aria-labelledby="values-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">What we believe</span><h2 id="values-h">Our promises</h2></div>
    <div class="grid-3">${values.map(([i, h, p], n) => `<div class="card"${reveal(n)}><span class="ico ico--lg">${icon(i, 24)}</span><h3>${h}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  </div>
</section>
<section class="section" aria-labelledby="standards-h">
  <div class="wrap prose-wrap">
    <h2 id="standards-h"${reveal()}>How we set prices and approve accounts</h2>
    <div class="prose"${reveal()}>
      <h3>Public rate cards and local price guides</h3>
      <p>Every trade on Fixmet has a published <a href="/pricing/">rate card</a> — hourly rate, call-out fee and minimum time — paired with city-level price guides checked against what local firms charge (${esc(GUIDES_MONTH)}). Quotes sit inside those local ranges unless your photos show a clear reason for extra work, which the app explains upfront. There is no booking fee and no surprise VAT added at the end.</p>
      <h3>How we check contractors</h3>
      <p>Tradespeople using <a href="/contractors/">Fixmet Contractors</a> are independent professionals. We check each contractor's documents and approve their account before they can take jobs. Customers see a contractor's rating and any reviews before they arrive. For work that must be certified, such as notifiable Part P electrical work, you can also look up the contractor's registration with a scheme such as NICEIC or NAPIT, and ask to see their insurance, before work begins.</p>
      <p>Fixmet does not offer gas or boiler work: by UK law, gas appliances and pipework must only be worked on by a Gas Safe registered engineer. Every completed booking is covered by the 7-day Fixmet guarantee: if the work isn't right, tell us within 7 days and we'll send someone back to put it right or refund you.</p>
    </div>
  </div>
</section>
<section class="section section--tint" id="editorial" aria-labelledby="editorial-h">
  <div class="wrap prose-wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Editorial standards</span><h2 id="editorial-h">How we research and check our guides</h2></div>
    <div class="prose"${reveal()}>
      <p>All articles and price guides in the <a href="/blog/">Fixmet blog</a> and local area pages are written and maintained by the <strong>Fixmet Editorial Team</strong> at ${esc(site.company.legalName)} in Cardiff.</p>
      <ul>
        <li><strong>Price data:</strong> Every cost figure on the site pulls directly from the same structured price guides used by the Fixmet app, benchmarked against published UK local trade rates (last checked ${esc(GUIDES_MONTH)}) so blog figures never drift out of date.</li>
        <li><strong>UK laws and safety rules:</strong> Advice on electrical safety, renting, waste and emergency steps is checked against official UK guidance, including Part P of the Building Regulations, BS 7671 / Electrical Safety Standards in the Private Rented Sector (England) Regulations 2020, the Renting Homes (Wales) Act 2016, Gas Safe Register legal boundaries, and Environment Agency / Natural Resources Wales waste-carrier registers.</li>
        <li><strong>Plain, honest limits:</strong> Our guides explain what is safe to check yourself and when you must stop and call a qualified specialist (such as a Gas Safe engineer, a Part P registered electrician, or 105 / 0800 111 999 in a utility emergency). They are general guidance, not a substitute for an on-site inspection.</li>
        <li><strong>Corrections and updates:</strong> Each guide shows its last updated date. Spot an outdated figure or local rule? Email <a href="mailto:${site.supportEmail}">${site.supportEmail}</a> or call <a href="tel:${site.phone.replace(/\s/g, '')}">${site.phoneDisplay}</a> and we'll review and update it.</li>
      </ul>
    </div>
  </div>
</section>
<section class="section" aria-labelledby="company-h">
  <div class="wrap">
    <div class="section-head"${reveal()}><span class="eyebrow">Company details</span><h2 id="company-h">Who we are</h2></div>
    <div class="card company-card"${reveal()}>
      <dl class="kv">
        <div><dt>Company</dt><dd>${esc(site.company.legalName)}, trading as Fixmet</dd></div>
        <div><dt>Registered in</dt><dd>England &amp; Wales</dd></div>
        <div><dt>Company number</dt><dd><a href="${site.company.companiesHouseUrl}" rel="noopener">${site.company.number} (Companies House)</a></dd></div>
        <div><dt>Registered office</dt><dd>${esc(site.company.address)}</dd></div>
        <div><dt>Phone</dt><dd><a href="tel:${site.phone.replace(/\s/g, '')}">${site.phoneDisplay}</a></dd></div>
        <div><dt>Email</dt><dd><a href="mailto:${site.supportEmail}">${site.supportEmail}</a></dd></div>
      </dl>
    </div>
  </div>
</section>`;
  write('about/index.html', layout({ title, description, path, body, graph: [webPageLd({ path, title, description, breadcrumb: crumbs.ld }), crumbs.ld, {
    '@type': 'AboutPage', url: url(path), mainEntity: { '@id': organization['@id'] },
  }] }));
  return path;
}

function helpPage() {
  const path = '/help/';
  const crumbs = breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Help & FAQs', path }]);
  const title = 'Help & FAQs | Fixmet';
  const description = 'Answers about booking, prices, payments, cancellations, safety and your account on Fixmet. Can\'t find what you need? Email our team.';
  const groups = [
    ['Booking', [
      generalFaqs[3],
      ['What can I book?', `${trades.filter((t) => !t.soon).map((t) => t.name).join(', ')}.`],
      ['Can I book for someone else?', 'Yes. Set the job address to where the work is, and make sure someone can let the tradesperson in.'],
      ['Can I change the time of a scheduled job?', 'Yes, you can reschedule in the app. The contractor needs to confirm the new time.'],
    ]],
    ['Prices and payment', [generalFaqs[0], generalFaqs[1],
      ['Why is more than the price held on my card?', 'So that if the contractor finds more work and you approve a new price, it can be paid without asking for your card again. You are only charged the final agreed price, and the rest is released.'],
      ['How do I get a receipt?', 'We email a receipt when the job is complete, and your payments are listed in the app under Wallet.'],
    ]],
    ['Cancellations and problems', [generalFaqs[4],
      ['What if I\'m not home?', 'The tradesperson waits 10 minutes, then may report a no-show. A no-show fee of 20% of the price applies (at least £10).'],
      ['Something isn\'t right with the work', `Use Report a problem in the app, or email ${site.supportEmail}. Under the Fixmet guarantee, tell us within 7 days and we'll send someone back to fix it or refund you.`],
    ]],
    ['Safety and trust', [generalFaqs[2], generalFaqs[5],
      ['Is my address shared?', 'Only with the tradesperson who accepts your job, and only after they accept.'],
    ]],
    ['Your account', [
      ['How do I delete my account?', 'In the app, go to Profile, then Delete account. See our Delete your account page for details.'],
      ['I forgot my password', 'Tap Forgot password on the sign-in screen and we\'ll send you a code to set a new one.'],
    ]],
  ];
  const all = groups.flatMap(([, f]) => f);
  const body = `
${pageHero({ crumbs, eyebrow: 'Help', h1: 'How can we <span class="accent">help</span>?', lead: `Answers to common questions. Still stuck? Email <a href="mailto:${site.supportEmail}">${site.supportEmail}</a> and we'll get back to you.` })}
<section class="section" aria-label="Questions">
  <div class="wrap faq-layout">
    <nav class="section-head toc" aria-label="Topics"><span class="eyebrow">Topics</span><ul>${groups.map(([g], i) => `<li><a href="#topic-${i}">${esc(g)}</a></li>`).join('')}</ul></nav>
    <div style="display:grid;gap:40px">${groups.map(([g, faqs], i) => `<div id="topic-${i}"><h2 class="h3" style="margin-bottom:14px">${esc(g)}</h2><div class="faq">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div>`).join('')}</div>
  </div>
</section>`;
  write('help/index.html', layout({ title, description, path, body, graph: [webPageLd({ path, title, description, breadcrumb: crumbs.ld }), crumbs.ld, faqLd(all)] }));
  return path;
}

function contactPage() {
  const path = '/contact/';
  const crumbs = breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Contact us', path }]);
  const title = 'Contact Fixmet | Customer and contractor support';
  const description = `Contact Fixmet for help with a job, your account or joining as a contractor. Email us, call ${site.phoneDisplay}, or use Report a problem in the app.`;
  const body = `
${pageHero({ crumbs, eyebrow: 'Contact', h1: 'Talk to <span class="accent">our team</span>', lead: 'The quickest way to get help with a job is in the app. For anything else, email us and we\'ll reply within 2 working days.' })}
<section class="section" aria-label="Ways to contact us">
  <div class="wrap">
    <div class="grid-3">
      <a class="card contact-card" href="mailto:${site.supportEmail}"${reveal()}><span class="ico ico--lg">${icon('chat', 24)}</span><h2 class="h3">Email us</h2><p>${site.supportEmail}</p><span class="link">Send an email ${icon('arrow', 16)}</span></a>
      <a class="card contact-card" href="mailto:${site.supportEmail}?subject=${encodeURIComponent('Problem with a job')}"${reveal(1)}><span class="ico ico--lg">${icon('shield', 24)}</span><h2 class="h3">Problem with a job</h2><p>Use Report a problem in the app, or email us with your booking details.</p><span class="link">Report by email ${icon('arrow', 16)}</span></a>
      <a class="card contact-card" href="/contractors/"${reveal(2)}><span class="ico ico--lg">${icon('star', 24)}</span><h2 class="h3">Join as a contractor</h2><p>Download Fixmet Contractors and sign up in a few minutes.</p><span class="link">Find out more ${icon('arrow', 16)}</span></a>
    </div>
    <div class="card company-card" style="margin-top:20px"${reveal()}>
      <dl class="kv">
        <div><dt>Write to us</dt><dd>${esc(site.company.legalName)}, ${esc(site.company.address)}</dd></div>
        <div><dt>Phone</dt><dd><a href="tel:${site.phone.replace(/\s/g, '')}">${site.phoneDisplay}</a></dd></div>
        <div><dt>Company number</dt><dd>${site.company.number} (England &amp; Wales)</dd></div>
      </dl>
    </div>
  </div>
</section>
${faqSection(generalFaqs.slice(0, 4), 'Before you get in touch')}`;
  write('contact/index.html', layout({ title, description, path, body, graph: [webPageLd({ path, title, description, breadcrumb: crumbs.ld }), crumbs.ld, {
    '@type': 'ContactPage', url: url(path), mainEntity: { '@id': organization['@id'] },
  }] }));
  return path;
}


// ---------- blog visuals (HTML/SVG from live data; never prices in images) ----------

const pctBar = (label, value, max, note = '', strong = false) =>
  `<div class="vbar${strong ? ' vbar--strong' : ''}"><span class="vbar-label">${esc(label)}</span><span class="vbar-track"><span class="vbar-fill" style="width:${Math.round((value / max) * 100)}%"></span></span><span class="vbar-val">${esc(note)}</span></div>`;

const INDEX_CITIES = ['london', 'cardiff', 'birmingham', 'sheffield'];
const indexJob = (tradeSlug, jobKey) => {
  const trade = trades.find((t) => t.slug === tradeSlug);
  const job = trade?.guideData.jobs.find((j) => j.key === jobKey);
  if (!job) throw new Error(`Blog price index: unknown ${tradeSlug}/${jobKey}`);
  return { trade, job };
};
const indexTotal = (rows, city) =>
  rows.reduce((sum, [tradeSlug, jobKey]) => {
    const { trade, job } = indexJob(tradeSlug, jobKey);
    return sum + jobRange(trade, job, townBySlug[city]).typical;
  }, 0);

// The same jobs in London and Cardiff, from the real job prices. Only whole
// jobs with a price checked in both cities, so the two columns compare like
// with like.
function cityCompareVisual(tradeSlug) {
  const trade = trades.find((t) => t.slug === tradeSlug);
  const rows = trade.jobs
    .filter((j) => j.cities?.london && j.cities?.cardiff)
    .slice(0, 8)
    .map((j) => [j.name, jobPrice(trade, j, LONDON), jobPrice(trade, j, CARDIFF)]);
  if (!rows.length) throw new Error(`Blog cityCompare: no jobs priced in both cities for ${tradeSlug}`);
  const count = (test) => rows.filter(([, l, c]) => test(c / l)).length;
  // Within 3% counts as about the same.
  const parts = [
    [count((r) => r < 0.97), 'cheaper in Cardiff'],
    [count((r) => r > 1.03), 'cheaper in London'],
    [count((r) => r >= 0.97 && r <= 1.03), 'about the same in both'],
  ].filter(([n]) => n);
  const note = parts.length === 1
    ? `All ${rows.length} of these jobs are ${parts[0][1]}.`
    : `Of these ${rows.length} jobs, ${parts.map(([n, label]) => `${n} ${n === 1 ? 'is' : 'are'} ${label}`).join(', ').replace(/, ([^,]*)$/, ' and $1')}.`;
  return `<div class="panel"><table class="prices"><caption class="sr-only">Typical ${esc(trade.service)} prices in London and Cardiff</caption><thead><tr><th scope="col">Job</th><th scope="col">London</th><th scope="col">Cardiff</th></tr></thead><tbody>${rows
    .map(([name, l, c]) => `<tr><td>${esc(name)}</td><td>${gbp(l)}</td><td>${gbp(c)}</td></tr>`)
    .join('')}</tbody></table></div><p class="note">${note} These are Fixmet's typical prices for a booked weekday, 08:00 to 18:00.</p>`;
}

function upliftsVisual() {
  const t = priceGuides.timePricing;
  const rows = [
    ['Booked, weekday daytime', 100],
    ['Instant plumber, London', instantPctFor({ guide: 'plumbing' }, LONDON)],
    ['Instant electrician, London', instantPctFor({ guide: 'electrician' }, LONDON)],
    ['Instant, Cardiff', instantPctFor({ guide: 'plumbing' }, CARDIFF)],
    ['Sunday', t.sunday],
    ['Evening, 18:00–22:00', t.evening],
    ['Night or bank holiday', t.night],
  ];
  const max = Math.max(...rows.map(([, v]) => v)) * 1.05;
  return `<figure class="visual" aria-label="How much more urgent and out-of-hours plumbing and electrical jobs cost">
  <figcaption>Price compared with booking a weekday time</figcaption>
  ${rows.map(([l, v]) => pctBar(l, v, max, v === 100 ? 'normal price' : `+${v - 100}%`, v === Math.max(...rows.map(([, x]) => x)))).join('')}
  <p class="visual-note">${icon('check', 16)} The extras don't stack: an instant job out of hours pays whichever is higher, not both.</p>
</figure>`;
}

function emergencyTableVisual(tradeSlug, keys, townSlugs) {
  const trade = trades.find((t) => t.slug === tradeSlug);
  const t = priceGuides.timePricing;
  const pct = (n, p) => round((n * p) / 100);
  const rows = [];
  for (const k of keys) {
    const job = trade.guideData.jobs.find((j) => j.key === k);
    if (!job) throw new Error(`Blog: unknown job ${k}`);
    for (const s of townSlugs) {
      const town = townBySlug[s];
      const typ = Math.max(jobRange(trade, job, town).typical, Math.min(fromPrice(trade, town), jobRange(trade, job, town).high));
      rows.push(`<tr><td>${esc(job.name)}</td><td>${esc(town.name)}</td><td>${gbp(typ)}</td><td>${gbp(instantPrice(trade, job, town, typ))}</td><td>${gbp(pct(typ, Math.max(t.night, instantPctFor(trade, town))))}</td></tr>`);
    }
  }
  return `<div class="panel"><table class="prices"><caption class="sr-only">Booked, instant and night prices</caption><thead><tr><th scope="col">Job</th><th scope="col">City</th><th scope="col">Booked, weekday</th><th scope="col">Instant, daytime</th><th scope="col">Instant, at night</th></tr></thead><tbody>${rows.join('')}</tbody></table></div><p class="note">Typical prices checked against local firms and Fixmet's live price data. Labour only; parts are added at trade prices. Your exact fixed price is shown in the app before you book.</p>`;
}

function stopStepsVisual() {
  const steps = [
    ['stopcock', 'Turn off the stopcock', 'Usually under the kitchen sink. Turn it clockwise until it stops.'],
    ['electrician', 'Make the electrics safe', 'If water is near sockets or lights, switch off at the fuse box, only if it is dry to reach.'],
    ['plumber', 'Drain the pipes', 'Open the cold taps and flush the toilets to take the pressure off.'],
    ['camera', 'Take photos', 'For your fixed price in the app, and for your insurer.'],
  ];
  const valve = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 14h6M16 14h6"/><rect x="8" y="11" width="8" height="6" rx="1.5"/><path d="M12 11V6M8.5 6h7"/><path d="M17.5 4.5a3 3 0 0 1 0 4" /><path d="m18.6 8.6-1.1-.1.3-1"/></svg>';
  return `<ol class="vsteps" aria-label="What to do when water is leaking">${steps
    .map(([ic, h, p], i) => `<li><span class="vsteps-ico">${ic === 'stopcock' ? valve : icon(ic, 26)}</span><b>${i + 1}. ${esc(h)}</b><span>${esc(p)}</span></li>`)
    .join('')}</ol>`;
}

function rulesSplitVisual() {
  const col = (title, items) => `<div class="card"><h3>${esc(title)}</h3><ul class="ticks">${items.map((x) => `<li>${icon('check', 18)}${esc(x)}</li>`).join('')}</ul></div>`;
  return `<figure class="visual visual--plain" aria-label="Smoke and carbon monoxide alarm rules in England and Wales">
  <figcaption>Smoke and carbon monoxide alarms</figcaption>
  <div class="guide-grid guide-grid--two">
    ${col('England', ['A smoke alarm on every storey used as living space (battery alarms allowed)', 'A CO alarm in any room with a fixed combustion appliance, except gas cookers', 'Test them on the first day of each new tenancy'])}
    ${col('Wales', ['Mains-powered, interlinked smoke alarms on every storey', 'A CO alarm in any room with a gas, oil or solid-fuel appliance', 'Test them on the first day of each new occupation contract'])}
  </div>
</figure>`;
}

function checklistVisual(title, items) {
  return `<figure class="visual checklist" aria-label="${esc(title)}">
  <figcaption>${esc(title)} <button type="button" class="btn btn--outline btn--sm" data-print>Print checklist</button></figcaption>
  <ul class="checklist-items">${items.map((x) => `<li><span class="box" aria-hidden="true"></span>${esc(x)}</li>`).join('')}</ul>
</figure>`;
}

function compareVisual(pairs) {
  const london = townBySlug.london;
  const cardiff = townBySlug.cardiff;
  const row = ([ts, key]) => {
    const trade = trades.find((t) => t.slug === ts);
    const job = trade.guideData.jobs.find((j) => j.key === key);
    if (!job) throw new Error(`Blog: unknown job ${ts}/${key}`);
    // What Fixmet would charge: the typical price, never below the rate-card
    // minimum held inside the job's range (as the app prices).
    const fix = (town) => { const r = jobRange(trade, job, town); return Math.max(r.typical, Math.min(fromPrice(trade, town), r.high)); };
    return `<tr><td>${esc(job.name)}</td><td>${gbp(fix(london))}</td><td>${gbp(fix(cardiff))}</td></tr>`;
  };
  return `<div class="panel"><table class="prices"><caption class="sr-only">Typical prices in London and Cardiff</caption><thead><tr><th scope="col">Job</th><th scope="col">London, typical</th><th scope="col">Cardiff, typical</th></tr></thead><tbody>${pairs.map(row).join('')}</tbody></table></div><p class="note">Typical prices checked against local firms and Fixmet's live price data. Labour only; parts are added at trade prices. Your exact fixed price is shown in the app before you book.</p>`;
}

function appCardVisual(tradeSlug, townSlug) {
  const trade = trades.find((t) => t.slug === tradeSlug);
  return `<figure class="visual visual--app" aria-label="What you see in the Fixmet app before you book">
  ${mockCard(trade, townBySlug[townSlug]).replace('aria-hidden="true"', 'aria-hidden="true" data-static')}
  <figcaption>In the app: a ${priceWord(trade)} price first, the contractor's rating and any reviews before they arrive, and payment only when the job is done.</figcaption>
</figure>`;
}

function eicrCodesVisual() {
  const codes = [
    ['C1', 'Danger present', 'Make safe straight away', 'c1'],
    ['C2', 'Potentially dangerous', 'Fix it (England: within 28 days)', 'c2'],
    ['C3', 'Improvement recommended', 'Optional; not a fail', 'c3'],
    ['FI', 'Further investigation', 'Check before the report is complete', 'fi'],
  ];
  return `<figure class="visual visual--plain" aria-label="What EICR codes mean">
  <figcaption>EICR codes at a glance</figcaption>
  <div class="codes">${codes.map(([c, h, p, k]) => `<div class="code code--${k}"><b>${c}</b><span>${esc(h)}</span><small>${esc(p)}</small></div>`).join('')}</div>
</figure>`;
}

// A stock photo with its caption and credit (src/photos.mjs). Captions
// describe the problem shown, never "our work".
function photoVisual(key, alt, caption) {
  const p = photos[key];
  if (!p) throw new Error(`Blog: unknown photo ${key}`);
  const portrait = p.h > p.w;
  return `<figure class="visual visual--photo${portrait ? ' visual--portrait' : ''}">
  <picture><source srcset="${srcsetFor(`/assets/blog/photo-${key}.webp`, p.w)}" sizes="${portrait ? '(max-width: 640px) calc(100vw - 40px), 420px' : SIZES.article}" type="image/webp"><img src="/assets/blog/photo-${key}.jpg" width="${p.w}" height="${p.h}" alt="${esc(alt)}" loading="lazy" decoding="async"></picture>
  <figcaption>${esc(caption)} ${p.ai ? '' : `<small>Photo: <a href="${p.url}" rel="noopener nofollow">${esc(p.author)} / ${esc(p.source)}</a></small>`}</figcaption>
</figure>`;
}

// Hero picture for trade hubs and the homepage: an AI image of the trade
// with the app card overlapping one corner. Trades without one keep the card.
const HERO_PHOTOS = {
  plumber: ['ai-plumber-sink', 'A plumber’s gloved hands tightening the pipe under a kitchen sink', 'left'],
  electrician: ['ai-fuse-box', 'A hand resetting a switch on a home fuse box', 'left'],
  'gutter-cleaning': ['ai-gutter-terrace', 'Clearing leaves from the gutter of a brick terraced house', 'left'],
  cleaner: ['ai-tenancy-clean', 'Gloved hands wiping a kitchen worktop during an end of tenancy clean', 'right'],
};
function heroVisual(trade, town) {
  const h = HERO_PHOTOS[trade.slug];
  if (!h) return mockCard(trade, town);
  const [key, alt, side] = h;
  const p = photos[key];
  return `<div class="hero-media hero-media--${side}">
        <picture class="hero-photo"><source srcset="${srcsetFor(`/assets/blog/photo-${key}.webp`, p.w)}" sizes="${SIZES.hero}" type="image/webp"><img src="/assets/blog/photo-${key}.jpg" width="${p.w}" height="${p.h}" alt="${esc(alt)}" fetchpriority="high"></picture>
        ${mockCard(trade, town)}
      </div>`;
}

// Numbered steps with icons, like stopSteps, for any list.
function stepsVisual(label, steps) {
  return `<ol class="vsteps" aria-label="${esc(label)}">${steps
    .map(([ic, h, p], i) => `<li><span class="vsteps-ico">${icon(ic, 26)}</span><b>${i + 1}. ${esc(h)}</b><span>${esc(p)}</span></li>`)
    .join('')}</ol>`;
}

// A UK consumer unit (fuse box): main switch, RCD with its test button,
// and one circuit breaker (MCB) per circuit, with one tripped.
function fuseBoxVisual() {
  const mcbs = ['Lights up', 'Lights down', 'Sockets up', 'Sockets down', 'Kitchen', 'Cooker', 'Shower'];
  const tripped = 3;
  const x0 = 250, w = 44, gap = 7;
  const mcb = mcbs.map((name, i) => {
    const x = x0 + i * (w + gap);
    const off = i === tripped;
    return `<g><rect x="${x}" y="70" width="${w}" height="96" rx="6" class="fb-unit${off ? ' fb-off' : ''}"/><rect x="${x + 13}" y="${off ? 124 : 88}" width="20" height="28" rx="4" class="fb-lever${off ? ' fb-lever-off' : ''}"/><text x="${x + w / 2}" y="186" class="fb-small" text-anchor="middle">${name.split(' ')[0]}</text><text x="${x + w / 2}" y="200" class="fb-small" text-anchor="middle">${name.split(' ')[1] ?? ''}</text></g>`;
  }).join('');
  return `<figure class="visual visual--plain"><figcaption>Inside a typical UK fuse box (consumer unit)</figcaption>
  <div class="fb-wrap"><svg viewBox="0 0 640 300" role="img" aria-label="A fuse box with a main switch, an RCD with a test button, and seven circuit breakers. The Sockets down breaker is switched down, which means it has tripped.">
    <rect x="20" y="40" width="600" height="180" rx="14" class="fb-box"/>
    <rect x="40" y="70" width="80" height="96" rx="6" class="fb-unit fb-main"/><rect x="66" y="88" width="28" height="28" rx="4" class="fb-lever"/>
    <text x="80" y="186" class="fb-small" text-anchor="middle">Main</text><text x="80" y="200" class="fb-small" text-anchor="middle">switch</text>
    <rect x="140" y="70" width="92" height="96" rx="6" class="fb-unit fb-rcd"/><rect x="172" y="88" width="28" height="28" rx="4" class="fb-lever"/>
    <circle cx="186" cy="144" r="9" class="fb-test"/><text x="186" y="148" class="fb-tiny" text-anchor="middle">T</text>
    <text x="186" y="186" class="fb-small" text-anchor="middle">RCD</text><text x="186" y="200" class="fb-small" text-anchor="middle">(T = test)</text>
    ${mcb}
    <path d="M${x0 + tripped * (w + gap) + w / 2} 222 v34" class="fb-arrow"/>
    <text x="${x0 + tripped * (w + gap) + w / 2}" y="276" class="fb-label fb-warn" text-anchor="middle">Down = tripped</text>
    <text x="186" y="248" class="fb-label" text-anchor="middle">Trips when current leaks to earth</text>
    <text x="186" y="266" class="fb-label" text-anchor="middle">(often water or a faulty appliance)</text>
    <text x="436" y="32" class="fb-label" text-anchor="middle">Circuit breakers (MCBs): one for each circuit</text>
  </svg></div>
  <p class="visual-note">${icon('shield', 16)}Only flip the switches. Never unscrew the cover or touch anything behind it.</p>
</figure>`;
}

// Three small radiators showing cold at top (air), cold at bottom (sludge) and cold all over (valve).
function radiatorColdVisual() {
  const radFrame = (x, valveClass = 'dg-bracket') =>
    `<rect x="${x}" y="58" width="152" height="106" rx="8" class="fb-box"/><rect x="${x + 148}" y="66" width="8" height="10" rx="2" class="dg-bracket"/><rect x="${x - 10}" y="144" width="12" height="14" rx="2" class="${valveClass}"/><rect x="${x + 150}" y="144" width="12" height="14" rx="2" class="dg-bracket"/><path d="M${x - 4} 158 v18 M${x + 156} 158 v18" class="dg-felt"/>`;
  return `<figure class="visual visual--plain"><figcaption>What the cold patch on a radiator tells you</figcaption>
  <div class="fb-wrap"><svg viewBox="0 0 640 264" role="img" aria-label="Three radiators side by side. The first is cold at the top and hot at the bottom, showing trapped air that needs bleeding. The second is hot at the top and cold at the bottom, showing sludge that bleeding will not clear. The third is cold all over, showing a closed or stuck valve or a balancing issue.">
    <text x="110" y="34" class="fb-label" text-anchor="middle">1. Cold at the top</text>
    ${radFrame(34)}
    <rect x="36" y="60" width="148" height="38" rx="6" class="dg-water"/>
    <rect x="36" y="98" width="148" height="64" rx="4" class="fb-off"/>
    <text x="110" y="84" class="fb-small" text-anchor="middle">Cold (trapped air)</text>
    <text x="110" y="135" class="fb-label fb-warn" text-anchor="middle">Hot</text>
    <text x="110" y="204" class="fb-label" text-anchor="middle">Trapped air</text>
    <text x="110" y="224" class="fb-small" text-anchor="middle">Bleed the radiator</text>
    <text x="110" y="242" class="fb-small" text-anchor="middle">with a bleed key</text>

    <text x="320" y="34" class="fb-label" text-anchor="middle">2. Cold at the bottom</text>
    ${radFrame(244)}
    <rect x="246" y="60" width="148" height="64" rx="4" class="fb-off"/>
    <rect x="246" y="124" width="148" height="38" rx="6" class="dg-water"/>
    <text x="320" y="97" class="fb-label fb-warn" text-anchor="middle">Hot</text>
    <text x="320" y="148" class="fb-small" text-anchor="middle">Cold (sludge)</text>
    <text x="320" y="204" class="fb-label" text-anchor="middle">Sludge build-up</text>
    <text x="320" y="224" class="fb-small" text-anchor="middle">Bleeding won't clear it;</text>
    <text x="320" y="242" class="fb-small" text-anchor="middle">may need flushing</text>

    <text x="530" y="34" class="fb-label" text-anchor="middle">3. Cold all over</text>
    ${radFrame(454, 'dg-seal')}
    <rect x="456" y="60" width="148" height="102" rx="6" class="dg-water"/>
    <text x="530" y="116" class="fb-label" text-anchor="middle">Cold all over</text>
    <text x="530" y="204" class="fb-label" text-anchor="middle">Valve or balance</text>
    <text x="530" y="224" class="fb-small" text-anchor="middle">Closed or stuck valve,</text>
    <text x="530" y="242" class="fb-small" text-anchor="middle">or needs balancing</text>
  </svg></div>
  <p class="visual-note">${icon('shield', 16)}If every radiator is cold, the issue is usually the boiler or controls. Fixmet does not do gas or boiler work.</p>
</figure>`;
}

// How rain gets from the roof to the drain, and where a blockage stops it.
function gutterFlowVisual() {
  return `<figure class="visual visual--plain"><figcaption>Where gutters usually block</figcaption>
  <div class="fb-wrap"><svg viewBox="0 0 640 300" role="img" aria-label="Rain runs off the roof into the gutter, along to the downpipe and down to the drain. Leaves block the gutter at the outlet, so water spills over the edge and down the wall.">
    <path d="M40 120 L300 40 L560 120" class="gf-roof"/>
    <rect x="70" y="120" width="430" height="160" class="gf-wall"/>
    <path d="M40 120 h470 v14 h-470 z" class="gf-gutter"/>
    <rect x="490" y="134" width="16" height="132" class="gf-pipe"/>
    <rect x="470" y="266" width="56" height="14" rx="3" class="gf-drain"/>
    <circle cx="474" cy="126" r="6" class="gf-leaf"/><circle cx="462" cy="124" r="5" class="gf-leaf"/><circle cx="486" cy="125" r="5" class="gf-leaf"/>
    <path d="M452 134 q-6 50 -4 110" class="gf-spill"/><path d="M462 134 q-4 40 -2 96" class="gf-spill"/>
    <text x="150" y="104" class="fb-label">1. Rain runs off the roof</text>
    <text x="140" y="160" class="fb-label">2. The gutter carries it along</text>
    <text x="520" y="200" class="fb-label">3. Downpipe</text>
    <text x="536" y="276" class="fb-label">4. Drain</text>
    <path d="M426 190 L466 138" class="fb-arrow"/>
    <text x="176" y="198" class="fb-label fb-warn">Leaves and moss block the outlet</text>
    <text x="176" y="244" class="fb-label fb-warn">Water spills down the wall</text>
  </svg></div>
</figure>`;
}

// Old rewirable fuse box beside a modern consumer unit with an RCD test button.
function fuseBoxTypesVisual() {
  const oldX = [110, 152, 194, 236];
  const oldFuses = oldX.map((x) => `<g><rect x="${x}" y="72" width="34" height="86" rx="4" class="fb-unit"/><rect x="${x + 7}" y="86" width="20" height="44" rx="3" class="dg-bracket"/><rect x="${x + 10}" y="138" width="14" height="8" rx="2" class="dg-seal"/></g>`).join('');
  const newX = [476, 508, 540, 572];
  const newMcbs = newX.map((x) => `<g><rect x="${x}" y="72" width="26" height="86" rx="4" class="fb-unit"/><rect x="${x + 6}" y="88" width="14" height="24" rx="3" class="fb-lever"/></g>`).join('');
  return `<figure class="visual visual--plain"><figcaption>Old rewirable fuse box compared with a modern consumer unit</figcaption>
  <div class="fb-wrap"><svg viewBox="0 0 640 296" role="img" aria-label="Side by side comparison of an old rewirable fuse box with a main switch and four pull-out fuse holders on the left, and a modern metal consumer unit with a main switch, an RCD with a T test button, and circuit breakers on the right.">
    <text x="160" y="30" class="fb-label" text-anchor="middle">Old rewirable fuse box</text>
    <rect x="28" y="48" width="264" height="148" rx="10" class="fb-box"/>
    <rect x="44" y="72" width="52" height="86" rx="6" class="fb-unit fb-off"/>
    <rect x="60" y="96" width="20" height="32" rx="4" class="fb-lever-off"/>
    <text x="70" y="176" class="fb-small" text-anchor="middle">Main</text>
    ${oldFuses}
    <text x="190" y="176" class="fb-small" text-anchor="middle">Pull-out fuse holders</text>
    <text x="160" y="224" class="fb-label fb-warn" text-anchor="middle">Fuse wire inside each holder</text>
    <text x="160" y="246" class="fb-small" text-anchor="middle">Often plastic, no T test button</text>
    <text x="160" y="266" class="fb-small" text-anchor="middle">No RCD shock protection</text>
    <path d="M320 20 v256" class="dg-line"/>
    <text x="480" y="30" class="fb-label" text-anchor="middle">Modern consumer unit</text>
    <rect x="348" y="48" width="264" height="148" rx="10" class="fb-box"/>
    <rect x="362" y="72" width="44" height="86" rx="6" class="fb-unit fb-main"/>
    <rect x="376" y="88" width="16" height="24" rx="3" class="fb-lever"/>
    <text x="384" y="176" class="fb-small" text-anchor="middle">Main</text>
    <rect x="414" y="72" width="54" height="86" rx="6" class="fb-unit fb-rcd"/>
    <rect x="433" y="88" width="16" height="24" rx="3" class="fb-lever"/>
    <circle cx="441" cy="134" r="9" class="fb-test"/>
    <text x="441" y="138" class="fb-tiny" text-anchor="middle">T</text>
    <text x="441" y="176" class="fb-small" text-anchor="middle">RCD</text>
    ${newMcbs}
    <text x="537" y="176" class="fb-small" text-anchor="middle">Circuit breakers</text>
    <text x="480" y="224" class="fb-label" text-anchor="middle">Metal case and RCD test button</text>
    <text x="480" y="246" class="fb-small" text-anchor="middle">Switches trip and reset by hand</text>
    <text x="480" y="266" class="fb-small" text-anchor="middle">RCDs or RCBOs protect circuits</text>
  </svg></div>
  <p class="visual-note">${icon('shield', 16)}Look through the front flap only. Never unscrew or open the cover.</p>
</figure>`;
}

// A UK push-button cistern: fill valve, float, overflow and flush valve.
function cisternVisual() {
  return `<figure class="visual visual--plain"><figcaption>Inside a typical UK push-button cistern</figcaption>
  <div class="fb-wrap"><svg viewBox="0 0 640 320" role="img" aria-label="A cistern cut away. Water enters through the fill valve on the left, which a float shuts off. The overflow tube is in the middle of the flush valve on the right. The water line should sit about 2 cm below the top of the overflow. The flush valve seal at the bottom lets water into the pan when you press the button.">
    <rect x="150" y="40" width="340" height="200" rx="12" class="fb-box"/>
    <rect x="152" y="112" width="336" height="126" rx="10" class="dg-water"/>
    <path d="M152 112 h336" class="dg-line"/>
    <rect x="196" y="70" width="22" height="168" rx="4" class="dg-part"/>
    <rect x="182" y="132" width="50" height="26" rx="6" class="dg-float"/>
    <path d="M207 240 v40" class="dg-pipe"/>
    <rect x="360" y="64" width="20" height="160" rx="4" class="dg-part"/>
    <rect x="336" y="222" width="68" height="16" rx="5" class="dg-seal"/>
    <rect x="352" y="22" width="36" height="18" rx="5" class="fb-unit"/>
    <path d="M370 40 v24" class="dg-line"/>
    <path d="M370 240 v40" class="dg-pipe"/>
    <text x="30" y="80" class="fb-label">Fill valve</text><path d="M110 76 L194 96" class="fb-arrow"/>
    <text x="30" y="150" class="fb-label">Float</text><path d="M76 146 L180 146" class="fb-arrow"/>
    <text x="30" y="296" class="fb-small">From the isolation valve</text>
    <text x="510" y="70" class="fb-label">Overflow tube</text><path d="M508 66 L384 74" class="fb-arrow"/>
    <text x="510" y="112" class="fb-label">Water line</text><text x="510" y="130" class="fb-small">about 2 cm below</text><text x="510" y="146" class="fb-small">the overflow top</text>
    <text x="510" y="232" class="fb-label fb-warn">Flush valve seal</text><path d="M508 228 L406 230" class="fb-arrow"/>
    <text x="400" y="30" class="fb-small">Push button</text>
    <text x="384" y="296" class="fb-small">To the pan</text>
  </svg></div>
  <p class="visual-note">${icon('shield', 16)}Turn off the isolation valve before you put your hands in the cistern.</p>
</figure>`;
}

// Two homes, their own drains inside the boundary, and the shared pipe and public sewer.
function drainMapVisual() {
  return `<figure class="visual visual--plain"><figcaption>Who is usually responsible for a blocked drain (England and Wales)</figcaption>
  <div class="fb-wrap"><svg viewBox="0 0 640 362" role="img" aria-label="Two houses above a dashed property boundary line. Each house has its own drain pipe inside the boundary, which is usually the owner's responsibility. Where the two drains meet into a shared pipe and run past the boundary to the public sewer in the street, it is usually the water company's responsibility.">
    <path d="M56 76 L146 28 L236 76" class="gf-roof"/>
    <rect x="72" y="76" width="148" height="72" class="gf-wall"/>
    <text x="146" y="118" class="fb-label" text-anchor="middle">Your home</text>
    <path d="M376 76 L466 28 L556 76" class="gf-roof"/>
    <rect x="392" y="76" width="148" height="72" class="gf-wall"/>
    <text x="466" y="118" class="fb-label" text-anchor="middle">Neighbour</text>
    <path d="M312 60 V188" class="dg-line"/>
    <path d="M24 238 H616" class="dg-line"/>
    <path d="M146 148 V196 H312" class="dg-flash"/>
    <path d="M466 148 V196 H312" class="dg-flash"/>
    <path d="M312 196 V276" class="dg-deck"/>
    <circle cx="312" cy="196" r="7" class="fb-test"/>
    <path d="M30 276 H610" class="dg-pipe"/>
    <text x="134" y="174" class="fb-label fb-warn" text-anchor="end">Own drain</text>
    <text x="134" y="191" class="fb-small" text-anchor="end">(usually yours)</text>
    <text x="478" y="174" class="fb-label fb-warn" text-anchor="start">Own drain</text>
    <text x="478" y="191" class="fb-small" text-anchor="start">(neighbour's)</text>
    <text x="328" y="220" class="fb-label" text-anchor="start">Shared pipe</text>
    <text x="30" y="230" class="fb-small" text-anchor="start">Property boundary</text>
    <text x="30" y="298" class="fb-small" text-anchor="start">Public sewer (outside your boundary)</text>
    <path d="M30 322 h28" class="dg-flash"/>
    <text x="66" y="326" class="fb-small">Drain for your home only, inside your boundary: usually yours</text>
    <path d="M30 344 h28" class="dg-deck"/>
    <text x="66" y="348" class="fb-small">Shared pipe and public sewer: usually the water company's</text>
  </svg></div>
  <p class="visual-note">${icon('shield', 16)}Some private drainage systems are exceptions. Ask your water company before paying anyone.</p>
</figure>`;
}

// Two plastic gutter sections meeting in a union bracket with a rubber seal.
function gutterJointVisual() {
  return `<figure class="visual visual--plain"><figcaption>Where a plastic gutter joint leaks</figcaption>
  <div class="fb-wrap"><svg viewBox="0 0 640 300" role="img" aria-label="Two gutter sections meet inside a union bracket fixed to the fascia board. A rubber seal sits inside the union. When the seal perishes, or dirt lifts the gutter off it, water drips from underneath the joint and stains the wall below.">
    <rect x="40" y="60" width="560" height="34" class="gf-wall"/>
    <text x="52" y="82" class="fb-small">Fascia board</text>
    <path d="M60 100 h250 v34 a14 14 0 0 1 -14 14 h-222 a14 14 0 0 1 -14 -14 z" class="gf-gutter"/>
    <path d="M330 100 h250 v34 a14 14 0 0 1 -14 14 h-222 a14 14 0 0 1 -14 -14 z" class="gf-gutter"/>
    <rect x="276" y="94" width="88" height="62" rx="8" class="dg-union"/>
    <rect x="286" y="140" width="68" height="8" rx="3" class="dg-seal"/>
    <rect x="116" y="94" width="16" height="58" rx="3" class="dg-bracket"/>
    <rect x="490" y="94" width="16" height="58" rx="3" class="dg-bracket"/>
    <path d="M314 160 q-4 22 0 40" class="gf-spill"/><path d="M328 160 q4 26 0 52" class="gf-spill"/>
    <rect x="40" y="226" width="560" height="56" class="gf-wall"/>
    <path d="M300 226 q20 30 0 56 h40 q-20 -26 0 -56 z" class="dg-stain"/>
    <text x="388" y="40" class="fb-label">Union bracket</text><path d="M386 36 L350 92" class="fb-arrow"/>
    <text x="400" y="186" class="fb-label fb-warn">Perished or lifted seal</text><path d="M398 182 L356 148" class="fb-arrow"/>
    <text x="76" y="186" class="fb-label">Gutter bracket</text><path d="M126 172 L124 154" class="fb-arrow"/>
    <text x="360" y="262" class="fb-label fb-warn">Drips and a stain on the wall below</text>
  </svg></div>
  <p class="visual-note">${icon('shield', 16)}Only work from a ladder at single-storey height. Anything higher is a job for a pro.</p>
</figure>`;
}

// A flat garage roof against a house wall: where it usually leaks.
function garageRoofVisual() {
  return `<figure class="visual visual--plain"><figcaption>Where flat garage roofs usually leak</figcaption>
  <div class="fb-wrap"><svg viewBox="0 0 640 300" role="img" aria-label="A garage with a flat felt roof joined to a house wall. Leaks usually start at the flashing where the roof meets the wall, at splits and blisters in the felt, at seams, where water ponds in a dip, and at the edge trim above the gutter.">
    <rect x="20" y="20" width="90" height="270" class="gf-wall"/>
    <text x="34" y="44" class="fb-small">House wall</text>
    <path d="M110 100 L560 124" class="dg-felt"/>
    <path d="M110 108 L560 132" class="dg-deck"/>
    <rect x="110" y="134" width="450" height="156" class="gf-wall"/>
    <rect x="130" y="110" width="12" height="20" class="dg-bracket"/><rect x="250" y="116" width="12" height="20" class="dg-bracket"/><rect x="370" y="122" width="12" height="20" class="dg-bracket"/><rect x="490" y="128" width="12" height="20" class="dg-bracket"/>
    <path d="M110 70 v34 h24" class="dg-flash"/>
    <rect x="552" y="124" width="40" height="14" rx="4" class="gf-gutter"/>
    <ellipse cx="330" cy="110" rx="46" ry="5" class="dg-water"/>
    <circle cx="226" cy="104" r="6" class="gf-leaf"/>
    <text x="140" y="40" class="fb-label fb-warn">1. Flashing at the wall</text><path d="M168 46 L118 74" class="fb-arrow"/>
    <text x="200" y="76" class="fb-label fb-warn">2. Splits and blisters</text><path d="M232 82 L228 98" class="fb-arrow"/>
    <text x="360" y="84" class="fb-label fb-warn">3. Ponding in a dip</text><path d="M380 90 L344 106" class="fb-arrow"/>
    <text x="456" y="100" class="fb-label fb-warn">4. Edge trim and gutter</text><path d="M548 106 L566 122" class="fb-arrow"/>
    <text x="170" y="214" class="fb-label">Felt on boards (the deck), on timber joists</text>
    <text x="170" y="236" class="fb-small">Water runs along the deck, so the drip inside is often downhill of the hole</text>
  </svg></div>
  <p class="visual-note">${icon('shield', 16)}Never stand on grey cement sheets: they are fragile and may contain asbestos.</p>
</figure>`;
}

// A pitched roof cut away: the weak points, and how water runs along the
// timbers before it drips, so the stain is rarely under the hole.
function roofLeakVisual() {
  return `<figure class="visual visual--plain"><figcaption>Why the stain is rarely under the hole</figcaption>
  <div class="fb-wrap"><svg viewBox="0 0 640 320" role="img" aria-label="A house roof cut away. Rain gets in at a slipped tile halfway up the slope, runs down the inside of the roof along the timber, then drips onto the ceiling lower down, where the stain appears. Other weak points are the ridge, the flashing around the chimney and the gutter at the edge.">
    <rect x="80" y="216" width="480" height="90" class="gf-wall"/>
    <rect x="424" y="46" width="42" height="84" class="gf-wall"/>
    <path d="M60 206 L320 46 L580 206" class="gf-roof"/>
    <path d="M80 214 h480" class="dg-deck"/>
    <path d="M416 108 l10 -10 M464 138 l10 -8" class="dg-flash"/>
    <path d="M216 96 l26 -16" class="dg-flash"/>
    <path d="M226 106 L156 150 V210" class="gf-spill"/>
    <ellipse cx="156" cy="218" rx="34" ry="6" class="dg-stain"/>
    <rect x="574" y="202" width="26" height="12" rx="4" class="gf-gutter"/>
    <text x="320" y="26" class="fb-label" text-anchor="middle">Ridge tiles</text>
    <text x="24" y="60" class="fb-label fb-warn">Rain gets in here</text><path d="M146 64 L212 84" class="fb-arrow"/>
    <text x="196" y="160" class="fb-label">It runs along the timber</text><path d="M194 154 L176 144" class="fb-arrow"/>
    <text x="486" y="70" class="fb-label">Chimney flashing</text><path d="M484 74 L474 122" class="fb-arrow"/>
    <text x="540" y="180" class="fb-label">Gutter</text><path d="M572 186 L584 200" class="fb-arrow"/>
    <text x="104" y="258" class="fb-label fb-warn">The stain shows here</text><path d="M156 242 L156 228" class="fb-arrow"/>
    <text x="104" y="284" class="fb-small">Ceiling below the loft</text>
  </svg></div>
  <p class="visual-note">${icon('shield', 16)}Look from the ground or from inside the loft. Never go up on a wet roof.</p>
</figure>`;
}

// The water meter test: meter, supply pipe and inside stop tap.
function meterTestVisual() {
  return `<figure class="visual visual--plain"><figcaption>What the water meter test tells you</figcaption>
  <div class="fb-wrap"><svg viewBox="0 0 640 320" role="img" aria-label="Water runs from the meter in the pavement, through the supply pipe under the front garden, to the inside stop tap, then to the taps, toilet and appliances. With the stop tap closed, a meter that still moves points to the supply pipe. A meter that stops points to a leak inside the home.">
    <path d="M20 176 h280" class="dg-line"/>
    <rect x="300" y="36" width="320" height="140" rx="4" class="gf-wall"/>
    <path d="M74 212 H340 V120 H560" class="dg-pipe"/>
    <path d="M430 120 V92 M500 120 V92 M560 125 V92" class="dg-pipe"/>
    <rect x="46" y="186" width="64" height="48" rx="8" class="fb-unit fb-rcd"/><circle cx="78" cy="210" r="14" class="fb-test"/><text x="78" y="214" class="fb-tiny" text-anchor="middle">m³</text>
    <rect x="324" y="136" width="32" height="24" rx="5" class="dg-seal"/>
    <text x="78" y="166" class="fb-label" text-anchor="middle">1. Water meter</text>
    <text x="196" y="198" class="fb-label" text-anchor="middle">Supply pipe</text>
    <text x="366" y="154" class="fb-label">2. Inside stop tap</text>
    <text x="495" y="66" class="fb-label" text-anchor="middle">Taps, toilet, appliances</text>
    <text x="20" y="268" class="fb-label fb-warn">Stop tap closed, meter still moves:</text><text x="20" y="288" class="fb-label">the leak is likely on the supply pipe</text>
    <text x="340" y="268" class="fb-label fb-warn">Stop tap closed, meter stops:</text><text x="340" y="288" class="fb-label">the leak is likely inside your home</text>
  </svg></div>
  <p class="visual-note">${icon('camera', 16)}Photograph the meter at the start and end, so you can compare every digit.</p>
</figure>`;
}

// The two kinds of tap: a rubber washer on a seat, and a ceramic cartridge.
function tapTypesVisual() {
  return `<figure class="visual visual--plain"><figcaption>Washer tap or ceramic cartridge?</figcaption>
  <div class="fb-wrap"><svg viewBox="0 0 640 320" role="img" aria-label="Two taps cut away. The washer tap on the left has a spindle that presses a rubber washer onto a metal seat, and takes several turns to close. The cartridge tap on the right has a ceramic cartridge under a lever, and closes in a quarter turn or one lift.">
    <path d="M180 188 H82 V226" class="dg-pipe"/>
    <path d="M180 290 V206" class="dg-pipe"/>
    <rect x="156" y="112" width="48" height="92" rx="8" class="fb-box"/>
    <rect x="173" y="74" width="14" height="90" class="dg-part"/>
    <rect x="132" y="56" width="96" height="18" rx="9" class="dg-bracket"/>
    <rect x="162" y="164" width="36" height="11" rx="3" class="dg-seal"/>
    <path d="M82 236 v22" class="gf-spill"/>
    <text x="180" y="30" class="fb-label" text-anchor="middle">Washer tap: several turns</text>
    <text x="222" y="152" class="fb-label fb-warn">Rubber washer</text><text x="222" y="170" class="fb-small">on a metal seat</text><path d="M220 158 L202 168" class="fb-arrow"/>
    <path d="M490 188 H392 V226" class="dg-pipe"/>
    <path d="M490 290 V206" class="dg-pipe"/>
    <rect x="462" y="104" width="56" height="100" rx="8" class="fb-box"/>
    <rect x="472" y="112" width="36" height="62" rx="5" class="dg-float"/>
    <path d="M480 94 h20 l72 -22 v14 l-66 22 h-26 z" class="dg-bracket"/>
    <path d="M392 236 v22" class="gf-spill"/>
    <text x="490" y="30" class="fb-label" text-anchor="middle">Cartridge tap: quarter turn or lever</text>
    <text x="532" y="142" class="fb-label fb-warn">Ceramic</text><text x="532" y="160" class="fb-label fb-warn">cartridge</text><path d="M530 144 L510 144" class="fb-arrow"/>
  </svg></div>
  <p class="visual-note">${icon('shield', 16)}Turn the water off and open the tap to check it has stopped before you take anything apart.</p>
</figure>`;
}

// ---------- blog ----------

const postDate = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const blogHelpers = {
  cityCompare: cityCompareVisual,
  uplifts: upliftsVisual,
  emergencyTable: emergencyTableVisual,
  stopSteps: stopStepsVisual,
  rulesSplit: rulesSplitVisual,
  checklist: checklistVisual,
  compare: compareVisual,
  appCard: appCardVisual,
  photo: photoVisual,
  steps: stepsVisual,
  fuseBox: fuseBoxVisual,
  radiatorCold: radiatorColdVisual,
  gutterFlow: gutterFlowVisual,
  fuseBoxTypes: fuseBoxTypesVisual,
  cistern: cisternVisual,
  drainMap: drainMapVisual,
  gutterJoint: gutterJointVisual,
  garageRoof: garageRoofVisual,
  roofLeak: roofLeakVisual,
  meterTest: meterTestVisual,
  tapTypes: tapTypesVisual,
  eicrCodes: eicrCodesVisual,
  from: (tradeSlug, townSlug) => gbp(fromPrice(trades.find((t) => t.slug === tradeSlug), townBySlug[townSlug])),
  day: (tradeSlug, townSlug) => gbp(dayPrice(trades.find((t) => t.slug === tradeSlug), townBySlug[townSlug])),
  rate: (tradeSlug, townSlug) => { const t = trades.find((x) => x.slug === tradeSlug); return gbp(round(t.rate * area(townBySlug[townSlug], t))); },
  // Instant percent for a trade's guide in a city: h.instantIn('plumbing', 'london').
  instantIn: (guide, city) => instantPctFor({ guide }, city === 'london' ? LONDON : townBySlug[city] ?? null),
  t: priceGuides.timePricing,
  ukJobIndex: (rows) => {
    const body = rows.map(([tradeSlug, jobKey]) => {
      const { trade, job } = indexJob(tradeSlug, jobKey);
      return `<tr><td><a href="/${trade.slug}/">${esc(job.name)}</a> <span class="unit">(${esc(trade.name)})</span></td>${INDEX_CITIES
        .map((c) => `<td class="range">${gbp(jobRange(trade, job, townBySlug[c]).typical)}</td>`)
        .join('')}</tr>`;
    }).join('');
    const total = `<tr><td><strong>All ${rows.length} jobs together</strong></td>${INDEX_CITIES.map((c) => `<td class="range"><strong>${gbp(indexTotal(rows, c))}</strong></td>`).join('')}</tr>`;
    return `<div class="panel"><table class="prices prices--job prices--cities"><caption class="sr-only">Typical job prices across London, Cardiff, Birmingham and Sheffield</caption><thead><tr><th scope="col">Job (Trade)</th><th scope="col">London</th><th scope="col">Cardiff</th><th scope="col">Birmingham</th><th scope="col">Sheffield</th></tr></thead><tbody>${body}${total}</tbody></table></div><p class="note">Fixmet's typical prices for a booked weekday, 08:00 to 18:00, checked against local firms in ${GUIDES_MONTH}. Parts are extra unless the job says they're included.</p>`;
  },
  // The index's jobs added up: h.indexTotal(rows, 'london'), and how much more
  // one city costs than another. The build stops if the text would be wrong.
  indexTotal: (rows, city) => gbp(indexTotal(rows, city)),
  indexMore: (rows, dear, cheap) => {
    const pct = Math.round((indexTotal(rows, dear) / indexTotal(rows, cheap) - 1) * 100);
    if (pct <= 0) throw new Error(`Blog indexMore: ${dear} is not dearer than ${cheap}`);
    return `${pct}%`;
  },
  // What time-based work costs: the minimum booking (visit and first hours),
  // then each extra hour. Hourly rates alone mislead, because some cities have
  // a higher first hour and a lower rate after it.
  ukRateIndex: (tradeSlugs = trades.map((t) => t.slug)) => {
    const body = tradeSlugs.map((slug) => {
      const t = trades.find((x) => x.slug === slug);
      if (!t) throw new Error(`Blog ukRateIndex: unknown trade ${slug}`);
      const cells = INDEX_CITIES.map((c) => {
        const town = townBySlug[c];
        return `<td class="range">${gbp(fromPrice(t, town))} <span class="unit">then ${gbp(round(t.rate * area(town, t)))}/h</span></td>`;
      }).join('');
      return `<tr><td><a href="/${t.slug}/">${esc(t.name)}</a> <span class="unit">(first ${t.minHours === 1 ? 'hour' : `${t.minHours} hours`})</span></td>${cells}</tr>`;
    }).join('');
    return `<div class="panel"><table class="prices prices--job prices--cities"><caption class="sr-only">Minimum booking and extra hourly rate for 12 UK trades</caption><thead><tr><th scope="col">Trade</th><th scope="col">London</th><th scope="col">Cardiff</th><th scope="col">Birmingham</th><th scope="col">Sheffield</th></tr></thead><tbody>${body}</tbody></table></div><p class="note">The first figure is Fixmet's minimum booking, including any call-out fee. The second is each extra hour.</p>`;
  },
  prices: (tradeSlug, townSlug, keys) => {
    const trade = trades.find((t) => t.slug === tradeSlug);
    const town = townBySlug[townSlug];
    const jobs = keys ? keys.map((k) => trade.guideData.jobs.find((j) => j.key === k)).filter(Boolean) : trade.jobs;
    if (keys && jobs.length !== keys.length) throw new Error(`Blog: unknown job key for ${tradeSlug}`);
    return `<div class="panel"><table class="prices"><caption class="sr-only">${esc(trade.name)} prices in ${esc(town.name)}</caption><thead><tr><th scope="col">Job (${esc(town.name)})</th><th scope="col">Price range</th><th scope="col">Typical</th></tr></thead><tbody>${jobs
      .map((j) => { const r = jobRange(trade, j, town); const lo = rangeLow(trade, j, town, r); return `<tr><td>${esc(j.name)}</td><td>${lo === r.high ? gbp(lo) : `${gbp(lo)}–${gbp(r.high)}`}</td><td>${gbp(r.typical)}</td></tr>`; })
      .join('')}</tbody></table></div><p class="note">Typical prices for ${trade.guideData.timePricingGroup === 'removals' ? 'weekdays' : 'weekdays and Saturdays'}, 08:00 to 18:00, checked against local firms and Fixmet's live price data. ${trade.guideData.timePricingGroup === 'removals' ? 'Boxes, packing materials and parking permits are extra.' : plusParts(trade) ? 'Labour only; parts are added at trade prices.' : 'Cleaners bring their own products.'} Your exact ${priceWord(trade)} price is shown in the app before you book.</p>`;
  },
};

// Blog prices from the price guide: {job:plumber/fix-leak/cardiff} is the
// typical price, and /low or /high picks the end of the range;
// {instant:...} is the same job booked as instant. A wrong
// trade, job or town stops the build, so a blog price can't drift from
// the app's.
// {from:plumber/birmingham}, {rate:...} and {day:...} are the minimum, hourly
// and 8-hour day prices, for FAQs, which can't call the h helpers.
const fillJobPrices = (text) =>
  text.replace(/\{(from|rate|day):([a-z-]+)\/([a-z-]+)\}/g, (token, kind, tradeSlug, townSlug) => {
    if (!trades.some((t) => t.slug === tradeSlug) || !townBySlug[townSlug]) throw new Error(`Blog: unknown rate ${token}`);
    return blogHelpers[kind](tradeSlug, townSlug);
  }).replace(/\{job:([a-z-]+)\/([a-z0-9-]+)\/([a-z-]+)(?:\/(low|typical|high))?\}/g, (token, tradeSlug, key, townSlug, field = 'typical') => {
    const trade = trades.find((t) => t.slug === tradeSlug);
    const job = trade?.guideData.jobs.find((j) => j.key === key);
    const town = townBySlug[townSlug];
    if (!job || !town) throw new Error(`Blog: unknown price ${token}`);
    const r = jobRange(trade, job, town);
    return gbp(field === 'low' ? rangeLow(trade, job, town, r) : r[field]);
  }).replace(/\{instant:([a-z-]+)\/([a-z0-9-]+)\/([a-z-]+)\}/g, (token, tradeSlug, key, townSlug) => {
    // The instant (same-day) price of a job's typical price.
    const trade = trades.find((t) => t.slug === tradeSlug);
    const job = trade?.guideData.jobs.find((j) => j.key === key);
    const town = townBySlug[townSlug];
    if (!job || !town) throw new Error(`Blog: unknown price ${token}`);
    return gbp(instantPrice(trade, job, town, jobRange(trade, job, town).typical));
  });

function blogPostPage(source) {
  const post = {
    ...source,
    title: withYear(source.title),
    description: withYear(source.description),
    body: (h) => withYear(fillJobPrices(source.body(h))),
    faqs: source.faqs?.map((qa) => qa.map(fillJobPrices)),
  };
  const path = `/blog/${post.slug}/`;
  const crumbs = breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }, { name: post.title, path }]);
  // seoTitle / seoDescription: shorter versions for search results only
  // (Google cuts titles at about 60 characters and descriptions at about 160).
  // The page heading and intro still use title and description.
  const title = post.seoTitle ? withYear(post.seoTitle) : (post.title.length <= 52 ? `${post.title} | Fixmet` : post.title);
  const metaDescription = post.seoDescription ? withYear(post.seoDescription) : post.description;
  const trade = trades.find((t) => t.slug === post.trade);
  const others = posts.filter((x) => x.slug !== post.slug);
  const postCitySlug = guideCity(post);
  const postCity = postCitySlug ? townBySlug[postCitySlug] : null;
  const tradeLiveCities = trade ? liveTowns().filter((t) => !isSoon(t, trade)) : [];
  const cityJobLinks = trade && postCity ? jobPagesFor(trade, postCity) : [];
  // City price guides link to the trade's UK-wide price list, if there is one.
  const ukGuide = trade && postCity && isPriceGuide(post) ? posts.find((p) => p.slug === `${trade.slug}-prices-uk`) : null;
  const postUpdated = post.updated || post.date;
  const editorialCheck = isPriceGuide(post) || post.priceCheck
    ? `Prices in this guide pull from Fixmet's live rate cards and price guides, checked against local UK firms in ${GUIDES_MONTH}. Figures are typical daytime labour rates with no hidden VAT on top; parts and out-of-hours surcharges are noted separately. See <a href="/pricing/">how Fixmet pricing works</a> and our <a href="/about/#editorial">editorial standards</a>.`
    : `Written by the Fixmet Editorial Team in Cardiff using current UK guidance (including Part P Building Regulations, England &amp; Wales renting laws and Gas Safe legal boundaries where relevant). This guide is general information — always stop and call a qualified specialist for gas work, notifiable electrical work or emergencies. Read our <a href="/about/#editorial">editorial standards</a>.`;
  const body = `
${pageHero({ crumbs, eyebrow: `Updated ${postDate(postUpdated)}`, h1: esc(post.title), lead: esc(post.description) })}
<section class="section section--legal">
  <div class="wrap prose-wrap">
    <!-- lastmod-ignore-start -->
    <div class="byline"><span>By <b>Fixmet Editorial Team</b></span><span>·</span><span>Updated <time datetime="${postUpdated}">${postDate(postUpdated)}</time></span><span>·</span><span>${readMins(post)} min read</span><span>·</span><a href="/about/#editorial">How we check our guides</a></div>
    <!-- lastmod-ignore-end -->
    ${post.image ? `<picture class="blog-hero"><source srcset="${srcsetFor(`/assets/blog/${post.slug}.webp`, 1200)}" sizes="${SIZES.article}" type="image/webp"><img src="/assets/blog/${post.slug}.jpg" width="1200" height="630" alt="${esc(post.image.alt)}" fetchpriority="high"></picture>` : ''}
    <article class="prose blog">${post.body(blogHelpers)}${post.faqs?.length ? `<h2>Questions</h2>${post.faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}` : ''}</article>
    <!-- lastmod-ignore-start -->
    <aside class="editorial-note" aria-label="How this guide was checked"><h2>How this guide was checked</h2><p>${editorialCheck}</p></aside>
    ${trade ? `<p class="callout">${icon('tag', 20)}<span>Need ${esc(an(who(trade)))}? Get a ${priceWord(trade)} price from your photos in about a minute: ${tradeLiveCities.map((c) => `<a href="/${trade.slug}/${c.slug}/">${esc(trade.name)} in ${esc(c.name)}</a>`).join(' · ')}${postCity ? ` · <a href="/areas/${postCity.slug}/">All services in ${esc(postCity.name)}</a>` : ''}.</span></p>` : ''}
    ${ukGuide ? `<p class="callout">${icon('pin', 20)}<span>Comparing cities? See <a href="/blog/${ukGuide.slug}/">${esc(withYear(ukGuide.title))}</a></span></p>` : ''}
    ${cityJobLinks.length ? `<h2 class="h3" style="margin:32px 0 14px">Book common ${esc(serviceJobs(trade))} in ${esc(postCity.name)}</h2><ul class="chips">${cityJobLinks.map((j) => `<li><a href="/${trade.slug}/${j.city}/${j.slug}/">${esc(j.name)} in ${esc(postCity.name)}</a></li>`).join('')}</ul>` : ''}
    <h2 class="h3" style="margin:48px 0 16px">More from the blog</h2>
    <ul class="chips">${others.map((x) => `<li><a href="/blog/${x.slug}/">${esc(withYear(x.title))}</a></li>`).join('')}</ul>
    <!-- lastmod-ignore-end -->
  </div>
</section>`;
  const article = {
    '@type': 'BlogPosting',
    '@id': `${url(path)}#article`,
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: postUpdated,
    mainEntityOfPage: url(path),
    author: {
      '@type': 'Organization',
      '@id': `${site.baseUrl}/#editorial`,
      name: 'Fixmet Editorial Team',
      url: url('/about/#editorial'),
      parentOrganization: { '@id': organization['@id'] },
    },
    publisher: { '@id': organization['@id'] },
    image: url(post.image ? `/assets/blog/${post.slug}.jpg` : '/assets/fixmet-og.png'),
  };
  write(`blog/${post.slug}/index.html`, layout({ title, description: metaDescription, path, body, image: post.image ? { path: `/assets/blog/${post.slug}.jpg`, alt: post.image.alt } : undefined, graph: [webPageLd({ path, title, description: metaDescription, breadcrumb: crumbs.ld }), crumbs.ld, article, ...(post.faqs?.length ? [faqLd(post.faqs)] : [])] }));
  return path;
}

// Home page "Before you book": the 6 newest guides (the newest as a big
// card), plus up to 6 per trade filter rendered hidden (data-extra).
const HOME_GUIDE_TRADES = ['plumber', 'gutter-cleaning', 'roofer', 'electrician', 'carpenter'];
// The guides the old home page linked to (6 newest plus up to 6 per trade filter),
// kept as plain links in the home page's folded list.
function homeGuidePosts() {
  const sorted = guidesNewestFirst();
  const out = sorted.slice(0, 6);
  for (const t of HOME_GUIDE_TRADES) {
    for (const p of sorted.filter((x) => x.trade === t || !x.trade).slice(0, 6)) if (!out.includes(p)) out.push(p);
  }
  return out;
}

// "Get a price" strip under the /blog/ price table and the filtered results.
const priceCta = (h, text) => `<div class="b-cta"><div class="b-cta__text"><p class="b-cta__h">${h}</p><p>${text}</p></div>${appButton('Get a price', 'btn btn--primary')}</div>`;
const BLOG_TRADE_ORDER = ['plumber', 'electrician', 'roofer', 'gutter-cleaning', 'carpenter', 'handyman', 'cleaner', 'window-cleaner', 'removals', 'painter-decorator', 'gardener', 'builder'];
function blogIndexPage() {
  const path = '/blog/';
  const crumbs = breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Blog', path }]);
  const title = 'Home repair guides and prices | Fixmet blog';
  const description = 'Plain guides to home repairs for UK homes: job prices, emergency advice and landlord checklists.';
  const sorted = guidesNewestFirst();
  const latest = sorted[0];
  const side = sorted.filter((p) => p !== latest && !isPriceGuide(p)).slice(0, 2);
  const fixIt = sorted.filter((p) => !isPriceGuide(p) && !isLandlordGuide(p) && p !== latest && !side.includes(p));
  const landlords = sorted.filter(isLandlordGuide);
  const priceTrades = [...new Set([...sorted.filter(isPriceGuide).map((p) => p.trade), ...GUIDES_ON_SERVICE_PAGE.map((x) => x.split('/')[0])])].sort((a, b) => GUIDE_TRADES[a].localeCompare(GUIDE_TRADES[b]));
  const chipTrades = BLOG_TRADE_ORDER.filter((t) => posts.some((p) => p.trade === t));
  const cities = Object.entries(GUIDE_CITIES);
  const cell = (trade, city, name) => {
    const p = posts.find((x) => x.slug === `${trade}-cost-${city}`);
    const href = p ? `/blog/${p.slug}/` : GUIDES_ON_SERVICE_PAGE.includes(`${trade}/${city}`) ? `/${trade}/${city}/` : '';
    return `<span role="cell">${href ? `<a href="${href}"><span class="b-long">${name} prices</span><span class="b-short">${name}</span>${icon('arrow', 14)}</a>` : '<span class="b-soon"><span class="b-long">Coming soon</span><span class="b-short">soon</span></span>'}</span>`;
  };
  const ukGuides = [...sorted.filter((p) => /-prices-uk$/.test(p.slug)), posts.find((p) => p.slug === 'uk-home-repair-price-index')].filter(Boolean);
  const section = (id, h, sub, inner) => `<section class="b-sec" aria-labelledby="${id}"><div class="wrap"><h2 id="${id}">${h}</h2><p class="b-sub">${sub}</p>${inner}</div></section>`;
  const card = (p, o = {}) => guideCard(p, { city: true, ...o });
  const body = `
${pageHero({ crumbs, eyebrow: 'Guides', h1: 'The Fixmet <span class="accent">blog</span>', lead: esc(description) })}
<div class="bguides" data-guides-blog>
  <div class="b-tools">
    <div class="wrap">
      <div class="b-toolrow">
        <label class="b-search">${icon('search', 18)}<span class="sr-only">Search guides</span><input type="search" placeholder="Search guides, e.g. leak, EICR, gutter" autocomplete="off" data-q></label>
        <div class="b-seg" role="group" aria-label="Filter guides by area"><button type="button" data-city="" aria-pressed="true">All areas</button>${cities.map(([slug, name]) => `<button type="button" data-city="${slug}" aria-pressed="false">${name}</button>`).join('')}</div>
      </div>
      <div class="b-chips" role="group" aria-label="Filter guides by trade"><button class="gfilter" type="button" data-trade="" aria-pressed="true">All trades</button>${chipTrades.map((t) => `<button class="gfilter" type="button" data-trade="${t}" aria-pressed="false">${icon(t, 16)}${GUIDE_TRADES[t]}</button>`).join('')}</div>
    </div>
  </div>
  <div class="b-browse">
    ${section('latest-h', 'Latest guides', 'The newest guides first.', `<div class="b-feature">${card(latest, { big: true })}<div class="b-side">${side.map((p) => card(p, { row: true })).join('')}</div></div>`)}
    ${section('costs-h', 'What it costs', 'Typical prices from local firms, job by job. Pick your trade and area.', `<div class="b-finder" role="table" aria-label="Price guides by trade and area"><div class="b-row b-row--head" role="row"><span role="columnheader">Trade</span>${cities.map(([, name]) => `<span role="columnheader">${icon('pin', 14)}${name}</span>`).join('')}</div>${priceTrades.map((t) => `<div class="b-row" role="row"><span role="rowheader" class="b-trade">${icon(t, 18)}${GUIDE_TRADES[t]}</span>${cities.map(([slug, name]) => cell(t, slug, name)).join('')}</div>`).join('')}</div><p class="note">Comparing cities? ${ukGuides.map((p) => `<a href="/blog/${p.slug}/">${esc(withYear(p.title))}</a>`).join(' · ')}</p>${priceCta('Want an exact price for your job?', 'Send a few photos in the Fixmet app and get a price in about a minute. Your card is only charged when the job is done.')}`)}
    ${section('fixit-h', 'Fix it or call a pro', 'What you can safely do yourself, and when to book someone.', `<div class="ggrid" data-fit>${fixIt.map((p) => card(p)).join('')}</div>`)}
    ${section('landlords-h', 'Landlords and tenants', 'Checks, certificates and deposits in England and Wales.', `<div class="ggrid" data-fit>${landlords.map((p) => card(p)).join('')}</div>`)}
  </div>
  <section class="b-results" aria-labelledby="results-h">
    <div class="wrap">
      <h2 id="results-h" class="sr-only">Matching guides</h2>
      <p class="b-count" aria-live="polite">${sorted.length} guides</p>
      <div class="ggrid" data-fit data-results>${sorted.map((p) => card(p)).join('')}</div>
      ${priceCta('Ready to book?', 'Get a price from photos in about a minute in the Fixmet app.')}
      <div class="b-empty" hidden><p>No guides match that yet.</p><button class="btn btn--outline btn--sm" type="button" data-reset>Show all guides</button></div>
    </div>
  </section>
</div>`;
  write('blog/index.html', layout({ title, description, path, body, graph: [webPageLd({ path, title, description, breadcrumb: crumbs.ld }), crumbs.ld, itemListLd('Blog posts', sorted.map((p) => ({ name: withYear(p.title), path: `/blog/${p.slug}/` })))] }));
  return path;
}

function legalPage({ slug, name, h1, lead, sections, description, updated = LEGAL_UPDATED }) {
  const path = `/${slug}/`;
  const crumbs = breadcrumbs([{ name: 'Home', path: '/' }, { name, path }]);
  const title = `${name} | Fixmet`;
  const para = (p) => (Array.isArray(p) ? `<ul>${p.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>` : `<p>${esc(p)}</p>`);
  const secId = (id, i) => id || `s${i + 1}`;
  const body = `
${pageHero({ crumbs, eyebrow: `Last updated ${updated}`, h1, lead })}
<section class="section section--legal">
  <div class="wrap faq-layout">
    <nav class="section-head toc" aria-label="Contents"><span class="eyebrow">Contents</span><ol>${sections.map(([h, , id], i) => `<li><a href="#${secId(id, i)}">${esc(h)}</a></li>`).join('')}</ol></nav>
    <div class="prose legal">${sections.map(([h, ps, id], i) => `<section id="${secId(id, i)}"><h2>${i + 1}. ${esc(h)}</h2>${ps.map(para).join('')}</section>`).join('')}</div>
  </div>
</section>`;
  write(`${slug}/index.html`, layout({ title, description, path, body, cta: '', graph: [webPageLd({ path, title, description, breadcrumb: crumbs.ld }), crumbs.ld] }));
  return path;
}

function deleteAccountPage() {
  const path = '/delete-account/';
  const crumbs = breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Delete your account', path }]);
  const title = 'Delete your Fixmet account | Fixmet';
  const description = 'How to delete your Fixmet or Fixmet Contractors account in the app or by email, and exactly what happens to your personal data when you do.';
  const body = `
${pageHero({ crumbs, eyebrow: 'Your data', h1: 'Delete your <span class="accent">account</span>', lead: 'You can delete your Fixmet or Fixmet Contractors account at any time, in the app or by email.' })}
<section class="section section--legal">
  <div class="wrap prose-wrap">
    <div class="prose legal">
      <h2>In the app</h2>
      <ol>
        <li>Open the Fixmet or Fixmet Contractors app and sign in.</li>
        <li>Tap your profile picture, or go to Profile.</li>
        <li>Scroll down and tap <b>Delete account</b>.</li>
        <li>Confirm. Your account is deleted straight away and you are signed out.</li>
      </ol>
      <h2>By email</h2>
      <p>If you can't use the app, email <a href="mailto:${site.supportEmail}?subject=${encodeURIComponent('Delete my account')}">${site.supportEmail}</a> from the email address on your account and ask us to delete it. We'll confirm within 30 days.</p>
      <h2>What we delete and what we keep</h2>
      <ul>
        <li>We delete your profile, photo, saved addresses and sign-in details, and sign you out on every device.</li>
        <li>If you have past bookings, your name and contact details are removed and the bookings are kept without them, because we must keep payment records for 6 years for tax and accounting.</li>
        <li>Job photos and voice notes are deleted within 180 days of the job, and chat messages 365 days after the job ends.</li>
        <li>You can't delete your account while a job is in progress. Finish or cancel it first.</li>
      </ul>
      <p>See our <a href="/privacy/">Privacy policy</a> for more about how we handle your data.</p>
    </div>
  </div>
</section>`;
  write('delete-account/index.html', layout({ title, description, path, body, cta: '', graph: [webPageLd({ path, title, description, breadcrumb: crumbs.ld }), crumbs.ld] }));
  return path;
}

function appPage() {
  const path = '/app/';
  const title = 'Get the Fixmet app | Fixmet';
  const description = 'Book a local pro, see your price first. Download the Fixmet app on the App Store or Google Play.';
  const body = `
<section class="hero">
  <div class="wrap">
    <div class="hero-copy hero-copy--narrow" style="padding-top:40px">
      <h1>Get the Fixmet app</h1>
      <p class="lead">Book a local pro, see your price first.</p>
      <div class="cta-row" data-hero-cta>${storeButtons()}</div>
    </div>
  </div>
</section>`;
  write('app/index.html', layout({ title, description, path, body, cta: '', noindex: true, graph: [webPageLd({ path, title, description })] }));
  return path;
}

// The video guide for approved contractors, linked from their welcome email.
// Files in assets/ are cached for a year: a new video needs a new file name.
const GUIDE_VIDEO = '/assets/guide/contractor-app-v1';
const GUIDE_STEPS = [
  [4.2, 'Go online', 'Flip the switch when you’re free to work. Open the app at least once a day, so offers keep reaching you.'],
  [10.6, 'Check the offer', 'See the pay, the distance and the problem. Tap Accept before the timer runs out.'],
  [19.2, 'Head over', 'You now see the full address. Tap “I’m on my way” and the customer is told.'],
  [25.6, 'Tap “I’ve arrived”', 'Nobody there when the waiting timer ends? You can report a no-show.'],
  [32, 'Enter the start code', 'Ask the customer for the 4-digit code in their app, then tap Start work.'],
  [38.4, 'Found extra work?', 'Add the amount and the reason. The customer must approve it first.'],
  [44.8, 'Add a photo, then Finish', 'Add at least one photo of the finished work.'],
  [51.2, 'The customer confirms', 'No reply? It’s normally confirmed after 24 hours.'],
  [57.6, 'Add your bank details', 'You’ll find this in Wallet. Your earnings go to your bank after each job.'],
  [64, 'Need help?', 'Open Settings, then Help &amp; support.'],
];

function appGuidePage() {
  const path = '/app-guide/';
  const title = 'How the Fixmet Contractors app works | Fixmet';
  const description = 'A 76-second video guide to the Fixmet Contractors app, from going online to finishing your first job.';
  // Tall on phones, wide on bigger screens: CSS shows one, and the hidden one
  // downloads nothing but its cover picture.
  const video = (shape, file, w, h) => `<video class="app-guide__video app-guide__video--${shape}" controls playsinline preload="none" width="${w}" height="${h}" poster="${file}.jpg" aria-label="How the Fixmet app works, in 10 steps">
      <source src="${file}.mp4" type="video/mp4">
      <track kind="captions" src="${GUIDE_VIDEO}.vtt" srclang="en-GB" label="English">
      <a href="${file}.mp4">Watch the video</a>
    </video>`;
  const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const body = `
<section class="section app-guide">
  <div class="wrap app-guide__grid">
    <div class="app-guide__intro">
      <h1>How the Fixmet app works</h1>
      <p class="lead">Your first job, step by step, in 76 seconds.</p>
    </div>
    ${video('tall', GUIDE_VIDEO, 720, 1280)}
    ${video('wide', `${GUIDE_VIDEO.replace('-v1', '')}-wide-v1`, 1280, 720)}
    <div class="app-guide__steps">
      <ol>${GUIDE_STEPS.map(([at, h, p]) => `<li><h2>${h}</h2><p>${p}</p><button type="button" class="app-guide__seek" data-seek="${at}" aria-label="Play from ${clock(at)}: ${h}">${clock(at)}</button></li>`).join('')}</ol>
      <p class="app-guide__note">The job in the video is an example. Questions? Email <a href="mailto:info@fixmet.co.uk">info@fixmet.co.uk</a>.</p>
      ${contractorAppButton('Open Fixmet Contractors')}
    </div>
  </div>
</section>`;
  write('app-guide/index.html', layout({ title, description, path, body, cta: '', contractor: true, noindex: true, graph: [webPageLd({ path, title, description })] }));
  return path;
}

function requestSentPage() {
  const path = '/request-sent/';
  const title = 'Request sent | Fixmet';
  const description = 'We have received your job request and will get back to you with a price.';
  const tel = `<a href="tel:${site.phone.replace(/\s/g, '')}">${site.phoneDisplay}</a>`;
  const body = `
<section class="hero">
  <div class="wrap">
    <div class="hero-copy hero-copy--narrow" style="padding-top:40px">
      <div class="request-sent-ok" data-request-sent-ok>
        <h1>Thanks, we've got your request</h1>
        <p class="lead">We'll call or email you with a price, usually the same day. If it's urgent, call us on ${tel}.</p>
      </div>
      <p class="request-sent-error" role="alert" hidden>Sorry, something went wrong and your request wasn't saved. Please call us on ${tel} or try again.</p>
      <div class="cta-row"><a class="btn btn--outline" href="/">Back to the homepage</a></div>
    </div>
  </div>
</section>`;
  write('request-sent/index.html', layout({ title, description, path, body, cta: '', noindex: true, graph: [webPageLd({ path, title, description })] }));
  return path;
}

function notFoundPage() {
  const body = `
<section class="hero">
  <div class="wrap">
    <div class="hero-copy hero-copy--narrow" style="padding-top:40px">
      <span class="pill"><span class="dot">${icon('search', 14)}</span>Page not found</span>
      <h1>This page has <span class="accent">gone missing</span></h1>
      <p class="lead">The link may be old or mistyped. Try searching for a service or a town.</p>
      ${finder({ heading: 'Find a service' })}
      <div class="cta-row"><a class="btn btn--primary" href="/">Go to the homepage</a><a class="btn btn--outline" href="/services/">All services</a></div>
    </div>
  </div>
</section>`;
  write('404.html', layout({ title: 'Page not found | Fixmet', description: 'This page could not be found.', path: '/404/', body, cta: '', noindex: true }));
}

// ---------- build ----------

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'assets'), { recursive: true });
// The CSS is inlined in every page (no render-blocking request); the file
// stays for anything that still links it.
writeFileSync(join(out, 'assets/fixmet-pages.css'), CSS);
copyFileSync(join(root, 'assets/fixmet-og.png'), join(out, 'assets/fixmet-og.png'));
copyFileSync(join(root, 'assets/fixmet-logo.png'), join(out, 'assets/fixmet-logo.png'));
copyFileSync(join(root, 'assets/app-qr.svg'), join(out, 'assets/app-qr.svg'));
cpSync(join(root, 'assets/contractors'), join(out, 'assets/contractors'), { recursive: true });
cpSync(join(root, 'assets/guide'), join(out, 'assets/guide'), { recursive: true });
// Fonts are served from our own domain (faster first paint, and no visitor
// IP addresses sent to Google). Inter and Sora: SIL Open Font License 1.1.
mkdirSync(join(out, 'assets/fonts'), { recursive: true });
for (const f of readdirSync(join(root, 'assets/fonts'))) copyFileSync(join(root, 'assets/fonts', f), join(out, 'assets/fonts', f));
// Blog featured images (scripts/blog-images.mjs renders them into assets/blog).
mkdirSync(join(out, 'assets/blog'), { recursive: true });
for (const f of readdirSync(join(root, 'assets/blog'))) copyFileSync(join(root, 'assets/blog', f), join(out, 'assets/blog', f));
for (const [file, svg] of Object.entries(logoFiles())) write(file, svg);

const index = {
  trades: trades.map((t) => [t.slug, t.name, t.plural, fromPrice(t, null), `${t.service} ${t.person ?? ''} ${t.jobs.map((j) => j.name).join(' ')}`]),
  towns: towns.map((t) => [t.slug, t.name, t.region, t.searchPostcodes ?? t.districts, t.areas, Boolean(t.live), t.postcodeAreas ?? null]),
  icons: Object.fromEntries([...trades.map((t) => [t.slug, icon(t.slug, 18)]), ['pin', icon('pin', 18)], ['arrow', icon('arrow', 16)], ['menu', icon('menu', 22)], ['close', icon('close', 22)]]),
  play: site.playStoreUrl,
  apple: site.appStoreUrl,
  contractorPlay: site.contractorPlayStoreUrl,
};
write('assets/fixmet-pages.js', minifyJs(readFileSync(join(root, 'src/client.js'), 'utf8')).replace('__INDEX__', JSON.stringify(index)));

const paths = [
  homePage(), howItWorksPage(), pricingPage(), contractorsPage(), ...contractorRoles.map(contractorRolePage), aboutPage(), helpPage(), contactPage(),
  legalPage({ slug: 'privacy', name: 'Privacy policy', h1: 'Privacy <span class="accent">policy</span>', lead: 'What personal data Fixmet collects, why, who we share it with and your rights.', description: 'How Fixmet Solutions Ltd collects, uses and protects personal data in the Fixmet apps and website, and your rights under UK data protection law.', sections: privacy(site), updated: '31 December 2026' }),
  legalPage({ slug: 'terms', name: 'Terms of service', h1: 'Terms of <span class="accent">service</span>', lead: 'The rules for using Fixmet, including prices, payment, cancellations and the Fixmet guarantee.', description: 'Terms of service for the Fixmet apps and website: bookings, prices, payment, cancellations, the Fixmet guarantee and your rights.', sections: terms(site), updated: '30 December 2026' }),
  legalPage({ slug: 'contractor-terms', name: 'Contractor terms', h1: 'Contractor <span class="accent">terms</span>', lead: 'The agreement between Fixmet and the independent tradespeople who take jobs through the Fixmet Contractors app.', description: 'Terms for contractors using Fixmet Contractors: self-employed status, documents, insurance, Fixmet\'s fee, payouts, cancellations, the guarantee and ratings.', sections: contractorTerms(site), updated: '30 December 2026' }),
  legalPage({ slug: 'cookies', name: 'Cookie policy', h1: 'Cookie <span class="accent">policy</span>', lead: 'Short version: Google Analytics and Microsoft Clarity run only if you accept them.', description: 'Fixmet\'s cookie policy: Google Analytics and Microsoft Clarity cookies only with your consent. How our apps store data on your phone.', sections: cookies(site), updated: '31 December 2026' }),
  deleteAccountPage(),
  appPage(),
  appGuidePage(),
  requestSentPage(),
  servicesPage(), areasPage(),
  blogIndexPage(), ...posts.map(blogPostPage),
];
for (const trade of trades) {
  paths.push(tradeHubPage(trade));
  for (const town of towns) paths.push(tradeTownPage(trade, town));
}
for (const town of towns) paths.push(townHubPage(town));
for (const b of boroughTowns) paths.push(townHubPage(b));
for (const e of emergencies) for (const slug of e.towns) paths.push(emergencyPage(e, townBySlug[slug]));
for (const job of jobPages) {
  const trade = trades.find((t) => t.slug === job.trade);
  for (const slug of jobTowns(job)) paths.push(jobPage(job, trade, townBySlug[slug]));
}
notFoundPage();

const priority = (p) => (p === '/' ? '1.0' : p.split('/').filter(Boolean).length === 1 ? '0.8' : '0.6');
// Every page except the noindex ones (coming-soon towns).
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.filter((p) => !noindexPaths.has(p)).map((p) => `  <url><loc>${url(p)}</loc><lastmod>${pageDate(p === '/' ? 'index.html' : `${p.replace(/^\//, '')}index.html`)}</lastmod><priority>${priority(p)}</priority></url>`).join('\n')}
</urlset>
`,
);
// The old sitemap-services.xml was an exact copy of sitemap.xml; vercel.json
// now redirects it to sitemap.xml, so search engines see one sitemap.
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${url('/sitemap.xml')}\n`);
// llms.txt (llmstxt.org): a short plain summary for AI assistants, built
// from the same data as the pages so prices and areas never drift apart.
// No email address here (see hideEmails): the contact page has it.
{
  const fromLine = (t) => `- [${t.name}](${url(`/${t.slug}/`)}): ${t.soon ? 'coming soon' : `from ${towns.filter((x) => x.live && !isSoon(x, t)).map((x) => `${gbp(fromPrice(t, x))} in ${x.name}`).join(', ')}`}. ${t.intro}`;
  write('llms.txt', `# Fixmet

> ${organization.description}

Fixmet is run by ${site.company.legalName} (company ${site.company.number}, registered in England and Wales), ${site.company.address}. Customers send photos of a job in the Fixmet app and see a price in about a minute: a fixed price for most trades, and a guide price for roofing and building work that the contractor confirms on site. The card is held when booking and charged only when the job is done. Any change to the price on the day needs the customer's approval. Fixmet does not do gas or boiler work.

- Where bookings are taken: ${site.areaLine}, with more opening. In some cities only certain trades are open. The Areas list below and ${url('/areas/')} are always current. Other UK towns have "coming soon" pages.
- Guarantee: ${site.guarantee}
- Contractors: Fixmet checks each contractor's documents and approves their account before they can take jobs. Customers see their rating and any reviews before they arrive, and can ask to see insurance and any registration the job needs.
- Phone: ${site.phone}. Contact page: ${url('/contact/')}
- Apps: [iPhone](${site.appStoreUrl}), [Android](${site.playStoreUrl})

## Services and prices

Prices below are the minimum charge for a booked job (call-out plus minimum time) at Fixmet's rate card, plus parts. Price guides last checked ${GUIDES_MONTH}.

${trades.map(fromLine).join('\n')}

## Areas

${towns.filter((t) => t.live).map((t) => `- [${t.name}](${url(`/areas/${t.slug}/`)})${t.liveTrades ? ` (${t.liveTrades.join(', ')} only)` : ''}: ${t.areas.join(', ')}`).join('\n')}
- [All areas](${url('/areas/')})

## Key pages

- [How it works](${url('/how-it-works/')})
- [Pricing](${url('/pricing/')})
- [Help and FAQs](${url('/help/')})
- [Guides and price guides](${url('/blog/')})
- [For contractors](${url('/contractors/')})
${contractorRoles.map((r) => `- [${trades.find((t) => t.slug === r.trade).name} jobs in ${townBySlug[r.town].name}](${url(`/contractors/${r.slug}/`)})`).join('\n')}
- [Terms](${url('/terms/')})

## Optional

- [Sitemap](${url('/sitemap.xml')})
`);
}
copyFileSync(join(root, 'assets/favicon.ico'), join(out, 'favicon.ico'));
// Google Search Console ownership check (Ovalo Official account). Keep it: removing it unverifies the site.
write('google1bf61f721282718c.html', 'google-site-verification: google1bf61f721282718c.html');
// IndexNow key (Bing and others): scripts/indexnow.mjs tells them about new pages. Keep it.
write('0bbef4b82ca55d45060b2eaba735d3ae.txt', '0bbef4b82ca55d45060b2eaba735d3ae');
// OpenSEO's IndexNow key, so changed pages can be submitted from OpenSEO too.
write('393bcf5b489c42ccab0ceec656177df8.txt', '393bcf5b489c42ccab0ceec656177df8');

const hidden = paths.filter((p) => noindexPaths.has(p)).length;
// Save page dates (local builds only), dropping pages that no longer exist.
if (!process.env.VERCEL) {
  const built = new Set(readdirSync(out, { recursive: true }).map(String).filter((f) => f.endsWith('.html')));
  const kept = Object.fromEntries(Object.entries(pageDates).filter(([f]) => built.has(f)).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(pageDatesFile, JSON.stringify(kept, null, 0).replace(/},"/g, '},\n"') + '\n');
}
console.log(`Built ${paths.length} pages into dist/ (${paths.length - hidden} in the sitemap, ${hidden} noindex)`);
