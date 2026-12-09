// =====================================================================
// Люди и предметы «Сделки»: универсальный персонаж, толпа, глобус, иконки
// =====================================================================
const HAIRF=`<path d="M-80 26 C-86 -48 -40 -66 0 -66 C40 -66 86 -48 80 26 C70 -10 44 -30 0 -32 C-44 -30 -70 -10 -80 26Z"/>`;
function human(id,o={}){
  const sk=o.skin||'#E9B98F',hr=o.hair||'#2B1B12',sh=o.shirt||'#3A6EA8',hs=o.hs||'short',acc=o.acc||[];
  let back='',front='';
  if(hs==='bun'){back=`<circle cx="0" cy="-74" r="34" fill="${hr}"/>`;front=`<g fill="${hr}">${HAIRF}</g>`;}
  if(hs==='short')front=`<path d="M-80 4 C-84 -60 -40 -72 0 -72 C46 -72 86 -58 80 6 C70 -24 40 -40 0 -38 C-40 -40 -70 -24 -80 4Z" fill="${hr}"/>`;
  if(hs==='long'){back=`<path d="M-88 10 C-94 -72 -40 -78 0 -78 C40 -78 94 -72 88 10 L96 170 L-96 170Z" fill="${hr}"/>`;front=`<g fill="${hr}">${HAIRF}</g>`;}
  if(hs==='pony'){back=`<path d="M56 -50 C126 -46 134 60 104 130 C98 66 82 14 46 -12Z" fill="${hr}"/>`;front=`<g fill="${hr}">${HAIRF}</g>`;}
  if(hs==='gray')front=`<path d="M-80 14 C-84 -30 -66 -44 -54 -40 C-44 -62 44 -62 54 -40 C66 -44 84 -30 80 14 C76 -10 62 -20 52 -18 L-52 -18 C-62 -20 -76 -10 -80 14Z" fill="${hr}"/>`;
  if(hs==='hood'){back=`<path d="M-104 60 C-110 -70 -50 -100 0 -100 C50 -100 110 -70 104 60 L110 160 L-110 160Z" fill="${sh}"/>`;}
  let body=`<path d="M-120 330 C-120 170 -72 120 0 120 C72 120 120 170 120 330Z" fill="${sh}"/>`;
  if(acc.includes('scrubs'))body+=`<path d="M-40 122 L0 186 L40 122" stroke="#E8F6F3" stroke-width="8" fill="none"/><rect x="40" y="200" width="44" height="34" rx="6" fill="#E8F6F3" opacity=".5"/>`;
  if(acc.includes('coat'))body+=`<path d="M-120 330 C-120 170 -72 120 0 120 C72 120 120 170 120 330Z" fill="#F4F6FA"/><path d="M-44 124 L0 210 L44 124" fill="${sh}"/><path d="M0 210 L0 330" stroke="#D5DAE6" stroke-width="4"/>`;
  if(acc.includes('medals'))body+=`<g>${[0,1,2,3].map(k=>`<rect x="${-80+k*16}" y="200" width="12" height="20" rx="2" fill="${['#E0453F','#F2B640','#3A6EA8','#4FD98F'][k]}"/>`).join('')}<path d="M-20 124 L0 150 L20 124" fill="#E6D7A8"/></g>`;
  if(acc.includes('tie'))body+=`<path d="M-30 122 L0 160 L30 122Z" fill="#fff"/><path d="M-8 140 L8 140 L12 220 L0 236 L-12 220Z" fill="#C8323B"/>`;
  if(acc.includes('vest'))body+=`<path d="M-118 330 L-118 200 C-100 150 -60 130 -30 124 L-18 330Z" fill="#3D4A2E"/><path d="M118 330 L118 200 C100 150 60 130 30 124 L18 330Z" fill="#3D4A2E"/>`;
  let headAcc='';
  if(acc.includes('glasses'))headAcc+=`<g fill="none" stroke="#2A1A10" stroke-width="5"><circle cx="-27" cy="22" r="21"/><circle cx="27" cy="22" r="21"/><path d="M-6 20 L6 20 M-48 18 L-76 10 M48 18 L76 10"/></g>`;
  if(acc.includes('mustache'))headAcc+=`<path d="M-34 50 C-20 38 -6 42 0 46 C6 42 20 38 34 50 C24 54 10 52 0 50 C-10 52 -24 54 -34 50Z" fill="${o.mcol||'#9AA0A8'}"/>`;
  if(acc.includes('beard'))headAcc+=`<path d="M-66 40 C-60 96 -30 112 0 112 C30 112 60 96 66 40 C50 70 30 80 0 80 C-30 80 -50 70 -66 40Z" fill="${hr}"/>`;
  if(acc.includes('cap'))headAcc+=`<path d="M-84 -10 C-84 -80 -40 -100 0 -100 C40 -100 84 -80 84 -10Z" fill="#2F3B26"/><rect x="-96" y="-22" width="192" height="18" rx="9" fill="#1E2618"/><circle cx="0" cy="-54" r="14" fill="#F2B640"/><path d="M-90 -10 L90 -10 L70 6 L-70 6Z" fill="#141A10"/>`;
  if(acc.includes('helmet'))headAcc+=`<path d="M-86 10 C-90 -80 -40 -100 0 -100 C40 -100 90 -80 86 10 L66 10 C66 -50 40 -70 0 -70 C-40 -70 -66 -50 -66 10Z" fill="#DDE3EE"/><rect x="-60" y="-4" width="120" height="30" rx="14" fill="#2A3A5A" opacity=".85"/>`;
  if(acc.includes('nursecap'))headAcc+=`<path d="M-40 -62 L40 -62 L32 -90 L-32 -90Z" fill="#fff"/><rect x="-6" y="-86" width="12" height="20" fill="#E0453F"/><rect x="-10" y="-82" width="20" height="12" fill="#E0453F"/>`;
  const sw=`<path id="${id}-sw" d="M74 -20 C64 -2 64 10 74 14 C84 10 84 -2 74 -20Z" fill="#7FD3FF" opacity="0"/>`;
  const q=`<text id="${id}-q" x="0" y="-130" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="110" fill="#F2B640" opacity="0">?</text>`;
  return `<g id="${id}"><g id="${id}-in">
  <g id="${id}-aL"><path d="M-96 150 C-130 200 -140 250 -136 300" stroke="${sh}" stroke-width="38" stroke-linecap="round" fill="none"/><circle cx="-136" cy="310" r="24" fill="${sk}"/></g>
  <g id="${id}-aR"><path d="M96 150 C130 200 140 250 136 300" stroke="${sh}" stroke-width="38" stroke-linecap="round" fill="none"/><circle cx="136" cy="310" r="24" fill="${sk}"/></g>
  ${body}${back}
  <rect x="-15" y="94" width="30" height="34" rx="8" fill="${sk}"/>
  <g id="${id}-hd"><circle cy="20" r="78" fill="${sk}"/>
   <ellipse cx="-50" cy="48" rx="14" ry="8" fill="#FF8A8A" opacity=".32"/><ellipse cx="50" cy="48" rx="14" ry="8" fill="#FF8A8A" opacity=".32"/>
   <g id="${id}-e"><ellipse cx="-27" cy="22" rx="8" ry="10" fill="#1B1530"/><ellipse cx="27" cy="22" rx="8" ry="10" fill="#1B1530"/><circle cx="-24" cy="18" r="3" fill="#fff"/><circle cx="30" cy="18" r="3" fill="#fff"/></g>
   <path id="${id}-ec" d="M-36 24 Q-27 30 -18 24 M18 24 Q27 30 36 24" stroke="#1B1530" stroke-width="5" fill="none" stroke-linecap="round" opacity="0"/>
   <path id="${id}-bN" d="M-44 -4 L-12 -6 M12 -6 L44 -4" stroke="${o.brow||hr}" stroke-width="7" stroke-linecap="round"/>
   <path id="${id}-bA" d="M-46 -14 L-10 4 M10 4 L46 -14" stroke="${o.brow||hr}" stroke-width="8" stroke-linecap="round" opacity="0"/>
   <path id="${id}-bS" d="M-44 2 L-12 -14 M12 -14 L44 2" stroke="${o.brow||hr}" stroke-width="7" stroke-linecap="round" opacity="0"/>
   <path id="${id}-mN" d="M-16 60 Q0 70 16 60" stroke="#1B1530" stroke-width="6" fill="none" stroke-linecap="round"/>
   <path id="${id}-mH" d="M-26 54 Q0 84 26 54Z" fill="#1B1530" stroke="#1B1530" stroke-width="5" stroke-linejoin="round" opacity="0"/>
   <ellipse id="${id}-mO" cx="0" cy="64" rx="11" ry="14" fill="#1B1530" opacity="0"/>
   <path id="${id}-mS" d="M-18 68 Q0 56 18 68" stroke="#1B1530" stroke-width="6" fill="none" stroke-linecap="round" opacity="0"/>
   <path id="${id}-mY" d="M-24 52 Q0 50 24 52 Q20 92 0 92 Q-20 92 -24 52Z" fill="#1B1530" opacity="0"/>
   <path id="${id}-mF" d="M-16 64 L16 64" stroke="#1B1530" stroke-width="6" stroke-linecap="round" opacity="0"/>
   ${front}${headAcc}${sw}
   <path id="${id}-tr" d="M-30 34 C-34 46 -34 54 -28 58 C-22 54 -24 46 -30 34Z" fill="#7FD3FF" opacity="0"/>
  </g>${q}</g></g>`;}
function humanSet(id,{x=0,y=0,s=1,o=1,t=0,mouth='N',brow='N',blinkK=0,closed=0,look=0,lookY=0,aL=0,aR=0,sweat=0,q=0,tear=0,sx=1,sy=1,r=0,breathe=1,hr=0}={}){
  const g=$(id);if(o<=0.002){g.setAttribute('opacity',0);return;}
  S(g,{x,y,s,o,r});
  $(id+'-in').setAttribute('transform',`scale(${sx.toFixed(4)} ${(sy*(1+breathe*.012*Math.sin(t*2.4+blinkK))).toFixed(4)})`);
  const bl=closed>.5?0:blink(t,blinkK);
  $(id+'-e').setAttribute('transform',`translate(${(look*7).toFixed(2)} ${(22+lookY*5).toFixed(2)}) scale(1 ${Math.max(.06,bl).toFixed(3)}) translate(0 -22)`);
  $(id+'-e').setAttribute('opacity',closed>.5?0:1);$(id+'-ec').setAttribute('opacity',closed>.5?1:0);
  ['N','A','S'].forEach(b=>$(id+'-b'+b).setAttribute('opacity',b===brow?1:0));
  ['N','H','O','S','Y','F'].forEach(m=>$(id+'-m'+m).setAttribute('opacity',m===mouth?1:0));
  $(id+'-aL').setAttribute('transform',`rotate(${aL.toFixed(2)} -96 150)`);$(id+'-aR').setAttribute('transform',`rotate(${(-aR).toFixed(2)} 96 150)`);
  $(id+'-sw').setAttribute('opacity',sweat.toFixed(2));$(id+'-tr').setAttribute('opacity',tear.toFixed(2));
  $(id+'-q').setAttribute('opacity',q.toFixed(2));$(id+'-q').setAttribute('transform',`translate(0 ${(-8*Math.sin(t*3)).toFixed(1)})`);
  $(id+'-hd').setAttribute('transform',`rotate(${hr.toFixed(2)} 0 90)`);
}
// ---------- толпа силуэтов ----------
function crowd(id,n,x0,x1,y,{s=1,cols=['#2E3A66','#3A4A7A','#24305A','#46528A'],skin=['#E9B98F','#C98F65','#8C5A3C','#F1C9A5'],signs=null,seedv=3}={}){
  seed=seedv;let g=`<g id="${id}">`;
  for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+.5)/n+(rnd()-.5)*24,yy=y+(rnd()-.5)*30,sc=s*(.8+rnd()*.35),c=cols[i%cols.length],sk=skin[(i*7)%skin.length];
    let sg='';if(signs&&i%3===1){const tx=signs[(i/3|0)%signs.length];sg=`<g id="${id}-sg${i}"><rect x="-4" y="-230" width="8" height="160" fill="#6B4A2E"/><rect x="-110" y="-320" width="220" height="100" rx="8" fill="#F4F0E6"/><text x="0" y="-258" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="30" fill="#C8323B">${tx[0]}</text><text x="0" y="-228" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="30" fill="#C8323B">${tx[1]||''}</text></g>`;}
    g+=`<g id="${id}-${i}" data-b="translate(${x.toFixed(1)} ${yy.toFixed(1)}) scale(${sc.toFixed(3)})" transform="translate(${x.toFixed(1)} ${yy.toFixed(1)}) scale(${sc.toFixed(3)})">${sg}<path d="M-70 120 C-70 30 -40 0 0 0 C40 0 70 30 70 120Z" fill="${c}"/><circle cy="-46" r="46" fill="${sk}"/><path d="M-46 -50 C-48 -92 -20 -100 0 -100 C24 -100 50 -90 46 -50 C40 -70 20 -76 0 -76 C-22 -76 -40 -70 -46 -50Z" fill="#2B1B12"/></g>`;}
  return g+'</g>';}
function crowdSet(id,n,t,{amp=6,speed=4,o=1}={}){for(let i=0;i<n;i++){const e=$(id+'-'+i);if(!e)continue;e.setAttribute('transform',`${e.dataset.b} translate(0 ${(-Math.abs(Math.sin(t*speed+i*1.7))*amp).toFixed(1)})`);}$(id).setAttribute('opacity',o.toFixed(3));}
// ---------- вращающийся глобус из точек ----------
let GLOBE_PTS=null;
function globePts(step=3.2){if(GLOBE_PTS)return GLOBE_PTS;const p=[];for(let lat=80;lat>-60;lat-=step){const st=step/Math.max(.25,Math.cos(lat*Math.PI/180));for(let lon=-180;lon<180;lon+=st){if(LAND.some(q=>inPoly(lon,lat,q))&&!HOLES.some(q=>inPoly(lon,lat,q)))p.push([lon,lat]);}}GLOBE_PTS=p;return p;}
function globeSVG(id,R,{dot='#5A6BB0',ocean='url(#gOcean)'}={}){const p=globePts();return `<g id="${id}"><circle r="${R+40}" fill="url(#gGlobeGlow)"/><circle r="${R}" fill="${ocean}"/><g id="${id}-d">${p.map((q,i)=>`<circle id="${id}-${i}" r="3" fill="${dot}"/>`).join('')}</g><circle r="${R}" fill="url(#gGlobeShade)"/></g>`;}
function globeSet(id,R,rot,{tilt=18,colorFn=null,size=3}={}){const p=globePts(),ct=Math.cos(tilt*Math.PI/180),stl=Math.sin(tilt*Math.PI/180);
  for(let i=0;i<p.length;i++){const [lo,la]=p[i],L=(lo+rot)*Math.PI/180,A=la*Math.PI/180;let x=Math.cos(A)*Math.sin(L),y=Math.sin(A),z=Math.cos(A)*Math.cos(L);
    const y2=y*ct-z*stl,z2=y*stl+z*ct;const e=$(id+'-'+i);if(z2<0){e.setAttribute('opacity',0);continue;}
    e.setAttribute('cx',(x*R).toFixed(1));e.setAttribute('cy',(-y2*R).toFixed(1));e.setAttribute('r',(size*(.55+.45*z2)).toFixed(2));e.setAttribute('opacity',(.35+.65*z2).toFixed(2));
    if(colorFn)e.setAttribute('fill',colorFn(i,lo,la));}}
// ---------- мелочи ----------
function clockCard(id,label){return `<div class="card hudc" id="${id}"><div class="hudl">${label}</div><div class="num hudn" id="${id}-n">72:00:00</div></div>`;}
function fmtHMS(sec){sec=Math.max(0,Math.round(sec));const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;}
function eiffel(id){return `<g id="${id}"><path d="M-60 0 C-40 -60 -22 -140 -10 -300 L10 -300 C22 -140 40 -60 60 0 L36 0 C24 -36 12 -50 0 -52 C-12 -50 -24 -36 -36 0Z" fill="#2A2F4A"/><rect x="-34" y="-110" width="68" height="8" fill="#2A2F4A"/><rect x="-22" y="-190" width="44" height="6" fill="#2A2F4A"/><rect x="-2" y="-330" width="4" height="34" fill="#2A2F4A"/></g>`;}
function coinSVG(id,r=140){return `<g id="${id}"><circle r="${r*1.35}" fill="url(#gGoldGlow)" opacity=".7"/><g id="${id}-b"><circle r="${r*1.07}" fill="#A8701A"/><circle r="${r}" fill="url(#gCoin)"/><circle r="${r*.84}" fill="none" stroke="#B57A1A" stroke-width="${r*.035}" opacity=".7"/><rect x="${-r*.44}" y="${-r*.065}" width="${r*.88}" height="${r*.13}" rx="${r*.065}" fill="#3A2606"/><rect id="${id}-s" x="${-r*.41}" y="${-r*.043}" width="${r*.82}" height="${r*.086}" rx="${r*.043}" fill="#E9FDFF"/></g></g>`;}
function coinSet(id,{x,y,s=1,o=1,spin=0,t=0}){S($(id),{x,y,s,o});$(id+'-b').setAttribute('transform',`scale(${Math.max(.04,Math.abs(Math.cos(spin))).toFixed(3)} 1)`);$(id+'-s').setAttribute('opacity',(.65+.35*Math.sin(t*8)).toFixed(2));}
function phoneSVG(id,w,h,inner=''){return `<g id="${id}"><rect x="${-w/2-12}" y="${-h/2-16}" width="${w+24}" height="${h+32}" rx="34" fill="#151927" stroke="#2B3150" stroke-width="3"/><clipPath id="${id}-cp"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="22"/></clipPath><g clip-path="url(#${id}-cp)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="#0B0F1E"/>${inner}</g></g>`;}
function missile(id){return `<g id="${id}"><path d="M0 -60 C10 -46 12 -30 12 0 L12 40 L-12 40 L-12 0 C-12 -30 -10 -46 0 -60Z" fill="#DDE3EE"/><path d="M-12 20 L-26 46 L-12 40Z M12 20 L26 46 L12 40Z" fill="#9AA4BC"/><path d="M0 -60 C6 -52 8 -46 9 -40 L-9 -40 C-8 -46 -6 -52 0 -60Z" fill="#E0453F"/><path id="${id}-f" d="M-9 40 C-6 70 6 70 9 40Z" fill="#FFB24D"/></g>`;}
