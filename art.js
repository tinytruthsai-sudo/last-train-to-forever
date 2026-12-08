/* Destination artwork. Each scene returns { base, drop, fx }:
   base = static SVG (drawn once, never animated), drop = SVG layer that slides in on entrance,
   fx = HTML layers that animate with transform/opacity only (glows, flames, fireworks, petals). */
(function(){
let seed=1;const R=()=>(seed=seed*16807%2147483647)/2147483647;const S=n=>{seed=n};
const f=n=>+n.toFixed(1);
const qb=(a,b,c,t)=>[(1-t)**2*a[0]+2*(1-t)*t*b[0]+t*t*c[0],(1-t)**2*a[1]+2*(1-t)*t*b[1]+t*t*c[1]];
const P=(x,y)=>`left:${(x/16).toFixed(3)}%;top:${(y/9).toFixed(3)}%`;
const glow=(x,y,s,cls='')=>`<div class="glow ${cls}" style="${P(x,y)};width:calc(var(--u)*${s});height:calc(var(--u)*${s})"></div>`;
const MARI=['#f29a1d','#ffc531'],ROSE=['#e8467c','#c3134d'];
function along(a,b,c,n,fn){let s='';for(let i=0;i<n;i++){const t=n===1?.5:i/(n-1),[x,y]=qb(a,b,c,t);s+=fn(f(x),f(y),i,t)}return s}
const flowersOn=(a,b,c,n,cols,r)=>along(a,b,c,n,(x,y,i)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${cols[i%cols.length]}" stroke="#00000030"/>`);
function strand(x,y1,y2,cols,r,step){let s='';for(let y=y1,i=0;y<=y2;y+=step,i++)s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${cols[i%cols.length]}" stroke="#00000030"/>`;return s}
function bunting(a,b,c,n,cols){return `<path d="M${a}Q${b} ${c}" fill="none" stroke="#e7d3a6" stroke-width="1.5"/>`+along(a,b,c,n,(x,y,i)=>`<path d="M${x-13},${y}L${x+13},${y}L${x},${y+28}Z" fill="${cols[i%cols.length]}"/>`)}
function fairy(a,b,c,n,col='#fff1c4',gs=46){const svg=`<path d="M${a}Q${b} ${c}" fill="none" stroke="#00000066" stroke-width="1.2"/>`+along(a,b,c,n,(x,y)=>`<circle cx="${x}" cy="${y}" r="3.6" fill="${col}"/>`);let fx='';along(a,b,c,n,(x,y)=>{fx+=glow(x,y,gs);return''});return{svg,fx}}
function lantern(x,y,s=1,hang=0){const w=22*s,h=86*s;return `${hang?`<path d="M${x},${y-hang}V${y}" stroke="#8a6424" stroke-width="2"/>`:''}<path d="M${x-w},${y}H${x+w}L${x+w*1.35},${y+h*.23}V${y+h*.8}L${x+w},${y+h}H${x-w}L${x-w*1.35},${y+h*.8}V${y+h*.23}Z" fill="url(#brass)"/><path d="M${x-w*.8},${y+h*.25}H${x+w*.8}V${y+h*.78}H${x-w*.8}Z" fill="#ffe2a0"/><path d="M${x},${y+h*.25}V${y+h*.78}M${x-w*.8},${y+h*.52}H${x+w*.8}" stroke="#8a6424" stroke-width="${2*s}"/><path d="M${x-w*.5},${y}L${x},${y-h*.18}L${x+w*.5},${y}Z" fill="url(#g2)"/>`}
function sign(x,y,text,w,plate='#0b1630',ink='#f4dc97',fs=22){return `<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="-29" width="${w}" height="58" rx="8" fill="url(#g2)"/><rect x="${-w/2+10}" y="-21" width="${w-20}" height="42" rx="5" fill="${plate}"/><text y="8" text-anchor="middle" font-family="Limelight" font-size="${fs}" fill="${ink}" letter-spacing="2">${text}</text></g>`}
function dholak(x,y,s=1,body='#c7861f',band='#0f5a46'){return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="40" rx="120" ry="14" fill="#000" opacity=".35"/><path d="M-100,-30Q0,-52 100,-30V30Q0,52 -100,30Z" fill="${body}" stroke="#6d3a0e" stroke-width="3"/><ellipse cx="-100" rx="16" ry="31" fill="#f5e7c8" stroke="#6d3a0e" stroke-width="3"/><ellipse cx="100" rx="16" ry="31" fill="#f5e7c8" stroke="#6d3a0e" stroke-width="3"/><g stroke="#b3123f" stroke-width="3">${[...Array(12)].map((_,i)=>`<line x1="${-90+i*16}" y1="-38" x2="${-78+i*16}" y2="38"/>`).join('')}</g><path d="M-60,-41V40M60,-41V40" stroke="${band}" stroke-width="10"/></g>`}
function coach(x0,len,letter,body='url(#tb)',lower='#5b1326',door=580){let c=`<path d="M${x0},700V420Q${x0},372 ${x0+60},366H${x0+len-60}Q${x0+len},372 ${x0+len},420V700Z" fill="${body}"/><path d="M${x0},600H${x0+len}V700H${x0}Z" fill="${lower}"/><path d="M${x0},600H${x0+len}M${x0},430H${x0+len}" stroke="url(#g2)" stroke-width="4"/><rect x="${x0}" y="690" width="${len}" height="14" fill="#05080f"/>`;
 const d=x0+door;for(let wx=x0+60;wx<x0+len-80;wx+=130){if(Math.abs(wx+50-d)<110)continue;c+=`<rect x="${wx}" y="455" width="100" height="105" rx="14" fill="url(#win2)"/><path d="M${wx},462Q${wx+18},500 ${wx+8},560H${wx}ZM${wx+100},462Q${wx+82},500 ${wx+92},560H${wx+100}Z" fill="#0f5a46"/><circle cx="${wx+50}" cy="528" r="9" fill="#fff6dc"/><rect x="${wx}" y="455" width="100" height="105" rx="14" fill="none" stroke="url(#g2)" stroke-width="4"/>`}
 return c+`<rect x="${d-50}" y="410" width="100" height="282" rx="8" fill="#0d1b38" stroke="url(#g2)" stroke-width="4"/><ellipse cx="${d}" cy="480" rx="30" ry="40" fill="url(#win2)" stroke="url(#g2)" stroke-width="4"/><circle cx="${d}" cy="640" r="26" fill="url(#g2)"/><text x="${d}" y="652" text-anchor="middle" font-family="Limelight" font-size="32" fill="#0b1630">${letter}</text>`}
const stars=(n,y,sd,w=1600,x0=0)=>{S(sd);let s='';for(let i=0;i<n;i++)s+=`<circle cx="${f(x0+R()*w)}" cy="${f(R()*y)}" r="${(R()*1.3+.3).toFixed(2)}" fill="#fff" opacity="${(.3+R()*.6).toFixed(2)}"/>`;return s};
function petals(n,y0,y1,x0,x1,cols,sd){S(sd);let s='';for(let i=0;i<n;i++){const x=f(x0+R()*(x1-x0)),y=f(y0+R()*(y1-y0));s+=`<ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="${cols[i%cols.length]}" transform="rotate(${R()*180|0} ${x} ${y})"/>`}return s}

const A={};

/* 1. DHOLKI: THE GOLDEN PLATFORM — plum night, lanterns, luggage seating */
A.dholki=()=>{let b=`<rect width="1600" height="900" fill="url(#dkSky)"/>${stars(50,260,4)}`;
 b+=`<rect y="230" width="1600" height="380" fill="#1a0820"/><g transform="translate(0 60) scale(.74)">${coach(40,1040,'D','#3a1440','#6d2a1a',520)}${coach(1110,1040,'E','#3a1440','#6d2a1a',520)}</g>`;
 b+=`<path d="M0,0H1600V118L800,168L0,118Z" fill="#2a1110"/>`;for(let i=0;i<=16;i++)b+=`<path d="M${i*100},0L800,168" stroke="#5a3418" stroke-width="3"/>`;
 b+=`<path d="M0,118L800,168L1600,118" fill="none" stroke="url(#g2)" stroke-width="7"/><path d="M0,128L800,178L1600,128" fill="none" stroke="#c9a24a" stroke-width="1.5"/>`;
 b+=`<rect y="590" width="1600" height="310" fill="url(#dkFloor)"/><rect y="588" width="1600" height="7" fill="url(#g2)"/>`;
 for(let x=-400;x<2000;x+=110)b+=`<path d="M${x},595L${800+(x-800)*2.2},900" stroke="#00000040" stroke-width="2"/>`;
 b+=`<path d="M340,900L520,680H1080L1260,900Z" fill="url(#rugD)"/><path d="M340,900L520,680H1080L1260,900" fill="none" stroke="#e9c46a" stroke-width="5"/>`;
 // suitcase stacks
 const bag=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${c}" stroke="#2a1206" stroke-width="3"/><path d="M${x+w*.25},${y}V${y+h}M${x+w*.75},${y}V${y+h}" stroke="#4a2a12" stroke-width="8"/><path d="M${x+w*.4},${y}V${y-12}H${x+w*.6}V${y}" fill="none" stroke="#2a1206" stroke-width="5"/><rect x="${x}" y="${y}" width="16" height="16" fill="url(#g2)"/><rect x="${x+w-16}" y="${y}" width="16" height="16" fill="url(#g2)"/><circle cx="${x+w*.5}" cy="${y+h*.5}" r="${h*.2}" fill="#f2c14e" opacity=".8"/>`;
 b+=bag(80,650,300,90,'#7a2e1c')+bag(110,560,250,90,'#1f5a4a')+bag(150,485,180,75,'#8c6a2e');
 b+=bag(1220,650,300,90,'#1f3a6a')+bag(1250,560,250,90,'#7a2e1c')+bag(1280,485,190,75,'#4a1c50');
 // floor seating
 b+=`<rect x="520" y="700" width="140" height="44" rx="22" fill="#e8467c"/><path d="M548,700V744M632,700V744" stroke="#f2c14e" stroke-width="4"/><rect x="940" y="700" width="140" height="44" rx="22" fill="#f08a1c"/><path d="M968,700V744M1052,700V744" stroke="#f2c14e" stroke-width="4"/>`;
 b+=dholak(800,780,1.05,'#c7861f','#4a1c50');
 b+=`<g transform="translate(990 820)"><circle r="44" fill="#e7cd8f" stroke="#8a6424" stroke-width="8"/>${[...Array(8)].map((_,i)=>{const a=i/8*6.283;return`<circle cx="${f(44*Math.cos(a))}" cy="${f(44*Math.sin(a))}" r="7" fill="url(#g2)"/>`}).join('')}</g>`;
 b+=`<g transform="translate(600 830)"><rect x="-50" y="-34" width="100" height="44" rx="6" fill="url(#brass)"/><path d="M-56,-34H56L44,-50H-44Z" fill="url(#g2)"/><circle cy="-56" r="7" fill="url(#g2)"/></g>`;
 b+=petals(26,760,890,380,1220,['#e8467c','#ffc531','#fff4d6'],8);
 b+=sign(800,214,'THE GOLDEN PLATFORM',460,'#2a0c2e');
 let d='',fx='';S(5);
 for(let i=0;i<11;i++){if(i>3&&i<7)continue;const x=70+i*146,y=172+((i*53)%70);d+=lantern(x,y,.9,y-130);fx+=glow(x,y+44,230,'lamp')}
 const l1=fairy([0,250],[400,360],[800,270],26,'#ffe39a'),l2=fairy([800,270],[1200,360],[1600,250],26,'#ffe39a');
 d+=l1.svg+l2.svg;fx+=l1.fx+l2.fx;
 d+=flowersOn([0,124],[400,170],[800,174],40,MARI,7)+flowersOn([800,174],[1200,170],[1600,124],40,MARI,7);
 fx+=`<div class="glow" style="${P(800,760)};width:calc(var(--u)*900);height:calc(var(--u)*360);opacity:.55"></div>`;
 return{base:b,drop:d,fx}};

/* 2. MAYUN: THE SUNLIT STATION — haldi yellow, morning beams */
A.mayun=()=>{let b=`<rect width="1600" height="900" fill="#f3dfa8"/>`;
 const win=(x1,x2,yt,ya)=>`M${x1},560V${ya}Q${x1},${yt} ${(x1+x2)/2},${yt}Q${x2},${yt} ${x2},${ya}V560Z`;
 const W=[win(620,980,110,230),win(220,460,200,290),win(1140,1380,200,290)];
 b+=`<g clip-path="url(#myW)"><rect width="1600" height="600" fill="url(#mySky)"/><circle cx="800" cy="260" r="56" fill="#fff6c8"/><circle cx="800" cy="260" r="90" fill="#fff6c8" opacity=".35"/>`;
 S(9);let hills='';for(let x=0;x<=1600;x+=40)hills+=`L${x},${f(440-20*Math.sin(x/120)-10*Math.sin(x/37))}`;
 b+=`<path d="M0,560V450${hills}V560Z" fill="#8fb05a"/><rect y="470" width="1600" height="90" fill="#efc319"/>`;for(let y=478;y<560;y+=12)b+=`<path d="M0,${y}H1600" stroke="#d4a40f" stroke-width="3" stroke-dasharray="6 9"/>`;
 for(let i=0;i<22;i++){const x=R()*1600,y=450-20*Math.sin(x/120);b+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(18+R()*16)}" ry="${f(22+R()*14)}" fill="#5e8a36"/>`}
 b+=`</g>`;
 W.forEach(p=>b+=`<path d="${p}" fill="none" stroke="#b5741d" stroke-width="12"/><path d="${p}" fill="none" stroke="url(#g2)" stroke-width="4"/>`);
 b+=`<path d="M800,110V560M710,140V560M890,140V560M620,330H980M800,230L700,160M800,230L900,160M340,200V560M220,380H460M1260,200V560M1140,380H1380" stroke="#b5741d" stroke-width="6"/>`;
 for(const x of[80,560,1040,1520])b+=`<rect x="${x-14}" y="120" width="28" height="480" fill="#e9cb83"/><path d="M${x-26},120H${x+26}V136H${x+18}V150H${x-18}V136H${x-26}Z" fill="#b5741d"/>`;
 b+=`<rect y="600" width="1600" height="100" fill="url(#zigY)"/><rect y="596" width="1600" height="8" fill="#b5741d"/><rect y="700" width="1600" height="200" fill="#d39a3a"/>`;
 b+=`<path d="M300,900L470,720H1130L1300,900Z" fill="url(#dhurrie)"/><path d="M300,900L470,720H1130L1300,900" fill="none" stroke="#0f7a5c" stroke-width="5"/>`;
 const fan=(x,y,r,c1,c2)=>`<g transform="translate(${x} ${y})"><path d="M0,${r}V${r+60}" stroke="#7a3a10" stroke-width="5"/>${[...Array(12)].map((_,i)=>`<path d="M0,0L${f(r*Math.cos(i/12*6.283))},${f(r*Math.sin(i/12*6.283))}A${r},${r} 0 0 1 ${f(r*Math.cos((i+1)/12*6.283))},${f(r*Math.sin((i+1)/12*6.283))}Z" fill="${i%2?c1:c2}"/>`).join('')}<circle r="${r}" fill="none" stroke="url(#g2)" stroke-width="3"/><circle r="10" fill="url(#g2)"/></g>`;
 b+=fan(150,300,48,'#e8467c','#ffc531')+fan(1450,300,48,'#16a37f','#ffc531')+fan(150,470,34,'#f08a1c','#16a37f')+fan(1450,470,34,'#e8467c','#f08a1c');
 // chowki and cushions
 b+=`<path d="M690,700L680,760M910,700L920,760" stroke="#6b3311" stroke-width="12"/><rect x="670" y="640" width="260" height="62" rx="6" fill="#8a4b1c"/><path d="M680,660H920M680,684H920" stroke="#c98a3a" stroke-width="2"/><rect x="684" y="612" width="232" height="34" rx="14" fill="#ffd23f"/><path d="M684,630H916" stroke="#e8467c" stroke-width="3" stroke-dasharray="8 6"/><rect x="660" y="590" width="70" height="40" rx="18" fill="#16a37f"/><rect x="870" y="590" width="70" height="40" rx="18" fill="#e8467c"/>`;
 b+=`<g transform="translate(520 790)"><ellipse rx="110" ry="26" fill="#6d4b14"/><ellipse cy="-6" rx="110" ry="24" fill="url(#brass)"/>${[[-56,-8],[0,-14],[56,-8]].map(([x,y])=>`<path d="M${x-26},${y-12}Q${x},${y+16} ${x+26},${y-12}Z" fill="url(#g2)"/><ellipse cx="${x}" cy="${y-12}" rx="26" ry="6" fill="#f2b705"/>`).join('')}<path d="M-96,6Q-70,-20 -40,4Q-70,14 -96,6Z" fill="#3f8a2c"/><path d="M96,6Q70,-20 40,4Q70,14 96,6Z" fill="#3f8a2c"/></g>`;
 b+=`<g transform="translate(1080 800)"><ellipse rx="70" ry="18" fill="url(#brass)"/>${[[-30,-6],[0,-12],[30,-6]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="14" fill="${MARI[(x/30+2)%2]}"/>`).join('')}</g>`;
 b+=petals(30,740,890,340,1260,['#ffc531','#f29a1d','#e8467c'],12);
 b+=sign(800,60,'THE SUNLIT STATION',420,'#0f5a46','#fff1c4',21);
 let d='';const cyp=[[520,330],[800,385],[1080,330]];
 d+=`<path d="M560,${360}V770M1040,${360}V770" stroke="#c9861d" stroke-width="12"/>`+strand(560,380,760,MARI,8,15)+strand(1040,380,760,MARI,8,15);
 d+=`<path d="M520,340Q800,420 1080,340L1080,300Q800,360 520,300Z" fill="#ffd23f"/><path d="M520,340Q800,420 1080,340" fill="none" stroke="url(#g2)" stroke-width="6" stroke-dasharray="2 6"/><path d="M520,300Q800,360 1080,300" fill="none" stroke="#e8467c" stroke-width="4"/>`;
 for(let i=0;i<=14;i++){const [x,y]=qb(...cyp,i/14);d+=strand(f(x),f(y)+10,f(y)+10+(4+(i%3))*14,i%2?MARI:['#ffc531','#ffe066'],6.5,14)}
 d+=bunting([0,10],[300,130],[570,30],12,['#ffc531','#16a37f','#f08a1c','#e8467c'])+bunting([1030,30],[1300,130],[1600,10],12,['#ffc531','#16a37f','#f08a1c','#e8467c']);
 let fx=`<div class="layer beams"><svg viewBox="0 0 1600 900" preserveAspectRatio="none"><path d="M640,230L980,230L1240,900H420Z" fill="url(#beam)"/><path d="M240,300L460,300L600,900H160Z" fill="url(#beam)" opacity=".7"/><path d="M1140,300L1360,300L1440,900H1000Z" fill="url(#beam)" opacity=".7"/></svg></div>`;
 fx+=`<div class="glow" style="${P(800,260)};width:calc(var(--u)*420);height:calc(var(--u)*420)"></div><div class="layer dawn"></div>`;
 return{base:b,drop:d,fx}};

/* 3. MEHNDI: THE EMERALD COURTYARD */
A.mehndi=()=>{let b=`<rect width="1600" height="900" fill="url(#msky)"/>${stars(60,190,3)}`;
 const C='M560,760V250H600V200H640V160H960V200H1000V250H1040V760',L='M200,760V330H240V300H460V330H500V760',Rr='M1100,760V330H1140V300H1360V330H1400V760';
 b+=`<path fill-rule="evenodd" fill="url(#tile)" d="M0,200H1600V760H0Z${C}Z${L}Z${Rr}Z"/><path d="${C}Z" fill="url(#inner)"/><path d="${L}Z${Rr}Z" fill="#1d1006"/>`;
 b+=`<g fill="none" stroke="url(#g2)" stroke-width="6"><path d="${C}"/><path d="${L}${Rr}"/></g><path d="M540,760V236H580V186H620V146H980V186H1020V236H1060V760" fill="none" stroke="url(#g2)" stroke-width="2"/>`;
 b+=`<path d="M0,200H1600" stroke="url(#g2)" stroke-width="5"/><path d="M0,190H1600" stroke="#c9a24a" stroke-width="1.5"/>`;
 for(const x of[60,520,1060,1500])b+=`<path d="M${x},760V220H${x+20}V760Z" fill="url(#g2)"/><path d="M${x-16},220H${x+36}V232H${x+28}V244H${x-8}V232H${x-16}Z" fill="url(#g2)"/>`;
 const curl=(x,y,s)=>`<path d="M${x},${y}c${8*s},-14 ${22*s},-10 ${20*s},2c${-2*s},10 ${-14*s},10 ${-14*s},2c0,-6 ${8*s},-8 ${10*s},-2"/>`;
 b+=`<g fill="none" stroke="#e7b766" stroke-opacity=".55" stroke-width="2">`;for(let y=280;y<740;y+=48)b+=curl(575,y,1)+curl(1025,y,-1);for(let x=660;x<950;x+=46)b+=curl(x,176,1);b+=`</g>`;
 b+=sign(800,92,'THE EMERALD COURTYARD',420,'#062d23');b+=`<path d="M794,0V63M806,0V63" stroke="#8a6424" stroke-width="2"/>`;
 let fx='';[[350,400],[1250,400]].forEach(([x,y])=>{b+=lantern(x,y,1,100);fx+=glow(x,y+45,300,'lamp')});
 b+=`<rect x="600" y="600" width="400" height="22" rx="4" fill="#e0a21a"/><rect x="600" y="618" width="400" height="56" fill="url(#mirror)"/><path d="M600,618H1000M600,674H1000" stroke="#f2c14e" stroke-width="3"/>`;
 b+=`<rect x="586" y="572" width="70" height="40" rx="20" fill="#e8467c"/><path d="M600,572V612M640,572V612" stroke="#f2c14e" stroke-width="3"/><rect x="944" y="572" width="70" height="40" rx="20" fill="#f08a1c"/><path d="M958,572V612M998,572V612" stroke="#f2c14e" stroke-width="3"/>`;
 b+=`<path d="M690,600Q700,570 730,572L760,574Q770,600 760,602Z" fill="#0f7a5c"/><path d="M840,602Q830,600 840,574L870,572Q900,570 910,600Z" fill="#b3123f"/>`;
 b+=`<rect y="760" width="1600" height="140" fill="#1b0b05"/><path d="M260,900L420,770H1180L1340,900Z" fill="url(#rug)"/><path d="M260,900L420,770H1180L1340,900" fill="none" stroke="#f2c14e" stroke-width="4"/>`;
 b+=petals(40,790,890,300,1300,['#e8467c','#ffc531'],21);
 b+=`<g transform="translate(560 828)"><ellipse rx="120" ry="30" fill="#6d4b14"/><ellipse cy="-6" rx="120" ry="28" fill="url(#brass)"/><ellipse cy="-8" rx="100" ry="20" fill="#d9a53e"/>`;
 [[-70,-14],[-30,-4],[30,-4],[70,-14],[-48,6],[48,6]].forEach(([x,y])=>{b+=`<path d="M${x-12},${y}Q${x},${y+12} ${x+12},${y}Z" fill="#a4471b"/><ellipse cx="${x}" cy="${y}" rx="12" ry="3" fill="#7a2e10"/>`;fx+=`<i class="flame" style="${P(560+x,828+y-1)}"></i>`+glow(560+x,828+y-8,70)});
 b+=`<g transform="translate(0 -18)"><path d="M-6,0L0,-46L6,0Z" fill="#5a2a0c"/><path d="M-26,2L-14,-40L-10,0Z" fill="#6b3311"/><path d="M14,2L22,-38L28,0Z" fill="#5a2a0c"/></g></g>`;
 b+=dholak(1080,820);
 b+=`<g transform="translate(1300 815)" fill="none" stroke-width="7">${['#e8467c','#ffc531','#16a37f','#c3134d','#f2c14e','#e8467c'].map((c,i)=>`<ellipse cy="${-i*9}" rx="42" ry="12" stroke="${c}"/>`).join('')}</g>`;
 let d='';for(let x=612;x<=990;x+=21){const top=x<640||x>960?212:172;d+=strand(x,top-10+(x%2)*7,560,MARI,7.5,14)+`<circle cx="${x}" cy="572" r="5" fill="#e8467c"/>`}
 for(const x0 of[250,1150])for(let x=x0;x<=x0+200;x+=25)d+=strand(x,335,375+Math.abs(x-x0-100)*.9,['#ffc531','#f29a1d'],6.5,14);
 const cols=['#e8467c','#ffc531','#16a37f','#f08a1c','#8e3fbf','#e03a3a'];
 d+=bunting([0,30],[280,170],[560,40],16,cols)+bunting([1040,40],[1320,170],[1600,30],16,cols);
 const f1=fairy([0,110],[300,240],[600,120],18),f2=fairy([1000,120],[1300,240],[1600,110],18);d+=f1.svg+f2.svg;fx+=f1.fx+f2.fx;
 for(let i=0;i<24;i++){const a=i/24*6.283;d+=`<circle cx="${f(800+62*Math.cos(a))}" cy="${f(330+62*Math.sin(a))}" r="10" fill="${ROSE[i%2]}"/>`}
 for(let i=0;i<12;i++){const a=i/12*6.283;d+=`<circle cx="${f(800+36*Math.cos(a))}" cy="${f(330+36*Math.sin(a))}" r="8" fill="#fff4d6"/>`}d+=`<circle cx="800" cy="330" r="18" fill="#ffc531"/>`;
 return{base:b,drop:d,fx}};

/* 4. NIKAH: THE IVORY GRAND HALL — pearl light, white florals, calm */
A.nikah=()=>{let b=`<rect width="1600" height="900" fill="url(#ivWall)"/>`;
 for(let x=20;x<1600;x+=60)b+=`<path d="M${x},0V640" stroke="#e2d4b4" stroke-width="2"/><path d="M${x+4},0V640" stroke="#fffaf0" stroke-width="2"/>`;
 const win=(x1,x2,yt,ya)=>`M${x1},600V${ya}Q${x1},${yt} ${(x1+x2)/2},${yt}Q${x2},${yt} ${x2},${ya}V600Z`;
 const Ws=[win(650,950,80,220),win(240,480,150,260),win(1120,1360,150,260)];
 Ws.forEach((p,i)=>{b+=`<path d="${p}" fill="url(#ivWin)"/><path d="${p}" fill="none" stroke="url(#g2)" stroke-width="6"/>`});
 b+=`<path d="M800,80V600M725,100V600M875,100V600M650,300H950M650,450H950M360,150V600M240,330H480M1240,150V600M1120,330H1360" stroke="#c8bfa0" stroke-width="4"/>`;
 b+=`<rect y="600" width="1600" height="300" fill="url(#marble)"/><rect y="596" width="1600" height="6" fill="url(#g2)"/>`;
 b+=`<path d="M660,900L700,600H900L940,900Z" fill="#fff" opacity=".35"/><path d="M180,900L270,600H450L420,900ZM1420,900L1330,600H1150L1180,900Z" fill="#fff" opacity=".2"/>`;
 for(let x=-600;x<2200;x+=160)b+=`<path d="M${x},900L${800+(x-800)*.45},600" stroke="#cdbf9e" stroke-width="1.5" opacity=".6"/>`;
 for(const y of[640,700,790])b+=`<path d="M0,${y}H1600" stroke="#cdbf9e" stroke-width="1.5" opacity=".6"/>`;
 b+=`<path d="M500,700H1100L1070,650H530Z" fill="#f6efe0"/><path d="M500,700H1100V716H500Z" fill="#e2d4b4"/><path d="M500,700H1100" stroke="url(#g2)" stroke-width="3"/>`;
 b+=`<rect x="640" y="704" width="320" height="0"/>`;
 b+=sign(800,690,'THE IVORY GRAND HALL',360,'#5f7a62','#fffaf0',18).replace('translate(800 690)','translate(800 732) scale(.8)');
 b+=`<path d="M660,650V560Q660,520 700,520H900Q940,520 940,560V650Z" fill="#fbf6ea" stroke="url(#g2)" stroke-width="4"/><rect x="640" y="600" width="320" height="52" rx="10" fill="#f4ecda" stroke="url(#g2)" stroke-width="3"/><rect x="690" y="560" width="70" height="44" rx="16" fill="#c9d6c2"/><rect x="840" y="560" width="70" height="44" rx="16" fill="#c9d6c2"/><rect x="766" y="566" width="68" height="36" rx="14" fill="#efe3c7"/>`;
 b+=`<g transform="translate(470 650)"><rect x="-40" y="0" width="80" height="50" rx="4" fill="#e9dcbd" stroke="url(#g2)" stroke-width="2"/><path d="M-30,0L30,-40M30,0L-30,-40" stroke="#8a6424" stroke-width="5"/><path d="M-34,-36Q0,-52 34,-36L30,-26Q0,-38 -30,-26Z" fill="#1f5a3a" stroke="url(#g2)" stroke-width="2"/></g>`;
 b+=`<g transform="translate(1130 650)"><rect x="-40" y="0" width="80" height="50" rx="4" fill="#e9dcbd" stroke="url(#g2)" stroke-width="2"/><rect x="-26" y="-16" width="52" height="16" rx="2" fill="#fffdf6" stroke="#c9b58c"/><path d="M14,-22L30,-38" stroke="#8a6424" stroke-width="3"/></g>`;
 const fl=['#ffffff','#f6ecd8','#f3d1cf','#ffffff'];S(14);
 let arch=along([600,640],[600,250],[800,250],22,(x,y,i)=>`<ellipse cx="${x-8}" cy="${y+6}" rx="9" ry="5" fill="#9cb38f" transform="rotate(${i*25} ${x} ${y})"/><circle cx="${x}" cy="${y}" r="${12+R()*4|0}" fill="${fl[i%4]}" stroke="#d8cbb0"/>`)+along([800,250],[1000,250],[1000,640],22,(x,y,i)=>`<ellipse cx="${x+8}" cy="${y+6}" rx="9" ry="5" fill="#9cb38f" transform="rotate(${-i*25} ${x} ${y})"/><circle cx="${x}" cy="${y}" r="${12+R()*4|0}" fill="${fl[i%4]}" stroke="#d8cbb0"/>`);
 b+=arch;
 b+=petals(30,720,890,300,1300,['#ffffff','#f3d1cf','#f6ecd8'],17);
 let d='';const W2=[[700,900,100,560],[270,450,170,560],[1150,1330,170,560]];
 W2.forEach(([x1,x2,y1,y2])=>{for(let x=x1;x<=x2;x+=22)d+=`<path d="M${x},${y1}V${y1+70+((x*7)%60)}" stroke="#9cb38f" stroke-width="1"/>`+strand(x,y1+6,y1+66+((x*7)%60),['#ffffff','#fdf6e3'],4.2,10)});
 d+=`<path d="M800,0V70" stroke="url(#g2)" stroke-width="3"/><ellipse cx="800" cy="100" rx="90" ry="22" fill="url(#g2)"/>`;for(let i=0;i<15;i++){const x=716+i*12;d+=`<path d="M${x},106V${150+Math.abs(7-i)*-4+20}" stroke="#e8e2d2" stroke-width="1.5"/><path d="M${x},${170+Math.abs(7-i)*-4}l-4,8l4,8l4,-8Z" fill="#fffaf0" stroke="#d8cbb0"/>`}
 d+=`<path d="M740,80Q800,50 860,80" fill="none" stroke="url(#g2)" stroke-width="4"/>`;
 let fx=`<div class="layer pillar"></div>`+glow(800,140,360)+glow(800,560,520,'soft');
 return{base:b,drop:d,fx}};

/* 5. BARAAT: THE ROYAL DEPARTURE — burgundy night, flower-decked royal coach, fireworks */
A.baraat=()=>{let b=`<rect width="1600" height="900" fill="url(#brSky)"/>${stars(70,320,31)}`;
 b+=`<path d="M150,740V170H310V740ZM1290,740V170H1450V740Z" fill="#2a0610"/><path d="M150,740V170H310V740M1290,740V170H1450V740" fill="none" stroke="url(#g2)" stroke-width="6"/>`;
 for(const x of[150,1290])b+=`<path d="M${x-20},170H${x+180}V150H${x+160}V128H${x}V150H${x-20}Z" fill="url(#g2)"/><path d="M${x+40},200V720M${x+80},200V720M${x+120},200V720" stroke="#5b1326" stroke-width="6"/>`;
 b+=`<path d="M310,250Q800,60 1290,250" fill="none" stroke="url(#g2)" stroke-width="10"/><path d="M310,280Q800,100 1290,280" fill="none" stroke="#c9a24a" stroke-width="2"/>`;
 b+=sign(800,150,'THE ROYAL DEPARTURE',440,'#3c0b18','#f8e3a3',22);
 b+=`<g transform="translate(800 92)"><path d="M-60,30L60,-20M60,30L-60,-20" stroke="url(#g2)" stroke-width="6" stroke-linecap="round"/><path d="M-70,-26l14,-8v16zM70,-26l-14,-8v16z" fill="url(#g2)"/></g>`;
 b+=coach(360,880,'R','url(#brCoach)','#2c0710',440);
 b+=`<rect y="704" width="1600" height="30" fill="#14040a"/><rect y="730" width="1600" height="6" fill="#8b93a6"/>`;
 for(const x of[470,560,1040,1130])b+=`<circle cx="${x}" cy="712" r="26" fill="#0c0f16" stroke="#c99a3a" stroke-width="4"/>`;
 b+=`<rect y="740" width="1600" height="160" fill="#22060f"/><rect y="738" width="1600" height="6" fill="url(#g2)"/>`;
 S(33);for(let i=0;i<10;i++){const x=360+i*98;b+=flowersOn([x,372],[x+49,430],[x+98,372],9,i%2?MARI:ROSE,7.5)}
 for(const x of[372,1228])b+=strand(x,380,690,MARI,7,13);
 b+=strand(800,412,452,ROSE,6,10);
 const chh=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,0V330" stroke="url(#g2)" stroke-width="8"/><path d="M-110,0Q-100,-90 0,-100Q100,-90 110,0Z" fill="#a3142f"/><path d="M-110,0Q-100,-90 0,-100Q100,-90 110,0" fill="none" stroke="url(#g2)" stroke-width="6"/>${[...Array(11)].map((_,i)=>`<path d="M${-110+i*22},0q11,22 22,0" fill="url(#g2)"/>`).join('')}<circle cy="-108" r="12" fill="url(#g2)"/><path d="M-90,-30Q0,-70 90,-30" fill="none" stroke="#f2c14e" stroke-width="3" stroke-dasharray="3 7"/></g>`;
 b+=chh(470,470,.75)+chh(1130,470,.75)+chh(250,430,1)+chh(1350,430,1);
 const dhol=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cy="70" rx="120" ry="16" fill="#000" opacity=".4"/><rect x="-100" y="-60" width="200" height="120" rx="30" fill="#b3123f"/><path d="M-100,-30H100M-100,30H100" stroke="url(#g2)" stroke-width="8"/>${[...Array(9)].map((_,i)=>`<path d="M${-90+i*22},-60L${-80+i*22},60" stroke="#f2c14e" stroke-width="3"/>`).join('')}<ellipse cx="-100" rx="22" ry="60" fill="#f5e7c8" stroke="#6d3a0e" stroke-width="4"/><ellipse cx="100" rx="22" ry="60" fill="#f5e7c8" stroke="#6d3a0e" stroke-width="4"/><path d="M-80,-62Q0,-140 80,-62" fill="none" stroke="#0f5a46" stroke-width="8"/></g>`;
 b+=dhol(170,800)+dhol(1430,800);
 let d=`<path d="M620,900L770,712H830L980,900Z" fill="#b3123f"/><path d="M620,900L770,712M980,900L830,712" stroke="url(#g2)" stroke-width="6"/>`;for(let y=740;y<900;y+=30)d+=`<path d="M${800-(y-650)*.8},${y}H${800+(y-650)*.8}" stroke="#8e0f2c" stroke-width="2"/>`;
 d+=petals(30,730,890,660,940,['#e8467c','#ffc531','#ffffff'],41);
 let fx='';const fl=fairy([310,250],[800,70],[1290,250],34,'#ffe39a',40);fx+=fl.fx;
 fx+=`<div class="layer"><svg viewBox="0 0 1600 900">${fl.svg}</svg></div>`;
 [[420,170,'#ffcf5a'],[1180,150,'#ff5d8f'],[640,90,'#9ef0c8'],[980,110,'#ffe39a'],[260,90,'#ff8a3d'],[1360,80,'#c9a7ff']].forEach(([x,y,c],i)=>{fx+=`<div class="fw" style="${P(x,y)};--c:${c};animation-delay:${(i*.7).toFixed(1)}s"><svg viewBox="-60 -60 120 120">${[...Array(18)].map((_,k)=>{const a=k/18*6.283;return`<line x1="${f(14*Math.cos(a))}" y1="${f(14*Math.sin(a))}" x2="${f(52*Math.cos(a))}" y2="${f(52*Math.sin(a))}"/><circle cx="${f(56*Math.cos(a))}" cy="${f(56*Math.sin(a))}" r="2.6"/>`}).join('')}</svg></div>`});
 S(51);for(let i=0;i<26;i++)fx+=`<i class="fall" style="left:${f(R()*100)}%;--d:${(5+R()*5).toFixed(1)}s;--dl:${(-R()*9).toFixed(1)}s;--c:${['#e8467c','#ffc531','#c3134d','#fff4d6'][i%4]}"></i>`;
 fx+=glow(800,480,140)+glow(800,560,600,'soft');
 return{base:b,drop:d,fx}};

/* 6. WALIMA: THE MIDNIGHT CELEBRATION — dining car under a starlit glass roof */
A.walima=()=>{let b=`<rect width="1600" height="900" fill="#070c1c"/>`;
 b+=`<path d="M0,0H1600L960,300H640Z" fill="url(#wlSky)"/>${stars(80,280,61).replace(/<circle/g,'<circle clip-path="url(#wlRoof)"')}<circle cx="1050" cy="70" r="34" fill="#f4f1e6" clip-path="url(#wlRoof)"/><circle cx="1062" cy="62" r="30" fill="#0b1430" clip-path="url(#wlRoof)"/>`;
 for(let i=1;i<12;i++){const x=i*1600/12;b+=`<path d="M${x},0L${640+i*320/12},300" stroke="#8d99b5" stroke-width="3" opacity=".7"/>`}
 for(const t of[.35,.65])b+=`<path d="M${640*t},${300*t}H${1600-640*t}" stroke="#8d99b5" stroke-width="3" opacity=".7"/>`;
 b+=`<path d="M0,0L640,300V540L0,900Z" fill="url(#wlWallL)"/><path d="M1600,0L960,300V540L1600,900Z" fill="url(#wlWallR)"/><rect x="640" y="300" width="320" height="240" fill="#0e1733"/>`;
 b+=`<path d="M0,0L640,300M1600,0L960,300M0,900L640,540M1600,900L960,540" stroke="url(#g2)" stroke-width="4"/>`;
 const lerp=(a,c,t)=>a+(c-a)*t;
 for(const [t1,t2] of[[.06,.2],[.3,.4],[.48,.55],[.61,.65]]){for(const side of[0,1]){const X=t=>side?1600-640*t:640*t,top=t=>lerp(300*t,900-360*t,.28),bot=t=>lerp(300*t,900-360*t,.62);
  b+=`<path d="M${f(X(t1))},${f(top(t1))}L${f(X(t2))},${f(top(t2))}L${f(X(t2))},${f(bot(t2))}L${f(X(t1))},${f(bot(t1))}Z" fill="url(#wlWin)" stroke="url(#g2)" stroke-width="${f(5*(1-t1))}"/>`}}
 b+=`<path d="M0,900L640,540H960L1600,900Z" fill="url(#wlFloor)"/>`;
 b+=sign(800,340,'THE MIDNIGHT CELEBRATION',300,'#0b1430','#e9eef7',14);
 b+=`<g transform="translate(800 540)"><rect x="-40" y="-40" width="80" height="40" rx="4" fill="#f8f6f0"/><rect x="-30" y="-74" width="60" height="34" rx="4" fill="#fbfaf5"/><rect x="-20" y="-102" width="40" height="28" rx="4" fill="#fff"/><path d="M-40,-20H40M-30,-57H30M-20,-88H20" stroke="#b9c3d6" stroke-width="3"/><circle cy="-108" r="6" fill="#e8467c"/><rect x="-56" y="0" width="112" height="6" fill="#b9c3d6"/></g>`;
 b+=`<path d="M520,900L760,560H840L1080,900Z" fill="#f4f1ea"/><path d="M520,900L760,560M1080,900L840,560" stroke="#d6d0c0" stroke-width="3"/><path d="M800,560V900" stroke="#c9a24a" stroke-width="2" opacity=".5"/>`;
 let fx='';
 [3.4,2.3,1.6,1.15].forEach((d,k)=>{const y=540+360/d*.9-0,sc=1/d,cx=800;const half=(280/d);
  for(const s of[-1,1]){const chx=cx+s*(half+40*sc);b+=`<path d="M${f(chx-30*sc)},${f(y+30*sc)}V${f(y-110*sc)}Q${f(chx)},${f(y-140*sc)} ${f(chx+30*sc)},${f(y-110*sc)}V${f(y+30*sc)}Z" fill="#1d2d5e" stroke="url(#g2)" stroke-width="${f(3*sc)}"/>`;
   const px=cx+s*half*.55;b+=`<ellipse cx="${f(px)}" cy="${f(y)}" rx="${f(46*sc)}" ry="${f(12*sc)}" fill="#e3e7ee" stroke="#9aa6bb"/><path d="M${f(px-36*sc)},${f(y-2*sc)}Q${f(px)},${f(y-60*sc)} ${f(px+36*sc)},${f(y-2*sc)}Z" fill="url(#silver)"/><circle cx="${f(px)}" cy="${f(y-38*sc)}" r="${f(5*sc)}" fill="#cfd6e2"/>`}
  b+=`<path d="M${cx},${f(y)}V${f(y-100*sc)}M${f(cx-40*sc)},${f(y-80*sc)}Q${cx},${f(y-50*sc)} ${f(cx+40*sc)},${f(y-80*sc)}" stroke="url(#silver)" stroke-width="${f(6*sc)}" fill="none"/>`;
  for(const ox of[-40,0,40]){const yy=ox?y-80*sc:y-100*sc;b+=`<rect x="${f(cx+ox*sc-4*sc)}" y="${f(yy-30*sc)}" width="${f(8*sc)}" height="${f(30*sc)}" fill="#fbf8ef"/>`;fx+=`<i class="flame" style="${P(cx+ox*sc,yy-30*sc)};scale:${(sc*1.4).toFixed(2)}"></i>`;if(!ox)fx+=glow(cx,yy-36*sc,160*sc+40)}
  b+=`<ellipse cx="${cx}" cy="${f(y+4*sc)}" rx="${f(16*sc)}" ry="${f(5*sc)}" fill="url(#silver)"/>`;
  b+=`<path d="M${f(cx-60*sc)},${f(y+10*sc)}q${f(20*sc)},${f(-24*sc)} ${f(40*sc)},0M${f(cx+20*sc)},${f(y+10*sc)}q${f(20*sc)},${f(-24*sc)} ${f(40*sc)},0" stroke="#7a1a32" stroke-width="${f(5*sc)}" fill="none"/>`});
 b+=petals(20,600,890,560,1040,['#e9eef7','#f3d1cf'],66);
 const chand=s=>`<svg viewBox="-110 -10 220 240" style="width:100%;height:100%;overflow:visible"><path d="M0,-400V40" stroke="#b9c3d6" stroke-width="3"/><path d="M-90,90Q0,150 90,90" fill="none" stroke="url(#silver)" stroke-width="8"/><path d="M-60,50Q0,90 60,50" fill="none" stroke="url(#silver)" stroke-width="6"/>${[-90,-60,-30,0,30,60,90].map((x,i)=>`<path d="M${x},${i%2?70:95}V${i%2?110:150}" stroke="#e9eef7" stroke-width="1.5"/><path d="M${x},${i%2?110:150}l-6,12l6,12l6,-12Z" fill="#f6f9ff" stroke="#b9c3d6"/>`).join('')}<circle cy="40" r="14" fill="url(#silver)"/>${[-90,-45,0,45,90].map(x=>`<circle cx="${x}" cy="${x?84:120}" r="7" fill="#fff6dc"/>`).join('')}</svg>`;
 [[520,40,300],[1080,40,300],[680,180,170],[920,180,170]].forEach(([x,y,w])=>{fx+=`<div class="swing" style="left:${((x-w/2)/16).toFixed(3)}%;top:${(y/9).toFixed(3)}%;width:calc(var(--u)*${w});height:calc(var(--u)*${w*1.1})">${chand()}</div>`+glow(x,y+w*.45,w*1.6,'lamp')});
 fx+=`<div class="spark" style="${P(778,428)}"></div><div class="spark" style="${P(822,428)};animation-delay:-.5s"></div>`;
 return{base:b,drop:'',fx}};

window.ART=A;window.ART_HELPERS={coach,P,glow,strand,lantern,fairy,flowersOn};
})();
