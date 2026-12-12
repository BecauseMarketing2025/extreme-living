'use strict';
// Patch theme.css tokens for the Xtreme Living brand.
const fs = require('fs');
const f = process.argv[2];
let s = fs.readFileSync(f, 'utf8');
const set = (name, val, all = false) => {
  const re = new RegExp(`(${name.replace(/[-]/g, '\\-')}:\\s*)([^;]+)(;)`, all ? 'g' : '');
  if (!re.test(s)) throw new Error('missing ' + name);
  s = s.replace(re, `$1${val}$3`);
};
const colors = {
  '--wst-base-1-color': '#FBFBFC', '--wst-base-2-color': '#0C1626',
  '--wst-shade-1-color': '#F3F4F6', '--wst-shade-2-color': '#C9CFD8', '--wst-shade-3-color': '#5B6676',
  '--wst-accent-1-color': '#1F3B63', '--wst-accent-2-color': '#0B1729', '--wst-accent-3-color': '#8FB0D8', '--wst-accent-4-color': '#E3E8EF',
};
for (const [k, v] of Object.entries(colors)) set(k, v);
set('--wst-paragraph-1-color', 'var(--wst-shade-3-color)');
set('--wst-paragraph-2-color', 'var(--wst-shade-3-color)');
set('--wst-heading-6-color', 'var(--wst-accent-1-color)');
// Fonts: desktop is the first occurrence, mobile the second.
const SERIF = 'cormorant-garamond-v2';
const SANS = 'manrope';
const fonts = {
  '--wst-heading-1-font': [`normal normal 400 --spx(76)/1.04em ${SERIF}`, `normal normal 400 --spx(42)/1.06em ${SERIF}`],
  '--wst-heading-2-font': [`normal normal 400 --spx(52)/1.1em ${SERIF}`, `normal normal 400 --spx(34)/1.1em ${SERIF}`],
  '--wst-heading-3-font': [`normal normal 400 --spx(28)/1.2em ${SERIF}`, `normal normal 400 --spx(24)/1.2em ${SERIF}`],
  '--wst-heading-4-font': [`normal normal 400 --spx(44)/1.1em ${SERIF}`, `normal normal 400 --spx(34)/1.1em ${SERIF}`],
  '--wst-heading-5-font': [`normal normal 400 --spx(32)/1.2em ${SERIF}`, `normal normal 400 --spx(26)/1.2em ${SERIF}`],
  '--wst-heading-6-font': [`normal normal 600 --spx(12)/1.4em ${SANS}`, `normal normal 600 --spx(11)/1.4em ${SANS}`],
  '--wst-paragraph-1-font': [`normal normal 400 --spx(19)/1.6em ${SANS}`, `normal normal 400 --spx(16)/1.6em ${SANS}`],
  '--wst-paragraph-2-font': [`normal normal 400 --spx(15)/1.65em ${SANS}`, `normal normal 400 --spx(15)/1.6em ${SANS}`],
  '--wst-paragraph-3-font': [`normal normal 400 --spx(13)/1.55em ${SANS}`, `normal normal 400 --spx(12)/1.5em ${SANS}`],
};
for (const [k, [d, m]] of Object.entries(fonts)) {
  let i = 0;
  const re = new RegExp(`(${k}:\\s*)([^;]+)(;)`, 'g');
  s = s.replace(re, (all, a, b, c) => { i += 1; return a + (i === 1 ? d : m) + c; });
  if (i < 2) throw new Error('font occurrences ' + k + ' ' + i);
}
// letter spacing for the eyebrow
if (/--wst-heading-6-letter-spacing:/.test(s)) set('--wst-heading-6-letter-spacing', '0.18em');
// Buttons: square, roomier
for (const slot of ['primary', 'secondary', 'tertiary']) {
  for (const c of ['top-left', 'top-right', 'bottom-left', 'bottom-right']) set(`--wst-button-${slot}-border-${c}-radius`, '--spx(0)');
  set(`--wst-button-${slot}-padding-top`, '--spx(15)');
  set(`--wst-button-${slot}-padding-bottom`, '--spx(15)');
  set(`--wst-button-${slot}-padding-left`, '--spx(26)');
  set(`--wst-button-${slot}-padding-right`, '--spx(26)');
  set(`--wst-button-${slot}-font`, 'var(--wst-paragraph-3-font)');
  set(`--wst-button-${slot}-letter-spacing`, 'var(--wst-paragraph-3-letter-spacing)');
  set(`--wst-button-${slot}-text-decoration`, 'var(--wst-paragraph-3-text-decoration)');
}
set('--wst-button-secondary-background-color', 'rgba(255, 255, 255, 0)');
set('--wst-button-secondary-color', 'var(--wst-base-2-color)');
for (const side of ['left', 'right', 'top', 'bottom']) {
  set(`--wst-button-tertiary-border-${side}-color`, 'rgba(251, 251, 252, 0.7)');
  set(`--wst-button-tertiary-border-${side}-width`, '1px');
}
set('--wst-button-tertiary-color', 'var(--wst-base-1-color)');
fs.writeFileSync(f, s);
console.log('theme ok');
