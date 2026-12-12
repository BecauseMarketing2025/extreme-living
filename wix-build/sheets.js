// Render the five explainer sheets as stills for the native sticky stack: node sheets.js <explainer.html> <outDir>
const { chromium } = require('playwright');
(async () => {
  const [src, out] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 640, height: 1400 }, deviceScaleFactor: 2 });
  await p.goto('file://' + src); await p.waitForTimeout(1500);
  await p.addStyleTag({ content: '.hot,.hcard,#tip{display:none!important}#home-how .stage{translate:none!important;box-shadow:none!important}' });
  await p.evaluate(() => { for (const el of document.querySelectorAll('#stage *')) if (el.childElementCount === 0 && /Tap \+ to explore/.test(el.textContent)) el.textContent = 'How it works'; });
  for (let i = 0; i < 5; i++) {
    await p.evaluate((k) => { document.querySelectorAll('#steps button')[k].click(); }, i);
    await p.waitForTimeout(3000);
    await p.locator('#stage').screenshot({ path: `${out}/sheet-${i + 1}.png` });
  }
  await b.close();
})();
