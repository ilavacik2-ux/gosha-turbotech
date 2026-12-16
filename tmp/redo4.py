s=open('tmp/new4.py').read().replace("'-925'","'-925'").replace("-925,'1225',True","-1210,'1225',True,235").replace("3290,'480',True","3290,'480',True,-66")
i=s.index('origin(260,154');j=s.index('origin(258,22',i)
s=s[:i]+'def plan():\n'+''.join(' '+x+'\n' for x in s[s.index('\n',i)+1:j].splitlines())+'origin(260,154,25,32000);plan()\n'+s[j:]
s=s.replace('end();c.save()',"""end()
sheet(8,'','','')
origin(210,107,20,66000);plan()
end();c.save()""").replace('in [3,4,6]','in [3,4,6,7]').replace("6:'07 Ячейки.pdf'","6:'07 Ячейки.pdf',7:'08 План.pdf'").replace("'07 Ячейки'][","'07 Ячейки','08 План'][")
open('tmp/last4.py','w').write(s)
