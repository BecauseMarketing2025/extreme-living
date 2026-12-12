// Live check of the phone hero + rotating bullets: node mcheck.js <url> <outdir>
const { chromium } = require('playwright-core');
(async () => {
  const [url, out] = process.argv.slice(2);
  const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox'] });
  const res = {};
  const eff = (labels) => labels.map((t) => {
    const el = [...document.querySelectorAll('strong, h4, p, li')].find((e) => e.textContent.trim().startsWith(t));
    if (!el) return null;
    let o = 1, n = el; while (n && n.nodeType === 1) { o *= +getComputedStyle(n).opacity; n = n.parentElement; }
    return +o.toFixed(2);
  });
  const stats = ['$0 down', '21–30 days', 'Tenants placed'];
  const b1 = ['Development-ready land', 'A growth market', 'Homes held for you'];
  for (const [name, vp, dpr] of [['phone', { width: 393, height: 660 }, 2], ['desk', { width: 1280, height: 860 }, 1]]) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: dpr, isMobile: name === 'phone', hasTouch: name === 'phone' });
    const page = await ctx.newPage();
    const errs = []; page.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
    await page.goto(url, { waitUntil: 'load', timeout: 90000 });
    await page.waitForTimeout(2500);
    const r = { errs };
    r.hero = await page.evaluate(() => { const s = document.querySelector('h1').closest('section'); const b = s.getBoundingClientRect(); const btn = [...document.querySelectorAll('a,button')].find((a) => /Check eligibility/.test(a.textContent) && a.getBoundingClientRect().height > 0); return { top: Math.round(b.top), bottom: Math.round(b.bottom), cta: btn ? Math.round(btn.getBoundingClientRect().bottom) : null, vh: innerHeight }; });
    r.stats = [];
    for (let t = 0; t < 6; t++) { r.stats.push(await page.evaluate(eff, stats)); if (name === 'phone' && t === 0) await page.screenshot({ path: `${out}/hero.jpg`, type: 'jpeg', quality: 70 }); await page.waitForTimeout(1500); }
    const y = await page.evaluate((t) => { const el = [...document.querySelectorAll('strong')].find((e) => e.textContent.startsWith(t)); return el ? el.getBoundingClientRect().top + scrollY : -1; }, b1[0]);
    await page.evaluate((yy) => window.scrollTo(0, yy - innerHeight + 160), y);
    await page.waitForTimeout(800);
    r.bullets = [];
    for (let t = 0; t < 8; t++) { r.bullets.push(await page.evaluate(eff, b1)); if (name === 'phone' && t === 1) await page.screenshot({ path: `${out}/bullets.jpg`, type: 'jpeg', quality: 70 }); await page.waitForTimeout(1500); }
    r.sw = await page.evaluate(() => document.documentElement.scrollWidth);
    res[name] = r;
    await ctx.close();
  }
  console.log(JSON.stringify(res));
  await browser.close();
})();
