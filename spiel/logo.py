# Schriftzug als Pfade aus Fredoka Bold (OFL), die Punkte des ü sind zwei Blätter -> logo.svg
import sys,math
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
f=TTFont(sys.argv[1]);gs=f.getGlyphSet();cm=f.getBestCmap();u=f['head'].unitsPerEm;print(u,file=sys.stderr)
def word(t,size,cx,y,arc,gap=0):
    k=size/u;ws=[gs[cm[ord(q)]].width*k+gap for q in t];tot=sum(ws);x=-tot/2;out=[];leaf=None
    for q,w in zip(t,ws):
        m=x+w/2;n=m/(tot/2);r=n*arc;dy=(n*n)*arc*tot/8*math.pi/180*2
        co,si=math.cos(math.radians(r)),math.sin(math.radians(r))
        pen=SVGPathPen(gs,ntos=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.'));g=gs[cm[ord(q)]]
        # Buchstabe um seine Mitte drehen
        a=(k*co,k*si,k*si,-k*co,cx+m-(w-gap)/2*co,y+dy-(w-gap)/2*si)
        g.draw(TransformPen(pen,a));out.append(pen.getCommands())
        if q=='u':
            b=BoundsPen(gs);g.draw(b);leaf=(cx+m,y+dy-b.bounds[3]*k,r)
        x+=w
    return ''.join(out),leaf
A,leaf=word('Ruben',186,300,352,-4,3);B,_=word('Kraut',186,292,148,5,3);C,_=word('und',92,468,232,-3,2)
lx,ly,lr=leaf
ly-=6
LEAF='M0 0C-16-4-40-20-38-50C-22-52-8-40-4-26C-6-44 2-62 20-66C32-44 22-14 0 0Z'
L1='M-3 2C-30 2-52-14-54-38C-44-44-34-42-28-36C-26-42-20-44-15-42C-4-30 0-14-3 2Z'
L2='M3 2C0-22 8-44 28-54C38-50 41-42 39-35C46-33 49-28 48-22C40-6 22 2 3 2Z'
print(f'''<svg id="logo" viewBox="0 0 600 385" aria-hidden="true"><defs><linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1"><stop offset=".08" stop-color="#e0559a"/><stop offset=".5" stop-color="#ffa9cd"/><stop offset=".8" stop-color="#fff0ee"/></linearGradient><linearGradient id="lg2" x1="0" y1="0" x2="0" y2="1"><stop offset=".05" stop-color="#7cc455"/><stop offset=".5" stop-color="#c0e97f"/><stop offset=".85" stop-color="#fbffe0"/></linearGradient><path id="lA" d="{A}"/><path id="lB" d="{B}"/><path id="lC" d="{C}"/><g id="lL" transform="translate({lx:.0f} {ly:.0f}) rotate({lr:.0f})"><path d="{L1}"/><path d="{L2}"/></g></defs>
<g fill="#3b1c3a" stroke="#3b1c3a" stroke-width="26" stroke-linejoin="round"><g transform="translate(0 9)"><use href="#lA"/><use href="#lB"/><use href="#lC"/><use href="#lL"/></g><use href="#lA"/><use href="#lB"/><use href="#lC"/><use href="#lL"/></g><use href="#lB" fill="url(#lg2)"/><use href="#lA" fill="url(#lg1)"/><use href="#lC" fill="#ffd993"/><use href="#lL" fill="#7cc455"/><path transform="translate({lx:.0f} {ly:.0f}) rotate({lr:.0f})" d="M-6-3Q-26-14-40-30M6-3Q16-22 28-40" fill="none" stroke="#c4ee8e" stroke-width="4" stroke-linecap="round"/></svg>''')
