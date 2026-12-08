{
const $=s=>document.querySelector(s);
const NS='http://www.w3.org/2000/svg';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const T=ms=>RM?Math.min(ms,350):ms;
const wait=ms=>new Promise(r=>setTimeout(r,T(ms)));
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const add=(g,s)=>{if(typeof g==='string')g=$(g);g.insertAdjacentHTML('beforeend',s)};
const pct=(x,y)=>`left:${x/16}%;top:${y/9}%`;
const anim=(el,kf,ms,o={})=>el.animate(kf,{duration:T(ms),fill:'forwards',easing:'ease-in-out',...o});

/* ---------- build static artwork ---------- */
// ticket rays + seal edge
for(let i=0;i<=24;i++){const a=Math.PI+i*Math.PI/24;add('#rays',`<line x1="190" y1="150" x2="${190+260*Math.cos(a)}" y2="${150+260*Math.sin(a)}"/>`)}
{let d='';for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,r=31+(i%2?2.2:0)+rnd()*1.5;d+=(i?'L':'M')+(r*Math.cos(a)).toFixed(1)+','+(r*Math.sin(a)).toFixed(1)}$('#sealEdge').setAttribute('d',d+'Z')}
for(let i=0;i<16;i++)add('#petals',`<i class="petal" style="left:${(rnd()*100).toFixed(1)}%;top:${(rnd()*100).toFixed(1)}%;transform:rotate(${rnd()*360|0}deg) scale(${(.6+rnd()*.7).toFixed(2)})"></i>`);
// station A: ribs, arcs, columns, lamps, tiles, sleepers, clock ticks
for(let i=1;i<24;i++){const t=i/24,a=Math.PI+t*Math.PI;add('#ribs',`<line x1="800" y1="580" x2="${800+680*Math.cos(a)}" y2="${580+560*Math.sin(a)}"/>`)}
for(const k of[.78,.56,.36])add('#arcs',`<path transform="translate(800 580) scale(${k}) translate(-800 -580)" d="M150,580V330Q150,40 800,28Q1450,40 1450,330V580"/>`);
for(let i=0;i<60;i++){const a=i/60*Math.PI*2,l=i%5?4:9;add('#ticks',`<line x1="${50*Math.sin(a)}" y1="${-50*Math.cos(a)}" x2="${(50-l)*Math.sin(a)}" y2="${-(50-l)*Math.cos(a)}" stroke-width="${i%5?1:2.5}"/>`)}
const vp=[800,560];
[7,4.2,2.6,1.6,1].forEach(d=>{for(const s of[-1,1]){const x=vp[0]+s*640/d,w=74/d,top=vp[1]-520/d,base=vp[1]+300/d;
 add('#cols',`<rect x="${x-w/2}" y="${top}" width="${w}" height="${base-top}" fill="url(#col)"/><path d="M${x-w*.25},${top+30/d}V${base}M${x+w*.15},${top+30/d}V${base}" stroke="#30466f" stroke-width="${2/d}"/><path d="M${x-w*.8},${top}H${x+w*.8}V${top+12/d}H${x+w*.65}V${top+24/d}H${x-w*.65}V${top+12/d}H${x-w*.8}Z" fill="url(#g2)"/><rect x="${x-w*.7}" y="${base-14/d}" width="${w*1.4}" height="${14/d}" fill="#8a6424"/>`);
 const lx=vp[0]+s*430/d,ly=vp[1]-250/d,r=15/d;
 add('#chains',`<line x1="${lx}" y1="${vp[1]-520/d}" x2="${lx}" y2="${ly-r}" stroke-width="${2/d}"/>`);
 add('#cols',`<circle cx="${lx}" cy="${ly}" r="${r}" fill="#ffe9b8"/><path d="M${lx-r},${ly-r*.4}H${lx+r}" stroke="url(#g2)" stroke-width="${3/d}"/>`);
 add('#lampsA',`<div class="glow" data-d="${d}" style="${pct(lx,ly)};width:calc(var(--u)*${200/d+40});height:calc(var(--u)*${200/d+40});opacity:0"></div>`)}});
for(let k=1.05;k<12;k*=1.28){const y=vp[1]+340/k*.95;if(y<578)break;const xe=500+300*(900-y)/340;add('#tiles',`<line x1="0" y1="${y}" x2="${xe}" y2="${y}"/><line x1="1600" y1="${y}" x2="${1600-xe}" y2="${y}"/>`)}
for(let x=-1400;x<500;x+=130)add('#tiles',`<line x1="${x}" y1="900" x2="${800+(x-800)*.06}" y2="580"/><line x1="${1600-x}" y1="900" x2="${800-(x-800)*.06}" y2="580"/>`);
for(let k=1;k<26;k+=.55){const y=vp[1]+340/k;if(y<580)break;const hw=200/k;add('#sleepers',`<line x1="${800-hw}" y1="${y}" x2="${800+hw}" y2="${y}" stroke-width="${10/k}"/>`)}
for(let x=600;x<=1000;x+=20)add('#slats',`<line x1="${x}" y1="820" x2="${x}" y2="868"/>`);
for(let i=0;i<6;i++){add('#steamTop',`<div class="puff" style="${pct(800,330)};animation:rise ${3+i*.4}s ${i*.6}s ease-out infinite"></div>`)}
for(let i=0;i<8;i++){const s=i%2?1:-1;add('#steamA',`<div class="puff" data-s="${s}" style="${pct(800+s*240,850)}"></div>`)}
add(document.head,'<style>@keyframes rise{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}25%{opacity:.6}100%{opacity:0;transform:translate(-50%,-260%) scale(1.6)}}</style>');

// station B: windows, sleepers, lamps, train
for(let x=-120;x<1700;x+=320){add('#wins',`<g transform="translate(${x} 0)"><rect x="20" y="0" width="40" height="690" fill="#0e1830"/><rect x="18" y="300" width="44" height="16" fill="url(#g2)"/><path d="M100,640V260Q100,170 180,170Q260,170 260,260V640Z" fill="url(#wlit)" opacity=".85"/><path d="M180,170V640M140,180V640M220,180V640M100,330H260M100,480H260M180,250L120,200M180,250L240,200M180,250L180,170" stroke="#0a1326" stroke-width="5"/><path d="M100,640V260Q100,170 180,170Q260,170 260,260V640" fill="none" stroke="url(#g2)" stroke-width="5"/><circle cx="40" cy="248" r="9" fill="#ffe9b8"/><path d="M28,258H52L46,270H34Z" fill="url(#g2)"/></g>`);
 add('#lampsB',`<div class="glow" style="${pct(x+20+20,250)};width:calc(var(--u)*240);height:calc(var(--u)*240);opacity:.7"></div>`)}
for(let x=0;x<1600;x+=48)add('#slp',`<rect x="${x}" y="764" width="26" height="22"/>`);
for(let x=0;x<1700;x+=90)add('#ftiles',`<line x1="${x}" y1="834" x2="${x-60}" y2="900"/>`);
const wheels=[];
{
 let s=`<defs><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22386a"/><stop offset=".5" stop-color="#14254a"/><stop offset="1" stop-color="#0a1428"/></linearGradient><linearGradient id="win2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2a0"/><stop offset="1" stop-color="#e59a48"/></linearGradient></defs>`;
 // locomotive, nose to the left
 s+=`<path d="M40,700C40,560 110,430 300,392H1080V700Z" fill="url(#tb)"/><path d="M40,700C44,640 60,600 90,575H1080V700Z" fill="#0b4436"/><path d="M90,575H1080" stroke="url(#g2)" stroke-width="5"/><path d="M70,620H1080M60,650H1080" stroke="url(#g2)" stroke-width="3"/>`;
 s+=`<path d="M300,392H1080V380Q700,350 300,392Z" fill="#0d1a36"/><circle cx="92" cy="520" r="24" fill="url(#g2)"/><circle cx="92" cy="520" r="17" fill="#fff4d0"/>`;
 s+=`<g fill="none" stroke="url(#g2)" stroke-width="6" stroke-linecap="round"><path d="M120,470Q200,420 330,412M100,500Q200,450 330,442M86,530Q200,480 330,472"/></g>`;
 s+=`<rect x="420" y="470" width="360" height="52" rx="6" fill="url(#g2)"/><text x="600" y="505" text-anchor="middle" font-family="Limelight" font-size="27" fill="#0b1630" letter-spacing="2">THE FOREVER EXPRESS</text>`;
 s+=`<rect x="900" y="430" width="130" height="90" rx="14" fill="url(#win2)" stroke="url(#g2)" stroke-width="4"/><rect x="0" y="690" width="1080" height="14" fill="#05080f"/>`;
 // coaches
 const coach=(x0,len,letter)=>{let c=`<path d="M${x0},700V420Q${x0},372 ${x0+60},366H${x0+len-60}Q${x0+len},372 ${x0+len},420V700Z" fill="url(#tb)"/><path d="M${x0},600H${x0+len}V700H${x0}Z" fill="#5b1326"/><path d="M${x0},600H${x0+len}M${x0},430H${x0+len}" stroke="url(#g2)" stroke-width="4"/><path d="M${x0},590H${x0+len}" stroke="#d2ab57" stroke-width="1.2"/><rect x="${x0}" y="690" width="${len}" height="14" fill="#05080f"/>`;
  const door=x0+580;
  for(let wx=x0+60;wx<x0+len-80;wx+=130){if(Math.abs(wx+50-door)<110)continue;c+=`<rect x="${wx}" y="455" width="100" height="105" rx="14" fill="url(#win2)"/><path d="M${wx},462Q${wx+18},500 ${wx+8},560H${wx}ZM${wx+100},462Q${wx+82},500 ${wx+92},560H${wx+100}Z" fill="#0f5a46"/><circle cx="${wx+50}" cy="528" r="9" fill="#fff6dc"/><path d="M${wx+42},540H${wx+58}" stroke="#7a4b1c" stroke-width="3"/><rect x="${wx}" y="455" width="100" height="105" rx="14" fill="none" stroke="url(#g2)" stroke-width="4"/>`}
  c+=`<rect x="${door-50}" y="410" width="100" height="282" rx="8" fill="#0d1b38" stroke="url(#g2)" stroke-width="4"/><ellipse cx="${door}" cy="480" rx="30" ry="40" fill="url(#win2)" stroke="url(#g2)" stroke-width="4"/><rect x="${door+30}" y="560" width="8" height="40" rx="4" fill="url(#g2)"/><circle cx="${door}" cy="640" r="26" fill="url(#g2)"/><text x="${door}" y="652" text-anchor="middle" font-family="Limelight" font-size="32" fill="#0b1630">${letter}</text><text x="${door}" y="400" text-anchor="middle" font-family="Limelight" font-size="18" fill="#f4dc97" letter-spacing="2">FIRST CLASS</text>`;
  c+=`<g transform="translate(${x0+len*.25} 650)"><circle r="22" fill="none" stroke="url(#g2)" stroke-width="3"/><text y="7" text-anchor="middle" font-family="Limelight" font-size="18" fill="#f4dc97">${window.WEDDING.mono}</text></g>`;
  return c};
 s+=coach(1120,1180,'A')+coach(2320,1180,'B');
 s+=`<path d="M1080,600H1120M2300,600H2320" stroke="#333" stroke-width="16"/>`;
 $('#tbSvg').innerHTML=s;
 const W=(x,r,big)=>wheels.push({x,r,big});
 [330,445,560].forEach(x=>W(x,50,1));[150,225,800,875].forEach(x=>W(x,30));
 [1220,1300,2140,2220,2420,2500].forEach(x=>W(x,30));
 const wsvg=big=>{let sp='';const n=big?12:8;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;sp+=`<line x1="0" y1="0" x2="${44*Math.cos(a)}" y2="${44*Math.sin(a)}"/>`}return `<svg viewBox="-50 -50 100 100"><circle r="48" fill="#0c0f16" stroke="#8b93a6" stroke-width="4"/><circle r="44" fill="none" stroke="#c99a3a" stroke-width="3"/><g stroke="#a58034" stroke-width="${big?4:5}">${sp}</g><circle r="11" fill="url(#g2)"/>${big?'<circle cx="0" cy="-28" r="6" fill="#d2ab57"/>':''}</svg>`};
 wheels.forEach(w=>{const d=document.createElement('div');d.className='wheel';d.style.cssText=`left:${(w.x-w.r)/32}%;top:${(772-2*w.r)/9}%;width:${w.r*2/32}%;height:${w.r*2/9}%`;d.innerHTML=wsvg(w.big);$('#trainB').appendChild(d);w.el=d});
 const rod=$('#rod');rod.style.cssText=`left:${300/32}%;top:${(722-28-4)/9}%;width:${290/32}%;height:${8/9}%;background:linear-gradient(#f3d68c,#8a6424);border-radius:4px`;
}
for(let i=0;i<10;i++)add('#steamB',`<div class="puff" style="${pct(560+i*50+rnd()*30,760)}"></div>`);

// compartment: panels, tufts, fringe, carpet, landscape
for(const x of[20,250,1360,1130])add('#panels',`<rect x="${x}" y="190" width="200" height="100" rx="8"/>`);
add('#panels','<path d="M640,40Q800,-20 960,40" /><path d="M700,40Q800,10 900,40"/>');
for(let r=0;r<4;r++)for(let c=0;c<5;c++){add('#tufts',`<circle cx="${50+c*85+(r%2)*42}" cy="${380+r*70}" r="5"/><circle cx="${1550-c*85-(r%2)*42}" cy="${380+r*70}" r="5"/>`)}
for(let x=602;x<682;x+=6)add('#fringe',`<line x1="${x}" y1="522" x2="${x}" y2="534"/>`);
for(let x=0;x<1600;x+=80)add('#carpet',`<path d="M${x},865L${x+40},840L${x+80},865L${x+40},890Z"/>`);
/* ---------- split-flap boards ---------- */
const CH=' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:&·';
document.querySelectorAll('.row').forEach(r=>{for(let i=0;i<+r.dataset.w;i++)r.appendChild(document.createElement('b'))});
function flap(row,text){const cells=[...row.children],w=cells.length,t=text.toUpperCase().padStart(Math.floor((w+text.length)/2)).padEnd(w).slice(0,w);
 return Promise.all(cells.map((c,i)=>new Promise(res=>{let n=RM?0:6+((i*7)%9);const tick=()=>{if(n--<=0){c.textContent=t[i];res();return}c.textContent=CH[(Math.random()*CH.length)|0];setTimeout(tick,55)};setTimeout(tick,i*25)})))}
const rows=s=>[...document.querySelectorAll(s+' .row')];

/* ---------- audio ---------- */
const aud=$('#aud'),mb=$('#music');let fadeT;
let userPaused=false;
function startMusic(){if(!aud.paused||userPaused)return;try{aud.volume=0}catch(e){}const p=aud.play();if(p&&p.catch)p.catch(()=>{});mb.classList.add('on');
 let v=0;clearInterval(fadeT);fadeT=setInterval(()=>{v=Math.min(.85,v+.04);try{aud.volume=v}catch(e){}if(v>=.85)clearInterval(fadeT)},120)}
aud.addEventListener('play',()=>{mb.classList.add('playing');mb.setAttribute('aria-label','Pause music');mb.setAttribute('aria-pressed','true')});
aud.addEventListener('pause',()=>{mb.classList.remove('playing');mb.setAttribute('aria-label','Play music');mb.setAttribute('aria-pressed','false')});
mb.addEventListener('click',()=>{if(aud.paused){userPaused=false;const p=aud.play();if(p&&p.catch)p.catch(()=>{});try{aud.volume=.85}catch(e){}}else{userPaused=true;aud.pause()}});

/* ---------- scene helpers ---------- */
const show=id=>{const s=$(id);s.hidden=false;return s};
const hide=id=>{$(id).hidden=true};
const cap=(id,on=true)=>anim($(id),[{opacity:on?0:1},{opacity:on?1:0}],1200);
let skipped=false;

/* ---------- 1. ticket ---------- */
const tk=$('#ticket'),ring=$('#ring'),C=270.2,HOLD=800;let t0=0,raf=0,done=false,holding=false,touched=false;
function hold(){holding=true;touched=true;startMusic();t0=performance.now();ring.style.transition='none';$('#tHint').textContent='Hold…';
 const loop=now=>{const p=Math.min(1,(now-t0)/HOLD);ring.style.strokeDashoffset=C*(1-p);tWrapScale(1-.03*p);if(p>=1)punch();else raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}
function release(){if(touched&&aud.paused)startMusic();if(!holding||done)return;holding=false;cancelAnimationFrame(raf);ring.style.transition='stroke-dashoffset .4s';ring.style.strokeDashoffset=C;tWrapScale(1);$('#tHint').textContent='Hold a moment longer to punch it'}
const tw=$('#tWrap');const tWrapScale=s=>tw.style.transform=`translate(-50%,-50%) scale(${s})`;
tk.addEventListener('pointerdown',e=>{if(done)return;e.preventDefault();tk.setPointerCapture?.(e.pointerId);hold()});
addEventListener('pointerup',release);addEventListener('pointercancel',release);
tk.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat&&!done){e.preventDefault();hold()}});
tk.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')release()});
tk.addEventListener('contextmenu',e=>e.preventDefault());

async function punch(){if(done)return;done=true;holding=false;cancelAnimationFrame(raf);
 $('#hole').setAttribute('transform','');ring.style.opacity=0;$('#tHint').textContent='';
 tw.animate([{transform:'translate(-50%,-50%) scale(.97) rotate(0)'},{transform:'translate(-50%,-50%) scale(1.01) rotate(-.8deg)'},{transform:'translate(-50%,-50%) scale(1) rotate(0)'}],{duration:T(260),fill:'forwards'});
 const hr=$('#hole').getBoundingClientRect(),cx=hr.left+hr.width/2,cy=hr.top+hr.height/2;
 const ch=$('#chad');ch.style.left=cx-13+'px';ch.style.top=cy-12+'px';ch.style.width=hr.width+'px';ch.style.height=hr.height+'px';
 anim(ch,[{opacity:1,transform:'translate(0,0) rotate(0)'},{opacity:1,transform:'translate(-30px,180px) rotate(160deg)',offset:.7},{opacity:0,transform:'translate(-40px,260px) rotate(220deg)'}],1300,{easing:'cubic-bezier(.4,0,.8,.6)'});
 anim($('#stamp'),[{opacity:0,transform:'scale(1.6)'},{opacity:.9,transform:'scale(1)'}],260,{delay:T(380),easing:'cubic-bezier(.3,1.6,.6,1)'});
 if(skipped)return;
 await wait(1500);if(skipped)return;
 const h=$('#halo');h.style.left=cx+'px';h.style.top=cy+'px';h.style.width=h.style.height=Math.max(80,hr.width*2.4)+'px';
 anim($('#dark'),[{opacity:0},{opacity:1}],1400);anim($('#petals'),[{opacity:1},{opacity:0}],1400);
 anim(h,[{opacity:0},{opacity:1}],900,{delay:T(300)});
 await wait(1600);if(skipped)return;
 anim(tw,[{opacity:1},{opacity:0}],1100);
 await wait(1100);if(skipped)return;
 stationA(h);
}

/* ---------- 2. head-on arrival ---------- */
function stagePt(stage,x,y){const r=stage.getBoundingClientRect();return[r.left+x/1600*r.width,r.top+y/900*r.height]}
async function stationA(h){const sA=show('#sA');sA.style.opacity=0;
 const s0=.055,[hx,hy]=stagePt(sA.querySelector('.stage'),800,560-130*s0);
 anim(h,[{left:h.style.left,top:h.style.top,opacity:1,width:h.style.width,height:h.style.height},{left:hx+'px',top:hy+'px',opacity:.9,width:'60px',height:'60px'}],1600,{easing:'cubic-bezier(.6,0,.3,1)'});
 await wait(1300);if(skipped)return;
 anim(sA,[{opacity:0},{opacity:1}],2200);anim(h,[{opacity:.9},{opacity:0}],1600,{delay:T(900)});
 setTimeout(()=>{hide('#sT')},T(2400));
 // lamps far to near
 [...document.querySelectorAll('#lampsA .glow')].sort((a,b)=>b.dataset.d-a.dataset.d).forEach((g,i)=>anim(g,[{opacity:0},{opacity:.5},{opacity:.2},{opacity:.85}],700,{delay:T(800+i*180)}));
 const [r1,r2,r3]=rows('#boardA');flap(r1,'FOREVER EXPRESS');flap(r2,window.WEDDING.short);setTimeout(()=>flap(r3,'APPROACHING'),T(900));
 setTimeout(()=>cap('#capA'),T(1400));
 // train approach: d from 18 to 1, braking
 const D=9000,kf=[],bk=[];for(let i=0;i<=40;i++){const t=i/40,d=1+17*(1-t)**2.2,s=1/d;kf.push({transform:`scale(${Math.max(s0,s).toFixed(4)})`});bk.push({opacity:Math.min(1,s*1.6+.15)})}
 anim($('#trainA'),kf,D,{easing:'linear',delay:T(600)});anim($('#bloom'),bk,D,{easing:'linear',delay:T(600)});
 anim($('#streak'),[{opacity:0},{opacity:0,offset:.6},{opacity:.9},{opacity:.5}],D,{delay:T(600)});
 anim($('#pool'),[{opacity:0},{opacity:0,offset:.5},{opacity:1}],D,{delay:T(600)});
 await wait(D+600);if(skipped)return;
 flap(r3,'NOW BOARDING');cap('#capA',false);
 document.querySelectorAll('#steamA .puff').forEach((p,i)=>anim(p,[{opacity:0,transform:'translate(-50%,-50%) scale(.3)'},{opacity:.75,offset:.25},{opacity:0,transform:`translate(${p.dataset.s*(120+i*30)-50}%,${-90-i*12}%) scale(${1.6+i*.15})`}],2600+i*200,{delay:T(i*120),easing:'ease-out'}));
 await wait(2200);if(skipped)return;
 const sB=show('#sB');sB.style.opacity=0;anim(sB,[{opacity:0},{opacity:1}],1200);
 setTimeout(()=>hide('#sA'),T(1300));stationB();
}

/* ---------- 3. side-on arrival with wheels ---------- */
function stationB(){const tb=$('#trainB'),st=$('#stB');const D=T(7500),start=performance.now(),x0=1600,x1=-900;
 setTimeout(()=>cap('#capB'),T(1200));
 const step=now=>{if(skipped)return;const t=Math.min(1,(now-start)/D),e=1-(1-t)**3,x=x0+(x1-x0)*e,u=st.clientWidth/1600;
  tb.style.transform=`translate3d(${x*u}px,0,0)`;const dist=(x0-x);
  for(const w of wheels)w.el.style.transform=`rotate(${(-dist/w.r)*57.3}deg)`;
  const a=-dist/50;$('#rod').style.transform=`translate3d(${Math.sin(a)*28*u}px,${-Math.cos(a)*28*u+28*u}px,0)`;
  if(t<1)requestAnimationFrame(step);else arrivedB()};requestAnimationFrame(step)}
function arrivedB(){document.querySelectorAll('#steamB .puff').forEach((p,i)=>anim(p,[{opacity:0,transform:'translate(-50%,-50%) scale(.3)'},{opacity:.7,offset:.3},{opacity:0,transform:`translate(${(i-5)*40-50}%,-160%) scale(1.8)`}],2600,{delay:T(i*90),easing:'ease-out'}));
 anim($('#doorGlow'),[{opacity:0},{opacity:.8}],1500,{delay:T(600)});
 setTimeout(()=>{cap('#capB',false);$('#aboard').classList.add('on');$('#aboard').focus({preventScroll:true})},T(1600))}
$('#aboard').addEventListener('click',async()=>{const b=$('#aboard');b.classList.remove('on');startMusic();
 const st=$('#stB');st.style.transformOrigin='50% 53.3%';
 anim(st,[{transform:'translate(-50%,-50%) scale(1)'},{transform:'translate(-50%,-50%) scale(3.4)'}],1700,{easing:'cubic-bezier(.6,0,.4,1)'});
 anim($('#doorGlow'),[{opacity:.8},{opacity:1}],1700);
 await wait(1100);const sC=show('#sC');sC.style.opacity=0;anim(sC,[{opacity:0,filter:'brightness(2.2)'},{opacity:1,filter:'brightness(1)'}],1400);
 setTimeout(()=>hide('#sB'),T(1500));compartment()});

/* ================= FULL JOURNEY ================= */
const W=window.WEDDING,EV=W.events,ART=window.ART;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// personalise the ticket from data
document.querySelectorAll('#ticket text').forEach(t=>{if(t.textContent==='Inaya & Zayan')t.textContent=W.short;if(t.textContent==='IZ')t.textContent=W.mono});
// build each destination's artwork once, into shared defs (used by scenes and postcards)
{let s='';EV.forEach(e=>{const a=ART[e.key]();e._fx=a.fx;s+=`<g id="ab-${e.key}">${a.base}</g><g id="ad-${e.key}">${a.drop}</g>`});$('#artDefs').innerHTML=s}

/* ---------- time helpers ---------- */
const utc=str=>{const [d,t]=str.split('T'),[y,m,dd]=d.split('-').map(Number),[h,mi]=t.split(':').map(Number);return new Date(Date.UTC(y,m-1,dd,h-W.tz,mi))};
const gfmt=dt=>dt.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
const maps=e=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(e.venue+', '+e.address);
const gcal=e=>'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(`${e.name}: ${W.short}`)+'&dates='+gfmt(utc(e.start))+'/'+gfmt(utc(e.end))+'&location='+encodeURIComponent(e.venue+', '+e.address)+'&details='+encodeURIComponent(`The Last Train to Forever · ${e.station}`);
const toast=msg=>{const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2200)};
const copy=async(txt,ok)=>{try{await navigator.clipboard.writeText(txt);toast(ok)}catch(e){toast('Copy is blocked here. Select the text and copy it.')}};
function setVol(v){if(aud.paused)return;let c=aud.volume;clearInterval(fadeT);fadeT=setInterval(()=>{c+=(v-c)*.15;try{aud.volume=Math.max(0,Math.min(1,c))}catch(e){}if(Math.abs(v-c)<.01)clearInterval(fadeT)},80)}

/* ---------- compartment window themes, one per leg ---------- */
const TH=[
 {sky:'linear-gradient(#050816,#141a3a 60%,#3a2a55)',far:'#1d1b40',mid:'#11122c',tree:'#08091c',lit:'#ffcf73',near:'#04050d',cel:'moon',town:1},
 {sky:'linear-gradient(#7cc0e2,#cfe9ee 55%,#fff1c0)',far:'#8fb0c4',mid:'#7da34a',tree:'#4f7a2a',lit:'#f2c94c',near:'#4a3622',cel:'sun',field:1},
 {sky:'linear-gradient(#081127 0%,#1d1f4a 45%,#5a3260 72%,#b86a4f 100%)',far:'#2a2556',mid:'#141634',tree:'#0c0d24',lit:'#ffcf73',near:'#06071a',cel:'crescent'},
 {sky:'linear-gradient(#efe3c6,#fbf3e0 50%,#f2dcae)',far:'#cfc9a8',mid:'#a9b59a',tree:'#7f9476',lit:'#fffaf0',near:'#7a6e58',cel:'softsun'},
 {sky:'linear-gradient(#1a0510,#5a1030 45%,#c44a3a 80%,#f08a3d)',far:'#3a0c22',mid:'#22061a',tree:'#14030f',lit:'#ffcf73',near:'#0a0208',cel:'fireworks'},
 {sky:'linear-gradient(#02040c,#0b1430 60%,#1a2752)',far:'#1a2546',mid:'#0e1633',tree:'#070b1c',lit:'#cfd6e2',near:'#03050d',cel:'full'}];
function renderWindow(th){
 $('#sky2').style.background=th.sky;
 let c='';seed=13;if(th.cel!=='sun'&&th.cel!=='softsun')for(let i=0;i<40;i++)c+=`<circle cx="${(rnd()*480).toFixed(1)}" cy="${(rnd()*170).toFixed(1)}" r="${(rnd()*1.2+.3).toFixed(2)}" fill="#fff" opacity="${(.4+rnd()*.6).toFixed(2)}"/>`;
 if(th.cel==='moon')c+='<circle cx="370" cy="70" r="16" fill="#f7ecc9"/><circle cx="378" cy="64" r="14" fill="#141a3a"/>';
 if(th.cel==='crescent')c+='<circle cx="370" cy="70" r="20" fill="#f7ecc9"/><circle cx="380" cy="64" r="18" fill="#1d1f4a"/>';
 if(th.cel==='full')c+='<circle cx="360" cy="80" r="34" fill="#f4f1e6"/><circle cx="360" cy="80" r="60" fill="#f4f1e6" opacity=".12"/>';
 if(th.cel==='sun')c+='<circle cx="350" cy="90" r="30" fill="#fff6c8"/><circle cx="350" cy="90" r="60" fill="#fff6c8" opacity=".35"/>';
 if(th.cel==='softsun')c+='<circle cx="140" cy="110" r="40" fill="#fffaf0" opacity=".9"/><circle cx="140" cy="110" r="80" fill="#fffaf0" opacity=".3"/>';
 if(th.cel==='fireworks')[[120,70,'#ffcf5a'],[330,50,'#ff5d8f'],[420,110,'#9ef0c8']].forEach(([x,y,col])=>{for(let k=0;k<12;k++){const a=k/12*6.283;c+=`<circle cx="${(x+18*Math.cos(a)).toFixed(1)}" cy="${(y+18*Math.sin(a)).toFixed(1)}" r="1.8" fill="${col}"/>`}});
 $('#cel').innerHTML=c;
 let d='M0,390V230';for(let x=0;x<=960;x+=60)d+=`L${x},${(220-60*Math.abs(Math.sin(x/130))-30*Math.abs(Math.sin(x/47+1))).toFixed(1)}`;d+='L960,230';
 const d2=d.replace(/(\d+(\.\d+)?),/g,(m,n)=>`${+n+960},`);$('#farP').setAttribute('d',d+'V390Z'+d2+'V390Z');$('#farP').setAttribute('fill',th.far);
 const hill=o=>{let p=`M${o},390V300`;for(let x=0;x<=960;x+=40)p+=`L${o+x},${(290-26*Math.sin(x/90)-12*Math.sin(x/33)).toFixed(1)}`;return p+'V390Z'};
 let trees='',lights='',town='';seed=11;for(let i=0;i<22;i++){const x=rnd()*940+10,y=285-26*Math.sin(x/90)-12*Math.sin(x/33),h=20+rnd()*26;trees+=`<path d="M${x.toFixed(1)},${(y+4).toFixed(1)}L${(x-h*.35).toFixed(1)},${(y+4).toFixed(1)}Q${x.toFixed(1)},${(y-h*1.3).toFixed(1)} ${(x+h*.35).toFixed(1)},${(y+4).toFixed(1)}Z"/>`;if(rnd()>.55)lights+=`<circle cx="${(x+14).toFixed(1)}" cy="${(y+12).toFixed(1)}" r="2.2"/>`}
 if(th.town){seed=19;for(let x=380;x<640;x+=26){const h=30+rnd()*60;town+=`<rect x="${x}" y="${(300-h).toFixed(1)}" width="22" height="${h.toFixed(1)}"/>`;for(let wy=300-h+8;wy<290;wy+=12)if(rnd()>.4)lights+=`<rect x="${x+5}" y="${wy.toFixed(1)}" width="4" height="5"/><rect x="${x+13}" y="${wy.toFixed(1)}" width="4" height="5"/>`}}
 let m='';for(const o of[0,960]){m+=`<g fill="${th.tree}" transform="translate(${o} 0)">${town}</g><path d="${hill(o)}" fill="${th.mid}"/>${th.field?`<path d="M${o},330Q${o+480},318 ${o+960},330V390H${o}Z" fill="#efc319"/><path d="M${o},350H${o+960}M${o},368H${o+960}" stroke="#d4a40f" stroke-width="3" stroke-dasharray="5 8"/>`:''}<g fill="${th.tree}" transform="translate(${o} 0)">${trees}</g><g fill="${th.lit}" transform="translate(${o} 0)">${th.field?'':lights}</g>`}
 $('#midG').innerHTML=m;
 let n='';for(const o of[0,960])n+=`<path d="M${o},120Q${o+240},160 ${o+480},120T${o+960},120M${o},140Q${o+240},180 ${o+480},140T${o+960},140" stroke="${th.near}" stroke-width="2" fill="none"/><rect x="${o+470}" y="100" width="14" height="290" fill="${th.near}"/><rect x="${o+452}" y="116" width="50" height="7" fill="${th.near}"/><path d="M${o},372Q${o+480},356 ${o+960},372V390H${o}Z" fill="${th.near}"/>`;
 $('#nearG').innerHTML=n}
const ARR=[['#2a0c2e','#3a1a10','#ffe39a'],['#f3dfa8','#b5741d','#f29a1d'],['#06281f','#3b1d0b','#ffd66b'],['#f6efe0','#c8bfa0','#ffffff'],['#3c0b18','#2a0610','#ffcf5a'],['#0e1733','#1c2a55','#cfd6e2']];
function renderArrive(i){const [bg,ar,fl]=i<0?['#0b1326','#1b2232','#ffe9b8']:ARR[i],label=i<0?'PLATFORM 13':EV[i].station.replace(/^The /,'').toUpperCase();
 let a=`<rect width="480" height="390" fill="${bg}"/>`;for(let x=20;x<480;x+=150)a+=`<path d="M${x},390V190H${x+20}V170H${x+100}V190H${x+120}V390Z" fill="${ar}" stroke="#d2ab57" stroke-width="3"/>`;
 for(let i2=0;i2<70;i2++)a+=`<circle cx="${i2*7}" cy="${(150+14*Math.sin(i2/11*Math.PI)).toFixed(1)}" r="2.6" fill="${fl}"/>`;
 for(let x=40;x<480;x+=150)for(let y=196;y<330;y+=12)a+=`<circle cx="${x+40}" cy="${y}" r="4.2" fill="${fl}" opacity=".85"/>`;
 a+=`<rect x="90" y="40" width="300" height="56" rx="6" fill="#c9a24a"/><rect x="98" y="48" width="284" height="40" rx="4" fill="#0b1630"/><text x="240" y="75" text-anchor="middle" font-family="Limelight" font-size="${label.length>16?17:21}" fill="#f4dc97">${esc(label)}</text>`;
 a+='<rect x="0" y="330" width="480" height="60" fill="#1b2232"/><rect x="0" y="330" width="480" height="5" fill="#d6b45a"/>';
 $('#arrG').innerHTML=a}
const strips=()=>['#far','#midS','#nearS'].flatMap(s=>$(s).getAnimations());
function ramp(from,to,ms){return new Promise(res=>{const an=strips(),st=performance.now(),D=T(ms);an.forEach(a=>{a.playbackRate=Math.max(from,.0001);a.play()});
 const step=now=>{const t=Math.min(1,(now-st)/D),e=t<.5?2*t*t:1-(-2*t+2)**2/2,r=from+(to-from)*e;an.forEach(a=>a.playbackRate=Math.max(r,.0001));if(t<1)requestAnimationFrame(step);else{if(to===0)an.forEach(a=>a.pause());res()}};requestAnimationFrame(step)})}

/* ---------- state ---------- */
const nav=$('#nav');let boarded=false,cur=-1,busy=false,visible='#sT';
const setVisible=id=>{visible=id};

/* ---------- 4. compartment (hub between stations) ---------- */
async function compartment(){boarded=true;setVisible('#sC');renderWindow(TH[0]);renderArrive(-1);
 $('#arrive').style.transform='translateX(0)';strips().forEach(a=>a.pause());$('#rock').style.animationPlayState='paused';
 const [r1,r2]=rows('#boardC');await wait(900);flap(r1,'WELCOME ABOARD');flap(r2,'THE FOREVER EXPRESS');
 $('#wBP').textContent=W.brideParents;$('#wGP').textContent=W.groomParents;$('#wN').innerHTML=`${esc(W.bride)}<br><span style="font-size:.6em">&amp;</span><br>${esc(W.groom)}`;$('#wMsg').textContent=W.welcome;
 nav.textContent='Itinerary';
 await wait(1300);$('#welcome').classList.add('on');$('#begin').focus({preventScroll:true})}
$('#begin').addEventListener('click',()=>{$('#welcome').classList.remove('on');leg(0)});
$('#toItin').addEventListener('click',()=>{$('#welcome').classList.remove('on');finale()});

const fresh=el=>(el.getAnimations().forEach(a=>a.cancel()),el);
async function leg(i){if(busy)return;busy=true;const prev=cur;cur=i;const quick=visible==='#sD';
 $('#card').classList.remove('on');$('#alight').classList.remove('on');
 if(visible!=='#sC'){const from=visible;anim($(from),[{opacity:1},{opacity:0}],900);await wait(800);renderWindow(TH[i]);renderArrive(prev);fresh($('#arrive')).style.transform='translateX(0)';
  const sC=fresh(show('#sC'));anim(sC,[{opacity:0},{opacity:1}],1000);await wait(300);hide(from);setVisible('#sC')}
 else renderWindow(TH[i]);
 setVol(.85);startMusic();
 const [r1,r2]=rows('#boardC');flap(r1,'NEXT STOP');flap(r2,EV[i].board);$('#capC').textContent=`Next stop: ${EV[i].station}, for the ${EV[i].name}.`;
 $('#rock').style.animationPlayState='running';
 anim($('#arrive'),[{transform:'translateX(0)'},{transform:'translateX(-105%)'}],2600,{easing:'cubic-bezier(.5,0,.8,.6)'});
 await ramp(0,1,2600);cap('#capC');await wait(quick?2600:4200);cap('#capC',false);
 renderArrive(i);anim($('#arrive'),[{transform:'translateX(105%)'},{transform:'translateX(0)'}],3600,{easing:'cubic-bezier(.2,.7,.3,1)'});
 await ramp(1,0,3600);$('#rock').style.animationPlayState='paused';
 const b=$('#alight');b.textContent=`Step out at ${EV[i].station}`;b.classList.add('on');b.focus({preventScroll:true});busy=false}
$('#alight').addEventListener('click',async()=>{if(busy)return;busy=true;$('#alight').classList.remove('on');startMusic();
 anim($('#sC'),[{opacity:1,filter:'brightness(1)'},{opacity:0,filter:'brightness(2)'}],1100);await wait(900);showDest(cur);setTimeout(()=>hide('#sC'),T(500))});

/* ---------- 5. destinations ---------- */
const ORN={
 tag:`<svg class="orn" viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="none" stroke="#c9a24a" stroke-width="2"/><path d="M32,10L36,28L54,32L36,36L32,54L28,36L10,32L28,28Z" fill="#c9a24a"/></svg>`,
 post:`<svg class="orn" viewBox="0 0 78 92"><path d="M2,2H76V90H2Z" fill="#fff" stroke="#d33b54" stroke-width="2" stroke-dasharray="4 3"/><rect x="9" y="9" width="60" height="62" fill="#ffd23f"/><circle cx="39" cy="38" r="14" fill="#f29a1d"/>${[...Array(12)].map((_,k)=>`<path d="M39,38L${(39+24*Math.cos(k/12*6.283)).toFixed(1)},${(38+24*Math.sin(k/12*6.283)).toFixed(1)}" stroke="#f29a1d" stroke-width="2"/>`).join('')}<text x="39" y="84" text-anchor="middle" font-size="9" font-family="Josefin Sans" fill="#0f6a4a">LAHORE 6·II</text></svg>`,
 pass:`<svg class="orn" viewBox="-50 -50 100 100"><g fill="none" stroke="#f4dc97" stroke-width="1.2">${[...Array(8)].map((_,k)=>`<path transform="rotate(${k*45})" d="M0,-8C8,-20 8,-34 0,-46C-8,-34 -8,-20 0,-8Z"/><circle cx="${(30*Math.sin(k*.785+.39)).toFixed(1)}" cy="${(-30*Math.cos(k*.785+.39)).toFixed(1)}" r="3"/>`).join('')}<circle r="8"/><circle r="14"/></g></svg>`,
 time:`<svg class="orn" viewBox="-30 -30 60 60"><circle r="26" fill="#e9d9a8"/><circle r="26" fill="none" stroke="#b8892f" stroke-width="2" stroke-dasharray="2 2"/><circle r="18" fill="none" stroke="#b8892f"/><text y="6" text-anchor="middle" font-family="Limelight" font-size="15" fill="#5f7a62">${esc(W.mono)}</text></svg>`,
 tele:`<svg class="orn" viewBox="0 0 84 84"><circle cx="42" cy="42" r="36" fill="none" stroke="#f8e3a3" stroke-width="2"/><path d="M14,58L42,18L70,58M24,58L42,32L60,58" fill="none" stroke="#f8e3a3" stroke-width="2"/><text x="42" y="74" text-anchor="middle" font-size="8" font-family="Josefin Sans" fill="#f8e3a3" letter-spacing="1">TELEGRAM</text></svg>`,
 menu:`<svg class="orn" viewBox="0 0 70 46"><path d="M8,38Q35,-4 62,38Z" fill="none" stroke="#cfd6e2" stroke-width="2"/><circle cx="35" cy="10" r="3" fill="#cfd6e2"/><path d="M2,40H68" stroke="#cfd6e2" stroke-width="2"/></svg>`};
function cardHTML(i){const e=EV[i],tele=e.variant==='tele';
 const lede=tele?esc(e.lede).replace(/\.\s*/g,' STOP ').trim():esc(e.lede);
 return `<button class="cardMin" type="button" aria-expanded="true">Hide card</button><header class="cTop">${ORN[e.variant]}<small>Stop ${i+1} of 6 · ${esc(e.station)}</small><h2>${esc(e.name)}</h2><div class="sub">${esc(W.short)}</div></header>
 <div class="cBody"><p class="lede">${lede}</p><dl class="facts"><dt>DATE</dt><dd>${esc(e.day)}</dd><dt>TIME</dt><dd>${esc(e.time)}</dd>${e.program?`<dt>ORDER</dt><dd>${esc(e.program)}</dd>`:''}<dt>VENUE</dt><dd>${esc(e.venue)}<br>${esc(e.address)}</dd><dt>WEAR</dt><dd>${esc(e.wear)}</dd><dt>HOSTS</dt><dd>${esc(e.hosts)}</dd></dl>
 <div class="btns"><a class="pri" href="${maps(e)}" target="_blank" rel="noopener">Get directions</a><a href="${gcal(e)}" target="_blank" rel="noopener">Add to calendar</a></div>
 <button class="next" type="button">${i<5?`Board for the ${esc(EV[i+1].name)}`:'Final stop: Forever'}</button>
 <nav class="route" aria-label="Journey stops">${EV.map((x,j)=>`<button type="button" data-go="${j}" class="${j<i?'past':j===i?'now':''}"${j===i?' aria-current="step"':''}>${esc(x.name)}</button>`).join('')}</nav></div>`}
const card=$('#card');
card.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
 if(t.classList.contains('next')){cur<5?leg(cur+1):finale();return}
 if(t.dataset.go!==undefined){const j=+t.dataset.go;if(j!==cur)leg(j);return}
 if(t.classList.contains('cardMin')){const m=card.classList.toggle('min');t.textContent=m?'Show invitation':'Hide card';t.setAttribute('aria-expanded',String(!m))}});
async function showDest(i){const e=EV[i];cur=i;
 $('#dBase').innerHTML=`<use href="#ab-${e.key}"/>`;$('#dDrop svg').innerHTML=`<use href="#ad-${e.key}"/>`;$('#dFx').innerHTML=e._fx;
 card.className='card v-'+e.variant;card.innerHTML=cardHTML(i);card.scrollTop=0;
 const sD=fresh(show('#sD'));setVisible('#sD');sD.style.opacity=0;anim(sD,[{opacity:0},{opacity:1}],1600);
 const dr=$('#dDrop'),fx=$('#dFx');dr.getAnimations().forEach(a=>a.cancel());fx.getAnimations().forEach(a=>a.cancel());
 if(e.key==='baraat'){dr.style.transformOrigin='50% 100%';anim(dr,[{transform:'scaleY(0)'},{transform:'scaleY(1)'}],2200,{easing:'cubic-bezier(.3,.8,.3,1)',delay:T(600)})}
 else if(e.key==='nikah'||e.key==='walima'){anim(dr,[{transform:'translateY(-6%)',opacity:0},{transform:'translateY(0)',opacity:1}],2400,{easing:'cubic-bezier(.3,.8,.3,1)',delay:T(500)})}
 else{dr.style.transformOrigin='';anim(dr,[{transform:'translateY(-34%)'},{transform:'translateY(2%)',offset:.8},{transform:'translateY(0)'}],2600,{easing:'cubic-bezier(.3,.9,.4,1)',delay:T(500)})}
 anim(fx,[{opacity:0},{opacity:.4,offset:.2},{opacity:.15,offset:.3},{opacity:1}],1800,{delay:T(1500)});
 const dawn=fx.querySelector('.dawn');if(dawn)anim(dawn,[{opacity:1},{opacity:0}],3200,{delay:T(200)});
 setVol(e.key==='nikah'?.4:.85);
 await wait(3000);card.scrollTop=0;card.classList.add('on');busy=false;card.querySelector('.next').focus({preventScroll:true});requestAnimationFrame(()=>card.scrollTop=0)}

/* ---------- 6. final stop ---------- */
let filled=false,cdT=0,before=null;
function fillFinale(){if(filled)return;filled=true;
 $('#fN').textContent=W.short;const a=EV[0],z=EV[EV.length-1];$('#fWhen').textContent=`Lahore · ${a.day.split(', ')[1].replace(/ \d{4}$/,'')} to ${z.day.split(', ')[1]}`;
 const ce=EV[W.countdownTo];$('#cdLead').textContent=`Until the ${ce.name} at ${ce.venue}, ${ce.day}, ${ce.time}.`;
 $('#tt').innerHTML=EV.map((e,i)=>`<li><div class="tm">${esc(e.day.split(', ')[1].replace(/ \d{4}$/,''))}<small>${esc(e.day.split(',')[0])} · ${esc(e.time)}</small></div><div><h4>${esc(e.name)} <em>· ${esc(e.station)}</em></h4><p>${esc(e.venue)}, ${esc(e.address)}</p><p>Wear: ${esc(e.wear)}</p></div><div class="lk"><a href="${maps(e)}" target="_blank" rel="noopener">Directions</a><a href="${gcal(e)}" target="_blank" rel="noopener">Google Calendar</a></div></li>`).join('');
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Last Train to Forever//EN',...EV.flatMap((e,i)=>['BEGIN:VEVENT',`UID:${e.key}-${i}@last-train-to-forever`,`DTSTAMP:${gfmt(new Date())}`,`DTSTART:${gfmt(utc(e.start))}`,`DTEND:${gfmt(utc(e.end))}`,`SUMMARY:${e.name}: ${W.short}`,`LOCATION:${(e.venue+', '+e.address).replace(/,/g,'\\,')}`,'END:VEVENT']),'END:VCALENDAR'].join('\r\n');
 try{$('#ics').href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}))}catch(e){$('#ics').hidden=true}
 $('#rsvpLead').textContent=`Kindly reply by ${W.rsvpBy} so we can save your seat on every carriage.`;
 $('#rEv').innerHTML=EV.map(e=>`<label><input type="checkbox" name="ev" value="${esc(e.name)}" checked> ${esc(e.name)}</label>`).join('');
 const gal=$('#gal');gal.innerHTML=(W.gallery.length?W.gallery.map((src,i)=>`<figure class="pc"><img src="${esc(src)}" alt="Photo ${i+1} of ${esc(W.short)}" loading="lazy"><figcaption><b>Postcard ${i+1}</b></figcaption></figure>`):EV.map(e=>`<figure class="pc"><svg viewBox="200 0 1200 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(e.station)}"><use href="#ab-${e.key}"/><use href="#ad-${e.key}"/></svg><figcaption><b>${esc(e.station)}</b><span>${esc(e.name)}</span></figcaption></figure>`)).join('');
 $('#galLead').textContent=W.gallery.length?'Moments from the couple, collected along the way.':'Greetings from every station. The couple\u2019s own photos will hang here as travel postcards.';
 const url=W.siteUrl||location.href.split('#')[0],msg=`You are invited aboard The Last Train to Forever: the wedding of ${W.short}. ${EV[0].day.split(', ')[1]} to ${EV[5].day.split(', ')[1]}.`;
 $('#shWa').href='https://wa.me/?text='+encodeURIComponent(msg+' '+url);
 $('#shCopy').onclick=()=>copy(url,'Link copied');
 if(navigator.share){$('#shNative').hidden=false;$('#shNative').onclick=()=>navigator.share({title:'The Last Train to Forever',text:msg,url}).catch(()=>{})}
 $('#closeQ').textContent=W.closing;$('#closeN').textContent=W.short;$('#closeF').textContent=`With love, ${W.brideParents} and ${W.groomParents}`}
function tick(){const t=utc(EV[W.countdownTo].start)-Date.now(),b=[...document.querySelectorAll('#cd b')];
 if(t<=0){b.forEach(x=>x.textContent='0');$('#cdLead').textContent='The train has departed. Thank you for travelling with us.';return}
 const v=[Math.floor(t/864e5),Math.floor(t/36e5)%24,Math.floor(t/6e4)%60,Math.floor(t/1e3)%60];v.forEach((n,i)=>{const s=i?String(n).padStart(2,'0'):String(n);if(b[i].textContent!==s)b[i].textContent=s})}
function finale(){fillFinale();skipped=true;$('#welcome').classList.remove('on');before=visible;
 const sF=fresh(show('#sF'));sF.scrollTop=0;anim(sF,[{opacity:0},{opacity:1}],900);setTimeout(()=>{if(before&&before!=='#sF')hide(before)},T(950));
 ['#sA','#sB'].forEach(hide);setVisible('#sF');nav.hidden=true;$('#alight').classList.remove('on');tick();clearInterval(cdT);cdT=setInterval(tick,1000)}
$('#backTrain').addEventListener('click',()=>{if(!boarded){location.reload();return}clearInterval(cdT);const back=before&&before!=='#sT'?before:'#sC';show(back);setVisible(back);hide('#sF');nav.hidden=false;
 if(back==='#sC'){strips().forEach(a=>a.pause());fresh($('#sC')).style.opacity=1}
 if(back==='#sC'&&!busy&&cur>=0)$('#alight').classList.add('on');if(back==='#sC'&&cur<0)$('#welcome').classList.add('on')});
nav.addEventListener('click',()=>{if(!boarded)skipped=true;finale()});
$('#again').addEventListener('click',()=>location.reload());
$('#gPrev').addEventListener('click',()=>$('#gal').scrollBy({left:-$('#gal').clientWidth*.8,behavior:'smooth'}));
$('#gNext').addEventListener('click',()=>$('#gal').scrollBy({left:$('#gal').clientWidth*.8,behavior:'smooth'}));
$('#gal').addEventListener('keydown',e=>{if(e.key==='ArrowRight')$('#gNext').click();if(e.key==='ArrowLeft')$('#gPrev').click()});
$('#rsvpForm').addEventListener('submit',e=>{e.preventDefault();const name=$('#rName').value.trim(),att=document.querySelector('input[name=att]:checked').value,evs=[...document.querySelectorAll('#rEv input:checked')].map(x=>x.value),err=$('#rErr');
 if(!name){err.textContent='Please add your name.';$('#rName').focus();return}
 if(att==='yes'&&!evs.length){err.textContent='Please tick at least one station.';return}err.textContent='';
 const lines=[`Assalam o Alaikum! RSVP for the wedding of ${W.short}`,`Name: ${name}`,`Passengers: ${$('#rCount').value}`,`Attending: ${att==='yes'?'Yes, joyfully':'Sadly, no'}`];if(att==='yes')lines.push(`Stations: ${evs.join(', ')}`);const m=$('#rMsg').value.trim();if(m)lines.push(`Message: ${m}`);
 const txt=lines.join('\n');$('#rText').textContent=txt;$('#rWa').href=`https://wa.me/${W.rsvpPhone.replace(/\D/g,'')}?text=${encodeURIComponent(txt)}`;$('#rsvpOut').classList.add('on');$('#rCopy').onclick=()=>copy(txt,'Reply copied')});
document.querySelectorAll('input[name=att]').forEach(r=>r.addEventListener('change',()=>{$('#evSet').hidden=document.querySelector('input[name=att]:checked').value==='no'}));
addEventListener('resize',()=>{});
}
