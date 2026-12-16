import fitz as f,re,math
d=f.open('4.pdf');p=d[0];b=p.read_contents()
b,n=re.subn(rb'3473\.52 ([\d.]+) l\nS',rb'4033.52 \1 l\nS',b);assert n==6
b,n=re.subn(rb'3473\.52 [\d.]+ m\n[^S]+S\n0 g\nq\n10 0 0 10 0 0 cm BT\n/R22 [^E]+ET\nQ',lambda m:b'q 1 0 0 1 560 0 cm\n'+m[0]+b'\nQ',b);assert n==6
out=[];boxes=[]
for bl in p.get_text('dict')['blocks']:
 for l in bl['lines']:
  for s in l['spans']:
   if not 8<s['size']<8.1:continue
   t=s['text'];u,v=l['dir'];x,y,X,Y=s['bbox'];x,y=(x+X)/2,(y+Y)/2
   w=(X-s['bbox'][0])*abs(u)+(Y-s['bbox'][1])*abs(v)
   size=13.2
   if u<-.5 or v>.5:u,v=-u,-v
   i=len(boxes)
   if i in (1,55,90,118,99,53,60,57,122,124):size=11.4
   if i==54:y-=9
   if i==1:y+=3
   if i==60:y+=2
   if i==55:y+=2
   if i==57:y-=2
   if i==100:x+=3
   if i==118:x-=4
   if len(boxes)==100:x+=9
   if len(boxes)==126:y+=13
   if len(boxes)==90:y-=5
   L=w*size/16+.95;H=size*.37+.5
   rect=f.Rect(x-L*abs(u)-H*abs(v),y-H*abs(u)-L*abs(v),x+L*abs(u)+H*abs(v),y+H*abs(u)+L*abs(v))
   for j,r in enumerate(boxes):
    if rect.intersects(r): print('collision',j,len(boxes),t,rect&r)
   print(len(boxes),t,round(x),round(y))
   boxes.append(rect)
   out.append(f'q {u:.8f} {-v:.8f} {v:.8f} {u:.8f} {x} {1190.55-y} cm 1 g {-L} {-H} {2*L} {2*H} re f 0 g 0 G .19 w 1 j BT /R18 {size} Tf 2 Tr {0.95-L} {-size*.34} Td <{t.encode("utf-16be").hex()}> Tj ET Q')
b=re.sub(rb'BT\n/R18 8\..*?ET',lambda m:'\n'.join(out).encode(),b,flags=re.S)
d.update_stream(14,b);d.save('../../output/pdf/A04.pdf',deflate=True)
