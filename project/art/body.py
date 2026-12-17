import base64,io
from PIL import Image,ImageFilter
src=Image.open('/mnt/user-data/uploads/1797371752346_image.png').convert('RGB');k=src.width/1536
ph=src.crop(tuple(int(v*k) for v in (448,172,714,470)));ph=ph.resize((ph.width*4,ph.height*4),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,60))
b=io.BytesIO();ph.save(b,'JPEG',quality=92);U='data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
def Img(x,y,w,h,clip=''): return f'<image href="{U}" x="{x}" y="{y}" width="{w}" height="{h}" preserveAspectRatio="xMidYMid slice" {clip} />'
M='text-anchor="middle"'
# Perfume Bella: fragrance magazine
s=R(0,0,1600,1000,'#f1e7da')+T(800,78,'PERFUME BELLA',34,'d',extra=M+' letter-spacing="6"')+T(72,74,'Shop',22)+T(160,74,'About',22)+T(1450,74,'Bag (1)',22)+R(72,112,1456,1,'#5a1a22')
s+='<defs><clipPath id="arch"><path d="M690 940V430a330 290 0 0 1 660 0V940Z"/></clipPath></defs>'+R(1190,112,410,888,'#5a1a22')+Img(690,140,660,800,'clip-path="url(#arch)"')
s+=T(66,330,'You can’t',150,'d','#2a0d11')+T(66,478,'sniff a',150,'d','#2a0d11')+T(66,640,'screen.',176,'i','#7d2430')
s+=T(74,720,'So the bottle has to do some talking.',28)+R(72,760,280,68,'#5a1a22')+T(212,803,'Shop the scent',24,'','#f1e7da',M)
s+=R(1180,700,330,230,'#fbf6ee')+T(1212,756,'Bella',52,'i')+T(1212,796,'Eau de parfum, 50 ml',22)+T(1212,842,'₹2,400',30,'d')+R(1212,866,266,44,'#2a0d11')+T(1345,896,'Add to bag',21,'','#fff',M)
s+=T(1382,250,'close your eyes,',27,'h','#eebcb2')+T(1382,286,'imagine harder',27,'h','#eebcb2')
V['perfume-bella']=s
# Techora: sliced wordmark
s=R(0,0,1600,1000,'#ebe6da')+T(72,82,'Techora®' if False else 'Techora',34,'b')+''.join(T(x,80,t,22) for x,t in [(1250,'Index'),(1350,'About'),(1452,'Contact')])+R(72,112,1456,3,'#171614')
for i,(y,h,dx,bg,fg) in enumerate([(190,150,0,'#ebe6da','#171614'),(340,110,54,'#ff5a1f','#171614'),(450,150,-22,'#171614','#ebe6da')]):
    s+=f'<svg x="0" y="{y}" width="1600" height="{h}" viewBox="0 {y} 1600 {h}">'+R(0,y,1600,h,bg)+T(62+dx,540,'TECHORA',390,'b',fg,'textLength="1476" lengthAdjust="spacingAndGlyphs"')+'</svg>'
s+=R(0,600,1600,400,'#171614')+T(72,730,'Slightly off-grid.',84,'b','#ebe6da')+T(72,822,'Fully on the web.',84,'b','#ff5a1f')+T(74,900,'A web development project.',26,'','#ebe6da')
for r in range(3):
    for c in range(4):
        x=1090+c*110;y=655+r*100
        s+=R(x+(30 if r==1 else 0),y,96,86,'#ff5a1f' if (r,c)==(1,2) else 'none','stroke="#ebe6da" stroke-width="2"')
s+=T(1090,975,'yes, that shift is on purpose',27,'h','#ff5a1f')
V['techora']=s
# IGG: field manual
s=R(0,0,1600,1000,'#f6f4ea')+R(0,0,88,1000,'#1f5c41')+T(58,940,'IGG field manual',30,'b','#f6f4ea','transform="rotate(-90 58 940)"')
s+=T(148,190,'Skip the',128,'b')+T(148,310,'14 tabs.',128,'b','#1f5c41')
for i in range(14): x=152+i*38; s+=R(x,345,32,24,'#d8d5c6')+P(f'M{x+9} 351l14 12m0-12l-14 12','#9b2c1c',3)
s+=T(150,440,'Which app are we installing?',26)+R(148,465,560,84,'#fff','stroke="#171614" stroke-width="3"')+T(178,518,'Visual Studio Code',30)+R(580,465,128,84,'#1f5c41')+T(644,518,'Search',27,'b','#fff',M)
for i,n in enumerate(['Windows','macOS','Linux']): x=148+i*190; s+=T(x,625,n,30,'b','#171614' if i==0 else '#77756c')+(R(x,643,140,7,'#1f5c41') if i==0 else '')
s+=R(148,700,560,210,'#e1ebe2')+T(178,752,'Installation guide',30,'b','#1f5c41')+T(178,796,'Instructions and the official link, in one place.',23)+R(178,826,400,54,'#171614')+T(378,861,'Open official download ↗',22,'','#fff',M)
s+=R(788,56,752,888,'#fffdf6','stroke="#171614" stroke-width="3"')+T(840,128,'VS Code / Windows',44,'b')+R(840,155,648,4,'#171614')
for i,(a,t) in enumerate([('Download the installer','code.visualstudio.com/download'),('Run the setup file','Accept the licence agreement'),('Keep “Add to PATH” ticked','Fig. 1, below')]):
    y=235+i*120; s+=T(844,y+26,str(i+1),64,'b','#1f5c41')+T(920,y,a,32,'b')+T(920,y+38,t,23)+R(920,y+68,568,1,'#c9c6b6')
s+=R(920,600,568,190,'#eceadf')+T(948,645,'Select additional tasks',22,'b')+''.join(R(950,668+i*38,24,24,'#fff','stroke="#171614" stroke-width="2"')+T(990,688+i*38,t,21) for i,t in enumerate(['Create a desktop icon','Add to PATH (available after restart)']))+P('M954 717l7 8 12-16','#1f5c41',5)
s+=T(920,842,'4. Check it: open a new terminal',25,'b')+R(920,862,300,48,'#171614')+T(940,894,'&gt; code --version',23,'','#9fe0b4')+T(1270,900,'that’s it. close the tabs.',26,'h','#1f5c41')
V['installation-guide-generator']=s
# NotMeBot: personality lab
s=R(0,0,1600,1000,'#eeede8')+R(0,0,1600,18,'#ffd43b')+T(66,142,'Me, but available.',100,'b')+T(1170,135,'a mildly risky experiment',28,'h')
s+=R(72,200,850,730,'#232428')+T(108,258,'# general',27,'b','#fff')+R(72,285,850,2,'#3b3d43')
def msg(y,n,lines,c,bot=False):
    g=f'<circle cx="138" cy="{y+20}" r="28" fill="{c}" />'+T(188,y+12,n,24,'b',c)
    if bot: g+=R(300,y-10,62,30,'#ffd43b')+T(331,y+12,'BOT',19,'b','#171614',M)
    return g+''.join(T(188,y+52+i*40,l,29,'','#fff') for i,l in enumerate(lines))
s+=msg(335,'aman',['you coming tonight?'],'#8fb4ff')+R(176,455,590,150,'#35332a')+R(176,455,6,150,'#ffd43b')+msg(485,'NotMe',['lol depends. if my code behaves','then yes. so probably no'],'#ffd43b',True)+msg(670,'aman',['ok that is scarily you'],'#8fb4ff')+R(108,830,778,64,'#383a40')+T(134,871,'Message #general',23,'','#aaacb2')
s+=R(968,200,560,730,'#fff')+T(1008,260,'Voice notes on you',40,'b')+T(1008,330,'Words you reach for',24,'b')
for x,w,t in [(1008,90,'lol'),(1110,150,'depends'),(1272,170,'probably')]: s+=R(x,350,w,56,'#ffd43b')+T(x+w/2,388,t,27,'',extra=M)
s+=T(1008,470,'Tone',24,'b')+T(1008,522,'Dry, short, lowercase.',42,'i')+R(1008,558,480,1,'#bbb')+T(1008,610,'Remembers',24,'b')+T(1008,658,'You blame your code for everything.',26)+T(1008,702,'Your plans are never a firm yes.',26)+R(1008,740,480,1,'#bbb')+T(1008,792,'How it replies',24,'b')+T(1008,838,'Short answer first, then the joke.',26)+T(1008,896,'sample conversation',24,'h','#66645c')
s+=P('M966 520 C920 520 910 530 782 530','#ffd43b',5)+P('M782 530l22-12m-22 12l22 12','#ffd43b',5)
V['notmebot']=s
