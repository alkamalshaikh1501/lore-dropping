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
const hindi = 'Preview Hindi, Noto Sans Devanagari, sans-serif';
const label = (s, x, y, size, fill, opt = {}) => `<text x="${x}" y="${y}" text-anchor="middle" fill="${fill}" font-family="${opt.font || serif}" font-weight="${opt.weight || 600}" font-size="${size}" letter-spacing="${opt.space ?? 0}" opacity="${opt.alpha ?? 1}">${s}</text>`;
const camera = (s, x, y, zoom) => group(s, `translate(960 540) scale(${zoom}) translate(${-960-x} ${-540-y})`);
const reveal = (t, start, span = 1) => smooth((t - start) / span);
function linear(id, stops) {
  return `<linearGradient id="${id}" x2="0" y2="1" gradientUnits="objectBoundingBox">${stops.map(([at,c]) => `<stop offset="${at}" stop-color="${c}"/>`).join('')}</linearGradient>`;
}
function radial(id, color, cold = color) {
  return `<radialGradient id="${id}"><stop offset="0" stop-color="${color}"/><stop offset=".43" stop-color="${cold}" stop-opacity=".5"/><stop offset="1" stop-color="${cold}" stop-opacity="0"/></radialGradient>`;
}
const defs = `<defs>${linear('night',[[0,'#090b1e'],[.6,'#12162e'],[1,'#102937']])}${linear('dusk',[[0,'#15172e'],[.42,'#493847'],[.69,'#9b5e47'],[1,'#dca06a']])}${linear('blue',[[0,'#050b17'],[.65,'#172f42'],[1,'#424c54']])}${linear('paper',[[0,'#f4d9a2'],[.62,'#b9804d'],[1,'#815137']])}${linear('robe',[[0,'#ffffff'],[.53,'#fffffb'],[1,'#d4dce2']])}${linear('stone',[[0,'#4d535f'],[.45,'#272e41'],[1,'#0b1421']])}${linear('ground',[[0,'#6a5351'],[.28,'#302935'],[1,'#110f1c']])}${radial('amber','#ffe4ad','#f9a35c')}${radial('violet','#593b8e')}${radial('teal','#276771')}${radial('ice','#c7e6ee','#6f9abc')}<radialGradient id="vignette"><stop offset=".35" stop-color="#01030d" stop-opacity="0"/><stop offset="1" stop-color="#01030d" stop-opacity=".72"/></radialGradient><pattern id="stoneHatch" width="74" height="43" patternUnits="userSpaceOnUse"><path d="M0 42H74 M38 0V42" fill="none" stroke="#e9c5a4" opacity=".12"/></pattern><filter id="soft"><feGaussianBlur stdDeviation="13"/></filter></defs>`;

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
  const index = ending ? lerp(1,1.38,smooth((t-9)/3)) : lerp(22,1,1-(1-clamp(t/9))**3);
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
    row += check(1327,y-24,i===0?1:i===1&&ending?reveal(t,6.1,.7):0);
    return group(row,'translate(0 0)',.18+.82*emphasis);
  });
  return camera(list,10*Math.sin(t/2),0,1+.04*reveal(t,7,4));
}
function ridge(y, height, seed, fill, shift) {
  const points = times(36, i => {
    const x=-630+105*i+shift;
    const yr=y-height*(.29+.38*Math.sin(i*.36+seed)+.18*Math.sin(i*1.1+seed)+.12*rand(i+seed));
    return `L${x},${yr} `;
  });
  return `<path d="M-1500,1500 ${points} L3400,1500Z" fill="${fill}"/>`;
}
function groundTexture(t, y, color) {
  return times(26, i => {
    const x=rand(i+320)*2300-180-t*(3+rand(i+350)*3);
    const cy=y+rand(i+442)*260;
    const w=14+rand(i+49)*100;
    return `<path d="M${x},${cy} q${w*.55},-${4+rand(i+10)*8} ${w},-4" fill="none" stroke="${color}" stroke-width="${.7+rand(i+33)*2.8}" opacity=".36"/>`;
  });
}
function canyon(t, tracking = false) {
  const pan = (tracking ? 8 : 4) * t;
  let s=sky(tracking?'blue':'dusk');
  s+=disk(1380-pan*.22,495,525,tracking?'url(#ice)':'url(#amber)',.84);
  s+=ridge(700,350,6,tracking?'#36465a':'#815c62',-pan*.46);
  s+=ridge(830,331,14,tracking?'#25354a':'#523d50',-pan*.95);
  s+=ridge(905,300,27,tracking?'#1b283c':'#3a2d40',-pan*1.5);
  s+=`<path d="M-300 873 Q 420 842 760 882 T2220 860 V1400 H-300Z" fill="url(#ground)"/>`;
  s+=groundTexture(t,880,tracking?'#789193':'#986f62');
  s+=group(ridge(1028,199,32,'#14121f',-pan*2.8),'translate(0 57)');
  return s + motes(t,47,[0,377,W,650],tracking?'#cbe3e5':'#fbc896',17);
}
function robedWalk(x,y,t,s) {
  const stride = t*4.65;
  const a = Math.sin(stride);
  const b = Math.cos(stride);
  const bob = 3.7 * (1-Math.cos(2*stride));
  function leg(phase, tint) {
    const foot=26*Math.sin(phase), lift=11*Math.max(0,Math.cos(phase));
    return `<path d="M-12,-67 Q${foot*.32},-41 ${foot-9},${-13-lift} q8,5 22,4 l3,8 -29,0 q-9,-19 -8,-48Z" fill="${tint}"/>`;
  }
  const body = `<path d="M-20,-179 Q-37,-161 -32,-130 L-39,-84 Q-39,-60 -65,-34 Q-30,-22 -10,-30 Q15,-24 38,-31 Q18,-57 28,-88 L27,-133 Q28,-160 12,-174Z" fill="url(#robe)"/>
    <path d="M-22,-168 Q-43,-145 -33,-112 Q-31,-97 -38,-61 Q-45,-46 ${-65+8*a},-34 Q-49,-39 -28,-36 Q-5,-71 -11,-106 Q-17,-137 -12,-159Z" fill="#c9d5dc" opacity=".77"/>
    <path d="M11,-140 Q28,-115 20,-86 Q15,-62 29,-38 M-9,-78 Q-7,-50 -19,-37" fill="none" stroke="#c0cbd1" stroke-width="2.5" opacity=".58"/>
    <path d="M-24,-176 Q-34,-185 -29,-204 Q-24,-224 -4,-226 Q18,-224 23,-207 Q26,-200 23,-190 Q24,-181 14,-174 Q2,-169 -12,-170Z" fill="#fffffc"/>
    <path d="M-25,-193 Q-26,-174 -15,-163 Q7,-154 21,-170 Q-8,-159 -25,-193Z" fill="#d6e0e3"/>`;
  const arm = `<path d="M7,-150 Q17,-156 22,-146 L${22+a*11},-110 Q${22+b*10},-102 ${16+a*13},-83 Q9,-77 4,-86 Q2,-92 7,-104 L1,-134 Q-2,-144 7,-150Z" fill="#f6f9f9"/>`;
  const shadow = `<ellipse cx="${x-17}" cy="${y+5}" rx="${67*s}" ry="${12*s}" fill="#080a14" opacity=".55" filter="url(#soft)"/>`;
  return shadow + group(leg(stride+Math.PI,'#b7c7cc') + leg(stride,'#eff6f7') + body + arm, `translate(${x} ${y-bob*s}) scale(${s})`);
}
function quoteTag(t, words, source, y = 926, x = 960) {
  const alpha = reveal(t,1.2,1.0);
  return group(label(words,x,y,54,'#fff1d2',{font:hindi,space:0}) + label(source,x,y+57,28,'#dbbb88',{font:hindi,space:0}),'translate(0 0)',alpha);
}
function establish(t) {
  const s = canyon(t);
  const p=smooth(t/14);
  return camera(s,lerp(40,-92,p),lerp(-12,39,p),lerp(1,1.15,p)) + quoteTag(t,'इदरीस अलैहिस्सलाम','द इस्लामिक क्रॉनिकल्स',879);
}
function bookShot(t) {
  const open = reveal(t,.6,4.4);
  const roll = reveal(t,10,4.0);
  const leaf = (sign) => group(`<path d="M0 10 Q235 -72 444 -12 L459 283 Q205 238 0 306Z" fill="#171b25" stroke="#c9a874" stroke-width="4"/>
    <path d="M14 15 Q232 -54 425 1 L440 267 Q221 221 14 290Z" fill="url(#paper)"/>
    <path d="M37 26 Q234 -33 401 12 L415 245 Q210 210 37 270Z" fill="none" stroke="#61432d" stroke-width="3"/>
    <path d="M51 41 Q239 -10 388 26 L398 226 Q225 201 53 250Z" fill="none" stroke="#f2d7a2" stroke-width="2"/>
    ${times(7,i=>`<path d="M${76+i*5} ${78+i*25} Q230 ${43+i*25} ${362-i*7} ${63+i*25}" fill="none" stroke="#6d482e" stroke-width="2" opacity=".49"/>`)}
    `,`scale(${sign*open} 1)`);
  let s = sky('night') + disk(966,522,730,'url(#amber)',.49)+geometry(960,504,t*.36,.56);
  s+=group(leaf(1)+leaf(-1)+`<path d="M0,10 V306" stroke="#e5bf81" stroke-width="3"/>`,`translate(960 ${353-25*roll}) skewX(${-9+8*open}) rotate(${-4+4*roll}) scale(${1+.12*roll})`);
  s+=motes(t,55,[0,0,W,H],'#fce1a4',8);
  return s + quoteTag(t+(-4),'वह बड़े सच्चे इंसान और एक नबी थे','सूरह मरयम १९:५६',853);
}
function walkShot(t) {
  let s = canyon(t,true);
  const y=930+4*Math.sin(t*.25);
  const x=lerp(465,1510,smooth(t/16));
  s+=robedWalk(x,y,t,1.39);
  s+=ridge(1080,160,49,'#101321',-t*25);
  return camera(s,lerp(-190,333,t/16),-6,1.12) + quoteTag(t,'सच्चाई और सब्र','सूरह मरयम १९:५६  ·  सूरह अल-अंबिया २१:८५',173);
}
function openingPath(x,y,w,h) {
  return `M${x-w/2},${y} V${y-h*.49} Q${x-w/2},${y-h*.81} ${x},${y-h} Q${x+w/2},${y-h*.81} ${x+w/2},${y-h*.49} V${y}Z`;
}
function arch(x,y,w,h,opacity) {
  const outer=openingPath(x,y,w+138,h+67);
  const inner=openingPath(x,y+2,w,h);
  return group(`<path d="${outer} ${inner}" fill="url(#stone)" fill-rule="evenodd"/><path d="${outer} ${inner}" fill="url(#stoneHatch)" fill-rule="evenodd"/><path d="${openingPath(x,y,w+20,h+11)}" fill="none" stroke="#c8a879" stroke-width="4" opacity=".66"/>`,'translate(0 0)',opacity);
}
function gates(t) {
  const p=clamp(t/20), final=reveal(t,11,7);
  let s=sky('blue') + disk(960,504,710,'url(#ice)',.7) + disk(960,650,560,'url(#amber)',final*.5);
  s+=`<path d="M925 612 H995 L2260 1280 H-340Z" fill="url(#ground)"/><path d="M932 612 L248 1300 M988 612 L1660 1300" opacity=".45" stroke="#ac9790" stroke-width="4"/>`;
  for(let i=5;i>=0;i--){
    const distance=i+1.0-3.35*p;
    if(distance<-.12) continue;
    const a=smooth((distance+.12)/.65);
    const zoom=1/(.27+distance*.44);
    const base=657+zoom*87;
    s+=arch(960,base,390*zoom,476*zoom,a);
    s+=disk(960-244*zoom,base-138*zoom,101*zoom,'url(#amber)',a*.65)+disk(960+244*zoom,base-138*zoom,101*zoom,'url(#amber)',a*.65);
  }
  const d=smooth((t-12)/5.5), opening=openingPath(960,870,507,702);
  s+=`<clipPath id="gate-mask"><path d="${opening}"/></clipPath><g opacity="${final}" clip-path="url(#gate-mask)">${rect(707,128,506,745,'#ceb49e')}${disk(960,521,470,'url(#amber)',.94)}${rect(707-d*250,133,253,740,'#263043')}${rect(960+d*250,133,254,740,'#263043')}<path d="M${959-d*250} 145 V875 M${961+d*250} 145 V875" stroke="#d3b18b" stroke-width="6" opacity=".8"/></g>`;
  s+=arch(960,870,507,702,final);
  s+=motes(t,76,[0,200,W,840],'#dfded5',11);
  return s+quoteTag(t-13,'मेराज की रात  ·  चौथा आसमान','सहीह अल-बुख़ारी ३८८७');
}
function crest(t) {
  let s=sky('night')+disk(960,514,620,'url(#ice)',.75)+disk(960,548,430,'url(#amber)',.60);
  s+=geometry(960,498,t,.89);
  s+=motes(t,55,[0,0,W,H],'#e9d6b6',14);
  s+=camera(arch(960,880,435,674,.92),0,0,lerp(.85,1.16,smooth(t/14)));
  s+=`<path d="M765 798 Q960 761 1155 798" fill="none" stroke="#e3caa3" stroke-width="2" opacity=".61"/>`;
  return s+quoteTag(t,'एक बुलंद मक़ाम','सूरह मरयम १९:५७',900);
}
function end(t) {
  return branding(t*.5)+label('LORE DROPPING',960,550,78,'#f6e4bc',{space:9,alpha:reveal(t,.05,.65)})+label('THE ISLAMIC CHRONICLES',960,630,34,'#d6b378',{font:sans,space:7,alpha:reveal(t,.25,.66)});
}
const shots = [[0,title],[9,t=>roll(t,false)],[22,establish],[36,bookShot],[53,walkShot],[69,gates],[89,crest],[103,t=>roll(t,true)],[117,end]];
function renderAt(t) {
  let i=shots.findLastIndex(([begin])=>begin<=t);
  if(i<0)i=0;
  const [begin, draw]=shots[i];
  const local=t-begin;
  let s=draw(local);
  if(i>0 && local<.75){
    const [previousStart,previous]=shots[i-1];
    s=previous(t-previousStart)+group(s,'translate(0 0)',smooth(local/.75));
  }
  s+=rect(0,0,W,H,'url(#vignette)');
  const fade=Math.max(1-reveal(t,0,.71),reveal(t,119.03,.97));
  if(fade>0)s+=rect(0,0,W,H,'#050713',`opacity="${fade}"`);
  document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${s}</svg>`;
  return true;
}
