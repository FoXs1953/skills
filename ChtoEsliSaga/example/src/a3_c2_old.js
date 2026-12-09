// =====================================================================
// Сцены 2: цифры → Алматы → снимки → видео → кухня → ООН → ворота → ракеты → хакеры
// =====================================================================
const AIDANA={skin:'#E2B48C',hair:'#1B1410',hs:'bun',shirt:'#2F9C95',acc:['scrubs','nursecap']};
const AIDANA_H={skin:'#E2B48C',hair:'#1B1410',hs:'bun',shirt:'#B5527A'};
const ERLAN={skin:'#D9A47A',hair:'#C9CCD2',hs:'gray',shirt:'#6B4E3A',acc:['mustache'],mcol:'#C9CCD2',brow:'#B9BCC2'};
function nightCity(p,{mount=true}={}){seed=55;let c='';
  if(mount)c+=ridge(560,300,10,'#1B2552','#DDE6FF',.75,-120,2040);
  c+=`<rect x="-80" y="640" width="2080" height="520" fill="#0E1433"/>`;
  for(let i=0;i<34;i++){const w=40+rnd()*70,h=60+rnd()*220,x=i*60-40+rnd()*20;c+=`<rect x="${x.toFixed(0)}" y="${(700-h).toFixed(0)}" width="${w.toFixed(0)}" height="${(h+400).toFixed(0)}" fill="${['#141B3F','#18214A','#111836'][i%3]}"/>`;
    for(let k=0;k<6;k++)if(rnd()>.45)c+=`<rect x="${(x+6+rnd()*(w-16)).toFixed(0)}" y="${(700-h+10+rnd()*h).toFixed(0)}" width="6" height="8" fill="#FFD98A" opacity="${(.4+rnd()*.6).toFixed(2)}"/>`;}
  c+=`<g transform="translate(1680 700)"><rect x="-6" y="-330" width="12" height="330" fill="#1E2754"/><rect x="-22" y="-250" width="44" height="40" rx="8" fill="#1E2754"/><circle cy="-336" r="7" fill="#FF4D5E"/></g>`;
  return c;}

// ---------------- 11. ЦИФРЫ ----------------
defScene({id:'NU',k:'nu',inT:'whip',outT:'whip',bg:'radial-gradient(circle at 70% 40%,#1E2550 0%,#0B0E22 60%,#05060E 100%)',
 build(){tx('NU','NU-h1','Почему это *страшно?*',{x:114,y:90,size:100,g:'gr'});tx('NU','NU-h2','Потому что *соблазнительно.*',{x:114,y:205,size:100});
  const mk=(id,y,num,sub)=>el('NU',id,'card',`<div class="num" id="${id}-n" style="position:absolute;left:34px;top:24px;font-size:96px">${num}</div><div style="position:absolute;left:36px;top:128px;font-weight:800;font-size:28px;color:#C9D2F2;white-space:nowrap">${sub}</div>`,`left:120px;top:${y}px;width:720px;height:180px`);
  mk('NU-c1',360,'0','умирают от рака каждый год · ВОЗ, 2022');mk('NU-c2',570,'0','голодают · ФАО, 2024');mk('NU-c3',780,'$0','тратится на армии в год · SIPRI, 2025');
  let g='';for(let i=0;i<12;i++){const x=980+(i%6)*130,y=570+Math.floor(i/6)*110;g+=`<g id="NUp${i}" transform="translate(${x} ${y})"><circle cy="-30" r="22" fill="#5A6BB0"/><path d="M-32 40 C-32 6 -16 -4 0 -4 C16 -4 32 6 32 40Z" fill="#5A6BB0"/></g>`;}
  g+=`<g id="NU-army" transform="translate(1180 870)"><rect x="-120" y="-30" width="240" height="60" rx="14" fill="#3D4A2E"/><rect x="-60" y="-70" width="120" height="50" rx="12" fill="#4A5A36"/><rect x="40" y="-56" width="150" height="16" rx="8" fill="#4A5A36"/><circle cx="-80" cy="34" r="22" fill="#222"/><circle cx="-26" cy="34" r="22" fill="#222"/><circle cx="26" cy="34" r="22" fill="#222"/><circle cx="80" cy="34" r="22" fill="#222"/><path id="NU-x" d="M-150 -100 L200 80 M200 -100 L-150 80" stroke="#FF4D5E" stroke-width="18" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/></g>`;
  svgAdd('NU',g);pillD('NU','NU-12','каждый двенадцатый','#F2B640',1020,800);
  tx('NU','NU-e1','Он предложил закончить|*всё* *это.*',{x:960,y:300,size:110,center:true});tx('NU','NU-e2','*ЗАВТРА.*',{x:960,y:560,size:220,center:true,g:'gr'});
  hit('nu_tom',16);flash('nu_tom',.3);},
 r(t){const E=T('nu_end')-.15;slam($('NU-h1'),t,T('nu')+.1,E,{st:.08,sc:1.6});slam($('NU-h2'),t,T('nu_tempt'),E,{st:.08,sc:1.6});
  pop($('NU-c1'),t,T('nu_cancer'),E,{dx:-40,dy:0});$('NU-c1-n').textContent=fmt(Math.round(9.7e6*P(t,T('nu_cancer')+.2,1.6,Ease.outCubic)));
  pop($('NU-c2'),t,T('nu_hunger'),E,{dx:-40,dy:0});$('NU-c2-n').textContent=fmt(Math.round(6.73e8*P(t,T('nu_hunger')+.2,1.6,Ease.outCubic)));
  pop($('NU-c3'),t,T('nu_army'),E,{dx:-40,dy:0});$('NU-c3-n').textContent='$'+(2.9*P(t,T('nu_army')+.2,1.4,Ease.outCubic)).toFixed(1).replace('.',',')+' трлн';
  for(let i=0;i<12;i++){const a=P(t,T('nu_hunger')+.4+i*.05,.3,Ease.outBack),hl=i===7&&t>T('nu_12');S($('NUp'+i),{x:980+(i%6)*130,y:570+Math.floor(i/6)*110-(hl?16*Math.abs(Math.sin(t*4)):0),s:Math.max(.01,a)*(hl?1.25:1),o:a*(1-P(t,T('nu_army')-.2,.3))});
   $('NUp'+i).querySelectorAll('*').forEach(e=>e.setAttribute('fill',hl?'#F2B640':'#5A6BB0'));}
  pop($('NU-12'),t,T('nu_12'),T('nu_army')-.2,{dy:30});
  const ap=P(t,T('nu_army')+.3,.5,Ease.outBack);S($('NU-army'),{x:1300,y:840,s:Math.max(.01,ap),o:ap*(1-P(t,E,.3))});
  $('NU-x').setAttribute('stroke-dashoffset',(1-P(t,T('nu_useless'),.5)).toFixed(3));
  slam($('NU-e1'),t,T('nu_end'),1e9,{st:.08,sc:1.6});slam($('NU-e2'),t,T('nu_tom'),1e9,{sc:2.2});}});

// ---------------- 12. АЛМАТЫ НОЧЬЮ ----------------
defScene({id:'AL',k:'al',inT:'whip',outT:'cut',push:false,bg:'linear-gradient(180deg,#060A22 0%,#101A46 60%,#1B2A60 100%)',lead:.3,
 build(){seed=9;let g=`<g id="AL-ext">`+starsSVG(90,420,'ALs')+nightCity('AL');
  g+=`<g transform="translate(1180 330)"><rect x="0" y="0" width="420" height="420" fill="#DCE3F2"/><rect x="0" y="-30" width="420" height="34" fill="#BFC8DD"/><rect x="170" y="-80" width="80" height="60" rx="8" fill="#FFFFFF"/><rect x="200" y="-74" width="20" height="48" fill="#E0453F"/><rect x="186" y="-60" width="48" height="20" fill="#E0453F"/>`;
  for(let r=0;r<5;r++)for(let c=0;c<5;c++)g+=`<rect id="ALw${r}${c}" x="${24+c*78}" y="${22+r*78}" width="60" height="54" rx="6" fill="${(r*5+c)%3?'#FFD98A':'#3A4A7A'}"/>`;
  g+=`</g></g>`;
  g+=`<g id="AL-int"><rect x="-80" y="-80" width="2080" height="1240" fill="#2C3A52"/><path d="M-80 760 L2000 760 L2000 1160 L-80 1160Z" fill="#3A4A66"/>${[0,1,2,3].map(i=>`<rect x="${120+i*460}" y="300" width="220" height="460" rx="10" fill="#22304A"/><circle cx="${300+i*460}" cy="540" r="8" fill="#C9D2F2"/>`).join('')}
   ${[0,1,2].map(i=>`<circle cx="${400+i*560}" cy="40" r="110" fill="url(#gLamp)"/><rect x="${360+i*560}" y="20" width="80" height="18" rx="6" fill="#FFF4D6"/>`).join('')}
   <rect x="1180" y="700" width="560" height="60" rx="10" fill="#E8ECF4"/><rect x="1200" y="760" width="520" height="220" fill="#C9D0DE"/><circle cx="1580" cy="660" r="120" fill="url(#gLamp)"/><rect x="1560" y="620" width="40" height="80" fill="#FFF4D6"/>
   ${human('ai',AIDANA)}<rect x="1210" y="666" width="120" height="40" rx="6" fill="#F4F6FA"/>
   <rect id="AL-dark" x="-80" y="-80" width="2080" height="1240" fill="#03040A" opacity="0"/><ellipse id="AL-gl" cx="960" cy="520" rx="700" ry="40" fill="url(#gSlitGlow)" opacity="0"/></g>`;
  svgAdd('AL',g);chipD('AL','AL-chip','Алматы · 03:00',120,96);
  tx('AL','AL-h','Детское *онкологическое*|отделение',{x:114,y:180,size:92});
  el('AL','AL-n','pillD','<span class="dot" style="background:#2F9C95"></span>Медсестра Айдана','left:120px;top:860px');hit('al_3am',6,1.4);},
 r(t){const zIn=P(t,T('al_nurse')-.7,.7,Ease.inCubic),sw=t>=T('al_nurse')-.05;twinkle('ALs',90,t);
  const ext=$('AL-ext');ext.setAttribute('transform',`translate(${(970*(1-(1+3.2*zIn))+0).toFixed(1)} ${(540-560*(1+3.2*zIn)+0).toFixed(1)}) scale(${(1+3.2*zIn).toFixed(4)}) translate(${(-970+970/(1+3.2*zIn)*0).toFixed(1)} 0)`);
  ext.setAttribute('transform',`translate(1390 560) scale(${(1+3.2*zIn).toFixed(4)}) translate(-1390 -560)`);ext.setAttribute('opacity',sw?0:1);
  $('AL-int').setAttribute('opacity',sw?P(t,T('al_nurse')-.05,.3):0);
  pop($('AL-chip'),t,T('al')+.05,T('al_nurse')-.3,{dy:20});slam($('AL-h'),t,T('al_ward'),T('al_nurse')-.3,{st:.08,sc:1.5});
  const dk=t>T('al_3am')+1.2&&t<T('al_back')+.35?1:0;$('AL-dark').setAttribute('opacity',(dk*.88).toFixed(2));
  $('AL-gl').setAttribute('opacity',(dk*bell(t,T('al_3am')+1.6,T('al_3am')+2.2,T('al_back'))).toFixed(3));$('AL-gl').setAttribute('cx',(400+1100*P(t,T('al_3am')+1.4,1.6,Ease.lin)).toFixed(0));
  humanSet('ai',{x:1300,y:530,s:.95,t,blinkK:.4,look:dk?.8:-.3,lookY:dk?-1:.6,mouth:dk?'O':'N',brow:dk?'S':'N',aR:20});
  pop($('AL-n'),t,T('al_nurse')+.2,T('al_3am'),{dx:-30,dy:0});}});

// ---------------- 13. СНИМКИ ----------------
defScene({id:'XR',k:'xr',inT:'zoom',outT:'whip',bg:'linear-gradient(180deg,#EAF1FB 0%,#D3DFF2 100%)',
 build(){let g=`<rect x="80" y="70" width="1100" height="660" rx="24" fill="#1A2236"/>`;
  for(let i=0;i<42;i++){const c=i%7,r=Math.floor(i/7),x=110+c*152,y=95+r*104;g+=`<g id="XRt${i}" transform="translate(${x} ${y})"><rect width="140" height="94" rx="8" fill="url(#gScan)"/><path d="M40 16 C20 24 22 70 44 80 C60 80 64 60 62 30 C60 18 52 12 40 16Z M100 16 C120 24 118 70 96 80 C80 80 76 60 78 30 C80 18 88 12 100 16Z" fill="#7F9BC9" opacity=".7"/><circle id="XRs${i}" cx="${50+(i*13)%40}" cy="${40+(i*7)%30}" r="9" fill="#3A2A40" opacity=".85"/><g id="XRk${i}" opacity="0"><circle cx="118" cy="20" r="16" fill="#10B86B"/><path d="M110 20 L116 26 L127 14" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>`;}
  g+=human('dr1',{skin:'#F1C9A5',hair:'#5A3A26',hs:'short',shirt:'#2F7BFF',acc:['coat','glasses']})+human('dr2',{skin:'#C98F65',hair:'#1B1410',hs:'bun',shirt:'#10B86B',acc:['coat']});
  g+=`<g id="XR-map" transform="translate(1250 120)"><rect width="580" height="330" rx="24" fill="#1A2236"/><g transform="translate(-8 -20) scale(.37)">${dotMap(1.4).map(d=>`<circle cx="${d[0].toFixed(0)}" cy="${d[1].toFixed(0)}" r="5" fill="#3A4783"/>`).join('')}</g><g id="XR-pin"><circle r="14" fill="#FF4D5E"/><circle r="30" fill="none" stroke="#FF4D5E" stroke-width="4" id="XR-pr"/></g></g>`;
  svgAdd('XR',g);
  el('XR','XR-c','card','<div class="num" id="XR-n" style="position:absolute;left:34px;top:24px;font-size:96px">0</div><div style="position:absolute;left:36px;top:128px;font-weight:800;font-size:28px;color:#C9D2F2;white-space:nowrap" id="XR-sub">детей</div>','left:120px;top:780px;width:520px;height:180px');
  tx('XR','XR-h','Ни одной *опухоли.*',{x:690,y:830,size:88,g:'gg',cls:'h shadowT',color:'#141722'});
  pillD('XR','XR-r','наугад','#FF4D5E',1440,470);hit('xr_clean',8);flash('xr_none',.25);},
 r(t){const cl=T('xr_clean');for(let i=0;i<42;i++){const a=P(t,T('xr')+i*.025,.3,Ease.outBack),ci=cl+.2+i*.035;S($('XRt'+i),{x:110+(i%7)*152,y:95+Math.floor(i/7)*104,s:Math.max(.01,a),o:a});
   $('XRs'+i).setAttribute('opacity',(.85*(1-P(t,ci,.2))).toFixed(2));$('XRk'+i).setAttribute('opacity',P(t,ci+.1,.2).toFixed(2));}
  humanSet('dr1',{x:1600,y:860,s:.55,t,blinkK:1,mouth:t>cl?'O':'N',brow:t>cl?'S':'N',look:-.5,lookY:-1});humanSet('dr2',{x:1790,y:870,s:.53,t,blinkK:2,mouth:t>cl+.4?'O':'N',look:-.8,lookY:-1,aL:t>T('xr_none')?140:0});
  pop($('XR-c'),t,T('xr_42'),1e9,{dy:40});$('XR-n').textContent=Math.round(42*P(t,T('xr_42'),.8,Ease.outCubic));$('XR-sub').textContent=t>cl?'чистых снимков':'детей';
  $('XR-c').style.left=(t>T('xr_42')?120:120)+'px';
  slam($('XR-h'),t,T('xr_none'),1e9,{st:.08,sc:1.6});
  const mp=P(t,T('xr_pick')-.2,.4,Ease.outBack);S($('XR-map'),{x:1250,y:120+(1-mp)*300,s:1,o:clamp(mp*3)});
  const rr=P(t,T('xr_pick')+.2,1.8,Ease.outCubic),seq=[[-100,40],[2,48],[100,30],[-50,-15],[140,-30],[30,10],[77,43]];const k=Math.min(seq.length-1,Math.floor(rr*seq.length));
  const [lo,la]=seq[k];S($('XR-pin'),{x:-8+mx(lo)*.37,y:-20+my(la)*.37,s:1+.3*bell(t,T('xr_rand'),T('xr_rand')+.1,T('xr_rand')+.5),o:1});$('XR-pr').setAttribute('r',(20+14*Math.abs(Math.sin(t*4))).toFixed(1));
  pop($('XR-r'),t,T('xr_rand'),1e9,{dy:30});}});

// ---------------- 14. ВИДЕО С ДЕТЬМИ ----------------
defScene({id:'VD',k:'vd',inT:'whip',outT:'zoom',bg:'radial-gradient(circle at 50% 45%,#FFE3C9 0%,#F6C9A8 60%,#E9A88A 100%)',
 build(){let inner=`<rect x="-260" y="-460" width="520" height="920" fill="#EAF1FB"/><rect x="-260" y="140" width="520" height="320" fill="#C9D3E6"/>`;
  const KID=[['#F2B640','#1B1410'],['#2F7BFF','#5A3A26'],['#FF4F8B','#1B1410'],['#10B86B','#C98A3A']];
  KID.forEach(([c,h],i)=>inner+=`<g id="kd${i}">${human('k'+i,{skin:['#E9B98F','#C98F65','#F1C9A5','#D9A47A'][i],hair:h,hs:i%2?'short':'bun',shirt:c})}</g>`);
  inner+=human('mm',{skin:'#E2B48C',hair:'#1B1410',hs:'long',shirt:'#6A4BFF'});
  inner+=`<circle cx="-200" cy="-400" r="12" fill="#FF4D5E"/><text x="-178" y="-391" font-family="Inter Display" font-weight="800" font-size="26" fill="#FF4D5E">REC</text>`;
  svgAdd('VD',`<g id="VD-ph" transform="translate(620 540)">${phoneSVG('VDp',520,920,inner)}</g>`);
  el('VD','VD-v','card','<div class="num" id="VD-vn" style="position:absolute;left:30px;top:18px;font-size:78px">0</div><div style="position:absolute;left:32px;top:104px;font-weight:800;font-size:28px;color:#C9D2F2">просмотров</div>','left:1050px;top:560px;width:720px;height:160px');
  tx('VD','VD-h','Это видео посмотрит|*вся* *планета*',{x:1010,y:300,size:80,cls:'h shadowT',color:'#141722',g:'gp'});},
 r(t){const pp=P(t,T('vd')-.1,.5,Ease.outBack);S($('VD-ph'),{x:620,y:540+(1-pp)*600,s:1,o:clamp(pp*3)});
  for(let i=0;i<4;i++){const ph=((t*.35+i*.27)%1.2)/1.2,x=-320+ph*640,y=230-Math.abs(Math.sin(t*9+i))*30;humanSet('k'+i,{x,y,s:.42,t,blinkK:i,mouth:'H',aL:140+20*Math.sin(t*10+i),aR:140+20*Math.cos(t*10+i)});}
  humanSet('mm',{x:150,y:40,s:.62,t,blinkK:3,mouth:'S',brow:'S',tear:.9,closed:1,aL:120,aR:120});
  slam($('VD-h'),t,T('vd_world'),1e9,{st:.08,sc:1.5});pop($('VD-v'),t,T('vd_world')+.2,1e9,{dy:40});
  $('VD-vn').textContent=fmt(Math.round(2.3e9*P(t,T('vd_world')+.4,3,Ease.inOutCubic)));}});

// ---------------- 15. КУХНЯ ----------------
defScene({id:'KI',k:'ki',inT:'zoom',outT:'whip',bg:'linear-gradient(180deg,#3A2A2A 0%,#2A1E1E 100%)',
 build(){let g=`<rect x="1200" y="90" width="560" height="420" rx="16" fill="#0E1433"/>${'<g clip-path="url(#KIwin)">'}<clipPath id="KIwin"><rect x="1200" y="90" width="560" height="420" rx="16"/></clipPath><g transform="translate(1180 -80) scale(.32)">${nightCity('KI')}</g></g><rect x="1200" y="90" width="560" height="420" rx="16" fill="none" stroke="#5A4030" stroke-width="18"/><path d="M1480 90 L1480 510 M1200 300 L1760 300" stroke="#5A4030" stroke-width="10"/>`;
  g+=`<circle cx="960" cy="60" r="420" fill="url(#gWarm)"/><path d="M930 0 L990 0 L1010 80 L910 80Z" fill="#E8B04A"/>`;
  g+=human('ka',AIDANA_H)+human('ke',ERLAN);
  g+=`<rect x="200" y="790" width="1520" height="40" rx="12" fill="#8A5A3A"/><rect x="200" y="830" width="1520" height="300" fill="#6A442C"/>`;
  g+=`<g transform="translate(960 760)"><ellipse cx="0" cy="22" rx="70" ry="14" fill="#5A3020" opacity=".4"/><path d="M-50 20 C-60 -40 60 -40 50 20Z" fill="#2F7BFF"/><path d="M50 -10 C80 -10 84 10 60 16" stroke="#2F7BFF" stroke-width="10" fill="none"/><circle cy="-34" r="10" fill="#2F7BFF"/></g>`;
  g+=`<g transform="translate(700 772)"><path d="M-36 0 L36 0 L28 26 L-28 26Z" fill="#F4F0E6"/><path d="M-30 4 L30 4" stroke="#C88A3A" stroke-width="6"/></g><g transform="translate(1220 772)"><path d="M-36 0 L36 0 L28 26 L-28 26Z" fill="#F4F0E6"/><path d="M-30 4 L30 4" stroke="#C88A3A" stroke-width="6"/></g>`;
  g+=`<g id="KI-ph" transform="translate(860 640) rotate(-10)">${phoneSVG('KIp',100,180,'<rect x="-50" y="-90" width="100" height="180" fill="#EAF1FB"/><circle cx="-10" cy="10" r="16" fill="#F2B640"/><circle cx="20" cy="30" r="12" fill="#2F7BFF"/>')}</g>`;
  g+=`<g id="KI-trap" transform="translate(1500 940)"><rect x="-150" y="-20" width="300" height="60" rx="8" fill="#C8955A"/><path d="M-120 -20 L-120 -90 L120 -90 L120 -20" stroke="#9AA0A8" stroke-width="10" fill="none"/><path d="M-30 -20 L10 -70 L60 -20Z" fill="#FFC53D"/><circle cx="10" cy="-40" r="7" fill="#E8A92A"/><circle cx="34" cy="-30" r="5" fill="#E8A92A"/></g>`;
  svgAdd('KI',g);pillD('KI','KI-n','Ерлан · инженер на пенсии','#C9CCD2',1240,560);
  el('KI','KI-q','quote','«Бесплатный сыр, дочка,<br>бывает только в мышеловке»','left:420px;top:90px;white-space:normal');hit('ki_q',6);},
 r(t){humanSet('ka',{x:620,y:520,s:1.1,t,blinkK:.5,look:.8,mouth:t<T('ki_long')?'H':'N',aR:t<T('ki_q')?70:10});
  const er=t>T('ki_long')&&t<T('ki_q');humanSet('ke',{x:1300,y:530,s:1.15,t,blinkK:1.7,look:er?-.4:-.8,lookY:er?1:0,mouth:t>T('ki_q')?'N':'F',brow:t>T('ki_q')?'S':'N',hr:er?6:0});
  S($('KI-ph'),{x:lerp(860,980,P(t,T('ki')+.3,.8)),y:640,r:-10,o:1-P(t,T('ki_q'),.4)});
  pop($('KI-n'),t,T('ki_er'),T('ki_q')-.1,{dy:30});pop($('KI-q'),t,T('ki_q'),1e9,{dy:40});
  const tp=P(t,T('ki_q')+.6,.5,Ease.outBack);S($('KI-trap'),{x:1500,y:940,s:Math.max(.01,tp),o:tp});}});

// ---------------- 16. ООН ----------------
defScene({id:'UN',k:'un',inT:'whip',outT:'whip',bg:'radial-gradient(circle at 50% 30%,#2D3B66 0%,#141B36 60%,#090C1C 100%)',
 build(){let g=`<rect x="560" y="60" width="800" height="380" rx="20" fill="#0B0F1E" stroke="#2B3150" stroke-width="8"/>${maskHead('UNm')}`;
  g+=`<path d="M260 980 C260 560 1660 560 1660 980" stroke="#E8E0C8" stroke-width="70" fill="none"/><path d="M260 980 C260 560 1660 560 1660 980" stroke="#C9BFA4" stroke-width="10" fill="none" transform="translate(0 30)"/>`;
  seed=4;for(let i=0;i<15;i++){const a=Math.PI*(1.05+.9*i/14),x=960+Math.cos(a)*720,y=980+Math.sin(a)*420;g+=`<g id="UNd${i}" transform="translate(${x.toFixed(0)} ${(y-40).toFixed(0)}) scale(.55)"><path d="M-70 120 C-70 30 -40 0 0 0 C40 0 70 30 70 120Z" fill="${['#2E3A66','#46528A','#5A4A3A','#3A5A4A'][i%4]}"/><circle cy="-46" r="46" fill="${['#E9B98F','#C98F65','#8C5A3C','#F1C9A5'][i%4]}"/><g id="UNb${i}" opacity="0"><rect x="-60" y="-190" width="120" height="70" rx="20" fill="#fff"/><text x="0" y="-145" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="40" fill="#C8323B">!</text></g></g>`;}
  g+=`<g id="UN-clk" transform="translate(1650 230)"><circle r="120" fill="#F4F6FA"/><circle r="120" fill="none" stroke="#2B3150" stroke-width="10"/><line id="UNh" x1="0" y1="0" x2="0" y2="-60" stroke="#141722" stroke-width="10" stroke-linecap="round"/><line id="UNmn" x1="0" y1="0" x2="0" y2="-95" stroke="#E0453F" stroke-width="6" stroke-linecap="round"/><circle r="10" fill="#141722"/></g>`;
  svgAdd('UN',g);chipD('UN','UN-chip','Совбез ООН · экстренное заседание',120,60);
  el('UN','UN-c','card','<div class="num" style="position:absolute;left:30px;top:22px;font-size:72px">14 ч споров</div><div style="position:absolute;left:32px;top:104px;font-weight:800;font-size:30px;color:#FF8A8A">0 решений</div>','left:1380px;top:400px;width:450px;height:160px');
  pillD('UN','UN-p0','«это вторжение»','#FF4D5E',120,240);pillD('UN','UN-p1','«это шанс»','#10B86B',120,340);pillD('UN','UN-p2','послы — к леднику','#F2B640',120,440);},
 r(t){maskSet('UNm',{x:960,y:250,s:1.8,o:1,slit:1,t});
  for(let i=0;i<15;i++){$('UNb'+i).setAttribute('opacity',(t>T('un_sc')+.5&&Math.sin(t*3+i*2.1)>.55?1:0).toString());}
  const cp=P(t,T('un_14')-.2,.5,Ease.outBack),sp=P(t,T('un_14'),2.2,Ease.inOutCubic);S($('UN-clk'),{x:1650,y:230,s:Math.max(.01,cp),o:cp});
  $('UNmn').setAttribute('transform',`rotate(${(sp*14*360).toFixed(1)})`);$('UNh').setAttribute('transform',`rotate(${(sp*14*30).toFixed(1)})`);
  pop($('UN-chip'),t,T('un_sc'),1e9,{dy:20});pop($('UN-c'),t,T('un_14')+.4,1e9,{dy:40});
  ['un_inv','un_ch','un_amb'].forEach((k,i)=>pop($('UN-p'+i),t,T(k),1e9,{dx:-40,dy:0}));}});

// ---------------- 17. ВОРОТА ГОРОДА ----------------
defScene({id:'GT',k:'gt',inT:'whip',outT:'zoom',bg:dawnBG(),
 build(){let g=`<g id="GT-ext">${dawnSVG('GT')}<g transform="translate(960 760)"><rect x="-420" y="-640" width="840" height="660" fill="#0C0F1A"/><path d="M-200 0 L-200 -360 C-200 -480 200 -480 200 -360 L200 0Z" fill="#1B2033"/>
   <g id="GT-dl"><path d="M-200 0 L-200 -360 C-200 -420 -120 -470 0 -476 L0 0Z" fill="#141826" stroke="url(#gRgGold)" stroke-width="5"/></g><g id="GT-dr"><path d="M200 0 L200 -360 C200 -420 120 -470 0 -476 L0 0Z" fill="#141826" stroke="url(#gRgGold)" stroke-width="5"/></g>
   <path d="M-200 0 L-200 -360 C-200 -480 200 -480 200 -360 L200 0" fill="none" stroke="url(#gRgGold)" stroke-width="10"/><ellipse id="GT-light" cx="0" cy="-200" rx="160" ry="260" fill="url(#gGoldGlow)" opacity="0"/></g>`;
  for(let i=0;i<4;i++)g+=human('ph'+i,{skin:['#F1C9A5','#C98F65','#E9B98F','#8C5A3C'][i],hair:['#5A3A26','#1B1410','#C98A3A','#1B1410'][i],hs:['short','pony','short','bun'][i],shirt:'#5A6BB0',acc:['coat',i%2?'glasses':'x']});
  g+=`</g><g id="GT-int"><rect x="-80" y="-80" width="2080" height="1240" fill="#07080F"/>${Array.from({length:9},(_,i)=>`<path d="M960 560 L${-400+i*340} 1200" stroke="url(#gRgGold)" stroke-width="3" opacity=".5"/>`).join('')}${Array.from({length:7},(_,i)=>`<ellipse cx="960" cy="${600+i*80}" rx="${200+i*260}" ry="${20+i*24}" fill="none" stroke="#F2B640" stroke-width="2" opacity="${.5-i*.05}"/>`).join('')}
   ${[0,1,2,3,4,5].map(i=>`<circle id="GTr${i}" cx="960" cy="420" r="10" fill="none" stroke="#7FE3FF" stroke-width="4"/>`).join('')}
   ${[0,1,2].map(i=>`<g transform="translate(${360+i*600} 820)"><rect x="-150" y="-110" width="300" height="190" rx="16" fill="#151927" stroke="#2B3150" stroke-width="4"/><polyline id="GTw${i}" fill="none" stroke="#4FD98F" stroke-width="4"/></g>`).join('')}</g>`;
  svgAdd('GT',g);chipD('GT','GT-chip','Физики из Женевы',120,96);
  tx('GT','GT-h','Внутри — *никого.*|Только *гул.*',{x:960,y:120,size:96,center:true,g:'gb'});},
 r(t){const ins=t>T('gt_in')-.1;$('GT-ext').setAttribute('opacity',ins?0:1);$('GT-int').setAttribute('opacity',ins?P(t,T('gt_in')-.1,.3):0);
  const op=P(t,T('gt_open'),1.2,Ease.inOutCubic);$('GT-dl').setAttribute('transform',`translate(${(-190*op).toFixed(1)} 0) scale(${(1-.4*op).toFixed(3)} 1)`);$('GT-dr').setAttribute('transform',`translate(${(190*op).toFixed(1)} 0) scale(${(1-.4*op).toFixed(3)} 1)`);
  $('GT-light').setAttribute('opacity',op.toFixed(3));
  for(let i=0;i<4;i++){const w=P(t,T('gt')+i*.2,4,Ease.lin);humanSet('ph'+i,{x:300+i*140+w*300,y:930,s:.32,t,blinkK:i,mouth:t>T('gt_open')?'O':'N',aL:15*Math.sin(t*6+i),aR:15*Math.cos(t*6+i)});}
  pop($('GT-chip'),t,T('gt')+.1,T('gt_in'),{dy:20});
  for(let i=0;i<6;i++){const ph=((((t-T('gt_hum'))*.6+i/6)%1)+1)%1;const on=t>T('gt_hum');$('GTr'+i).setAttribute('r',(10+ph*900).toFixed(0));$('GTr'+i).setAttribute('opacity',on?(.7*(1-ph)).toFixed(3):0);}
  for(let i=0;i<3;i++){let pts=[];const on=t>T('gt_rec')+i*.2;for(let k=0;k<=56;k++)pts.push(`${(-140+k*5)},${(on?Math.sin(k*.5+t*8+i)*(30+20*Math.sin(t*2+i))*Math.sin(k*.11):0).toFixed(1)}`);$('GTw'+i).setAttribute('points',pts.join(' '));}
  slam($('GT-h'),t,T('gt_in')+.2,1e9,{st:.08,sc:1.5});}});

// ---------------- 18. РАКЕТЫ ----------------
defScene({id:'MS',k:'ms',inT:'zoom',outT:'whip',bg:dawnBG(),
 build(){let g=dawnSVG('MS')+citySVG('c5',BASE)+regent('rgM');g+=`<ellipse cx="960" cy="930" rx="700" ry="110" fill="url(#gLake)"/>`;
  for(let i=0;i<10;i++)g+=`<path id="MSt${i}" fill="none" stroke="#F4F6FA" stroke-width="10" stroke-linecap="round" opacity=".7"/>${missile('ms'+i)}<ellipse id="MSs${i}" cx="0" cy="0" rx="10" ry="4" fill="none" stroke="#fff" stroke-width="3" opacity="0"/>`;
  svgAdd('MS',g);chipD('MS','MS-chip','Удар обычным оружием',120,96);
  tx('MS','MS-h','Он даже|*не* *заметил.*',{x:114,y:170,size:92});hit('ms_stop',10);},
 r(t){citySet('c5',BASE,t,-1,0,-1);regentSet('rgM',{x:965,y:640,s:.22,o:1,slit:1,t});pop($('MS-chip'),t,T('ms_strike'),1e9,{dy:20});
  const up=T('ms_up'),st=T('ms_stop');
  for(let i=0;i<10;i++){const side=i%2?1:-1,x0=960+side*(900+(i%5)*40),y0=1150,hx=960+side*(150+(i*53)%420),hy=200+(i*71)%260;
   const fly=clamp((Math.min(t,st)-up-i*.08)/(st-up-i*.08)),e=Ease.outCubic(fly);const x=lerp(x0,hx,e),y=lerp(y0,hy,e)-Math.sin(e*Math.PI)*120;
   const dn=P(t,T('ms_lake')+i*.18,1.4,Ease.inOutCubic),lx=960+side*((i*37)%520),ly=930+((i*13)%60)-30;
   const X=lerp(x,lx,dn),Y=lerp(y+(t>st?6*Math.sin(t*3+i):0),ly,dn),ang=t<st?Math.atan2(hy-y0,hx-x0)*180/Math.PI+90:lerp(0,180,dn);
   S($('ms'+i),{x:X,y:Y,s:.9,r:ang,o:(fly>0?1:0)*(1-P(t,T('ms_lake')+i*.18+1.35,.15))});$('ms'+i+'-f').setAttribute('opacity',t<st?1:0);
   $('MSt'+i).setAttribute('d',fly>0?`M${x0} ${y0} Q${lerp(x0,hx,.5)} ${lerp(y0,hy,.5)-120} ${x.toFixed(0)} ${y.toFixed(0)}`:'');$('MSt'+i).setAttribute('opacity',(.6*(1-P(t,st+.5,1.5))).toFixed(2));
   const sp=P(t,T('ms_lake')+i*.18+1.35,.8);$('MSs'+i).setAttribute('cx',lx);$('MSs'+i).setAttribute('cy',ly);$('MSs'+i).setAttribute('rx',(10+sp*70).toFixed(0));$('MSs'+i).setAttribute('ry',(4+sp*18).toFixed(0));$('MSs'+i).setAttribute('opacity',(sp>0?1-sp:0).toFixed(2));}
  slam($('MS-h'),t,T('ms_notice'),1e9,{st:.08,sc:1.6});}});

// ---------------- 19. ХАКЕРЫ ----------------
defScene({id:'HKR',k:'hk',inT:'whip',outT:'zoom',bg:'linear-gradient(180deg,#06090F 0%,#0B1118 100%)',
 build(){let g='';for(let i=0;i<5;i++){const x=120+i*350,y=120+(i%2)*60;g+=`<g transform="translate(${x} ${y})"><rect width="320" height="220" rx="12" fill="#0A1A12" stroke="#1E2C24" stroke-width="10"/><clipPath id="HKc${i}"><rect width="320" height="220" rx="12"/></clipPath><g clip-path="url(#HKc${i})"><g id="HKcode${i}">${Array.from({length:16},(_,k)=>`<rect x="${14+(k*37)%60}" y="${12+k*26}" width="${80+(k*53+i*31)%200}" height="10" rx="5" fill="#2BD67B" opacity=".7"/>`).join('')}</g><g id="HKm${i}" opacity="0"><rect width="320" height="220" fill="#0B0B12"/><text x="160" y="140" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="80" fill="#F2B640">Мило</text></g></g></g>`;}
  for(let i=0;i<3;i++)g+=human('hx'+i,{skin:['#F1C9A5','#C98F65','#E9B98F'][i],hair:'#1B1410',hs:'hood',shirt:['#2A2F3C','#3A2F4C','#22303C'][i]});
  g+=`<rect x="-80" y="900" width="2080" height="300" fill="#141A22"/>`;svgAdd('HKR',g);
  chipD('HKR','HK-chip','Лучшие хакеры мира',120,560);el('HKR','HK-clk','card','<div class="num" id="HK-ct" style="position:absolute;left:28px;top:20px;font-size:70px">00:00</div><div style="position:absolute;left:30px;top:98px;font-weight:800;font-size:26px;color:#C9D2F2">попытка взлома</div>','left:1440px;top:560px;width:380px;height:150px');
  hit('hk_word',12);flash('hk_word',.25);},
 r(t){const w=T('hk_word');for(let i=0;i<5;i++){$('HKcode'+i).setAttribute('transform',`translate(0 ${(-((t*120+i*60)%200)).toFixed(0)})`);$('HKm'+i).setAttribute('opacity',P(t,w-.15+i*.06,.1).toFixed(2));}
  [['hx0',420,700],['hx1',960,720],['hx2',1500,700]].forEach(([id,x,y],i)=>humanSet(id,{x,y,s:.85,t,blinkK:i,look:0,lookY:-1,mouth:t>w?(i===1?'O':'F'):'F',brow:t>w?'S':'A',aL:t>w&&i===2?160:30+8*Math.sin(t*20+i),aR:30+8*Math.cos(t*22+i)}));
  pop($('HK-chip'),t,T('hk')+.1,1e9,{dy:20});pop($('HK-clk'),t,T('hk_try'),1e9,{dy:30});
  $('HK-ct').textContent=t<T('hk_40')?'00:'+String(Math.floor((t-T('hk_try'))*7)%60).padStart(2,'0'):'00:'+String(Math.min(40,Math.floor(10+(t-T('hk_40'))*20))).padStart(2,'0');}});
