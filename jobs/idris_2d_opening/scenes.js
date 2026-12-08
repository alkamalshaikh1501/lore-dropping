const W = 1920;
const H = 1080;
const clamp = (x) => Math.max(0, Math.min(1, x));
const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, x) => a + (b - a) * x;
const rand = (seed) => { const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const times = (n, draw) => Array.from({length: n}, (_, i) => draw(i)).join('');
const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const disk = (x, y, radius, fill, opacity = 1) => `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" opacity="${opacity}"/>`;
const group = (content, transform, opacity = 1) => `<g transform="${transform}" opacity="${opacity}">${content}</g>`;
const sky = (id) => rect(-500, -350, 2920, 1780, `url(#${id})`);
const serif = 'DejaVu Serif, Georgia, serif';
const sans = 'DejaVu Sans, Arial, sans-serif';
const label = (s, x, y, size, fill, opt = {}) => `<text x="${x}" y="${y}" text-anchor="middle" fill="${fill}" font-family="${opt.font || serif}" font-weight="${opt.weight || 600}" font-size="${size}" letter-spacing="${opt.space ?? 0}" opacity="${opt.alpha ?? 1}">${s}</text>`;
const camera = (s, x, y, zoom) => group(s, `translate(960 540) scale(${zoom}) translate(${-960-x} ${-540-y})`);
const reveal = (t, start, span = 1) => smooth((t - start) / span);
function linear(id, stops) {
  return `<linearGradient id="${id}" x2="0" y2="1" gradientUnits="objectBoundingBox">${stops.map(([at,c]) => `<stop offset="${at}" stop-color="${c}"/>`).join('')}</linearGradient>`;
}
function radial(id, color, cold = color) {
  return `<radialGradient id="${id}"><stop offset="0" stop-color="${color}"/><stop offset=".43" stop-color="${cold}" stop-opacity=".5"/><stop offset="1" stop-color="${cold}" stop-opacity="0"/></radialGradient>`;
}
const defs = `<defs>${linear('night',[[0,'#090b1e'],[.6,'#12162e'],[1,'#102937']])}${linear('dusk',[[0,'#15172e'],[.42,'#493847'],[.69,'#9b5e47'],[1,'#dca06a']])}${linear('blue',[[0,'#050b17'],[.65,'#172f42'],[1,'#424c54']])}${linear('paper',[[0,'#f4d9a2'],[.62,'#b9804d'],[1,'#815137']])}${linear('robe',[[0,'#ffffff'],[.53,'#fffffb'],[1,'#d4dce2']])}${linear('stone',[[0,'#4d535f'],[.45,'#272e41'],[1,'#0b1421']])}${linear('ground',[[0,'#6a5351'],[.28,'#302935'],[1,'#110f1c']])}${linear('valleySky',[[0,'#285a78'],[.42,'#80afb0'],[.72,'#c6d2a6'],[1,'#f4d398']])}${linear('rainSky',[[0,'#293f4a'],[.57,'#84938a'],[1,'#c3a57e']])}${linear('slope',[[0,'#a79869'],[.6,'#706543'],[1,'#362e28']])}${linear('water',[[0,'#b7c3a1'],[.38,'#799f92'],[1,'#365b5d']])}${linear('desk',[[0,'#9b7550'],[.75,'#5e4635'],[1,'#382a25']])}${linear('cloth',[[0,'#fffff1'],[.52,'#f6f2db'],[1,'#a5b6b1']])}${linear('ivoryCape',[[0,'#fffdf3'],[.33,'#fff6da'],[1,'#c9cec1']])}${linear('robeShadow',[[0,'#efeedf'],[.56,'#d5d6c7'],[1,'#99a69d']])}${linear('clothShade',[[0,'#f4efda'],[1,'#a0a6a0']])}${radial('amber','#ffe4ad','#f9a35c')}${radial('violet','#593b8e')}${radial('teal','#276771')}${radial('ice','#c7e6ee','#6f9abc')}<radialGradient id="vignette"><stop offset=".35" stop-color="#01030d" stop-opacity="0"/><stop offset="1" stop-color="#01030d" stop-opacity=".72"/></radialGradient><pattern id="stoneHatch" width="74" height="43" patternUnits="userSpaceOnUse"><path d="M0 42H74 M38 0V42" fill="none" stroke="#e9c5a4" opacity=".12"/></pattern><filter id="soft"><feGaussianBlur stdDeviation="13"/></filter><linearGradient id="gateStone" x2="1" y2=".3"><stop offset="0" stop-color="#423b38"/><stop offset=".59" stop-color="#706054"/><stop offset="1" stop-color="#5a4b42"/></linearGradient><linearGradient id="shadeTop" x2="0" y2="1"><stop offset="0" stop-color="#151b28" stop-opacity=".68"/><stop offset="1" stop-color="#151b28" stop-opacity="0"/></linearGradient><linearGradient id="ray" x2="0" y2="1"><stop offset="0" stop-color="#fff0b8" stop-opacity=".55"/><stop offset="1" stop-color="#fff0b8" stop-opacity="0"/></linearGradient></defs>`;

function geometry(cx, cy, t, alpha = 1) {
  return group(times(11, i => {
    const radius = 76 + i * 51;
    const corners = times(8, j => {
      const theta = j * Math.PI / 4 + .21 * i;
      return `${Math.cos(theta) * radius},${Math.sin(theta) * radius} `;
    });
    return `<polygon points="${corners}" fill="none" stroke="#e0b875" stroke-width="${i < 3 ? 2 : 1.1}" opacity="${.28 - i*.015}" transform="rotate(${t * (i%2 ? -.65 : 1.15) + i*7})"/>`;
  }), `translate(${cx} ${cy})`, alpha);
}
function motes(t, n, area = [0,0,W,H], tint = '#f9d498', wind = 7) {
  const [ax,ay,aw,ah] = area;
  return times(n, i => {
    const x = ax + ((rand(i+60) * aw + (wind + rand(i+400)*wind) * t) % aw);
    const y = ay + rand(i+2) * ah + Math.sin(t * .7 + i)*11;
    const r = .65 + rand(i+52)*2.8;
    const opacity = .2 + .48 * (.5 + .5*Math.sin(t * 1.7 + i));
    return (i % 6 === 0 ? disk(x,y,r*9,'url(#amber)',.65*opacity) : '') + disk(x,y,r,tint,opacity);
  });
}
function branding(t) {
  return sky('night') + disk(450,450,710,'url(#violet)',.78) + disk(1530,690,740,'url(#teal)',.72) +
    geometry(960,530,t,.98) + motes(t,82,[0,0,W,H],'#ffe1aa',5);
}
function title(t) {
  const s = branding(t);
  return camera(s,0,0,1+.075*smooth(t/9)) +
    label('THE ISLAMIC CHRONICLES',960,534,87,'#f3d696',{space:8,alpha:reveal(t,.7,1.2)}) +
    label('A LORE DROPPING SERIES',960,611,32,'#f8f3df',{font:sans,space:8,alpha:reveal(t,2,1.1)}) +
    label('STORIES OF THE PROPHETS (AS)',960,688,28,'#efd396',{font:sans,space:5,alpha:reveal(t,4,1.2)});
}
const names = ['ADAM','IDRIS','NUH','HUD','SALIH','IBRAHIM','LUT','ISMAIL','ISHAQ','YAQUB','YUSUF','AYYUB','SHU’AYB','MUSA','HARUN','DHUL-KIFL','DAWUD','SULAYMAN','ILYAS','AL-YASA','YUNUS','ZAKARIYYA','YAHYA','ISA','MUHAMMAD'];
function check(x, y, amount) {
  if (amount <= 0) return '';
  return disk(x,y,73,'url(#teal)',.8*amount) + `<path d="M${x-27} ${y} l19 19 40-46" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-amount}" stroke="#91ffc0" stroke-width="11" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
}
function roll(t, ending) {
  const index = ending ? lerp(1,1.38,smooth((t-5.5)/2)) : lerp(22,1,1-(1-clamp(t/4.3))**3);
  let list = branding(t/1.3) + rect(490,535,940,1,'#d8b57e','opacity=".42"');
  list += times(names.length, i => {
    const dist = i-index;
    if (Math.abs(dist) > 4.4) return '';
    const y = 560 + dist*174;
    const emphasis = 1 - clamp(Math.abs(dist)/4.25);
    const size = 65 + emphasis*14;
    let row = label(`${String(i+1).padStart(2,'0')}`,592,y-3,29,'#d2b081',{font:sans,space:3});
    row += rect(625,y-26,100,1,'#c69d60','opacity=".45"') + rect(1195,y-26,85,1,'#c69d60','opacity=".45"');
    row += label(`${names[i]} <tspan font-size="31">(AS)</tspan>`,960,y,size,i===1?'#fff0c6':'#eee0be',{space:6});
    row += check(1327,y-24,i===0?1:i===1&&ending?reveal(t,3.2,.62):0);
    return group(row,'translate(0 0)',.18+.82*emphasis);
  });
  return camera(list,10*Math.sin(t/2),0,1+.04*reveal(t,2,3));
}
const star8=(r,col,sw)=>`<g fill="none" stroke="${col}" stroke-width="${sw}"><rect x="${-r}" y="${-r}" width="${2*r}" height="${2*r}"/><rect x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" transform="rotate(45)"/><circle r="${r*1.08}"/><circle r="${r*.62}"/></g>`;
const rosette=(x,y,r,rot,a)=>`<g transform="translate(${x},${y}) rotate(${rot})" opacity="${a}">${star8(r,'#ffd98a',3)}${star8(r*.62,'#ffd98a',2)}${star8(r*1.35,'#ffd98a',1.5)}</g>`;
const stars=(n,t,sp,seed=0)=>[...Array(n)].map((_,i)=>{let x=rand(i+seed)*2400-240,y=rand(i+seed+7)*1400-160,r=.7+rand(i+seed+3)*2.1;return `<circle cx="${x+t*sp*(.3+rand(i)*.7)}" cy="${y}" r="${r}" fill="#fff" opacity="${(.3+.6*rand(i+5))*(.6+.4*Math.sin(t*2+i))}"/>`}).join('');
const rays=(cx,cy,n,len,t,spread,op)=>[...Array(n)].map((_,i)=>{let a=-Math.PI/2+(i/(n-1)-.5)*spread+Math.sin(t*.4+i)*.03,w=.03+rand(i)*.05;return `<polygon points="${cx},${cy} ${cx+Math.cos(a-w)*len},${cy+Math.sin(a-w)*len} ${cx+Math.cos(a+w)*len},${cy+Math.sin(a+w)*len}" fill="url(#ray)" opacity="${op*(.5+.5*rand(i+9))}" transform="rotate(0)"/>`}).join('');
const orbs=(n,t,x0,x1,y0,y1,col,sc=1)=>[...Array(n)].map((_,i)=>{let x=x0+rand(i)*(x1-x0)+Math.sin(t*.6+i)*30,y=y1-((t*(14+rand(i+2)*22)+rand(i+4)*(y1-y0))%(y1-y0)),r=(3+rand(i+6)*7)*sc;return `<circle cx="${x}" cy="${y}" r="${r*4}" fill="url(#amber)" opacity=".5"/><circle cx="${x}" cy="${y}" r="${r*.7}" fill="${col}"/>`}).join('');
const oldCamera=(c,inner)=>`<g transform="translate(960,540) rotate(${c.r||0}) scale(${c.z||1}) translate(${-960-(c.x||0)},${-540-(c.y||0)})">${inner}</g>`;

// Scene A: deep space, light, rosette (0-5.6)
function legacyTitleBackground(t){const p=t/5.6,c={x:0,y:0,z:1+.28*smooth(p),r:-1.5+3*p};
 let s=`<rect x="-600" y="-400" width="3200" height="2000" fill="url(#night)"/>`;
 s+=`<ellipse cx="500" cy="380" rx="780" ry="360" fill="url(#violet)" transform="rotate(-18 500 380)" opacity=".8"/><ellipse cx="1500" cy="700" rx="760" ry="340" fill="url(#teal)" transform="rotate(14 1500 700)" opacity=".8"/><ellipse cx="1000" cy="480" rx="900" ry="440" fill="url(#amber)" opacity=".35"/>`;
 s+=stars(160,t,-6,0)+`<g transform="translate(${-t*8},0)">${stars(70,t,-14,40)}</g>`;
 s+=rays(960,-120,15,1700,t,1.7,.55);
 s+=rosette(960,520,150+40*smooth(p),t*6,.55)+rosette(960,520,330,-t*3,.28)+`<circle cx="960" cy="520" r="${200+20*Math.sin(t*2)}" fill="url(#amber)" opacity=".55"/>`;
 s+=orbs(34,t,100,1800,100,1000,'#fff3c8',1);
 return oldCamera(c,s)}

function originalIntro(t) {
  return legacyTitleBackground(t*1.45) +
    label('THE ISLAMIC CHRONICLES',960,505,89,'#ffe0a0',{space:9,alpha:reveal(t,.16,.42)})+
    label('A LORE DROPPING SERIES',960,593,33,'#fff8e4',{font:sans,space:8,alpha:reveal(t,.61,.52)})+
    label('STORIES OF THE PROPHETS (AS)',960,695,38,'#ffdfa1',{space:4,alpha:reveal(t,.93,.58)});
}
const path = (d,fill,extra='') => `<path d="${d}" fill="${fill}" ${extra}/>`;
function artLayer(key, panX=0, panY=0, expand=34) {
  return `<image href="${paintedLayers[key]}" x="${-expand+panX}" y="${-expand+panY}" width="${1920+2*expand}" height="${1080+2*expand}" preserveAspectRatio="none"/>`;
}
function stem(x,y,t,i,s) {
  const breeze=Math.sin(t*1.6+i)*6;
  const blade=(offset,tilt,height,color)=>path(`M${offset} 0 Q${offset+tilt*.17} ${-height*.59} ${offset+tilt+breeze} ${-height} Q${offset+tilt*.71} ${-height*.46} ${offset+1} 0Z`,color);
  return group(blade(-4,-16,43,'#77794f')+blade(0,6,61,'#a29a68')+blade(4,20,47,'#9e8b5a')+blade(2,0,30,'#c0a770'),`translate(${x} ${y}) scale(${s})`);
}
function landscape(t,late=false) {
  const theme=late?'dusk':'morning';
  return artLayer(`${theme}-sky`,-t*1.35) + artLayer(`${theme}-mid`,-t*3.1) + artLayer(`${theme}-foreground`,-t*5.4,3,48);
}
function grass(x,y,s,t,i) { return stem(x,y,t,i,s); }
function traveller(x, y, t, scale, walking) {
  const phase = walking ? t / 1.03 : 0;
  const cloth = Math.sin(t * 2.2) * 3.1;
  const swing = walking ? Math.sin(phase * Math.PI * 2) : 0;
  const bob = walking ? 1.25 * (1-Math.cos(phase * 4 * Math.PI)) : 0;
  const foot = (phaseOffset, back) => {
    const p = (phase + phaseOffset) % 1;
    const stance = p < .63;
    const step = stance ? 1-p/.63 : smooth((p-.63)/.37);
    const xf = walking ? 28*(step-.5) + (back ? 6 : -4) : back ? 15 : -7;
    const lift = walking && !stance ? Math.sin((p-.63)/.37*Math.PI)*8 : 0;
    const shoe = path(`M${xf+11},-28 Q${xf+12},-15 ${xf+15},${-6-lift} L${xf+16},${-1-lift} H${xf-18} Q${xf-23},${-3-lift} ${xf-19},${-7-lift} Q${xf-12},${-11-lift} ${xf-5},${-12-lift} L${xf-1},-28Z`, '#fffef7');
    return group(shoe,'translate(0 0)',back?.7:1);
  };
  const robe = path(`M-7,-276 C-21,-267 -34,-248 -41,-225 Q-49,-201 -49,-177 Q-47,-151 -43,-136 C-48,-107 -52,-65 ${-56+cloth},-18 Q-25,-13 7,-16 Q36,-15 ${50+cloth*.8},-20 L44,-93 40,-161 Q51,-186 48,-213 Q46,-253 22,-271Z`, '#fffef7');
  const sideFold = path(`M29,-256 Q47,-234 46,-203 Q46,-187 36,-167 Q33,-123 37,-94 L${45+cloth*.8},-23 35,-19 Q29,-35 26,-80 Q21,-135 23,-164 Q34,-189 35,-209 Q36,-235 29,-256Z`, '#e4e7e1', 'opacity=".78"');
  const lowerFolds = path(`M-33,-132 Q-39,-80 ${-42+cloth*.8},-30 M-11,-146 Q-16,-111 -16,-71 L${-19+cloth*.65},-25 M18,-126 Q13,-77 ${17+cloth*.55},-23`, 'none', 'stroke="#cbd3cc" stroke-width="2.1" opacity=".78"');
  const profile = path('M22,-317 Q23,-334 9,-342 Q-4,-349 -20,-343 Q-32,-338 -34,-325 L-34,-317 Q-33,-311 -35,-307 L-40,-300 Q-40,-297 -35,-296 L-34,-287 Q-36,-282 -32,-278 Q-27,-273 -20,-278 L-13,-284 Q-12,-273 -6,-267 Q2,-265 13,-272 Q12,-281 18,-294Z', '#fffef7');
  const drape = path(`M-31,-332 Q-23,-345 2,-346 Q16,-345 26,-337 Q32,-333 33,-326 Q42,-298 48,-275 Q56,-252 57,-225 Q60,-213 ${57+cloth*.8},-202 Q45,-211 36,-221 Q25,-233 21,-252 Q18,-266 11,-279 Q11,-292 17,-309 Q18,-320 10,-324 Q-10,-329 -31,-325Z`, '#fffef7');
  const wrapSeam = path('M-30,-332 Q-7,-337 18,-331 Q31,-326 32,-321 M19,-315 Q25,-285 39,-256 Q47,-239 50,-223','none','stroke="#d4dad1" stroke-width="2.4" opacity=".86"');
  const folds = path('M-12,-271 Q-8,-257 -19,-238 M9,-250 Q5,-231 3,-215','none','stroke="#d4dad1" stroke-width="2.6" opacity=".76"');
  const wrist = walking ? -33 + 12*swing : -48;
  const handY = walking ? -111 - 4*swing : -151;
  const sleeve = path(`M3,-252 Q18,-251 27,-233 Q35,-217 27,-195 Q22,-178 5,-167 L${wrist+7},${handY-3} Q${wrist+2},${handY+1} ${wrist-5},${handY-7} Q${wrist-10},${handY-15} ${wrist-2},${handY-21} L-11,-185 Q0,-206 -4,-226 Q-8,-242 3,-252Z`, '#fffef7', 'stroke="#d1d8d0" stroke-width="1.9"');
  const cuff = path(`M${wrist-2},${handY-20} Q${wrist+7},${handY-16} ${wrist+9},${handY-9} L${wrist+4},${handY-3} Q${wrist-3},${handY-8} ${wrist-7},${handY-13}Z`, '#e4e9e0');
  const hands = path(`M${wrist+5},${handY-10} Q${wrist-4},${handY-16} ${wrist-11},${handY-11} L${wrist-18},${handY-4} Q${wrist-23},${handY+4} ${wrist-16},${handY+10} Q${wrist-10},${handY+13} ${wrist-4},${handY+7} L${wrist+6},${handY}Z`, '#fffef7');
  const ground = `<ellipse cx="${x+11*scale}" cy="${y-1}" rx="${59*scale}" ry="${5.8*scale}" fill="#332b23" opacity=".35"/><ellipse cx="${x}" cy="${y-1}" rx="${29*scale}" ry="${3.1*scale}" fill="#2b251e" opacity=".31"/>`;
  const orientation = walking ? -scale : scale;
  return ground + group(foot(.5,true)+foot(0,false)+robe+sideFold+profile+drape+wrapSeam+sleeve+cuff+hands,`translate(${x} ${y-bob}) scale(${orientation} ${scale})`);
}
function trail(t,final=false) {
  let s=landscape(t,final);
  const x=final?1120:744+t*28;
  s+=traveller(x,969,t,final?1.19:.96,!final);
  s+=times(24,i=>grass(-126+i*101+Math.sin(i)*47-t*19,1030+rand(i+60)*132,.40+rand(i+28)*.81,t,i));
  s+=motes(t,27,[0,590,W,510],'#f8e3a4',14);
  s=camera(s,final?24-t*9:t*12,final?42:5,final?1.17+t*.012:1.04+t*.017);
  if(final){
    s+=rect(0,0,W,305,'url(#shadeTop)');
    s+=label('Prophet Idris Alayhis Salam',960,203,72,'#fff3cf',{space:4,alpha:reveal(t,.18,.52)})+label('A MAN OF TRUTH AND A PROPHET',960,278,36,'#fff4d4',{font:sans,space:4,alpha:reveal(t,.82,.56)});
  }
  return s;
}
function pointingArch(x,y,w,h) {
  return `M${x-w/2},${y} V${y-h*.5} Q${x-w/2},${y-h*.75} ${x},${y-h} Q${x+w/2},${y-h*.75} ${x+w/2},${y-h*.5} V${y}Z`;
}
function gate(t,open) {
  let s=landscape(t*.6,true);
  const x=961,y=941,w=512,h=727;
  const entry=pointingArch(x,y,w,h);
  const a=open?reveal(t,.2,2.7):0;
  s+=`<clipPath id="entry"><path d="${entry}"/></clipPath>`;
  s+=`<g clip-path="url(#entry)">${rect(695,192,530,755,'#363141','opacity=".34"')}${disk(960,580,450,'url(#amber)',.38)}${times(7,i=>rect(698+i*38-a*260,182,40,770,i%3===0?'#765b48':'#625044'))}${rect(960+a*261,187,277,754,'#6f5542')}${times(7,i=>rect(961+i*36+a*261,187,1.8,754,'#392f2d','opacity=".75"'))}${rect(942-a*249,196,13,737,'#bf9770')}${rect(964+a*249,196,13,737,'#bf9770')}</g>`;
  s+=path(`${pointingArch(x,y,w+127,h+80)} ${entry}`,'url(#gateStone)','fill-rule="evenodd"')+path(`${pointingArch(x,y,w+126,h+79)} ${entry}`,'url(#stoneHatch)','fill-rule="evenodd"');
  s+=`<clipPath id="stoneEdge"><path fill-rule="evenodd" d="${pointingArch(x,y,w+126,h+79)} ${entry}"/></clipPath><g clip-path="url(#stoneEdge)" opacity=".24"><image href="${paintedLayers['dusk-foreground']}" x="520" y="-2300" width="900" height="3300" preserveAspectRatio="none"/></g>`;
  s+=path(pointingArch(x,y,w+78,h+46),'none','stroke="#b8a585" stroke-width="5" opacity=".68"')+path(pointingArch(x,y,w+20,h+15),'none','stroke="#3d3c35" stroke-width="5"');
  s+=times(10,i=>path(`M${685+(i%2)*548} ${395+i*53} l${i%2?53:-53} -6`,'none','stroke="#292a29" stroke-width="2.1" opacity=".46"'));
  s+=path(`M${928-109*a} 942 H${990+109*a} L${1250+162*a} 1145 H${682-144*a}Z`,'#edbb7c',`opacity="${.35*a}"`);
  s+=times(17,i=>grass(-90+i*123,1015+rand(i+60)*110,.44+rand(i+28)*.55,t,i));
  s+=motes(t,28,[590,290,760,640],'#fbe5b8',9);
  s=camera(s,open?0:76-11*t,open?18:20,open?1.1+t*.042:1.04+t*.014);
  return s;
}
const shots = [[0,originalIntro],[3.7,t=>roll(t,false)],[8.25,t=>trail(t)],[15.25,t=>gate(t,false)],[21,t=>gate(t,true)],[25.1,t=>trail(t,true)]];
function renderAt(t) {
  const i=Math.max(0,shots.findLastIndex(([begin])=>begin<=t));
  const [begin,draw]=shots[i];
  const local=t-begin;
  let s=draw(local);
  if(i>0 && local<.29){
    const [start,prev]=shots[i-1];
    s=prev(t-start)+group(s,'translate(0 0)',smooth(local/.29));
  }
  s+=rect(0,0,W,H,'url(#vignette)','opacity=".31"');
  document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${s}</svg>`;
  return true;
}
