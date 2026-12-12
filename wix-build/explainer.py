#!/usr/bin/env python3
"""Build a standalone, click-driven copy of the prototype's 'How it works' explainer for embedding."""
import sys, re
src, out = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c < 1 or (n and c != n): raise SystemExit(f'expected {n} of {a!r}, found {c}')
    s = s.replace(a, b)
# no scroll-driven motion: treat as reduced motion, steps change on tap
rep("matchMedia('(prefers-reduced-motion: reduce)').matches", 'true', 0)
rep("if(view==='home'&&wide()){howHead", "if(false){howHead")
rep("if(view==='home'&&!wide()){const stg", "if(false){const stg")
rep("es=>{if(!wide())return;", "es=>{return;")
# reviewed copy
rep("qualifies each package for Ideal Green subsidies", "qualifies each package for green energy subsidies")
rep("['Equity package\\n(your 20% down)','$215,000']", "['Equity package\\n(your 20% down)','About $200k+']")
rep("['Green cash incentive','$40,000']", "['Green cash incentive','Up to $40k']")
rep('"100% rent-loss protection for the first 12 months."', '"Rent-loss protection for up to the first 12 months."')
css = """<style id="embed">
body>*:not(section[data-view="home"]):not(script):not(style){display:none!important}
section[data-view="home"]{display:block!important;animation:none!important}
section[data-view="home"]>*:not(#home-how){display:none!important}
html,body{background:#fbfbfc!important;margin:0;scroll-padding-top:0}
body{padding:0!important}
#home-how{padding:4px 0!important;min-height:0!important}
#home-how .wrap{padding:0 2px!important;max-width:none!important;width:auto!important}
#home-how .howhead{display:none!important}
#home-how .steps li:first-child{border-top:0!important}
#home-how .hvbtn{display:none!important}
#home-how .steps{padding:16px 0 0!important}
#home-how .steps li,#home-how .steps li:first-child,#home-how .steps li:last-child{min-height:0!important;display:block!important;padding:16px 0!important;border-top:1px solid rgba(12,22,38,.14)!important;opacity:1!important;align-items:initial!important}
#home-how .steps button{position:static!important;opacity:.5!important;pointer-events:auto!important;transition:opacity .2s!important}
#home-how .steps li.act button{opacity:1!important}
#home-how .steps li:not(.act) small,#home-how .steps li:not(.act) .adv{display:none!important}
#home-how .stage{position:relative!important;top:auto!important}
@media(min-width:901px){#home-how .story{align-items:center!important}#home-how .stage{height:min(78vh,640px)!important}}
@media(max-width:900px){#home-how .stage{margin-bottom:8px!important}#home-how .stage{aspect-ratio:4/3!important;height:auto!important}}
</style>"""
rep('</head>', css + '\n</head>')
js = """<script>
(function(){
  var st=document.getElementById('steps');
  st.onclick=function(e){var b=e.target.closest('button');if(!b)return;show(+b.dataset.i);};
  var i=document.getElementById('intro');if(i)i.remove();document.body.classList.remove('introing');
  scrollTo(0,0);
})();
</script>"""
rep('</body>', js + '\n</body>')
open(out, 'w', encoding='utf8').write(s)
print('ok', len(s))

