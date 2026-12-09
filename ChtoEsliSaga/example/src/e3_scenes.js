// =====================================================================
// Сцены 22–31: через год, второй вопрос, подсчёт, город гаснет, заправка,
// что осталось, последние слова, монета, чай, финал
// =====================================================================

// ---------------- 22. ЧЕРЕЗ ГОД: пустая улица, рука в руке, 3-2-1 ----------------
let YR_ST=null;
defScene({id:'YR',k:'yr',inT:'whip',outT:'cut',push:false,bg:'#2A2F5A',
 build(){YR_ST=Wstreet('YRs',{night:true,seedv:23,people:false,cars:false});
  svgAdd('YR',`<g id="YR-st">${YR_ST.svg}</g><g id="YR-in" opacity="0"><rect x="0" y="0" width="1920" height="1080" fill="#141522"/><circle cx="960" cy="200" r="520" fill="url(#gWarm)" opacity=".35"/>${sofa(960,800)}${human('yra',AIDANA_H)}${human('yre',ERLAN)}<circle id="YR-hd" cx="975" cy="760" r="30" fill="#E2B48C"/></g>`);
  chipD('YR','YR-chip','Ровно через год',120,96);tx('YR','YR-h','Улицы *снова* пустеют',{x:114,y:170,size:96});
  el('YR','YR-big','h ctr num','<span class="gold" id="YR-bn">3</span>','left:960px;top:220px;font-size:520px;z-index:6');['cd3','cd2','cd1'].forEach(k=>hit(k,12));},
 r(t){const hand=T('yr_hand')-.15;WstreetSet(YR_ST,t,{pan:lerp(0,200,clamp((t-T('yr'))/8)),disk:1});
  $('YR-st').setAttribute('opacity',(1-P(t,hand,.3)).toFixed(3));$('YR-in').setAttribute('opacity',(P(t,hand,.3)*(1-.6*P(t,T('cd3')-.3,1))).toFixed(3));
  humanSet('yra',{x:780,y:470,s:.95,t,blinkK:.5,closed:t>T('cd2')?1:0,look:.5,brow:'S',aR:30});humanSet('yre',{x:1140,y:470,s:1,t,blinkK:1.7,closed:t>T('cd1')?1:0,look:-.5,brow:'S',aL:30});
  pop($('YR-chip'),t,T('yr'),hand,{dy:20});slam($('YR-h'),t,T('yr')+.6,hand,{st:.08,sc:1.6});
  const K=['cd3','cd2','cd1'];let cur=-1;K.forEach((k,i)=>{if(t>=T(k)-.05)cur=i;});const b=$('YR-big');
  if(cur<0)b.style.opacity=0;else{const tk=T(K[cur])-.05,pp=P(t,tk,.25,Ease.outBack);b.style.opacity=clamp((t-tk)*8).toFixed(3);b.style.transform=`scale(${lerp(1.6,1,pp).toFixed(3)})`;$('YR-bn').textContent=String(3-cur);}}});

// ---------------- 23. ВТОРОЙ ВОПРОС ----------------
defScene({id:'Q2',k:'r3',inT:'cut',outT:'none',push:false,lead:1.0,bg:'#000',
 build(){svgAdd('Q2',`<ellipse id="Q2-gl" cx="960" cy="420" rx="420" ry="90" fill="url(#gSlitGlow)" opacity="0"/><rect id="Q2-sl" x="760" y="408" width="400" height="24" rx="12" fill="#E9FDFF" opacity="0"/>`);tx('Q2','Q2-h','Да или нет?',{x:960,y:640,size:130,center:true});},
 r(t){const a=P(t,T('r3')-.7,.7);$('Q2-sl').setAttribute('opacity',a.toFixed(3));$('Q2-gl').setAttribute('opacity',(a*(.7+.3*Math.sin(t*6))).toFixed(3));slam($('Q2-h'),t,T('r3')+.1,1e9,{st:.2,sc:1.3});}});

// ---------------- 24. ПОДСЧЁТ ----------------
defScene({id:'CT',k:'ct',inT:'cut',outT:'whip',push:false,bg:'radial-gradient(circle at 50% 45%,#141A3A 0%,#05060E 75%)',
 build(){svgAdd('CT',`<g id="CT-g" transform="translate(960 470)">${globeSVG('CTg',280,{dot:'#5A6BB0'})}</g>`);
  el('CT','CT-num','h ctr num','<span id="CT-nt" style="color:#7FA8FF">49%</span>','left:960px;top:240px;font-size:330px');
  el('CT','CT-lab','h ctr','<span style="color:#fff">сказали <span style="color:#7FA8FF">«нет»</span></span>','left:960px;top:640px;font-size:110px');
  el('CT','CT-p','pillD','<span class="dot" style="background:#9FB0E8"></span>подсчёт · 4 секунды','left:760px;top:900px');hit('n52',22);flash('n52',.35);},
 r(t){const n0=T('n49')||T('ct')+1.4;const g=1-P(t,n0-.2,.4);$('CT-g').setAttribute('opacity',g.toFixed(3));if(g>0)globeSet('CTg',280,t*20,{size:3.2,colorFn:(i)=>Math.sin(i*12.9898+Math.floor(t*12)*78.233)>0?'#F2B640':'#2F7BFF'});
  pop($('CT-p'),t,T('ct'),n0,{dy:20});const K=['n49','n50','n51','n52'],V=['49%','50%','51%','52%'];let cur=-1;K.forEach((k,i)=>{if(t>=T(k)-.05)cur=i;});
  const e=$('CT-num');if(cur<0)e.style.opacity=0;else{const tk=T(K[cur])-.05,pp=P(t,tk,.25,Ease.outBack);e.style.opacity=clamp((t-tk)*8).toFixed(3);e.style.transform=`scale(${lerp(cur===3?1.9:1.4,1,pp).toFixed(3)})`;$('CT-nt').textContent=V[cur];$('CT-nt').style.color=cur===3?'#4F9BFF':'#7FA8FF';}
  pop($('CT-lab'),t,T('n52')+.3,1e9,{dy:30});}});

// ---------------- 25. ГНЕВ? ГОРОД ГАСНЕТ ----------------
defScene({id:'WR',k:'wr',inT:'whip',outT:'whip',bg:'linear-gradient(180deg,#04061A 0%,#0E1540 46%,#25316C 74%,#34437F 100%)',
 build(){svgAdd('WR',`${Wglacier('WRg')}${regent('rgW')}`);tx('WR','WR-h1','Мир ждёт *гнева*',{x:114,y:120,size:100,g:'gr'});tx('WR','WR-h2','Его закон запрещает вредить —|*даже* *ему* *самому*',{x:114,y:120,size:84});
  tx('WR','WR-h3','Башня *за* *башней*',{x:114,y:120,size:100});},
 r(t){const d=P(t,T('go'),3.2,Ease.inOutCubic);WglacierSet('WRg',t,{hum:1-d,dark:d});regentSet('rgW',{x:1480,y:560,s:.42,slit:1-.5*d,t});
  slam($('WR-h1'),t,T('wr'),T('wr_law')-.15,{st:.08,sc:1.6});slam($('WR-h2'),t,T('wr_law'),T('go')-.15,{st:.07,sc:1.5});slam($('WR-h3'),t,T('go'),1e9,{st:.08,sc:1.6});}});
let GS_ST=null;
defScene({id:'GS',k:'go_disk',inT:'whip',outT:'whip',push:false,bg:'#B9D3EA',
 build(){GS_ST=Wstreet('GSs',{seedv:23});svgAdd('GS',`<g id="GS-st">${GS_ST.svg}</g><g id="GS-gas" opacity="0">${Wgas('GSg')}</g>`);
  const cs=[];let g='';for(let k=0;k<7;k++){const c=WcarD('GSq'+k,['sedan','suv','hatch','sedan','taxi','suv','sedan'][k],k===4?'#F2C230':pick(CARCOL));g+=c.svg;cs.push(c);}
  $('GS-gas').insertAdjacentHTML('beforeend',`<g id="GS-q">${g}</g>`);GS_Q=cs;
  el('GS','GS-scrim','scrim','','opacity:.9');tx('GS','GS-h1','Диски на крышах *темнеют*',{x:114,y:120,size:90});tx('GS','GS-h2','Снова *очередь* на заправку',{x:114,y:120,size:90});},
 r(t){const g=T('go_cars')-.15;WstreetSet(GS_ST,t,{pan:lerp(0,200,clamp((t-T('go_disk'))/6)),disk:1-P(t,T('go_disk')+.3,1.6),carK:1-P(t,T('go_disk')+.6,1.6)});
  $('GS-st').setAttribute('opacity',(1-P(t,g,.3)).toFixed(3));$('GS-gas').setAttribute('opacity',P(t,g,.3).toFixed(3));
  GS_Q.forEach((c,k)=>{const x=1500-k*300+18*Math.max(0,Math.sin(t*.6-k*.4));$('GSq'+k).setAttribute('transform',`translate(${f1(x)} ${k%2?1000:960}) scale(.86)`);});
  slam($('GS-h1'),t,T('go_disk'),g,{st:.08,sc:1.6});slam($('GS-h2'),t,g+.15,1e9,{st:.08,sc:1.6});}});
let GS_Q=[];

// ---------------- 26. ЧТО ОСТАЛОСЬ ----------------
defScene({id:'ST',k:'st',inT:'whip',outT:'zoom',push:false,bg:'#E6F0EE',
 build(){svgAdd('ST',`<g id="ST-a">${Wward('STw')}${[0,1,2].map(i=>human('stk'+i,{skin:pick(SKIN),hair:pick(HAIR),hs:['short','bun','pony'][i],shirt:['#E0453F','#3A6EA8','#F2B640'][i]})).join('')}</g>
   <g id="ST-b" opacity="0">${Wvillage('STv')}<g transform="translate(980 880)">${[...Array(9)].map((_,k)=>`<g transform="translate(${(k%5)*90-(k>4?-45:0)} ${k>4?-70:0})"><path d="M-40 0 C-46 -60 -30 -86 0 -86 C30 -86 46 -60 40 0Z" fill="#E9DCC0" stroke="#B9A47A" stroke-width="3"/><path d="M-10 -86 L0 -100 L10 -86" stroke="#B9A47A" stroke-width="4" fill="none"/></g>`).join('')}</g></g>
   <g id="ST-c" opacity="0">${Wlab('STl')}${human('stl',LINA)}<rect x="300" y="800" width="1400" height="300" fill="#2C3450"/></g>`);
  tx('ST','ST-h1','Рак *не* *вернулся*',{x:114,y:120,size:100,g:'gg'});tx('ST','ST-h2','Пшеница *уже* *собрана*',{x:114,y:120,size:100});
  el('ST','ST-ar','card','<div style="position:absolute;left:30px;top:24px;font-weight:900;font-size:40px;color:#fff;white-space:nowrap">archive_11_earths</div><div style="position:absolute;left:30px;top:84px;font-weight:700;font-size:26px;color:#9FB0E8">вся физика его энергии</div><div class="num" style="position:absolute;left:30px;top:146px;font-size:64px;color:#F2B640">≈ 20 лет</div><div style="position:absolute;left:30px;top:220px;font-weight:700;font-size:24px;color:#C9D2F2">и мы сможем сами</div>','left:1240px;top:180px;width:560px;height:280px');
  el('ST','ST-scrim','scrim2','','opacity:1');},
 r(t){const b=T('st_wheat')-.15,c=T('st_arch')-.15;$('ST-a').setAttribute('opacity',(1-P(t,b,.3)).toFixed(3));$('ST-b').setAttribute('opacity',(P(t,b,.3)*(1-P(t,c,.3))).toFixed(3));$('ST-c').setAttribute('opacity',P(t,c,.3).toFixed(3));
  [0,1,2].forEach(i=>{const run=(t*240+i*500)%2400-300;humanSet('stk'+i,{x:run,y:640+Math.abs(Math.sin(t*9+i))*-20,s:.45,t,mouth:'O',blinkK:i,brow:'N',aL:60,aR:60});});
  document.querySelectorAll('#STv-wheat .whs').forEach((e,i)=>e.setAttribute('transform','scale(1 0.08)'));
  humanSet('stl',{x:960,y:520,s:.85,t,blinkK:.6,mouth:'H',look:.3});
  slam($('ST-h1'),t,T('st'),b,{st:.08,sc:1.6});slam($('ST-h2'),t,b+.15,c,{st:.08,sc:1.6});pop($('ST-ar'),t,c+.2,1e9,{dx:40,dy:0});}});

// ---------------- 27. ПОСЛЕДНИЕ СЛОВА ----------------
const R4S=[['r4','Одиннадцать миров сказали мне «да». Навсегда.'],['r4_first','Вы первые, кто взял подарки и не отдал себя.'],['r4_long','Я искал вас очень долго.']];
defScene({id:'R4',k:'lw',inT:'whip',outT:'cut',push:false,bg:'linear-gradient(180deg,#04061A 0%,#0E1540 46%,#25316C 74%,#34437F 100%)',
 build(){svgAdd('R4',`${Wglacier('R4g')}${regent('rgL')}`);R4S.forEach(([k,s],i)=>subt('R4','R4-s'+i,s));tx('R4','R4-h','Последняя *фраза*',{x:114,y:120,size:96});},
 r(t){WglacierSet('R4g',t,{hum:0,dark:1});const z=P(t,T('r4')-.6,6,Ease.inOutCubic);regentSet('rgL',{x:960,y:lerp(560,260,z),s:lerp(.42,.95,z),slit:1,t});
  slam($('R4-h'),t,T('lw'),T('r4')-.4,{st:.08,sc:1.6});R4S.forEach(([k],i)=>subSet('R4-s'+i,t,T(k)-.05,i<2?T(R4S[i+1][0])-.1:T('gone')-.4));}});

// ---------------- 28. МОНЕТА ----------------
defScene({id:'GO',k:'gone',inT:'cut',outT:'whip',push:false,bg:'linear-gradient(180deg,#1A2A5A 0%,#6A86C0 60%,#DDE8F8 100%)',
 build(){seed=9;let g=ridge(560,260,14,'#3D4E86','#F4F7FC',.8)+`<path d="M-120 1200 L-120 760 C400 700 1500 700 2040 760 L2040 1200Z" fill="url(#gIceD)"/>`;
  for(let i=0;i<14;i++){const x=rnd()*1900,y=780+rnd()*260;g+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} q ${40+rnd()*60} ${(rnd()*10).toFixed(0)} ${120+rnd()*120} ${(-6+rnd()*12).toFixed(0)}" stroke="#AFC0E0" stroke-width="${2+rnd()*3}" fill="none" opacity=".7"/>`;}
  g+=`<ellipse cx="960" cy="860" rx="160" ry="26" fill="#000" opacity=".15"/>`+coinSVG('GOc',90);svgAdd('GO',g);
  tx('GO','GO-h','Он исчез так же,|*как* *пришёл*',{x:114,y:120,size:96});tx('GO','GO-h2','Одна *золотая* *монета*',{x:114,y:340,size:76});},
 r(t){const z=P(t,T('gone'),5,Ease.inOutCubic);coinSet('GOc',{x:960,y:lerp(800,620,z),s:lerp(.7,1.8,z),spin:Math.min(.0,0)+.2*Math.sin(t*.8),t});
  slam($('GO-h'),t,T('gone')+.1,1e9,{st:.08,sc:1.6});slam($('GO-h2'),t,T('gone_coin'),1e9,{st:.08,sc:1.5});}});

// ---------------- 29. ЧАЙ И СПОР ----------------
defScene({id:'TE',k:'tea',inT:'whip',outT:'zoom',push:false,bg:'#E2D2B6',
 build(){svgAdd('TE',`${Wkitchen('TEk',{night:true})}${human('tea',AIDANA_H)}${human('tee',ERLAN)}${teaTable('TEt')}`);
  bubble('TE','TE-b1','Я была права!',{me:true,x:430,y:220});bubble('TE','TE-b2','Нет, я был прав!',{x:1150,y:200});bubble('TE','TE-b3','Нет, я!',{me:true,x:520,y:320});
  chipD('TE','TE-chip','Алматы · вечер',120,96);},
 r(t){$('TEk-steam').setAttribute('opacity',(.6+.3*Math.sin(t*3)).toFixed(2));const ph=(t*.9)%3;
  humanSet('tea',{x:560,y:470,s:.95,t,blinkK:.5,mouth:ph<1.2?(Math.sin(t*15)>0?'O':'H'):'H',brow:ph<1.2?'A':'N',look:.6,aR:ph<1.2?45:15});
  humanSet('tee',{x:1020,y:470,s:1,t,blinkK:1.7,mouth:ph>=1.2&&ph<2.4?(Math.sin(t*15)>0?'O':'H'):'H',brow:ph>=1.2&&ph<2.4?'A':'N',look:-.6,aL:ph>=1.2&&ph<2.4?45:15});
  pop($('TE-chip'),t,T('tea'),1e9,{dy:20});pop($('TE-b1'),t,T('tea')+1.0,1e9,{dy:20});pop($('TE-b2'),t,T('tea')+2.2,1e9,{dy:20});pop($('TE-b3'),t,T('tea')+3.4,1e9,{dy:20});}});

// ---------------- 30. ФИНАЛ ----------------
defScene({id:'FN',k:'fin',inT:'zoom',outT:'none',push:false,lead:.3,bg:'radial-gradient(circle at 50% 38%,#1B2257 0%,#090C22 60%,#04050D 100%)',
 build(){svgAdd('FN',maskHead('FNm'));
  tx('FN','FN-1','Он предложил *вылечить* *рак.*',{x:960,y:110,size:86,center:true,g:'gg'});tx('FN','FN-2','Взамен — *Землю.*',{x:960,y:220,size:120,center:true});
  tx('FN','FN-3','Мы сказали *«да».*',{x:960,y:420,size:110,center:true});tx('FN','FN-4','А потом вспомнили,|как говорить *«нет».*',{x:960,y:580,size:110,center:true,g:'gs'});
  tx('FN','FN-5','А ты бы смог *передумать?*',{x:960,y:180,size:110,center:true});
  tx('FN','FN-6','Напиши в *комментариях*',{x:960,y:430,size:80,center:true});
  el('FN','FN-sub','h ctr','<span style="display:inline-block;padding:22px 64px;border-radius:999px;background:#E0453F;color:#fff">Подписаться</span>','left:960px;top:600px;font-size:64px');
  tx('FN','FN-7','Следующее «что если» — *уже* *в* *работе*',{x:960,y:800,size:58,center:true});},
 r(t){const c=T('cta')-.15;slam($('FN-1'),t,T('fin'),c,{st:.08,sc:1.5});slam($('FN-2'),t,T('fin_earth'),c,{st:.1,sc:1.8});slam($('FN-3'),t,T('fin_yes'),c,{st:.08,sc:1.5});slam($('FN-4'),t,T('fin_no'),c,{st:.08,sc:1.5});
  slam($('FN-5'),t,T('cta'),1e9,{st:.08,sc:1.6});slam($('FN-6'),t,T('cta_com'),1e9,{st:.08,sc:1.4});pop($('FN-sub'),t,T('cta_sub'),1e9,{dy:30});slam($('FN-7'),t,T('cta_sub')+.6,1e9,{st:.05,sc:1.3});
  const m=P(t,T('cta_sub')+2.5,1.5,Ease.outCubic);maskSet('FNm',{x:960,y:540,s:lerp(.6,3,m),o:m*.5,slit:1,t});}});
