// Screenshot a preview page at reduced scale: node shot.js <url> <out.jpg> <width> <scale>
const { chromium } = require('playwright');
(async () => {
  const [url, out, width, scale] = process.argv.slice(2);
  const browser = await chromium.launch({ executablePath: process.env.CHROME });
  const ctx = await browser.newContext({ viewport: { width: +width, height: 900 }, deviceScaleFactor: +scale });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
  await page.goto(url, { waitUntil: 'networkidle', timeout: 90000 });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(250); }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1500);
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  await page.screenshot({ path: out, fullPage: true, type: 'jpeg', quality: 40 });
  console.log(JSON.stringify({ h, sw, errs }));
  await browser.close();
})();
