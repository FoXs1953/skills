// =====================================================================
// Ядро: тайминги из cues.js, сцены, текстовые элементы, счётчик-HUD, рендер
// =====================================================================
const CU=window.CU||{};
function T(k){const v=CU[k];if(v===undefined){console.error('нет метки '+k);return 1e9;}return v;}
const IMP=[], FL=[];               // удары камеры и вспышки (заполняются в build сцен)
const hit=(k,a,dt=0)=>IMP.push([T(k)+dt,a]), flash=(k,a,dt=0)=>FL.push([T(k)+dt,a]);
const SC=[];
function defScene(o){SC.push(o);}
function mkScene(id,bg){const d=document.createElement('div');d.className='scene';d.id=id;
  d.innerHTML=`<div class="bg" style="background:${bg}"></div><svg class="full" viewBox="0 0 1920 1080" id="${id}-svg"></svg>`;$('cam').insertBefore(d,$('HUD'));return d;}
function tx(sid,id,t,{x,y,size=100,g='gold',center=false,lh=1.05,color,cls='h wt shadowT',z}={}){const e=document.createElement('div');
  e.className=cls+(center?' ctr':'');e.id=id;e.dataset.t=t;e.dataset.g=g;e.style.cssText=`left:${x}px;top:${y}px;font-size:${size}px;line-height:${lh}`+(color?`;color:${color}`:'')+(z?`;z-index:${z}`:'');$(sid).appendChild(e);return e;}
function el(sid,id,cls,html,css){const e=document.createElement('div');e.className=cls;e.id=id;e.innerHTML=html;e.style.cssText=css;$(sid).appendChild(e);return e;}
function chipD(sid,id,text,x,y){return el(sid,id,'chip dark',text,`left:${x}px;top:${y}px;padding:14px 30px`);}
function pillD(sid,id,text,col,x,y){return el(sid,id,'pillD',`<span class="dot" style="background:${col}"></span>${text}`,`left:${x}px;top:${y}px`);}
function svgAdd(sid,html){$(sid+'-svg').insertAdjacentHTML('beforeend',html);}
// плавное появление-уход элемента SVG
function fadeS(id,t,tin,tout=1e9,{d=.35,x=0,y=0,s=1,dy=30,s0=.9}={}){const p=P(t,tin,d),po=P(t,tout,.25);S($(id),{x,y:y+dy*(1-p),s:s*lerp(s0,1,p),o:p*(1-po)});return p*(1-po);}
// ---------- HUD: «до ответа» ----------
let HUDJ=[];
function hudInit(){HUDJ=[['mo',1],['by_month',30],['hm',90],['kg',150],['no',200],['mt',335],['yr',365]].map(([k,v])=>[T(k),v]);}
function hudRender(t){const h=$('HUD');const on=t>T('mo')+.4&&t<T('cd3')-.2&&!(t>T('r2')-.4&&t<T('by')-.2);
  if(!on){h.style.opacity=0;return;}
  let j=HUDJ[0],jn=null;for(let i=0;i<HUDJ.length;i++)if(t>=HUDJ[i][0]){j=HUDJ[i];jn=HUDJ[i+1]||null;}
  let v=j[1];if(jn){const pr=clamp((t-j[0])/Math.max(1,jn[0]-j[0]));v=Math.round(lerp(j[1],jn[1],Math.pow(pr,2.2)*.92));}
  $('HUD-n').textContent='день '+v;const fl=bell(t,j[0]-.02,j[0]+.08,j[0]+.6);
  h.style.opacity=clamp((t-T('mo')-.4)*3).toFixed(3);h.style.transform=`scale(${(1+.12*fl).toFixed(3)})`;h.style.borderColor=`rgba(255,${Math.round(215-120*fl)},${Math.round(120-80*fl)},${(.35+.6*fl).toFixed(2)})`;}
// ---------- рендер ----------
function buildAll(){
  SC.forEach(s=>{mkScene(s.id,s.bg);});
  SC.forEach(s=>{s.build&&s.build();});
  document.querySelectorAll('.scrim,.scrim2').forEach(e=>{const sc=e.parentElement,sv=sc.querySelector('svg.full');if(sv&&sv.nextSibling!==e)sc.insertBefore(e,sv.nextSibling);});
  SC.forEach((s,i)=>{s.tin=i===0?0:T(s.k)-(s.lead??.16);});
  SC.forEach((s,i)=>{s.tout=i<SC.length-1?SC[i+1].tin:1e9;});
  hudInit();buildWords();
}
function render(t){
  shakeCam(t,IMP);
  $('flash').style.opacity=flashAt(t,FL).toFixed(3);
  for(const s of SC){const f=s.push===false?scene:sc;if(!f(s.id,t,s.tin,s.tout,s.inT||'whip',s.outT||'whip'))continue;s.r(t,s.tin,s.tout);}
  hudRender(t);
}
