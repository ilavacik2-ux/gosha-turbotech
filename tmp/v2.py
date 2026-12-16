from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import ezdxf,os,glob,pymupdf as fitz
from ezdxf.enums import TextEntityAlignment
os.chdir('Витрина — обмеры')
for n,s in [('A',''),('B',' Bold')]:pdfmetrics.registerFont(TTFont(n,'/System/Library/Fonts/Supplemental/Arial'+s+'.ttf'))
doc=ezdxf.new('R2013',setup=True,units=4); m=doc.modelspace()
doc.styles.new('Arial',dxfattribs={'font':'arial.ttf'})
for l,i in [('WALL',32),('GLASS',151),('METAL',5),('STONE',34),('DIM',7),('CUT',7),('SECTION',7)]:doc.layers.add(l,color=i)
c=Canvas('Витрина — Кирочная улица.pdf',pagesize=(420*mm,297*mm))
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
 txt(13,281,title,6.1,bold=True);txt(407,282,'КИРОЧНАЯ УЛИЦА     /     ВИТРИНА        •        0'+str(i),3.3,'right',True,accent if not bw else black)
 seg(13,276,407,276,.24,ink)
 txt(13,6,foot,2.95);txt(407,6,sub,3,'right',True)
 seg(13,11,407,11,.16,ink)
def end():c.restoreState();c.showPage()
for i,n in [(1,'Цветная визуализация'),(2,'Чёрно-белая визуализация')]:
 f=glob.glob('0%d*.png'%i)
 if not f:continue
 sheet(i,n,'ФРОНТАЛЬНЫЙ ВИД','Вид со стороны улицы. Карниз и ступени восстановлены по общему виду фасада.')
 c.drawImage(f[0],14,13,392,261,preserveAspectRatio=True,anchor='c');end()
pal={'WALL':'#9b6045','METAL':'#38576a','STONE':'#75634e','GLASS':'#438890','CUT':black,'DIM':black,'SECTION':black}
def origin(x=210,y=37,s=25,off=0):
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
def label(x,y,t,rot=0,h=3.25):
 c.saveState();c.translate(X+x/S,Y+y/S);c.rotate(rot)
 width=pdfmetrics.stringWidth(t,'A',h)
 c.setFillColorRGB(1,1,1);c.rect(-width/2-.6,-h*.55,width+1.2,h*1.1,fill=1,stroke=0)
 txt(0,-h*.34,t,h,'center',False,black);c.restoreState()
 m.add_text(t,dxfattribs=dict(style='Arial',height=h*S*.74,rotation=rot,**attrs('DIM',.15))).set_placement((O+x,y),align=TextEntityAlignment.MIDDLE_CENTER)
def dim(a,b,p,q,t,v=False,shift=0):
 def ln(x,y,u,z,w=.13):line(*((y,x,z,u) if v else (x,y,u,z)),w,'DIM')
 z=1 if q>p else -1
 ln(a-1.6*S,q,b+1.6*S,q)
 for j in (a,b):
  ln(j,p+z*.65*S,j,q+z*1.55*S)
  ln(j-S,q-S,j+S,q+S,.25)
 mid=(a+b)/2+shift
 if v:label(q-2.45*S,mid,t,90)
 else:label(mid,q+2.55*S,t)
def facade():
 wall='#eed1ac';light='#fae4c5';shade='#c39773';glass='#d4e9e9';metal='#8394a0';stone='#d0bfa9'
 def bar(x,y,a,b,f=metal,w=.15):box(x,y,a,b,f,w,'METAL')
 box(-3527.5,0,3527.5,5800,wall,.25)
 for y,z,f in [(5000,5030,shade),(5030,5080,light),(5080,5120,shade),(5120,5200,wall),(5200,5230,light),(5230,5260,shade),(5260,5320,light),(5320,5340,shade),(5710,5760,light),(5760,5800,shade)]:
  box(-3527.5,y,3527.5,z,f,.2)
 for sign in (-1,1):
  x=sign*3193.5
  def pil(y,z,r,f):box(x-r,y,x+r,z,f,.19)
  for i in range(3):box(x-334,142*i,x+334,142*i+142,stone,.17,'STONE')
  for i in range(3):line(x+(-135 if i%2 else 120),142*i,x+(-135 if i%2 else 120),142*i+142,.1,'STONE')
  pil(426,1340,334,wall);pil(1340,1410,350,shade);pil(1410,1480,370,wall);pil(1480,1510,386,light)
  for j in range(8):
   y=1510+j*436.25
   pil(y,y+436.25,334,shade);pil(y+27,y+426,334,wall)
   line(x-334,y+408,x+334,y+408,.1)
  for y,z,r,f in [(5000,5050,344,light),(5050,5110,357,shade),(5110,5190,382,wall),(5190,5230,403,light),(5230,5310,425,wall),(5310,5340,440,shade),(5340,5690,334,wall),(5690,5735,355,light),(5735,5800,399,shade)]:pil(y,z,r,f)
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
for i in [3,4]:
 sheet(i,'Цветная развёртка' if i==3 else 'Фасад с размерами','М 1:25   /   A3   /   мм','Кирочная улица. Существующая витрина с центральным входом.' if i==3 else '≈  Требует проверки по месту.   *  Размер из образца.   В скобках — размеры по чертежу.   «293,5» на фото при чтении в см даёт 2 935 мм, на 35 мм больше расчёта.')
 origin(off=(i-3)*12000);facade()
 if i==4:
  for a,b,t in [(-2450,-450,'2 000'),(-450,470,'920'),(470,2450,'(1 980)')]:dim(a,b,450,690,t)
  dim(-2450,2450,3720,3990,'≈4 900');dim(-2586,2586,4540,4750,'5 172*')
  dim(-3000,3000,0,-296,'≈6 000');dim(-3527.5,3527.5,0,-525,'7 055*')
  dim(0,5000,-3528,-4670,'≈5 000',True);dim(0,426,-3528,-3900,'426*',True)
  dim(450,2620,-450,90,'≈2 170',True)
  dim(0,450,3000,3910,'≈450',True)
  dim(450,2620,2450,3910,'≈2 170',True)
  dim(2620,2720,2450,3910,'100',True)
  dim(2720,3720,2450,3910,'1 000',True)
  dim(3840,4540,2586,3910,'700',True)
  dim(450,3720,3000,4270,'(3 270)',True)
  dim(2859.5,3527.5,426,924,'668*')
  dim(1620,2620,1840,2120,'1 000',True)
  dim(0,220,-3000,-4270,'220',True)
  dim(220,360,-2880,-4270,'140',True)
  dim(360,450,-2850,-4270,'(90)',True,48)
  dim(450,1375,-2840,-4270,'(925)',True)
  dim(1375,1510,-2840,-4270,'(135)',True)
  dim(1510,2590,-2840,-4270,'(1 080)',True)
  dim(2590,3720,-2840,-4270,'(1 130)',True)
  dim(3720,3840,-2586,-4270,'(120)',True)
  dim(3840,4540,-2586,-4270,'700',True)
  dim(4540,5000,-2586,-4270,'(460)',True)
  dim(5000,5340,-3528,-4270,'(340)',True)
  dim(5340,5800,-3528,-4270,'(460)',True)
  dim(5000,5800,-3528,-4670,'(800)',True)
  dim(0,5800,3528,4670,'(5 800)',True)
  dim(-2840,-2470,3720,4340,'(370)')
  dim(2470,2840,3720,4340,'(370)')
  dim(-450,2450,2620,2930,'(2 900)   /   фото «293,5»')
  dim(-2450,-450,2620,2930,'2 000')
  dim(470,2450,3720,3470,'4 × (495)')
  dim(-450,470,3720,3470,'2 × (460)')
  dim(-2450,-450,3720,3470,'4 × (500)')
  dim(2720,3220,-2450,-2190,'(500)',True)
  dim(3220,3720,-2450,-2190,'(500)',True)
  dim(-340,360,610,1080,'(700)')
  dim(610,2506,360,286,'(1 896)',True)
  dim(-3527.5,-2859.5,426,924,'668*')
  dim(-2859.5,2859.5,5340,5500,'(5 719)')
  for x,y,u,v,t in [(-2859,4820,-2400,4880,'Выступ ≈130'),(2380,4900,1830,4880,'Стена ≈900')]:
   line(x,y,u,v,.15,'DIM');label(u,v,t,h=3.1)
  for y in [1850,3300]:
   for s in [-1,1]:
    x=s*3690;line(x,y,x+s*145,y,.25,'CUT');line(x,y-170,x,y+50,.23,'CUT')
    line(x,y+50,x-22,y-20,.25,'CUT');line(x,y+50,x+22,y-20,.25,'CUT');label(x,y-241,'2',h=3.5)
   break
  for y in [-160,5850]:
   line(10,y,10,y+95,.25,'CUT');line(-126,y+54,37,y+54,.21,'CUT')
   for k in [-1,1]:line(37,y+54,-30,y+54+k*20,.23,'CUT')
   label(-175,y+54,'1',h=3.4)
 end()
sheet(5,'Разрезы витрины','М 1:25   /   A3   /   мм','Профили, вылет карниза, глубина откосов и положение рамы показаны условно. Для изготовления нужны натурные обмеры.')
origin(61,29,25,22000)
def sec(x,y,a,b,hatch=False):
 box(x,y,a,b,None,.25,'SECTION')
 if hatch:
  for r in range(90,int(a-x+b-y),95):
   u=max(0,r-b+y);v=min(a-x,r)
   line(x+u,y+r-u,x+v,y+r-v,.1,'SECTION')
sec(0,3720,900,5800,True)
for y,z,t in [(3720,3780,50),(3780,3840,82),(4540,4600,82),(5000,5050,60),(5050,5130,115),(5130,5210,155),(5210,5320,240),(5320,5340,270),(5730,5800,120)]:sec(-t,y,0,z)
sec(190,450,275,3720)
for y,z in [(450,600),(2550,2620),(2620,2720),(3195,3225),(3645,3720)]:sec(190,y,275,z,True)
sec(0,0,1100,450,True);sec(-480,0,0,360,True);sec(-900,0,-480,220,True)
line(-1130,0,1190,0,.2,'SECTION')
dim(0,900,5800,5980,'≈900');dim(0,220,-900,-1150,'220',True);dim(220,360,-480,-1150,'140',True)
dim(0,450,1100,1340,'≈450',True);dim(450,2620,275,1340,'≈2 170',True);dim(2620,2720,275,1340,'100',True);dim(2720,3720,275,1340,'1 000',True)
dim(3840,4540,0,-650,'700',True)
txt(61,17,'1–1    Вертикальный разрез по двери',3.65,'center',True)
origin(258,201,25,32000)
for a,b in [(-3527.5,-2450),(2450,3527.5)]:sec(a,0,b,900,True)
for x in [-3527.5,2859.5]:sec(x,-130,x+668,0,True)
for x in [-2840,2470]:sec(x,-60,x+370,0)
for x in [-2450,-525,435,2380]:sec(x,190,x+70,275,True)
for a,b in [(-2380,-525),(505,2380)]:
 for y in (221,244):line(a,y,b,y,.17,'SECTION')
 for j in range(1,4):
  x=a+(b-a)*j/4;sec(x-10,203,x+10,262)
sec(-415,193,435,272);sec(-351,120,-310,193)
for y in [0,-480,-900]:line(-3000,y,3000,y,.15,'SECTION')
for x in [-3000,3000]:line(x,0,x,-900,.17,'SECTION')
dim(-2450,2450,900,1260,'≈4 900')
for a,b,t in [(-2450,-450,'2 000'),(-450,470,'920'),(470,2450,'(1 980)')]:dim(a,b,275,775,t)
dim(0,900,3528,3810,'≈900',True);dim(-130,0,-3528,-3780,'≈130',True)
dim(-3000,3000,-900,-1160,'≈6 000')
txt(258,144,'2–2    Горизонтальный разрез по витрине',3.65,'center',True)
seg(124,132,406,132,.18)
txt(124,122,'Сверка размеров',4.6,bold=True)
for x,s in [(124,'Элемент'),(200,'Фото с пометками, мм'),(297,'Образец «Витрина», мм')]:txt(x,111,s,3.35,bold=True)
for j,row in enumerate([('Витрина','≈4 900','4 888'),('Входная дверь','920 × ≈2 170','1 167 × 1 947'),('Левая и правая части','2 000  /  (1 980) по разности','2 470  /  865'),('Поле вывески','Высота 700','5 172 × 793'),('Верхняя часть остекления','1 000 и перемычка 100','872'),('Подъём ко входу','≈450 от тротуара','246')]):
 y=101-9*j;seg(124,y+6,406,y+6,.1,'#aaaaaa')
 for x,s in zip([124,200,297],row):txt(x,y,s,3.4,col=black)
for j,t in enumerate(['На фотографии дверь расположена по центру. В образце проём смещён, поэтому размеры двух вариантов приведены отдельно.','Высота 5 000 мм принята до низа карниза. Верх парапета восстановлен по пропорциям фотографии.','Сумма подступенков 220 + 140 = 360 мм. Разницу до отметки 450 мм нужно проверить у порога.','От двери до правого края по расчёту 4 900 − 2 000 = 2 900 мм. Запись «293,5» и малую отметку справа от двери нужно уточнить.']):
 txt(124,43-7*j,t,3.23)
end();exec(open('../tmp/photo2.txt').read());c.save()
from ezdxf import zoom
zoom.extents(m);doc.saveas('Развёртки и разрезы.dxf')
pdf=fitz.open('Витрина — Кирочная улица.pdf')
for k,p in enumerate(pdf):
 p.get_pixmap(matrix=fitz.Matrix(.88,.88)).save('../tmp/p%d.png'%k)
 if k==3:
  single=fitz.open();single.insert_pdf(pdf,from_page=3,to_page=3);single.save('04 Фасад с размерами.pdf')
 if k>=2:p.get_pixmap(dpi=200).save(['03 Цветная развёртка','04 Размеры','05 Разрезы','06 Фото с размерами'][k-2]+'.png')
