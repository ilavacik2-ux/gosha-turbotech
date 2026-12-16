import fitz as f
a=f.open('5.pdf');q=a[2]
# PDF color separation for architectural printing
n=33
table=bytearray()
for B in range(n):
 for G in range(n):
  for R in range(n):
   r,g,b=[v*255/(n-1) for v in (R,G,B)]
   y=.3*r+.55*g+.15*b
   if y>245:col=(255,255,255)
   elif y<30: col=(33,32,31)
   elif r>g+18 and g<b:col=(198,148,149)
   elif b>r+9:col=(182,195,210) if y<155 else (225,236,241)
   elif r>b+15:col=(229,211,187)
   else:col=(193,188,181) if y<100 else (238,236,231)
   k=min(1,max(0,(y-17)/35))
   table.extend(round(min(255,(1-k)*32+k*(v*.88+t*.12))) for v,t in zip(col,[r,g,b]))
ref=a.get_new_xref()
a.update_object(ref,f'<< /FunctionType 0 /Domain [0 1 0 1 0 1] /Range [0 1 0 1 0 1] /Size [{n} {n} {n}] /BitsPerSample 8 >>')
a.update_stream(ref,bytes(table))
a.xref_set_key(62,'ColorSpace',f'[/DeviceN [/ToneR /ToneG /ToneB] /DeviceRGB {ref} 0 R]')
a.save('test.pdf')
t=f.open('test.pdf')
rgb=f.Pixmap(f.csRGB,f.Pixmap(t,62))
a.xref_set_key(62,'ColorSpace','/DeviceRGB')
a.update_stream(62,rgb.samples)
s=q.read_contents()
strokes=[];clips=[]
def edge(x,y,X,Y):
 u=int(X>x);v=int(Y>y)
 if Y<y:v=-1
 cx=(x+X)/2;cy=(y+Y)/2
 return [(x,y)]+[(cx+u*i-v*j,cy+v*i+u*j) for i,j in [(-9,0),(-4,-7),(4,7),(9,0)]]
for l,y,r,h in [(201,60,866,448),(978,59,1536,445),(203,526,869,915.5),(977,527,1537,915.5)]:
 pts=edge(l,h,l,y)+edge(l,y,r,y)+edge(r,y,r,h)+[(r,h)]
 path=' '.join(f'{x/2.83465:.4f} {z/2.83465:.4f} '+('l' if i else 'm') for i,(x,z) in enumerate(pts))
 clips.append(path+' h');strokes.append(path+' S')
s=s.replace(b'523.779 0',(' '.join(clips)+' W n\n523.779 0').encode()).replace(b'/Im2 Do\rQ',b'/Im2 Do\rQ\n'+('q 0.18 G 0.29 w 1 j '+' '.join(strokes)+' Q\n').encode())
print(a.xref_object(58))
a.xref_set_key(59,'SoftPaper','<</Type/ExtGState/ca 0.74>>')
boxes=[]
for bl in q.get_text('dict',flags=0)['blocks']:
 for line in bl['lines']:
  for span in line['spans']:
   if span['size']<10:continue
   x,y,X,Y=span['bbox']
   if x>1530 and span["text"]=="3000":x+=31.181;X+=31.181
   boxes.append(f'{(x-1)/2.83465:.3f} {(y-0.6)/2.83465:.3f} {(X-x+2)/2.83465:.3f} {(Y-y+1.2)/2.83465:.3f} re f')
j=s.rfind(b'20.0289 415.089 m',0,s.find(b'/F1 16'))
s=s[:j]+('q /SoftPaper gs 1 g '+' '.join(boxes)+' Q\n').encode()+s[j:]
s=s.replace(b"542.89 95.5599 cm",b"553.89 95.5599 cm").replace(b"542.174 278.153 cm",b"553.174 278.153 cm")
a.update_stream(57,s)
a.save('../../output/pdf/A05.pdf',garbage=4,deflate=True)
