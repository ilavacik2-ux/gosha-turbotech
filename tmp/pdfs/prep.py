s=open('art.py').read()
s=s[:s.index('def plate')]+'''import random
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
''' +s[s.index('def cup'):]
s=s[:s.index(' for j in range(10):')]+''' for j in range(16):
  y=61.6+7.6*j-.105*j*j
  R=5.1-.185*j;half=(153-y)*.34
  n=max(1,round(half/R*1.12))
  for i in range(n):
   u=(2*i-n+1)/max(1,n-1)
   rr=R*rng.uniform(.91,1.08)
   plate(x+u*(half-R*.65)+rng.uniform(-.48,.48),y+rng.uniform(-.8,.8)-abs(u)*.9,rr,-u*29+rng.uniform(-16,16),rng.uniform(.74,.97)-.21*abs(u)-.009*j,rng.random()>.34)
 for y in (144,147,150):plate(x+rng.uniform(-1.3,1.3),y,2.1,rng.uniform(-30,30),.63)
 ln(x,151,x,159);star(x,160,6.1,8);star(x,160,2.9,8)
''' +s[s.index('def left'):]
s=s[:s.index(' for j,(x,y,r,a)')]+''' for x,y,r,a,k in [(142,151,5.8,14,.75),(150,160,5.5,-11,.86),(160,164,5.4,8,.78),(173,170,6,-13,.82),(157,150,4.7,23,.32),(164,155,4.1,-16,.46),(176,150,4.7,22,.55),(141,135,5.5,12,.84),(152,135,4,-43,.69),(163,136,3.8,28,.83),(135,126,4.6,32,.74),(145,125,5,-42,.6),(155,121,3.9,2,.81),(140,114,5.3,-20,.68),(150,106,5.1,14,.79),(140,104,4.6,-31,.4),(146,91,5.2,20,.78),(136,86,3.6,-12,.49)]:
  plate(x,y,r,a,k,True)
 for x,y,a in [(163,101,-9),(179,81,-4),(180,121,6)]:plate(x,y-.8,7.9,a,.37,False)
''' +s[s.index(' for x,y,s,d,a'):]
s=s.replace(' for x,y in [(163,101),(179,81),(180,121)]:el(x,y-.8,7.6,1,.24)','').replace('for x,y,r in [(141,101,2),(183,138,2),(174,115,1.5),(144,157,1.8),(187,92,1.4)]','for x,y,r in [(183,138,2),(174,115,1.5),(187,92,1.4)]')
s=s.replace('plate(x,y,r,20)','plate(x,y,r,20,.54 if x==252 else .86)')
open("prior.py","w").write(s)
