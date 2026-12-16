import math,re
from fontTools.pens.recordingPen import RecordingPen
from fontTools.svgLib.path import parse_path
paths=['M0 4 L0 9 C0 14.33 8 14.33 8 9 L8 4 C8 -1.33 0 -1.33 0 4',
'M0 9 L4 13 L4 0','M0 10 C1 15 8 14 8 9.5 Q8 8 6 6 L0 0 L8 0',
'M0 13 L8 13 L3.5 7.5 C9 8.5 10 0 4 0 Q1 0 0 2',
'M6 13 L0 4 L9 4 M7 7 L7 0','M8 13 L1 13 L0.5 7 Q2 8 4 8 C9.5 8 9.5 0 4 0 Q1 0 0 2',
'M7 13 L1 6 C-2 2 2 -1.5 5.7 0.4 C10 2.5 8 10 1.5 6.7',
'M0 13 L8 13 L2 0',
'M4 7 C-1 7 -1 13 4 13 C9 13 9 7 4 7 C-1.33 7 -1.33 0 4 0 C9.33 0 9.33 7 4 7',
'M1 0 L7 7 C10 11 6 14.5 2.3 12.6 C-2 10.5 0 3 6.5 6.3','M1 1 L0 -2']
def decode(s):
 pen=RecordingPen();parse_path(s,pen);parts=[]
 for op,pts in pen.value:
  if op=='moveTo':parts.append(list(pts))
  if op=='lineTo':parts[-1].extend(pts)
  if op in ('curveTo','qCurveTo'):
   p=[parts[-1][-1],*pts];n=len(p)-1
   for k in range(1,17):
    t=k/16
    parts[-1].append(tuple(sum(math.comb(n,i)*t**i*(1-t)**(n-i)*v[j] for i,v in enumerate(p)) for j in (0,1)))
 return parts
glyph=dict(zip('0123456789,',map(decode,paths)))
def digits(x,y,t,rot=0,h=3.5,cad=False):
 t=t.split('/')[0].split('×')[-1];t=re.sub('[^0-9,]','',t)
 assert t
 step=lambda j:7 if j=='1' else 4 if j==',' else 11
 d=h/14;w=sum(map(step,t))-3
 c.saveState();c.translate(x,y);c.rotate(rot);c.setFillColorRGB(1,1,1);c.rect(-(w+8)*d/2,-h*.64,(w+8)*d,h*1.28,fill=1,stroke=0)
 c.setLineCap(1);c.setLineJoin(1);c.setLineWidth(d);c.setStrokeColorRGB(0,0,0)
 u=-w/2
 for j in t:
  for path in glyph[j]:
   vs=[((u+a+.267949*(b-6.5))*d,(b-6.5)*d) for a,b in path]
   p=c.beginPath();p.moveTo(*vs[0])
   for v in vs[1:]:p.lineTo(*v)
   c.drawPath(p)
   if cad:
    coords=[(O+(x-X+(-b if rot else a))*S,(y-Y+(a if rot else b))*S) for a,b in vs]
    m.add_lwpolyline(coords,dxfattribs=attrs('DIM',d))
  u+=step(j)
 c.restoreState()
def label(x,y,t,rot=0,h=3.5):
 digits(X+x/S,Y+y/S,t,rot,h,True)
