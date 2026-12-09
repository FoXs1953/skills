// =====================================================================
// «Сделка. Финал» — сцены 1–9: цифра, напоминание, гостиная, ледник, Регент,
// первое утро, Нигер, больница, мир без болезней
// =====================================================================
function subt(sid,id,text){return el(sid,id,'subt',text,'');}
function subSet(id,t,a,b){const e=$(id);const o=clamp((t-a)*6)*(1-clamp((t-b)*6));e.style.opacity=o.toFixed(3);}

// ---------------- 1. ЦИФРА ----------------
let HK_ST=null;
defScene({id:'HK',k:'hk',inT:'cut',outT:'whip',push:false,lead:.3,bg:'#000',
 build(){HK_ST=Wstreet('HKs',{night:true,seedv:44,extra:''});
  const bb=`<g id="HK-bb" transform="translate(1480 300) scale(.78)"><rect x="-10" y="0" width="20" height="330" fill="#2A2E3A"/><rect x="-330" y="-190" width="660" height="230" rx="10" fill="#05070F" stroke="#3A3E52" stroke-width="10"/><rect x="-316" y="-176" width="632" height="202" fill="#0B0F22"/><text x="-40" y="-20" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="170" fill="#F2B640">61%</text><text x="200" y="-30" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="110" fill="#fff">ДА</text><rect x="-330" y="-190" width="660" height="230" fill="#F2B640" opacity=".12" filter="url(#fB6)"/></g>`;
  svgAdd('HK',`<g id="HK-street" opacity="0">${HK_ST.svg}${bb}</g>`);
  el('HK','HK-big','h ctr num','<span class="gold" id="HK-n">61</span>','left:960px;top:250px;font-size:420px');
  tx('HK','HK-h1','8 млрд ответили|на *один* *вопрос*',{x:960,y:300,size:110,center:true});
  tx('HK','HK-h2','*61%* сказали «да»',{x:114,y:120,size:110});
  hit('hk_61',18);flash('hk_61',.25);hit('hk_pct',10);},
 r(t){const s=T('hk_pct')-.2;slam($('HK-h1'),t,T('hk')+.1,T('hk_61')-.3,{st:.09,sc:1.6});
  const b=$('HK-big'),bp=P(t,T('hk_61')-.05,.35,Ease.outBack);b.style.opacity=(clamp((t-T('hk_61')+.05)*6)*(1-P(t,s,.25))).toFixed(3);b.style.transform=`scale(${lerp(1.7,1,bp).toFixed(3)})`;
  b.style.filter=`blur(${(14*(1-P(t,T('hk_61'),.9))).toFixed(1)}px)`;
  const sv=$('HK-street');sv.setAttribute('opacity',P(t,s,.3).toFixed(3));if(t>s-.1){WstreetSet(HK_ST,t,{pan:lerp(0,120,clamp((t-s)/6)),disk:0,people:.0,carK:0});}
  $('HK-bb').setAttribute('opacity',(.85+.15*Math.sin(t*11)).toFixed(3));
  slam($('HK-h2'),t,T('hk_pct'),1e9,{st:.08,sc:1.6});}});

// ---------------- 2. НАПОМИНАНИЕ ----------------
defScene({id:'RC',k:'rc',inT:'whip',outT:'zoom',bg:'radial-gradient(circle at 50% 40%,#1E2550 0%,#0A0E26 65%,#05060E 100%)',
 build(){let g=`<g id="RC-c1" transform="translate(420 520)"><rect x="-260" y="-220" width="520" height="440" rx="30" fill="#111733" stroke="#2C3466" stroke-width="4"/><g transform="translate(0 -10) scale(1.3)">${maskHead('RCm')}</g></g>`;
  g+=`<g id="RC-c2" transform="translate(960 520)"><rect x="-260" y="-220" width="520" height="440" rx="30" fill="#E9F2FA" stroke="#2C3466" stroke-width="4"/>${[...Array(12)].map((_,k)=>`<g transform="translate(${-180+(k%4)*120} ${-150+Math.floor(k/4)*110})"><rect x="-46" y="-40" width="92" height="84" rx="8" fill="#1A2238"/><ellipse cx="-14" cy="0" rx="14" ry="26" fill="#6E86B8"/><ellipse cx="14" cy="0" rx="14" ry="26" fill="#6E86B8"/><circle cx="34" cy="-30" r="11" fill="#10B86B"/><path d="M28 -30 l4 4 l8 -8" stroke="#fff" stroke-width="3" fill="none"/></g>`).join('')}</g>`;
  g+=`<g id="RC-c3" transform="translate(1500 520)"><rect x="-260" y="-220" width="520" height="440" rx="30" fill="#0E1433" stroke="#2C3466" stroke-width="4"/><clipPath id="RC-cl"><rect x="-256" y="-216" width="512" height="432" rx="28"/></clipPath><g clip-path="url(#RC-cl)"><g transform="translate(-480 -340) scale(.5)">${Wglacier('RCg')}</g></g></g>`;
  svgAdd('RC',g);chipD('RC','RC-chip','Часть 1 · коротко',120,96);
  tx('RC','RC-1','Золотая *маска*',{x:420,y:800,size:56,center:true});tx('RC','RC-2','*42* чистых снимка',{x:960,y:800,size:56,center:true,g:'gg'});tx('RC','RC-3','Взамен — *Земля*',{x:1500,y:800,size:56,center:true});
  tx('RC','RC-4','И мир *согласился.*',{x:960,y:150,size:110,center:true});},
 r(t){const E=T('ai')-.2;pop($('RC-chip'),t,T('rc'),E,{dy:20});
  [['RC-c1','rc_mask'],['RC-c2','rc_cure'],['RC-c3','rc_earth']].forEach(([id,k],i)=>{const a=P(t,T(k),.45,Ease.outBack);S($(id),{x:[420,960,1500][i],y:520+40*(1-a),s:lerp(.8,1,a),o:clamp(a*2)});});
  maskSet('RCm',{x:0,y:0,s:1,slit:1,t});WglacierSet('RCg',t,{hum:1});
  slam($('RC-1'),t,T('rc_mask')+.2,E,{st:.06,sc:1.4});slam($('RC-2'),t,T('rc_cure')+.2,E,{st:.06,sc:1.4});slam($('RC-3'),t,T('rc_earth')+.2,E,{st:.06,sc:1.4});
  slam($('RC-4'),t,T('rc_agree'),E,{st:.09,sc:1.7});}});

// ---------------- 3. ГОСТИНАЯ ----------------
defScene({id:'AI',k:'ai',inT:'zoom',outT:'whip',push:false,bg:'#2A2238',
 build(){svgAdd('AI',`${Wliving('AIl')}${sofa(960,800)}<g id="AI-p">${human('aia',AIDANA_H)}${human('aie',ERLAN)}</g><rect id="AI-dk" x="0" y="0" width="1920" height="1080" fill="#05060E" opacity=".35"/>`);
  el('AI','AI-scrim','scrim','','opacity:.9');chipD('AI','AI-chip','Алматы · та же ночь',120,96);tx('AI','AI-h','Она *снова* не спрашивает',{x:114,y:170,size:96});},
 r(t){const E=T('gl')-.2;pop($('AI-chip'),t,T('ai'),E,{dy:20});
  humanSet('aia',{x:800,y:470,s:.95,t,closed:t<T('ai')+.9?1:0,blinkK:.5,look:.45,aR:22});humanSet('aie',{x:1150,y:470,s:1,t,blinkK:1.7,look:0,brow:'S',aL:20});
  slam($('AI-h'),t,T('ai_ask'),E,{st:.08,sc:1.6});$('AI-dk').setAttribute('opacity',(.35-.15*P(t,T('ai'),1.2)).toFixed(3));}});

// ---------------- 4. ЛЕДНИК ГУДИТ + РЕГЕНТ ----------------
defScene({id:'GL',k:'gl',inT:'whip',outT:'zoom',bg:'linear-gradient(180deg,#04061A 0%,#0E1540 46%,#25316C 74%,#34437F 100%)',
 build(){svgAdd('GL',Wglacier('GLg'));chipD('GL','GL-chip','Алечский ледник',120,96);tx('GL','GL-h','Город начинает|*гудеть* *громче*',{x:114,y:170,size:100});},
 r(t){WglacierSet('GLg',t,{hum:.4+.6*P(t,T('gl')+.6,1.5)});pop($('GL-chip'),t,T('gl'),1e9,{dy:20});slam($('GL-h'),t,T('gl')+.5,1e9,{st:.08,sc:1.6});}});
const R1S=[['r1','Вы сказали «да». Я держу слово.'],['r1_year','Через год я спрошу вас снова.'],['r1_stay','Пока вы отвечаете «да» — я остаюсь.']];
defScene({id:'R1',k:'r1',inT:'zoom',outT:'whip',lead:.5,bg:'radial-gradient(circle at 50% 38%,#2A2E5A 0%,#0E1030 55%,#05060E 100%)',
 build(){svgAdd('R1',regent('rgA'));R1S.forEach(([k,s],i)=>subt('R1','R1-s'+i,s));
  el('R1','R1-yr','card','<div class="num" style="position:absolute;left:34px;top:22px;font-size:80px">1 раз в год</div><div style="position:absolute;left:36px;top:114px;font-weight:800;font-size:28px;color:#E7C47A">второй вопрос — через 365 дней</div>','left:1240px;top:300px;width:540px;height:170px');},
 r(t){regentSet('rgA',{x:960,y:200,s:1.05,slit:1,t});R1S.forEach(([k],i)=>subSet('R1-s'+i,t,T(k)-.05,i<R1S.length-1?T(R1S[i+1][0])-.1:T('mo')-.5));
  pop($('R1-yr'),t,T('r1_year')+.3,1e9,{dx:40,dy:0});}});

// ---------------- 5. ПЕРВОЕ УТРО (детальная улица) ----------------
let MO_ST=null;
defScene({id:'MO',k:'mo',inT:'whip',outT:'whip',push:false,bg:'#B9D3EA',
 build(){MO_ST=Wstreet('MOs',{seedv:23});svgAdd('MO',MO_ST.svg);
  el('MO','MO-scrim','scrim','','opacity:0');chipD('MO','MO-chip','Алматы · 07:00 · первое утро',120,96);
  tx('MO','MO-h1','Машины едут|*без* *звука*',{x:114,y:170,size:104});tx('MO','MO-h2','Впервые за много зим —|*нет* *смога*',{x:114,y:170,size:104});
  pillD('MO','MO-p1','выхлоп: 0','#4FD98F',0,0);pillD('MO','MO-p2','на каждой крыше — золотой диск','#F2B640',0,0);
  tx('MO','MO-h0','Обычная пробка.|Но что-то *не* *так*',{x:114,y:170,size:96});},
 r(t){const t0=T('mo'),E=T('ng')-.2,pan=lerp(0,320,Ease.inOutCubic(clamp((t-t0)/(E-t0))));
  const sm=1-Ease.inOutCubic(clamp((t-T('mo_smog')+.3)/2.6));
  WstreetSet(MO_ST,t,{pan,smog:sm,disk:P(t,T('mo_disk')-.4,.6)});
  pop($('MO-chip'),t,t0,T('mo_silent')-.2,{dy:20});
  slam($('MO-h0'),t,T('mo_jam')-.1,T('mo_silent')-.15,{st:.07,sc:1.5});
  slam($('MO-h1'),t,T('mo_silent'),T('mo_smog')-.2,{st:.07,sc:1.6});slam($('MO-h2'),t,T('mo_smog'),E,{st:.07,sc:1.6});
  $('MO-scrim').style.opacity=(Math.max(bell(t,T('mo_jam')-.3,T('mo_jam'),T('mo_smog')),clamp((t-T('mo_smog')+.3)*3))*.95).toFixed(3);
  pop($('MO-p1'),t,T('mo_exh'),T('mo_disk')+.2,{x:1080,y:770});
  const dk=MO_ST.disks.find(([id,dx])=>dx-pan*.55>1300&&dx-pan*.55<1750)||MO_ST.disks[5];pop($('MO-p2'),t,T('mo_disk'),T('mo_smog')-.2,{x:Math.min(1180,dk[1]-pan*.55-640),y:dk[2]+40});}});

// ---------------- 6. НИГЕР ----------------
defScene({id:'NG',k:'ng',inT:'whip',outT:'whip',push:false,bg:'#F3D9A8',
 build(){svgAdd('NG',`${Wvillage('NGv')}<g id="NG-f">${human('ngf',{skin:'#6B4630',hair:'#1B1410',hs:'short',shirt:'#3A6EA8',acc:[]})}</g>`);
  chipD('NG','NG-chip','Нигер · деревня у Тиллабери',120,96);tx('NG','NG-h1','Три года —|*ничего* не росло',{x:114,y:170,size:96,g:'gr'});tx('NG','NG-h2','Пшеница *по* *пояс.*|За одну ночь.',{x:114,y:170,size:96});
  el('NG','NG-scrim','scrim2','','opacity:1');hit('ng_wheat',10);},
 r(t){const g=Ease.outCubic(clamp((t-T('ng_wheat')+.4)/1.4));
  document.querySelectorAll('#NGv-wheat .whs').forEach((e,i)=>{const d=clamp(g*1.25-(i%7)*.04);e.setAttribute('transform',`scale(${(1+.03*Math.sin(t*2+i)).toFixed(3)} ${Math.max(.02,d).toFixed(3)})`);});
  for(let k=0;k<50;k++){const e=$('NGv-cr'+k);if(e)e.setAttribute('opacity',(1-g).toFixed(2));}
  humanSet('ngf',{x:1340,y:700,s:.62,t,blinkK:.8,mouth:t>T('ng_wheat')?'O':'N',brow:t>T('ng_wheat')?'S':'N',look:-.4,aL:t>T('ng_wheat')?60:10,aR:t>T('ng_wheat')?60:10});
  pop($('NG-chip'),t,T('ng'),1e9,{dy:20});slam($('NG-h1'),t,T('ng')+.4,T('ng_wheat')-.2,{st:.08,sc:1.6});slam($('NG-h2'),t,T('ng_wheat'),1e9,{st:.08,sc:1.6});}});

// ---------------- 7. БОЛЬНИЦА ----------------
defScene({id:'HS',k:'hs',inT:'whip',outT:'zoom',push:false,bg:'#E6F0EE',
 build(){svgAdd('HS',`<g id="HS-ward">${Wward('HSw')}<g id="HS-a">${human('hsa',AIDANA_N)}</g></g><g id="HS-cor" opacity="0">${Wcorridor('HSc')}${human('hsa2',AIDANA_N)}</g>`);
  chipD('HS','HS-chip','Детское отделение · утро',120,96);el('HS','HS-c','card','<div class="num" style="position:absolute;left:34px;top:22px;font-size:80px;color:#10B86B">0</div><div style="position:absolute;left:36px;top:112px;font-weight:800;font-size:28px;color:#C9D2F2;white-space:nowrap">пациентов · 30 коек застелены</div>','left:120px;top:190px;width:520px;height:170px');
  el('HS','HS-scrim','scrim2','','opacity:0');tx('HS','HS-h','Впервые за 10 лет —|*от* *счастья*',{x:114,y:150,size:96,g:'gold'});},
 r(t){const c=T('hs_cry')-.15;humanSet('hsa',{x:lerp(-120,620,P(t,T('hs')+.2,2.4,Ease.outCubic)),y:470,s:.9,t,blinkK:.4,look:.6,mouth:t>T('hs_quiet')?'O':'N',brow:t>T('hs_quiet')?'S':'N'});
  $('HS-ward').setAttribute('opacity',(1-P(t,c,.3)).toFixed(3));$('HS-cor').setAttribute('opacity',P(t,c,.3).toFixed(3));
  humanSet('hsa2',{x:1100,y:700,s:.75,t,closed:t>T('hs_happy')?1:0,mouth:t>T('hs_happy')?'H':'S',brow:'S',tear:P(t,c+.4,.6),blinkK:.3,look:-.3});
  pop($('HS-chip'),t,T('hs'),c,{dy:20});pop($('HS-c'),t,T('hs_beds'),c,{dx:-40,dy:0});slam($('HS-h'),t,T('hs_happy'),1e9,{st:.08,sc:1.6});$('HS-scrim').style.opacity=clamp((t-T('hs_happy')+.3)*4).toFixed(3);}});

// ---------------- 8. ВЕСЬ МИР БЕЗ БОЛЕЗНЕЙ ----------------
defScene({id:'HW',k:'hs_world',inT:'zoom',outT:'whip',bg:'radial-gradient(circle at 60% 45%,#1E2550 0%,#0A0E26 60%,#05060E 100%)',
 build(){svgAdd('HW',`<g id="HWm" transform="translate(0 40)">${dotMap().map(([x,y])=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="#33406F"/>`).join('')}</g>`);
  const L=[['hs_list','Рак','#E0453F',0],['hs_list','Диабет','#3A6EA8',.45],['hs_list','Туберкулёз','#B5527A',.9]];
  L.forEach(([k,s,c,d],i)=>el('HW','HW-l'+i,'pillD',`<span class="dot" style="background:${c}"></span><s style="text-decoration-thickness:5px">${s}</s>`,'left:120px;top:'+(300+i*100)+'px'));
  el('HW','HW-q','card','<div class="num" style="position:absolute;left:34px;top:22px;font-size:72px">0</div><div style="position:absolute;left:36px;top:104px;font-weight:800;font-size:26px;color:#C9D2F2;white-space:nowrap">в очереди на пересадку органов</div>','left:120px;top:640px;width:560px;height:160px');
  tx('HW','HW-h','*Каждая* больница мира',{x:114,y:110,size:96,g:'gg'});},
 r(t){const pr=P(t,T('hs_world'),3.5,Ease.inOutCubic);const ds=document.querySelectorAll('#HWm circle');ds.forEach((d,i)=>{const on=((i*37)%100)/100<pr;d.setAttribute('fill',on?'#10B86B':'#33406F');});
  slam($('HW-h'),t,T('hs_world')+.1,1e9,{st:.08,sc:1.6});[0,1,2].forEach(i=>pop($('HW-l'+i),t,T('hs_list')+i*.45,1e9,{dx:-40,dy:0}));pop($('HW-q'),t,T('hs_queue'),1e9,{dy:30});}});

// ---------------- 9. ЗАКОН ----------------
defScene({id:'LW',k:'r2',inT:'zoom',outT:'cut',lead:.5,bg:'radial-gradient(circle at 50% 42%,#2A2E5A 0%,#0E1030 55%,#05060E 100%)',
 build(){svgAdd('LW',maskHead('LWm'));tx('LW','LW-1','*Один* закон',{x:960,y:110,size:100,center:true});
  tx('LW','LW-2','Никто не причинит вреда|*другому.*',{x:960,y:760,size:84,center:true});tx('LW','LW-3','*Даже* *я.*',{x:960,y:780,size:150,center:true});hit('r2_me',14);flash('r2_me',.2);},
 r(t){maskSet('LWm',{x:960,y:440,s:2.3+.1*P(t,T('r2'),6),slit:1,t});slam($('LW-1'),t,T('r2')+.4,T('r2_me')-.15,{st:.1,sc:1.6});
  slam($('LW-2'),t,T('r2_law'),T('r2_me')-.15,{st:.06,sc:1.4});slam($('LW-3'),t,T('r2_me'),1e9,{st:.15,sc:1.9});}});
