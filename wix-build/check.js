// Layout check of preview pages: node check.js <baseUrl> <width> <path...>
const { chromium } = require('playwright');
(async () => {
  const [baseUrl, width, ...paths] = process.argv.slice(2);
  const browser = await chromium.launch({ executablePath: process.env.CHROME });
  const ctx = await browser.newContext({ viewport: { width: +width, height: 900 } });
  for (const p of paths) {
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
    const resp = await page.goto(baseUrl.replace(/\/$/, '') + p, { waitUntil: 'networkidle', timeout: 90000 });
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 700) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(150); }
    await page.waitForTimeout(1200);
    const r = await page.evaluate((W) => {
      const out = { sections: [], issues: [] };
      document.querySelectorAll('section').forEach((s) => {
        const b = s.getBoundingClientRect();
        out.sections.push((s.id || s.className.split(' ')[0]).slice(0, 14) + ':' + Math.round(b.height));
      });
      const all = document.querySelectorAll('body *');
      for (const el of all) {
        const b = el.getBoundingClientRect();
        if (b.right > W + 2 && b.width > 0 && getComputedStyle(el).position !== 'fixed') out.issues.push('overflowX ' + (el.className || el.tagName).toString().slice(0, 40) + ' r=' + Math.round(b.right));
        if (el.tagName === 'IMG' && el.complete && el.naturalWidth === 0) out.issues.push('brokenImg ' + (el.alt || el.src).slice(0, 60));
      }
      document.querySelectorAll('[class*="wrichtext"], .wixui-rich-text').forEach((t) => {
        const b = t.getBoundingClientRect();
        if (t.textContent.trim() && b.height < 4) out.issues.push('zeroText ' + t.textContent.trim().slice(0, 40));
        if (b.width > 0 && b.width < 80 && t.textContent.trim().length > 30) out.issues.push('narrowText w=' + Math.round(b.width) + ' ' + t.textContent.trim().slice(0, 30));
      });
      const fonts = new Set();
      document.querySelectorAll('h1,h2,h3,h4,h6,p').forEach((e) => fonts.add(getComputedStyle(e).fontFamily.split(',')[0] + ' ' + getComputedStyle(e).fontSize));
      out.fonts = [...fonts].slice(0, 12);
      out.issues = [...new Set(out.issues)].slice(0, 25);
      return out;
    }, +width);
    console.log(JSON.stringify({ p, status: resp && resp.status(), h, errs: errs.slice(0, 3), ...r }));
    await page.close();
  }
  await browser.close();
})();
