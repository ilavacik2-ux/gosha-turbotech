import fitz as f, re
src='../../output/pdf/A05.pdf'
base=f.open(src);raw=f.open(src);p=raw[2]
b=p.read_contents();b=b[:b.index(b' l S Q\n')+7]
b+=b' Q '* (len(re.findall(rb'\bq\b',b))-len(re.findall(rb'\bQ\b',b)))
raw.update_stream(p.get_contents()[0],b)
print(b[-50:])
p.get_pixmap(matrix=f.Matrix(.52,.52)).save('plain.png')
def build(ids,name):
 d=f.open(src);r=d[2]
 d.update_stream(r.get_contents()[0],b' ')
 r.insert_font(fontname='Dim',fontfile='/System/Library/Fonts/Supplemental/Arial.ttf')
 for i in range(4):
  col=i%2; row=i//2
  x0,y0,x1,y1=[(219,83,847,423),(995,82,1519,421),(220,549,851,890),(994,551,1519,890)][i]
  dx=(-53 if not col else 15);dy=(119+585*row)-y0
  cut=f.Rect(100 if not col else 930,15 if not row else 504,918 if not col else 1630,497 if not row else 985)
  r.show_pdf_page(cut+(dx,dy,dx,dy),raw if i in ids else base,2,clip=cut)
  if i not in ids:continue
  def line(x,y,X,Y,w=.62):
   r.draw_line((x+dx,y+dy),(X+dx,Y+dy),color=(.09,)*3,width=w)
  def label(x,y,n,v=False,big=False):
   t=str(n);size=14 if big else 12.5
   length=f.get_text_length(t,fontsize=size)
   r.insert_text((x+dx if v else x+dx-length/2,y+dy+length/2 if v else y+dy),t,fontname='Dim',fontsize=size,rotate=90 if v else 0,color=(.045,)*3)
  def chain(xs,vals,y,top=False,full=False,ext=None):
   a=-1 if top else 1
   line(xs[0]-5,y,xs[-1]+5,y,.78)
   for x in xs:
    line(x,(ext if ext!=None else (y0-2 if top else y1+2)),x,y+a*5,.45)
    line(x-3.3,y+3.3,x+3.3,y-3.3,1.35)
   for l,h,n in zip(xs,xs[1:],vals):
    if n:label((l+h)/2,y-5,n,big=full)
  def height(x,p,q,n,edge,outer=False):
   sign=1 if edge<x else -1
   line(x,p-5,x,q+5,.78)
   for y in (p,q):
    line(edge,y,x+sign*5,y,.46);line(x-3.3,y+3.3,x+3.3,y-3.3,1.35)
   label(x-5,(p+q)/2,n,True,outer)
  height(x1+56 if col else x0-56,y0,y1,3000,x1+2 if col else x0-2,True)
  if i==0:
   chain([219,252,352,463,609,718,814,847],[235,810,890,1040,890,810,235],y0-55,True)
   chain([219,489,579,847],[2105,700,2105],y1+51)
   chain([618,677],[440],y1+75,ext=y1+55)
  if i==1:
   chain([1175,1228,1288],[400,500],y0-54,True)
   chain([995,1172],[1000],y1+54)
   chain([1208,1350,1415,1519],[900,400,700],y1+54)
   height(1609,129,421,2700,1522)
  if i==2:
   chain([220,486],[2200],y0-55,True)
   chain([596,705,800,851],[890,810,235],y0-55,True)
   chain([220,398,582,851],[1600,1205,2105],y1+51)
   chain([616,675],[440],y1+75,ext=y1+55)
  if i==3:
   chain([1170,1224,1286,1341],[400,500,400],y0-55,True)
   chain([1173,1325],[1200],y0-81,True,ext=y0-64)
   chain([994,1172,1340,1519],[1000,1300,1000],y1+54)
  chain([x0,x1],[3300 if col else 4910],y1+100,full=True,ext=y1+56)
 d.subset_fonts() if False else None
 d.save('../../output/pdf/'+name+'.pdf',garbage=4,deflate=True)
build(range(4),'A05-R')
