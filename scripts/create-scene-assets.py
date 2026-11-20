from pathlib import Path
import math
out=Path('public/img');out.mkdir(parents=True,exist_ok=True)
ink='#665c48'
def svg(name, content, bg='#f1e8d6'):
 head=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000"><defs><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".12"/></feComponentTransfer><feBlend in="SourceGraphic" mode="multiply"/></filter><linearGradient id="sky" x2="0" y2="1"><stop stop-color="{bg}"/><stop offset="1" stop-color="#f6e6bc"/></linearGradient></defs><rect width="1600" height="1000" fill="url(#sky)"/><g stroke="{ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'
 (out/(name+'.svg')).write_text(head+content+'</g><rect width="1600" height="1000" opacity=".35" filter="url(#grain)" fill="transparent"/></svg>')
def tree(x,y,s=1,color='#809b80'):
 return f'<g transform="translate({x} {y}) scale({s})"><path d="M0 0v170" fill="none"/><path d="M0-160 -75-45 -45-45 -98 35 -62 35 -118 110 110 110 60 35 94 35 40-45 72-45Z" fill="{color}"/></g>'
def flowers():
 return ''.join(f'<g transform="translate({(i*137)%1600} {680+(i*53)%300})"><path d="M0 0q-5-25 3-40" stroke="#78947b" fill="none"/><circle cy="-42" r="{7+i%5}" fill="{["#d5ad83","#dab5ad","#f3e6b6"][i%3]}" stroke="none"/><circle cy="-42" r="3" fill="#b99b50" stroke="none"/></g>' for i in range(100))
clouds=''.join(f'<path d="M{x} {y}q-30-33 14-43 10-55 55-30 40-35 65 10 42-2 39 34Z" fill="#fff9e8" stroke="none" opacity=".6"/>' for x,y in [(140,170),(1060,220),(1300,100)])
land=clouds+'<circle cx="1120" cy="230" r="90" fill="#e9cb8e" stroke="none"/><path d="M0 610Q320 360 650 580T1300 500L1600 560V1000H0Z" fill="#a8b69a"/><path d="M0 770Q330 550 650 730T1600 600V1000H0Z" fill="#809b86"/><path d="M0 840Q380 920 600 820T1600 800V1000H0Z" fill="#b7c5ac"/>'
cabin='<g transform="translate(185 300)"><path d="M-25 320 250 100 535 320Z" fill="#ac7863"/><path d="M10 320H500V660H10Z" fill="#e9d4ad"/><path d="M230 450h100v210H230Z" fill="#a18e71"/><path d="M70 405h100v115H70ZM370 405h80v115h-80Z" fill="#f9e5a6"/><path d="M120 405v115m-50-58h100m240-57v115m-40-58h80" fill="none"/><path d="M390 210v-85h55v130" fill="#b58369"/><path d="M415 95q-50-50 0-90t10-80" fill="none" stroke="#f5edda" stroke-width="17" opacity=".65"/></g>'
svg('landing',land+cabin+tree(1390,680,1.8)+tree(1250,740,1.3)+flowers(), '#c8d6ce')
for night in [False,True]:
 wall='#4e5d67' if night else '#e9dcc0'; floor='#776552' if night else '#bd9a72'; sky='#273f58' if night else '#bccfc0'
 room=f'<path d="M0 0H1600V650H0Z" fill="{wall}"/><path d="M0 650H1600V1000H0Z" fill="{floor}"/><path d="M0 650H1600" stroke-width="12" stroke="#9f8466"/>'
 room+=''.join(f'<path d="M800 650 {x} 1000" opacity=".3"/>' for x in range(-1400,3200,260))
 room+=''.join(f'<path d="M0 {y}H1600" opacity=".25"/>' for y in [700,780,890])
 room+=f'<rect x="545" y="120" width="510" height="420" rx="140" fill="{sky}" stroke-width="18" stroke="#9b8265"/><circle cx="900" cy="230" r="48" fill="'+('#f9e6ae' if night else '#f3dfa8')+'" stroke="none"/><path d="M560 445Q740 330 820 438T1040 420V525H560Z" fill="#829b8d"/><path d="M800 125V535M550 340H1050" stroke-width="12" stroke="#9b8265"/><path d="M490 85q15 170-65 410l130 35q70-200 25-445ZM1110 85q-15 170 65 410l-130 35q-70-200-25-445Z" fill="#c6b7a0"/><path d="M460 90h680" stroke-width="10"/>'
 room+='<path d="M110 440H420V635H110Z" fill="#a49a81"/><path d="M95 430H440V465H95Z" fill="#d4c5a6"/><path d="M160 605V490H365V605Z" fill="#5a5148"/><path d="M200 595q-35-60 20-75-10 45 25 2 55 65 45 73Z" fill="#dfa96a" stroke="none"/><path d="M150 635v35m230-35v35" stroke-width="15"/>'
 room+='<path d="M1210 465h220v170h-220Z" fill="#b68e75"/><path d="M1195 460h250v25h-250Z" fill="#d5bb94"/><path d="M1240 500h160v40h-160Zm0 70h160v40h-160Z" fill="#ccab87"/><circle cx="1320" cy="520" r="4"/><circle cx="1320" cy="590" r="4"/><path d="M1280 450l-15-70h90l-15 70Z" fill="#b7816b"/><path d="M1310 380q-70-80-85-20t85 20q50-100 75-55t-75 55" fill="#8da184"/>'
 room+='<path d="M1120 200v130h100V200Z" fill="#e5d5b5"/><path d="M1140 300l30-60 30 60" fill="#8d9e85"/>'
 svg('room-night' if night else 'room-day',room,wall)
svg('forest',land+''.join(tree(x,610+(i%3)*65,1.8+(i%4)*.3,['#597b6d','#779783','#93ac91'][i%3]) for i,x in enumerate(range(-50,1700,170)))+'<path d="M680 1000Q1050 750 800 630" stroke="#dfd1ac" stroke-width="110" fill="none"/>','#a2bbb0')
svg('ocean',clouds+'<circle cx="1100" cy="260" r="85" fill="#f3dfaa" stroke="none"/><path d="M0 475Q450 445 900 475T1600 470V1000H0Z" fill="#89b5b1"/><path d="M0 850Q700 550 1600 810V1000H0Z" fill="#e9d8b4"/>'+''.join(f'<path d="M{x} {y}q80-28 170 0t170 0" fill="none" stroke="#f1f0d9" opacity=".6"/>' for x,y in [(80,550),(620,625),(1100,520),(880,745),(200,715)]),'#c9dbd6')
svg('snow','<circle cx="1150" cy="200" r="75" fill="#f2dfab" stroke="none"/><path d="M0 650 360 290 650 620 1100 250 1600 650V1000H0Z" fill="#bdcbd0"/><path d="M180 470 360 290 510 460 400 435 355 485 300 430Z" fill="#f4f1df"/><path d="M0 750Q700 600 1600 730V1000H0Z" fill="#e7ece4"/>'+tree(240,550,2,'#668578')+tree(1400,620,2.5,'#718d83')+'<ellipse cx="880" cy="830" rx="170" ry="45" fill="#d3bfa1"/><path d="M780 840l190-30m-180-5 170 45" stroke="#92745a" stroke-width="22"/><path d="M800 810q-30-70 40-170-5 100 45 30 70 115 15 150Z" fill="#dcaa6b" stroke="none"/>','#617d91')
svg('meadow',land+flowers(),'#d4dfcf')
svg('mailbox',land+'<path d="M780 550v400" stroke="#99836a" stroke-width="45"/><path d="M610 570V390q0-130 160-130t160 130v180Z" fill="#b67d68"/><path d="M610 570V390q0-130 150-130v310Z" fill="#d49a7e"/><path d="M785 390h105v20H785Z" fill="#665c48"/><path d="M880 350v-150h90v60h-80" fill="#dfb675"/><path d="M640 520l100-70 100 70v90H640Z" fill="#f3e6c8"/><path d="M640 520l100 60 100-60" fill="none"/>','#cbd6bd')
svg('globe','<circle cx="800" cy="500" r="490" fill="#a8c4bf" stroke-width="8"/><g fill="none" opacity=".3"><ellipse cx="800" cy="500" rx="240" ry="490"/><path d="M310 500h980M365 270h870M365 730h870M800 10v980"/></g><g fill="#b8be94" stroke="#879e83"><path d="M430 210 610 150 730 250 660 330 710 410 600 480 570 600 480 530 490 410 400 330Z"/><path d="M620 600 760 650 810 760 730 880 665 800Z"/><path d="M850 230 980 200 1030 260 1180 280 1250 400 1130 470 1040 430 990 540 870 480 790 350Z"/><path d="M850 490 1000 540 1020 690 900 800 810 660Z"/><path d="M1110 710 1220 660 1280 760 1170 820Z"/></g>','#f2e9d8')
svg('paper','<rect width="1600" height="1000" fill="#d2c0a2" opacity=".18" filter="url(#grain)"/>','#f8f1e2')
for p in Path('src').rglob('*'):
 if p.suffix in ['.tsx','.css']:
  txt=p.read_text()
  for img in out.glob('*.svg'): txt=txt.replace('/img/'+img.stem+'.jpg','/img/'+img.name)
  p.write_text(txt)
