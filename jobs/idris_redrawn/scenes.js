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
function roll(t, ending, tickDelay = 0, nuhDelay = 7) {
  const index = ending ? lerp(1,2,smooth((t-nuhDelay)/3)) : lerp(22,1,1-(1-clamp(t/4.3))**3);
  let list = branding(t/1.3) + rect(490,535,940,1,'#d8b57e','opacity=".42"');
  list += times(names.length, i => {
    const dist = i-index;
    if (Math.abs(dist) > 4.4 || (ending && i > 2)) return '';
    const y = 560 + dist*174;
    const emphasis = 1 - clamp(Math.abs(dist)/4.25);
    const size = 58 + emphasis*20;
    let row = label(`${String(i+1).padStart(2,'0')}`,592,y-3,29,'#d2b081',{font:sans,space:3});
    row += rect(625,y-26,100,1,'#c69d60','opacity=".45"') + rect(1195,y-26,85,1,'#c69d60','opacity=".45"');
    row += label(`${names[i]} <tspan font-size="31">(AS)</tspan>`,960,y,size,(ending ? Math.abs(dist)<.45 : i===1)?'#fff0c6':'#eee0be',{space:6});
    row += check(1327,y-24,i===0?1:i===1&&ending?reveal(t,tickDelay,.62):0);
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
function pointingArch(x,y,w,h) {
  return `M${x-w/2},${y} V${y-h*.5} Q${x-w/2},${y-h*.75} ${x},${y-h} Q${x+w/2},${y-h*.75} ${x+w/2},${y-h*.5} V${y}Z`;
}
const contour = `M230 48 C227 42 231 36 241 33 C256 29 281 30 294 38 C304 42 308 47 312 52
 C318 56 320 61 317 67 C321 74 323 83 326 91 C334 115 343 142 349 168
 C356 194 359 218 359 243 Q357 252 352 260 Q353 273 356 290 L344 280
 C343 295 345 328 346 351 L352 451 Q337 454 323 454 L324 463 Q325 468 320 469 H274
 Q268 469 273 462 L285 455 L256 454 L243 462 Q236 468 227 469 H192 Q186 469 190 464
 L216 450 L219 431 L232 325 L239 266 L234 250 Q225 253 217 246 L210 235
 Q208 228 216 223 Q228 216 242 211 L251 198 C255 170 262 141 275 117 L267 102
 Q260 110 250 107 Q240 104 242 95 Q243 89 246 84 L243 75 Q237 75 237 71 L242 62 L242 53
 Q234 53 230 48 Z`;
const shadowShapes = [
  ['M296 122 C313 143 320 170 314 186 Q307 211 283 226 L257 235 Q262 230 267 225 L291 207 Q308 186 309 170 Q312 148 296 122Z','#bbb6a2',.83],
  ['M256 238 Q247 248 246 267 L239 342 L226 438 L222 441 L234 323 L241 265 Q241 247 246 241Z','#c0bba7',.75],
  ['M308 68 C318 100 335 135 340 178 Q345 194 344 217 Q339 194 333 176 Q325 143 314 115 Q306 93 308 68Z','#d1cbb6',.76],
];

const line = (d, color, width=1, opacity=1) =>
  path(d,'none',`stroke="${color}" stroke-width="${width}" opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round"`);

function idris(x,y,t,scale,flip=false) {
  const s=path(contour,'#fffcef')+shadowShapes.map(([d,fill,a])=>path(d,fill,`opacity="${a}"`)).join('');
  const sway=.42*Math.sin(t*1.12);
  return `<ellipse cx="${x}" cy="${y+2}" rx="${89*scale}" ry="${6*scale}" fill="#151c20" opacity=".42"/>`+
    group(s,`translate(${x} ${y}) rotate(${sway}) scale(${flip?-scale:scale} ${scale}) translate(-274 -469)`);
}

const palettes = {
  dawn:['#354467','#a77673','#facb9e','#efad76','#9b8b90','#797885','#606b77','#696958','#997b56'],
  day:['#3e728d','#86adb4','#e0cfac','#fff1bf','#8b9ea3','#718f8b','#5a8075','#546954','#a8966a'],
  dusk:['#252b51','#8b595e','#e7a67a','#ffd29b','#947578','#755965','#614d60','#434351','#84604e'],
  rain:['#233644','#53686f','#b6ac91','#b3af92','#738586','#536e70','#496063','#3f514d','#777763'],
  night:['#091326','#26394c','#777881','#e6dbc1','#5c697a','#435265','#263e50','#263743','#606273']
};
const presets = Object.entries(palettes).map(([name,p])=>
  linear(`earth-${name}`,[[0,p[0]],[.51,p[1]],[1,p[2]]])+
  radial(`sun-${name}`,p[3])+
  linear(`land-${name}`,[[0,p[7]],[.6,p[8]],[1,p[7]]])).join('');
const extraDefs = `<defs>${presets}
  ${linear('page',[[0,'#f2d9a7'],[.5,'#c7a572'],[1,'#997958']])}
  ${linear('cover',[[0,'#364e4b'],[.55,'#182c30'],[1,'#0d1b21']])}
  ${linear('plaster',[[0,'#c9ab7c'],[.48,'#9a7659'],[1,'#514338']])}
  ${linear('interior',[[0,'#19252a'],[.55,'#394441'],[1,'#514235']])}
  ${linear('river',[[0,'#a3c0ad'],[.55,'#597e7b'],[1,'#243f4c']])}
  ${linear('veil',[[0,'#202a43'],[.44,'#203e50'],[1,'#1e1c31']])}
  <pattern id="filmPaper" width="144" height="144" patternUnits="userSpaceOnUse"><image width="144" height="144" href="data:image/png;base64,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"/></pattern>
  <pattern id="masonry" width="124" height="63" patternUnits="userSpaceOnUse">
    <path d="M0 62h124M60 0v30M13 30v32M0 30h124M102 30v32" stroke="#372d29" stroke-opacity=".22" stroke-width="2" fill="none"/>
    <path d="M0 27h124M0 58h124" stroke="#f4d0a1" stroke-opacity=".24" fill="none"/>
  </pattern>
  <pattern id="paperFibre" width="71" height="57" patternUnits="userSpaceOnUse">
    <path d="M5 12l9 1m20-5 23-1M2 45l19 2m20-20 20 2m-6 18 11-1" stroke="#5d3b25" stroke-opacity=".18" fill="none"/>
  </pattern>
</defs>`;

function cloudBank(seed,p,y,light) {
  return times(25,i=>{
    const x=i*100-320+rand(seed+i)*150;
    const h=5+rand(seed+5*i)*24;
    const cy=y+(rand(seed+26+i)-.5)*158;
    return path(`M${x-130} ${cy+h} Q${x-30} ${cy-h} ${x+18} ${cy-h*.68} Q${x+80} ${cy-2*h} ${x+196} ${cy+h*.6} Q${x+70} ${cy+h} ${x-130} ${cy+h}Z`,p,`opacity="${.04+rand(seed+i*6)*light*.74}"`);
  });
}
function ridge(seed,height,top,wave,fill,lit) {
  const nodes=Array.from({length:30},(_,i)=>{
    const x=-390+i*100;
    const roll = Math.sin(i*.39+seed)*.49 + Math.sin(i*.16+seed*2)*.27;
    return [x,height+wave*(roll+rand(seed+i*2)*.28)];
  });
  const edge=nodes.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ');
  return path(edge+' V1250 H-390Z',fill)+times(29,i=>{
    const [x,y]=nodes[i];
    const [nx,ny]=nodes[i+1];
    return path(`M${x} ${y} L${nx} ${ny} l${130+rand(i+seed)*120} ${175+rand(i)*135} L${x+42} ${y+33}Z`,lit,`opacity="${.04+rand(31+seed+i)*.1}"`);
  })+line(edge,top,2,.35);
}
function terrain(mode,seed,water=false) {
  const key=[mode,seed,water].join('-');
  if (terrainCache.has(key)) return terrainCache.get(key);
  const p=palettes[mode];
  const texture=times(145,i=>{
    const x=rand(i+seed*81)*2480-280, y=724+rand(i*3+seed)*500;
    const size=(y-670)*(.014+rand(i+62)*.075);
    return path(`M${x} ${y} q${size*.8} ${-size*.28} ${size*1.8} ${-size*.09} l${-size*.51} ${size*.17}z`,i%3===0?'#ecd19e':'#203b38',`opacity="${.09+rand(seed+i*2)*.19}"`);
  });
  const river=`M1260 655 C1060 706 825 729 898 819 C976 901 1426 998 1700 1210 H2260 C2005 993 1199 884 1141 810 C1069 749 1199 728 1260 655Z`;
  const trail=`M1240 678 C1130 730 990 764 1005 835 C1020 902 1405 981 1500 1190 H1120 C1080 1030 903 938 901 850 C897 760 1111 726 1240 678Z`;
  const world = {
    cloud:cloudBank(seed,p[2],268,.27)+cloudBank(seed+17,p[3],432,.18),
    far:ridge(seed,543,p[2],160,p[4],p[2]),
    middle:ridge(seed+14,634,p[2],137,p[5],p[2])+ridge(seed+31,709,p[2],118,p[6],p[2]),
    ground:`<path d="M-400 793 Q420 672 715 708 T1540 737 Q1820 739 2310 663 V1260 H-400Z" fill="url(#land-${mode})"/>`+
      path(water?river:trail,water?'url(#river)':p[2],'opacity=".72"')+texture
  };
  terrainCache.set(key,world);
  return world;
}
const terrainCache=new Map();
function outdoors(mode,seed,t,water=false) {
  const world=terrain(mode,seed,water);
  const p=palettes[mode], cx=340+rand(seed*11)*1180, cy=mode==='day'?256:460;
  let s=sky(`earth-${mode}`)+disk(cx,cy,440,`url(#sun-${mode})`,.58)+disk(cx,cy,mode==='night'?26:43,p[3],mode==='rain'?.31:.82);
  if(mode==='night') s+=stars(58,t*.11,1,seed);
  s+=group(world.cloud,`translate(${11*Math.sin(t*.10)} 0)`);
  s+=group(world.far,`translate(${-1.2*t} 0)`)+group(world.middle,`translate(${-2.6*t} 0)`)+group(world.ground,`translate(${-4*t} 0)`);
  if(water) s+=times(22,i=>{
    const y=772+i*13;
    const x=1104+(y-772)**1.28*.35+rand(i+seed)*(.43*(y-729));
    const dx=8*Math.sin(1.6*t+i);
    return line(`M${x+dx} ${y}h${5+(y-729)*.17}`,'#c2d4b1',1.5,.19+.11*Math.sin(t+i));
  });
  if(mode==='rain') s+=times(51,i=>{
    const x=rand(i*8+seed)*2400-100;
    const y=(rand(i+seed*4)*1250+t*(270+170*rand(i)))%1200-85;
    return line(`M${x} ${y}l-12 44`,'#f5e6c9',1.3,.14+rand(i)*.22);
  });
  return s;
}
function tree(x,y,scale,seed,t,dark=false) {
  const leaves=dark?['#192b2b','#2a3d39','#384c43','#546558']:['#253c32','#3f5540','#617353','#829267','#9b9e70'];
  let s=path('M-12 0 C-5-61-13-125-36-177 L-23-184 Q-10-155 7-137 Q3-179 37-215 L47-208 Q17-164 22-128 Q51-155 88-166 L90-155 Q56-142 24-104 L10 0Z',dark?'#252a29':'#5b4a36');
  s+=line('M-7-8 Q4-64-5-100 Q-16-147-36-171 M5-12Q1-68 14-109 Q27-154 41-197','#a48053',2.1,.51);
  const canopy=times(50,i=>{
    const angle=rand(seed+i*4)*2*Math.PI;
    const radius=Math.sqrt(rand(seed+i*3))*113;
    const cx=Math.cos(angle)*radius+11, cy=Math.sin(angle)*radius*.52-184;
    const width=12+rand(seed+3*i)*42;
    const height=width*(.28+rand(seed+i)*.28);
    return path(`M${cx-width} ${cy} q${width*.43} ${-height} ${width*1.13} ${-height*.77} q${width*.66} ${-height*.57} ${width*.86} ${height*.42} q${-width*.37} ${height*.89} ${-width*1.02} ${height*.63}q${-width*.58} ${height*.25} ${-width*.97} ${-height*.28}Z`,leaves[Math.floor(rand(seed+4*i+37)*leaves.length)],'opacity=".83"');
  });
  return group(s+group(canopy,`rotate(${Math.sin(t*1.3+seed)*1.6} 9 -125)`),`translate(${x} ${y}) scale(${scale})`);
}
function brush(t,seed,dark=false) {
  return times(35,i=>{
    const x=i*69-200+rand(seed+i)*77;
    const y=930+rand(i+seed*3)*230;
    const scale=(y-805)*.008;
    if(dark) return group(path('M0 0Q1-29-16-50Q8-38 8-12Q15-32 27-40Q19-8 15 0Z','#26352f'),`translate(${x} ${y}) scale(${scale})`);
    return stem(x,y,t,i,scale);
  });
}
function earth(t,c,kind) {
  const {mode='day',seed=3,variant=0}=c;
  const water=kind==='river';
  let s=c.painted?landscape(t,false):outdoors(mode,seed,t,water);
  if(kind==='orchard') {
    const trees=[[216,894,1.25],[532,806,.68],[1340,782,.62],[1648,820,.95],[1912,972,1.62]];
    s+=trees.map(([x,y,z],i)=>tree(x-3*t,y,z,seed+i,t,mode==='night')).join('');
    s+=path('M-80 939 Q480 828 802 902 Q1200 1001 2030 828 L2050 865 Q1235 1048 798 944 Q443 887-15 1008Z','#393b36','opacity=".53"');
  }
  if(kind==='terrace') {
    s+=times(6,i=>{
      const y=741+i*58, h=22+i*4;
      const front=`M-240 ${y+29} Q170 ${y-57} 591 ${y-32} T1238 ${y-10} Q1590 ${y+21} 2110 ${y-50} V${y-50+h} Q1580 ${y+45} 1238 ${y-10+h} T591 ${y-32+h} Q172 ${y-41+h} -240 ${y+29+h}Z`;
      return path(front,i%2?'#5d5c46':'#79745a')+path(front,'url(#masonry)')+
        line(`M-150 ${y+9} Q195 ${y-49} 581 ${y-33} T1250 ${y-13}`,'#d0ba88',3,.53);
    });
  }
  if(kind==='trail') {
    const x=[1190,765,1510][variant%3]-t*(variant%2===0?1.75:-2.2);
    s+=idris(x,920,t,[.83,.57,1.25][variant%3],variant%3===1);
  }
  s+=brush(t,seed,mode==='night'||mode==='rain');
  if(kind==='river') s+=tree(106-t*4,1180,2.13,seed,t,true)+tree(1905-t*4,1130,1.77,seed+9,t,true);
  if(variant%3===1) s+=tree(-30-t*3,1200,2.51,seed,t,true);
  if(mode==='dawn'||mode==='dusk') s+=motes(t,13,[0,580,W,520],'#fbd4a1',7);
  return camera(s,[-30,62,-85][variant%3]+Math.sin(t*.17)*17,[-15,18,40][variant%3],1.056+.085*smooth(t/15));
}

function dwelling(x,y,w,h,seed,light=false) {
  const top=y-h, roof=`M${x-9} ${top+14} l${w*.5+9} -${24+seed%11} ${w*.5+9} ${24+seed%11}Z`;
  const door=pointingArch(x+w*.56,y,w*.22,h*.57);
  return path(roof,'#433b33')+rect(x,top+7,w,h-7,'url(#plaster)')+rect(x,top+7,w,h-7,'url(#masonry)')+
    path(door,light?'#bea071':'#2b2e2c')+rect(x+w*.19,top+h*.31,w*.13,w*.15,'#393c35')+
    line(`M${x+7} ${top+11}h${w-14}`,'#e1bd8a',2.7,.62);
}
function village(t,c) {
  const {mode='dusk',seed=68,variant=0}=c;
  let s=outdoors(mode,seed,t);
  s+=path('M-240 790 Q400 734 822 778 T1330 785 Q1690 759 2210 687 V1260H-240Z','url(#plaster)');
  s+=times(8,i=>{
    const y=782+i*48;
    return line(`M-220 ${y+65} Q560 ${y-26} 1180 ${y+31} T2130 ${y-21}`,'#ead19a',1.6,.22);
  });
  s+=times(11,i=>{
    const x=i*219-360+rand(i+seed)*74;
    const y=780+rand(2*i+seed)*99;
    return dwelling(x,y,145+rand(i)*153,82+rand(i+50)*103,seed+i,(i%4)===1&&mode==='night');
  });
  s+=tree(1567-t*3,924,1.23,seed,t,mode==='night');
  s+=tree(280-t*4,1140,1.88,seed+19,t,true)+brush(t,seed,true);
  return camera(s,variant%2?54:-56,54,1.17+.17*smooth(t/14));
}

function lamp(x,y,t,s=1) {
  return group(disk(0,-55,122,'url(#amber)',.66+.13*Math.sin(t*6.4))+
    path('M-5-24 Q-18-42 2-72 Q18-45 7-24Z','#eeb06e')+
    path('M-2-27 Q-7-39 4-55 Q12-41 4-27Z','#fff4c7')+
    path('M-32-27 H33 Q26-7 10-8 L8 0 H-10 L-10-8 Q-25-10-32-27Z','#5c4b37')+
    line('M-28-26H29','#cdad6d',2,.8),`translate(${x} ${y}) scale(${s})`);
}
function folio(t,c,open) {
  const {seed=9,variant=0}=c;
  const cover=`M520 316 Q751 266 960 331 Q1171 267 1400 311 L1478 789 Q1155 744 960 819 Q773 743 442 797Z`;
  const left=`M544 319 Q754 265 958 342 L958 799 Q761 727 473 768Z`;
  const right=`M962 342 Q1172 267 1378 318 L1444 761 Q1163 725 962 799Z`;
  let s=sky('interior')+path('M-220 389 H2190 V1150 H-220Z','url(#desk)');
  s+=times(20,i=>{
    const y=421+i*35;
    return line(`M-210 ${y} Q552 ${y-68+rand(i+seed)*84} 1140 ${y-6} T2150 ${y-20}`,'#d2ab78',1+i%3,.13);
  });
  s+=disk(960,500,700,'url(#amber)',.23)+path(cover,'#1d211f','transform="translate(16 28)" opacity=".7"')+path(cover,'url(#cover)');
  if(open) {
    s+=path(left+' '+right,'url(#page)')+path(left+' '+right,'url(#paperFibre)')+
      line('M960 345V794','#5f4c3a',5,.48);
    s+=times(2,i=>{
      const dx=i*419;
      return group(path('M561 378 Q748 334 928 380 L928 726 Q739 672 519 724Z','none','stroke="#855539" stroke-width="2.8" opacity=".48"')+
        path('M571 391 Q748 350 918 391 L918 710 Q739 658 534 709Z','none','stroke="#bb8d55" stroke-width="1.8" opacity=".67"')+
        group(star8(39,'#a27748',2.3),'translate(728 527) rotate(22.5)',.65),
        `translate(${dx} 0) rotate(${i?5:0} ${540+dx} 365)`);
    });
  } else {
    s+=line(cover,'#d3ac67',6,.61)+group(star8(130,'#d2ad72',3)+star8(172,'#d2ad72',1.5),'translate(960 550) scale(1 .77)',.72)+
      path('M954 408h12v282h-12Z','#b59769','opacity=".3"');
  }
  s+=lamp(1550,668,t,1.28)+motes(t,14,[1150,68,695,600],'#f7c185',5);
  return oldCamera({x:variant%2?115:-90,y:20,z:1.14+.14*smooth(t/13),r:variant%2?2.4:-2.4},s);
}
function interior(t,c) {
  const {seed=9,variant=0,mode='dusk'}=c;
  const x=variant%2?1140:744;
  const window=pointingArch(x,847,522,659);
  const outside=outdoors(mode,seed,t);
  let s=outside+path(`M-400 -350H2420V1270H-400Z ${window}`,'url(#interior)','fill-rule="evenodd"');
  s+=path(`M-400 -350H2420V1270H-400Z ${window}`,'url(#masonry)','fill-rule="evenodd" opacity=".5"');
  s+=path(pointingArch(x,852,644,712)+' '+window,'url(#plaster)','fill-rule="evenodd"')+
    path(pointingArch(x,852,644,712)+' '+window,'url(#masonry)','fill-rule="evenodd"');
  s+=path(`M${x-256} 847H${x+260} L${x+580} 1230 H${x-630}Z`,mode==='night'?'#899bae':'#f9cf87','opacity=".15"');
  s+=motes(t,19,[x-380,410,820,695],'#e5d4a4',7);
  s+=lamp(x+(variant%2?-472:518),974,t,1.58);
  return camera(s,variant%2?69:-44,4,1.04+.10*smooth(t/20));
}

function threshold(t,c) {
  const {seed=9,variant=0,mode='night',opening=0}=c;
  const open=opening*smooth((t-.3)/2.65);
  const x=960,y=1045,w=525,h=823;
  const entry=pointingArch(x,y,w,h);
  const id=`opening-${seed}-${variant}-${opening}`;
  const frame=pointingArch(x,y,w+155,h+90)+' '+entry;
  let s=outdoors(mode,seed,t);
  s+=`<clipPath id="${id}"><path d="${entry}"/></clipPath><g clip-path="url(#${id})">`;
  s+=rect(620,170,720,917,'#192733')+disk(960,650,476,'url(#ice)',.54)+stars(35,t,.8,seed);
  for (const side of [-1,1]) {
    const doorX=side<0?x-w/2-open*w*.49:x+open*w*.49;
    s+=group(rect(0,110,w/2+1,1000,'url(#desk)')+
      times(8,i=>line(`M${i*w/16} 170v895`,'#281d1b',2.4,.62))+
      times(3,i=>rect(0,409+i*216,w/2+1,12,'#84624b'))+
      disk(side<0?w/2-37:37,705,10,'#c2995b'),`translate(${doorX} 0)`);
  }
  s+='</g>';
  s+=path(frame,'url(#plaster)','fill-rule="evenodd"')+path(frame,'url(#masonry)','fill-rule="evenodd"')+
    line(pointingArch(x,y,w+81,h+48),'#dbc39b',4,.63)+line(entry,'#262b2e',5,.83);
  s+=path(`M${x-open*168} 1044 H${x+open*168} L${x+467} 1240 H${x-467}Z`,'#b7d6d3',`opacity="${open*.31}"`);
  s+=motes(t,25,[420,320,1080,800],'#d8dac5',9);
  return camera(s,variant%2?120-8*Math.min(t,15):-30,50,1.055+.18*smooth(t/14));
}
function miraj(t,c) {
  const {seed=9,variant=0,opening=0}=c;
  const p=smooth((t-.2)/3.3)*opening;
  const x=960+(variant%2?75:-79);
  let s=sky('veil')+disk(x,553,650,'url(#ice)',.26+p*.29)+stars(87,t*.33,1.4,seed);
  s+=cloudBank(seed,'#a4a9b8',719,.15);
  for (let i=3;i>=0;i--) {
    const z=1+i*.24+0.018*Math.sin(t*.72+i);
    const arch=pointingArch(x,1110-i*23,520*z,650*z);
    s+=line(arch,i%2?'#c4d4cd':'#d7bd94',i===0?5:2,.64-i*.10);
  }
  const entry=pointingArch(x,1110,520,650);
  const edge=`M${x-260} 1110 V785 Q${x-260} 622.5 ${x} 460 Q${x+260} 622.5 ${x+260} 785 V1110Z`;
  s+=path(entry,'#192637',`opacity="${.69-p*.47}"`)+line(edge,'#e4cea7',4,.79);
  s+=line(`M${x} 477 V1110`,'#ddc998',2.4,.64-p*.49);
  s+=disk(x,799,180+85*p,'url(#ice)',p*.4)+motes(t,27,[295,285,1350,795],'#e4ddd1',6);
  s+=path('M-500 1120Q140 973 508 1053T1121 1107 Q1700 1010 2270 1130 V1430H-500Z','#252942','opacity=".76"');
  return camera(s,(variant%2?37:-26)*Math.cos(t*.15),-25,1.03+.18*smooth(t/13));
}
function sourceCard(s,t,labelText) {
  if (!labelText) return s;
  const a=reveal(t,.55,.48)*(1-.16*reveal(t,9,1.2));
  return s+group(rect(66,942,465,71,'#15242d','rx="3" opacity=".78"')+
    rect(66,942,3,71,'#ddbd82')+label(labelText,298,985,24,'#f4e4c5',{font:sans,space:2}), 'translate(0 0)',a);
}

function logoScene(t) {
  const s=sky('night')+disk(940,514,690,'url(#amber)',.18)+motes(t,28,[0,0,W,H],'#f1d4a5',5)+
    '<image href="logo.png" x="815" y="228" width="290" height="290" preserveAspectRatio="xMidYMid meet"/>'+
    label('LORE DROPPING',960,644,64,'#fff2d3',{space:10})+
    label('THE ISLAMIC CHRONICLES',960,728,30,'#edcc8c',{font:sans,space:5});
  return group(s,'translate(0 0)',reveal(t,0,.45));
}
const draws = {
  intro:t=>originalIntro(t),
  roll:t=>roll(t,false),
  complete:(t,c)=>roll(t,true,c.tickDelay,100),
  tease:t=>roll(t,true,-1,0),
  trail:(t,c)=>earth(t,c,'trail'),
  river:(t,c)=>earth(t,c,'river'),
  orchard:(t,c)=>earth(t,c,'orchard'),
  terrace:(t,c)=>earth(t,c,'terrace'),
  ridge:(t,c)=>earth(t,c,'ridge'),
  village,
  book:(t,c)=>folio(t,c,true),
  cover:(t,c)=>folio(t,c,false),
  interior,
  threshold,
  miraj,
  logo:logoScene
};
function renderAt(t) {
  const index=Math.max(0,timeline.findLastIndex(shot=>shot.at<=t));
  const shot=timeline[index];
  const local=t-shot.at;
  const make=(cue,age)=>sourceCard(draws[cue.kind](age,cue),age,cue.title);
  let s=make(shot,local);
  if (index && local<.31) {
    const previous=timeline[index-1];
    s=make(previous,t-previous.at)+group(s,'translate(0 0)',smooth(local/.31));
  }
  s+=rect(0,0,W,H,'url(#filmPaper)','opacity=".46"');
  s+=rect(0,0,W,H,'url(#vignette)','opacity=".39"');
  s+=rect(0,0,W,H,'#090e19',`opacity="${reveal(t,episodeDuration-.65,.65)}"`);
  document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${extraDefs}${s}</svg>`;
  return true;
}

