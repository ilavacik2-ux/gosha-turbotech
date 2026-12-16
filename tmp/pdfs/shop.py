from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
import os
os.chdir('Фарфорус/Фасады')
for k,s in [('A',''),('B',' Bold')]:fm.registerFont(TTFont(k,'/System/Library/Fonts/Supplemental/Arial'+s+'.ttf'))
def start(name,h):
 global c,H
 H=h;c=Canvas(name+'.pdf',pagesize=(420*mm,h*mm));c.setTitle('Фарфорус • Витрина')
def init():c.scale(mm,mm)
def text(x,y,t,z=3.5,font='A',side='left',col='#101010'):
 c.setFillColor(HexColor(col));c.setFont(font,z);getattr(c,{'left':'drawString','right':'drawRightString','center':'drawCentredString'}[side])(x,H-y,t)
def line(x,y,u,v,w=.18,col='#161616'):
 c.setLineWidth(w);c.setStrokeColor(HexColor(col));c.line(x,H-y,u,H-v)
def head(i,title):
 text(16,16,'ФАРФОРУС',5.4,'B');text(404,16,title+'     /     0'+str(i),4,'A','right');line(16,21,404,21,.28)
def foot(t):
 line(16,H-18,404,H-18,.2);text(16,H-10,t,3.2);text(404,H-10,'КИРОЧНАЯ УЛИЦА',3.2,'B','right')
def draw(i,top,width):
 s=width/1670
 x=lambda a:210+(a-835)*s
 y=lambda b:top+b*s
 c.drawImage('01 Цвет.png' if i==1 else '02 Контур.png',x(0),H-y(941),width,941*s)
 if i!=3:return
 def dim(a,b,p,q,t,vertical=False,shift=0):
  a,b,p,q=(y(a),y(b),x(p),x(q)) if vertical else (x(a),x(b),y(p),y(q))
  def ln(A,B,C,D,w=.18):
   args=(B,A,D,C) if vertical else (A,B,C,D)
   line(*args,w+.38,'#ffffff');line(*args,w)
  sign=1 if q>p else -1
  ln(a-1.6,q,b+1.6,q,.22)
  for j in (a,b):
   if not vertical and j in [x(713),x(943)] and p==y(287):
    ln(j,p,j,y(248),.15);ln(j,y(126),j,q+sign*1.6,.15)
   else:ln(j,p,j,q+sign*1.6,.15)
   ln(j-1,q+1 if not vertical else q+1,j+1,q-1,.38)
  mid=(a+b)/2+shift
  xx,yy=(q-2,mid) if vertical else (mid,q-2)
  c.saveState();c.translate(xx,H-yy);c.rotate(90 if vertical else 0)
  sz=4.05 if len(t)>3 else 3.8
  W=fm.stringWidth(t,'A',sz);c.setFillColorRGB(1,1,1);c.rect(-W/2-.65,-.65,W+1.3,sz+1,fill=1,stroke=0)
  c.setFillColorRGB(0,0,0);c.setFont('A',sz);c.drawCentredString(0,0,t);c.restoreState()
 for a,b,t in [(303,713,'2 000'),(713,943,'920'),(943,1364,'1 980')]:dim(a,b,287,-44,t)
 dim(303,1364,-47,-96,'4 900')
 dim(0,1670,0,-146,'7 055')
 dim(0,922,0,-95,'5 000',True)
 dim(290,823,1365,1780,'3 270',True)
 for a,b,t in [(290,430,'1 000'),(441,823,'2 170'),(823,922,'450')]:dim(a,b,1365 if a!=823 else 1575,1720,t,True)
 line(x(1720),y(435.5),x(1686),y(405),.17)
 line(x(1686),y(405),x(1635),y(405),.17)
 text(x(1660),y(399),'100',3.3,'A','center')
 dim(97,1575,853,985,'5 760');dim(54,1617,923,1045,'6 000')
 dim(747,911,784,814,'700')
 dim(455,785,910,940,'1 896',True)
note='Размеры в мм по проектной схеме, включая расчётные значения. Изображение без масштаба.'
start('Фарфорус — фасады',297)
for i,n in enumerate(['Цветной фасад','Контурный фасад','Фасад с размерами'],1):
 init();head(i,n);draw(i,61 if i==3 else 41,336 if i==3 else 388);foot(note if i==3 else 'Новогоднее оформление витрины магазина фарфора');c.showPage()
c.save()
start('Сравнение',594);init();head(1,'Новогоднее оформление витрины');draw(3,76,344);text(16,309,'Фасад с размерами',4.6,'B');text(404,309,'мм',3.8,'A','right');line(16,316,404,316)
draw(1,332,344);text(16,547,'Цветной фасад',4.6,'B');foot(note);c.save()

start('draft',264);init();draw(3,36,344);c.save()
