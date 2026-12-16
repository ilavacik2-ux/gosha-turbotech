import re
s=open('tmp/v2.py').read().replace('Витрина — обмеры','Витрина 5000')
def sub(a,b,r):
 global s
 i=s.index(a);s=s[:i]+r+s[s.index(b,i):]
sub(' txt(13,281','def end','')
sub('def label','def dim',"exec(open('../tmp/digits.py').read())\n")
s=s.replace('origin(x=210,y=37','origin(x=210,y=56').replace('2.45*S','2.95*S').replace('2.55*S','3.05*S')
def remap(t):
 n=int(t[0]);return str(round(4680+(n-5000)*140/340 if n<5340 else 4820+(n-5340)*180/460))
for a,b in [('def facade',' for j,f in [(80'),('sec(0,3720','sec(190,450')]:
 i=s.index(a);j=s.index(b,i);s=s[:i]+re.sub(r'\b5[0-8]\d\d\b',remap,s[i:j])+s[j:]
s=s.replace('436.25','396.25').replace('y+426','y+386').replace('y+408','y+368')
s=s.replace('4540,4750','4540,5290').replace('≈5 000','5000').replace('[-160,5850]','[-160,5030]')
sub('  dim(4540,5000','  dim(-2840',"""  dim(4540,4680,-2586,-4270,'140',True)
  dim(4680,4820,-3528,-4270,'140',True)
  dim(4820,5000,-3528,-4270,'180',True)
  dim(0,5000,3528,4670,'5000',True)
""")
sub('  dim(470,2450,3720','  dim(2720,3220',"""  cells(3720,3470)
  for a,b,n in [(-2450,-450,4),(470,2450,4)]:
   for j in range(4):dim(a+j*(b-a)/4,a+(j+1)*(b-a)/4,2620,2395,str((b-a)//4))
  for j in range(4):dim(450+542.5*j,450+542.5*(j+1),-2450,-2140,'542,5',True)
""")
s=s.replace('-2190','-2310').replace('2859.5,5340,5500','2859.5,5000,5540').replace('(-2859,4820,-2400,4880','(-2859,4510,-2400,4430').replace('(2380,4900,1830,4880','(2380,4520,1830,4430')
s=s.replace('for i in [3,4]:',"""def cells(p,q):
 for a,b,n in [(-2450,-450,4),(-450,470,2),(470,2450,4)]:
  for j in range(n):dim(a+j*(b-a)/n,a+(j+1)*(b-a)/n,p,q,str((b-a)//n))
for i in [3,4]:""")
s=s.replace('origin(61,29','origin(65,49').replace('5800,5980','5000,5270').replace('txt(61,17', 'dim(0,5000,-900,-1440,"5000",True)\n#txt(61,17').replace('origin(258,201','origin(258,177')
s=s.replace('dim(-2450,2450,900,1260',"""cells(275,570)
dim(-3527.5,3527.5,900,2360,'7055')
dim(-3527.5,-2450,900,1820,'1077,5')
dim(2450,3527.5,900,1820,'1077,5')
dim(-2450,2450,900,1820""").replace('dim(a,b,275,775,t)','dim(a,b,275,1240,t)')
sub('txt(264,144' if 'txt(264,144' in s else 'txt(258,144','end();exec',"""for a,b,n in [(-2450,-450,4),(-450,470,2),(470,2450,4)]:
 for j in range(n):dim(a+j*(b-a)/n,a+(j+1)*(b-a)/n,275,1010,str((b-a)//n))
""")
s=s.replace('cells(275,570)','').replace('photo2.txt','photo3.txt')
s=s.replace('end();exec',"""origin(258,21,20,44000)
for a,b,n in [(-2450,-450,4),(-450,470,2),(470,2450,4)]:
 x=a+43;u=b-43
 box(a,0,b,1000);box(x,40,u,960)
 for j in range(1,n):
  v=x+(u-x)*j/n;box(v-10,40,v+10,960)
 box(x,490,u,510)
 for j in range(n):
  l=x+(u-x)*j/n+(10 if j else 0);r=x+(u-x)*(j+1)/n-(10 if j<n-1 else 0)
  dim(l,r,960,1260,('%g'%(r-l)).replace('.',','))
 for y in [40,510]:dim(y,y+450,x,x+130,'450',True)
 dim(a,b,0,-200,str(b-a))
dim(0,1000,2450,2710,'1000',True)
end();exec""")
s=s.replace("c.save()","c.save()").replace("'04 Фасад с размерами.pdf'","'04 Фасад с размерами.pdf'")
open('tmp/v3.py','w').write(s)
p=open('tmp/photo2.txt').read()
p=p[:p.index(' c.saveState()')]+""" digits(q-3 if v else mid,mid if v else q+3,t,90 if v else 0)
"""+p[p.index('for a,b,t in [(109'):]
p=p.replace("41,217,60,27,'≈5 000'","41,253,60,27,'5000'").replace("pd(217,253,60,27,'(800)',True)","""for a,b,n,t in [(109,190,4,'500'),(190,231,2,'460'),(231,311,4,'495')]:
 for j in range(n):
  l=a+(b-a)*j/n;r=a+(b-a)*(j+1)/n
  pd(l,r,170,162,t)
  if n==4:pd(l,r,139,130,t)
for j in range(4):pd(62+19.25*j,62+19.25*(j+1),109,121,'542,5',True)""")
p=re.sub(r"pd\(\d+,\d+,170,162,'.*?'\)","",p)
open('tmp/photo3.txt','w').write(p)
