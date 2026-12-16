from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import ezdxf,os,glob,pymupdf as fitz
from ezdxf.enums import TextEntityAlignment
os.chdir('Витрина — ступени')
for n,s in [('A',''),('B',' Bold')]:pdfmetrics.registerFont(TTFont(n,'/System/Library/Fonts/Supplemental/Arial'+s+'.ttf'))
doc=ezdxf.new('R2013',setup=True,units=4); m=doc.modelspace()
doc.styles.new('Arial',dxfattribs={'font':'arial.ttf'})
for l,i in [('WALL',32),('GLASS',151),('METAL',5),('STONE',34),('DIM',7),('CUT',7),('SECTION',7)]:doc.layers.add(l,color=i)
c=Canvas('../tmp/compact.pdf',pagesize=(420*mm,297*mm))
c.setTitle('Кирочная улица  /  Витрина')
black='#000000'; ink='#233338'; accent='#904932'
def txt(x,y,t,h=3,align='left',bold=False,col=ink):
 c.setFillColor(HexColor(col));c.setFont('B' if bold else 'A',h);getattr(c,{'left':'drawString','right':'drawRightString','center':'drawCentredString'}[align])(x,y,t)
def seg(a,b,x,y,w=.17,col=black):
 c.setStrokeColor(HexColor(col));c.setLineWidth(w);c.line(a,b,x,y)
def sheet(i,title,sub,foot):
 global num,bw
 num=i;bw=i>3
 c.saveState();c.scale(mm,mm)
def end():c.restoreState();c.showPage()
for i,n in [(1,'Цветная визуализация'),(2,'Чёрно-белая визуализация')]:
 f=glob.glob('0%d*.png'%i)
 if not f:continue
 sheet(i,n,'ФРОНТАЛЬНЫЙ ВИД','Вид со стороны улицы. Карниз и ступени восстановлены по общему виду фасада.')
 c.drawImage(f[0],14,13,392,261,preserveAspectRatio=True,anchor='c');end()
pal={'WALL':'#9b6045','METAL':'#38576a','STONE':'#75634e','GLASS':'#438890','CUT':black,'DIM':black,'SECTION':black}
def origin(x=210,y=56,s=25,off=0):
 global X,Y,S,O
 X=x;Y=y;S=s;O=off
def attrs(l,w):
 return dict(layer=l,lineweight=min([5,9,13,15,18,20,25],key=lambda v:abs(v-w*100)),color=7 if bw else 256)
def line(a,b,x,y,w=.15,l='WALL'):
 seg(X+a/S,Y+b/S,X+x/S,Y+y/S,w,black if bw else pal[l])
 if num>=3:m.add_line((O+a,b),(O+x,y),dxfattribs=attrs(l,w))
def box(x,y,a,b,fill=None,w=.15,l='WALL'):
 col=black if bw else pal[l]
 c.setLineWidth(w);c.setStrokeColor(HexColor(col))
 if fill:c.setFillColor(HexColor('#ffffff' if bw else fill))
 c.rect(X+x/S,Y+y/S,(a-x)/S,(b-y)/S,stroke=1,fill=int(bool(fill)))
 m.add_lwpolyline([(O+x,y),(O+a,y),(O+a,b),(O+x,b)],close=True,dxfattribs=attrs(l,w))
import re
pdfmetrics.registerFont(TTFont('GOST','../tmp/GOSTA.ttf'))
def digits(x,y,t,rot=0,h=3.5,cad=False):
 t=re.sub('[^0-9,]','',t.split('/')[0].split('×')[-1])
 h=2.5 if h<3 else 3.5
 size=h/.7
 w=pdfmetrics.stringWidth(t,'GOST',size)
 c.saveState();c.translate(x,y);c.rotate(rot);c.setFillColorRGB(1,1,1);c.rect(-w/2-.65,-h*.63,w+1.3,h*1.26,stroke=0,fill=1)
 c.setFont('GOST',size);c.setFillColorRGB(0,0,0);c.drawCentredString(-.36,-h*.5,t);c.restoreState()
def label(x,y,t,rot=0,h=3.5):digits(X+x/S,Y+y/S,t,rot,h)

def dim(a,b,p,q,t,v=False,shift=0):
 def ln(x,y,u,z,w=.13):line(*((y,x,z,u) if v else (x,y,u,z)),w,'DIM')
 z=1 if q>p else -1
 ln(a-1.6*S,q,b+1.6*S,q)
 for j in (a,b):
  ln(j,p+z*.65*S,j,q+z*1.55*S)
  ln(j-S,q-S,j+S,q+S,.25)
 mid=(a+b)/2+shift
 if v:label(q-2.65*S,mid,t,90,2.5 if b-a<=180 else 3.5)
 else:label(mid,q+2.68*S,t)
def facade():
 wall='#eed1ac';light='#fae4c5';shade='#c39773';glass='#d4e9e9';metal='#8394a0';stone='#d0bfa9'
 def bar(x,y,a,b,f=metal,w=.15):box(x,y,a,b,f,w,'METAL')
 box(-3527.5,0,3527.5,5000,wall,.25)
 for y,z,f in [(4680,4692,shade),(4692,4713,light),(4713,4729,shade),(4729,4762,wall),(4762,4775,light),(4775,4787,shade),(4787,4812,light),(4812,4820,shade),(4965,4984,light),(4984,5000,shade)]:
  box(-3527.5,y,3527.5,z,f,.2)
 for sign in (-1,1):
  x=sign*3193.5
  def pil(y,z,r,f):box(x-r,y,x+r,z,f,.19)
  for i in range(3):box(x-334,142*i,x+334,142*i+142,stone,.17,'STONE')
  for i in range(3):line(x+(-135 if i%2 else 120),142*i,x+(-135 if i%2 else 120),142*i+142,.1,'STONE')
  pil(426,1340,334,wall);pil(1340,1410,350,shade);pil(1410,1480,370,wall);pil(1480,1510,386,light)
  for j in range(8):
   y=1510+j*396.25
   pil(y,y+396.25,334,shade);pil(y+27,y+386,334,wall)
   line(x-334,y+368,x+334,y+368,.1)
  for y,z,r,f in [(4680,4701,344,light),(4701,4725,357,shade),(4725,4758,382,wall),(4758,4775,403,light),(4775,4808,425,wall),(4808,4820,440,shade),(4820,4957,334,wall),(4957,4975,355,light),(4975,5000,399,shade)]:pil(y,z,r,f)
 for j,f in [(80,shade),(61,light),(36,wall),(18,shade),(0,'#f8f2e7')]:box(-2586-j,3840-j,2586+j,4540+j,f,.13)
 for x in [-2840,2470]:
  for y,z in [(450,1375),(1510,2590),(2590,3720)]:
   bar(x,y,x+370,z,metal,.22);bar(x+29,y+42,x+341,z-42,'#607684')
   for k in range(y+60,z-42,31):line(x+29,k,x+341,k,.13,'METAL')
 bar(-2450,450,2450,3720,metal,.25)
 for a,b,n in [(-2450,-450,4),(-450,470,2),(470,2450,4)]:
  for y,z,r in [(450,2620,4),(2720,3720,2)]:
   if n==2 and y==450:continue
   x=a+43;u=b-43;bot=y+40;top=z-40
   bar(a,y,b,z,metal,.2);bar(x-12,bot-12,u+12,top+12,'#b4bec2')
   box(x,bot,u,top,glass,.17,'GLASS')
   for i in range(1,n):
    t=x+(u-x)*i/n;bar(t-10,bot,t+10,top,'#9babb0',.11)
   for i in range(1,r):
    t=bot+(top-bot)*i/r;bar(x,t-10,u,t+10,'#9babb0',.11)
   if not bw:
    for j in range(n):
     t=x+(u-x)*(j+.24)/n
     line(t,top-208,t+125,top-83,.11,'GLASS');line(t+52,top-205,t+125,top-132,.1,'GLASS')
 bar(-450,450,470,2620,metal,.23);bar(-422,468,442,2594,'#a4b3b9');bar(-356,596,376,2522,metal)
 box(-340,610,360,2506,'#c7e1e2',.18,'GLASS')
 for y in (676,1890,2110):bar(397,y,502,y+38,'#cdd5d7');bar(453,y-13,480,y+51)
 for y in (870,1700):bar(-409,y,-321,y+17)
 bar(-335,745,-311,1810,'#ecf0ed',.2)
 for y,z,r in [(0,220,3000),(220,245,3015),(245,360,2880),(360,385,2895),(385,450,2850)]:
  box(-r,y,r,z,stone if y in (0,245,385) else '#a29683',.2,'STONE')
 line(-3860,0,3860,0,.25,'STONE')
def cells(p,q):
 for a,b,n in [(-2450,-450,4),(-450,470,2),(470,2450,4)]:
  for j in range(n):dim(a+j*(b-a)/n,a+(j+1)*(b-a)/n,p,q,str((b-a)//n))
for i in [3,4]:
 sheet(i,'Цветная развёртка' if i==3 else 'Фасад с размерами','М 1:25   /   A3   /   мм','Кирочная улица. Существующая витрина с центральным входом.' if i==3 else '≈  Требует проверки по месту.   *  Размер из образца.   В скобках — размеры по чертежу.   «293,5» на фото при чтении в см даёт 2 935 мм, на 35 мм больше расчёта.')
 origin(off=(i-3)*12000);facade()
 if i==4:
  for a,b,t in [(-2450,-450,'2 000'),(-450,470,'920'),(470,2450,'(1 980)')]:dim(a,b,450,660,t)
  dim(-2450,2450,3720,3930,'≈4 900');dim(-2586,2586,4540,5220,'5 172*')
  dim(-2880,2880,360,122,'5760')
  dim(-3000,3000,0,-235,'≈6 000');dim(-3527.5,3527.5,0,-420,'7 055*')
  dim(0,5000,-3528,-4230,'5000',True);dim(0,426,-3528,-3810,'426*',True)
  dim(450,2620,-450,90,'≈2 170',True)
  dim(0,450,3000,3840,'≈450',True)
  dim(450,2620,2450,3840,'≈2 170',True)
  dim(2620,2720,2450,3840,'100',True)
  dim(2720,3720,2450,3840,'1 000',True)
  dim(3840,4540,2586,3840,'700',True)
  dim(450,3720,3000,4030,'(3 270)',True)
  dim(2859.5,3527.5,426,775,'668*')
  dim(1620,2620,1840,2120,'1 000',True)
  dim(0,220,-3000,-4030,'220',True)
  dim(220,360,-2880,-4030,'140',True)
  dim(360,450,-2850,-4030,'(90)',True,44)
  dim(450,1375,-2840,-4030,'(925)',True)
  dim(1375,1510,-2840,-4030,'(135)',True)
  dim(1510,2590,-2840,-4030,'(1 080)',True)
  dim(2590,3720,-2840,-4030,'(1 130)',True)
  dim(3720,3840,-2586,-4030,'(120)',True)
  dim(3840,4540,-2586,-4030,'700',True)
  dim(4540,4680,-2586,-4030,'140',True)
  dim(4680,4820,-3528,-4030,'140',True)
  dim(4820,5000,-3528,-4030,'180',True)
  dim(0,5000,3528,4230,'5000',True)
  dim(-2840,-2470,3720,4150,'(370)')
  dim(2470,2840,3720,4150,'(370)')
  dim(-450,2450,2620,2890,'(2 900)   /   фото «293,5»')
  dim(-2450,-450,2620,2890,'2 000')
  cells(3720,3470)
  for a,b,n in [(-2450,-450,4),(470,2450,4)]:
   for j in range(4):dim(a+j*(b-a)/4,a+(j+1)*(b-a)/4,2620,2395,str((b-a)//4))
  for j in range(4):dim(450+542.5*j,450+542.5*(j+1),-2450,-2160,'542,5',True,-110 if j==3 else 0)
  dim(2720,3220,-2450,-2310,'(500)',True)
  dim(3220,3720,-2450,-2310,'(500)',True)
  dim(-340,360,610,920,'(700)')
  dim(610,2506,360,286,'(1 896)',True)
  dim(-3527.5,-2859.5,426,775,'668*')
  dim(-2859.5,2859.5,5000,5400,'(5 719)')
  for x,y,u,v,t in [(-2859,4510,-2050,4380,'Выступ ≈130'),(2380,4520,1830,4430,'Стена ≈900')]:
   line(x,y,u,v,.15,'DIM');label(u,v,t,h=3.1)
  for y in [1850,3300]:
   for s in [-1,1]:
    x=s*3640;line(x,y,x+s*95,y,.25,'CUT');line(x,y-170,x,y+50,.23,'CUT')
    line(x,y+50,x-22,y-20,.25,'CUT');line(x,y+50,x+22,y-20,.25,'CUT');label(x,y-241,'2',h=3.5)
   break
  for y in [-130,5015]:
   line(10,y,10,y+95,.25,'CUT');line(-126,y+54,37,y+54,.21,'CUT')
   for k in [-1,1]:line(37,y+54,-30,y+54+k*20,.23,'CUT')
   label(-230,y+54,'1',h=3.4)
 end()
sheet(5,'Разрезы витрины','М 1:25   /   A3   /   мм','Профили, вылет карниза, глубина откосов и положение рамы показаны условно. Для изготовления нужны натурные обмеры.')
origin(69,49,25,22000)
def sec(x,y,a,b,hatch=False):
 box(x,y,a,b,None,.25,'SECTION')
 if hatch:
  for r in range(90,int(a-x+b-y),95):
   u=max(0,r-b+y);v=min(a-x,r)
   line(x+u,y+r-u,x+v,y+r-v,.1,'SECTION')
sec(0,3720,900,5000,True)
for y,z,t in [(3720,3780,50),(3780,3840,82),(4540,4600,82),(4680,4701,60),(4701,4734,115),(4734,4766,155),(4766,4812,240),(4812,4820,270),(4973,5000,120)]:sec(-t,y,0,z)
sec(190,450,275,3720)
for y,z in [(450,600),(2550,2620),(2620,2720),(3195,3225),(3645,3720)]:sec(190,y,275,z,True)
sec(0,0,1100,450,True);sec(-480,0,0,360,True);sec(-900,0,-480,220,True)
line(-1130,0,1190,0,.2,'SECTION')
dim(0,900,5000,5190,'≈900');dim(0,220,-900,-1110,'220',True);dim(220,360,-480,-1110,'140',True)
dim(0,450,1100,1190,'≈450',True);dim(450,2620,275,-320,'≈2 170',True);dim(2620,2720,275,-320,'100',True);dim(2720,3720,275,-320,'1 000',True)
dim(3840,4540,0,-400,'700',True)
line(-900,5000,0,5000,.13,'DIM')
dim(0,5000,-900,-1325,"5000",True)
#txt(61,17,'1–1    Вертикальный разрез по двери',3.65,'center',True)
dim(-900,-480,0,-190,'420')
dim(-480,0,0,-190,'480')
dim(-900,0,0,-370,'900')
dim(360,450,-480,-1110,'90',True,44)
def plan():
 for a,b in [(-3527.5,-2450),(2450,3527.5)]:sec(a,0,b,900,True)
 for x in [-3527.5,2859.5]:sec(x,-130,x+668,0,True)
 for x in [-2840,2470]:sec(x,-60,x+370,0)
 for x in [-2450,-525,435,2380]:sec(x,190,x+70,275,True)
 for a,b in [(-2380,-525),(505,2380)]:
  for y in (221,244):line(a,y,b,y,.17,'SECTION')
  for j in range(1,4):
   x=a+(b-a)*j/4;sec(x-10,203,x+10,262)
 sec(-415,193,435,272);sec(-351,120,-310,193)
 def edge(x,y,a,b,w=.09):line(x,y,a,b,w,'SECTION')
 for a,b in [(-3000,-450),(470,3000)]:
  for u,v,h in [(a,b,1344),(a+100,b-100,1244)]:
   edge(u,900,u,h);edge(u,h,v,h);edge(v,h,v,900)
 dim(-3000,-2900,1344,1530,'100',False,-105)
 dim(-2900,-550,1244,1530,'2350')
 dim(570,2900,1244,1530,'2330')
 dim(2900,3000,1344,1530,'100',False,105)
 dim(244,1244,1640,1700,"1000",True,192)
 dim(1244,1344,3000,3200,"100",True,65)
 dim(244,1244,-1660,-1680,"1000",True,192)
 edge(-2880,0,2880,0,.15)
 edge(-2880,-480,2880,-480,.20)
 edge(-3000,-900,3000,-900,.20)
 for sign in [-1,1]:
  edge(sign*2880,-130,sign*2880,-480,.17)
  edge(sign*2880,-480,sign*3000,-480,.17)
  edge(sign*3000,-480,sign*3000,-900,.17)
 dim(-3527.5,3527.5,900,2070,'7055')
 dim(-3527.5,-2450,900,1890,'1077,5')
 dim(2450,3527.5,900,1890,'1077,5')
 dim(-2450,2450,900,1890,'4900')
 for a,b,t in [(-2450,-450,'2000'),(-450,470,'920'),(470,2450,'1980')]:dim(a,b,275,1710,t)
 dim(0,900,3528,3750,'900',True);dim(-130,0,-3528,-3730,'130',True)
 dim(-2880,2880,-480,-1090,'5760')
 dim(-3000,3000,-900,-1270,'6000')
 dim(-900,-480,3000,3200,'420',True)
 dim(-480,0,2880,3200,'480',True,-66)
 dim(-900,0,3000,3750,'900',True)
 cells(275,490)
origin(260,170,25,32000);plan()
origin(258,22,20,44000)
for a,b,n in [(-2450,-450,4),(-450,470,2),(470,2450,4)]:
 x=a+43;u=b-43
 box(a,0,b,1000);box(x,40,u,960)
 for j in range(1,n):
  v=x+(u-x)*j/n;box(v-10,40,v+10,960)
 box(x,490,u,510)
 for j in range(n):
  l=x+(u-x)*j/n+(10 if j else 0);r=x+(u-x)*(j+1)/n-(10 if j<n-1 else 0)
  dim(l,r,960,1150,('%g'%(r-l)).replace('.',','))
 for y in [40,510]:dim(y,y+450,x,x+130,'450',True)
 dim(a,b,0,-200,str(b-a))
dim(0,1000,2450,2610,'1000',True)
end();exec(open('../tmp/photo5.txt').read())
sheet(7,'','','')
origin(210,14,15,54000)
def bar(x,y,a,b,*args):box(x,y,a,b)
metal=glass=None
if True:
 bar(-2450,450,2450,3720,metal,.25)
 for a,b,n in [(-2450,-450,4),(-450,470,2),(470,2450,4)]:
  for y,z,r in [(450,2620,4),(2720,3720,2)]:
   if n==2 and y==450:continue
   x=a+43;u=b-43;bot=y+40;top=z-40
   bar(a,y,b,z,metal,.2);bar(x-12,bot-12,u+12,top+12,'#b4bec2')
   box(x,bot,u,top,glass,.17,'GLASS')
   for i in range(1,n):
    t=x+(u-x)*i/n;bar(t-10,bot,t+10,top,'#9babb0',.11)
   for i in range(1,r):
    t=bot+(top-bot)*i/r;bar(x,t-10,u,t+10,'#9babb0',.11)
   if not bw:
    for j in range(n):
     t=x+(u-x)*(j+.24)/n
     line(t,top-208,t+125,top-83,.11,'GLASS');line(t+52,top-205,t+125,top-132,.1,'GLASS')
 bar(-450,450,470,2620,metal,.23);bar(-422,468,442,2594,'#a4b3b9');bar(-356,596,376,2522,metal)
 box(-340,610,360,2506,'#c7e1e2',.18,'GLASS')
 for y in (676,1890,2110):bar(397,y,502,y+38,'#cdd5d7');bar(453,y-13,480,y+51)
 for y in (870,1700):bar(-409,y,-321,y+17)
 bar(-335,745,-311,1810,'#ecf0ed',.2)

for a,b,n in [(-2450,-450,4),(-450,470,2),(470,2450,4)]:
 x=a+43;u=b-43
 for j in range(n):
  l=x+(u-x)*j/n+(10 if j else 0);r=x+(u-x)*(j+1)/n-(10 if j<n-1 else 0)
  dim(l,r,3680,3840,('%g'%(r-l)).replace('.',','))
  if n==4:dim(l,r,490,315,('%g'%(r-l)).replace('.',','))
 dim(a,b,450,175,str(b-a))
for a,b,h in [(490,1002.5,'512,5'),(1022.5,1525,'502,5'),(1545,2047.5,'502,5'),(2067.5,2580,'512,5'),(2760,3210,'450'),(3230,3680,'450')]:
 dim(a,b,-2407,-2600,h,True);dim(a,b,2407,2600,h,True)
dim(-340,360,610,870,'700');dim(610,2506,360,125,'1896',True)
dim(-2450,2450,3720,3960,'4900')
dim(450,3720,-2450,-2730,'3270',True)
dim(450,2620,2450,2730,'2170',True);dim(2620,2720,2450,2730,'100',True);dim(2720,3720,2450,2730,'1000',True)
end()
sheet(8,'','','')
origin(210,128,20,66000);plan()
end();c.save()
pdf=fitz.open('../tmp/compact.pdf')
for k,p in enumerate(pdf):
 if k>=3:p.get_pixmap(matrix=fitz.Matrix(.94,.94)).save('../tmp/z%d.png'%k)
 print(k,len(p.get_text().split()),set(sp['font'] for b in p.get_text('dict',flags=0)['blocks'] for l in b['lines'] for sp in l['spans']))
