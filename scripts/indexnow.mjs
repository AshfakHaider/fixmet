// Tells Bing and other IndexNow search engines about every page in the live
// sitemap. Run after a deploy that adds or changes pages:
//   node scripts/indexnow.mjs
// The key file is written by build.mjs and served at /0bbef4b82ca55d45060b2eaba735d3ae.txt.
const KEY = '0bbef4b82ca55d45060b2eaba735d3ae';
const HOST = 'www.fixmet.co.uk';

const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${urlList.length} URLs, HTTP ${res.status}`);
if (res.status >= 300) process.exit(1);
