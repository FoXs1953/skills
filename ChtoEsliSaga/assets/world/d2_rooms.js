// =====================================================================
// Интерьеры и места: кухня, гостиная, палата, коридор, лаборатория, деревня,
// детсад, парламент, заправка, ледник. Возвращают SVG-строку (id с префиксом p)
// =====================================================================
const LINA={skin:'#F1C9A5',hair:'#8A4A2A',hs:'pony',shirt:'#3A4A7A',acc:['coat','glasses']};
const AIDANA_N={skin:'#E2B48C',hair:'#1B1410',hs:'bun',shirt:'#2F9C95',acc:['scrubs']};

// окно с видом на ночной Алматы
function nightView(x,y,w,h,p){seed=91;let v=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#gSkyN)"/>`;
  v+=`<g transform="translate(${x} ${y}) scale(${(w/1920).toFixed(4)} ${(h/760).toFixed(4)})">${Wmtn({night:true,ktobe:true})}${WfarCity({night:true,base:760})}</g>`;
  return `<clipPath id="${p}-wc"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${p}-wc)">${v}</g>`;}
function dayView(x,y,w,h,p){seed=92;let v=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#gSkyM)"/>`;
  v+=`<g transform="translate(${x} ${y}) scale(${(w/1920).toFixed(4)} ${(h/760).toFixed(4)})">${Wmtn({night:false})}${WfarCity({night:false,base:760})}</g>`;
  return `<clipPath id="${p}-wc"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${p}-wc)">${v}</g>`;}
function windowFrame(x,y,w,h,{curtain='#C9A27A',night=true}={}){return `<rect x="${x-14}" y="${y-14}" width="${w+28}" height="${h+28}" rx="6" fill="none" stroke="#F4EEE2" stroke-width="18"/>
  <path d="M${x+w/2} ${y} L${x+w/2} ${y+h} M${x} ${y+h*.32} L${x+w} ${y+h*.32}" stroke="#F4EEE2" stroke-width="10"/><rect x="${x-30}" y="${y+h+10}" width="${w+60}" height="18" rx="4" fill="#E9E2D2"/>
  <path d="M${x-40} ${y-30} C${x-10} ${y+h*.4} ${x-30} ${y+h*.8} ${x-6} ${y+h+20} L${x-70} ${y+h+20} L${x-70} ${y-30}Z" fill="${curtain}"/><path d="M${x+w+40} ${y-30} C${x+w+10} ${y+h*.4} ${x+w+30} ${y+h*.8} ${x+w+6} ${y+h+20} L${x+w+70} ${y+h+20} L${x+w+70} ${y-30}Z" fill="${curtain}"/>
  <rect x="${x-90}" y="${y-44}" width="${w+180}" height="12" rx="6" fill="#8A6A4A"/>${night?'':''}`;}

// ---------- кухня в Алматы ----------
function Wkitchen(p,{night=true}={}){seed=31;let g=`<rect x="-60" y="-60" width="2040" height="1200" fill="url(#gWallK)"/>`;
  // плитка-фартук
  for(let yy=430;yy<600;yy+=34)for(let xx=1180;xx<1940;xx+=34)g+=`<rect x="${xx}" y="${yy}" width="32" height="32" fill="${(xx+yy)%68===0?'#DCE8E4':'#E8F0EC'}"/>`;
  // верхние шкафы
  for(let k=0;k<4;k++)g+=`<rect x="${1190+k*180}" y="150" width="170" height="230" rx="6" fill="#C9A27A" stroke="#A9825A" stroke-width="3"/><rect x="${1190+k*180+70}" y="350" width="30" height="8" rx="4" fill="#6B4E3A"/>`;
  // окно
  g+=(night?nightView(420,170,560,400,p):dayView(420,170,560,400,p))+windowFrame(420,170,560,400,{curtain:'#D9B98A'});
  g+=`<g transform="translate(1000 590)">${[0,1,2].map(k=>`<g transform="translate(${-460+k*44} 0)"><rect x="-14" y="-26" width="28" height="26" rx="4" fill="#B5527A"/><circle cy="-40" r="16" fill="#4E8A47"/><circle cx="10" cy="-50" r="10" fill="#5E9A4F"/></g>`).join('')}</g>`;
  // часы
  g+=`<g transform="translate(260 230)"><circle r="56" fill="#fff" stroke="#6B4E3A" stroke-width="8"/>${[...Array(12)].map((_,k)=>`<rect x="-2" y="-48" width="4" height="10" fill="#333" transform="rotate(${k*30})"/>`).join('')}<path id="${p}-ch" d="M0 0 L0 -34" stroke="#222" stroke-width="5" stroke-linecap="round"/><path id="${p}-cm" d="M0 0 L22 0" stroke="#222" stroke-width="6" stroke-linecap="round"/></g>`;
  // телевизор на кронштейне
  g+=`<g id="${p}-tv" transform="translate(220 390)"><rect x="-6" y="-40" width="12" height="40" fill="#3A3A3A"/><rect x="-150" y="0" width="300" height="180" rx="10" fill="#1A1C22"/><rect x="-140" y="10" width="280" height="160" fill="url(#gScreenB)"/><g id="${p}-tvc"></g></g>`;
  // столешница, плита, чайник
  g+=`<rect x="1170" y="600" width="780" height="300" fill="#B98A5E"/><rect x="1160" y="590" width="800" height="22" rx="4" fill="#E9E2D2"/>`;
  for(let k=0;k<4;k++)g+=`<rect x="${1190+k*190}" y="630" width="170" height="250" rx="6" fill="#C9A27A" stroke="#A9825A" stroke-width="3"/><rect x="${1190+k*190+70}" y="650" width="30" height="8" rx="4" fill="#6B4E3A"/>`;
  g+=`<rect x="1580" y="570" width="200" height="22" rx="4" fill="#2A2D33"/>${[0,1].map(k=>`<ellipse cx="${1620+k*120}" cy="572" rx="34" ry="6" fill="#111"/>`).join('')}`;
  g+=`<g transform="translate(1740 568)"><path d="M-40 0 C-44 -46 -30 -64 0 -64 C30 -64 44 -46 40 0Z" fill="#D7D9DE"/><path d="M40 -40 C62 -46 68 -58 70 -70" stroke="#D7D9DE" stroke-width="8" fill="none"/><path d="M-30 -60 C-30 -90 30 -90 30 -60" stroke="#333" stroke-width="5" fill="none"/>
    <g id="${p}-steam" opacity=".0">${[0,1,2].map(k=>`<path d="M${66+k*8} ${-80-k*4} c-10 -20 10 -30 0 -50 c-10 -20 10 -30 0 -50" stroke="#fff" stroke-width="6" fill="none" opacity=".5" stroke-linecap="round"/>`).join('')}</g></g>`;
  // холодильник с магнитами и календарём
  g+=`<g transform="translate(1880 160)"><rect x="-120" y="0" width="200" height="740" rx="18" fill="#EEF1F4" stroke="#C9CDD4" stroke-width="4"/><path d="M-120 250 L80 250" stroke="#C9CDD4" stroke-width="4"/><rect x="-104" y="120" width="10" height="90" rx="5" fill="#B9BEC8"/><rect x="-104" y="290" width="10" height="120" rx="5" fill="#B9BEC8"/>
    <rect x="-70" y="300" width="110" height="140" fill="#fff" stroke="#ddd"/><rect x="-70" y="300" width="110" height="26" fill="#C8323B"/>${[...Array(12)].map((_,k)=>`<rect x="${-62+(k%4)*25}" y="${336+Math.floor(k/4)*30}" width="18" height="20" fill="#eee"/>`).join('')}
    <circle cx="-40" cy="80" r="14" fill="#F2B640"/><rect x="0" y="60" width="40" height="30" rx="4" fill="#3A6EA8"/><circle cx="-10" cy="520" r="12" fill="#4FB38A"/></g>`;
  // радиатор
  g+=`<g transform="translate(520 640)">${[...Array(9)].map((_,k)=>`<rect x="${k*36}" y="0" width="28" height="110" rx="10" fill="#F4F2EC" stroke="#D8D2C4" stroke-width="2"/>`).join('')}</g>`;
  // пол
  g+=`<rect x="-60" y="900" width="2040" height="240" fill="#C7B596"/>`;for(let k=0;k<20;k++)g+=`<path d="M${-60+k*110} 900 L${-200+k*130} 1140" stroke="#B3A07E" stroke-width="2"/>`;
  // лампа над столом
  g+=`<path d="M780 -20 L780 210" stroke="#333" stroke-width="3"/><path d="M700 260 L860 260 L820 205 L740 205Z" fill="#E9C46A"/><ellipse id="${p}-lg" cx="780" cy="560" rx="560" ry="420" fill="url(#gLampGl)" opacity=".55"/>`;
  return g;}
// стол с чаем: перед людьми
function teaTable(p,x=780,y=760){seed=33;let g=`<g transform="translate(${x} ${y})"><path d="M-470 0 L470 0 L500 60 L-500 60Z" fill="#F4ECDA"/>${[...Array(18)].map((_,k)=>`<circle cx="${-450+k*53}" cy="44" r="10" fill="#C8323B" opacity=".55"/>`).join('')}<path d="M-500 60 L-500 260 M500 60 L500 260" stroke="#6B4E3A" stroke-width="14"/>
  <g transform="translate(-10 -10)"><path d="M-60 0 C-66 -48 -40 -66 0 -66 C40 -66 66 -48 60 0Z" fill="#FFFFFF" stroke="#2F5D9E" stroke-width="5"/><path d="M60 -40 C88 -44 96 -60 100 -72" stroke="#fff" stroke-width="10" fill="none"/><circle cy="-74" r="8" fill="#2F5D9E"/>${[0,1,2].map(k=>`<circle cx="${-30+k*30}" cy="-30" r="7" fill="#2F5D9E"/>`).join('')}</g>
  ${[-260,-180,170,250].map(cx=>`<g transform="translate(${cx} -6)"><path d="M-26 0 L-30 -30 L30 -30 L26 0Z" fill="#fff" stroke="#2F5D9E" stroke-width="3"/><rect x="-24" y="-28" width="48" height="8" fill="#B5722E" opacity=".8"/><ellipse cx="0" cy="2" rx="32" ry="5" fill="#E9E2D2"/></g>`).join('')}
  <ellipse cx="-90" cy="-6" rx="70" ry="14" fill="#E9E2D2"/>${[...Array(9)].map((_,k)=>`<circle cx="${-130+(k%5)*20+(k>4?10:0)}" cy="${-16-(k>4?14:0)}" r="12" fill="#D99A3E"/>`).join('')}
  <ellipse cx="110" cy="-6" rx="54" ry="12" fill="#C98E3A"/><path d="M70 -10 C80 -34 140 -34 150 -10Z" fill="#E8C27A"/></g>`;return g;}

// ---------- гостиная (ночь): ковёр на стене, сервант, диван ----------
function Wliving(p){seed=35;let g=`<rect x="-60" y="-60" width="2040" height="1200" fill="#2A2238"/>`;
  g+=`<g transform="translate(960 300)"><rect x="-420" y="-200" width="840" height="400" rx="10" fill="#7A1E2A"/><rect x="-400" y="-180" width="800" height="360" fill="none" stroke="#E9B44A" stroke-width="10"/>`;
  for(let k=0;k<5;k++){const cx=-300+k*150;g+=`<g transform="translate(${cx} 0)" fill="none" stroke="#E9B44A" stroke-width="8"><path d="M0 -60 C40 -60 40 -20 10 -20 M0 -60 C-40 -60 -40 -20 -10 -20 M0 60 C40 60 40 20 10 20 M0 60 C-40 60 -40 20 -10 20"/><circle r="10" fill="#1F4E79" stroke="none"/></g>`;}
  for(let k=0;k<40;k++)g+=`<rect x="${-400+k*20}" y="-196" width="10" height="10" fill="#1F4E79"/><rect x="${-400+k*20}" y="186" width="10" height="10" fill="#1F4E79"/>`;
  g+=`</g>`;
  g+=`<g transform="translate(1600 200)"><rect x="-170" y="0" width="340" height="620" rx="8" fill="#6B4632"/><rect x="-150" y="20" width="300" height="300" fill="#2E3550" opacity=".6"/><path d="M0 20 L0 320" stroke="#6B4632" stroke-width="8"/>`;
  for(let k=0;k<3;k++)for(let j=0;j<4;j++)g+=`<circle cx="${-110+j*72}" cy="${80+k*90}" r="${18+((k+j)%2)*6}" fill="none" stroke="#E9D8B8" stroke-width="5"/><rect x="${-126+j*72}" y="${96+k*90}" width="34" height="6" fill="#E9D8B8" opacity=".5"/>`;
  g+=`<rect x="-150" y="340" width="300" height="260" fill="#5A3A28"/><circle cx="-20" cy="470" r="8" fill="#E9B44A"/><circle cx="20" cy="470" r="8" fill="#E9B44A"/></g>`;
  g+=`<g transform="translate(290 220)"><path d="M-6 0 L-6 600" stroke="#B9A88A" stroke-width="8"/><path d="M-70 0 L70 0 L44 -90 L-44 -90Z" fill="#F2D49A"/><ellipse cy="60" rx="300" ry="240" fill="url(#gLampGl)" opacity=".6"/></g>`;
  g+=`<rect x="-60" y="860" width="2040" height="280" fill="#3A2A30"/><ellipse cx="960" cy="980" rx="760" ry="90" fill="#6A2430" opacity=".8"/><ellipse cx="960" cy="980" rx="680" ry="70" fill="none" stroke="#E9B44A" stroke-width="5" stroke-dasharray="20 14"/>`;
  return g;}
function sofa(x=960,y=800,col='#5A3A4A'){return `<g transform="translate(${x} ${y})"><rect x="-560" y="-160" width="1120" height="200" rx="60" fill="${col}" style="filter:brightness(1.15)"/><rect x="-600" y="-40" width="1200" height="170" rx="50" fill="${col}"/><rect x="-640" y="-120" width="110" height="250" rx="50" fill="${col}" style="filter:brightness(.9)"/><rect x="530" y="-120" width="110" height="250" rx="50" fill="${col}" style="filter:brightness(.9)"/>${[-280,0,280].map(cx=>`<path d="M${cx} -36 L${cx} 120" stroke="#000" stroke-opacity=".12" stroke-width="4"/>`).join('')}</g>`;}

// ---------- палата детского отделения (день) ----------
function Wward(p){seed=41;let g=`<rect x="-60" y="-60" width="2040" height="1200" fill="url(#gWallH)"/><rect x="-60" y="560" width="2040" height="14" fill="#9FC2BA"/>`;
  g+=dayView(760,130,420,300,p)+windowFrame(760,130,420,300,{curtain:'#A8D8D0',night:false});
  // детские рисунки
  const dr=[[160,150,'#F2B640'],[330,190,'#4FB38A'],[1360,150,'#3A6EA8'],[1530,200,'#E0453F'],[1700,140,'#B5527A']];
  dr.forEach(([x,y,c],i)=>{g+=`<g transform="translate(${x} ${y}) rotate(${(i%2?4:-3)})"><rect x="-60" y="-46" width="120" height="92" fill="#fff" stroke="#ddd"/><circle cx="-30" cy="-20" r="14" fill="#F2B640"/><path d="M-50 30 L-10 -4 L20 30Z" fill="${c}"/><path d="M0 30 L30 6 L50 30Z" fill="#4FB38A"/><rect x="-4" y="-54" width="8" height="12" fill="#E0453F" opacity=".7"/></g>`;});
  // часы и гирлянда
  g+=`<g transform="translate(560 110)"><circle r="40" fill="#fff" stroke="#3A6EA8" stroke-width="6"/><path d="M0 0 L0 -24 M0 0 L18 6" stroke="#222" stroke-width="4" stroke-linecap="round"/></g>`;
  g+=`<path d="M80 60 Q960 130 1860 60" stroke="#999" stroke-width="2" fill="none"/>${[...Array(18)].map((_,k)=>{const x=120+k*100,y=60+70*Math.sin(Math.PI*(k+.5)/18)*.95;return `<path d="M${x-14} ${y} L${x+14} ${y} L${x} ${y+28}Z" fill="${['#F2B640','#4FB38A','#3A6EA8','#E0453F','#B5527A'][k%5]}"/>`;}).join('')}`;
  // койки
  for(let k=0;k<4;k++){const x=180+k*450,y=780;g+=`<g transform="translate(${x} ${y})"><rect x="-10" y="-210" width="14" height="250" fill="#B9C3CC"/><rect x="330" y="-150" width="14" height="190" fill="#B9C3CC"/>
    <rect x="0" y="-80" width="340" height="60" rx="10" fill="#fff" stroke="#D7DEE5" stroke-width="3"/><rect x="0" y="-40" width="340" height="16" fill="#B9C3CC"/><rect x="20" y="-118" width="110" height="44" rx="18" fill="#F4F7FA" stroke="#D7DEE5" stroke-width="3"/>
    <rect x="170" y="-104" width="150" height="30" rx="8" fill="${['#A8D8D0','#F2C6D2','#C9D6F5','#F6E3B0'][k]}"/>${[0,1,2].map(j=>`<path d="M${180+j*46} -104 l0 30" stroke="#fff" stroke-width="3" opacity=".7"/>`).join('')}
    <path d="M10 40 L10 70 M320 40 L320 70" stroke="#8A96A2" stroke-width="8"/><circle cx="10" cy="76" r="9" fill="#555"/><circle cx="320" cy="76" r="9" fill="#555"/>
    <g transform="translate(380 0)"><path d="M0 70 L0 -300" stroke="#AEB8C2" stroke-width="6"/><path d="M-30 -300 L30 -300" stroke="#AEB8C2" stroke-width="6"/><rect x="-22" y="-296" width="30" height="46" rx="8" fill="#E8F4FA" stroke="#AEB8C2" stroke-width="2" opacity=".7"/><path d="M-20 70 L20 70" stroke="#AEB8C2" stroke-width="6"/></g>
    ${k%2===0?`<g transform="translate(70 -128)"><circle r="16" fill="#B5864E"/><circle cx="-12" cy="-12" r="7" fill="#B5864E"/><circle cx="12" cy="-12" r="7" fill="#B5864E"/><circle cx="-5" cy="-2" r="2" fill="#222"/><circle cx="5" cy="-2" r="2" fill="#222"/></g>`:''}</g>`;}
  g+=`<rect x="-60" y="860" width="2040" height="280" fill="#D7E4E0"/>`;for(let k=0;k<26;k++)g+=`<path d="M${-60+k*80} 860 L${-200+k*100} 1140" stroke="#C3D4CF" stroke-width="2"/>`;
  return g;}
// ---------- коридор больницы ----------
function Wcorridor(p){seed=43;let g=`<rect x="-60" y="-60" width="2040" height="1200" fill="url(#gWallH)"/>`;
  // перспектива коридора
  g+=`<path d="M0 0 L760 330 L1160 330 L1920 0Z" fill="#F4F8F7"/><path d="M0 1080 L760 700 L1160 700 L1920 1080Z" fill="#CFDDD8"/><rect x="760" y="330" width="400" height="370" fill="#E2ECE9"/>`;
  for(let k=0;k<8;k++){const t=k/8,y0=lerp(0,330,t),y1=lerp(1080,700,t);g+=`<path d="M${lerp(0,760,t)} ${y0} L${lerp(1920,1160,t)} ${y0}" stroke="#DCE6E3" stroke-width="2"/><rect x="${lerp(0,760,t)-2}" y="${y0}" width="${lerp(60,18,t)}" height="${y1-y0}" fill="#9FC2BA" opacity=".25"/>`;}
  [[.18,'#3A6EA8'],[.45,'#4FB38A'],[.66,'#E0453F']].forEach(([t,c])=>{const x=lerp(0,760,t),y=lerp(0,330,t),h=lerp(1080,700,t)-y;g+=`<rect x="${x+20}" y="${y+h*.25}" width="${lerp(140,40,t)}" height="${h*.6}" fill="#C9D6D2"/><rect x="${x+30}" y="${y+h*.22}" width="${lerp(80,24,t)}" height="${h*.05}" fill="${c}"/>`;
    const xr=lerp(1920,1160,t);g+=`<rect x="${xr-20-lerp(140,40,t)}" y="${y+h*.25}" width="${lerp(140,40,t)}" height="${h*.6}" fill="#C9D6D2"/>`;});
  for(let k=0;k<5;k++){const t=k/5;g+=`<rect x="${lerp(300,900,t)}" y="${lerp(20,330,t)+6}" width="${lerp(340,120,t)}" height="${lerp(18,6,t)}" rx="4" fill="#fff"/>`;}
  g+=`<rect x="1220" y="880" width="420" height="30" rx="8" fill="#5A8C82"/><rect x="1240" y="910" width="12" height="70" fill="#4A6A64"/><rect x="1608" y="910" width="12" height="70" fill="#4A6A64"/>`;
  return g;}

// ---------- лаборатория в Женеве ----------
function Wlab(p){seed=51;let g=`<rect x="-60" y="-60" width="2040" height="1200" fill="#1A2034"/>`;
  // большое окно: озеро, фонтан, горы
  g+=`<clipPath id="${p}-lw"><rect x="160" y="90" width="1600" height="470"/></clipPath><g clip-path="url(#${p}-lw)"><rect x="160" y="90" width="1600" height="470" fill="url(#gSkyM)"/>
    <path d="M160 380 C400 300 600 330 820 290 C1040 250 1300 300 1500 270 C1640 250 1720 280 1760 290 L1760 420 L160 420Z" fill="#7E93B8"/><path d="M160 410 C500 380 900 400 1760 380 L1760 440 L160 440Z" fill="#5E7A6A"/>
    ${[...Array(40)].map((_,k)=>`<rect x="${170+k*40}" y="${398-((k*37)%30)}" width="30" height="${16+((k*37)%30)}" fill="${['#E8E2D4','#D8C9A8','#C9B79A'][k%3]}"/>`).join('')}
    <rect x="160" y="430" width="1600" height="130" fill="url(#gLake)"/>${[...Array(12)].map((_,k)=>`<path d="M${200+k*130} ${470+(k%3)*20} l60 0" stroke="#A9D0E8" stroke-width="3" opacity=".6"/>`).join('')}
    <g transform="translate(1180 432)"><path d="M-6 0 C-10 -120 -4 -250 0 -300 C4 -250 10 -120 6 0Z" fill="#fff" opacity=".9"/><path d="M0 -300 C30 -260 40 -200 46 -120" stroke="#fff" stroke-width="10" fill="none" opacity=".5" stroke-linecap="round"/><ellipse cy="0" rx="40" ry="8" fill="#fff" opacity=".7"/></g>
    <g transform="translate(560 452)"><path d="M0 0 L40 -30 L80 0Z" fill="#fff"/><path d="M40 -30 L40 0" stroke="#999" stroke-width="2"/></g></g>`;
  g+=`<rect x="150" y="80" width="1620" height="490" fill="none" stroke="#2C3450" stroke-width="20"/><path d="M560 80 L560 570 M960 80 L960 570 M1360 80 L1360 570" stroke="#2C3450" stroke-width="12"/>`;
  // стойка серверов
  g+=`<g transform="translate(70 300)"><rect x="-60" y="0" width="120" height="600" fill="#0E1222"/>${[...Array(14)].map((_,k)=>`<rect x="-50" y="${10+k*42}" width="100" height="34" fill="#1A2034"/><circle id="${p}-led${k}" cx="${30}" cy="${27+k*42}" r="4" fill="#38E07A"/>`).join('')}</g>`;
  // стол, мониторы
  g+=`<rect x="300" y="790" width="1400" height="26" rx="6" fill="#3A4466"/><rect x="330" y="816" width="20" height="260" fill="#2C3450"/><rect x="1650" y="816" width="20" height="260" fill="#2C3450"/>`;
  [[520,'m1'],[960,'m2'],[1400,'m3']].forEach(([x,id])=>{g+=`<g transform="translate(${x} 600)"><rect x="-190" y="0" width="380" height="230" rx="10" fill="#0B0F1E" stroke="#3A4466" stroke-width="6"/><rect x="-10" y="230" width="20" height="40" fill="#3A4466"/><rect x="-70" y="266" width="140" height="10" rx="4" fill="#3A4466"/>
    <path d="M-170 115 L170 115" stroke="#1E2A44" stroke-width="2"/>${[...Array(6)].map((_,k)=>`<path d="M${-170+k*68} 20 L${-170+k*68} 210" stroke="#1E2A44" stroke-width="1"/>`).join('')}<polyline id="${p}-${id}" fill="none" stroke="${id==='m2'?'#F2B640':'#7FE3FF'}" stroke-width="3"/></g>`;});
  g+=`<g transform="translate(1180 770)"><rect x="-26" y="-30" width="40" height="44" rx="6" fill="#E9E2D2"/><path d="M14 -20 C30 -20 30 4 14 4" stroke="#E9E2D2" stroke-width="6" fill="none"/></g>`;
  g+=`<g transform="translate(260 760)"><rect x="-60" y="-20" width="120" height="50" rx="6" fill="#2A3150"/><polyline points="-50,10 -30,-6 -10,14 10,-10 30,8 50,-4" stroke="#38E07A" stroke-width="2" fill="none"/></g>`;
  return g;}

// ---------- деревня в Нигере ----------
function Wvillage(p){seed=61;let g=`<rect x="-60" y="-60" width="2040" height="1200" fill="url(#gSkyS)"/><circle cx="1500" cy="300" r="90" fill="#FFF2CC"/><circle cx="1500" cy="300" r="260" fill="url(#gSunM)" opacity=".7"/>`;
  g+=`<path d="M-60 560 C300 530 700 545 1000 535 C1300 525 1600 540 1980 530 L1980 1140 L-60 1140Z" fill="url(#gSand)"/>`;
  // акации
  [[220,560,1],[1700,548,.8],[1050,540,.6]].forEach(([x,y,s])=>{g+=`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0 C-8 -60 -20 -100 -50 -130 M4 0 C6 -60 20 -110 60 -140 M0 -60 C0 -90 0 -110 -10 -140" stroke="#5A4030" stroke-width="12" fill="none"/><ellipse cx="0" cy="-150" rx="170" ry="34" fill="#6E7E3A"/><ellipse cx="-40" cy="-166" rx="100" ry="24" fill="#7E8E44"/></g>`;});
  // глиняные дома с торчащими балками
  [[420,560,240,150],[700,566,180,120],[1260,556,260,160]].forEach(([x,y,w,h],i)=>{g+=`<g transform="translate(${x} ${y})"><path d="M0 0 L0 ${-h} Q${w/2} ${-h-14} ${w} ${-h} L${w} 0Z" fill="url(#gMud)"/>${[...Array(5)].map((_,k)=>`<rect x="${10+k*(w-30)/4}" y="${-h+10}" width="26" height="8" fill="#6B4A30" transform="translate(-14 0)"/>`).join('')}
    <path d="M${w*.4} 0 L${w*.4} ${-h*.55} Q${w*.5} ${-h*.68} ${w*.6} ${-h*.55} L${w*.6} 0Z" fill="#3A2618"/><rect x="${w*.12}" y="${-h*.7}" width="30" height="26" fill="#3A2618"/>
    <ellipse cx="${w*.75}" cy="${-h-8}" rx="26" ry="8" fill="url(#gDisk)" stroke="#B7791F" stroke-width="2" id="${p}-dk${i}"/></g>`;});
  // амбары с соломенными крышами
  [[980,570],[1110,575],[1600,566]].forEach(([x,y])=>{g+=`<g transform="translate(${x} ${y})"><rect x="-44" y="-90" width="88" height="90" rx="30" fill="#B07A44"/><path d="M-70 -80 L0 -170 L70 -80Z" fill="#D9B46A"/>${[...Array(7)].map((_,k)=>`<path d="M${-60+k*20} -84 L${-6+k*2} -160" stroke="#B9944A" stroke-width="2"/>`).join('')}<rect x="-30" y="-10" width="60" height="14" fill="#6B4A30"/></g>`;});
  // колодец
  g+=`<g transform="translate(860 640)"><ellipse rx="70" ry="20" fill="#8A6040"/><rect x="-70" y="-50" width="140" height="50" fill="#9C6E48"/><ellipse cy="-50" rx="70" ry="20" fill="#5A3E28"/><path d="M-60 -50 L-40 -160 L40 -160 L60 -50" stroke="#5A4030" stroke-width="8" fill="none"/><path d="M0 -160 L0 -90" stroke="#C9A27A" stroke-width="2"/><rect x="-14" y="-96" width="28" height="22" fill="#6B6B6B"/></g>`;
  // козы и куры
  [[300,700,1],[380,720,-1],[1500,690,1]].forEach(([x,y,d],i)=>{g+=`<g transform="translate(${x} ${y}) scale(${d} 1)" id="${p}-gt${i}"><ellipse cx="0" cy="-30" rx="40" ry="20" fill="${i%2?'#E8E0D0':'#6B4A30'}"/><path d="M-26 -14 l0 30 M-10 -14 l0 30 M14 -14 l0 30 M28 -14 l0 30" stroke="#3A2A20" stroke-width="5"/><ellipse cx="44" cy="-48" rx="14" ry="12" fill="${i%2?'#E8E0D0':'#6B4A30'}"/><path d="M40 -58 l-6 -14 M48 -58 l4 -14" stroke="#3A2A20" stroke-width="3"/><circle cx="50" cy="-50" r="2" fill="#111"/></g>`;});
  [[600,760],[640,770]].forEach(([x,y])=>{g+=`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="-12" rx="14" ry="10" fill="#C9542E"/><circle cx="12" cy="-22" r="7" fill="#C9542E"/><path d="M14 -30 l3 -6 l3 6" fill="#E0453F"/><path d="M18 -22 l6 1 l-6 2Z" fill="#E0B060"/></g>`;});
  // поле: трещины + колосья
  g+=`<path d="M-60 780 L1980 780 L1980 1140 L-60 1140Z" fill="#B88A52"/>`;
  for(let k=0;k<50;k++){const x=rnd()*1980,y=800+rnd()*320;g+=`<path d="M${f1(x)} ${f1(y)} l${f1(20+rnd()*40)} ${f1(-6+rnd()*12)} l${f1(10+rnd()*30)} ${f1(6+rnd()*10)}" stroke="#8A6236" stroke-width="2.5" fill="none" id="${p}-cr${k}"/>`;}
  let wh='';for(let r=0;r<5;r++)for(let k=0;k<44;k++){const x=-40+k*46+(r%2)*23+rnd()*10,y=840+r*60;const hh=110+rnd()*40;
    wh+=`<g transform="translate(${f1(x)} ${y})"><g class="whs" data-h="${f1(hh)}" id="${p}-wh${r}_${k}"><path d="M0 0 L0 -100" stroke="#B9942E" stroke-width="3"/><ellipse cx="0" cy="-108" rx="7" ry="22" fill="url(#gWheat)"/>${[0,1,2].map(j=>`<path d="M0 ${-92-j*12} l-8 -8 M0 ${-92-j*12} l8 -8" stroke="#E8C25A" stroke-width="2"/>`).join('')}<path d="M0 -40 q-18 -10 -26 -30 M0 -60 q16 -8 24 -28" stroke="#8EAA44" stroke-width="3" fill="none"/></g></g>`;}
  g+=`<g id="${p}-wheat">${wh}</g>`;
  return g;}

// ---------- детский сад ----------
function Wkinder(p){seed=71;let g=`<rect x="-60" y="-60" width="2040" height="1200" fill="#FFF4E0"/><rect x="-60" y="560" width="2040" height="600" fill="#F6E2C2"/>`;
  g+=`<path d="M40 110 Q960 190 1880 110" stroke="#999" stroke-width="2" fill="none"/>`;const AB='АӘБВГҒДЕЖЗИКҚЛМНО';
  for(let k=0;k<AB.length;k++){const x=90+k*104,y=112+80*Math.sin(Math.PI*(k+.5)/AB.length)*.9;g+=`<g transform="translate(${x} ${y})"><rect x="-34" y="0" width="68" height="70" rx="10" fill="${['#F2B640','#4FB38A','#3A6EA8','#E0453F','#B5527A'][k%5]}"/><text x="0" y="52" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="46" fill="#fff">${AB[k]}</text></g>`;}
  // шкафчики с картинками
  for(let k=0;k<8;k++){const x=1080+k*104;g+=`<g transform="translate(${x} 290)"><rect x="0" y="0" width="96" height="300" rx="8" fill="${['#9FD2E0','#F6C1C9','#C9E7B0','#FCE3A0'][k%4]}" stroke="#E9DCC4" stroke-width="3"/><rect x="20" y="20" width="56" height="56" rx="8" fill="#fff"/>${['<circle cx="48" cy="48" r="18" fill="#E0453F"/><path d="M48 30 l6 -8" stroke="#4E8A47" stroke-width="4"/>','<rect x="30" y="40" width="36" height="16" rx="6" fill="#3A6EA8"/><circle cx="38" cy="58" r="5" fill="#222"/><circle cx="58" cy="58" r="5" fill="#222"/>','<circle cx="48" cy="48" r="14" fill="#F2B640"/>','<path d="M32 60 L48 30 L64 60Z" fill="#4FB38A"/>'][k%4]}<circle cx="80" cy="160" r="5" fill="#B9A88A"/><path d="M30 100 C20 140 24 190 40 220 L60 220 C76 190 80 140 70 100Z" fill="${pick(['#E0453F','#3A6EA8','#F2B640','#4FB38A'])}" opacity=".9"/></g>`;}
  // полка с игрушками
  g+=`<g transform="translate(140 330)"><rect x="0" y="0" width="560" height="16" fill="#C9A27A"/><rect x="0" y="130" width="560" height="16" fill="#C9A27A"/><rect x="40" y="-60" width="60" height="60" fill="#E0453F"/><rect x="110" y="-40" width="40" height="40" fill="#3A6EA8"/><rect x="160" y="-80" width="40" height="80" fill="#F2B640"/><circle cx="300" cy="-34" r="34" fill="#4FB38A"/><path d="M380 0 L420 -70 L460 0Z" fill="#B5527A"/><circle cx="90" cy="96" r="30" fill="#B5864E"/><circle cx="70" cy="70" r="12" fill="#B5864E"/><circle cx="110" cy="70" r="12" fill="#B5864E"/><rect x="200" y="74" width="120" height="56" rx="10" fill="#E0453F"/><circle cx="230" cy="130" r="14" fill="#222"/><circle cx="290" cy="130" r="14" fill="#222"/></g>`;
  // столики
  g+=`<g transform="translate(560 860)"><rect x="-420" y="0" width="840" height="24" rx="10" fill="#F2B640"/><path d="M-390 24 L-390 150 M390 24 L390 150" stroke="#C9962E" stroke-width="14"/></g>`;
  return g;}
function bowl(x,y){return `<g transform="translate(${x} ${y})"><path d="M-46 -20 C-46 14 46 14 46 -20Z" fill="#fff" stroke="#3A6EA8" stroke-width="4"/><ellipse cx="0" cy="-20" rx="46" ry="10" fill="#F4E3B8"/><path d="M20 -24 L60 -60" stroke="#B9BEC8" stroke-width="6" stroke-linecap="round"/></g>`;}

// ---------- парламент ----------
function Wparl(p){seed=81;let g=`<rect x="-60" y="-60" width="2040" height="1200" fill="#2A1E22"/><path d="M-60 -60 L1980 -60 L1980 420 C1400 330 520 330 -60 420Z" fill="#3A2A30"/>`;
  g+=`<rect x="760" y="80" width="400" height="200" rx="10" fill="#0B0F1E" stroke="#5A4A3A" stroke-width="8"/><text x="960" y="150" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="40" fill="#38E07A">ЗА — 100%</text><text x="960" y="214" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="40" fill="#FF4D5E">ПРОТИВ — 0</text>`;
  const ppl=[];for(let r=0;r<5;r++){const y=480+r*120,n=10+r*2;g+=`<path d="M${-40-r*30} ${y+70} Q960 ${y-40} ${1960+r*30} ${y+70}" stroke="#6B2A34" stroke-width="60" fill="none"/>`;
    for(let k=0;k<n;k++){const tt=(k+.5)/n,x=lerp(-20-r*20,1940+r*20,tt),yy=y+60-110*Math.sin(Math.PI*tt)*.9;ppl.push([x,yy-40,r]);}}
  ppl.forEach(([x,y,r],i)=>{const s=.38+r*.08,c=pick(['#22263A','#3A3E52','#4A3A3A','#2E3A4A']),sk=pick(SKIN);g+=`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})"><path d="M-50 60 C-50 0 -30 -10 0 -10 C30 -10 50 0 50 60Z" fill="${c}"/><circle cy="-40" r="32" fill="${sk}"/><path d="M-32 -48 C-30 -76 30 -76 32 -48 C20 -60 -20 -60 -32 -48Z" fill="${pick(HAIR)}"/><g id="${p}-h${i}"><path d="M36 10 L56 -80" stroke="${c}" stroke-width="20" stroke-linecap="round"/><circle cx="58" cy="-90" r="13" fill="${sk}"/></g></g>`;});
  return {svg:g,n:ppl.length};}

// ---------- заправка ----------
function Wgas(p){seed=86;let g=`<rect x="-60" y="-60" width="2040" height="1200" fill="url(#gSkyE)"/>`+`<g transform="translate(0 40)">${Wmtn({night:false,ktobe:false})}</g>`;
  g+=`<rect x="-60" y="700" width="2040" height="440" fill="#6A6E76"/>`;for(let k=0;k<20;k++)g+=`<rect x="${k*110}" y="880" width="60" height="6" fill="#E9E4D6" opacity=".7"/>`;
  g+=`<rect x="140" y="320" width="1100" height="70" rx="8" fill="#F2F2F2"/><rect x="140" y="370" width="1100" height="20" fill="#C8323B"/>${[0,1,2,3,4].map(k=>`<rect x="${190+k*220}" y="390" width="120" height="8" fill="#FFF8D0"/>`).join('')}`;
  g+=`<rect x="300" y="390" width="20" height="330" fill="#D9DDE3"/><rect x="1060" y="390" width="20" height="330" fill="#D9DDE3"/>`;
  [460,880].forEach(x=>{g+=`<g transform="translate(${x} 720)"><rect x="-50" y="-200" width="100" height="200" rx="10" fill="#F2F2F2" stroke="#C9CDD4" stroke-width="3"/><rect x="-36" y="-180" width="72" height="44" rx="4" fill="#0B0F1E"/><text x="0" y="-150" text-anchor="middle" font-family="Inter Display" font-weight="800" font-size="22" fill="#38E07A">АИ-92</text><rect x="-50" y="-40" width="100" height="40" fill="#C8323B"/><path d="M50 -120 C90 -120 90 -40 70 -10" stroke="#222" stroke-width="6" fill="none"/></g>`;});
  g+=`<g transform="translate(1500 330)"><rect x="-20" y="0" width="40" height="390" fill="#9AA0AA"/><rect x="-140" y="-120" width="280" height="200" rx="12" fill="#1A1D2B"/><text x="0" y="-70" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="30" fill="#fff">ЦЕНЫ</text>
    <text x="-110" y="-20" font-family="Inter Display" font-weight="800" font-size="26" fill="#F2B640">АИ-92</text><text x="110" y="-20" text-anchor="end" font-family="Inter Display" font-weight="900" font-size="30" fill="#FF4D5E">320 ₸</text><text x="-110" y="40" font-family="Inter Display" font-weight="800" font-size="26" fill="#F2B640">АИ-95</text><text x="110" y="40" text-anchor="end" font-family="Inter Display" font-weight="900" font-size="30" fill="#FF4D5E">395 ₸</text></g>`;
  g+=`<g transform="translate(1680 720)"><rect x="-140" y="-220" width="320" height="220" fill="#E9E2D2"/><rect x="-120" y="-160" width="180" height="120" fill="url(#gGlassW)"/><rect x="90" y="-150" width="60" height="150" fill="#6B4A30"/><rect x="-140" y="-250" width="320" height="34" fill="#C8323B"/><text x="20" y="-224" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="22" fill="#fff">МАГАЗИН · 24</text></g>`;
  return g;}

// ---------- ледник с городом (ночь/рассвет) ----------
function Wglacier(p,{night=true}={}){seed=7;let g='';
  if(night)g+=`<circle cx="1560" cy="190" r="210" fill="url(#gMoonGlow)"/><circle cx="1560" cy="190" r="46" fill="url(#gMoon)"/>`+starsSVG(150,560,p+'s');
  g+=ridge(570,270,16,night?'#1B2456':'#6E5E97',night?'#C9D6F5':'#FFE8DE',.5)+ridge(675,290,11,night?'#111940':'#3D3B73',night?'#DDE6FF':'#FFE2D4',.78);
  g+=`<path d="M-120 1200 L-120 830 C300 772 700 744 960 740 C1240 744 1620 774 2040 830 L2040 1200Z" fill="url(#${night?'gIceN':'gIceD'})"/>`;
  for(let i=0;i<14;i++){const x=rnd()*1900,y=800+rnd()*260;g+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} q ${40+rnd()*60} ${(rnd()*10).toFixed(0)} ${120+rnd()*120} ${(-6+rnd()*12).toFixed(0)}" stroke="#2A3670" stroke-width="${2+rnd()*3}" fill="none" opacity=".55"/>`;}
  g+=`<g id="${p}-city">${citySVG(p+'c',BASE)}</g>`;
  g+=`<g id="${p}-rings" fill="none" stroke="#F2B640">${[0,1,2,3].map(k=>`<ellipse id="${p}-rg${k}" cx="965" cy="${BASE-180}" rx="100" ry="40" stroke-width="3" opacity="0"/>`).join('')}</g>`;
  return g;}
function WglacierSet(p,t,{hum=1,dark=0}={}){citySet(p+'c',BASE,t,-1,-1,-1,{glow:1-dark});
  TW.forEach((tw,i)=>{const e=$(p+'c'+'tw'+i);const d=clamp(dark*TW.length-((i*7)%TW.length));e.style.opacity=(1-.85*d).toFixed(3);});
  for(let k=0;k<4;k++){const ph=((t*.45+k/4)%1);const e=$(p+'-rg'+k);e.setAttribute('rx',f1(120+ph*900));e.setAttribute('ry',f1(48+ph*330));e.setAttribute('opacity',(hum*(1-ph)*.55).toFixed(3));}}
