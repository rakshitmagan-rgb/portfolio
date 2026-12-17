import pathlib
from playwright.sync_api import sync_playwright
F=pathlib.Path('node_modules/@fontsource').resolve()
def face(n,pkg,w,st='normal'): return f"@font-face{{font-family:{n};src:url('file://{F}/{pkg}/files/{pkg}-latin-{w}-{st}.woff2');font-weight:{w};font-style:{st}}}"
CSS=face('B','bricolage-grotesque',800)+face('D','bodoni-moda',400)+face('D','bodoni-moda',400,'italic')+face('S','instrument-sans',400)+face('H','shantell-sans',500)+"""
body{margin:0}svg{display:block}text{font-family:S;fill:#171614}.b{font-family:B;font-weight:800}.d{font-family:D}.i{font-family:D;font-style:italic}.h{font-family:H;font-weight:500}"""
def T(x,y,s,sz,c='',f='#171614',extra=''): return f'<text x="{x}" y="{y}" font-size="{sz}" class="{c}" style="fill:{f}" {extra}>{s}</text>'
def R(x,y,w,h,f,extra=''): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{f}" {extra} />'
def P(d,c,w=3,extra=''): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" {extra}/>'
def sticker(x,y,w,a,b,bg,r=-7): return f'<g transform="translate({x} {y}) rotate({r})">{R(-w/2,-44,w,88,bg,"rx=44 stroke=#fff stroke-width=7")}{T(0,-4,a,25,"h",extra="text-anchor=middle")}{T(0,27,b,25,"h",extra="text-anchor=middle")}</g>'
V={}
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
# Techora: welcoming studio with two clear actions
s=R(0,0,1600,1000,'#f3eee2')+T(72,92,'techora',48,'b')+R(252,66,18,26,'#ff5a1f')+T(1180,88,'Services',23)+R(1320,50,208,58,'#171614')+T(1424,87,'Let’s talk',22,'','#fff',M)
s+=T(72,205,'Hello. We’re a startup that helps with websites.',30)
s+=T(64,365,'Got an idea?',150,'b',extra='letter-spacing="-5"')+T(64,510,'Let’s talk.',150,'b','#ff5a1f','letter-spacing="-5"')
s+=R(72,600,450,108,'#ff5a1f','stroke="#171614" stroke-width="4"')+T(297,667,'Book an Appointment',34,'b',extra=M)
s+=R(548,600,450,108,'#f3eee2','stroke="#171614" stroke-width="4"')+T(773,667,'Discuss Your Project',34,'b',extra=M)
s+='<g transform="rotate(4 1280 450)">'+R(1090,230,390,440,'#fff','stroke="#171614" stroke-width="3"')+T(1120,285,'your idea, roughly',30,'h')+''.join(R(x,y,w,h,'none','stroke="#171614" stroke-width="3" rx="6"') for x,y,w,h in [(1120,315,330,48),(1120,385,330,130),(1120,535,155,100),(1295,535,155,100)])+P('M1140 480l80-60 55 40 60-55 90 75','#ff5a1f',4)+'</g>'
s+=T(1085,755,'napkin sketches welcome',32,'h','#c23c0c')+R(0,820,1600,180,'#171614')+T(72,928,'Website services',62,'b','#f3eee2')+T(1528,924,'Start with a conversation.',30,'','#f3eee2','text-anchor="end"')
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
s+=T(920,842,'4. Check it: open a new terminal',25,'b')+R(920,862,300,48,'#171614')+T(940,894,'&gt; code --version',23,'','#9fe0b4')+T(1270,900,'close the tabs.',26,'h','#1f5c41')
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
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':1600,'height':1000},device_scale_factor=2)
    for n,s in V.items():
        f=pathlib.Path(f'art/{n}.html').resolve(); f.write_text(f'<meta charset=utf-8><style>{CSS}</style><svg width="1600" height="1000">{s}</svg>')
        g.goto(f.as_uri()); g.evaluate('document.fonts.ready'); g.wait_for_timeout(300); g.screenshot(path=f'/mnt/user-data/outputs/visuals/{n}.png')
from PIL import Image
m=Image.new('RGB',(1600,1000))
for i,n in enumerate(V): m.paste(Image.open(f'/mnt/user-data/outputs/visuals/{n}.png').resize((800,500)),((i%2)*800,(i//2)*500))
m.save('art/sheet.jpg')
