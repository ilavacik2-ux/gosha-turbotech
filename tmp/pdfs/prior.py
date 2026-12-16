from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
import math as m
c=Canvas('sign.pdf',pagesize=(420*mm,297*mm))
def el(x,y,a,b,w=.24,f=1):
 c.setLineWidth(w);c.ellipse(x-a,y-b,x+a,y+b,fill=f)
def path(pts,w=.24,f=0):
 c.setLineWidth(w);p=c.beginPath();p.moveTo(*pts[0])
 for a in pts[1:]:
  if len(a)==2:p.lineTo(*a)
  else:p.curveTo(*a)
 if f:p.close()
 c.drawPath(p,fill=f)
def ln(a,b,x,y,w=.21):path([(a,b),(x,y)],w)
def star(x,y,r,n=5):
 path([(x+r*(.38 if i%2 else 1)*m.sin(i*m.pi/n),y+r*(.38 if i%2 else 1)*m.cos(i*m.pi/n)) for i in range(2*n)],.24,1)
import random
rng=random.Random(44)
def plate(x,y,r,angle=0,k=.85,flower=True):
 c.saveState();c.translate(x,y);c.rotate(angle)
 z=r*(1-k)*.38+.10
 path([(-r,0),(-r,-k*r*.46,-r*.54,-r*k-z,0,-r*k-z),(r*.54,-r*k-z,r,-k*r*.46,r,0)],.19,1)
 c.scale(1,k);el(0,0,r,r,.23);el(0,0,r-.23,r-.23,.11)
 style=rng.randrange(4)
 radius=r*(.69 if style!=2 else .77)
 el(0,0,radius,radius,.12)
 def bud(a,b,h):
  c.saveState();c.translate(a,b);c.setLineWidth(.105)
  for j in range(5):
   c.rotate(72);el(0,h*.53,h*.24,h*.40,.095)
  el(0,0,h*.20,h*.20,.09);c.restoreState()
 if r>2.65:
  c.saveState()
  count=8 if r<4 else 10
  for i in range(count):
   c.rotate(360/count);v=r*.835
   if style==2:ln(-.26,v,.26,v,.14)
   elif r>4.7 and i%2==0:bud(0,v,r*.105)
   else:el(0,v,.14,.14,.11)
   if style in (0,1) and r>3.7:
    path([(.32,v),(.55,v+.26,.74,v+.28,1,v+.13),(.81,v-.05,.56,v-.1,.32,v)],.105)
    path([(-.32,v),(-.55,v+.26,-.74,v+.28,-1,v+.13),(-.81,v-.05,-.56,v-.1,-.32,v)],.105)
  c.restoreState()
 if flower and r>3.25 and k>.5:
  c.rotate(rng.uniform(-50,50));bud(0,.06*r,.175*r)
  path([(0,-.04*r),(.12*r,-.22*r,-.08*r,-.24*r,-.04*r,-.43*r)],.13)
  for i in [-1,1]:
   path([(0,-.21*r),(.12*r*i,-.05*r*i-.06*r,.2*r*i,-.04*r,.34*r*i,-.11*r),(.22*r*i,-.24*r,.17*r*i,-.29*r,0,-.21*r)],.115)
  if r>5:bud(-.21*r,.23*r,.096*r)
 c.restoreState()
def cup(x,y,s):
 c.saveState();c.translate(x,y);c.scale(s,s)
 el(2.4,1.9,1.1,1,.26);path([(-2.6,3),( -2.5,-1,2.4,-1,2.6,3)],.27,1);el(0,3,2.6,.47,.2);ln(-1,0,1,0);c.restoreState()
def mouse(x,y,s=1,d=1,rot=0):
 c.saveState();c.translate(x,y);c.rotate(rot);c.scale(d*s,s)
 path([(-2,3),(-9,0,-6,9,-9,7),(-10,6,-9,5,-8.7,5.6)],.34)
 for t in [-1,1]:el(1.7*t,.55,1.4,.63)
 path([(-2,8),(-6,1,-2,.7,0,.8),(4,.7,4,4,2,8)],.32,1)
 path([(-3.1,2.8),(-1,2,2,2.2,3,2.8)],.18)
 el(2.1,11.8,1.9,2.1,.29)
 path([(-2.7,8.5),(-5,12,1,14.4,3.8,11),(4.5,10,6.6,10.4,5.6,9),(4.5,7.3,-1,6.8,-2.7,8.5)],.32,1)
 el(-2.3,12,2.6,2.5,.32);el(-2.3,12,1.8,1.7,.16)
 c.setFillGray(.05);el(2,10.6,.43,.48,.12);el(5.65,9.85,.54,.42,.13);c.setFillGray(1)
 path([(2.7,8.8),(3,8.4,3.8,8.3,4,8.65)],.16)
 path([(-2.8,8.4),(-1,7.6,2,7.6,2.7,7.9),(2.8,6.8),(1,6.4,-1,6.4,-3,7)],.25,1)
 path([(-2.5,7),(-3.8,4.4),(-2.3,3.7),(-1.3,6.7)],.24,1)
 el(1.4,5.15,2.3,.96,.26);cup(4,4.9,.76);el(2.5,5.5,.85,.67,.2)
 c.restoreState()
def ladder(x,y,h,angle):
 c.saveState();c.translate(x,y);c.rotate(angle)
 for i in range(1,int(h/5)+1):ln(-4,i*5,4,i*5,.35)
 for j in [-4,4]:c.setLineWidth(.24);c.roundRect(j-.48,0,.96,h, .45,fill=1)
 c.restoreState()
def tree():
 x=265
 ln(x,151,x,159);path([(x,153),(235,62),(296,62)],.45,1)
 for z in [-1,1]:
  ln(x+z*2,150,x+z*32,59,.55)
  ln(x+z*3,149,x+z*33,59,.2)
 for j in range(16):
  y=61.6+7.6*j-.105*j*j
  R=5.1-.185*j;half=(153-y)*.34
  n=max(1,round(half/R*1.12))
  for i in range(n):
   u=(2*i-n+1)/max(1,n-1)
   rr=R*rng.uniform(.91,1.08)
   plate(x+u*(half-R*.65)+rng.uniform(-.48,.48),y+rng.uniform(-.8,.8)-abs(u)*.9,rr,-u*29+rng.uniform(-16,16),rng.uniform(.74,.97)-.21*abs(u)-.009*j,rng.random()>.34)
 for y in (144,147,150):plate(x+rng.uniform(-1.3,1.3),y,2.1,rng.uniform(-30,30),.63)
 ln(x,151,x,159);star(x,160,6.1,8);star(x,160,2.9,8)
def left():
 ladder(136,57,109,9)
 for x,y,r,a,k in [(142,151,5.8,14,.75),(150,160,5.5,-11,.86),(160,164,5.4,8,.78),(173,170,6,-13,.82),(157,150,4.7,23,.32),(164,155,4.1,-16,.46),(176,150,4.7,22,.55),(141,135,5.5,12,.84),(152,135,4,-43,.69),(163,136,3.8,28,.83),(135,126,4.6,32,.74),(145,125,5,-42,.6),(155,121,3.9,2,.81),(140,114,5.3,-20,.68),(150,106,5.1,14,.79),(140,104,4.6,-31,.4),(146,91,5.2,20,.78),(136,86,3.6,-12,.49)]:
  plate(x,y,r,a,k,True)
 for x,y,a in [(163,101,-9),(179,81,-4),(180,121,6)]:plate(x,y-.8,7.9,a,.37,False)
 for x,y,s,d,a in [(124,149,.88,1,6),(123,117,1.04,1,7),(123,84,1,1,-5),(180,121,1,-1,-9),(163,101,.84,-1,9),(179,81,.94,-1,-4)]:
  mouse(x,y,s,d,a)

 for x,y,r in [(183,138,2),(174,115,1.5),(187,92,1.4)]:star(x,y,r)
 for i in range(3):el(143,59+i*1.1,7,1.1)
 cup(143,62,1.5);mouse(162,58,1.12,-1);plate(180,65,7,0,.96)
def right():
 ladder(283,57,82,-13);tree()
 mouse(239,101,.95,1,4);mouse(300,120,.91,-1,-7);mouse(297,80,.92,-1,3)
 for x,y,r in [(240,150,4),(252,169,4.3),(283,153,4.5),(293,170,4.5)]:plate(x,y,r,20,.54 if x==252 else .86)
 for x,y in [(243,131),(251,153),(279,139),(293,103),(236,92),(282,173)]:star(x,y,2.2)
def part(x,y,w,h,fn):
 c.saveState();p=c.beginPath();p.rect(x+.2,y+.2,w-.4,h-.4);c.clipPath(p,stroke=0)
 c.setStrokeGray(.13);c.setFillGray(1);c.setLineJoin(1);c.setLineCap(1)
 fn();c.restoreState()
 open(str(x)+'-'+str(y)+'.vec','w').write('\n'.join(c._code));c._code=[]
for x,w,fn in [(113.72,76.56,left),(230.52,75.76,right)]:
 for y,h in [(56.6,83.6),(147.4,36.8)]:part(x,y,w,h,fn)
part(193.72,147.4,33.36,36.8,lambda:[plate(201,170,5,18),plate(218,160,6,-25),plate(203,151,3.6)])
c.scale(mm,mm)
for font,t,h,y in [('Times New Roman','ФАРФОРУС',14,208),('Arial','МАГАЗИН ФАРФОРА',3.3,202.6)]:
 fm.registerFont(TTFont(font,'/System/Library/Fonts/Supplemental/'+font+'.ttf'))
 c.setFont(font,h);c.setFillGray(.12);c.drawCentredString(210,y,t)
c.save()
