// =====================================================================
// Сцены 1: хук → ледник → город → туристы → вертолёты → бомбы → монета → генералы → экраны → речь
// =====================================================================
function maskHead(id){return `<g id="${id}"><ellipse id="${id}-gl" cx="0" cy="0" rx="150" ry="60" fill="url(#gSlitGlow)" opacity="0"/>${MASKFACE}<rect id="${id}-sl" x="-45" y="-5" width="90" height="10" rx="5" fill="#E9FDFF" opacity="0"/></g>`;}
function maskSet(id,{x,y,s,o=1,slit=1,t=0}){S($(id),{x,y,s,o});$(id+'-sl').setAttribute('opacity',clamp(slit).toFixed(3));$(id+'-gl').setAttribute('opacity',(clamp(slit)*(.7+.3*Math.sin(t*9))).toFixed(3));}
// город: башни (общий для нескольких сцен)
const TW=[[760,22,110],[800,26,160],[836,34,240],[872,28,310],[906,44,390],[950,54,460],[998,40,370],[1033,30,280],[1066,46,335],[1104,28,210],[1134,34,165],[1170,24,120]];
const BR=[[836,-200,906,-300],[950,-330,1066,-250],[872,-160,998,-220],[1033,-190,1134,-120],[800,-120,872,-140]];
function citySVG(p,base){let c=`<ellipse id="${p}-cg" cx="965" cy="${base}" rx="420" ry="260" fill="url(#gGoldGlow)" opacity="0"/>`;
  TW.forEach(([x,w,h],i)=>{c+=tower(p+'tw'+i,w,h,i);});
  c+=BR.map(([x1,y1,x2,y2],i)=>`<path id="${p}br${i}" d="M${x1} ${base+y1} Q${(x1+x2)/2} ${base+Math.min(y1,y2)-46} ${x2} ${base+y2}" pathLength="1" stroke="url(#gRgGold)" stroke-width="3.5" fill="none" stroke-dasharray="1 1"/>`).join('');
  return c+`<rect x="740" y="${base-2}" width="450" height="10" rx="5" fill="#0A0D18" id="${p}-pl"/>`;}
function citySet(p,base,t,rise0,rise1,br0,{glow=1}={}){let up=0;
  TW.forEach(([x,w,h],i)=>{const t0=rise0+((i*5)%TW.length)/TW.length*Math.max(.01,rise1-rise0-1.1),pp=rise0<0?1:P(t,t0,1.1,Ease.outCubic);up+=pp;
    const e=$(p+'tw'+i);e.setAttribute('transform',`translate(${x} ${base}) scale(1 ${Math.max(.001,pp).toFixed(4)})`);e.setAttribute('opacity',pp>0?1:0);});
  $(p+'-cg').setAttribute('opacity',(glow*(.85*up/TW.length)).toFixed(3));$(p+'-pl').setAttribute('opacity',rise0<0?1:clamp((t-rise0)*3).toFixed(2));
  BR.forEach((b,i)=>{const pp=br0<0?1:P(t,br0+i*.18,.7,Ease.inOutCubic);$(p+'br'+i).setAttribute('stroke-dashoffset',(1-pp).toFixed(3));$(p+'br'+i).setAttribute('opacity',pp>0?1:0);});}
function dawnBG(){return 'linear-gradient(180deg,#18214F 0%,#45458A 36%,#B97A8E 58%,#F4A97A 70%,#FFD8A0 78%,#FFE7C0 100%)';}
function dawnSVG(p){seed=21;let c=`<circle cx="1460" cy="590" r="300" fill="url(#gGoldGlow)" opacity=".45"/><circle cx="1460" cy="590" r="150" fill="url(#gGoldGlow)" opacity=".5"/><circle cx="1460" cy="590" r="74" fill="#FFF0C8" opacity=".95"/>`;
  c+=ridge(600,240,18,'#6E5E97','#FFE8DE',.7)+ridge(690,250,12,'#3D3B73','#FFE2D4',.85);
  c+=`<path d="M880 640 C720 720 340 860 -120 990 L-120 1200 L2040 1200 L2040 980 C1620 860 1220 720 1040 640Z" fill="url(#gIceD)"/>`;
  c+=`<path d="M-120 1200 L-120 760 C80 800 260 900 420 1200Z" fill="#232650"/><path d="M2040 1200 L2040 770 C1820 820 1640 930 1520 1200Z" fill="#232650"/>`;
  return c;}
const BASE=652;

// ---------------- 1. ХУК ----------------
defScene({id:'HK',k:'hook1',inT:'cut',outT:'zoom',push:true,bg:'radial-gradient(circle at 50% 38%,#1B2257 0%,#090C22 60%,#04050D 100%)',
 build(){svgAdd('HK',`<circle cx="960" cy="330" r="420" fill="url(#gGoldGlow)" opacity=".25" id="HK-g"/>${maskHead('HKm')}`);
  tx('HK','HK-1','Он предложил *вылечить* *рак.*',{x:960,y:610,size:104,center:true,g:'gg'});
  tx('HK','HK-2','Взамен — *Землю.*',{x:960,y:740,size:150,center:true,g:'gold'});
  tx('HK','HK-3','У *8* *000* *000* *000* человек',{x:960,y:150,size:78,center:true,g:'gold'});
  el('HK','HK-c','h ctr num','<span class="gold" id="HK-cn">72:00:00</span>','left:960px;top:330px;font-size:300px');
  tx('HK','HK-4','чтобы *ответить*',{x:960,y:700,size:84,center:true,g:'gold'});
  hit('hook1',16);hit('hook2',22);hit('hook3',10);flash('hook2',.35);},
 r(t){const a=T('hook1'),b=T('hook2'),c=T('hook3');
  const mp=P(t,0,1.1,Ease.outCubic),out=P(t,c-.1,.4);
  maskSet('HKm',{x:960,y:lerp(360,330,mp),s:lerp(2.6,2.2,mp)*(1-.25*out),o:mp*(1-.7*out),slit:P(t,.35,.3),t});
  $('HK-g').setAttribute('opacity',(.25+.35*bell(t,b-.05,b+.1,b+1.2)).toFixed(3));
  slam($('HK-1'),t,a,c-.15,{sc:1.8,st:.1});slam($('HK-2'),t,b,c-.15,{sc:2.0,st:.12});
  slam($('HK-3'),t,c,1e9,{sc:1.5,st:.06});
  const cl=$('HK-c'),cp=P(t,c+.35,.4,Ease.outBack);cl.style.opacity=clamp((t-c-.35)*5).toFixed(3);cl.style.transform=`scale(${lerp(1.8,1,cp).toFixed(4)})`;
  $('HK-cn').textContent=fmtHMS(72*3600-Math.max(0,Math.floor(t-c-.9)));
  slam($('HK-4'),t,c+.9,1e9,{sc:1.5,st:.08});}});

// ---------------- 2. ЛЕДНИК НОЧЬЮ ----------------
const RX=1260;
defScene({id:'GL',k:'gl',inT:'zoom',outT:'whip',bg:'linear-gradient(180deg,#04061A 0%,#0E1540 46%,#25316C 74%,#34437F 100%)',lead:.1,
 build(){seed=7;let g=`<circle cx="1560" cy="190" r="210" fill="url(#gMoonGlow)"/><circle cx="1560" cy="190" r="46" fill="url(#gMoon)"/>`+starsSVG(150,560,'GLs');
  g+=ridge(570,270,16,'#1B2456','#C9D6F5',.5)+ridge(675,290,11,'#111940','#DDE6FF',.78);
  g+=`<path d="M-120 1200 L-120 830 C300 772 700 744 960 740 C1240 744 1620 774 2040 830 L2040 1200Z" fill="url(#gIceN)"/>`;
  for(let i=0;i<14;i++){const x=rnd()*1900,y=800+rnd()*260;g+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} q ${40+rnd()*60} ${(rnd()*10).toFixed(0)} ${120+rnd()*120} ${(-6+rnd()*12).toFixed(0)}" stroke="#2A3670" stroke-width="${2+rnd()*3}" fill="none" opacity=".55"/>`;}
  g+=`<ellipse id="GL-hit" cx="${RX}" cy="985" rx="420" ry="90" fill="url(#gHit)" opacity="0"/><rect id="GL-beam" x="${RX-60}" y="-60" width="120" height="1050" fill="url(#gBeamV)" opacity="0"/>`;
  g+=steamSVG('GLst',16)+regent('rg')+steamSVG('GLsf',9);svgAdd('GL',g);
  chipD('GL','GL-chip','Швейцария · 03:17 ночи',120,96);
  tx('GL','GL-al','*Алечский* *ледник*',{x:114,y:180,size:118,g:'gb'});
  el('GL','GL-km','card','<div class="num" style="position:absolute;left:32px;top:24px;font-size:84px">23 км</div><div style="position:absolute;left:34px;top:118px;font-weight:800;font-size:28px;color:#C9D2F2;white-space:nowrap">льда · толщина почти 1 км</div>','left:120px;top:330px;width:470px;height:176px');
  el('GL','GL-seis','card','<div style="position:absolute;left:28px;top:20px;font-weight:800;font-size:24px;letter-spacing:.08em;color:#9FB0E8">СЕЙСМОГРАФ · ЦЮРИХ</div><svg width="560" height="160" style="position:absolute;left:0;top:0"><polyline id="GL-seisL" fill="none" stroke="#7FE3FF" stroke-width="3.5" stroke-linejoin="round"/></svg>','left:120px;top:836px;width:560px;height:160px');
  pillD('GL','GL-not','не землетрясение','#FF4D5E',720,880);
  tx('GL','GL-cap','Кто он —|*не* *знает* *никто*',{x:114,y:420,size:112});
  hit('gl_fall',22,.7);flash('gl_fall',.6,.7);hit('gl_slit',7);flash('gl_slit',.2);},
 r(t){const hitT=T('gl_fall')+.7;twinkle('GLs',150,t);
  pop($('GL-chip'),t,T('gl')+.05,T('gl_steam'),{dy:20});
  slam($('GL-al'),t,T('gl_al'),T('gl_seis')-.2,{sc:1.6,st:.08});
  pop($('GL-km'),t,T('gl_km'),T('gl_seis')-.2,{dy:40});
  const sp=pop($('GL-seis'),t,T('gl_seis'),T('gl_steam'),{dy:40});
  if(sp>0){let pts=[];for(let i=0;i<=104;i++){const ts=t-(104-i)*.018,a=3+58*bell(ts,hitT,hitT+.04,hitT+1.1)+10*bell(ts,T('gl_seis')+.3,T('gl_seis')+.4,T('gl_seis')+1.2);pts.push(`${(20+i*5).toFixed(0)},${(98+a*Math.sin(ts*88+i*.31)*(.6+.4*Math.sin(ts*13))).toFixed(1)}`);}$('GL-seisL').setAttribute('points',pts.join(' '));}
  pop($('GL-not'),t,T('gl_not'),T('gl_steam'),{dx:-30,dy:0});
  $('GL-beam').setAttribute('opacity',bell(t,hitT-.12,hitT,hitT+.7).toFixed(3));
  $('GL-hit').setAttribute('opacity',bell(t,hitT-.05,hitT+.05,hitT+1.8).toFixed(3));
  steamSet('GLst',16,t,hitT+.05,RX,930,1.3);steamSet('GLsf',9,t,T('gl_steam')-.2,RX,1020,1.0);
  const rp=P(t,T('gl_steam'),1.4,Ease.outCubic);
  regentSet('rg',{x:RX,y:lerp(470,432,rp),s:1,o:rp,slit:P(t,T('gl_slit'),.25,Ease.outExpo),t});
  slam($('GL-cap'),t,T('gl_who'),1e9,{st:.09,sc:1.6});}});

// ---------------- 3. ГОРОД ИЗ ЛЬДА ----------------
defScene({id:'CT',k:'ct',inT:'whip',outT:'zoom',bg:dawnBG(),
 build(){let c=dawnSVG('CT')+`<g id="CT-eif" transform="translate(640 ${BASE+30})">${eiffel('CTe')}</g>`+citySVG('c1',BASE);
  seed=33;for(let i=0;i<46;i++)c+=`<rect id="CTsh${i}" x="-3" y="-3" width="6" height="6" fill="#F4F8FF" opacity="0"/>`;
  c+=regent('rgC');svgAdd('CT',c);
  el('CT','CT-eifL','pillD','<span class="dot" style="background:#9AA4BC"></span>Эйфелева башня · 330 м','left:470px;top:'+(BASE+50)+'px;font-size:28px');
  pillD('CT','CT-p1','0 кранов','#FF4D5E',120,860);pillD('CT','CT-p2','0 грузовиков','#FF4D5E',120,940);
  tx('CT','CT-h','Город вырос изо льда —|за *три* *часа*',{x:114,y:150,size:100});
  hit('ct',8);hit('ct',12,2.4);flash('ct',.25,2.3);},
 r(t){const r0=T('ct')-.1,r1=r0+2.8;citySet('c1',BASE,t,r0,r1,T('ct_br'));
  seed=33;for(let i=0;i<46;i++){const x=760+rnd()*420,t0=r0+rnd()*(r1-r0-.6),vx=(rnd()-.5)*260,vy=220+rnd()*320,d=t-t0,e=$('CTsh'+i);
   if(d<0||d>1.4){e.setAttribute('opacity',0);continue;}e.setAttribute('transform',`translate(${(x+vx*d).toFixed(1)} ${(BASE-vy*d+260*d*d).toFixed(1)}) rotate(${(d*400+i*20).toFixed(0)})`);e.setAttribute('opacity',(1-d/1.4).toFixed(3));}
  const ep=P(t,T('ct_tow'),.5,Ease.outBack),eo=1-P(t,T('ct_br')+.4,.4);
  $('CT-eif').setAttribute('transform',`translate(640 ${BASE+30}) scale(${(Math.max(.01,ep)*1.2).toFixed(3)})`);$('CT-eif').setAttribute('opacity',(clamp(ep*3)*eo).toFixed(3));
  pop($('CT-eifL'),t,T('ct_tow')+.25,T('ct_br')+.4,{dy:20});
  regentSet('rgC',{x:965,y:640,s:.22,o:P(t,r1,.6),slit:1,t});
  pop($('CT-p1'),t,T('ct_crane'),1e9,{dx:-40,dy:0});pop($('CT-p2'),t,T('ct_crane')+.9,1e9,{dx:-40,dy:0});
  slam($('CT-h'),t,T('ct_3h'),1e9,{st:.07,sc:1.6});}});

// ---------------- 4. ТУРИСТЫ ----------------
defScene({id:'TU',k:'tu',inT:'whip',outT:'whip',bg:dawnBG(),
 build(){let c=`<g transform="translate(560 -40) scale(.72)">${dawnSVG('TU')}${citySVG('c2',BASE)}</g>`;
  c+=`<rect x="-60" y="720" width="2040" height="420" fill="#2A2C4E"/><rect x="-60" y="700" width="2040" height="22" fill="#C9CEDF"/>${Array.from({length:22},(_,i)=>`<rect x="${i*92}" y="700" width="10" height="120" fill="#C9CEDF"/>`).join('')}`;
  const T4=[['tuA',{skin:'#F1C9A5',hair:'#C98A3A',hs:'long',shirt:'#E0453F'}],['tuB',{skin:'#C98F65',hair:'#1B1410',hs:'short',shirt:'#2F7BFF'}],['tuC',{skin:'#8C5A3C',hair:'#1B1410',hs:'bun',shirt:'#F2B640'}],['tuD',{skin:'#E9B98F',hair:'#5A3A26',hs:'short',shirt:'#10B86B',acc:['glasses']}]];
  T4.forEach(([id,o])=>{c+=human(id,o);c+=`<g id="${id}-ph"><rect x="-26" y="-48" width="52" height="96" rx="10" fill="#151927"/><rect x="-21" y="-41" width="42" height="80" rx="6" fill="#7FA8FF"/></g>`;});
  c+=`<g id="TU-big" transform="translate(1520 470)">${phoneSVG('TUp',360,640,`<rect x="-180" y="-320" width="360" height="640" fill="#1B2257"/><g transform="translate(-660 -360) scale(.68)">${dawnSVG('TU2')}${citySVG('c3',BASE)}</g><circle r="46" fill="rgba(255,255,255,.85)"/><path d="M-14 -22 L24 0 L-14 22Z" fill="#141722"/>`)}</g>`;
  svgAdd('TU',c);
  el('TU','TU-v','card','<div class="num" id="TU-vn" style="position:absolute;left:30px;top:18px;font-size:78px">0</div><div style="position:absolute;left:32px;top:104px;font-weight:800;font-size:28px;color:#C9D2F2">просмотров</div>','left:1250px;top:820px;width:540px;height:160px');
  tx('TU','TU-h','Видео облетает|*весь* *мир*',{x:114,y:120,size:96});hit('tu_1h',8);},
 r(t){citySet('c2',BASE,t,-1,0,-1);citySet('c3',BASE,t,-1,0,-1);
  [['tuA',190,780,.9],['tuB',480,800,1],['tuC',780,790,.95],['tuD',1060,810,.9]].forEach(([id,x,y,s],i)=>{const a=P(t,T('tu')+.1+i*.12,.4,Ease.outBack);
   humanSet(id,{x,y:y+(1-a)*300,s,t,blinkK:i,aR:150+5*Math.sin(t*2+i),mouth:t>T('tu')+1?'O':'N',look:-.6,lookY:-1});
   const ph=$(id+'-ph');S(ph,{x:x+120*s,y:y+(1-a)*300-170*s,s,o:a});});
  const bp=P(t,T('tu_1h')-.3,.5,Ease.outBack);S($('TU-big'),{x:1520,y:470+(1-bp)*700,s:1,o:clamp(bp*3)});
  pop($('TU-v'),t,T('tu_1h'),1e9,{dy:40});$('TU-vn').textContent=fmt(Math.round(1e8*P(t,T('tu_1h')+.2,2.6,Ease.inOutCubic)));
  slam($('TU-h'),t,T('tu')+.3,1e9,{st:.08,sc:1.5});}});

// ---------------- 5. ВЕРТОЛЁТЫ ----------------
defScene({id:'HE',k:'he',inT:'whip',outT:'zoom',bg:dawnBG(),
 build(){let c=dawnSVG('HE')+citySVG('c4',BASE)+regent('rgH');
  for(let i=0;i<3;i++){c+=heli('hH'+i);for(let k=0;k<2;k++)c+=`<g id="pil${i}${k}">${human('pi'+i+k,{skin:'#E9B98F',shirt:'#556B3A',hs:'bald',acc:['helmet']})}</g>`;}
  c+=`<rect id="HE-night" x="-80" y="-80" width="2080" height="1240" fill="#060A1E" opacity="0"/>`;svgAdd('HE',c);
  tx('HE','HE-h1','Двигатели глохнут.|*Все* *сразу.*',{x:114,y:150,size:100,g:'gr'});
  tx('HE','HE-h2','Он мог их убить —|*и* *не* *стал.*',{x:114,y:150,size:100});
  tx('HE','HE-h3','Главное —|*следующей* *ночью*',{x:960,y:400,size:120,center:true,g:'gb'});
  hit('he_die',9);hit('he_kill',8);},
 r(t){citySet('c4',BASE,t,-1,0,-1);regentSet('rgH',{x:965,y:640,s:.22,o:1,slit:1,t});
  const H=[[2150,1330,300,.95,0,1310],[2350,1560,410,1.1,.25,1560],[2550,1740,250,.85,.5,1760]];
  H.forEach(([x0,x1,y0,s,dl,xg],i)=>{const p=P(t,T('he')+dl,2.2,Ease.outCubic),die=P(t,T('he_die')+dl*.3,.7,Ease.outCubic);
   const dsc=P(t,T('he_slow')-.2+dl*.4,3.2,Ease.inOutCubic),yGround=760+i*40;
   const y=lerp(y0+Math.sin(t*2.3+dl*5)*5*(1-dsc),yGround,dsc);
   heliSet('hH'+i,{x:lerp(x0,x1,p)+Math.sin(t*1.7+dl*9)*6*(1-dsc),y,s,o:p>0?1:0,rot:1-die,t,beam:1-die,tilt:-4*(1-p)+4*Math.sin(t*1.3+i)*(die-dsc)*.6});
   for(let k=0;k<2;k++){const ap=P(t,T('he_pil')+i*.25+k*.3,.5,Ease.outBack);$('pil'+i+k).setAttribute('opacity',ap>0?1:0);
    humanSet('pi'+i+k,{x:x1-70+k*120,y:yGround-10,s:.13*s*Math.max(.01,ap),t,blinkK:i+k,aR:t>T('he_pil')+.8?140+30*Math.sin(t*8+k):10,mouth:'H'});}});
  slam($('HE-h1'),t,T('he_die'),T('he_msg')-.1,{st:.08,sc:1.6});
  slam($('HE-h2'),t,T('he_kill'),T('he_night')-.1,{st:.08,sc:1.6});
  $('HE-night').setAttribute('opacity',(.82*P(t,T('he_main'),1.6,Ease.inOutCubic)).toFixed(3));
  slam($('HE-h3'),t,T('he_night')+.1,1e9,{st:.09,sc:1.6});}});

// ---------------- 6. ЯДЕРНАЯ КАРТА ----------------
const NUKE=[[-100,40,5177],[45,56,5459],[-1.5,52.5,225],[2.5,46.5,290],[105,35,620],[78,22,180],[69,30,170],[127,40,50],[35,31.5,90]];
const WTOT=NUKE.reduce((a,n)=>a+n[2],0);let DOTS=[];
defScene({id:'MP',k:'mp',inT:'zoom',outT:'zoom',bg:'radial-gradient(circle at 50% 42%,#18204F 0%,#0A0E26 58%,#04050D 100%)',
 build(){DOTS=dotMap(1.0);const O=[mx(8),my(46.5)];let g='';DOTS.forEach((d,i)=>{g+=`<circle id="MPd${i}" cx="${d[0].toFixed(1)}" cy="${d[1].toFixed(1)}" r="3.6" fill="#3A4783"/>`;});
  g+=`<circle id="MP-w" cx="${O[0]}" cy="${O[1]}" r="0" fill="none" stroke="url(#gRgGold)" stroke-width="6" opacity="0"/><circle id="MP-w2" cx="${O[0]}" cy="${O[1]}" r="0" fill="none" stroke="#FFE7A0" stroke-width="40" opacity="0"/>`;
  NUKE.forEach(([lo,la],i)=>{g+=`<g id="nk${i}" transform="translate(${mx(lo)} ${my(la)})"><circle id="nk${i}-g" r="46" fill="url(#gRed)"/><circle id="nk${i}-r" r="16" fill="none" stroke="#FF4D5E" stroke-width="3"/><circle id="nk${i}-c" r="9" fill="#FF4D5E"/><circle id="nk${i}-coin" r="11" fill="url(#gCoin)" opacity="0"/></g>`;});
  svgAdd('MP',g);
  el('MP','MP-card','card','<div class="num" id="MP-n" style="position:absolute;left:34px;top:26px;font-size:112px">0</div><div style="position:absolute;left:36px;top:142px;font-weight:800;font-size:28px;color:#C9D2F2;white-space:nowrap">ядерных боеголовок · 9 стран</div>','left:120px;top:812px;width:540px;height:196px');
  el('MP','MP-src','abs','оценка SIPRI, январь 2026','left:1560px;top:1030px;font-weight:700;font-size:20px;color:#6F7AA6');
  pillD('MP','MP-80','1945 → 2026 · 80 лет страха','#FF4D5E',720,830);pillD('MP','MP-bal','и равновесия','#4FC0FF',720,920);
  chipD('MP','MP-chip','Ночь вторая · 02:00 по Гринвичу',120,60);hit('mp_off',8,.3);},
 r(t){const O=[mx(8),my(46.5)],w0=T('mp_off')+.2,R=1900*P(t,w0,1.6,Ease.inOutCubic);
  DOTS.forEach((d,i)=>{const e=$('MPd'+i),a=P(t,T('mp')+d[0]/1920*.5,.4),dd=Math.hypot(d[0]-O[0],d[1]-O[1]),tw=w0+dd/1900*1.6*.6,h=bell(t,tw-.05,tw+.05,tw+.5);
   e.setAttribute('opacity',a.toFixed(3));e.setAttribute('fill',h>.05?`rgb(${Math.round(lerp(58,255,h))},${Math.round(lerp(71,215,h))},${Math.round(lerp(131,110,h))})`:'#3A4783');});
  $('MP-w').setAttribute('r',R.toFixed(1));$('MP-w').setAttribute('opacity',(t>w0&&R<1880?.9*(1-R/1900):0).toFixed(3));
  $('MP-w2').setAttribute('r',R.toFixed(1));$('MP-w2').setAttribute('opacity',(t>w0&&R<1880?.12*(1-R/1900):0).toFixed(3));
  let on=0;NUKE.forEach(([lo,la,w],i)=>{const x=mx(lo),y=my(la),pi=P(t,T('mp_9')+i*.1,.4,Ease.outBack),off=t>w0&&R>Math.hypot(x-O[0],y-O[1]);if(!off)on+=w;
   const pu=.5+.5*Math.sin(t*5+i);$('nk'+i).setAttribute('opacity',clamp(pi*3).toFixed(3));$('nk'+i).setAttribute('transform',`translate(${x} ${y}) scale(${Math.max(.01,pi).toFixed(3)})`);
   $('nk'+i+'-g').setAttribute('opacity',off?0:(.5+.5*pu).toFixed(3));$('nk'+i+'-c').setAttribute('opacity',off?0:1);
   $('nk'+i+'-r').setAttribute('r',(16+pu*14).toFixed(1));$('nk'+i+'-r').setAttribute('opacity',off?0:(1-pu).toFixed(3));$('nk'+i+'-coin').setAttribute('opacity',off?1:0);});
  pop($('MP-card'),t,T('mp')+.1,1e9,{dy:40});
  const n=t<w0?Math.round(12187*P(t,T('mp')+.2,1.6,Ease.outCubic)):Math.round(12187*on/WTOT);$('MP-n').textContent=fmt(n);$('MP-n').className='num'+(n===0?' gold':'');
  $('MP-src').style.opacity=(clamp((t-T('mp')-.3)*3)).toFixed(2);
  pop($('MP-80'),t,T('mp_80'),T('mp_night'),{dx:-30,dy:0});pop($('MP-bal'),t,T('mp_bal'),T('mp_night'),{dx:-30,dy:0});
  pop($('MP-chip'),t,T('mp_night'),1e9,{dy:20});}});

// ---------------- 7. БОЕГОЛОВКА И МОНЕТА ----------------
defScene({id:'WH',k:'wh',inT:'zoom',outT:'whip',bg:'radial-gradient(circle at 50% 45%,#2A2F45 0%,#11141F 60%,#06070B 100%)',
 build(){let g=`<g id="WH-m">${maskHead('WHmk')}</g>`;
  g+=`<g id="WH-w" transform="translate(960 520)"><g id="WH-L"><path d="M0 -330 C-60 -280 -120 -170 -130 -40 L-130 300 L0 300Z" fill="#6E7891"/><path d="M0 -330 C-60 -280 -120 -170 -130 -40 L-130 300 L-104 300 L-104 -40 C-96 -160 -50 -260 0 -300Z" fill="#8994AE"/></g>
   <g id="WH-R"><path d="M0 -330 C60 -280 120 -170 130 -40 L130 300 L0 300Z" fill="#59627A"/><rect x="40" y="120" width="70" height="26" rx="6" fill="#F2B640"/><text x="75" y="140" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="18" fill="#141722">☢</text></g>
   <rect id="WH-in" x="-104" y="-180" width="208" height="460" rx="20" fill="#0B0D14" opacity="0"/></g>`;
  g+=coinSVG('WHc',140);svgAdd('WH',g);
  pillD('WH','WH-e','заряда нет','#FF4D5E',120,880);
  tx('WH','WH-z','*0*',{x:960,y:180,size:420,center:true});
  tx('WH','WH-h','Ядерного оружия|*больше* *нет*',{x:960,y:640,size:110,center:true});
  pillD('WH','WH-no','ни у кого','#F2B640',800,930);
  hit('wh',8,.5);hit('wh_zero',18);flash('wh_zero',.4);hit('wh_sec',12);flash('wh_sec',.3);},
 r(t){const op=P(t,T('wh')+.5,1.0,Ease.inOutCubic),wo=1-P(t,T('wh_slit')+.2,.6);
  $('WH-L').setAttribute('transform',`translate(${(-260*op).toFixed(1)} 0) rotate(${(-14*op).toFixed(2)})`);$('WH-R').setAttribute('transform',`translate(${(260*op).toFixed(1)} 0) rotate(${(14*op).toFixed(2)})`);
  $('WH-in').setAttribute('opacity',(clamp(op*2)).toFixed(3));$('WH-w').setAttribute('opacity',wo.toFixed(3));
  pop($('WH-e'),t,T('wh_empty'),T('wh_coin'),{dx:-30,dy:0});
  const cp=P(t,T('wh_coin'),1.2,Ease.outCubic),zm=P(t,T('wh_slit'),.9,Ease.inOutCubic),zo=P(t,T('wh_zero')-.1,.4);
  coinSet('WHc',{x:960,y:lerp(700,520,cp),s:Math.max(.001,cp*lerp(.6,1.6,zm)*(1-.6*zo)),o:clamp((t-T('wh_coin'))*4)*(1-zo),spin:(1-cp)*Math.PI*6,t});
  const mk=P(t,T('wh_mask'),.6,Ease.outCubic);maskSet('WHmk',{x:960,y:520,s:lerp(3.4,3.2,mk),o:mk*(1-zo)*.95,slit:1,t});
  slam($('WH-z'),t,T('wh_zero'),1e9,{sc:2.2});slam($('WH-h'),t,T('wh_zero')+.25,1e9,{st:.08,sc:1.6});
  pop($('WH-no'),t,T('wh_noone'),1e9,{dy:30});}});

// ---------------- 8. ГЕНЕРАЛЫ ----------------
defScene({id:'GN',k:'gn',inT:'whip',outT:'whip',bg:'linear-gradient(180deg,#1E2A22 0%,#141C17 60%,#0B100D 100%)',
 build(){let g=`<rect x="360" y="70" width="1200" height="470" rx="18" fill="#0A0F14" stroke="#2C3A30" stroke-width="10"/>`;
  const dm=dotMap(1.6);g+=`<g transform="translate(372 64) scale(.74)">${dm.map(d=>`<circle cx="${d[0].toFixed(0)}" cy="${d[1].toFixed(0)}" r="4" fill="#24402E"/>`).join('')}</g>`;
  NUKE.forEach(([lo,la],i)=>{g+=`<circle cx="${(372+mx(lo)*.74).toFixed(0)}" cy="${(64+my(la)*.74).toFixed(0)}" r="9" fill="url(#gCoin)"/>`;});
  g+=`<text x="960" y="500" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="44" fill="#F2B640">0 / 12 187</text>`;
  g+=`<rect x="-80" y="860" width="2080" height="300" fill="#3A2C1E"/><rect x="-80" y="850" width="2080" height="22" fill="#5A4430"/>`;
  [['gA',{skin:'#E9B98F',hair:'#5A5A5A',hs:'short',shirt:'#3D4A2E',acc:['cap','medals']}],['gB',{skin:'#C98F65',hair:'#1B1410',hs:'short',shirt:'#2E3A55',acc:['cap','medals','mustache'],mcol:'#2B1B12'}],['gC',{skin:'#F1C9A5',hair:'#8A6A4A',hs:'short',shirt:'#4A3E2A',acc:['cap','medals']}]].forEach(([id,o])=>g+=human(id,o));
  svgAdd('GN',g);
  pillD('GN','GN-a','праздновать?','#10B86B',60,330);pillD('GN','GN-b','паниковать?','#FF4D5E',1590,330);
  tx('GN','GN-h','Самая странная|ночь *генералов*',{x:114,y:60,size:70});},
 r(t){const q=T('gn_q');
  [['gA',520,700,1.0,1],['gB',960,690,1.1,0],['gC',1400,700,1.0,-1]].forEach(([id,x,y,s,lk],i)=>{const a=P(t,T('gn')+i*.12,.45,Ease.outBack);
   const lookAt=t<q?Math.sin(t*1.5+i*2):(i===1?Math.sin(t*6):lk*Math.sign(Math.sin(t*2.2+i)));
   humanSet(id,{x,y:y+(1-a)*400,s,t,blinkK:i*1.3,look:lookAt,mouth:t>q?(i===0?'H':i===1?'O':'S'):'F',brow:t>q?(i===2?'S':'N'):'N',q:t>q+.2?clamp((t-q-.2)*3):0,sweat:i===2&&t>q?1:0,aL:i===0&&t>q?150:0});});
  slam($('GN-h'),t,T('gn')+.2,1e9,{st:.06,sc:1.4});
  const sw=Math.sin((t-q)*5)>0;pop($('GN-a'),t,q+.1,1e9,{dy:30});pop($('GN-b'),t,q+.35,1e9,{dy:30});
  if(t>q+.6){$('GN-a').style.transform+=` scale(${sw?1.12:.95})`;$('GN-b').style.transform+=` scale(${sw?.95:1.12})`;}}});

// ---------------- 9. ЭКРАНЫ МИРА ----------------
const DEV=[['dB',120,90,800,380,'bill'],['dT',1000,120,600,340,'tv'],['dP',1680,100,150,300,'ph'],['dA',120,590,640,320,'board'],['dL',860,600,560,320,'lap'],['dQ',1520,560,180,350,'ph']];
function screenSVG([id,x,y,w,h,k],i){let fr='',ct='';
  if(k==='bill')fr=`<rect x="${x+w*.2}" y="${y+h}" width="18" height="140" fill="#1C2033"/><rect x="${x+w*.78}" y="${y+h}" width="18" height="140" fill="#1C2033"/><rect x="${x-14}" y="${y-14}" width="${w+28}" height="${h+28}" rx="12" fill="#1C2033"/>`;
  if(k==='tv')fr=`<rect x="${x+w/2-60}" y="${y+h+10}" width="120" height="16" rx="6" fill="#1C2033"/><rect x="${x+w/2-10}" y="${y+h}" width="20" height="14" fill="#1C2033"/><rect x="${x-14}" y="${y-14}" width="${w+28}" height="${h+28}" rx="16" fill="#151927"/>`;
  if(k==='ph')fr=`<rect x="${x-12}" y="${y-16}" width="${w+24}" height="${h+32}" rx="30" fill="#151927" stroke="#2B3150" stroke-width="3"/>`;
  if(k==='board')fr=`<rect x="${x-14}" y="${y-14}" width="${w+28}" height="${h+28}" rx="10" fill="#1C2033"/>`;
  if(k==='lap')fr=`<rect x="${x-14}" y="${y-14}" width="${w+28}" height="${h+24}" rx="16" fill="#151927"/><path d="M${x-70} ${y+h+12} L${x+w+70} ${y+h+12} L${x+w+30} ${y+h+40} L${x-30} ${y+h+40}Z" fill="#232840"/>`;
  const hue=[[255,79,139],[47,123,255],[16,184,107],[255,185,61],[106,75,255],[255,122,61]][i];
  if(k==='board'){for(let r=0;r<6;r++)ct+=`<rect x="${x+24}" y="${y+28+r*46}" width="${120+((r*37)%90)}" height="22" rx="4" fill="#FFC53D" opacity=".9"/><rect x="${x+300}" y="${y+28+r*46}" width="${90+((r*53)%120)}" height="22" rx="4" fill="#FFC53D" opacity=".7"/><rect x="${x+w-110}" y="${y+28+r*46}" width="80" height="22" rx="4" fill="${r%3?'#FFC53D':'#4FD98F'}" opacity=".8"/>`;}
  else ct=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgb(${hue})"/><circle cx="${x+w*.72}" cy="${y+h*.45}" r="${h*.32}" fill="#fff" opacity=".22"/><rect x="${x+w*.08}" y="${y+h*.22}" width="${w*.42}" height="${h*.12}" rx="${h*.05}" fill="#fff" opacity=".9"/><rect x="${x+w*.08}" y="${y+h*.42}" width="${w*.3}" height="${h*.08}" rx="${h*.04}" fill="#fff" opacity=".6"/>`;
  return `<g>${fr}<clipPath id="${id}-cp"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${k==='ph'?18:4}"/></clipPath><g clip-path="url(#${id}-cp)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0B0F1E"/>${ct}<rect id="${id}-blk" x="${x}" y="${y}" width="${w}" height="${h}" fill="#020306" opacity="0"/><rect id="${id}-ln" x="${x}" y="${y+h/2-3}" width="${w}" height="6" fill="#fff" opacity="0"/>${maskHead(id+'-m')}</g></g>`;}
const LANGS=[['Я пришёл предложить сделку',1110,230],['I came to offer a deal',220,330],['Vine a ofrecer un trato',1270,700],['Мен мәміле ұсынуға келдім',160,620],['Je suis venu proposer un marché',980,880],['Ich biete euch einen Handel an',230,860]];
defScene({id:'SCR',k:'sc',inT:'whip',outT:'zoom',push:false,bg:'radial-gradient(circle at 50% 40%,#1A1F36 0%,#0B0E1C 60%,#04050A 100%)',
 build(){svgAdd('SCR',`<g id="SCR-dev">${DEV.map(screenSVG).join('')}</g><g id="SCR-big">${maskHead('SCRm')}</g>`);
  tx('SCR','SCR-h','Миллиарды экранов —|*в* *одну* *секунду*',{x:960,y:420,size:104,center:true,z:5});
  LANGS.forEach(([s,x,y],i)=>el('SCR','SCR-l'+i,'bub',s,`left:${x}px;top:${y}px`));
  hit('sc_mask',12);flash('sc_mask',.3);},
 r(t){const off=T('sc')+.3;DEV.forEach(([id,x,y,w,h],i)=>{const to=off+i*.13,tm=T('sc_mask')+i*.07;
   $(id+'-blk').setAttribute('opacity',P(t,to,.06,Ease.lin).toFixed(3));$(id+'-ln').setAttribute('opacity',bell(t,to-.02,to+.03,to+.16).toFixed(3));
   $(id+'-ln').setAttribute('transform',`translate(${x+w/2} ${y+h/2}) scale(${lerp(1,.02,P(t,to,.18,Ease.inCubic)).toFixed(3)} 1) translate(${-(x+w/2)} ${-(y+h/2)})`);
   const mp=P(t,tm,.35,Ease.outBack),ms=Math.min(w,h)/230;maskSet(id+'-m',{x:x+w/2,y:y+h/2,s:Math.max(.001,mp*ms),o:t>tm?1:0,slit:P(t,tm+.25,.15),t});});
  const hb=$('SCR-h');slam(hb,t,T('sc_bil'),T('sc_mask')-.1,{st:.07,sc:1.5});
  const z=P(t,T('sc_voice'),.8,Ease.inCubic),tvx=1300,tvy=290,S0=lerp(1,4.2,z);
  $('SCR-dev').setAttribute('transform',z<=0?'':`translate(${((960-tvx)*z).toFixed(1)} ${((540-tvy)*z).toFixed(1)}) translate(${tvx} ${tvy}) scale(${S0.toFixed(4)}) translate(${-tvx} ${-tvy})`);
  $('SCR-dev').setAttribute('opacity',(1-P(t,T('sc_voice')+.65,.2)).toFixed(3));
  maskSet('SCRm',{x:960,y:520,s:lerp(3.2,3.5,P(t,T('sc_voice')+.6,4)),o:P(t,T('sc_voice')+.6,.5),slit:1,t});
  LANGS.forEach((l,i)=>pop($('SCR-l'+i),t,T('sc_lang')+.15+i*.28,1e9,{dy:30}));}});

// ---------------- 10. РЕЧЬ РЕГЕНТА ----------------
const RSUB=[['rg','Я не пришёл воевать.'],['rg_weap','Ваше оружие уже у меня.'],['rg_deal','Я пришёл предложить сделку.'],['rg_3','Я дам вам три вещи.'],['rg_food','Первое — еду.'],['rg_food2','Ни один человек на Земле больше не ляжет спать голодным.'],['rg_health','Второе — здоровье.'],['rg_cancer','Рак исчезнет. Как и другие ваши болезни.'],['rg_energy','Третье — энергию.'],['rg_clean','Чистую. Бесплатную. Бесконечную.'],['rg_free','Вы называете свободой право голодать,'],['rg_free2','право болеть и право убивать друг друга.'],['rg_offer','Я предлагаю вам другое право. Право жить.'],['rg_earth','Взамен мне нужна ваша Земля.'],['rg_pres','Ни президентов. Ни парламентов. Ни границ.'],['rg_law','Один закон. Мой.'],['rg_72','У вас семьдесят два часа.'],['rg_q','Потом я задам вопрос. Один раз.']];
const GIFTS=[['rg_food','Еда','для всех','#F2B640','M-20 30 C-20 -10 -10 -30 0 -40 C10 -30 20 -10 20 30Z M-10 0 L-26 -14 M10 0 L26 -14 M-10 16 L-28 4 M10 16 L28 4'],['rg_health','Здоровье','рак исчезнет','#FF4D5E','M0 34 C-40 6 -40 -30 -18 -34 C-6 -36 0 -26 0 -20 C0 -26 6 -36 18 -34 C40 -30 40 6 0 34Z'],['rg_energy','Энергия','бесплатно, без конца','#4FC0FF','M6 -40 L-22 6 L0 6 L-8 40 L22 -8 L0 -8Z']];
defScene({id:'RG',k:'rg',inT:'zoom',outT:'whip',lead:.5,bg:'radial-gradient(circle at 50% 40%,#2B2440 0%,#110E1E 55%,#05040A 100%)',
 build(){let g=`<circle cx="960" cy="420" r="520" fill="url(#gGoldGlow)" opacity=".22"/><g id="RG-glb" transform="translate(960 980)">${globeSVG('RGg',230)}</g>${regent('rgR')}`;svgAdd('RG',g);
  el('RG','RG-scan','abs','','left:0;top:0;width:1920px;height:1080px;background:repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 2px,transparent 2px 6px);pointer-events:none');
  GIFTS.forEach(([k,a,b,c,d],i)=>el('RG','RG-gf'+i,'card',`<svg width="110" height="110" viewBox="-55 -55 110 110" style="position:absolute;left:24px;top:22px"><circle r="52" fill="${c}" opacity=".18"/><path d="${d}" fill="${c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/></svg><div class="h wt" style="left:150px;top:34px;font-size:56px">${a}</div><div style="position:absolute;left:152px;top:96px;font-weight:800;font-size:28px;color:#C9D2F2;white-space:nowrap">${b}</div>`,`left:1180px;top:${200+i*200}px;width:560px;height:160px`));
  ['Президенты','Парламенты','Границы'].forEach((w,i)=>el('RG','RG-x'+i,'pillD',`<span class="dot" style="background:#FF4D5E"></span><s>${w}</s>`,`left:${[140,1440,790][i]}px;top:${[250,250,120][i]}px`));
  tx('RG','RG-law','ОДИН *ЗАКОН.*',{x:960,y:110,size:150,center:true});tx('RG','RG-mine','*МОЙ.*',{x:960,y:270,size:220,center:true,g:'gr'});
  el('RG','RG-c','h ctr num','<span class="gold" id="RG-cn">72:00:00</span>','left:960px;top:620px;font-size:250px');
  RSUB.forEach(([k,s],i)=>el('RG','RG-s'+i,'subt',s,''));
  hit('rg_mine',16);flash('rg_mine',.35);hit('rg_72',14);},
 r(t){const g0=T('rg_food')-.2,gOut=T('rg_free')-.1,shift=P(t,g0,.6,Ease.inOutCubic)*(1-P(t,gOut,.6,Ease.inOutCubic));
  const close=P(t,T('rg_free'),6,Ease.inOutCubic),cl=P(t,T('rg_72')-.2,.5);
  regentSet('rgR',{x:lerp(960,560,shift),y:lerp(500,520,close)-cl*120,s:lerp(2.15,2.4,close)*(1-.25*cl),o:P(t,T('rg')-.5,.6)*(1-.55*cl),slit:1,t});
  GIFTS.forEach(([k],i)=>pop($('RG-gf'+i),t,T(k),gOut,{dx:60,dy:0}));
  const gp=P(t,T('rg_earth'),1,Ease.outCubic),go=P(t,T('rg_law')-.1,.5);S($('RG-glb'),{x:960,y:lerp(1300,940,gp),s:1,o:gp*(1-go)});
  if(gp>0&&go<1)globeSet('RGg',230,t*18,{size:3.2});
  ['rg_pres','rg_parl','rg_bord'].forEach((k,i)=>pop($('RG-x'+i),t,T(k),T('rg_law')-.1,{dy:30}));
  slam($('RG-law'),t,T('rg_law'),T('rg_72')-.2,{sc:1.8,st:.1});slam($('RG-mine'),t,T('rg_mine'),T('rg_72')-.2,{sc:2.2});
  const c=$('RG-c'),cp=P(t,T('rg_72'),.4,Ease.outBack);c.style.opacity=clamp((t-T('rg_72'))*5).toFixed(3);c.style.transform=`scale(${lerp(1.8,1,cp).toFixed(4)})`;
  $('RG-cn').textContent=fmtHMS(72*3600-Math.max(0,Math.floor(t-T('rg_q'))));
  RSUB.forEach(([k],i)=>{const a=T(k),b=i<RSUB.length-1?T(RSUB[i+1][0]):T('rg_end');const e=$('RG-s'+i);const o=clamp((t-a+.05)*8)*(1-clamp((t-b+.05)*10));e.style.opacity=o.toFixed(3);e.style.visibility=o>0?'visible':'hidden';});}});
