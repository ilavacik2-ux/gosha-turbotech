import fitz as f,glob,re
s=f.open('sign.pdf')
for k in ['04','05']:
 d=f.open('front.pdf');p=d[0];b=p.read_contents().decode('latin1')
 if k=='05':
  b=b[:b.index('.137255 .2 .219608 rg')]+b[b.index('.25 w\n0 0 0 RG\n1 1 1 rg\nn 68.9 37'):b.index('n 55.6 37 m 364.4 37 l S')]+'n 55.6 37 m 364.4 37 l S\nQ\n'
 if k=="04":
  j=b.index("n 122.4 144.2");z=b.index("n 194.8 80.2",j);v=b[j:z]
  for a,h in [("123.95","137.95"),("123.4","137.4"),("122.4","136.4"),("121.4","135.4"),("119.95","133.95")]:v=v.replace(a,h)
  b=(b[:j]+v+b[z:]).replace("250 156.75 cm","244 156.75 cm").replace("292.35 121.8 cm","292.35 112.8 cm")
 for file in glob.glob('*.vec'):
  j=b.index('\n',b.index('n '+file[:-4].replace('-',' ')+' '))
  b=b[:j]+'\n'+open(file).read()+b[j:]
 d.update_stream(3,b.encode('latin1'))
 p.show_pdf_page(p.rect+(0,9,0,9) if k=="05" else p.rect,s,0)
 path='../../Фарфорус/Фасады/'+k+' Тонкий контур'
 d.save(path+'.pdf',garbage=4,deflate=True)
 t=f.open(path+'.pdf');t[0].get_pixmap(matrix=f.Matrix(3,3)).save(path+'.png')
 t[0].get_pixmap(matrix=f.Matrix(1.7,1.7),clip=(294,205,895,693)).save(k+'detail.png')
