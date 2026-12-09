// =====================================================================
// Сцены 3: раскол → нефть → золотая карта → поворот → выборы → споры → архив → «нет» → утечка → минута → вопрос → ответ → финал
// =====================================================================
function euroDots(){const out=[];for(let la=62;la>35;la-=.8)for(let lo=-12;lo<36;lo+=.8*1.3){if(LAND.some(q=>inPoly(lo,la,q))&&!HOLES.some(q=>inPoly(lo,la,q)))out.push([lo,la]);}return out;}
const ex=lo=>980+(lo+12)*19.2, ey=la=>120+(62-la)*31;

// ---------------- 20. РАСКОЛ ----------------
const CITIES=[[2.3,48.9],[13.4,52.5],[-3.7,40.4],[12.5,41.9],[4.9,52.4],[21,52.2],[16.4,48.2],[-0.1,51.5]];
defScene({id:'SP',k:'sp',inT:'whip',outT:'whip',bg:'linear-gradient(90deg,#2A1830 0%,#2A1830 50%,#0E1433 50%,#0E1433 100%)',
 build(){let g=`<rect x="0" y="0" width="960" height="1080" fill="url(#gWarm)" opacity=".12"/>`+crowd('SPc',11,40,920,820,{s:1.3,signs:[['ЗЕМЛЯ НЕ','ПРОДАЁТСЯ'],['НЕТ','СДЕЛКЕ'],['МЫ НЕ','ПРОДАЁМСЯ']],seedv:8});
  g+=crowd('SPc2',9,20,940,1000,{s:1.5,seedv:12});
  g+=`<g id="SP-eu">${euroDots().map(([lo,la])=>`<circle cx="${ex(lo).toFixed(0)}" cy="${ey(la).toFixed(0)}" r="4.2" fill="#3A4783"/>`).join('')}`;
  CITIES.forEach(([lo,la],i)=>g+=`<path id="SPj${i}" d="M${ex(lo).toFixed(0)} ${ey(la).toFixed(0)} Q${((ex(lo)+ex(8))/2+30).toFixed(0)} ${((ey(la)+ey(46.5))/2-40).toFixed(0)} ${ex(8).toFixed(0)} ${ey(46.5).toFixed(0)}" pathLength="1" stroke="#FF4D5E" stroke-width="8" stroke-linecap="round" fill="none" stroke-dasharray=".04 .02" opacity=".9"/>`);
  g+=`<circle cx="${ex(8)}" cy="${ey(46.5)}" r="16" fill="url(#gCoin)"/></g>`;
  g+=`<rect id="SP-dim" x="-80" y="-80" width="2080" height="1240" fill="#000" opacity="0"/><g id="SP-ph" transform="translate(960 540)">${phoneSVG('SPp',420,760,'<rect x="-210" y="-380" width="420" height="760" fill="#EEF1F7"/>')}</g>`;
  svgAdd('SP',g);tx('SP','SP-h','Мир *раскалывается*|пополам',{x:960,y:40,size:84,center:true,g:'gr'});
  el('SP','SP-c','card','<div class="num" style="position:absolute;left:28px;top:20px;font-size:70px">200 км</div><div style="position:absolute;left:30px;top:98px;font-weight:800;font-size:26px;color:#C9D2F2">пробка к Альпам</div>','left:1440px;top:820px;width:380px;height:150px');
  ['Это правда?','Наша дочь в больнице… это правда?','Где записаться?','Это правда??','Правда или фейк?'].forEach((s,i)=>el('SP','SP-b'+i,'bub',s,`left:${790}px;top:${250+i*92}px;font-size:28px`));
  el('SP','SP-me','bub me','Правда.','left:1010px;top:740px;font-size:34px');},
 r(t){crowdSet('SPc',11,t,{amp:10,speed:5,o:P(t,T('sp'),.5)});crowdSet('SPc2',9,t,{amp:6,speed:4.5,o:P(t,T('sp'),.5)});
  slam($('SP-h'),t,T('sp_split'),T('sp_ph')-.2,{st:.08,sc:1.5});$('SP-eu').setAttribute('opacity',P(t,T('sp')+.2,.6).toFixed(3));
  CITIES.forEach((c,i)=>{$('SPj'+i).setAttribute('stroke-dashoffset',(-(t*.25)%.06).toFixed(3));const p=P(t,T('sp_jam')+i*.15,1.6,Ease.inOutCubic);$('SPj'+i).setAttribute('opacity',(p*.9).toFixed(3));$('SPj'+i).setAttribute('stroke-dasharray',`${(p*.04).toFixed(3)} .02`);});
  pop($('SP-c'),t,T('sp_jam')+.6,T('sp_ph')-.2,{dy:30});
  const ph=P(t,T('sp_ph')-.2,.5,Ease.outBack);$('SP-dim').setAttribute('opacity',(.55*clamp(ph)).toFixed(3));S($('SP-ph'),{x:960,y:540+(1-ph)*700,s:1,o:clamp(ph*3)});
  for(let i=0;i<5;i++)pop($('SP-b'+i),t,T('sp_ph')+.3+i*.18,1e9,{dx:-30,dy:0});pop($('SP-me'),t,T('sp_true')+.3,1e9,{dx:30,dy:0});}});

// ---------------- 21. НЕФТЬ ----------------
defScene({id:'OI',k:'oi',inT:'whip',outT:'whip',bg:'radial-gradient(circle at 40% 40%,#22283E 0%,#0E111C 70%)',
 build(){let g=`<g transform="translate(120 160)"><rect width="980" height="620" rx="30" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.14)" stroke-width="2"/>${[0,1,2,3].map(i=>`<line x1="40" x2="940" y1="${120+i*120}" y2="${120+i*120}" stroke="rgba(255,255,255,.08)" stroke-width="2"/>`).join('')}<polyline id="OI-l" fill="none" stroke="#FF4D5E" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><text x="40" y="70" font-family="Inter Display" font-weight="900" font-size="46" fill="#fff">Нефть, $ за баррель</text></g>`;
  g+=human('rich',{skin:'#F1C9A5',hair:'#C9A27A',hs:'short',shirt:'#22263A',acc:['tie']});
  for(let i=0;i<14;i++)g+=`<g id="OIb${i}"><rect x="-40" y="-20" width="80" height="40" rx="6" fill="#4FD98F"/><rect x="-32" y="-12" width="64" height="24" rx="4" fill="none" stroke="#1E7A4A" stroke-width="3"/><circle r="8" fill="#1E7A4A"/></g>`;
  svgAdd('OI',g);tx('OI','OI-h','*−50%*|за один день',{x:140,y:820,size:100,g:'gr'});
  el('OI','OI-c','card','<div class="num" style="position:absolute;left:28px;top:20px;font-size:70px">−$ сотни млрд</div><div style="position:absolute;left:30px;top:98px;font-weight:800;font-size:26px;color:#C9D2F2">у самых богатых — за утро</div>','left:1180px;top:820px;width:640px;height:150px');hit('oi_oil',10,.8);},
 r(t){const d=P(t,T('oi_oil'),1.6,Ease.inCubic);let pts=[];for(let k=0;k<=40;k++){const x=40+k*22.5,base=230+Math.sin(k*.9)*14,drop=k>24?d*Math.min(1,(k-24)/10)*260:0;pts.push(`${x},${(base+drop).toFixed(1)}`);}
  $('OI-l').setAttribute('points',pts.slice(0,Math.max(2,Math.round(41*P(t,T('oi')+.1,1.2,Ease.lin)))).join(' '));
  slam($('OI-h'),t,T('oi_oil')+.6,1e9,{st:.08,sc:1.7});
  const rp=P(t,T('oi_rich')-.2,.5,Ease.outBack);humanSet('rich',{x:1500,y:430+(1-rp)*500,s:1.1,t,blinkK:1,mouth:t>T('oi_rich')+.3?'Y':'N',brow:t>T('oi_rich')+.3?'S':'N',sweat:t>T('oi_rich')+.3?1:0,aL:t>T('oi_rich')+.3?150:10,aR:t>T('oi_rich')+.3?150:10});
  for(let i=0;i<14;i++){const t0=T('oi_rich')+.3+i*.12,dd=t-t0;S($('OIb'+i),{x:1500+(i%2?1:-1)*(40+dd*(160+i*20)),y:560-dd*(260+i*10)+dd*dd*120,r:dd*200*(i%2?1:-1),s:.9,o:dd>0&&dd<2.5?1-dd/2.5:0});}
  pop($('OI-c'),t,T('oi_rich')+.5,1e9,{dy:30});}});

// ---------------- 22. ЗОЛОТАЯ КАРТА ----------------
let GMD=[];
defScene({id:'GM',k:'gm',inT:'whip',outT:'none',push:false,bg:'radial-gradient(circle at 60% 35%,#1E2550 0%,#0A0E26 60%,#05060E 100%)',
 build(){GMD=dotMap(1.0);seed=77;GMD.forEach(d=>{d.push(rnd());});let g=`<g id="GM-map" transform="translate(360 -60) scale(.82)">${GMD.map((d,i)=>`<circle id="GMd${i}" cx="${d[0].toFixed(1)}" cy="${d[1].toFixed(1)}" r="3.8" fill="#3A4783"/>`).join('')}</g>`;
  g+=`<g id="GM-field"><path d="M-80 860 C400 820 900 840 1100 880 L1100 1160 L-80 1160Z" fill="#B8865A"/>${Array.from({length:12},(_,i)=>`<path d="M${40+i*90} ${900+(i%3)*50} l30 20 l-12 26 l28 18" stroke="#8A5E38" stroke-width="5" fill="none"/>`).join('')}</g>`;
  g+=human('fa',{skin:'#8C5A3C',hair:'#1B1410',hs:'short',shirt:'#E8E0C8'})+`<g id="GM-hat"><ellipse cx="0" cy="0" rx="120" ry="24" fill="#E8C870"/><path d="M-62 0 C-62 -60 62 -60 62 0Z" fill="#E8C870"/><rect x="-62" y="-14" width="124" height="12" fill="#C88A3A"/></g>`;
  svgAdd('GM',g);el('GM','GM-q','quote','«Свобода — это когда<br>твои дети сыты»','left:520px;top:520px;white-space:normal;font-size:50px');
  tx('GM','GM-h','Первые страны говорят *«да»*',{x:114,y:80,size:84});},
 r(t){const y0=T('gm_yes');GMD.forEach((d,i)=>{const lo=(d[0]-180)/4.4-180,la=84-(d[1]-150)/4.4;const w=(la<20&&la>-40&&lo>-20&&lo<160)?.55:.25;const th=y0+.4+d[2]*8/(w*3);
   const gold=t>th&&d[2]<w+P(t,T('gm_gold'),3)*.35;$('GMd'+i).setAttribute('fill',gold?'#F2B640':'#3A4783');});
  slam($('GM-h'),t,y0,1e9,{st:.08,sc:1.5});
  const fp=P(t,T('gm_farm')-.3,.6,Ease.outCubic);$('GM-field').setAttribute('transform',`translate(0 ${((1-fp)*400).toFixed(0)})`);
  humanSet('fa',{x:330,y:700+(1-fp)*500,s:1.0,t,blinkK:2,mouth:'N',brow:'S',look:.3});S($('GM-hat'),{x:330,y:620+(1-fp)*500,s:1,o:fp});
  pop($('GM-q'),t,T('gm_farm')+.4,1e9,{dy:40});}});

// ---------------- 23. ПОВОРОТ ----------------
defScene({id:'TW',k:'tw',inT:'cut',outT:'zoom',push:false,bg:'radial-gradient(circle at 50% 45%,#2A2E3A 0%,#0C0D12 70%)',lead:.05,
 build(){svgAdd('TW',`<g id="TW-frz" opacity=".55" style="filter:grayscale(1)"><g transform="translate(360 -60) scale(.82)">${dotMap(1.6).map(d=>`<circle cx="${d[0].toFixed(0)}" cy="${d[1].toFixed(0)}" r="5" fill="#8C8C8C"/>`).join('')}</g></g>${maskHead('TWm')}`);
  tx('TW','TW-1','Но все ошибались|*в* *одном.*',{x:960,y:330,size:120,center:true,g:'gr'});
  tx('TW','TW-2','Правительства его|*не* *интересовали.*',{x:960,y:330,size:120,center:true});
  tx('TW','TW-3','«Я спрошу|*каждого* *из* *вас»*',{x:960,y:690,size:110,center:true});
  flash('tw',.5);hit('tw_gov',12);hit('rg2',16);flash('rg2',.35);},
 r(t){const f=1-P(t,T('tw_gov')-.2,.6);$('TW-frz').setAttribute('opacity',(.55*f).toFixed(3));$('TW-frz').setAttribute('transform',`translate(960 540) scale(${(1+.04*(t-T('tw'))).toFixed(4)}) translate(-960 -540)`);
  slam($('TW-1'),t,T('tw')+.15,T('tw_gov')-.1,{st:.1,sc:1.8});slam($('TW-2'),t,T('tw_gov'),T('tw_10')+.6,{st:.1,sc:1.8});
  const mp=P(t,T('tw_10')+.4,.8,Ease.outCubic);maskSet('TWm',{x:960,y:lerp(560,360,mp),s:lerp(1.2,2.6,mp),o:mp,slit:P(t,T('rg2')-.3,.3),t});
  slam($('TW-3'),t,T('rg2'),1e9,{st:.1,sc:1.8});}});

// ---------------- 24. ВЫБОРЫ ----------------
defScene({id:'EL',k:'el',inT:'zoom',outT:'whip',bg:'radial-gradient(circle at 50% 50%,#1A2257 0%,#080B1F 65%,#04050D 100%)',
 build(){svgAdd('EL',`<g id="EL-g" transform="translate(1340 560)">${globeSVG('ELg',330,{dot:'#7F95FF'})}</g><g id="EL-head" transform="translate(1340 560)"><circle r="300" fill="#151A33"/><path d="M-140 260 C-140 120 -90 70 0 70 C90 70 140 120 140 260" fill="#1F2647"/><circle cy="-60" r="120" fill="#1F2647"/><text x="0" y="-10" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="190" fill="#F2B640">?</text></g>`);
  ['Не президентов','Не парламенты'].forEach((s,i)=>el('EL','EL-x'+i,'pillD',`<span class="dot" style="background:#FF4D5E"></span><s>${s}</s>`,`left:120px;top:${120+i*96}px`));
  tx('EL','EL-1','Каждого из|*8* *000* *000* *000*',{x:114,y:340,size:100});
  el('EL','EL-yes','h','<span style="display:inline-block;padding:20px 60px;border-radius:40px;background:#F2B640;color:#141722">ДА</span>','left:120px;top:700px;font-size:110px');
  el('EL','EL-no','h','<span style="display:inline-block;padding:20px 60px;border-radius:40px;background:#2F7BFF;color:#fff">НЕТ</span>','left:480px;top:700px;font-size:110px');
  tx('EL','EL-2','Самые большие|*выборы* *в* *истории*',{x:114,y:120,size:100});
  el('EL','EL-c1','card','<div class="num" style="position:absolute;left:30px;top:20px;font-size:76px">8 млрд</div><div style="position:absolute;left:32px;top:102px;font-weight:800;font-size:28px;color:#C9D2F2">избирателей</div>','left:120px;top:440px;width:440px;height:160px');
  el('EL','EL-c2','card','<div class="num" style="position:absolute;left:30px;top:20px;font-size:76px">10:00:00</div><div style="position:absolute;left:32px;top:102px;font-weight:800;font-size:28px;color:#C9D2F2">на агитацию</div>','left:600px;top:440px;width:440px;height:160px');
  hit('el_ans',8);hit('el_big',10);},
 r(t){const hd=P(t,T('el_zero'),.5)*(1-P(t,T('el_maj')-.1,.5));$('EL-head').setAttribute('opacity',hd.toFixed(3));$('EL-g').setAttribute('opacity',(1-hd).toFixed(3));
  if(hd<1)globeSet('ELg',330,t*14,{size:3.4,colorFn:(i)=>t>T('el_ans')&&t<T('el_big')?((i*7919)%2?'#F2B640':'#2F7BFF'):'#7F95FF'});
  const E1=T('el_big')-.15;[0,1].forEach(i=>pop($('EL-x'+i),t,T('el')+i*.6,T('el_each')+.6,{dx:-30,dy:0}));
  slam($('EL-1'),t,T('el_each'),E1,{st:.07,sc:1.5});pop($('EL-yes'),t,T('el_ans'),E1,{dy:40});pop($('EL-no'),t,T('el_ans')+.35,E1,{dy:40});
  slam($('EL-2'),t,T('el_big'),1e9,{st:.08,sc:1.6});pop($('EL-c1'),t,T('el_8'),1e9,{dy:40});pop($('EL-c2'),t,T('el_10'),1e9,{dy:40});}});

// ---------------- 25. СПОРЫ ----------------
defScene({id:'AG',k:'ag',inT:'whip',outT:'zoom',push:false,bg:'linear-gradient(180deg,#22263A 0%,#141725 100%)',
 build(){let g=`<g id="AG-a"><rect x="-80" y="200" width="2080" height="620" rx="40" fill="#3A4258"/>${Array.from({length:6},(_,i)=>`<rect x="${60+i*320}" y="250" width="240" height="180" rx="20" fill="#121A30"/>`).join('')}<rect x="-80" y="760" width="2080" height="80" fill="#2A3044"/>`+crowd('AGc',10,80,1840,700,{s:1.2,seedv:21})+`</g>`;
  g+=`<g id="AG-k" opacity="0"><circle cx="960" cy="60" r="420" fill="url(#gWarm)"/>${human('ka2',AIDANA_H)}${human('ke2',ERLAN)}<rect x="200" y="790" width="1520" height="40" rx="12" fill="#8A5A3A"/><rect x="200" y="830" width="1520" height="300" fill="#6A442C"/></g>`;
  g+=`<g id="AG-s" opacity="0"><rect x="-80" y="-80" width="2080" height="1240" fill="url(#gSepia)"/><g transform="translate(1150 120)"><rect width="560" height="680" fill="#C8A878"/><circle cx="280" cy="300" r="150" fill="#E8C890"/>${Array.from({length:12},(_,i)=>`<path d="M280 300 L${(280+Math.cos(i*Math.PI/6)*260).toFixed(0)} ${(300+Math.sin(i*Math.PI/6)*260).toFixed(0)}" stroke="#E8C890" stroke-width="14"/>`).join('')}<text x="280" y="560" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="58" fill="#7A4A2A">СКОРО ВСЕМ</text><text x="280" y="630" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="58" fill="#7A4A2A">БУДЕТ ХОРОШО</text></g>${human('ey',{skin:'#D9A47A',hair:'#3A2A1E',hs:'short',shirt:'#7A6A5A'})}</g>`;
  g+=`<g id="AG-n" opacity="0" transform="translate(960 560)">${globeSVG('AGg',360,{dot:'#2A3050'})}</g>`;svgAdd('AG',g);
  const B=[['Это шанс!',180,120,'#2F7BFF'],['Это ловушка!',620,140,'#FF4D5E'],['Рак вылечат!',1080,110,'#2F7BFF'],['А свобода?',1500,130,'#FF4D5E'],['Мама, ну согласись!',300,520,'#2F7BFF'],['Ни за что!',1300,520,'#FF4D5E']];
  B.forEach(([s,x,y,c],i)=>el('AG','AG-b'+i,'bub',s,`left:${x}px;top:${y}px;background:${c};color:#fff`));
  el('AG','AG-q1','quote','«Ты же видел этих детей!»','left:180px;top:120px');
  el('AG','AG-q2','quote','«Я видел, чем заканчиваются<br>обещания одного человека»','left:760px;top:100px;white-space:normal;font-size:50px');
  tx('AG','AG-n1','Таких ужинов —|*больше* *миллиарда*',{x:960,y:70,size:96,center:true});},
 r(t){const k1=T('ag_al')-.15,s1=T('ag_born')-.1,k2=T('ag_reply')-.15,n1=T('ag_bn')-.1;
  const A=t<k1,K=(t>=k1&&t<s1)||(t>=k2&&t<n1),SS=t>=s1&&t<k2,N=t>=n1;
  $('AG-a').setAttribute('opacity',A?1:0);$('AG-k').setAttribute('opacity',K?1:0);$('AG-s').setAttribute('opacity',SS?1:0);$('AG-n').setAttribute('opacity',N?P(t,n1,.4):0);
  crowdSet('AGc',10,t,{amp:8,speed:6});
  [0,1,2,3,4,5].forEach(i=>pop($('AG-b'+i),t,(i<4?T('ag'):T('ag_kids'))+(i%4)*.25,k1,{dy:30}));
  const yell=t<s1;humanSet('ka2',{x:620,y:520,s:1.1,t,blinkK:.5,look:.8,mouth:yell?'Y':'S',brow:yell?'A':'S',aR:yell?120+10*Math.sin(t*9):10});
  humanSet('ke2',{x:1300,y:530,s:1.15,t,blinkK:1.7,look:-.8,mouth:t>k2+.2?'N':'F',brow:'S'});
  pop($('AG-q1'),t,T('ag_al')+.6,s1,{dy:30});pop($('AG-q2'),t,T('ag_reply')+.5,n1,{dy:30});
  humanSet('ey',{x:620,y:560,s:1.15,t,blinkK:2,mouth:'H',look:.6});
  if(N)globeSet('AGg',360,t*10,{size:3,colorFn:(i)=>((i*2654435761)>>>0)%3===0?'#FFD98A':'#2A3050'});
  slam($('AG-n1'),t,T('ag_bn'),1e9,{st:.08,sc:1.6});}});

// ---------------- 26. ЖЕНЕВА: АРХИВ ----------------
defScene({id:'LB',k:'lb',inT:'zoom',outT:'cut',push:false,bg:'radial-gradient(circle at 50% 40%,#16203F 0%,#080B18 70%)',
 build(){let g=`<g id="LB-lab"><rect x="300" y="80" width="1320" height="560" rx="24" fill="#0B1020" stroke="#2B3150" stroke-width="8"/><polyline id="LB-w" fill="none" stroke="#7FE3FF" stroke-width="5"/>`;
  for(let i=0;i<11;i++){const a=-Math.PI/2+i*2*Math.PI/11,x=960+Math.cos(a)*230,y=360+Math.sin(a)*220;g+=`<g id="LBe${i}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><circle r="44" fill="#22306E"/><circle r="44" fill="url(#gGlobeShade)"/><path d="M-20 -10 C-6 -20 10 -14 18 -2 C10 6 -8 10 -20 -10Z" fill="#4FD98F"/><g id="LBy${i}" opacity="0"><rect x="-34" y="18" width="68" height="34" rx="10" fill="#F2B640"/><text x="0" y="45" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="26" fill="#141722">ДА</text></g></g>`;}
  g+=`<text id="LB-tag" x="960" y="380" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="90" fill="#7FE3FF" opacity="0">АРХИВ</text>`;
  g+=human('li',{skin:'#F1C9A5',hair:'#8A4A2A',hs:'pony',shirt:'#3A4A7A',acc:['coat','glasses']})+`</g>`;
  g+=`<g id="LB-ut" opacity="0"><rect x="-80" y="-80" width="2080" height="1240" fill="#BFE6FF"/><circle cx="1500" cy="200" r="90" fill="#FFF4C8"/><path d="M-80 760 C400 640 900 700 1300 660 C1600 630 1800 680 2000 700 L2000 1160 L-80 1160Z" fill="url(#gGreen)"/>`;
  seed=91;for(let i=0;i<9;i++){const x=200+i*190,h=180+rnd()*260;g+=`<rect x="${x}" y="${720-h}" width="90" height="${h}" rx="40" fill="#F4F8FF"/><circle cx="${x+45}" cy="${720-h}" r="60" fill="#5BBF7A"/>`;}
  g+=crowd('LBc',9,160,1760,900,{s:.9,cols:['#2F7BFF','#FF4F8B','#10B86B','#F2B640'],seedv:5})+`</g>`;svgAdd('LB',g);
  tx('LB','LB-h','В нём *11* *других* *Земель*',{x:960,y:700,size:96,center:true});
  tx('LB','LB-h2','И все *сказали* *«да»*',{x:960,y:700,size:96,center:true});
  el('LB','LB-c1','pillD','<span class="dot" style="background:#10B86B"></span>ни голода · ни войн · ни рака','left:120px;top:90px;color:#141722;background:rgba(255,255,255,.85);border-color:#fff');
  el('LB','LB-c2','pillD','<span class="dot" style="background:#F2B640"></span>живут по 120 лет','left:120px;top:190px;color:#141722;background:rgba(255,255,255,.85);border-color:#fff');
  hit('lb_yes',10);flash('lb_after',.3);},
 r(t){const ut=t>T('lb_after')-.1;$('LB-lab').setAttribute('opacity',ut?0:1);$('LB-ut').setAttribute('opacity',ut?P(t,T('lb_after')-.1,.4):0);
  let pts=[];for(let k=0;k<=130;k++){const x=330+k*10;pts.push(`${x},${(360+Math.sin(k*.3+t*6)*60*Math.sin(k*.05)*(1-P(t,T('lb_arch'),.5))).toFixed(1)}`);}$('LB-w').setAttribute('points',pts.join(' '));
  $('LB-tag').setAttribute('opacity',(P(t,T('lb_arch'),.3)*(1-P(t,T('lb_11')-.1,.3))).toFixed(2));
  for(let i=0;i<11;i++){const a=P(t,T('lb_11')+i*.08,.4,Ease.outBack);$('LBe'+i).setAttribute('opacity',a.toFixed(2));$('LBy'+i).setAttribute('opacity',P(t,T('lb_yes')+i*.07,.15).toFixed(2));}
  humanSet('li',{x:1640,y:760,s:.9,t,blinkK:1,look:-.8,mouth:t>T('lb_yes')?'O':'N',brow:t>T('lb_yes')?'S':'N'});
  slam($('LB-h'),t,T('lb_11'),T('lb_yes')-.1,{st:.08,sc:1.5});slam($('LB-h2'),t,T('lb_yes'),T('lb_after')-.15,{st:.08,sc:1.5});
  crowdSet('LBc',9,t,{amp:12,speed:5});pop($('LB-c1'),t,T('lb_utop'),1e9,{dx:-30,dy:0});pop($('LB-c2'),t,T('lb_120'),1e9,{dx:-30,dy:0});}});

// ---------------- 27. СЛОВА «НЕТ» БОЛЬШЕ НЕТ ----------------
defScene({id:'NO',k:'no',inT:'cut',outT:'whip',bg:'radial-gradient(circle at 40% 40%,#1A2240 0%,#070912 70%)',
 build(){svgAdd('NO',`${human('li2',{skin:'#E6D2C8',hair:'#8A4A2A',hs:'pony',shirt:'#3A4A7A',acc:['coat','glasses']})}<g transform="translate(1100 150)"><rect width="700" height="780" rx="18" fill="#F4EEDC"/><rect x="40" y="40" width="620" height="6" fill="#C8B890"/>${['ДА — согласие','МИР — покой','НАДЕЖДА — ожидание','НЕБО — простор'].map((w,i)=>`<text x="60" y="${150+i*120}" font-family="Inter Display" font-weight="800" font-size="44" fill="#3A3020">${w}</text>`).join('')}<g id="NO-w"><text x="60" y="${150+4*120}" font-family="Inter Display" font-weight="900" font-size="60" fill="#C8323B">НЕТ — …</text></g></g>`);
  el('NO','NO-c','pillD','<span class="dot" style="background:#FF4D5E"></span>100 лет — ни одного «нет»','left:120px;top:100px');
  tx('NO','NO-h','В их языках|*нет* такого слова',{x:114,y:760,size:96,g:'gb'});},
 r(t){const fz=P(t,T('no_word'),1.6,Ease.inOutCubic);humanSet('li2',{x:520,y:520,s:1.4,t,blinkK:2,mouth:t>T('no_100')?'O':'N',brow:'S',look:.7,sweat:t>T('no_one')?1:0});
  $('NO-w').setAttribute('opacity',(1-fz).toFixed(3));$('NO-w').setAttribute('transform',`translate(${(40*fz).toFixed(1)} ${(-30*fz).toFixed(1)})`);
  pop($('NO-c'),t,T('no_100'),1e9,{dy:30});slam($('NO-h'),t,T('no_word'),1e9,{st:.1,sc:1.5});}});

// ---------------- 28. УТЕЧКА ----------------
defScene({id:'LK',k:'lk',inT:'whip',outT:'whip',bg:'radial-gradient(circle at 50% 40%,#1A2240 0%,#070912 70%)',
 build(){svgAdd('LK',`<g transform="translate(960 470)"><rect x="-460" y="-280" width="920" height="560" rx="24" fill="#151927"/><rect x="-430" y="-250" width="860" height="500" rx="10" fill="#EEF1F7"/><text x="-380" y="-160" font-family="Inter Display" font-weight="900" font-size="50" fill="#141722">archive_11_earths.zip</text><g id="LK-btn"><rect x="-200" y="20" width="400" height="110" rx="55" fill="#2F7BFF"/><text x="0" y="92" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="48" fill="#fff">Опубликовать</text></g><path id="LK-cur" d="M0 0 L0 60 L16 46 L28 72 L38 66 L26 42 L46 42Z" fill="#141722" stroke="#fff" stroke-width="3"/></g>`);
  el('LK','LK-c','card','<div class="num" id="LK-n" style="position:absolute;left:30px;top:20px;font-size:76px">0</div><div style="position:absolute;left:32px;top:102px;font-weight:800;font-size:28px;color:#C9D2F2">открыли архив</div>','left:120px;top:820px;width:720px;height:160px');
  el('LK','LK-a','quote','Рай?','left:960px;top:820px;background:#E9FBEF;color:#10B86B');el('LK','LK-b','quote','Предупреждение?','left:1220px;top:820px;background:#FFE9EC;color:#C8323B');hit('lk',8,.9);},
 r(t){const c=T('lk')+.9,cp=P(t,T('lk')+.1,.8,Ease.inOutCubic);S($('LK-cur'),{x:lerp(300,40,cp),y:lerp(200,70,cp)});S($('LK-btn'),{s:1-.08*bell(t,c-.05,c,c+.2)});
  pop($('LK-c'),t,T('lk_open'),1e9,{dy:30});$('LK-n').textContent=fmt(Math.round(1.5e9*P(t,T('lk_open')+.2,2.2,Ease.inOutCubic)));
  pop($('LK-a'),t,T('lk_par'),1e9,{dy:30});pop($('LK-b'),t,T('lk_warn'),1e9,{dy:30});}});

// ---------------- 29. ПОСЛЕДНЯЯ МИНУТА ----------------
const CNT=['c10','c9','c8','c7','c6','c5','c4','c3','c2','c1'];
defScene({id:'FM',k:'fm',inT:'whip',outT:'none',push:false,bg:'radial-gradient(circle at 50% 45%,#1A1F36 0%,#07080F 70%)',
 build(){let g=`<g id="FM-err">${[0,1,2,3].map(i=>`<g transform="translate(${260+i*120} ${180+i*90})"><rect width="760" height="380" rx="18" fill="#EEF1F7" stroke="#C9CEDF" stroke-width="3"/><rect width="760" height="52" rx="18" fill="#D5DAE6"/><circle cx="30" cy="26" r="9" fill="#FF5F57"/><circle cx="58" cy="26" r="9" fill="#FEBC2E"/><circle cx="86" cy="26" r="9" fill="#28C840"/><text x="380" y="210" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="80" fill="#C8323B">503</text><text x="380" y="280" text-anchor="middle" font-family="Inter Display" font-weight="800" font-size="34" fill="#5B6274">сервер перегружен</text></g>`).join('')}</g>`;
  g+=`<g id="FM-poll" transform="translate(1180 300)"><rect width="640" height="90" rx="45" fill="#2F7BFF"/><rect id="FM-py" width="320" height="90" rx="45" fill="#F2B640"/><text x="40" y="62" font-family="Inter Display" font-weight="900" font-size="44" fill="#141722" id="FM-pyt">ДА 50%</text><text x="600" y="62" text-anchor="end" font-family="Inter Display" font-weight="900" font-size="44" fill="#fff" id="FM-pnt">НЕТ 50%</text></g>`;
  g+=`<g id="FM-city" opacity="0">${nightCity('FM')}<g transform="translate(1380 160)"><rect width="440" height="200" rx="16" fill="#0B0F1E" stroke="#2B3150" stroke-width="6"/><text x="220" y="90" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="40" fill="#FF4D5E">ТОРГИ</text><text x="220" y="150" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="40" fill="#FF4D5E">ОСТАНОВЛЕНЫ</text></g></g>`;
  g+=`<g id="FM-sofa" opacity="0"><rect x="-80" y="-80" width="2080" height="1240" fill="#141522"/><circle cx="960" cy="200" r="520" fill="url(#gWarm)" opacity=".35"/><rect x="420" y="640" width="1080" height="260" rx="60" fill="#5A3A4A"/><rect x="380" y="560" width="1160" height="140" rx="60" fill="#6A4858"/>${human('fa1',AIDANA_H)}${human('fe1',ERLAN)}<circle id="FM-hands" cx="960" cy="760" r="34" fill="#E2B48C"/></g>`;
  svgAdd('FM',g);pillD('FM','FM-pl','все рейсы отменены','#FF4D5E',120,560);el('FM','FM-c','h ctr num','<span class="gold" id="FM-cn">00:01:00</span>','left:960px;top:90px;font-size:150px');
  tx('FM','FM-h','8 млрд человек|*молчат*',{x:114,y:760,size:96});
  el('FM','FM-big','h ctr num','<span class="gold" id="FM-bn">10</span>','left:960px;top:200px;font-size:520px;z-index:6');
  CNT.forEach(k=>hit(k,10));},
 r(t){const ci=T('fm_min')-.1,sf=T('fm_hand')-.15,c10=T('c10')-.1;
  $('FM-err').setAttribute('opacity',(P(t,T('fm')+.1,.3)*(1-P(t,ci,.3))).toFixed(3));$('FM-poll').setAttribute('opacity',(P(t,T('fm_poll'),.3)*(1-P(t,ci,.3))).toFixed(3));
  const sw=.5+.012*Math.sin(t*7)+.006*Math.sin(t*13);$('FM-py').setAttribute('width',(640*sw).toFixed(1));
  $('FM-city').setAttribute('opacity',(P(t,T('fm_str')-.1,.4)*(1-P(t,sf,.3))).toFixed(3));$('FM-sofa').setAttribute('opacity',P(t,sf,.4).toFixed(3));
  const dark=P(t,c10,1.5);humanSet('fa1',{x:780,y:470,s:.95,t,blinkK:.5,closed:t>T('c3')?1:0,look:.5,brow:'S',aR:30});humanSet('fe1',{x:1140,y:470,s:1,t,blinkK:1.7,closed:t>T('c2')?1:0,look:-.5,brow:'S',aL:30});
  $('FM-sofa').setAttribute('filter','');$('FM-sofa').style.opacity=(P(t,sf,.4)*(1-.65*dark)).toFixed(3);
  const c=$('FM-c');c.style.opacity=(clamp((t-ci)*4)*(1-P(t,c10-.2,.3))).toFixed(3);$('FM-cn').textContent=fmtHMS(60-Math.max(0,Math.floor(t-ci)));
  slam($('FM-h'),t,T('fm_sil'),T('fm_hand')-.15,{st:.08,sc:1.5});pop($('FM-pl'),t,T('fm_pl'),T('fm_hand')-.15,{dx:-30,dy:0});
  let cur=-1;CNT.forEach((k,i)=>{if(t>=T(k)-.05)cur=i;});const b=$('FM-big');
  if(cur<0){b.style.opacity=0;}else{const tk=T(CNT[cur])-.05,pp=P(t,tk,.25,Ease.outBack);b.style.opacity=(clamp((t-tk)*8)).toFixed(3);b.style.transform=`scale(${lerp(1.6,1,pp).toFixed(3)})`;$('FM-bn').textContent=String(10-cur);}}});

// ---------------- 30. ВОПРОС ----------------
defScene({id:'Q',k:'rg3',inT:'cut',outT:'none',push:false,lead:1.2,bg:'#000',
 build(){svgAdd('Q',`<ellipse id="Q-gl" cx="960" cy="420" rx="420" ry="90" fill="url(#gSlitGlow)" opacity="0"/><rect id="Q-sl" x="760" y="408" width="400" height="24" rx="12" fill="#E9FDFF" opacity="0"/>`);
  tx('Q','Q-h','Да или нет?',{x:960,y:640,size:130,center:true});},
 r(t){const a=P(t,T('rg3')-.8,.8);$('Q-sl').setAttribute('opacity',a.toFixed(3));$('Q-gl').setAttribute('opacity',(a*(.7+.3*Math.sin(t*6))).toFixed(3));
  slam($('Q-h'),t,T('rg3')+.1,1e9,{st:.2,sc:1.3});}});

// ---------------- 31. ОТВЕТ ----------------
defScene({id:'AN',k:'an',inT:'cut',outT:'none',push:false,bg:'radial-gradient(circle at 50% 45%,#141522 0%,#05060A 80%)',
 build(){svgAdd('AN',`<g id="AN-s">${human('fa2',AIDANA_H)}${human('fe2',ERLAN)}</g><g id="AN-g" transform="translate(960 470)">${globeSVG('ANg',300,{dot:'#5A6BB0'})}</g>`);
  el('AN','AN-p','card','<div class="num" id="AN-y" style="position:absolute;left:34px;top:24px;font-size:64px;color:#F2B640">ДА 50,0%</div><div class="num" id="AN-n" style="position:absolute;left:420px;top:24px;font-size:64px;color:#7FA8FF">НЕТ 50,0%</div>','left:520px;top:850px;width:880px;height:120px');
  el('AN','AN-num','h ctr num','<span class="gold" id="AN-nt">53,8%</span>','left:960px;top:330px;font-size:300px');el('AN','AN-blk','abs','','left:0;top:0;width:1920px;height:1080px;background:#000;opacity:0');},
 r(t){const c=T('an_cnt'),n=T('an_num'),bl=T('fn')-.25;
  const s=1-P(t,c-.2,.5);$('AN-s').setAttribute('opacity',s.toFixed(3));humanSet('fa2',{x:760,y:470,s:.95,t,closed:t<T('an_dad')?1:0,blinkK:.5,look:.4});humanSet('fe2',{x:1160,y:470,s:1,t,closed:1,blinkK:1.7});
  const g=P(t,c-.1,.5)*(1-P(t,n+1.2,.4));$('AN-g').setAttribute('opacity',g.toFixed(3));
  if(g>0)globeSet('ANg',300,t*20,{size:3.4,colorFn:(i)=>Math.sin(i*12.9898+Math.floor(t*12)*78.233)>0?'#F2B640':'#2F7BFF'});
  pop($('AN-p'),t,c+.2,n+1.2,{dy:30});const v=50+(Math.sin(t*9)*1.6+Math.sin(t*23)*.7)*(1-P(t,n,.6));$('AN-y').textContent='ДА '+v.toFixed(1).replace('.',',')+'%';$('AN-n').textContent='НЕТ '+(100-v).toFixed(1).replace('.',',')+'%';
  const e=$('AN-num'),np=P(t,n+.9,.4,Ease.outBack);e.style.opacity=clamp((t-n-.9)*4).toFixed(3);e.style.transform=`scale(${lerp(1.6,1,np).toFixed(3)})`;e.style.filter=`blur(${(17+4*Math.sin(t*5)).toFixed(1)}px)`;const fr=Math.floor(t*10);$('AN-nt').textContent=(40+(fr*37)%20)+','+((fr*7)%10)+'%';
  $('AN-blk').style.opacity=P(t,bl-.15,.12).toFixed(3);}});

// ---------------- 32. ФИНАЛ ----------------
defScene({id:'FN',k:'fn',inT:'cut',outT:'none',push:false,lead:.3,bg:'radial-gradient(circle at 50% 38%,#1B2257 0%,#090C22 60%,#04050D 100%)',
 build(){svgAdd('FN',`${maskHead('FNm')}`);
  tx('FN','FN-1','Он предложил *вылечить* *рак.*',{x:960,y:120,size:90,center:true,g:'gg'});tx('FN','FN-2','Взамен — *Землю.*',{x:960,y:230,size:130,center:true});
  tx('FN','FN-3','*8* *млрд* ответили…',{x:960,y:420,size:96,center:true});
  tx('FN','FN-4','*ЧАСТЬ* *2*',{x:960,y:560,size:200,center:true,g:'gs'});tx('FN','FN-5','скоро на канале',{x:960,y:780,size:60,center:true});
  tx('FN','FN-6','А ты бы *согласился?*',{x:960,y:130,size:110,center:true});
  el('FN','FN-yes','h','<span style="display:inline-block;padding:20px 70px;border-radius:40px;background:#F2B640;color:#141722">ДА</span>','left:600px;top:380px;font-size:120px');
  el('FN','FN-no','h','<span style="display:inline-block;padding:20px 70px;border-radius:40px;background:#2F7BFF;color:#fff">НЕТ</span>','left:1000px;top:380px;font-size:120px');
  tx('FN','FN-7','Напиши в *комментариях.* Честно.',{x:960,y:650,size:70,center:true});},
 r(t){const y=T('fn_you')-.1,w=T('fn_wh');
  slam($('FN-1'),t,T('fn'),y,{st:.08,sc:1.5});slam($('FN-2'),t,T('fn')+1.6,y,{st:.1,sc:1.8});slam($('FN-3'),t,T('fn_8'),y,{st:.08,sc:1.5});
  slam($('FN-4'),t,T('fn_p2'),y,{sc:2});slam($('FN-5'),t,T('fn_p2')+.6,y,{st:.06,sc:1.4});
  slam($('FN-6'),t,T('fn_q'),w-.1,{st:.08,sc:1.6});pop($('FN-yes'),t,T('fn_yn'),w-.1,{dy:40});pop($('FN-no'),t,T('fn_yn')+.25,w-.1,{dy:40});slam($('FN-7'),t,T('fn_yn')+.8,w-.1,{st:.06,sc:1.4});
  const m=P(t,w-.2,1.2,Ease.outCubic);maskSet('FNm',{x:960,y:540,s:lerp(1.5,4.2,m),o:m,slit:P(t,w+.6,.4),t});}});
