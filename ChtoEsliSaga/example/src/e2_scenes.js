// =====================================================================
// Сцены 10–19: лучший год, гул, парламент, детсад, архив, свободные,
// кухня, месяц до вопроса, видео Айданы, миллиарды споров
// =====================================================================
function bubble(sid,id,text,{me=false,x=0,y=0}={}){return el(sid,id,'bub'+(me?' me':''),text,`left:${x}px;top:${y}px`);}

// ---------------- 10. ЭТО РАБОТАЕТ ----------------
let BY_ST=null;
defScene({id:'BY',k:'by',inT:'whip',outT:'whip',push:false,bg:'#B9D3EA',
 build(){BY_ST=Wstreet('BYs',{seedv:57});svgAdd('BY',`${BY_ST.svg}<rect x="0" y="0" width="1920" height="1080" fill="#0A0E24" opacity=".25"/>
   <g id="BY-fg">${human('bya',{skin:'#E9B98F',hair:'#2B1B12',hs:'short',shirt:'#2B2F3A'})}${human('byb',{skin:'#C98F65',hair:'#1C1C24',hs:'short',shirt:'#8A3A3A'})}<circle id="BY-sh" cx="1010" cy="480" r="60" fill="none" stroke="#F2B640" stroke-width="6"/></g>
   <g id="BY-gun" transform="translate(1500 360)"><path d="M-120 -30 L80 -30 L80 0 L-40 0 L-60 70 L-110 70 L-90 0 L-120 0Z" fill="#2A2E38"/><rect x="80" y="-24" width="70" height="16" fill="#2A2E38"/><path d="M-20 0 Q-10 30 -40 30" stroke="#2A2E38" stroke-width="8" fill="none"/></g>`);
  el('BY','BY-scrim','scrim','','opacity:.9');tx('BY','BY-h','И это *работает.*',{x:114,y:120,size:100});
  el('BY','BY-click','h','<span style="font-size:70px;color:#fff">щёлк…</span>','left:1430px;top:470px');
  el('BY','BY-c','card','<div class="num" id="BY-cn" style="position:absolute;left:34px;top:22px;font-size:80px;color:#10B86B">0</div><div style="position:absolute;left:36px;top:112px;font-weight:800;font-size:28px;color:#C9D2F2;white-space:nowrap">убийств на Земле за месяц</div>','left:120px;top:260px;width:520px;height:170px');
  hit('by_fist',8);},
 r(t){const fs=T('by_fist');WstreetSet(BY_ST,t,{pan:lerp(0,120,clamp((t-T('by'))/10)),disk:1});
  const lunge=P(t,fs-.6,.5,Ease.outCubic);humanSet('bya',{x:700+80*lunge,y:470,s:1,t,brow:'A',mouth:'S',aR:lerp(20,95,lunge),blinkK:.2});humanSet('byb',{x:1220,y:470,s:1,t,brow:'S',mouth:'O',closed:t>fs-.1?1:0,aL:40,blinkK:1});
  const sh=t>fs?P(t,fs,.4):0;$('BY-sh').setAttribute('opacity',(sh*(.6+.4*Math.sin(t*14))).toFixed(3));$('BY-sh').setAttribute('r',f1(50+20*Math.sin(t*9)));
  $('BY-fg').setAttribute('opacity',(1-P(t,T('by_month')-.2,.3)).toFixed(3));
  const g=P(t,T('by_gun'),.3)*(1-P(t,fs-.1,.25));$('BY-gun').setAttribute('opacity',g.toFixed(3));$('BY-gun').setAttribute('transform',`translate(1500 360) rotate(${(-8*bell(t,T('by_gun')+.4,T('by_gun')+.5,T('by_gun')+.8)).toFixed(1)})`);
  $('BY-click').style.opacity=(clamp((t-T('by_gun')-.45)*6)*(1-P(t,fs-.1,.25))).toFixed(3);
  slam($('BY-h'),t,T('by')+.05,T('by_month')-.2,{st:.08,sc:1.6});pop($('BY-c'),t,T('by_month'),1e9,{dx:-40,dy:0});}});

// ---------------- 11. ГРАНИЦЫ, ТЮРЬМЫ, ЛУЧШИЙ ГОД ----------------
defScene({id:'BD',k:'by_army',inT:'whip',outT:'cut',push:false,bg:'#B9D3EA',
 build(){seed=63;let g=`<rect x="0" y="0" width="1920" height="1080" fill="url(#gSkyM)"/>${Wmtn({ktobe:false})}<rect x="0" y="700" width="1920" height="380" fill="#8E8A7A"/><path d="M0 860 L1920 860 L1920 1000 L0 1000Z" fill="url(#gRoad)"/>${[...Array(16)].map((_,k)=>`<rect x="${k*130}" y="926" width="70" height="6" fill="#E9E4D6"/>`).join('')}`;
  g+=`<g transform="translate(900 860)"><rect x="-80" y="-200" width="160" height="200" fill="#E9E2D2"/><rect x="-60" y="-170" width="120" height="70" fill="url(#gGlass)"/><rect x="-90" y="-220" width="180" height="26" fill="#2F5D9E"/><text x="0" y="-200" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="18" fill="#fff">ШЕКАРА · ГРАНИЦА</text>
    <rect x="90" y="-60" width="24" height="60" fill="#C8323B"/><g id="BD-arm" transform="translate(102 -50)"><rect x="0" y="-8" width="520" height="16" fill="#fff"/>${[...Array(7)].map((_,k)=>`<rect x="${k*76}" y="-8" width="38" height="16" fill="#C8323B"/>`).join('')}</g></g>`;
  const cs=[];for(let k=0;k<5;k++){const c=WcarD('BDc'+k,['sedan','suv','hatch','sedan','taxi'][k],k===4?'#F2C230':pick(CARCOL));g+=c.svg;cs.push(c);}
  g+=`<g id="BD-pr" opacity="0"><rect x="0" y="0" width="1920" height="1080" fill="#3A3E4A"/>${[...Array(5)].map((_,k)=>`<g transform="translate(${200+k*340} 260)"><rect x="0" y="0" width="260" height="560" fill="#24272F"/><g id="BD-door${k}"><rect x="0" y="0" width="260" height="560" fill="none" stroke="#9AA0AA" stroke-width="10"/>${[...Array(6)].map((_,j)=>`<rect x="${20+j*40}" y="0" width="10" height="560" fill="#9AA0AA"/>`).join('')}<rect x="0" y="260" width="260" height="14" fill="#9AA0AA"/></g></g>`).join('')}<rect x="0" y="820" width="1920" height="260" fill="#2A2D36"/></g>`;
  svgAdd('BD',g);
  el('BD','BD-scrim','scrim','','opacity:.9');
  [['by_army','Армии — *распущены*'],['by_border','Границы — *открыты*'],['by_prison','Тюрьмы — *пустеют*']].forEach(([k,s],i)=>tx('BD','BD-l'+i,s,{x:114,y:110+i*110,size:84}));
  tx('BD','BD-best','Лучший год|*в* *истории*',{x:960,y:330,size:150,center:true});tx('BD','BD-arg','И с цифрами *не* *поспоришь.*',{x:960,y:720,size:84,center:true});
  tx('BD','BD-odd','Не поспоришь.',{x:960,y:430,size:130,center:true,g:'gr'});
  el('BD','BD-gray','abs','','left:0;top:0;width:1920px;height:1080px;background:#0A0B10;opacity:0');BD_C=cs;},
 r(t){const up=P(t,T('by_border')-.2,.8,Ease.outBack);$('BD-arm').setAttribute('transform',`translate(102 -50) rotate(${(-80*up).toFixed(1)})`);
  BD_C.forEach((c,k)=>{const x=wrapX(-300+k*420+t*220*clamp((t-T('by_border'))*2),-400,2400);$('BDc'+k).setAttribute('transform',`translate(${f1(x)} 960) scale(.9)`);const rot=(t*220/(2*Math.PI*c.R))*360;[1,2].forEach(w=>$('BDc'+k+'-w'+w).setAttribute('transform',`rotate(${f1(rot)})`));});
  const pr=P(t,T('by_prison')-.1,.3)*(1-P(t,T('by_best')-.2,.3));$('BD-pr').setAttribute('opacity',pr.toFixed(3));for(let k=0;k<5;k++)$('BD-door'+k).setAttribute('transform',`translate(${(-200*P(t,T('by_prison')+.3+k*.12,.6,Ease.outCubic)).toFixed(1)} 0)`);
  const bb=T('by_best')-.15;[0,1,2].forEach(i=>slam($('BD-l'+i),t,T(['by_army','by_border','by_prison'][i]),bb,{st:.07,sc:1.5}));
  $('BD-gray').style.opacity=(P(t,bb,.3)*.3+.35*P(t,T('by_odd')-.4,.3)).toFixed(3);
  slam($('BD-best'),t,T('by_best'),T('by_odd')-.6,{st:.1,sc:1.7});slam($('BD-arg'),t,T('by_arg'),T('by_odd')-.6,{st:.07,sc:1.4});slam($('BD-odd'),t,T('by_odd')-.55,1e9,{st:.12,sc:1.4});
  {const gr=P(t,T('by_odd')-.4,.4);$('BD').style.filter=gr>0?`grayscale(${gr.toFixed(2)})`:'none';}}});
let BD_C=[];

// ---------------- 12. ГУЛ (Женева) ----------------
defScene({id:'HM',k:'hm',inT:'cut',outT:'whip',push:false,bg:'#1A2034',
 build(){svgAdd('HM',`${Wlab('HMl')}<g id="HM-li">${human('hml',LINA)}</g><rect x="300" y="800" width="1400" height="300" fill="#2C3450"/>`);
  chipD('HM','HM-chip','Женева · лаборатория',120,96);tx('HM','HM-h1','Гул *не* *прекратился*',{x:114,y:170,size:96,g:'gs'});tx('HM','HM-h2','Теперь он — в *каждом* *доме*',{x:114,y:170,size:96});
  el('HM','HM-scrim','scrim2','','opacity:1');},
 r(t){humanSet('hml',{x:960,y:520,s:.85,t,blinkK:.6,look:t>T('hm_see')?.6:0,brow:t>T('hm_hum')?'S':'N'});
  ['m1','m2','m3'].forEach((m,j)=>{let pts='';const amp=j===1?60:30;for(let i=0;i<=68;i++){const x=-170+i*5;const y=115+amp*Math.sin(i*.4+t*(4+j))*Math.sin(i*.07+t)*(j===1?(.6+.4*Math.sin(t*1.3)):1);pts+=`${x},${y.toFixed(1)} `;}$('HMl-'+m).setAttribute('points',pts);});
  for(let k=0;k<14;k++)$('HMl-led'+k).setAttribute('opacity',(Math.sin(t*9+k*1.7)>0?1:.25).toFixed(2));
  pop($('HM-chip'),t,T('hm'),1e9,{dy:20});slam($('HM-h1'),t,T('hm_hum'),T('hm_disk')-.15,{st:.08,sc:1.6});slam($('HM-h2'),t,T('hm_disk'),1e9,{st:.08,sc:1.6});}});

// ---------------- 13. ЕДИНОГЛАСНО ----------------
let PA_N=0;
defScene({id:'PA',k:'hm_parl',inT:'whip',outT:'whip',push:false,bg:'#2A1E22',
 build(){const w=Wparl('PAp');PA_N=w.n;svgAdd('PA',w.svg);
  el('PA','PA-vid','card','<div style="position:absolute;left:24px;top:20px;width:452px;height:250px;border-radius:18px;background:linear-gradient(135deg,#3A6EA8,#B5527A)"></div><div style="position:absolute;left:210px;top:110px;width:0;height:0;border-left:50px solid #fff;border-top:30px solid transparent;border-bottom:30px solid transparent"></div><div class="num" style="position:absolute;left:30px;top:290px;font-size:46px">▲ 2,4 млн</div><div class="num" id="PA-dl" style="position:absolute;left:290px;top:290px;font-size:46px;color:#FF6A6A">▼ 0</div>','left:1320px;top:420px;width:500px;height:370px');
  el('PA','PA-foot','card',`<div style="position:absolute;left:28px;top:18px;font-weight:800;font-size:26px;color:#9FB0E8">Чат болельщиков</div>${['Судья прав','Согласен','Согласен','Всё честно'].map((s,i)=>`<div class="bub" style="left:28px;top:${70+i*72}px;font-size:28px;padding:10px 20px">${s}</div>`).join('')}`,'left:100px;top:420px;width:440px;height:370px');
  tx('PA','PA-h','Все законы —|*единогласно*',{x:114,y:110,size:96});},
 r(t){for(let i=0;i<PA_N;i++){const e=$('PAp-h'+i);const a=P(t,T('hm_parl')+.2+((i*13)%PA_N)/PA_N*.8,.3,Ease.outBack);e.setAttribute('opacity',a.toFixed(2));e.setAttribute('transform',`translate(0 ${(20*(1-a)).toFixed(1)})`);}
  slam($('PA-h'),t,T('hm_parl'),1e9,{st:.08,sc:1.6});pop($('PA-vid'),t,T('hm_dis'),1e9,{dx:40,dy:0});pop($('PA-foot'),t,T('hm_foot'),1e9,{dx:-40,dy:0});}});

// ---------------- 14. ДЕТСКИЙ САД ----------------
const KIDS=[[260,'#E0453F','#F6D2B8','#2B1D14','short'],[470,'#3A6EA8','#E8B796','#1C1C24','bun'],[680,'#F2B640','#C98E6B','#5A3A22','short'],[890,'#4FB38A','#F1C9A5','#8A5A33','pony']];
defScene({id:'KG',k:'kg',inT:'whip',outT:'whip',push:false,bg:'#FFF4E0',
 build(){let g=Wkinder('KGk');g+=KIDS.map(([x,c,sk,hr,hs],i)=>human('kgk'+i,{skin:sk,hair:hr,hs,shirt:c})).join('');g+=`<g transform="translate(560 860)">${KIDS.map(([x],i)=>bowl(x-560,-6)).join('')}</g>`;
  g+=human('kgt',{skin:'#E2B48C',hair:'#3A2A20',hs:'bun',shirt:'#7A5AA8'});svgAdd('KG',g);
  
  el('KG','KG-ph','card',`<div style="position:absolute;left:28px;top:18px;font-weight:800;font-size:26px;color:#9FB0E8">Чат родителей · группа «Звёздочки»</div><div class="bub" style="left:28px;top:70px;font-size:28px;white-space:normal;width:470px">Дети перестали говорить «нет». Не капризничают, едят кашу, просто кивают.</div><div class="bub me" id="KG-r1" style="left:240px;top:230px;font-size:30px">Как хорошо!</div><div class="bub me" id="KG-r2" style="left:300px;top:300px;font-size:30px">Наконец-то!</div>`,'left:1340px;top:560px;width:540px;height:380px');
  el('KG','KG-scrim','scrim2','','opacity:1');tx('KG','KG-h','Дети *перестали*|говорить «нет»',{x:114,y:300,size:84,g:'gr'});},
 r(t){KIDS.forEach(([x],i)=>{const nod=t>T('kg_nod')?Math.max(0,Math.sin(t*5+i)):0;humanSet('kgk'+i,{x,y:690,s:.42,t,blinkK:i*.7,mouth:'H',hr:nod*10,look:.2});});
  humanSet('kgt',{x:1500,y:430,s:.62,t,blinkK:1.1,look:-.5,brow:t>T('kg_no')?'S':'N'});
  slam($('KG-h'),t,T('kg_no'),1e9,{st:.07,sc:1.5});pop($('KG-ph'),t,T('kg')+.6,1e9,{dx:40,dy:0});
  pop($('KG-r1'),t,T('kg_par'),1e9,{dy:20});pop($('KG-r2'),t,T('kg_par')+.5,1e9,{dy:20});}});

// ---------------- 15. АРХИВ ----------------
defScene({id:'AR',k:'ar',inT:'whip',outT:'zoom',bg:'radial-gradient(circle at 50% 40%,#16203F 0%,#080B18 70%)',
 build(){let g='';for(let k=0;k<11;k++){const x=180+(k%6)*312+(k>5?156:0),y=k>5?640:330;g+=`<g id="ARw${k}" transform="translate(${x} ${y})"><rect x="-140" y="-130" width="280" height="260" rx="22" fill="#121A36" stroke="#2C3466" stroke-width="3"/><circle cx="0" cy="-60" r="40" fill="url(#gOcean)"/><text x="0" y="-48" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="22" fill="#fff">Земля ${k+1}</text>
    ${[0,1,2].map(j=>`<g transform="translate(${-80+j*80} 50)"><circle r="22" fill="#F2B640" opacity="${1-j*.2}"/><path id="ARm${k}_${j}" d="M-9 8 Q0 ${j===0?-2:j===1?6:14} 9 8" stroke="#141722" stroke-width="3" fill="none"/><text x="0" y="56" text-anchor="middle" font-family="Inter Display" font-weight="800" font-size="18" fill="#9FB0E8">год ${j+1}</text></g>`).join('')}</g>`;}
  svgAdd('AR',g);tx('AR','AR-h1','В *11* мирах всё началось *так* *же*',{x:960,y:90,size:76,center:true});
  tx('AR','AR-h2','Через 3 года — *никто* не мог сказать «нет»',{x:960,y:860,size:64,center:true,g:'gr'});
  el('AR','AR-no','h ctr','<span id="AR-nt" style="color:#FF4D5E">НЕТ</span>','left:960px;top:330px;font-size:300px');
  tx('AR','AR-h3','Гул не запрещает.|Он делает так, чтобы *не* *хотелось.*',{x:960,y:300,size:96,center:true});
  tx('AR','AR-h4','И действует только на тех,|кто сказал *«да»*',{x:960,y:640,size:76,center:true});},
 r(t){const h=T('ar_how')-.2;for(let k=0;k<11;k++){const a=P(t,T('ar_same')+k*.08,.4,Ease.outBack);const e=$('ARw'+k);e.setAttribute('opacity',(clamp(a*2)*(1-P(t,T('ar_want')-.2,.3))).toFixed(3));}
  slam($('AR-h1'),t,T('ar')+.1,T('ar_want')-.2,{st:.07,sc:1.5});slam($('AR-h2'),t,T('ar_3y'),T('ar_want')-.2,{st:.06,sc:1.4});
  const n=$('AR-no');const na=P(t,T('ar_want')-.1,.3)*(1-P(t,h,.2));n.style.opacity=na.toFixed(3);n.style.filter=`blur(${(18*P(t,T('ar_want')+.5,1.4)).toFixed(1)}px)`;n.style.letterSpacing=(0.6*P(t,T('ar_want')+.5,1.4)).toFixed(2)+'em';
  slam($('AR-h3'),t,T('ar_how'),1e9,{st:.08,sc:1.5});slam($('AR-h4'),t,T('ar_only'),1e9,{st:.07,sc:1.4});}});

// ---------------- 16. ТЕ, КТО СКАЗАЛ «НЕТ» ----------------
defScene({id:'NO',k:'no',inT:'zoom',outT:'whip',bg:'radial-gradient(circle at 50% 45%,#141A3A 0%,#05060E 75%)',
 build(){svgAdd('NO',`<g transform="translate(1260 560)">${globeSVG('NOg',360,{dot:'#5A6BB0'})}</g>`);
  el('NO','NO-c','card','<div class="num" style="position:absolute;left:34px;top:22px;font-size:88px;color:#7FA8FF">3 млрд</div><div style="position:absolute;left:36px;top:122px;font-weight:800;font-size:28px;color:#C9D2F2;white-space:nowrap">ответили «нет» — и свободны</div>','left:120px;top:330px;width:560px;height:180px');
  tx('NO','NO-h','Их легко узнать:|только они *ещё* *спорят*',{x:114,y:620,size:76});},
 r(t){globeSet('NOg',360,t*12,{size:3.6,colorFn:(i)=>((i*97)%100)<39?'#7FA8FF':'#F2B640'});pop($('NO-c'),t,T('no_3b'),1e9,{dx:-40,dy:0});slam($('NO-h'),t,T('no_argue'),1e9,{st:.07,sc:1.5});}});

// ---------------- 17. КУХНЯ: ОТЕЦ СПОРИТ ----------------
defScene({id:'DA',k:'dad',inT:'whip',outT:'whip',push:false,bg:'#E2D2B6',
 build(){svgAdd('DA',`${Wkitchen('DAk')}<g id="DA-p">${human('dae',ERLAN)}${human('daa',AIDANA_H)}</g>${teaTable('DAt')}`);
  $('DAk-tvc').innerHTML=`<g transform="translate(0 90)"><rect x="-140" y="-80" width="280" height="160" fill="#1E2A50"/><circle cx="0" cy="-20" r="30" fill="#E2B48C"/><path d="M-50 80 C-50 30 -30 16 0 16 C30 16 50 30 50 80Z" fill="#22263A"/><rect x="-140" y="40" width="280" height="30" fill="#C8323B"/><text x="0" y="62" text-anchor="middle" font-family="Inter Display" font-weight="800" font-size="18" fill="#fff">ВСЁ ПРЕКРАСНО</text></g>`;
  bubble('DA','DA-b1','Да что ты говоришь!',{x:540,y:200});bubble('DA','DA-b2','Опять ты спорить?..',{x:120,y:520});bubble('DA','DA-b3','— Пап, а ты что ответил?',{me:true,x:900,y:120});bubble('DA','DA-b4','— Нет. А ты?',{x:1240,y:220});bubble('DA','DA-b5','— Да.',{me:true,x:900,y:300});
  el('DA','DA-wall','pillD','<span class="dot" style="background:#9AA0AA"></span>тук-тук — сосед за стеной','left:1240px;top:640px');
  el('DA','DA-chart','card',`<div style="position:absolute;left:28px;top:18px;font-weight:800;font-size:26px;color:#9FB0E8;white-space:nowrap">Данные Лины · сила гула</div><div style="position:absolute;left:40px;top:80px;width:150px;height:200px;border-radius:14px;background:#F2B640"></div><div style="position:absolute;left:250px;top:180px;width:150px;height:100px;border-radius:14px;background:#7FA8FF"></div><div style="position:absolute;left:30px;top:300px;font-weight:800;font-size:22px;color:#fff;white-space:nowrap">без споров</div><div style="position:absolute;left:236px;top:300px;font-weight:800;font-size:22px;color:#fff;white-space:nowrap">со спорами</div>`,'left:1400px;top:300px;width:440px;height:350px');
  tx('DA','DA-h','Только с ним|ей *ещё* *хочется* спорить',{x:114,y:120,size:80});el('DA','DA-scrim','scrim','','opacity:0');},
 r(t){const ask=T('dad_ask')-.1,kit=T('kit');$('DAk-steam').setAttribute('opacity',(.6+.3*Math.sin(t*3)).toFixed(2));
  const argue=t<ask;const talk=Math.sin(t*16)>0;
  humanSet('dae',{x:argue?430:1080,y:470,s:.95,t,blinkK:1.7,brow:argue?'A':'N',mouth:argue?(talk?'O':'S'):(t>T('dad_ans')&&t<T('dad_yes')?(talk?'O':'H'):'H'),look:argue?-.7:-.5,aR:argue?40+20*Math.sin(t*5):10,hr:argue?-4:0});
  const ain=P(t,T('dad_her')-.3,.6,Ease.outCubic);humanSet('daa',{x:lerp(1700,800,ain),y:470,s:.92,t,blinkK:.5,brow:t<ask?'S':'N',mouth:t>T('kit')?'H':(t>ask&&t<T('dad_ans')?(talk?'O':'N'):'N'),look:.5,o:clamp(ain*3)});
  pop($('DA-b1'),t,T('dad_tv'),T('dad_her')-.2,{dy:20});pop($('DA-wall'),t,T('dad_tv')+.9,T('dad_her')-.2,{dx:30,dy:0});pop($('DA-b2'),t,T('dad_her'),ask-.1,{dy:20});
  pop($('DA-b3'),t,ask+.2,kit-.2,{dy:20});pop($('DA-b4'),t,T('dad_ans')+.5,kit-.2,{dy:20});pop($('DA-b5'),t,T('dad_yes')+.2,kit-.2,{dy:20});
  slam($('DA-h'),t,T('dad_her'),ask-.15,{st:.07,sc:1.5});$('DA-scrim').style.opacity=bell(t,T('dad_her')-.3,T('dad_her'),ask).toFixed(3);
  pop($('DA-chart'),t,T('kit_lina'),1e9,{dx:40,dy:0});}});

// ---------------- 18. МЕСЯЦ ДО ВОПРОСА ----------------
defScene({id:'MT',k:'mt',inT:'whip',outT:'whip',bg:'radial-gradient(circle at 50% 40%,#1E2550 0%,#0A0E26 65%,#05060E 100%)',
 build(){el('MT','MT-bar','card',`<div style="position:absolute;left:30px;top:30px;width:1500px;height:120px;border-radius:60px;background:#2A3360;overflow:hidden"><div id="MT-no" style="position:absolute;left:0;top:0;height:120px;width:0;background:#2F7BFF"></div><div id="MT-gap" style="position:absolute;top:0;height:120px;width:0;background:repeating-linear-gradient(45deg,#F2B640 0 18px,#C9962E 18px 36px)"></div></div><div style="position:absolute;left:${30+750}px;top:10px;width:6px;height:160px;background:#fff"></div><div class="num" style="position:absolute;left:${30+760}px;top:170px;font-size:34px;color:#fff">50%</div><div class="num" id="MT-nl" style="position:absolute;left:50px;top:62px;font-size:56px;color:#fff">НЕТ 39%</div>`,'left:180px;top:380px;width:1560px;height:240px');
  tx('MT','MT-h','До второго вопроса — *месяц*',{x:960,y:150,size:96,center:true});
  el('MT','MT-gl','card','<div class="num" style="position:absolute;left:34px;top:22px;font-size:80px;color:#F2B640">+12%</div><div style="position:absolute;left:36px;top:112px;font-weight:800;font-size:28px;color:#C9D2F2;white-space:nowrap">≈ 1 млрд должны передумать</div>','left:680px;top:700px;width:560px;height:170px');
  tx('MT','MT-h2','Под гулом, который|*не* *даёт* передумать',{x:960,y:640,size:84,center:true,g:'gr'});},
 r(t){const a=P(t,T('mt_39'),1,Ease.outCubic);$('MT-no').style.width=(1500*.39*a).toFixed(0)+'px';const g=P(t,T('mt_12'),.8,Ease.outCubic);$('MT-gap').style.left=(1500*.39).toFixed(0)+'px';$('MT-gap').style.width=(1500*.12*g).toFixed(0)+'px';
  slam($('MT-h'),t,T('mt'),1e9,{st:.08,sc:1.6});pop($('MT-bar'),t,T('mt_half'),1e9,{dy:30});pop($('MT-gl'),t,T('mt_bil'),T('mt_hum')-.15,{dy:30});slam($('MT-h2'),t,T('mt_hum'),1e9,{st:.07,sc:1.5});}});

// ---------------- 19. ДОКЛАД И КАМЕРА ----------------
defScene({id:'CM',k:'lp',inT:'whip',outT:'cut',push:false,bg:'#E2D2B6',
 build(){svgAdd('CM',`<g id="CM-lab">${Wlab('CMl')}${human('cml',LINA)}<rect x="300" y="800" width="1400" height="300" fill="#2C3450"/></g><g id="CM-k" opacity="0">${Wkitchen('CMk')}${human('cma',AIDANA_H)}<g transform="translate(1260 560)"><path d="M0 0 L-60 400 M0 0 L60 400 M0 0 L0 400" stroke="#2A2E38" stroke-width="8"/>${phoneSVG('CMph',150,280,`<rect x="-75" y="-140" width="150" height="280" fill="#0B0F1E"/><circle cx="-40" cy="-110" r="10" fill="#FF3B30" id="CM-rec"/><text id="CM-tm" x="10" y="-102" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="26" fill="#fff">00:00</text>`)}</g></g>`);
  el('CM','CM-doc','card','<div style="position:absolute;left:30px;top:24px;font-weight:900;font-size:40px;color:#fff;white-space:nowrap">Доклад: гул и согласие</div><div style="position:absolute;left:30px;top:84px;font-weight:700;font-size:24px;color:#9FB0E8">PDF · 214 страниц</div><div class="num" style="position:absolute;left:30px;top:150px;font-size:66px;color:#FF6A6A">0 прочтений</div>','left:1240px;top:200px;width:560px;height:250px');
  el('CM','CM-scrim','scrim2','','opacity:0');tx('CM','CM-h','*Одно* слово',{x:114,y:110,size:96});el('CM','CM-no','h ctr','<span class="gold">НЕТ</span>','left:960px;top:40px;font-size:250px;z-index:6');hit('cam_no',20);flash('cam_no',.3);},
 r(t){const c=T('cam')-.1;$('CM-lab').setAttribute('opacity',(1-P(t,c,.25)).toFixed(3));$('CM-k').setAttribute('opacity',P(t,c,.25).toFixed(3));
  humanSet('cml',{x:700,y:520,s:.85,t,blinkK:.6,look:.6,brow:'S'});pop($('CM-doc'),t,T('lp')+.3,c,{dx:40,dy:0});
  const strain=t>T('cam_try')&&t<T('cam_no');const tr=strain?Math.sin(t*40)*1.5:0;
  humanSet('cma',{x:760+tr,y:470,s:1,t,blinkK:.5,closed:strain&&t>T('cam_sec')+1?1:0,mouth:t>T('cam_no')?'O':(strain?'S':'N'),brow:strain?'S':'N',look:.6,sweat:strain?P(t,T('cam_lips'),1):0});
  const rs=T('cam_same');const sec=t<rs?0:t<T('cam_sec')?(t-rs):t<T('cam_no')?lerp(1,40,clamp((t-T('cam_sec'))/(T('cam_no')-T('cam_sec')))):40+(t-T('cam_no'));
  $('CM-tm').textContent='00:'+String(Math.floor(sec)).padStart(2,'0');$('CM-rec').setAttribute('opacity',Math.sin(t*6)>0?1:.2);
  slam($('CM-h'),t,T('cam_try'),T('cam_no')-.15,{st:.08,sc:1.6});$('CM-scrim').style.opacity=(clamp((t-T('cam_try')+.3)*4)*(1-clamp((t-T('cam_no')+.1)*6))).toFixed(3);const n=$('CM-no'),np=P(t,T('cam_no'),.35,Ease.outBack);n.style.opacity=clamp((t-T('cam_no'))*6).toFixed(3);n.style.transform=`scale(${lerp(1.8,1,np).toFixed(3)})`;}});

// ---------------- 20. ВИДЕО ОБЛЕТАЕТ ПЛАНЕТУ ----------------
defScene({id:'VD',k:'vid',inT:'zoom',outT:'whip',bg:'radial-gradient(circle at 50% 45%,#141A3A 0%,#05060E 75%)',
 build(){svgAdd('VD',`<g transform="translate(1340 560)">${globeSVG('VDg',330,{dot:'#5A6BB0'})}</g><g transform="translate(560 540)">${phoneSVG('VDp',330,600,`<rect x="-165" y="-300" width="330" height="600" fill="#0B0F1E"/><g transform="translate(0 -40)"><rect x="-150" y="-200" width="300" height="300" fill="#E2D2B6"/><circle cy="-80" r="70" fill="#E2B48C"/><path d="M-70 -110 C-70 -170 70 -170 70 -110 C50 -140 -50 -140 -70 -110Z" fill="#1B1410"/><ellipse cy="-40" rx="16" ry="12" fill="#5A2A2A"/><path d="M-120 100 C-120 10 -60 -10 0 -10 C60 -10 120 10 120 100Z" fill="#B5527A"/></g><rect x="-150" y="80" width="300" height="6" fill="#444"/><rect x="-150" y="80" width="0" height="6" fill="#FF3B30" id="VD-pb"/><text x="140" y="120" text-anchor="end" font-family="Inter Display" font-weight="800" font-size="22" fill="#9FB0E8">1:12</text>`)}</g>`);
  el('VD','VD-c','card','<div class="num" id="VD-n" style="position:absolute;left:34px;top:22px;font-size:72px">0</div><div style="position:absolute;left:36px;top:104px;font-weight:800;font-size:26px;color:#C9D2F2">просмотров</div>','left:900px;top:820px;width:560px;height:160px');
  tx('VD','VD-h','Каждый, кто сказал «да»,|знает *это* *чувство*',{x:114,y:90,size:76});},
 r(t){globeSet('VDg',330,t*15,{size:3.4,colorFn:(i)=>((i*53)%100)<100*P(t,T('vid_world'),5)?'#F2B640':'#33406F'});
  $('VD-pb').setAttribute('width',f1(300*clamp((t-T('vid'))/8)));pop($('VD-c'),t,T('vid_world'),1e9,{dy:30});$('VD-n').textContent=fmt(Math.round(4.1e9*Math.pow(P(t,T('vid_world'),4,Ease.outCubic),1.5)));
  slam($('VD-h'),t,T('vid_feel'),1e9,{st:.07,sc:1.5});}});

// ---------------- 21. МИЛЛИАРДЫ СПОРОВ ----------------
const TRY_W=[['о погоде','Завтра дождь!','Нет, солнце!'],['о футболе','Судья ошибся!','Нет, не ошибся!'],['о каше','Не хочу кашу!','Нет, ешь!'],['о чае','Чёрный!','Нет, зелёный!'],['о соседях','Он хороший','Нет!'],['о нём','Он спас нас','Нет, он забрал!']];
defScene({id:'TR',k:'try',inT:'whip',outT:'whip',push:false,bg:'#C77A7A',
 build(){seed=77;let g=`<rect x="0" y="0" width="1920" height="1080" fill="url(#gSkyE)"/><g transform="translate(0 40)">${Wmtn({ktobe:false})}</g><rect x="0" y="760" width="1920" height="320" fill="#4A4652"/>`;
  g+=`<rect x="160" y="150" width="1600" height="740" fill="#D8C9A8"/><rect x="150" y="136" width="1620" height="18" fill="#A08C66"/>`;
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){const x=200+c*520,y=180+r*235,i=r*3+c;g+=`<g transform="translate(${x} ${y})"><rect width="480" height="210" fill="#FFE3B0"/><rect y="150" width="480" height="60" fill="#C9A27A"/><rect x="200" y="0" width="80" height="26" fill="#E9C46A"/>
    <g transform="translate(150 120) scale(.32)">${human('trA'+i,{skin:pick(SKIN),hair:pick(HAIR),hs:pick(['short','bun','long','gray']),shirt:pick(['#3A6EA8','#C8323B','#4FB38A','#7A5AA8','#C98E3A'])})}</g>
    <g transform="translate(330 120) scale(.32)">${human('trB'+i,{skin:pick(SKIN),hair:pick(HAIR),hs:pick(['short','bun','pony','gray']),shirt:pick(['#2F5D9E','#B5527A','#2E9E6A','#E0453F'])})}</g>
    <rect x="-10" y="-10" width="500" height="230" fill="none" stroke="#F4EEE2" stroke-width="14"/></g>`;}
  g+=`<rect x="1500" y="120" width="0" height="0" fill="none"/>`;svgAdd('TR',g);
  for(let i=0;i<9;i++){const r=Math.floor(i/3),c=i%3,w=TRY_W[i%6];bubble('TR','TRa'+i,w[1],{x:200+c*520+20,y:180+r*235+8});bubble('TR','TRb'+i,w[2],{me:true,x:200+c*520+230,y:180+r*235+60});}
  el('TR','TR-g','card',`<div style="position:absolute;left:24px;top:16px;font-weight:800;font-size:24px;color:#9FB0E8">сила гула</div><svg width="420" height="170" style="position:absolute;left:20px;top:50px"><polyline id="TR-gl" fill="none" stroke="#F2B640" stroke-width="6" stroke-linejoin="round"/></svg>`,'left:1440px;top:820px;width:460px;height:230px');
  tx('TR','TR-h','Не с ним — *друг* *с* *другом*',{x:114,y:40,size:76});},
 r(t){for(let i=0;i<9;i++){const tk=(t*1.3+i*.37)%2;humanSet('trA'+i,{t,blinkK:i,mouth:tk<1&&Math.sin(t*14)>0?'O':'S',brow:'A',aR:tk<1?50:10,look:.6});humanSet('trB'+i,{t,blinkK:i+.5,mouth:tk>=1&&Math.sin(t*14)>0?'O':'H',brow:tk>=1?'A':'N',aL:tk>=1?50:10,look:-.6});
   const on=P(t,T('try_where')+i*.15,.3);pop($('TRa'+i),t,T('try_where')+i*.15+((i*.6)%1),1e9,{dy:10});pop($('TRb'+i),t,T('try_small')+i*.12,1e9,{dy:10});}
  let pts='';for(let i=0;i<=40;i++){const x=i*10,dec=clamp((t-T('try_weak'))/3)*i/40;pts+=`${x},${(20+130*dec+8*Math.sin(i*.9+t*3)*(1-dec)).toFixed(1)} `;}$('TR-gl').setAttribute('points',pts);
  slam($('TR-h'),t,T('try_not'),1e9,{st:.07,sc:1.5});pop($('TR-g'),t,T('try_weak')-.3,1e9,{dx:40,dy:0});}});
