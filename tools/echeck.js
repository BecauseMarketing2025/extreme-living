// Live check of the embedded site: node echeck.js <url> <outdir>
const { chromium } = require('playwright-core');
(async () => {
  const [url, out] = process.argv.slice(2);
  const browser = await chromium.launch({ executablePath: process.env.CHROME });
  const res = {};
  for (const [name, opt] of [['phone', { viewport: { width: 393, height: 660 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }], ['desk', { viewport: { width: 1280, height: 860 }, deviceScaleFactor: 1 }]]) {
    const ctx = await browser.newContext(opt);
    const page = await ctx.newPage();
    const errs = []; page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
    page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 200)); });
    const t0 = Date.now();
    await page.goto(url, { waitUntil: 'load', timeout: 90000 });
    let ready = false;
    try { await page.waitForSelector('xl-site[data-ready]', { timeout: 30000 }); ready = true; } catch (e) {}
    const r = { ready, ms: Date.now() - t0, errs };
    await page.waitForTimeout(3000);
    r.top = await page.evaluate(() => {
      const h = document.getElementById('hdr'); const ad = document.getElementById('WIX_ADS');
      return { hdr: h && h.getBoundingClientRect().top, hdrH: h && h.offsetHeight, ad: ad && Math.round(ad.getBoundingClientRect().bottom), xlb: getComputedStyle(document.documentElement).getPropertyValue('--xlb'), sw: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight, imgs: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.src).length };
    });
    await page.screenshot({ path: `${out}/${name}-top.jpg`, type: 'jpeg', quality: 70 });
    // how it works: scroll through in small steps, record the pinned stage's top
    const y0 = await page.evaluate(() => { const s = document.querySelector('#home-how'); return s ? s.getBoundingClientRect().top + scrollY : -1; });
    r.stage = [];
    if (y0 > 0) {
      for (let k = 0; k < 24; k++) {
        await page.evaluate((y) => window.scrollTo(0, y), y0 + k * 120);
        await page.waitForTimeout(120);
        r.stage.push(await page.evaluate(() => { const s = document.querySelector('#stage') || document.querySelector('#home-how .stage'); return s ? Math.round(s.getBoundingClientRect().top) : null; }));
        if (k === 8) await page.screenshot({ path: `${out}/${name}-how.jpg`, type: 'jpeg', quality: 70 });
      }
    }
    res[name] = r;
    await ctx.close();
  }
  console.log(JSON.stringify(res));
  await browser.close();
})();
