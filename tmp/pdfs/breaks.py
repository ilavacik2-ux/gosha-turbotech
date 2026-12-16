import fitz as f,re
out='../../Фарфорус/Фасады/'
for num in ['04','05']:
 d=f.open('source04.pdf');p=d[0];b=d.xref_stream(3).decode('latin1')
 b=b[:b.index('0 0 0 RG\n.15 w\nn 95.64 229.8 m')]+'Q\n'
 b=re.sub(r'BT 1 0 0 1 13 6 Tm .*?ET\n','',b)
 b=b.replace('n 13 276 m 407 276 l S','')
 if num=='05':
  b=b[:b.index('.137255 .2 .219608 rg')]+b[b.index('.25 w\n0 0 0 RG\n1 1 1 rg\nn 68.9 37'):b.index('n 55.6 37 m 364.4 37 l S')]+'n 55.6 37 m 364.4 37 l S\nQ\n'
  d.update_stream(28,b'q 1 0 0 1 0 -9 cm /fzFrm0 Do Q')
 else:
  def clean(m):
   t=m[6].split('   /')[0].replace(r'\035','').replace('*','').replace(r'\(','').replace(r'\)','')
   w=sum(1.8075 if a.isdigit() else .903 for a in t.replace(r'\207','00'))
   return f'n {-w/2-.55:.4f} {m[1]} {w+1.1:.4f} {m[2]} re f*\n0 0 0 rg\nBT 1 0 0 1 {-w/2:.4f} {m[3]} Tm /F3+0 {m[4]} Tf {m[5]} TL ({t}) Tj T* ET'
  b,n=re.subn(r'n -[\d.]+ (-[\d.]+) [\d.]+ ([\d.]+) re f\*\n0 0 0 rg\nBT 1 0 0 1 -[\d.]+ (-[\d.]+) Tm /F3\+0 ([\d.]+) Tf ([\d.]+) TL \((.*?)\) Tj T\* ET',clean,b)
  print(n)
 b=b.replace('n 55.6 37 m 364.4 37 l S','''n 61 37 m 359 37 l S
q .19 G .20 w 0 j
n 61 37 m 61 150 l 59 151.5 l 63 154.5 l 61 156 l
61 275 l 207 275 l 208.5 273 l 211.5 277 l 213 275 l
359 275 l 359 156 l 361 154.5 l 357 151.5 l 359 150 l 359 37 l S
Q''')
 d.update_stream(3,b.encode('latin1'))
 path=out+num+' Фасад с разрывами'
 d.save(path+'.pdf',garbage=4,deflate=True)
 t=f.open(path+'.pdf');r=t[0];print(r.get_text()[:460])
 r.get_pixmap(matrix=f.Matrix(3,3)).save(path+'.png')
 r.get_pixmap(matrix=f.Matrix(.87,.87)).save(num+'br.png')
