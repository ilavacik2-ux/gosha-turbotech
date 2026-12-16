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
def plate(x,y,r,angle=0,k=.85,flower=True):
 c.saveState();c.translate(x,y);c.rotate(angle);c.scale(1,k)
 el(0,0,r,r,.25);el(0,0,.88*r,.88*r,.12);el(0,0,.62*r,.62*r,.16)
 if flower:
  for i in range(6):
   c.rotate(60);el(0,.255*r,.09*r,.16*r,.12)
  el(0,0,.1*r,.1*r,.14)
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
 for j in range(10):
  n=2+int(j*.61);y=145-j*8.6
  r=min(5.1,(4+j*3)/n)
  for i in range(n):
   plate(x+(i-(n-1)/2)*r*1.95,y+.6*m.cos(i*2+j),r,(-1)**(j+i)*16,.83,(i+j)%3==1)
 star(x,160,6.1,8);star(x,160,2.9,8)
 for j in range(5):plate(244+j*10.4,62,5.1,0,.94,j%2==0)
def left():
 ladder(136,57,109,9)
 for j,(x,y,r,a) in enumerate([(145,171,6,25),(160,169,6,-18),(178,159,7,30),(164,152,5,-32),(141,135,7,-24),(157,128,6,27),(148,116,6,-35),(168,106,7,15),(156,90,6,-32),(141,82,5,20)]):
  plate(x,y,r,a,.74,j%2==0)
 for x,y,s,d,a in [(124,149,.88,1,6),(123,117,1.04,1,7),(123,84,1,1,-5),(180,121,1,-1,-9),(163,101,.84,-1,9),(179,81,.94,-1,-4)]:
  mouse(x,y,s,d,a)
 for x,y in [(163,101),(179,81),(180,121)]:el(x,y-.8,7.6,1,.24)
 for x,y,r in [(141,101,2),(183,138,2),(174,115,1.5),(144,157,1.8),(187,92,1.4)]:star(x,y,r)
 for i in range(3):el(143,59+i*1.1,7,1.1)
 cup(143,62,1.5);mouse(162,58,1.12,-1);plate(180,65,7,0,.96)
def right():
 ladder(283,57,82,-13);tree()
 mouse(239,101,.95,1,4);mouse(300,120,.91,-1,-7);mouse(297,80,.92,-1,3)
 for x,y,r in [(240,150,4),(252,169,4.3),(283,153,4.5),(293,170,4.5)]:plate(x,y,r,20)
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
