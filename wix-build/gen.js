'use strict';
const fs = require('fs');
const path = require('path');
const { buildPage } = require('./lib');
const { pages } = require('./site');
const out = process.argv[2] || 'out';
for (const p of pages) {
  const r = buildPage(p);
  const dir = path.join(out, 'pages', p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'structure.jsx'), r.structure);
  fs.writeFileSync(path.join(dir, 'layout.css'), r.layout);
  fs.writeFileSync(path.join(dir, 'style.css'), r.style);
  fs.writeFileSync(path.join(dir, 'unmapped.json.new'), r.unmapped);
  console.log(p.slug, r.structure.length, r.layout.length, r.style.length);
}
fs.writeFileSync(path.join(out, 'pages.txt'), pages.map((p) => p.slug).join('\n') + '\n');
