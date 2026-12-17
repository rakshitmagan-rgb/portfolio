# Techora: welcoming studio with two clear actions
s=R(0,0,1600,1000,'#f3eee2')+T(72,92,'techora',48,'b')+R(236,66,18,26,'#ff5a1f')+T(1180,88,'Services',23)+R(1320,50,208,58,'#171614')+T(1424,87,'Let’s talk',22,'','#fff',M)
s+=T(72,205,'Hello. We’re a startup that helps with websites.',30)
s+=T(64,365,'Got an idea?',150,'b',extra='letter-spacing="-5"')+T(64,510,'Let’s talk.',150,'b','#ff5a1f','letter-spacing="-5"')
s+=R(72,600,450,108,'#ff5a1f','stroke="#171614" stroke-width="4"')+T(297,667,'Book an Appointment',34,'b',extra=M)
s+=R(548,600,450,108,'#f3eee2','stroke="#171614" stroke-width="4"')+T(773,667,'Discuss Your Project',34,'b',extra=M)
s+='<g transform="rotate(4 1280 450)">'+R(1090,230,390,440,'#fff','stroke="#171614" stroke-width="3"')+T(1120,285,'your idea, roughly',30,'h')+''.join(R(x,y,w,h,'none','stroke="#171614" stroke-width="3" rx="6"') for x,y,w,h in [(1120,315,330,48),(1120,385,330,130),(1120,535,155,100),(1295,535,155,100)])+P('M1140 480l80-60 55 40 60-55 90 75','#ff5a1f',4)+'</g>'
s+=T(1085,755,'napkin sketches welcome',32,'h','#c23c0c')+R(0,820,1600,180,'#171614')+T(72,928,'Website services',62,'b','#f3eee2')+T(1528,924,'Start with a conversation.',30,'','#f3eee2','text-anchor="end"')
V['techora']=s
