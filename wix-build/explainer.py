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
#home-how .steps li,#home-how .steps li:first-child,#home-how .steps li:last-child{display:block!important;padding:16px 0!important;border-top:1px solid rgba(12,22,38,.14)!important;opacity:1!important;align-items:initial!important}
#home-how .steps button{position:static!important;opacity:.5!important;pointer-events:auto!important;transition:opacity .2s!important}
#home-how .steps li.act button{opacity:1!important}
#home-how .steps li:not(.act) .adv{display:none!important}
#home-how .stage{position:relative!important;top:auto!important}
@media(min-width:901px){#home-how .story{align-items:center!important}#home-how .stage{height:min(78vh,640px)!important}}
@media(max-width:900px){#home-how .stage{margin-bottom:8px!important}#home-how .stage{aspect-ratio:4/3!important;height:auto!important}}

#xlrail{display:block!important}
#home-how .stage{z-index:3!important;background:#fbfbfc!important;will-change:translate}
#home-how .steps{position:relative;z-index:1}
@media(max-width:900px){#home-how .stage{box-shadow:0 14px 18px -12px rgba(12,22,38,.18)}}
@media(min-width:901px){#home-how .story{align-items:start!important}}
</style>"""
rep('</head>', css + '\n</head>')
js = """<script>
(function(){
  /* Scroll-linked mode inside a fixed-height iframe. The iframe cannot read the page's scroll,
     but an IntersectionObserver on its own body reports how much of it is visible in the
     top-level viewport. From that: pin the drawing to the visible top, and step through the
     sheets as each step passes under it. */
  var TOP = 64;                       /* room for the Wix banner/header at the top of the page */
  var st=document.getElementById('steps'), stage=document.getElementById('stage');
  var lis=[].slice.call(st.querySelectorAll('li'));
  var story=stage.parentNode, narrow=function(){return innerWidth<=900};
  var vis={top:0,h:innerHeight};
  st.onclick=function(e){var b=e.target.closest('button');if(!b)return;show(+b.dataset.i);};
  var intro=document.getElementById('intro');if(intro)intro.remove();document.body.classList.remove('introing');
  function size(){
    /* spread the five steps over the iframe's height, below the drawing on phones */
    var H=innerHeight, sh=stage.offsetHeight, free=narrow()? H-sh-24 : H-40;
    var each=Math.max(260, Math.floor(free/5));
    lis.forEach(function(l,k){l.style.minHeight=(k===4? Math.max(220,each-60) : each)+'px';});
  }
  function absTop(el){var t=0;while(el){t+=el.offsetTop;el=el.offsetParent;}return t;}
  function place(){
    var sh=stage.offsetHeight, nat=absTop(stage), docH=document.documentElement.scrollHeight;
    var y=Math.max(0, Math.min(vis.top+TOP-nat, docH-nat-sh-8));
    stage.style.translate='0 '+y.toFixed(1)+'px';
    /* the last step whose top has passed the reading line is the current sheet */
    var line = narrow()? vis.top+TOP+sh+(vis.h-TOP-sh)*0.45 : vis.top+vis.h*0.55, i=0;
    lis.forEach(function(l,k){ if(absTop(l) <= line) i=k; });
    show(i);
  }
  /* A column of thin sentinels: whenever any of them crosses the page viewport's edge we learn
     the visible band of this frame, even while the frame is taller than the screen. */
  var STEP=8, rail=document.createElement('div'), sents=[], seen={};
  rail.id='xlrail';rail.style.cssText='position:absolute;left:0;top:0;width:1px;pointer-events:none;visibility:hidden';
  document.body.style.position='relative'; document.body.appendChild(rail);
  function build(){
    rail.innerHTML=''; sents=[]; seen={};
    var H=Math.max(document.documentElement.scrollHeight, innerHeight);
    for(var y=0;y<H;y+=STEP){var d=document.createElement('div');d.style.cssText='display:block;margin:0;padding:0;position:absolute;left:0;width:1px;height:'+STEP+'px;top:'+y+'px';d.dataset.y=y;rail.appendChild(d);sents.push(d);}
    sents.forEach(function(d){io.observe(d);});
  }
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){var y=+e.target.dataset.y; if(e.isIntersecting&&e.intersectionRect.height>0) seen[y]=[e.intersectionRect.top,e.intersectionRect.bottom]; else delete seen[y];});
    var top=Infinity,bot=-Infinity; for(var k in seen){top=Math.min(top,seen[k][0]);bot=Math.max(bot,seen[k][1]);}
    if(top===Infinity)return; vis={top:top,h:bot-top}; place();
  },{threshold:[0,.25,.5,.75,1]});
  size(); build(); place();
  addEventListener('resize',function(){size();build();place();});
})();
</script>"""
rep('</body>', js + '\n</body>')
open(out, 'w', encoding='utf8').write(s)
print('ok', len(s))

