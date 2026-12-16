p='tmp/v3.py'
s=open(p).read().replace("if v:label(q-2.95*S,mid,t,90)","if v:label(q-2.95*S,mid,t,90,2.5 if b-a<=180 else 3.5)").replace("-2140,'542,5',True)","-2160,'542,5',True,-110 if j==3 else 0)").replace("True,48)","True,44)").replace("(-2859,4510,-2400,4430","(-2859,4510,-2050,4380").replace("origin(65,49","origin(69,49").replace("275,1340","275,-580").replace("1100,1340","1100,1190").replace("dim(0,5000,-900","line(-900,5000,0,5000,.13,'DIM')\ndim(0,5000,-900").replace("origin(258,177","origin(260,177").replace("dim(0,900,3528,3810","dim(0,900,3528,3790")
s=s.replace("dim(0,5000,3528,4670,'5000',True)","dim(0,5000,3528,4670,'5000',True)")
s=s.replace("end();exec(open('../tmp/photo3.txt').read());c.save()", """end();exec(open('../tmp/photo3.txt').read())
sheet(7,'','','')
origin(210,14,15,54000)
def bar(x,y,a,b,*args):box(x,y,a,b)
metal=glass=None
if True:
"""+s[s.index(' bar(-2450,450'):s.index(' for y,z,r in [(0,220')]+"""
for a,b,n in [(-2450,-450,4),(-450,470,2),(470,2450,4)]:
 x=a+43;u=b-43
 for j in range(n):
  l=x+(u-x)*j/n+(10 if j else 0);r=x+(u-x)*(j+1)/n-(10 if j<n-1 else 0)
  dim(l,r,3680,3890,('%g'%(r-l)).replace('.',','))
  if n==4:dim(l,r,490,300,('%g'%(r-l)).replace('.',','))
 dim(a,b,450,100,str(b-a))
for a,b,h in [(490,1002.5,'512,5'),(1022.5,1525,'502,5'),(1545,2047.5,'502,5'),(2067.5,2580,'512,5'),(2760,3210,'450'),(3230,3680,'450')]:
 dim(a,b,-2407,-2630,h,True);dim(a,b,2407,2630,h,True)
dim(-340,360,610,870,'700');dim(610,2506,360,125,'1896',True)
dim(-2450,2450,3720,4080,'4900')
dim(450,3720,-2450,-2900,'3270',True)
dim(450,2620,2450,2900,'2170',True);dim(2620,2720,2450,2900,'100',True);dim(2720,3720,2450,2900,'1000',True)
end();c.save()""")
s=s.replace("'06 Фото с размерами'","'06 Фото с размерами','07 Ячейки'").replace('if k==3:', 'if k in [3,4,6]:').replace("from_page=3,to_page=3);single.save('04 Фасад с размерами.pdf')","from_page=k,to_page=k);single.save({3:'04 Фасад с размерами.pdf',4:'05 Разрезы.pdf',6:'07 Ячейки.pdf'}[k])")
open('tmp/final3.py','w').write(s)
