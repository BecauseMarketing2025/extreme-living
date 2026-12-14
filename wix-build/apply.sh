#!/bin/bash
# Run on the Studio Two dev machine: apply.sh <new-sha> <old-sha> [page-slug]
# Regenerates a page from the repo at <new-sha> and merges unmapped.json against <old-sha>'s output.
set -e
NEW=$1; OLD=$2; PG=${3:-(home)}
R=https://raw.githubusercontent.com/BecauseMarketing2025/extreme-living
for S in $NEW $OLD; do
  mkdir -p /tmp/g/$S && cd /tmp/g/$S
  for f in lib.js site.js gen.js media.json; do [ -s $f ] || curl -sfL $R/$S/wix-build/$f -o $f; done
  rm -rf out && node gen.js out >/dev/null
done
D="/user-code/packages/site-app/src/pages/$PG"
N="/tmp/g/$NEW/out/pages/$PG"; O="/tmp/g/$OLD/out/pages/$PG"
cp "$N/structure.jsx" "$N/layout.css" "$N/style.css" "$D/"
if [ -d "$N/servicesConfigs" ]; then mkdir -p "$D/servicesConfigs"; cp "$N/servicesConfigs/"* "$D/servicesConfigs/"; else rm -rf "$D/servicesConfigs"; fi
node -e '
const fs=require("fs");const [d,n,o]=process.argv.slice(1);
const M=JSON.parse(fs.readFileSync(d+"/unmapped.json"));const Nn=JSON.parse(fs.readFileSync(n+"/unmapped.json.new"));const Oo=JSON.parse(fs.readFileSync(o+"/unmapped.json.new"));
const c={};const mc=M.components||{},oc=Oo.components||{};for(const k in mc) if(!(k in oc)) c[k]=mc[k];Object.assign(c,Nn.components);const r={...M,components:c};
fs.writeFileSync(d+"/unmapped.json",JSON.stringify(r,null,4));console.log("unmapped keys",Object.keys(c).length);
' "$D" "$N" "$O"
echo applied $NEW over $OLD to $PG
