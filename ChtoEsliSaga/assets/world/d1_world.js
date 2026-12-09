// =====================================================================
// «Сделка. Финал» — детальный мир: горы, кварталы, улица, машины, пешеходы
// Всё строится детерминированно (rnd), а движение задаётся в *Set(t)
// =====================================================================
const f1=n=>(+n).toFixed(1);
const pick=a=>a[Math.floor(rnd()*a.length)];
const wrapX=(x,a,b)=>{const w=b-a;return ((x-a)%w+w)%w+a;};

// ---------- горы Заилийского Алатау + Кок-Тобе ----------
function Wmtn({night=false,ktobe=true,y0=0}={}){
  let g='';
  const pk=[[-100,560],[60,330],[170,250],[260,300],[380,150],[470,220],[560,180],[660,290],[760,200],[880,120],[980,210],[1090,165],[1200,270],[1320,185],[1440,110],[1560,215],[1680,170],[1800,255],[1930,190],[2060,285],[2200,230],[2380,560]];
  let d=`M${pk[0][0]} 600 `;pk.forEach(([x,y])=>d+=`L${x} ${y} `);d+='L2380 600Z';
  g+=`<path d="${d}" fill="url(#${night?'gMtnN':'gMtn'})"/>`;
  for(let i=1;i<pk.length-1;i++){const [x,y]=pk[i],[xl,yl]=pk[i-1],[xr,yr]=pk[i+1];
    if(y<yl&&y<yr){
      g+=`<path d="M${x} ${y} L${f1((x+xr)/2+20)} 600 L${f1(x+10)} 600Z" fill="${night?'#0C1230':'#30466F'}" opacity=".55"/>`;
      const h=Math.min(150,(Math.min(yl,yr)-y)*.75+40),sy=y+h,lx=x+(xl-x)*h/(yl-y),rx=x+(xr-x)*h/(yr-y);
      let s2=`M${x} ${y} L${f1(rx)} ${f1(sy)} `;
      for(let k=6;k>0;k--){const xx=lerp(lx,rx,k/7);s2+=`L${f1(xx+9)} ${f1(sy-8-rnd()*10)} L${f1(xx)} ${f1(sy+6+rnd()*18)} `;}
      s2+=`L${f1(lx)} ${f1(sy)}Z`;
      g+=`<path d="${s2}" fill="${night?'#AEB8D8':'#F5F8FD'}"/><path d="M${x} ${y} L${f1(rx)} ${f1(sy)} L${f1(x+(rx-x)*.35)} ${f1(sy+10)} L${f1(x+4)} ${f1(y+h*.5)}Z" fill="${night?'#7480A8':'#BFCDE6'}"/>`;
    }}
  let d2='M-100 640 ';for(let x=-100;x<=2400;x+=60)d2+=`L${x} ${f1(470+Math.sin(x*.006)*36+Math.sin(x*.017)*18+rnd()*10)} `;d2+='L2400 640Z';
  g+=`<path d="${d2}" fill="${night?'#121A36':'url(#gMtn2)'}"/>`;
  for(let i=0;i<240;i++){const x=-80+rnd()*2460,y=500+rnd()*120,h=10+rnd()*14;g+=`<path d="M${f1(x)} ${f1(y-h)} l${f1(h*.35)} ${f1(h)} l${f1(-h*.7)} 0Z" fill="${night?'#0B1128':pick(['#2C4A40','#33544A','#284236'])}"/>`;}
  g+=`<path d="M-100 660 C200 600 420 560 620 572 C760 580 860 610 1000 600 C1180 588 1300 560 1460 578 C1700 600 2000 610 2400 650 L2400 720 L-100 720Z" fill="${night?'#151A30':'url(#gHill)'}"/>`;
  if(!night)for(let i=0;i<150;i++){const x=-80+rnd()*2460,y=600+rnd()*80;g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(4+rnd()*6)}" fill="${pick(['#6E7B3E','#8C8A3C','#B08A3A','#5E6E3A'])}" opacity=".9"/>`;}
  else for(let i=0;i<120;i++){const x=-80+rnd()*2460,y=600+rnd()*90;g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1+rnd()*1.6)}" fill="#FFD98A" opacity="${(.4+rnd()*.6).toFixed(2)}"/>`;}
  if(ktobe){g+=`<g transform="translate(640 572)" stroke="${night?'#4A5580':'#8C95A6'}" stroke-width="2.4" fill="none"><path d="M-34 0 L-4 -300 M34 0 L4 -300 M-34 0 L34 0"/>
    ${[...Array(12)].map((_,k)=>{const y=-k*25,w=34-k*2.5;return `<path d="M${-w} ${y} L${w-2.5} ${y-25} M${w} ${y} L${-w+2.5} ${y-25}"/>`;}).join('')}
    <rect x="-9" y="-330" width="18" height="34" fill="${night?'#5A6590':'#C9D0DC'}" stroke="none"/><path d="M0 -330 L0 -372" stroke-width="3"/><circle cx="0" cy="-372" r="4" fill="#FF4D4D" stroke="none"/>
    ${night?[...Array(6)].map((_,k)=>`<circle cx="0" cy="${-40-k*50}" r="2.6" fill="#FF6A6A" stroke="none"/>`).join(''):''}</g>`;}
  return `<g transform="translate(0 ${y0})">${g}</g>`;
}
// ---------- дальний город ----------
function WfarCity({night=false,base=700}={}){let g='',x=-120;
  while(x<2480){const w=50+rnd()*110,h=50+rnd()*150+(rnd()<.12?140:0),y=base-h;const c=night?pick(['#1C2244','#20274C','#181D3A']):pick(['#8E9AAE','#9AA5B6','#A9B1BE','#7F8BA0']);
    g+=`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${c}"/>`;
    for(let yy=y+10;yy<base-8;yy+=14)for(let xx=x+7;xx<x+w-8;xx+=12)if(rnd()<.8)g+=`<rect x="${f1(xx)}" y="${f1(yy)}" width="6" height="7" fill="${night?(rnd()<.45?'#FFD98A':'#26305A'):(rnd()<.15?'#F6E7C0':'#6E7B92')}"/>`;
    if(rnd()<.3)g+=`<rect x="${f1(x+w/2-2)}" y="${f1(y-24)}" width="3" height="24" fill="${c}"/>`;
    x+=w+4+rnd()*20;}
  return g;}

// ---------- жилой дом ----------
const BCOL=[{l:'#EFE3CC',d:'#B9A88A'},{l:'#DCE3EA',d:'#9AA6B4'},{l:'#E9CFC0',d:'#B48E7C'},{l:'#E4E0D2',d:'#A8A290'},{l:'#D8C9A8',d:'#A08C66'}];
const BSIGN=[['АПТЕКА','#2E9E6A'],['НАН · ХЛЕБ','#B9852E'],['КОФЕ','#5B3A2A'],['ДҮКЕН','#2F5D9E'],['ГҮЛДЕР','#C8326A'],['МАРКЕТ','#C8323B'],['ОПТИКА','#3A4A6E']];
function Wblock(x,w,floors,col,sign,id,{night=false,disks=[],base=770}={}){
  const fh=40,top=base-floors*fh-46;let g='';
  const dark=night?'#20253F':col.d,light=night?'#2B3150':col.l;
  g+=`<rect x="${x}" y="${top}" width="${w}" height="${base-top}" fill="${light}"/><rect x="${x+w-18}" y="${top}" width="18" height="${base-top}" fill="${dark}" opacity=".5"/>`;
  g+=`<rect x="${x-6}" y="${top-12}" width="${w+12}" height="14" rx="3" fill="${dark}"/>`;
  g+=`<rect x="${x+20}" y="${top-34}" width="26" height="22" fill="${dark}"/><path d="M${x+w-60} ${top-12} l0 -40 m-14 10 l28 0 m-22 10 l16 0" stroke="${night?'#3A4060':'#5B6170'}" stroke-width="3"/>`;
  const dx=x+w*.55,dy=top-30;disks.push([id,dx,dy]);
  g+=`<g id="${id}"><ellipse id="${id}-gl" cx="${f1(dx)}" cy="${f1(dy)}" rx="90" ry="46" fill="url(#gDiskGlow)" opacity=".5"/>
    <rect x="${f1(dx-4)}" y="${f1(dy+4)}" width="8" height="20" fill="#7A5A1A"/>
    <ellipse cx="${f1(dx)}" cy="${f1(dy)}" rx="34" ry="11" fill="url(#gDiskOff)" stroke="#6E6A60" stroke-width="2"/>
    <ellipse id="${id}-on" cx="${f1(dx)}" cy="${f1(dy)}" rx="34" ry="11" fill="url(#gDisk)" stroke="#B7791F" stroke-width="2"/>
    <rect x="${f1(dx-12)}" y="${f1(dy-2)}" width="24" height="4" rx="2" fill="#3A2808"/></g>`;
  const cols=Math.floor((w-24)/52),cw=(w-24)/cols;
  for(let f=0;f<floors;f++){const y=top+20+f*fh;
    g+=`<path d="M${x} ${y+fh-2} L${x+w} ${y+fh-2}" stroke="${dark}" stroke-width="2" opacity=".35"/>`;
    for(let c=0;c<cols;c++){const wx=x+12+c*cw+cw*.18,ww=cw*.64,wy=y+6,wh=fh-14;const lit=night?rnd()<.55:rnd()<.12,balc=(c%3===1);
      g+=`<rect x="${f1(wx-2)}" y="${f1(wy-2)}" width="${f1(ww+4)}" height="${f1(wh+4)}" fill="${night?'#3A4062':'#F3EFE6'}"/>`;
      g+=`<rect x="${f1(wx)}" y="${f1(wy)}" width="${f1(ww)}" height="${f1(wh)}" fill="url(#${lit?'gGlassW':(night?'gGlassN':'gGlass')})"/>`;
      g+=`<path d="M${f1(wx+ww/2)} ${f1(wy)} L${f1(wx+ww/2)} ${f1(wy+wh)} M${f1(wx)} ${f1(wy+wh*.35)} L${f1(wx+ww)} ${f1(wy+wh*.35)}" stroke="${night?'#3A4062':'#F3EFE6'}" stroke-width="2"/>`;
      if(rnd()<.35)g+=`<rect x="${f1(wx)}" y="${f1(wy)}" width="${f1(ww*.3)}" height="${f1(wh)}" fill="${pick(['#E6B8A2','#C9D6A8','#F1E2B0','#B9C7E0'])}" opacity="${night?.5:.9}"/>`;
      if(balc){g+=`<rect x="${f1(wx-8)}" y="${f1(wy+wh*.45)}" width="${f1(ww+16)}" height="${f1(wh*.55+6)}" fill="${dark}" opacity=".85"/><path d="M${f1(wx-8)} ${f1(wy+wh*.45)} L${f1(wx+ww+8)} ${f1(wy+wh*.45)}" stroke="${night?'#4A5070':'#E9E4DA'}" stroke-width="2"/>`;
        if(rnd()<.35){for(let k=0;k<3;k++)g+=`<rect x="${f1(wx+k*ww/3)}" y="${f1(wy+wh*.3)}" width="${f1(ww/4)}" height="${f1(9+rnd()*6)}" fill="${pick(['#E0453F','#3A6EA8','#F4F4F4','#F2B640','#4FB38A'])}" opacity="${night?.5:1}"/>`;}
        else if(rnd()<.4)g+=`<circle cx="${f1(wx+ww*.25)}" cy="${f1(wy+wh*.42)}" r="6" fill="#4E8A47"/><circle cx="${f1(wx+ww*.7)}" cy="${f1(wy+wh*.4)}" r="5" fill="#5E9A4F"/>`;}
      if(!balc&&rnd()<.22)g+=`<rect x="${f1(wx+ww-6)}" y="${f1(wy+wh-2)}" width="18" height="12" rx="2" fill="${night?'#5A6080':'#E9EBEE'}" stroke="#A8ADB6" stroke-width="1.5"/>`;
      if(rnd()<.05)g+=`<circle cx="${f1(wx+ww+8)}" cy="${f1(wy+6)}" r="8" fill="#DADDE3" stroke="#9298A3" stroke-width="1.5"/>`;
    }}
  const sy=base-46;
  g+=`<rect x="${x}" y="${sy}" width="${w}" height="46" fill="${night?'#1A1E34':col.d}"/><rect x="${x+12}" y="${sy+10}" width="${w*.55}" height="34" fill="url(#gGlassW)" opacity="${night?1:.9}"/>`;
  g+=`<rect x="${x+w*.7}" y="${sy+8}" width="22" height="38" fill="#4A3A2A"/><path d="M${x+8} ${sy+2} L${x+16+w*.55} ${sy+2} L${x+24+w*.55} ${sy+14} L${x} ${sy+14}Z" fill="${sign[1]}"/>`;
  for(let k=0;k<Math.floor(w*.55/16);k++)g+=`<rect x="${x+8+k*16}" y="${sy+2}" width="8" height="12" fill="#fff" opacity=".35"/>`;
  g+=`<rect x="${x+12}" y="${sy-24}" width="${sign[0].length*15+26}" height="24" rx="4" fill="${sign[1]}"/><text x="${x+25}" y="${sy-5}" font-family="Inter Display" font-weight="900" font-size="19" fill="#fff" letter-spacing="1">${sign[0]}</text>`;
  if(night)g+=`<rect x="${x+12}" y="${sy-30}" width="${sign[0].length*15+26}" height="36" rx="6" fill="${sign[1]}" opacity=".25" filter="url(#fB6)"/>`;
  return g;}

// ---------- дерево ----------
function Wtree(x,y,s,{night=false,season='autumn'}={}){const pal=season==='autumn'?['#6F8F3A','#8DA33E','#C9A23A','#B9852E','#7E9A42','#D9B44A']:season==='green'?['#4E8A3A','#5E9A44','#6FAE4A','#3E7A32']:['#2B3A2A'];
  let g=`<g transform="translate(${f1(x)} ${y}) scale(${s.toFixed(3)})"><path d="M-7 0 L-5 -150 L5 -150 L7 0Z" fill="${night?'#22202A':'#5A4636'}"/><path d="M0 -130 L-30 -176 M0 -140 L28 -184" stroke="${night?'#22202A':'#5A4636'}" stroke-width="6"/>`;
  for(let k=0;k<16;k++){const a=rnd()*Math.PI*2,r=rnd()*52;g+=`<circle cx="${f1(Math.cos(a)*r)}" cy="${f1(-196+Math.sin(a)*r*.6)}" r="${f1(18+rnd()*14)}" fill="${night?pick(['#1A2420','#1F2A22','#24301F']):pick(pal)}"/>`;}
  g+=`<ellipse cx="0" cy="2" rx="30" ry="6" fill="#000" opacity=".15"/></g>`;return g;}
function Wlamp(x,y,{night=false}={}){return `<g transform="translate(${x} ${y})">${night?`<ellipse cx="-72" cy="-300" rx="80" ry="60" fill="url(#gLampGl)"/><ellipse cx="72" cy="-300" rx="80" ry="60" fill="url(#gLampGl)"/><path d="M-92 -310 L-150 0 L10 0 L-52 -310Z" fill="#FFE3A0" opacity=".08"/>`:''}<rect x="-4" y="-300" width="8" height="300" fill="#3E4450"/><rect x="-10" y="-12" width="20" height="12" fill="#2E333D"/>
  <path d="M0 -296 C0 -320 -40 -320 -70 -316 M0 -296 C0 -320 40 -320 70 -316" stroke="#3E4450" stroke-width="6" fill="none"/>
  <rect x="-92" y="-320" width="40" height="10" rx="5" fill="${night?'#FFE9B0':'#5A606C'}"/><rect x="52" y="-320" width="40" height="10" rx="5" fill="${night?'#FFE9B0':'#5A606C'}"/>
  <rect x="-10" y="-210" width="20" height="50" rx="3" fill="#E9E2D0"/><rect x="-8" y="-206" width="16" height="42" fill="#C8323B" opacity=".25"/></g>`;}
function Wtlight(x,y,id){return `<g transform="translate(${x} ${y})"><rect x="-4" y="-250" width="8" height="250" fill="#3E4450"/><rect x="-18" y="-330" width="36" height="96" rx="8" fill="#22262E"/>
  <circle id="${id}-r" cx="0" cy="-310" r="11" fill="#5A2222"/><circle id="${id}-y" cx="0" cy="-283" r="11" fill="#5A4A22"/><circle id="${id}-g" cx="0" cy="-256" r="11" fill="#38E07A"/>
  <rect x="10" y="-210" width="200" height="44" rx="6" fill="#1E5AA8" stroke="#fff" stroke-width="3"/><text x="110" y="-180" text-anchor="middle" font-family="Inter Display" font-weight="800" font-size="20" fill="#fff">пр. Аль-Фараби</text></g>`;}
function WbusStop(x,y){return `<g transform="translate(${x} ${y})"><rect x="0" y="-150" width="260" height="10" rx="4" fill="#3E4450"/><rect x="6" y="-140" width="6" height="140" fill="#3E4450"/><rect x="248" y="-140" width="6" height="140" fill="#3E4450"/>
  <rect x="14" y="-136" width="232" height="104" fill="#BFD8EA" opacity=".35" stroke="#E9EEF5" stroke-width="2"/><rect x="190" y="-134" width="52" height="96" fill="#F2B640"/><text x="216" y="-80" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="30" fill="#1A1D2B">А</text>
  <rect x="30" y="-46" width="150" height="10" rx="3" fill="#6B5A48"/><rect x="40" y="-36" width="6" height="36" fill="#3E4450"/><rect x="164" y="-36" width="6" height="36" fill="#3E4450"/></g>`;}

// ---------- машины ----------
const CARCOL=['#E8E8EC','#2B2F3A','#B9BEC8','#C8323B','#2F5D9E','#F2F2F2','#5B6472','#1E7A5A','#EED9B5'];
function Wwheel(id,x,r){return `<g transform="translate(${x} 0)"><circle r="${r}" fill="#1A1C21"/><g id="${id}"><circle r="${r*.62}" fill="#B9BEC8"/><circle r="${r*.5}" fill="#8A909B"/>${[0,1,2,3,4].map(k=>`<rect x="${f1(-r*.08)}" y="${f1(-r*.58)}" width="${f1(r*.16)}" height="${f1(r*.5)}" fill="#D9DDE3" transform="rotate(${k*72})"/>`).join('')}<circle r="${f1(r*.14)}" fill="#5A606C"/></g></g>`;}
function WcarD(id,type,col,{night=false}={}){
  let b='',w=[],L=250,R=26;
  const SED=`<path d="M-125 -18 C-125 -44 -118 -52 -96 -56 L-58 -60 L-24 -92 C-18 -98 -8 -100 4 -100 L56 -100 C70 -100 80 -96 88 -88 L114 -60 C126 -58 128 -52 128 -40 L128 -16 C128 -8 122 -4 114 -4 L-112 -4 C-122 -4 -125 -10 -125 -18Z"/>`;
  if(type==='sedan'||type==='taxi'){b=SED;w=[`M-50 -62 L-20 -90 L14 -92 L14 -62Z`,`M22 -92 L54 -92 C64 -92 70 -88 76 -82 L96 -62 L22 -62Z`];}
  if(type==='hatch'){L=210;R=24;b=`<path d="M-106 -18 C-106 -46 -100 -56 -80 -60 L-48 -64 L-18 -96 C-12 -102 -4 -104 6 -104 L66 -104 C80 -104 88 -96 92 -84 L104 -50 C108 -42 108 -30 106 -16 C104 -8 100 -4 92 -4 L-94 -4 C-104 -4 -106 -10 -106 -18Z"/>`;w=[`M-42 -66 L-14 -94 L16 -94 L16 -66Z`,`M24 -94 L64 -94 C74 -94 80 -88 84 -78 L90 -66 L24 -66Z`];}
  if(type==='suv'){L=270;R=29;b=`<path d="M-134 -22 C-134 -60 -126 -70 -104 -74 L-80 -78 L-56 -118 C-52 -124 -44 -128 -34 -128 L92 -128 C106 -128 114 -122 118 -110 L130 -76 C136 -70 138 -62 138 -46 L138 -18 C138 -8 132 -4 122 -4 L-120 -4 C-130 -4 -134 -10 -134 -22Z"/>`;w=[`M-72 -80 L-50 -118 L4 -118 L4 -80Z`,`M12 -118 L60 -118 L60 -80 L12 -80Z`,`M68 -118 L100 -118 C108 -118 112 -114 114 -106 L122 -80 L68 -80Z`];}
  let s=`<g id="${id}"><ellipse cx="0" cy="0" rx="${f1(L*.52)}" ry="10" fill="#000" opacity=".28"/><g fill="${col}">${b}</g><g fill="url(#gCarHi)">${b}</g>`;
  w.forEach(p=>s+=`<path d="${p}" fill="url(#${night?'gGlassN':'gCarGl'})" stroke="#20242C" stroke-width="2"/>`);
  s+=`<circle cx="${type==='suv'?-22:-4}" cy="${type==='suv'?-96:-74}" r="11" fill="#2A2E38" opacity=".75"/>`;
  s+=`<path d="M18 -60 L18 -12 M${type==='suv'?-74:-56} -60 L${type==='suv'?-74:-56} -12" stroke="#000" stroke-opacity=".25" stroke-width="2"/>`;
  s+=`<rect x="-4" y="-50" width="14" height="4" rx="2" fill="#000" opacity=".35"/><rect x="${type==='suv'?72:46}" y="-50" width="14" height="4" rx="2" fill="#000" opacity=".35"/>`;
  s+=`<path d="M${L/2-14} -46 l14 0 l0 12 l-16 0Z" fill="#FFF3C8"/><rect x="${-L/2}" y="-46" width="8" height="14" rx="2" fill="#C8323B"/>`;
  if(night)s+=`<path d="M${L/2} -40 L${L/2+260} -70 L${L/2+260} 10Z" fill="#FFF3C8" opacity=".12"/><circle cx="${-L/2+4}" cy="-39" r="14" fill="#FF3030" opacity=".35"/>`;
  s+=`<rect x="${-L/2-2}" y="-20" width="${L+6}" height="10" rx="5" fill="#000" opacity=".22"/>`;
  if(type==='taxi')s+=`<rect x="-6" y="-116" width="44" height="16" rx="4" fill="#1A1D2B"/><text x="16" y="-103" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="12" fill="#F2C230">TAXI</text>`;
  s+=`<g transform="translate(0 -6)">${Wwheel(id+'-w1',-L*.31,R)}${Wwheel(id+'-w2',L*.31,R)}</g></g>`;
  return {svg:s,L,R};}
function WbusD(id,{route='92 · Медеу',col='#2E9E6A'}={}){let s=`<g id="${id}"><ellipse cx="0" cy="0" rx="290" ry="12" fill="#000" opacity=".28"/>
  <path d="M-280 -14 L-280 -176 C-280 -188 -272 -194 -260 -194 L250 -194 C266 -194 276 -186 280 -170 L284 -60 L284 -14 C284 -8 280 -4 274 -4 L-272 -4 C-278 -4 -280 -8 -280 -14Z" fill="${col}"/>
  <path d="M-280 -60 L284 -60 L284 -40 L-280 -40Z" fill="#F2F2F2"/><rect x="-280" y="-194" width="564" height="14" fill="#fff" opacity=".25"/>`;
  for(let k=0;k<8;k++){const x=-262+k*62;s+=`<rect x="${x}" y="-170" width="54" height="74" rx="4" fill="url(#gCarGl)" stroke="#1B4A34" stroke-width="2"/>`;
    if(k%2===0||k===5)s+=`<circle cx="${x+27}" cy="-128" r="12" fill="${pick(['#2A2E38','#3A2E28','#4A3A30'])}" opacity=".8"/><path d="M${x+11} -96 C${x+11} -112 ${x+43} -112 ${x+43} -96Z" fill="${pick(['#3A6EA8','#C8323B','#5B6472','#E6B8A2'])}" opacity=".8"/>`;}
  s+=`<rect x="236" y="-170" width="40" height="120" rx="4" fill="url(#gCarGl)" stroke="#1B4A34" stroke-width="2"/><rect x="-60" y="-96" width="60" height="90" fill="#1B4A34" opacity=".5"/>
  <rect x="-250" y="-190" width="100" height="20" rx="3" fill="#1A1D2B"/><text x="-200" y="-174" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="15" fill="#F2B640">${route}</text><path d="M272 -46 l12 0 l0 14 l-12 0Z" fill="#FFF3C8"/>`;
  s+=`<g transform="translate(0 -6)">${Wwheel(id+'-w1',-180,30)}${Wwheel(id+'-w2',190,30)}</g></g>`;return {svg:s,L:560,R:30};}

// ---------- пешеход (сбоку) ----------
function walker(id,o){
  const sk=o.sk,hr=o.hr,top=o.top,pants=o.pants,shoe=o.shoe||'#2A2420';let s=`<g id="${id}"><g id="${id}-b">`;
  if(o.backpack)s+=`<rect x="-30" y="-146" width="18" height="44" rx="6" fill="${o.backpack}"/>`;
  s+=`<g id="${id}-l2"><path d="M-8 -84 L8 -84 L7 -6 L-7 -6Z" fill="${pants}" opacity=".85"/><path d="M-8 -8 h21 a5 5 0 0 1 0 8 h-21z" fill="${shoe}"/></g>`;
  s+=`<g id="${id}-a2"><path d="M-6 -138 L6 -138 L5 -92 L-5 -92Z" fill="${top}" opacity=".8"/><circle cx="0" cy="-90" r="5" fill="${sk}"/></g>`;
  s+=`<g id="${id}-l1"><path d="M-8 -84 L8 -84 L7 -6 L-7 -6Z" fill="${pants}"/><path d="M-8 -8 h21 a5 5 0 0 1 0 8 h-21z" fill="${shoe}"/></g>`;
  const cl=o.long?-50:-76;
  s+=`<path d="M-15 -146 C-20 -120 -19 -96 -17 ${cl} L17 ${cl} C19 -96 20 -120 15 -146 Q0 -154 -15 -146Z" fill="${top}"/>`;
  if(o.scarf)s+=`<path d="M-13 -148 Q0 -140 13 -148 L13 -140 Q0 -132 -13 -140Z" fill="${o.scarf}"/><path d="M8 -142 L14 -116 L8 -116Z" fill="${o.scarf}"/>`;
  s+=`<rect x="-5" y="-158" width="10" height="10" fill="${sk}"/><circle cx="2" cy="-170" r="15" fill="${sk}"/><path d="M15 -172 l5 5 l-5 2Z" fill="${sk}"/><circle cx="9" cy="-173" r="1.8" fill="#1B1530"/>`;
  if(o.hat)s+=`<path d="M-14 -172 C-14 -194 18 -194 18 -172Z" fill="${o.hat}"/><circle cx="2" cy="-192" r="5" fill="${o.hat}"/>`;
  else if(o.hairLong)s+=`<path d="M-14 -168 C-18 -190 10 -194 17 -178 C8 -182 0 -180 -4 -170 L-6 -140 L-16 -144Z" fill="${hr}"/>`;
  else s+=`<path d="M-13 -168 C-16 -188 12 -192 17 -176 C10 -180 2 -180 -6 -172Z" fill="${hr}"/>`;
  s+=`<g id="${id}-a1"><path d="M-6 -138 L6 -138 L5 -92 L-5 -92Z" fill="${top}"/><circle cx="0" cy="-90" r="5" fill="${sk}"/>`;
  if(o.bag)s+=`<path d="M-2 -90 L-10 -70 M2 -90 L10 -70" stroke="#3A2E28" stroke-width="2"/><rect x="-14" y="-72" width="28" height="22" rx="3" fill="${o.bag}"/>`;
  if(o.phone)s+=`<rect x="0" y="-100" width="7" height="12" rx="1.5" fill="#1A1D2B"/>`;
  s+=`</g></g></g>`;return s;}
function walkerSet(id,x,y,s,dir,ph,amp=1,o=1){
  const sw=Math.sin(ph)*amp,bob=Math.abs(Math.cos(ph))*3*amp,g=$(id);
  g.setAttribute('transform',`translate(${f1(x)} ${f1(y)}) scale(${(s*dir).toFixed(3)} ${s.toFixed(3)})`);g.setAttribute('opacity',o);
  $(id+'-b').setAttribute('transform',`translate(0 ${f1(-bob)})`);
  $(id+'-l1').setAttribute('transform',`rotate(${f1(sw*26)} 0 -84)`);$(id+'-l2').setAttribute('transform',`rotate(${f1(-sw*26)} 0 -84)`);
  $(id+'-a1').setAttribute('transform',`rotate(${f1(-sw*22)} 0 -138)`);$(id+'-a2').setAttribute('transform',`rotate(${f1(sw*22)} 0 -138)`);}
function randPerson(kid=false){return {sk:pick(SKIN),hr:pick(HAIR),top:pick(['#3A4A6E','#8A3A3A','#2E5E4E','#C98E3A','#5B4E7A','#2B2F3A','#A9573A','#E8E2D4','#4E6E9E','#7A2E46']),
  pants:pick(['#25304A','#2B2F3A','#3E3A36','#4A5568','#5A4632']),hat:rnd()<.3?pick(['#C8323B','#2B2F3A','#E8E2D4','#3A6EA8']):null,hairLong:rnd()<.45,
  scarf:rnd()<.35?pick(['#F2B640','#C8323B','#E8E2D4','#4FB38A']):null,bag:!kid&&rnd()<.3?pick(['#6B4A30','#1A1D2B','#C98E3A']):null,backpack:kid||rnd()<.15?pick(['#E0453F','#3A6EA8','#F2B640']):null,
  phone:!kid&&rnd()<.15,long:rnd()<.3};}

// ---------- улица целиком (проспект Аль-Фараби) ----------
// opts: night, people, cars, smog, stopped(машины стоят), seedv
function Wstreet(p,o={}){
  const st={p,cars:[],people:[],disks:[],birds:[],night:!!o.night,pigeons:0};seed=o.seedv||23;const N=st.night;
  let sky=`<rect x="0" y="0" width="1920" height="1080" fill="url(#${N?'gSkyN':(o.sky||'gSkyM')})"/>`;
  if(!N){sky+=`<circle id="${p}-sun" cx="1520" cy="210" r="260" fill="url(#gSunM)" opacity=".4"/>`;
    sky+=[[300,150,1],[900,90,.8],[1350,170,.9],[1750,110,.7]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})" opacity=".85"><ellipse cx="0" cy="0" rx="110" ry="26" fill="#fff"/><ellipse cx="-40" cy="-16" rx="50" ry="26" fill="#fff"/><ellipse cx="30" cy="-20" rx="60" ry="30" fill="#fff"/></g>`).join('');
    for(let i=0;i<7;i++){st.birds.push([200+rnd()*900,180+rnd()*160,rnd()*6]);sky+=`<path id="${p}-bd${i}" d="M-12 0 Q-6 -6 0 0 Q6 -6 12 0" stroke="#2B2F3A" stroke-width="2.6" fill="none"/>`;}}
  else sky+=starsSVG(120,420,p+'-st');
  const mt=Wmtn({night:N}),fc=WfarCity({night:N});
  let blocks='',x=-260,i=0;
  while(x<2500){const w=260+rnd()*140,fl=7+Math.floor(rnd()*4);blocks+=Wblock(x,w,fl,BCOL[i%BCOL.length],BSIGN[i%BSIGN.length],p+'-dk'+i,{night:N,disks:st.disks});x+=w+30+rnd()*40;i++;}
  let trees='';for(let tx=-200;tx<2500;tx+=150+rnd()*40)trees+=Wtree(tx,800,.85+rnd()*.2,{night:N});
  let road=`<rect x="-400" y="770" width="3200" height="40" fill="url(#gWalk)"/>`;
  for(let k=-400;k<2800;k+=48)road+=`<path d="M${k} 770 L${k-10} 810" stroke="#9A9283" stroke-width="1.5" opacity=".6"/>`;
  road+=`<rect x="-400" y="808" width="3200" height="8" fill="#8E877A"/><rect x="-400" y="816" width="3200" height="160" fill="url(#gRoad)"/>`;
  for(let k=-400;k<2800;k+=120)road+=`<rect x="${k}" y="853" width="64" height="5" fill="#E9E4D6" opacity=".8"/><rect x="${k+40}" y="935" width="64" height="5" fill="#E9E4D6" opacity=".8"/>`;
  road+=`<rect x="-400" y="893" width="3200" height="4" fill="#F2C230" opacity=".85"/><rect x="-400" y="899" width="3200" height="4" fill="#F2C230" opacity=".85"/>`;
  for(let k=0;k<9;k++)road+=`<rect x="1290" y="${822+k*17.5}" width="150" height="10" fill="#F2EFE6" opacity=".9" transform="skewX(-28)"/>`;
  road+=`<rect x="-400" y="974" width="3200" height="10" fill="#9A9283"/><rect x="-400" y="984" width="3200" height="100" fill="url(#gWalk)"/>`;
  for(let k=-400;k<2800;k+=64)road+=`<path d="M${k} 984 L${k-18} 1080" stroke="#9A9283" stroke-width="1.5" opacity=".6"/>`;
  if(N)road+=`<rect x="-400" y="770" width="3200" height="320" fill="#0A0E24" opacity=".45"/>`;
  let cars='';
  if(o.cars!==false){const TY=['sedan','hatch','suv','taxi','sedan','suv','hatch','sedan'];
    for(let k=0;k<7;k++){const ty=TY[k],c=WcarD(p+'-cf'+k,ty,ty==='taxi'?'#F2C230':pick(CARCOL),{night:N});cars+=c.svg;st.cars.push({id:p+'-cf'+k,x0:k*460+rnd()*60,v:-160,s:.72,y:876,L:c.L,R:c.R});}
    const bus=WbusD(p+'-bus');cars+=bus.svg;st.cars.push({id:p+'-bus',x0:300,v:140,s:.9,y:962,L:bus.L,R:30});
    for(let k=0;k<6;k++){const ty=TY[(k+3)%8],c=WcarD(p+'-cn'+k,ty,ty==='taxi'?'#F2C230':pick(CARCOL),{night:N});cars+=c.svg;st.cars.push({id:p+'-cn'+k,x0:860+k*420+rnd()*40,v:140,s:.9,y:962,L:c.L,R:c.R});}}
  let pf='',pn='';
  if(o.people!==false){for(let k=0;k<16;k++){const kid=rnd()<.15,q=randPerson(kid);pf+=walker(p+'-pf'+k,q);st.people.push({id:p+'-pf'+k,x0:-200+rnd()*2700,y:800,s:kid?.32:.46,dir:rnd()<.5?1:-1,v:26+rnd()*16,ph:rnd()*6});}
    for(let k=0;k<11;k++){const kid=rnd()<.18,q=randPerson(kid);pn+=walker(p+'-pn'+k,q);st.people.push({id:p+'-pn'+k,x0:-200+rnd()*2700,y:1050,s:kid?.62:.92,dir:rnd()<.5?1:-1,v:46+rnd()*22,ph:rnd()*6});}
    for(let k=0;k<3;k++){const q=randPerson();q.phone=k!==1;pn+=walker(p+'-ps'+k,q);st.people.push({id:p+'-ps'+k,x0:1660+k*70,y:1044,s:.9,dir:k===2?-1:1,v:0,ph:k,stand:1});}}
  let pig='';for(let k=0;k<6;k++){const px=420+k*34+rnd()*20;pig+=`<g id="${p}-pg${k}" transform="translate(${f1(px)} 1060)"><ellipse cx="0" cy="-10" rx="15" ry="9" fill="#7E8594"/><path d="M-4 -14 L-20 -8 L-4 -6Z" fill="#5E6472"/><g id="${p}-pg${k}-h"><circle cx="12" cy="-20" r="6" fill="#6C7382"/><path d="M17 -20 l5 1 l-5 2Z" fill="#E0B060"/><circle cx="13" cy="-21" r="1.3" fill="#111"/></g><path d="M-2 -2 l0 4 M4 -2 l0 4" stroke="#C06A5A" stroke-width="2"/></g>`;}
  if(!N&&o.people!==false)st.pigeons=6;
  const extra=o.extra||'';
  const svg=`${sky}<g id="${p}-birds"></g><g id="${p}-Lfar">${mt}<rect id="${p}-smogF" x="-200" y="0" width="2800" height="720" fill="url(#gSmog)" opacity="0"/>${fc}</g>
   <g id="${p}-Lmid">${blocks}<rect id="${p}-smogM" x="-300" y="300" width="3000" height="480" fill="#A8957A" opacity="0"/>${trees}</g>
   <g id="${p}-Lst">${road}${pf}${cars}${extra}</g>
   <g id="${p}-Lnear">${WbusStop(1630,1050)}${st.pigeons?pig:''}${pn}${[200,780,1360,1940,2520].map(x=>Wlamp(x,1066,{night:N})).join('')}${Wtlight(1240,1066,p+'-tl')}</g>
   <rect id="${p}-smogN" x="0" y="0" width="1920" height="1080" fill="#B3A184" opacity="0"/>`;
  // птицы вставляются в sky
  st.svg=svg.replace(`<g id="${p}-birds"></g>`,'');return st;}
// pan: сдвиг камеры; smog 0..1; disk 0..1 (яркость дисков); carK — множитель скорости машин (0 — стоят); people: множитель скорости людей
function WstreetSet(st,t,{pan=0,smog=0,disk=1,carK=1,people=1,carT=null,pplO=1}={}){const p=st.p;
  $(p+'-Lfar').setAttribute('transform',`translate(${f1(-pan*.18)} 0)`);$(p+'-Lmid').setAttribute('transform',`translate(${f1(-pan*.55)} 0)`);
  $(p+'-Lst').setAttribute('transform',`translate(${f1(-pan*.85)} 0)`);$(p+'-Lnear').setAttribute('transform',`translate(${f1(-pan)} 0)`);
  $(p+'-smogF').setAttribute('opacity',smog.toFixed(3));$(p+'-smogM').setAttribute('opacity',(.35*smog).toFixed(3));$(p+'-smogN').setAttribute('opacity',(.18*smog).toFixed(3));
  if(!st.night)$(p+'-sun').setAttribute('opacity',(.35+.65*(1-smog)).toFixed(3));
  st.disks.forEach(([id],k)=>{$(id+'-gl').setAttribute('opacity',(disk*(.45+.25*Math.sin(t*2.2+k)+.3*(1-smog))).toFixed(3));$(id+'-on').setAttribute('opacity',disk.toFixed(3));});
  st.birds.forEach(([x,y,ph],i)=>{const e=$(p+'-bd'+i);if(e)e.setAttribute('transform',`translate(${f1(x+t*38)} ${f1(y+Math.sin(t*.8+ph)*10)}) scale(1 ${(.4+.6*Math.abs(Math.sin(t*7+ph))).toFixed(2)})`);});
  const ct=carT===null?t:carT;
  st.cars.forEach(c=>{const x=wrapX(c.x0+c.v*ct*carK,-500,2700),dir=c.v<0?-1:1;$(c.id).setAttribute('transform',`translate(${f1(x)} ${c.y}) scale(${(c.s*dir).toFixed(2)} ${c.s})`);
    const rot=(c.v*ct*carK/(2*Math.PI*c.R))*360*dir;[c.id+'-w1',c.id+'-w2'].forEach(w=>$(w).setAttribute('transform',`rotate(${f1(rot)})`));});
  st.people.forEach(q=>{if(q.stand){walkerSet(q.id,q.x0,q.y,q.s,q.dir,.15*Math.sin(t*.7+q.ph),.1,pplO);return;}
    const x=wrapX(q.x0+q.v*q.dir*t*people,-200,2500);walkerSet(q.id,x,q.y,q.s,q.dir,q.ph+t*q.v*.11*people,people>0?1:0,pplO);});
  for(let k=0;k<st.pigeons;k++){const e=$(p+'-pg'+k+'-h'),pp=Math.max(0,Math.sin(t*3.2+k*1.7));e.setAttribute('transform',`translate(${f1(pp*4)} ${f1(pp*12)})`);}
}
// птицы: отдельный svg (добавить после неба)
function WstreetBirds(st){let s='';st.birds.forEach((b,i)=>s+=`<path id="${st.p}-bd${i}" d="M-12 0 Q-6 -6 0 0 Q6 -6 12 0" stroke="#2B2F3A" stroke-width="2.6" fill="none"/>`);return s;}
