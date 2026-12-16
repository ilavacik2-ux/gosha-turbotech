s=open('tmp/last4.py').read().replace("os.chdir('Витрина — ступени')","os.chdir('Витрина — ступени')").replace('Витрина — Кирочная улица.pdf','../tmp/compact.pdf')
s=s.replace("exec(open('../tmp/digits.py').read())","""import re
pdfmetrics.registerFont(TTFont('GOST','../tmp/GOSTA.ttf'))
def digits(x,y,t,rot=0,h=3.5,cad=False):
 t=re.sub('[^0-9,]','',t.split('/')[0].split('×')[-1])
 h=2.5 if h<3 else 3.5
 size=h/.7
 w=pdfmetrics.stringWidth(t,'GOST',size)
 c.saveState();c.translate(x,y);c.rotate(rot);c.setFillColorRGB(1,1,1);c.rect(-w/2-.65,-h*.63,w+1.3,h*1.26,stroke=0,fill=1)
 c.setFont('GOST',size);c.setFillColorRGB(0,0,0);c.drawCentredString(-.36,-h*.5,t);c.restoreState()
def label(x,y,t,rot=0,h=3.5):digits(X+x/S,Y+y/S,t,rot,h)
""")
s=s[:s.index('from ezdxf import zoom')]+"""pdf=fitz.open('../tmp/compact.pdf')
for k,p in enumerate(pdf):
 if k>=3:p.get_pixmap(matrix=fitz.Matrix(.94,.94)).save('../tmp/z%d.png'%k)
 print(k,len(p.get_text().split()),set(sp['font'] for b in p.get_text('dict',flags=0)['blocks'] for l in b['lines'] for sp in l['spans']))
"""
s=s.replace('photo3.txt','photo5.txt')
a=s.index('for i in [3,4]');b=s.index('sheet(5')
fac=s[a:b]
for u,v in [('4670','4230'),('4270','4030'),('3910','3840'),('-3900','-3810'),('5290','5220'),('5540','5400'),('-296','-235'),('-525','-420'),('3720,4340','3720,4150'),('3720,3990','3720,3930'),('2620,2930','2620,2890'),('426,924','426,775'),('610,1080','610,920'),('450,690','450,660'),('s*3690','s*3640'),('s*145','s*95'),('[-160,5030]','[-130,5015]'),("label(-175,y+54","label(-230,y+54")]:fac=fac.replace(u,v)
s=s[:a]+fac+s[b:]
a=s.index('def plan():');b=s.index('origin(260')
pl=s[a:b]
for u,v in [(',1840,',',1530,'),(',2260,',',1710,'),(',2580,',',1890,'),(',3020,',',2070,'),('-1120','-1090'),('-1360','-1270'),('3290','3200'),('3790','3750'),('-3780','-3730'),('275,540','275,490')]:pl=pl.replace(u,v)
s=s[:a]+pl+s[b:]
for u,v in [('275,-580','275,-320'),('0,-650','0,-400'),('5000,5270','5000,5190'),('-1440','-1325'),('-1150','-1110'),('0,-240','0,-190'),('0,-500','0,-370'),('260,154','260,170'),('210,107','210,128'),('960,1260','960,1150'),('2450,2710','2450,2610'),('3680,3890','3680,3840'),('3720,4080','3720,3960'),('450,100,str','450,175,str'),('490,300','490,315'),('2450,-2900','2450,-2730'),('2450,2900','2450,2730'),('2407,2630','2407,2600'),('2407,-2630','2407,-2600'),('2.95*S','2.65*S'),('3.05*S','2.68*S')]:s=s.replace(u,v)
open('tmp/d5.py','w').write(s)
p=open('tmp/photo3.txt').read()
for u,v in [('60,27','60,36'),('89,44','89,45'),('317,391','317,375'),('330,404','330,384'),('41,26','41,31'),('41,15','41,23'),('203,217','203,212'),('170,190','170,185'),('62,81','62,77'),('q-3 ','q-2.65 '),('q+3,','q+2.65,')]:p=p.replace(u,v)
open('tmp/photo5.txt','w').write(p)
