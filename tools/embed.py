import re,sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
n={}
def css(t):
    t2,k=re.subn(r'(?<=[\d.)])vh\b','svh',t); n['vh']=n.get('vh',0)+k
    for a,b in [(r'(?<![-\w])top:calc\(var\(--hh\) \+','top:calc(var(--hh) + var(--xlb,0px) +'),
                (r'(?<![-\w])top:var\(--hh\)','top:calc(var(--hh) + var(--xlb,0px))'),
                (r' - var\(--hh\)',' - var(--hh) - var(--xlb,0px)'),
                (r'height:calc\(var\(--hh\) \+ 8px\)','height:calc(var(--hh) + var(--xlb,0px) + 8px)'),
                (r'scroll-padding-top:90px','scroll-padding-top:calc(90px + var(--xlb,0px))')]:
        t2,k=re.subn(a,b,t2); n[a]=n.get(a,0)+k
    return t2
s=re.sub(r'(<style[^>]*>)(.*?)(</style>)',lambda m:m.group(1)+css(m.group(2))+m.group(3),s,flags=re.S)
s=re.sub(r'style="([^"]*)"',lambda m:'style="'+re.sub(r'(?<=[\d.])vh\b','svh',m.group(1))+'"',s)
i=s.rfind('</style>'); s=s[:i]+'\n/* embed: sit below the host page banner (Wix free plan); --xlb is set by the embed */\nheader#hdr{top:var(--xlb,0px)}\n'+s[i:]
a="function settle(){if(anim||touching||RM||view!=='home')return;"
assert s.count(a)==1,'settle'
s=s.replace(a,"function settle(){if(anim||touching||RM||view!=='home'||matchMedia('(pointer:coarse)').matches)return;")
# live site: page title and description, and lead forms posting to Xtreme-living.com (tools/leads.js)
import os
s=re.sub(r'<title>.*?</title>','<title>Xtreme Living | The Million Dollar Portfolio Program</title>\n<meta name="description" content="Build toward $1 million in real estate equity in five years, $0 down on qualifying packages. Subsidized luxury rental homes in Houston, with tenants placed for you.">',s,count=1,flags=re.S)
leads=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'leads.js')).read()
i=s.rfind('</body>'); s=s[:i]+'<script>\n'+leads+'</script>\n'+s[i:]
open(dst,'w').write(s); print(n)
