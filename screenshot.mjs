import puppeteer from 'puppeteer';

const url = process.argv[2] || 'http://localhost:3001';
const label = process.argv[3] || '';

const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: 'networkidle0' });

const dir = './temporary screenshots';
await import('node:fs').then(fs => fs.mkdirSync(dir, { recursive: true }));

const files = await import('node:fs').then(fs => fs.readdirSync(dir));
const nums = files
  .map(f => f.match(/^screenshot-(\d+)/))
  .filter(Boolean)
  .map(m => parseInt(m[1], 10));
const n = (nums.length ? Math.max(...nums) : 0) + 1;
const name = label ? `screenshot-${n}-${label}.png` : `screenshot-${n}.png`;

await page.screenshot({ path: `${dir}/${name}`, fullPage: false });
console.log(`Saved ${dir}/${name}`);

await browser.close();
