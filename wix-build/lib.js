// Generator for Studio Two pages: turns compact section specs into structure.jsx, layout.css, style.css, unmapped.json.
'use strict';
const MEDIA = require('./media.json');

const D = 1280; // desktop canvas
const M = 390; // mobile canvas
const MQ = '--variants-mqxfr2bo1';

const TYPE = {
  eyebrow: { slot: 'heading-6', tag: 'h6', mb: 18, mmb: 12 },
  h1: { slot: 'heading-1', tag: 'h1', mb: 28, mmb: 18 },
  h2: { slot: 'heading-2', tag: 'h2', mb: 22, mmb: 14 },
  h3: { slot: 'heading-3', tag: 'h3', mb: 10, mmb: 8 },
  stat: { slot: 'heading-4', tag: 'h4', mb: 6, mmb: 4 },
  lead: { slot: 'paragraph-1', tag: 'p', mb: 36, mmb: 24 },
  p: { slot: 'paragraph-2', tag: 'p', mb: 18, mmb: 14 },
  note: { slot: 'paragraph-3', tag: 'p', mb: 18, mmb: 12 },
};

const TONES = {
  paper: { bg: 'var(--wst-base-1-color)', card: '#FFFFFF', dark: false },
  light: { bg: 'var(--wst-shade-1-color)', card: '#FFFFFF', dark: false },
  dark: { bg: 'var(--wst-accent-2-color)', card: '#13233B', dark: true },
  navy: { bg: 'var(--wst-base-2-color)', card: '#16243A', dark: true },
};

const esc = (s) => String(s).replace(/&(?![a-z#0-9]+;)/gi, '&amp;');
const jstr = (s) => JSON.stringify(s);

function img(name) {
  const m = MEDIA[name];
  if (!m) throw new Error('no media ' + name);
  return m;
}

class Ctx {
  constructor(prefix) {
    this.prefix = prefix;
    this.n = 0;
    this.layout = [];
    this.mlayout = [];
    this.style = [];
    this.mstyle = [];
    this.imports = new Set();
    this.anchors = {};
    this.interactions = [];
    this.conditions = {};
  }
  id(tag) {
    this.n += 1;
    return `${this.prefix}${tag}${this.n}`;
  }
  L(cls, body) { this.layout.push(`.${cls} {\n    --spx-ref-width: ${D};\n    --spx-resolver-type: scale;\n${body}\n}`); }
  ML(cls, body) { this.mlayout.push(`    .${cls} {\n        --spx-ref-width: ${M};\n        --spx-resolver-type: scale;\n${body.replace(/^/gm, '    ')}\n    }`); }
  S(sel, body) { this.style.push(`${sel} {\n    --spx-ref-width: ${D};\n    --spx-resolver-type: scale;\n${body}\n}`); }
  MS(sel, body) { this.mstyle.push(`    ${sel} {\n        --spx-ref-width: ${M};\n        --spx-resolver-type: scale;\n${body.replace(/^/gm, '    ')}\n    }`); }
  SRaw(sel, body) { this.style.push(`${sel} {\n${body}\n}`); }
}

const icWrap = (body) => `    @origami-target internal-container-content-wrapper {\n${body.replace(/^/gm, '    ')}\n    }`;
const cols = (n) => Array(n).fill('minmax(0px, 1fr)').join(' ');
const rowsBands = (n) => (n <= 1 ? '1fr' : Array(n - 1).fill('min-content').join(' ') + ' 1fr');

function bgLayout(ctx, cls) {
  const b = 'width: auto;\n    height: auto;\n    align-self: stretch;\n    justify-self: stretch;\n    grid-row: 1 / -1;\n    grid-column: 1 / -1;\n    position: relative;';
  ctx.L(cls, '    ' + b);
  ctx.ML(cls, '    ' + b);
}

function bgPaint(ctx, cls, color, opts = {}) {
  if (opts.image) {
    ctx.S('.' + cls, `    --backgroundColor: ${color};\n    --backgroundImage: none;\n    --backgroundColorOpacity: 1;\n    --backgroundMediaOpacity: ${opts.mediaOpacity ?? 1}`);
  } else {
    ctx.S('.' + cls, `    --backgroundColor: ${color};\n    --backgroundImage: none;\n    --backgroundColorOpacity: 1`);
  }
}

function typeStyle(ctx, cls, kind, dark, align) {
  const t = TYPE[kind];
  const s = t.slot;
  let color = `var(--wst-${s}-color)`;
  if (dark) color = kind === 'eyebrow' ? 'var(--wst-accent-3-color)' : kind === 'note' || kind === 'p' || kind === 'lead' ? '#C9D3E1' : 'var(--wst-base-1-color)';
  ctx.S('.' + cls, `    font: var(--wst-${s}-font);\n    color: ${color};\n    letter-spacing: var(--wst-${s}-letter-spacing);\n    text-decoration: var(--wst-${s}-text-decoration);\n    text-align: ${align || 'start'}`);
}

function htmlFor(kind, text) {
  const t = TYPE[kind];
  const parts = Array.isArray(text) ? text : [text];
  return parts.map((x) => `<${t.tag}>${esc(x)}</${t.tag}>`).join('');
}

// Place an element in a one-column vertical grid band.
function bandItem(ctx, cls, row, o) {
  const w = o.w || '100%';
  const mw = o.mw || '100%';
  const js = o.center ? 'center' : 'start';
  ctx.L(cls, `    width: ${w};\n    height: ${o.h || 'auto'};\n    min-width: 0px;\n    grid-row: ${row} / ${row + 1};\n    grid-column: 1 / 2;\n    align-self: start;\n    justify-self: ${js};\n    margin-top: --spx(0);\n    margin-bottom: --spx(${o.mb});\n    margin-left: --spx(0);\n    margin-right: --spx(0);\n    position: relative${o.extra ? ';\n' + o.extra : ''}`);
  ctx.ML(cls, `    width: ${mw};\n    height: ${o.mh || 'auto'};\n    min-width: 0px;\n    grid-row: ${row} / ${row + 1};\n    grid-column: 1 / 2;\n    align-self: start;\n    justify-self: ${js};\n    margin-top: 0px;\n    margin-bottom: ${o.mmb}px;\n    margin-left: 0px;\n    margin-right: 0px;\n    position: relative${o.mextra ? ';\n' + o.mextra : ''}`);
}

// Mobile-only rotator: items stacked in one grid cell; on phones each fades in for ROT_S seconds in turn
// (a looping Wix time effect started when the box enters view). On desktop the entry is disabled.
const ROT_S = 4;
const MOBILE_Q = '(max-width: 1023px)';
// Phones only (media condition). Each item fades in, holds and fades out (one FadeIn played forward then
// back, eased so it holds), then hands over to the next with an animationEnd chain; the last hands back to the box,
// whose short no-fill effect restarts the loop. Each item has a single effect, so its rest state stays hidden.
// The loop's starter is an empty sibling of the items: animationend bubbles, so it must not be their ancestor.
function rotStarter(ctx, key) {
  ctx.imports.add('BoxContainer');
  ctx.imports.add('InternalContainer');
  const rule = `    width: 100%;\n    height: 0px;\n    min-width: 0px;\n    grid-row: 1 / 2;\n    grid-column: 1 / 2;\n    align-self: start;\n    justify-self: stretch;\n    position: relative`;
  ctx.L(key, rule);
  ctx.ML(key, rule);
  ctx.L(key + 'ic', `    min-width: --spx(0);\n${icWrap('display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: auto;\npadding-top: 0px;\npadding-bottom: 0px;\npadding-left: 0px;\npadding-right: 0px')}`);
  ctx.ML(key + 'ic', `    min-width: --spx(0);\n${icWrap('display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: auto;\npadding-top: 0px;\npadding-bottom: 0px;\npadding-left: 0px;\npadding-right: 0px')}`);
  return `<BoxContainer id="${key}" className="${key}" children={<InternalContainer className="${key}ic" />} />`;
}
// Wrap a rotating item: the wrapper fades in, the item itself fades out (two elements, so the two effects never
// fight over one element's opacity). The wrapper takes the item's placement; the item fills it.
function rotWrap(ctx, key, jsx, placeD, placeM) {
  const w = key + 'w';
  ctx.L(w, placeD);
  ctx.ML(w, placeM);
  const fill = `    width: 100%;\n    height: auto;\n    min-width: 0px;\n    grid-row: 1 / 2;\n    grid-column: 1 / 2;\n    align-self: stretch;\n    justify-self: stretch;\n    position: relative`;
  ctx.L(key, fill);
  ctx.ML(key, fill);
  const g = `    min-width: --spx(0);\n${icWrap('display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: auto;\npadding-top: 0px;\npadding-bottom: 0px;\npadding-left: 0px;\npadding-right: 0px')}`;
  ctx.L(w + 'ic', g);
  ctx.ML(w + 'ic', g);
  return `<BoxContainer id="${w}" className="${w}" children={<InternalContainer className="${w}ic">\n${jsx}\n</InternalContainer>} />`;
}
function rotLoop(ctx, boxKey, keys) {
  ctx.conditions['variants-mqxfr2bo1'] = { type: 'media', predicate: MOBILE_Q };
  const C = ['variants-mqxfr2bo1']; // condition key must be the site's breakpoint variant id
  const st = boxKey + 'st';
  const S = `effects-${st}-rotstart`;
  const E = (k) => `effects-${k}-rot`;
  const start = () => ({ key: st, selector: '.' + st, effectId: S, conditions: C, namedEffect: { type: 'FadeIn' }, duration: 300, fill: 'none' });
  const IN = 600, HOLD = ROT_S * 1000 - 2 * IN;
  const item = (k) => [
    { key: k + 'w', selector: '.' + k + 'w', effectId: `effects-${k}w-rotin`, conditions: C, namedEffect: { type: 'FadeIn' }, duration: IN, fill: 'backwards' },
    { key: k, selector: '.' + k, effectId: E(k), conditions: C, namedEffect: { type: 'FadeIn' }, reversed: true, delay: IN + HOLD, duration: IN, fill: 'forwards' },
  ];
  ctx.interactions.push({ trigger: 'viewEnter', key: boxKey, selector: '.' + boxKey, params: { threshold: 0.01 }, conditions: C, effects: [start()] });
  ctx.interactions.push({ trigger: 'animationEnd', key: st, selector: '.' + st, params: { effectId: S }, conditions: C, effects: item(keys[0]) });
  keys.forEach((k, i) => {
    ctx.interactions.push({ trigger: 'animationEnd', key: k, selector: '.' + k, params: { effectId: E(k) }, conditions: C, effects: i < keys.length - 1 ? item(keys[i + 1]) : [start()] });
  });
}

// ---- block renderers: return { jsx, mb, mmb } and register CSS; placement done by caller via place(row,last)
function renderBlock(ctx, b, tone, opts = {}) {
  const dark = TONES[tone].dark;
  if (b.t in TYPE) {
    const cls = ctx.id('t');
    ctx.imports.add('WRichText');
    typeStyle(ctx, cls, b.t, dark, opts.center ? 'center' : b.align);
    const html = b.html || htmlFor(b.t, b.x);
    return {
      cls,
      jsx: `<WRichText className="${cls}" richText={{ id: ${jstr('dataItem-' + cls)}, html: ${jstr(html)}, type: 'Builder.RichText' }} />`,
      mb: b.mb ?? TYPE[b.t].mb,
      mmb: b.mmb ?? TYPE[b.t].mmb,
      w: b.w,
    };
  }
  if (b.t === 'buttons') return renderButtons(ctx, b, tone, opts);
  if (b.t === 'cards') return renderCards(ctx, b, tone);
  if (b.t === 'image') return renderImage(ctx, b);
  if (b.t === 'video') return renderVideo(ctx, b);
  if (b.t === 'form') return renderForm(ctx, b);
  if (b.t === 'embed') return renderEmbed(ctx, b);
  if (b.t === 'steps') return renderSteps(ctx, b, tone);
  if (b.t === 'explainer') return renderExplainer(ctx, b, tone);
  throw new Error('unknown block ' + b.t);
}

function renderButtons(ctx, b, tone, opts) {
  ctx.imports.add('Button');
  ctx.imports.add('BoxContainer');
  ctx.imports.add('InternalContainer');
  const box = ctx.id('bb');
  const ic = box + 'ic';
  const dark = TONES[tone].dark;
  const btns = b.items.map((it, i) => {
    const cls = ctx.id('btn');
    const slot = it.style || (i === 0 ? 'primary' : dark ? 'tertiary' : 'secondary');
    ctx.SRaw('.' + cls, `    @apply --button-${slot};\n    --preset: baseButton`);
    ctx.SRaw('.' + cls + ' .label', `    @apply --button-${slot}-label`);
    const last = i === b.items.length - 1;
    const w = it.w || 230;
    ctx.L(cls, `    align-self: start;\n    order: ${i + 1};\n    width: --spx(${w});\n    height: auto;\n    min-width: 0px;\n    margin-right: --spx(${last ? 0 : 14});\n    margin-bottom: --spx(0);\n    position: relative`);
    ctx.ML(cls, `    align-self: start;\n    order: ${i + 1};\n    width: 100%;\n    height: auto;\n    min-width: 0px;\n    margin-right: 0px;\n    margin-bottom: ${last ? 0 : 12}px;\n    position: relative`);
    const link = it.href.startsWith('http') ? `{ type: 'ExternalLink', id: ${jstr('dataItem-' + cls + 'l')}, url: ${jstr(it.href)}, target: '_blank' }` : `{ target: '_self', href: ${jstr(it.href)} }`;
    return `<Button className="${cls}" label={${jstr(it.label)}} link={${link}} />`;
  });
  ctx.L(ic, `    min-width: --spx(0);\n${icWrap('display: flex;\nflex-direction: row;\npadding-top: --spx(0);\npadding-bottom: --spx(0);\npadding-left: --spx(0);\npadding-right: --spx(0)')}`);
  ctx.ML(ic, `    min-width: --spx(0);\n${icWrap('display: flex;\nflex-direction: column;\npadding-top: 0px;\npadding-bottom: 0px;\npadding-left: 0px;\npadding-right: 0px')}`);
  const jsx = `<BoxContainer className="${box}" children={<InternalContainer className="${ic}">\n${btns.join('\n')}\n</InternalContainer>} />`;
  return { cls: box, jsx, mb: b.mb ?? 0, mmb: b.mmb ?? 0, w: 'max-content', mw: '100%', box: true, extra: '    min-height: 0px' };
}

function renderImage(ctx, b) {
  ctx.imports.add('Image');
  const cls = ctx.id('img');
  const m = img(b.src);
  ctx.S('.' + cls, '    --opacity: 1');
  return {
    cls,
    jsx: `<Image id="${cls}" className="${cls}" displayMode={${jstr(b.fit ? 'fit' : 'fill')}} image={{ name: ${jstr(b.src)}, uri: ${jstr(m.uri)}, width: ${m.w}, height: ${m.h}, alt: ${jstr(b.alt || '')}, type: 'Builder.Image' }} />`,
    mb: b.mb ?? 0,
    mmb: b.mmb ?? 0,
    h: b.h || 480,
    mh: b.mh || 260,
    image: true,
  };
}

function renderVideo(ctx, b) {
  ctx.imports.add('VideoUpload');
  ctx.imports.add('media');
  const cls = ctx.id('vid');
  const vid = MEDIA._video[b.video];
  const poster = img(b.poster);
  ctx.S('.' + cls, '    --boxShadow: none');
  const v = `{ type: 'Builder.Video', name: ${jstr(b.video + '.mp4')}, uri: ${jstr(vid)}, hasAudio: ${b.audio ? 'true' : 'false'}, url: media.getVideoUrl(${jstr('wix:video://v1/' + vid)}).url, sources: [], adaptiveSources: [], poster: { name: ${jstr(b.poster)}, uri: ${jstr(poster.uri)}, width: ${poster.w}, height: ${poster.h}, type: 'Builder.Image' } }`;
  return {
    cls,
    jsx: `<VideoUpload className="${cls}" enableControls={true} autoplay={${b.autoplay ? 'true' : 'false'}} mute={${b.autoplay ? 'true' : 'false'}} loop={${b.autoplay ? 'true' : 'false'}} video={${v}} />`,
    mb: b.mb ?? 0,
    mmb: b.mmb ?? 0,
    h: b.h || 560,
    mh: b.mh || 210,
    image: true,
  };
}

function renderForm(ctx, b) {
  ctx.imports.add('Form');
  const cls = ctx.id('form');
  const fid = b.formId ? ` formId={${jstr(b.formId)}}` : '';
  return { cls, jsx: `<Form className="${cls}"${fid} />`, mb: 0, mmb: 0 };
}

// An HTML embed (iframe) of a hosted page, sized like an image band.
function renderEmbed(ctx, b) {
  ctx.imports.add('HTMLComponent');
  const cls = ctx.id('emb');
  return {
    cls,
    jsx: `<HTMLComponent className="${cls}" sourceType="external" url={${jstr(b.url)}} scrolling="no" a11y={{ ariaLabel: ${jstr(b.label || '')} }} />`,
    mb: b.mb ?? 0, mmb: b.mmb ?? 0, h: b.h || 600, mh: b.mh || 600, image: true,
  };
}

// Steps: one box per step. The drawing pins (position: sticky) while that step's text scrolls
// beneath it; the next step's drawing then pushes it away, so the sheets advance in order.
function renderSteps(ctx, b, tone) {
  ctx.imports.add('BoxContainer');
  ctx.imports.add('InternalContainer');
  const top = b.top ?? 16, mtop = b.mtop ?? 8; // Wix already offsets sticky items by its 50px banner
  const out = b.items.map((it, i) => {
    const cb = ctx.id('st');
    const cic = cb + 'ic';
    const im = renderImage(ctx, { src: it.img, alt: it.alt || it.title });
    const texts = [];
    texts.push({ t: 'eyebrow', x: `Step ${i + 1} of ${b.items.length}`, mb: 12, mmb: 10 });
    texts.push({ t: 'h3', x: it.title, mb: 12, mmb: 10 });
    texts.push({ t: 'p', x: it.text, mb: it.list ? 18 : 0, mmb: it.list ? 14 : 0 });
    if (it.list) texts.push({ t: 'p', html: '<ul>' + it.list.map((l) => `<li><p><strong>${esc(l[0])}.</strong> ${esc(l[1])}</p></li>`).join('') + '</ul>', mb: 0, mmb: 0 });
    const rt = texts.map((t) => renderBlock(ctx, t, tone));
    const n = rt.length;
    rt.forEach((r, j) => {
      const last = j === n - 1;
      ctx.L(r.cls, `    width: 100%;\n    height: auto;\n    min-width: 0px;\n    grid-row: ${j + 1} / ${j + 2};\n    grid-column: 1 / 2;\n    align-self: start;\n    justify-self: start;\n    margin-top: --spx(0);\n    margin-bottom: --spx(${last ? 0 : r.mb});\n    margin-left: --spx(0);\n    margin-right: --spx(0);\n    position: relative`);
      ctx.ML(r.cls, `    width: 100%;\n    height: auto;\n    min-width: 0px;\n    grid-row: ${j + 2} / ${j + 3};\n    grid-column: 1 / 2;\n    align-self: start;\n    justify-self: start;\n    margin-top: 0px;\n    margin-bottom: ${last ? 0 : r.mmb}px;\n    margin-left: 0px;\n    margin-right: 0px;\n    position: relative`);
    });
    ctx.L(im.cls, `    width: 100%;\n    height: --spx(${b.h || 420});\n    min-width: 0px;\n    grid-row: 1 / ${n + 1};\n    grid-column: 2 / 3;\n    align-self: start;\n    justify-self: stretch;\n    margin-top: 0px;\n    margin-bottom: 0px;\n    margin-left: 0px;\n    margin-right: 0px;\n    position: sticky;\n    top: ${top}px;\n    z-index: 1`);
    ctx.ML(im.cls, `    width: 100%;\n    height: ${b.mh || 262}px;\n    min-width: 0px;\n    grid-row: 1 / 2;\n    grid-column: 1 / 2;\n    align-self: start;\n    justify-self: stretch;\n    margin-top: 0px;\n    margin-bottom: 20px;\n    margin-left: 0px;\n    margin-right: 0px;\n    position: sticky;\n    top: ${mtop}px;\n    z-index: 1`);
    const lastStep = i === b.items.length - 1;
    ctx.L(cb, `    width: 100%;\n    height: auto;\n    min-width: 0px;\n    grid-row: ${i + 1} / ${i + 2};\n    grid-column: 1 / 2;\n    align-self: stretch;\n    justify-self: stretch;\n    position: relative`);
    ctx.ML(cb, `    width: 100%;\n    height: auto;\n    min-width: 0px;\n    grid-row: ${i + 1} / ${i + 2};\n    grid-column: 1 / 2;\n    align-self: stretch;\n    justify-self: stretch;\n    position: relative`);
    ctx.L(cic, `    min-width: --spx(0);\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 5fr) minmax(0px, 7fr);\ngrid-template-rows: ${Array(n).fill('min-content').join(' ')};\ncolumn-gap: --spx(64);\nrow-gap: --spx(0);\npadding-top: --spx(${i ? 64 : 0});\npadding-bottom: --spx(${lastStep ? 0 : 160});\npadding-left: --spx(0);\npadding-right: --spx(0)`)}`);
    ctx.ML(cic, `    min-width: --spx(0);\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: ${Array(n + 1).fill('min-content').join(' ')};\ncolumn-gap: 0px;\nrow-gap: 0px;\npadding-top: ${i ? 28 : 0}px;\npadding-bottom: ${lastStep ? 8 : 72}px;\npadding-left: 0px;\npadding-right: 0px`)}`);
    return `<BoxContainer className="${cb}" children={<InternalContainer className="${cic}">\n${im.jsx}\n${rt.map((x) => x.jsx).join('\n')}\n</InternalContainer>} />`;
  });
  const box = ctx.id('sts');
  const ic = box + 'ic';
  ctx.L(ic, `    min-width: --spx(0);\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: ${Array(b.items.length).fill('auto').join(' ')};\npadding-top: --spx(0);\npadding-bottom: --spx(0);\npadding-left: --spx(0);\npadding-right: --spx(0)`)}`);
  ctx.ML(ic, `    min-width: --spx(0);\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: ${Array(b.items.length).fill('auto').join(' ')};\npadding-top: 0px;\npadding-bottom: 0px;\npadding-left: 0px;\npadding-right: 0px`)}`);
  return { cls: box, jsx: `<BoxContainer className="${box}" children={<InternalContainer className="${ic}">\n${out.join('\n')}\n</InternalContainer>} />`, mb: b.mb ?? 0, mmb: b.mmb ?? 0 };
}

// Explainer: ONE drawing container pinned with position: sticky (native, no script) holding the five
// sheets stacked; each step's text scrolls beneath it and, as it passes, scrubs its sheet in
// (a Wix viewProgress FadeScroll), so the drawing changes sheet by sheet in order.
function renderExplainer(ctx, b, tone) {
  ctx.imports.add('BoxContainer');
  ctx.imports.add('InternalContainer');
  const N = b.items.length, h = b.h || 560, mh = b.mh || 380;
  const box = ctx.id('ex'), ic = box + 'ic', stage = ctx.id('exs'), sic = stage + 'ic', sbg = stage + 'bg';
  ctx.imports.add('Background');
  // stacked sheets
  const sheets = b.items.map((it, i) => {
    const im = renderImage(ctx, { fit: true, src: it.img, alt: i === 0 ? 'Drawing of the program, sheet by sheet: ' + b.items.map((x) => x.title).join(', ') : '' });
    const rule = (hh) => `    width: 100%;\n    height: ${hh};\n    min-width: 0px;\n    grid-row: 1 / 2;\n    grid-column: 1 / 2;\n    align-self: start;\n    justify-self: stretch;\n    position: relative`;
    ctx.L(im.cls, rule(`--spx(${h})`));
    ctx.ML(im.cls, rule(`${mh}px`));
    return im;
  });
  bgLayout(ctx, sbg);
  bgPaint(ctx, sbg, TONES[tone].bg);
  ctx.L(stage, `    width: 100%;\n    height: auto;\n    min-width: 0px;\n    grid-row: 1 / ${N + 1};\n    grid-column: 2 / 3;\n    align-self: start;\n    justify-self: stretch;\n    position: sticky;\n    top: ${b.top ?? 16}px;\n    z-index: 1`);
  ctx.ML(stage, `    width: 100%;\n    height: auto;\n    min-width: 0px;\n    grid-row: 1 / 2;\n    grid-column: 1 / 2;\n    align-self: start;\n    justify-self: stretch;\n    position: sticky;\n    top: ${b.mtop ?? 0}px;\n    z-index: 1`);
  ctx.L(sic, `    min-width: --spx(0);\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: auto;\npadding-top: --spx(0);\npadding-bottom: --spx(0);\npadding-left: --spx(0);\npadding-right: --spx(0)`)}`);
  ctx.ML(sic, `    min-width: --spx(0);\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: auto;\npadding-top: 10px;\npadding-bottom: 18px;\npadding-left: 0px;\npadding-right: 0px`)}`);
  const stageJsx = `<BoxContainer className="${stage}" children={<InternalContainer className="${sic}" backgroundLayer={[<Background className="${sbg}" />]}>\n${sheets.map((x) => x.jsx).join('\n')}\n</InternalContainer>} />`;
  // steps
  const steps = b.items.map((it, i) => {
    const cb = ctx.id('exp');
    const cic = cb + 'ic';
    const texts = [
      { t: 'eyebrow', x: `Step ${i + 1} of ${N}`, mb: 12, mmb: 10 },
      { t: 'h3', x: it.title, mb: 12, mmb: 10 },
      { t: 'p', x: it.text, mb: 18, mmb: 14 },
    ];
    const rt = texts.map((t) => renderBlock(ctx, t, tone));
    rt[0].jsx = rt[0].jsx.replace('<WRichText className=', `<WRichText id="${rt[0].cls}" className=`);
    placeColumn(ctx, rt);
    // bullets: a list on desktop; on phones one line at a time, fading to the next
    const rot = renderRotator(ctx, it.list.map((l) => `<ul><li><p><strong>${esc(l[0])}.</strong> ${esc(l[1])}</p></li></ul>`), tone, 4);
    rt.push(rot);
    rotLoop(ctx, rot.cls, rot.keys);
    const last = i === N - 1;
    ctx.L(cb, `    width: 100%;\n    height: auto;\n    min-width: 0px;\n    grid-row: ${i + 1} / ${i + 2};\n    grid-column: 1 / 2;\n    align-self: stretch;\n    justify-self: stretch;\n    position: relative`);
    ctx.ML(cb, `    width: 100%;\n    height: auto;\n    min-width: 0px;\n    grid-row: ${i + 2} / ${i + 3};\n    grid-column: 1 / 2;\n    align-self: stretch;\n    justify-self: stretch;\n    position: relative`);
    ctx.L(cic, `    min-width: --spx(0);\n    min-height: --spx(${last ? 360 : b.stepH || 460});\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: ${rowsBands(rt.length)};\npadding-top: --spx(${i ? 40 : 24});\npadding-bottom: --spx(24);\npadding-left: --spx(0);\npadding-right: --spx(0)`)}`);
    ctx.ML(cic, `    min-width: --spx(0);\n    min-height: ${last ? 240 : b.mstepH || 0}px;\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: ${rowsBands(rt.length)};\npadding-top: ${i ? 44 : 20}px;\npadding-bottom: 8px;\npadding-left: 0px;\npadding-right: 0px`)}`);
    if (i > 0) {
      ctx.interactions.push({
        trigger: 'viewProgress', key: rt[0].cls, selector: '.' + rt[0].cls,
        effects: [{ key: sheets[i].cls, selector: '.' + sheets[i].cls, effectId: `effects-${sheets[i].cls}-sheet`, fill: 'both',
          rangeStart: { name: 'cover', offset: { value: b.from ?? 22, unit: 'percentage' } },
          rangeEnd: { name: 'cover', offset: { value: b.to ?? 32, unit: 'percentage' } },
          namedEffect: { type: 'FadeScroll', range: 'in', opacity: 0 } }],
      });
    }
    return `<BoxContainer id="${cb}" className="${cb}" children={<InternalContainer className="${cic}">\n${rt.map((x) => x.jsx).join('\n')}\n</InternalContainer>} />`;
  });
  ctx.L(ic, `    min-width: --spx(0);\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 5fr) minmax(0px, 7fr);\ngrid-template-rows: ${Array(N).fill('auto').join(' ')};\ncolumn-gap: --spx(64);\nrow-gap: --spx(0);\npadding-top: --spx(0);\npadding-bottom: --spx(0);\npadding-left: --spx(0);\npadding-right: --spx(0)`)}`);
  ctx.ML(ic, `    min-width: --spx(0);\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: ${Array(N + 1).fill('auto').join(' ')};\ncolumn-gap: 0px;\nrow-gap: 0px;\npadding-top: 0px;\npadding-bottom: 0px;\npadding-left: 0px;\npadding-right: 0px`)}`);
  return { cls: box, jsx: `<BoxContainer className="${box}" children={<InternalContainer className="${ic}">\n${stageJsx}\n${steps.join('\n')}\n</InternalContainer>} />`, mb: b.mb ?? 0, mmb: b.mmb ?? 0 };
}

// A box shown on phones only: text items stacked in one cell, rotating with a fade.
function renderRotator(ctx, htmls, tone, row) {
  const box = ctx.id('rot'), ic = box + 'ic';
  const items = htmls.map((h, i) => {
    const r = renderBlock(ctx, { t: 'p', html: h }, tone);
    const rule = (row, mb) => `    width: 100%;\n    height: auto;\n    min-width: 0px;\n    grid-row: ${row} / ${row + 1};\n    grid-column: 1 / 2;\n    align-self: start;\n    justify-self: stretch;\n    margin-bottom: ${mb};\n    position: relative`;
    r.jsx = rotWrap(ctx, r.cls, r.jsx.replace('<WRichText className=', `<WRichText id="${r.cls}" className=`), rule(i + 1, i === htmls.length - 1 ? '--spx(0)' : '--spx(8)'), rule(1, '0px'));
    return r;
  });
  const place = `    width: 100%;\n    height: auto;\n    min-width: 0px;\n    grid-row: ${row} / ${row + 1};\n    grid-column: 1 / 2;\n    align-self: start;\n    justify-self: stretch;\n    position: relative`;
  ctx.L(box, place);
  ctx.ML(box, place);
  const g = (pad, rows) => `    min-width: --spx(0);\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: ${rows};\npadding-top: ${pad};\npadding-bottom: ${pad};\npadding-left: ${pad};\npadding-right: ${pad}`)}`;
  ctx.L(ic, g('--spx(0)', htmls.map(() => 'auto').join(' ')));
  ctx.ML(ic, g('0px', 'auto'));
  return { cls: box, keys: items.map((x) => x.cls), jsx: `<BoxContainer id="${box}" className="${box}" children={<InternalContainer className="${ic}">\n${items.map((x) => x.jsx).join('\n')}\n${rotStarter(ctx, box + 'st')}\n</InternalContainer>} />` };
}

// Cards: a grid of boxes, each a column of text blocks.
function renderCards(ctx, b, tone) {
  ctx.imports.add('BoxContainer');
  ctx.imports.add('InternalContainer');
  ctx.imports.add('Background');
  const n = b.cols || 3;
  const box = ctx.id('cg');
  const ic = box + 'ic';
  const items = b.items;
  const rowsN = Math.ceil(items.length / n);
  const cardColor = b.card || TONES[tone].card;
  const cardTone = b.cardTone || (TONES[tone].dark ? 'dark' : 'paper');
  const gap = b.gap ?? 24;
  const pad = b.pad ?? 36;
  const rotKeys = [];
  const out = items.map((it, i) => {
    const r = Math.floor(i / n) + 1;
    const c = (i % n) + 1;
    const cb = ctx.id('cd');
    const cic = cb + 'ic';
    const cbg = cb + 'bg';
    const blocks = [];
    if (it.img) blocks.push({ t: 'image', src: it.img, h: it.imgH || 220, mh: it.imgMH || 200, mb: 22, mmb: 16 });
    if (it.k) blocks.push({ t: 'eyebrow', x: it.k, mb: 12 });
    if (it.stat) blocks.push({ t: 'stat', x: it.stat, mb: 8 });
    if (it.title) blocks.push({ t: 'h3', x: it.title, mb: 10 });
    if (it.text) blocks.push({ t: 'p', x: it.text, mb: 0 });
    if (it.list) blocks.push({ t: 'p', html: '<ul>' + it.list.map((l) => `<li><p>${esc(l)}</p></li>`).join('') + '</ul>', mb: 0 });
    const rendered = blocks.map((bl) => renderBlock(ctx, bl, cardTone));
    rendered.forEach((rb, j) => {
      const last = j === rendered.length - 1;
      const mb = last ? 0 : rb.mb;
      const mmb = last ? 0 : rb.mmb;
      if (rb.image) {
        bandItem(ctx, rb.cls, j + 1, { mb, mmb, h: `--spx(${rb.h})`, mh: `${rb.mh}px` });
      } else bandItem(ctx, rb.cls, j + 1, { mb, mmb });
    });
    const imgFlush = !!it.img;
    ctx.L(cic, `    min-width: --spx(0);\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: ${rowsBands(rendered.length)};\npadding-top: --spx(${imgFlush ? 0 : pad});\npadding-bottom: --spx(${pad});\npadding-left: --spx(${imgFlush ? 0 : pad});\npadding-right: --spx(${imgFlush ? 0 : pad})`)}`);
    ctx.ML(cic, `    min-width: --spx(0);\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: ${rowsBands(rendered.length)};\npadding-top: ${imgFlush ? 0 : 24}px;\npadding-bottom: 24px;\npadding-left: ${imgFlush ? 0 : 22}px;\npadding-right: ${imgFlush ? 0 : 22}px`)}`);
    bgLayout(ctx, cbg);
    bgPaint(ctx, cbg, imgFlush && b.flush ? 'transparent' : cardColor);
    const placeD = `    width: 100%;\n    height: auto;\n    min-width: 0px;\n    grid-row: ${r} / ${r + 1};\n    grid-column: ${c} / ${c + 1};\n    align-self: stretch;\n    justify-self: stretch;\n    position: relative`;
    const cardJsx = `<BoxContainer ${b.mrotate ? `id="${cb}" ` : ''}className="${cb}" children={<InternalContainer className="${cic}" backgroundLayer={[<Background className="${cbg}" />]}>\n${rendered.map((x) => x.jsx).join('\n')}\n</InternalContainer>} />`;
    if (b.mrotate) {
      rotKeys.push(cb);
      return rotWrap(ctx, cb, cardJsx, placeD, `    width: 100%;\n    height: auto;\n    min-width: 0px;\n    grid-row: 1 / 2;\n    grid-column: 1 / 2;\n    align-self: stretch;\n    justify-self: stretch;\n    position: relative`);
    }
    ctx.L(cb, placeD);
    ctx.ML(cb, `    width: 100%;\n    height: auto;\n    min-width: 0px;\n    grid-row: ${Math.floor(i / (b.mcols || 1)) + 1} / ${Math.floor(i / (b.mcols || 1)) + 2};\n    grid-column: ${(i % (b.mcols || 1)) + 1} / ${(i % (b.mcols || 1)) + 2};\n    align-self: stretch;\n    justify-self: stretch;\n    position: relative`);
    return cardJsx;
  });
  const mcols = b.mrotate ? 1 : b.mcols || 1;
  ctx.L(ic, `    min-width: --spx(0);\n${icWrap(`display: grid;\ngrid-template-columns: ${cols(n)};\ngrid-template-rows: ${Array(rowsN).fill('auto').join(' ')};\nrow-gap: --spx(${gap});\ncolumn-gap: --spx(${gap});\npadding-top: --spx(0);\npadding-bottom: --spx(0);\npadding-left: --spx(0);\npadding-right: --spx(0)`)}`);
  ctx.ML(ic, `    min-width: --spx(0);\n${icWrap(`display: grid;\ngrid-template-columns: ${cols(mcols)};\ngrid-template-rows: ${b.mrotate ? 'auto' : Array(Math.ceil(items.length / mcols)).fill('auto').join(' ')};\nrow-gap: 14px;\ncolumn-gap: 14px;\npadding-top: 0px;\npadding-bottom: 0px;\npadding-left: 0px;\npadding-right: 0px`)}`);
  if (b.mrotate) { rotLoop(ctx, box, rotKeys); out.push(rotStarter(ctx, box + 'st')); }
  return { cls: box, jsx: `<BoxContainer ${b.mrotate ? `id="${box}" ` : ''}className="${box}" children={<InternalContainer className="${ic}">\n${out.join('\n')}\n</InternalContainer>} />`, mb: b.mb ?? 0, mmb: b.mmb ?? 0 };
}

// Place a list of rendered blocks into a one-column grid container (section canvas or cell)
function placeColumn(ctx, rendered) {
  rendered.forEach((rb, j) => {
    const last = j === rendered.length - 1;
    const mb = last ? 0 : rb.mb;
    const mmb = last ? 0 : rb.mmb;
    if (rb.image) {
      bandItem(ctx, rb.cls, j + 1, { mb, mmb, h: `--spx(${rb.h})`, mh: `${rb.mh}px` });
    } else {
      bandItem(ctx, rb.cls, j + 1, { mb, mmb, w: rb.w || '100%', mw: rb.mw || '100%', center: rb.center, extra: rb.extra, mextra: rb.mextra ?? rb.extra });
    }
  });
}

function section(ctx, spec, idx) {
  const sid = spec.id || ctx.id('s');
  const ic = sid + 'ic';
  const bg = sid + 'bg';
  const tone = spec.tone || 'paper';
  const padT = spec.padT ?? 120;
  const padB = spec.padB ?? 120;
  const mpadT = spec.mpadT ?? 64;
  const mpadB = spec.mpadB ?? 64;
  const padX = spec.padX ?? 96;
  ctx.imports.add('Section');
  ctx.imports.add('InternalContainer');
  ctx.imports.add('Background');
  ctx.anchors[sid] = spec.anchor || sid;
  const secLayout = (ref) => `    width: auto;\n    height: auto;\n    min-width: 0px;\n    min-height: 0px;\n    grid-row: ${idx + 2} / ${idx + 3};\n    grid-column: 1 / 2;\n    align-self: stretch;\n    justify-self: stretch;\n    position: relative`;
  ctx.L(sid, secLayout(D));
  ctx.ML(sid, secLayout(M));
  bgLayout(ctx, bg);
  let bgJsx;
  if (spec.bgImage) {
    const m = img(spec.bgImage);
    bgJsx = `<Background className="${bg}" fittingType="fill" focalPoint={{ x: ${spec.focusX ?? 50}, y: ${spec.focusY ?? 50} }} image={{ name: ${jstr(spec.bgImage)}, uri: ${jstr(m.uri)}, width: ${m.w}, height: ${m.h}, alt: '', type: 'Builder.Image' }} />`;
    bgPaint(ctx, bg, '#0B1729', { image: true, mediaOpacity: spec.mediaOpacity ?? 0.5 });
  } else {
    bgJsx = `<Background className="${bg}" />`;
    bgPaint(ctx, bg, TONES[tone].bg);
  }
  let inner;
  if (spec.cells) {
    // two (or more) columns of cells
    const n = spec.cells.length;
    const tracks = spec.tracks || cols(n);
    const cellsJsx = spec.cells.map((cell, ci) => {
      const cb = ctx.id('cell');
      const cic = cb + 'ic';
      const rendered = cell.map((bl) => renderBlock(ctx, bl, tone));
      placeColumn(ctx, rendered);
      const cellRule = (r, c) => `    width: auto;\n    height: auto;\n    min-width: 0px;\n    min-height: 0px;\n    max-width: 99999px;\n    max-height: 99999px;\n    grid-row: ${r};\n    grid-column: ${c};\n    align-self: stretch;\n    justify-self: stretch;\n    position: relative`;
      ctx.L(cb, cellRule('1 / 2', `${ci + 1} / ${ci + 2}`));
      ctx.ML(cb, cellRule(`${ci + 1} / ${ci + 2}`, '1 / 2'));
      const vAlign = spec.valign === 'center' ? 'center' : 'start';
      ctx.L(cic, `    min-width: --spx(0);\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: ${rowsBands(rendered.length)};\npadding-top: --spx(0);\npadding-bottom: --spx(0);\npadding-left: --spx(0);\npadding-right: --spx(0)`)}`);
      ctx.ML(cic, `    min-width: --spx(0);\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: ${rowsBands(rendered.length)};\npadding-top: 0px;\npadding-bottom: 0px;\npadding-left: 0px;\npadding-right: 0px`)}`);
      return `<BoxContainer className="${cb}" children={<InternalContainer className="${cic}">\n${rendered.map((x) => x.jsx).join('\n')}\n</InternalContainer>} />`;
    });
    ctx.imports.add('BoxContainer');
    ctx.L(ic, `    width: 100%;\n    min-height: --spx(${spec.minH || 0});\n${icWrap(`display: grid;\ngrid-template-columns: ${tracks};\ngrid-template-rows: auto;\nrow-gap: --spx(0);\ncolumn-gap: --spx(${spec.colGap ?? 80});\npadding-top: --spx(${padT});\npadding-bottom: --spx(${padB});\npadding-left: --spx(${padX});\npadding-right: --spx(${padX});\n--content-max-width: var(--contentMaxWidth, 99999999999px)`)}`);
    ctx.ML(ic, `    width: 100%;\n    min-height: 0px;\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: ${Array(n).fill('auto').join(' ')};\nrow-gap: 36px;\ncolumn-gap: 0px;\npadding-top: ${mpadT}px;\npadding-bottom: ${mpadB}px;\npadding-left: 20px;\npadding-right: 20px;\n--content-max-width: var(--contentMaxWidth, 99999999999px)`)}`);
    inner = cellsJsx.join('\n');
  } else {
    const rendered = spec.blocks.map((bl) => renderBlock(ctx, bl, tone, { center: spec.center }));
    rendered.forEach((r, j) => {
      const bw = spec.blocks[j].w;
      if (bw) r.w = bw;
      if (spec.center) r.center = true;
    });
    placeColumn(ctx, rendered);
    ctx.L(ic, `    width: 100%;\n    min-height: --spx(${spec.minH || 0});\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: ${rowsBands(rendered.length)};\npadding-top: --spx(${padT});\npadding-bottom: --spx(${padB});\npadding-left: --spx(${padX});\npadding-right: --spx(${padX});\n--content-max-width: var(--contentMaxWidth, 99999999999px)`)}`);
    ctx.ML(ic, `    width: 100%;\n    min-height: ${spec.mminHcss || (spec.mminH || (spec.bgImage ? 520 : 0)) + 'px'};\n${icWrap(`display: grid;\ngrid-template-columns: minmax(0px, 1fr);\ngrid-template-rows: ${rowsBands(rendered.length)};\npadding-top: ${mpadT}px;\npadding-bottom: ${mpadB}px;\npadding-left: 20px;\npadding-right: 20px;\n--content-max-width: var(--contentMaxWidth, 99999999999px)`)}`);
    inner = rendered.map((x) => x.jsx).join('\n');
  }
  return `<Section id="${sid}" className="${sid}">\n<InternalContainer className="${ic}" backgroundLayer={[${bgJsx}]}>\n${inner}\n</InternalContainer>\n</Section>`;
}

const IMPORTS = {
  Section: "import { Section } from '@wix/origami-system-components/Section'",
  InternalContainer: "import InternalContainer from '@wix/origami-system-components/InternalContainer'",
  Background: "import { Background } from '@origami-wrappers/wixSystemElements/background'",
  WRichText: "import { WRichText } from '@origami-wrappers/wixEditorElements/wrichtext'",
  BoxContainer: "import { BoxContainer } from '@origami-wrappers/wixEditorElements/boxcontainer'",
  Button: "import { Button } from '@origami-wrappers/wixEditorElements/button'",
  Image: "import { Image } from '@origami-wrappers/wixEditorElements/image'",
  VideoUpload: "import { VideoUpload } from '@origami-wrappers/wixEditorElements/videoupload'",
  media: "import { media } from '@wix/sdk'",
  Form: "import { Form } from '@origami-wrappers/FormsFormApp/form'",
  HTMLComponent: "import { HTMLComponent } from '@origami-wrappers/wixEditorElements/htmlcomponent'",
};

function pageData(id, title, seo) {
  return `{
            type: 'Page',
            id: ${jstr(id)},
            title: ${jstr(title)},
            hideTitle: true,
            icon: '',
            descriptionSEO: ${jstr(seo.description || '')},
            metaKeywordsSEO: '',
            pageTitleSEO: ${jstr(seo.title || '')},
            hidePage: false,
            underConstruction: false,
            tpaApplicationId: 0,
            pageSecurity: { requireLogin: false },
            pageBackgrounds: {
                desktop: { custom: true, ref: { type: 'BackgroundMedia', color: '{color_11}', alignType: 'top', fittingType: 'fill', scrollType: 'fixed' }, isPreset: true },
                mobile: { custom: true, ref: { type: 'BackgroundMedia', color: '{color_11}', alignType: 'top', fittingType: 'fill', scrollType: 'fixed', colorOverlay: '', colorOverlayOpacity: 0 }, isPreset: true, mediaSizing: 'viewport' },
            },
            translationData: { uriSEOTranslated: false },
            ignoreBottomBottomAnchors: true,
            ogImage: '',
        }`;
}

function buildPage(p) {
  const ctx = new Ctx(p.prefix);
  const secs = p.sections.map((s, i) => section(ctx, s, i));
  const n = p.sections.length;
  const header = 'comp-mb7ogqrp';
  const footer = 'comp-kbgakxmn';
  const pageBg = p.id + 'pbg';
  ctx.imports.add('Background');
  const imports = ["import Footer_kbgakgyt from '../../global/components/Footer_kbgakgyt'", "import Header_mb7ogqqn from '../../global/components/Header_mb7ogqqn'", "import { Page } from '@wix/origami-system-components/Page'"]
    .concat([...ctx.imports].map((k) => IMPORTS[k]));
  const structure = `${imports.join('\n')}

export const Structure = () => (
    <Page
        id="${p.id}"
        className="${p.id}"
        data={${pageData(p.id, p.title, p.seo || {})}}
        header={<Header_mb7ogqqn id="${header}" className="${header}" />}
        footer={<Footer_kbgakgyt id="${footer}" className="${footer}" />}
        backgroundLayer={[<Background id="${pageBg}" className="${pageBg}" />]}
    >
${secs.join('\n')}
    </Page>
)
`;
  const rows = Array(n + 2).fill('auto').join(' ');
  const pageRules = `.${p.id} {
    --spx-ref-width: 1265;
    --spx-resolver-type: scale;
    height: auto;
    display: grid;
    grid-template-columns: minmax(0px, 1fr);
    grid-template-rows: ${rows};
    overflow-x: clip;
    overflow-y: clip;
    --spx-stopper-max: var(--scaling_stopper_max, 9999px)
}
.${header} {
    height: auto;
    min-width: 0px;
    min-height: --spx(0);
    max-width: 99999px;
    max-height: 99999px;
    grid-row: 1 / 2;
    grid-column: 1 / 2;
    align-self: stretch;
    justify-self: stretch;
    display: grid;
    grid-template-columns: 1fr;
    grid-template-rows: 1fr;
    padding-top: --spx(0);
    padding-bottom: --spx(0);
    padding-left: --spx(0);
    padding-right: --spx(0)
}
.${footer} {
    --spx-ref-width: 1265;
    --spx-resolver-type: scale;
    height: auto;
    min-width: 0px;
    min-height: --spx(0);
    max-width: 99999px;
    max-height: 99999px;
    grid-row: ${n + 2} / ${n + 3};
    grid-column: 1 / 2;
    align-self: stretch;
    justify-self: stretch;
    display: grid;
    grid-template-columns: 1fr;
    grid-template-rows: 1fr;
    padding-top: --spx(0);
    padding-bottom: --spx(0);
    padding-left: --spx(0);
    padding-right: --spx(0)
}
.${pageBg} {
    --spx-ref-width: 1280;
    --spx-resolver-type: scale;
    width: auto;
    height: auto;
    align-self: stretch;
    justify-self: stretch;
    grid-row: 1 / -1;
    grid-column: 1 / -1
}`;
  const layout = `${pageRules}\n${ctx.layout.join('\n')}\n@media (${MQ}) {\n${ctx.mlayout.join('\n')}\n}\n`;
  const style = `.${pageBg} {\n    --spx-ref-width: 1280;\n    --spx-resolver-type: scale;\n    --backgroundColor: var(--wst-base-1-color);\n    --backgroundImage: none\n}\n${ctx.style.join('\n')}\n${ctx.mstyle.length ? `@media (${MQ}) {\n${ctx.mstyle.join('\n')}\n}\n` : ''}`;
  const comps = {};
  for (const [sid, name] of Object.entries(ctx.anchors)) comps[sid] = { anchors: { type: 'AnchorInfo', id: 'anchors-' + sid, name } };
  const unmapped = JSON.stringify({ export: {}, components: comps }, null, 4);
  const cfg = { effects: {}, ...(Object.keys(ctx.conditions).length ? { conditions: ctx.conditions } : {}), interactions: ctx.interactions };
  const interactions = ctx.interactions.length
    ? `import type {IInteractionsServiceConfig} from '@wix/site-service-interactions'\n\nexport const interactions: IInteractionsServiceConfig = ${JSON.stringify(cfg, null, 4)}\n`
    : null;
  return { structure, layout, style, unmapped, interactions };
}

module.exports = { buildPage, img, MEDIA };
