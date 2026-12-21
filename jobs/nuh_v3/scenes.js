const W=1920,H=1080,DUR=1268.84;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const sm=x=>{x=cl(x);return x*x*(3-2*x)};
const eo=x=>{x=cl(x);return 1-Math.pow(1-x,3)};
const rnd=n=>{let s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const F="font-family:'DejaVu Serif','Noto Serif',Georgia,serif";
const DEFS=`<defs>
<radialGradient id="gold" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff2c4" stop-opacity=".95"/><stop offset=".35" stop-color="#ffcf6a" stop-opacity=".45"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
<radialGradient id="teal" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fd6c6" stop-opacity=".5"/><stop offset="1" stop-color="#3fd6c6" stop-opacity="0"/></radialGradient>
<radialGradient id="vio" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#7a4cff" stop-opacity=".55"/><stop offset="1" stop-color="#7a4cff" stop-opacity="0"/></radialGradient>
<linearGradient id="space" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02030c"/><stop offset=".6" stop-color="#07102a"/><stop offset="1" stop-color="#1a1740"/></linearGradient>
<linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2a5e"/><stop offset=".45" stop-color="#c2587a"/><stop offset=".75" stop-color="#ffb26b"/><stop offset="1" stop-color="#ffe3a0"/></linearGradient>
<linearGradient id="gold2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6f8f"/><stop offset=".5" stop-color="#f7c978"/><stop offset="1" stop-color="#fff1c8"/></linearGradient>
<linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b8" stop-opacity=".55"/><stop offset="1" stop-color="#fff0b8" stop-opacity="0"/></linearGradient>
<radialGradient id="earth" cx="38%" cy="34%" r="75%"><stop offset="0" stop-color="#7fd0ff"/><stop offset=".45" stop-color="#1f6fb8"/><stop offset=".8" stop-color="#0a2a5e"/><stop offset="1" stop-color="#030a1e"/></radialGradient>
<radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
<linearGradient id="dawn2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1233"/><stop offset=".55" stop-color="#3a2f6e"/><stop offset="1" stop-color="#e6a35a"/></linearGradient><linearGradient id="teal2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#021218"/><stop offset=".6" stop-color="#0a3340"/><stop offset="1" stop-color="#14505e"/></linearGradient><linearGradient id="flame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff3b0a"/><stop offset=".6" stop-color="#ff9a1a"/><stop offset="1" stop-color="#ffe27a"/></linearGradient><radialGradient id="redg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff4a1a" stop-opacity=".7"/><stop offset="1" stop-color="#ff4a1a" stop-opacity="0"/></radialGradient><linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02030c"/><stop offset="1" stop-color="#0d1438"/></linearGradient><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1236"/><stop offset=".55" stop-color="#b24a6e"/><stop offset="1" stop-color="#ff9a5a"/></linearGradient><linearGradient id="fire" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140403"/><stop offset=".6" stop-color="#5a1208"/><stop offset="1" stop-color="#c2410c"/></linearGradient><linearGradient id="dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04040a"/><stop offset="1" stop-color="#17121f"/></linearGradient><filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter><filter id="blur20"><feGaussianBlur stdDeviation="20"/></filter>
<filter id="cloud" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.6 -.5"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .07 0"/></filter>
<linearGradient id="wray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
const star8=(r,col,sw)=>`<g fill="none" stroke="${col}" stroke-width="${sw}"><rect x="${-r}" y="${-r}" width="${2*r}" height="${2*r}"/><rect x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" transform="rotate(45)"/><circle r="${r*1.08}"/><circle r="${r*.62}"/></g>`;
const rosette=(x,y,r,rot,a)=>`<g transform="translate(${x},${y}) rotate(${rot})" opacity="${a}">${star8(r,'#ffd98a',3)}${star8(r*.62,'#ffd98a',2)}${star8(r*1.35,'#ffd98a',1.5)}</g>`;
const stars=(n,t,sp,seed=0)=>[...Array(n)].map((_,i)=>{let x=rnd(i+seed)*2400-240,y=rnd(i+seed+7)*1400-160,r=.7+rnd(i+seed+3)*2.1;return `<circle cx="${x+t*sp*(.3+rnd(i)*.7)}" cy="${y}" r="${r}" fill="#fff" opacity="${(.3+.6*rnd(i+5))*(.6+.4*Math.sin(t*2+i))}"/>`}).join('');
const rays=(cx,cy,n,len,t,spread,op)=>[...Array(n)].map((_,i)=>{let a=-Math.PI/2+(i/(n-1)-.5)*spread+Math.sin(t*.4+i)*.03,w=.03+rnd(i)*.05;return `<polygon points="${cx},${cy} ${cx+Math.cos(a-w)*len},${cy+Math.sin(a-w)*len} ${cx+Math.cos(a+w)*len},${cy+Math.sin(a+w)*len}" fill="url(#ray)" opacity="${op*(.5+.5*rnd(i+9))}" transform="rotate(0)"/>`}).join('');
const dune=(y,amp,col,off,seed,t=0,sp=0)=>{let d=`M-300,1400 L-300,${y}`;for(let x=-300;x<=2300;x+=50)d+=` L${x},${y-Math.sin((x+off+t*sp)*.0035+seed)*amp-Math.sin((x+off)*.009+seed*2)*amp*.4}`;return `<path d="${d} L2300,1400Z" fill="${col}"/>`};
const mount=(y,h,col,seed,off=0)=>{let d=`M-300,1400 L-300,${y}`;for(let x=-300;x<=2300;x+=60)d+=` L${x},${y-(rnd(Math.floor((x+off)/60)+seed)*.7+.3)*h*(.6+.4*Math.sin((x+off)*.002+seed))}`;return `<path d="${d} L2300,1400Z" fill="${col}"/>`};
const tree=(x,y,s,col,t,seed)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-10" y="-110" width="20" height="130" fill="#2b1d12"/><g transform="rotate(${Math.sin(t*.8+seed)*1.2})"><circle cx="0" cy="-170" r="90" fill="${col}"/><circle cx="-60" cy="-130" r="62" fill="${col}"/><circle cx="62" cy="-135" r="66" fill="${col}"/><circle cx="-20" cy="-215" r="60" fill="#fff" opacity=".07"/></g></g>`;
const orbs=(n,t,x0,x1,y0,y1,col,sc=1)=>[...Array(n)].map((_,i)=>{let x=x0+rnd(i)*(x1-x0)+Math.sin(t*.6+i)*30,y=y1-((t*(14+rnd(i+2)*22)+rnd(i+4)*(y1-y0))%(y1-y0)),r=(3+rnd(i+6)*7)*sc;return `<circle cx="${x}" cy="${y}" r="${r*4}" fill="url(#gold)" opacity=".5"/><circle cx="${x}" cy="${y}" r="${r*.7}" fill="${col}"/>`}).join('');
const cap=(t,t0,t1,lines,y,sz,col)=>{let a=eo((t-t0)/.8)*(1-sm((t-t1+.6)/.6));if(a<=0)return'';return lines.map((s,i)=>`<text x="960" y="${y+i*sz*1.25}" font-size="${sz}" text-anchor="middle" fill="${col}" opacity="${a}" style="${F};letter-spacing:2px;paint-order:stroke;stroke:#000;stroke-opacity:.45;stroke-width:6">${s}</text>`).join('')};
const cam=(c,inner)=>`<g transform="translate(960,540) rotate(${c.r||0}) scale(${c.z||1}) translate(${-960-(c.x||0)},${-540-(c.y||0)})">${inner}</g>`;

// Scene A: deep space, light, rosette (0-5.6)
function sA(t){const p=t/5.6,c={x:0,y:0,z:1+.28*sm(p),r:-1.5+3*p};
 let s=`<rect x="-600" y="-400" width="3200" height="2000" fill="url(#space)"/>`;
 s+=`<ellipse cx="500" cy="380" rx="780" ry="360" fill="url(#vio)" transform="rotate(-18 500 380)" opacity=".8"/><ellipse cx="1500" cy="700" rx="760" ry="340" fill="url(#teal)" transform="rotate(14 1500 700)" opacity=".8"/><ellipse cx="1000" cy="480" rx="900" ry="440" fill="url(#gold)" opacity=".35"/>`;
 s+=stars(160,t,-6,0)+`<g transform="translate(${-t*8},0)">${stars(70,t,-14,40)}</g>`;
 s+=rays(960,-120,15,1700,t,1.7,.55);
 s+=rosette(960,520,150+40*sm(p),t*6,.55)+rosette(960,520,330,-t*3,.28)+`<circle cx="960" cy="520" r="${200+20*Math.sin(t*2)}" fill="url(#gold)" opacity=".55"/>`;
 s+=orbs(34,t,100,1800,100,1000,'#fff3c8',1);
 return cam(c,s)}

// Scene B: Earth then dive to desert (5.4-11.2)
function sB(t){const p=t/5.8,dive=sm((p-.42)/.3);
 // phase 1 earth in space, phase 2 dawn desert
 let out='';
 if(dive<1){let z=1+2.6*sm(p/.7),cy=620-0*p;let s=`<rect x="-600" y="-400" width="3200" height="2000" fill="url(#space)"/>`+stars(120,t,-5,3)+`<ellipse cx="960" cy="560" rx="900" ry="500" fill="url(#gold)" opacity="${.3*(1-dive)}"/>`;
  s+=`<g transform="translate(960,640) scale(${1+.7*sm(p/.7)})"><circle r="360" fill="url(#earth)"/><g clip-path="url(#ec)"><g filter="url(#cloud)" opacity=".5"><rect x="-600" y="-420" width="1200" height="840" fill="#fff" transform="translate(${-t*14},0)"/></g></g><circle r="360" fill="none" stroke="#9fd8ff" stroke-width="4" opacity=".5"/><circle r="372" fill="none" stroke="#6fb8ff" stroke-width="16" opacity=".18" filter="url(#blur8)"/></g>`;
  s=s.replace('<g clip-path="url(#ec)">','<clipPath id="ec"><circle r="360"/></clipPath><g clip-path="url(#ec)">');
  out+=`<g opacity="${1-dive}">${cam({z:1,x:0,y:0,r:0},s)}</g>`}
 if(dive>0){let q=sm((p-.4)/.6),c={x:-110+q*220,y:40-q*30,z:1.25-.2*q,r:0.8};
  let s=`<rect x="-600" y="-400" width="3200" height="2000" fill="url(#dawn)"/>`+stars(40,t,-3,9).replace(/opacity="/g,'opacity="0.25');
  s+=`<circle cx="1180" cy="700" r="${230+10*Math.sin(t*2)}" fill="url(#gold)" opacity=".95"/><circle cx="1180" cy="700" r="70" fill="#fff6d6"/>`+rays(1180,720,16,1700,t,2.6,.5);
  s+=mount(720,300,'#6c4a6e',3,-40+q*60)+mount(780,240,'#4d3358',8,70+q*120);
  s+=dune(840,70,'#c98f58',0,1,t,5)+dune(900,90,'#a9703f',200,4,t,9)+dune(980,110,'#7a4a2a',420,7,t,14);
  s+=`<g opacity=".55">${[...Array(60)].map((_,i)=>`<circle cx="${(rnd(i)*2200+t*(40+rnd(i)*40))%2300-150}" cy="${600+rnd(i+2)*420}" r="${1+rnd(i+4)*2.4}" fill="#ffe9b0" opacity="${.3+.5*rnd(i+8)}"/>`).join('')}</g>`;
  s+=dune(1060,130,'#2a160d',700,11,t,22);
  out+=`<g opacity="${dive}">${cam(c,s)}</g>`}
 return out}

const FS="font-family:'DejaVu Sans','Noto Sans',Arial,sans-serif";
function capW(t,t0,t1,text,hi,y=965,sz=54){
 if(t<t0||t>t1+.5)return'';
 const fo=1-sm((t-t1)/.4),ws=text.split(' '),wid=w=>(w.length+1)*sz*.6;
 let lines=[],cur=[],cw=0;ws.forEach((w,i)=>{if(cw+wid(w)>1560&&cur.length){lines.push(cur);cur=[];cw=0}cur.push([w,i]);cw+=wid(w)});lines.push(cur);
 let out='';lines.forEach((ln,li)=>{const tot=ln.reduce((a,x)=>a+wid(x[0]),0)-sz*.6,yy=y-(lines.length-1-li)*sz*1.35;
  out+=`<rect x="${960-tot/2-34}" y="${yy-sz*.95}" width="${tot+68}" height="${sz*1.38}" rx="22" fill="#000" opacity="${.42*fo*cl((t-t0)/.25)}"/>`;
  out+=`<text x="960" y="${yy}" font-size="${sz}" text-anchor="middle" style="${FS};font-weight:800;white-space:pre;paint-order:stroke;stroke:#000;stroke-width:7;stroke-opacity:.55">`+ln.map(([w,i],k)=>{const al=eo((t-(t0+i*.13))/.22)*fo;return `<tspan fill="${hi.includes(w)?'#ffd24a':'#ffffff'}" fill-opacity="${al}" stroke-opacity="${.55*al}">${w}${k<ln.length-1?' ':''}</tspan>`}).join('')+`</text>`});
 return out}
function ttl(t,t0,t1,text,y,sz,col,ls=8,fam=F){if(t<t0||t>t1+.6)return'';const a=eo((t-t0)/.9)*(1-sm((t-t1)/.5));
 return `<text x="960" y="${y}" font-size="${sz}" text-anchor="middle" fill="${col}" opacity="${a}" transform="translate(960 ${y}) scale(${.94+.06*a}) translate(-960 ${-y})" style="${fam};letter-spacing:${ls}px;font-weight:700;paint-order:stroke;stroke:#000;stroke-opacity:.5;stroke-width:8">${text}</text>`}
function s0(t){let s=sA(t*5.6/9);
 s+=`<g opacity="${eo((t-3.6)/1.2)}">${rosette(960,470,170,t*8,.6)}</g>`+ttl(t,4.4,99,'THE ISLAMIC CHRONICLES',500,92,'#ffe0a0',10)+ttl(t,5.6,99,'A LORE DROPPING SERIES',590,34,'#ffffff',9,FS);
 return s}
const NAMES=['ADAM','IDRIS','NUH','HUD','SALIH','IBRAHIM','LUT','ISMAIL','ISHAQ','YAQUB','YUSUF','AYYUB',"SHU'AYB",'MUSA','HARUN','DHUL-KIFL','DAWUD','SULAYMAN','ILYAS','AL-YASA','YUNUS','ZAKARIYYA','YAHYA','ISA','MUHAMMAD'];
function sList(t){const sc=cl(t/11.6),idx=24*(1-eo(sc)),zt=cl((t-11.6)/6.4),Z=1+1.55*sm(zt);
 let s=`<rect x="-900" y="-700" width="3800" height="2600" fill="url(#space)"/><ellipse cx="520" cy="300" rx="800" ry="380" fill="url(#vio)" opacity=".8"/><ellipse cx="1500" cy="800" rx="760" ry="340" fill="url(#teal)" opacity=".8"/>`;
 const so=(idx*70)%1400;s+=`<g transform="translate(0,${so})">${stars(150,t,0,0)}</g><g transform="translate(0,${so-1400})">${stars(150,t,0,0)}</g><g transform="translate(0,${(so*1.8)%1400})">${stars(60,t,0,50)}</g>`;
 s+=rosette(960,540,430,t*3,.22)+rosette(960,540,660,-t*2,.12)+rays(960,-120,12,1900,t,1.8,.32);
 s+=`<rect x="500" y="-600" width="3" height="2600" fill="#ffd98a" opacity=".3"/><rect x="1417" y="-600" width="3" height="2600" fill="#ffd98a" opacity=".3"/>`;
 s+=`<circle cx="960" cy="540" r="${300+120*sm(zt)}" fill="url(#gold)" opacity="${.25+.75*sm(zt)}"/>`;
 for(let i=0;i<25;i++){const d=i-idx;if(Math.abs(d)>5.6)continue;const y=540+d*175,far=cl(Math.abs(d)/4.2),isA=i===0,fadeO=isA?1:1-sm((t-11.6)/2.2);
  const op=(1-far*.82)*fadeO;if(op<.02)continue;const sz=82*(1-.22*far)*(isA?1+.55*sm(zt):1),nm=NAMES[i],w=nm.length*sz*.64;
  s+=`<g opacity="${op}" ${Math.abs(d)>2.6?'filter="url(#blur8)"':''}>`+
   `<text x="${960-w/2-110}" y="${y+10}" font-size="30" fill="#ffd98a" text-anchor="end" opacity=".8" style="${FS};letter-spacing:3px">${String(i+1).padStart(2,'0')}</text>`+
   `<rect x="560" y="${y-sz*.5}" width="${Math.max(0,960-w/2-120-560)}" height="2" fill="#ffd98a" opacity=".7"/><rect x="${960+w/2+60}" y="${y-sz*.5}" width="${Math.max(0,1360-(960+w/2+60))}" height="2" fill="#ffd98a" opacity=".7"/>`+
   `<text x="960" y="${y+sz*.3}" font-size="${sz}" text-anchor="middle" fill="${isA?'#fff6d6':'#f3e6c4'}" style="${F};letter-spacing:${isA?10:6}px;font-weight:700;paint-order:stroke;stroke:#000;stroke-opacity:.5;stroke-width:6">${nm}${i<24?`<tspan font-size="${sz*.34}" dx="14" fill="#ffd98a">(AS)</tspan>`:''}</text></g>`}
 s+=orbs(30,t,300,1600,100,1000,'#fff3c8',.9);
 let r=-3+2.2*Math.sin(t*.35)*(1-sm(zt))+1.5*sm(zt),cx=-60*Math.sin(t*.28)*(1-sm(zt));
 let o=cam({z:Z,x:cx,y:0,r},s);
 const fl=sm((t-18.4)/1.5);if(fl>0)o+=`<rect width="1920" height="1080" fill="#fff4d0" opacity="${fl}"/>`;
 return o}
function sHall(t){const p=cl(t/10);
 let s=`<rect x="-600" y="-400" width="3200" height="2000" fill="url(#dawn2)"/>`;
 s+=`<circle cx="960" cy="520" r="${250+90*p}" fill="url(#gold)" opacity=".95"/><circle cx="960" cy="520" r="90" fill="#fff8e0"/>`+rays(960,540,22,1900,t,3.0,.45);
 for(let k=11;k>=0;k--){const z=(((k-p*3.4)%12)+12)%12,sc=1.9/(.32+z*.34),dark=cl(1-z/11),col=`rgb(${10+14*(1-dark)|0},${16+22*(1-dark)|0},${44+30*(1-dark)|0})`,fadeIn=cl(z/1.2)*cl((11.8-z)/2.5);
  s+=`<g transform="translate(960,560) scale(${sc})" opacity="${fadeIn}"><path fill-rule="evenodd" fill="${col}" d="M-7000,-5000 H7000 V3000 H-7000Z M-280,400 L-280,-100 Q-280,-330 0,-470 Q280,-330 280,-100 L280,400Z"/><path d="M-280,400 L-280,-100 Q-280,-330 0,-470 Q280,-330 280,-100 L280,400" fill="none" stroke="#ffcf6a" stroke-width="${4/sc}" opacity="${.35+.5*dark}"/></g>`}
 s+=`<rect x="-300" y="940" width="2600" height="400" fill="#0a0f2a" opacity=".55"/><ellipse cx="960" cy="960" rx="520" ry="60" fill="url(#gold)" opacity=".5"/>`;
 s+=orbs(46,t,200,1700,120,1000,'#fff3c8',1.2);
 s+=`<g opacity="${eo((t-QT)/1.2)}"><text x="960" y="470" font-size="${300+14*Math.sin(t*2)}" text-anchor="middle" fill="#fff6d6" style="${F};font-weight:700" filter="url(#blur8)" opacity=".6">?</text><text x="960" y="470" font-size="${300+14*Math.sin(t*2)}" text-anchor="middle" fill="#ffe7a0" style="${F};font-weight:700;paint-order:stroke;stroke:#a86a1a;stroke-width:6">?</text></g>`;
 return cam({z:1+.05*p,x:60*Math.sin(t*.5),y:-20*Math.sin(t*.4),r:.9*Math.sin(t*.3)},s)}
function book(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})"><circle r="260" cy="-40" fill="url(#gold)" opacity=".55"/><path d="M0,-40 Q-110,-70 -230,-40 L-230,150 Q-110,120 0,150Z" fill="#0f3d4a" stroke="#ffd98a" stroke-width="5"/><path d="M0,-40 Q110,-70 230,-40 L230,150 Q110,120 0,150Z" fill="#14505e" stroke="#ffd98a" stroke-width="5"/>`;
 for(const sx of[-1,1])for(let i=0;i<6;i++)g+=`<path d="M${sx*22},${-8+i*22} Q${sx*110},${-34+i*22} ${sx*205},${-8+i*22}" stroke="#ffd98a" stroke-width="3" fill="none" opacity=".55"/>`;
 return g+`<g transform="translate(0,-150)">${star8(52,'#ffe3a0',3)}</g></g>`}
function scroll(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="250" fill="url(#gold)" opacity=".5"/><rect x="-120" y="-150" width="240" height="300" fill="#e9d3a0"/><ellipse cx="0" cy="-150" rx="130" ry="22" fill="#c9a863"/><ellipse cx="0" cy="150" rx="130" ry="22" fill="#c9a863"/>`+[...Array(8)].map((_,i)=>`<rect x="${-90+(i%3)*8}" y="${-110+i*30}" width="${150-(i%4)*20}" height="6" rx="3" fill="#6b4a1e" opacity=".7"/>`).join('')+`</g>`}
function lamp(x,y,s,t){const f=1+.08*Math.sin(t*9);return `<g transform="translate(${x},${y}) scale(${s})"><circle r="270" cy="-20" fill="url(#gold)" opacity=".6"/><path d="M-40,-190 Q0,-230 40,-190" fill="none" stroke="#ffd98a" stroke-width="6"/><path d="M-70,-150 H70 L50,-120 H-50Z" fill="#b9892f"/><path d="M-50,-120 H50 L85,100 H-85Z" fill="#7fd8d0" opacity=".38" stroke="#ffd98a" stroke-width="5"/><ellipse cx="0" cy="-20" rx="${22*f}" ry="${54*f}" fill="#fff0b0"/><ellipse cx="0" cy="-20" rx="${12*f}" ry="${34*f}" fill="#fff"/><path d="M-95,100 H95 L80,135 H-80Z" fill="#b9892f"/></g>`}
function sSrc(t){const p=cl(t/10);
 let s=`<rect x="-600" y="-400" width="3200" height="2000" fill="url(#teal2)"/>`+rosette(960,540,520,t*3,.2)+rosette(960,540,780,-t*2,.12)+rosette(960,540,300,t*6,.2)+stars(70,t,-4,12);
 s+=rays(960,-100,13,1800,t,1.9,.3);
 const pop=(t0)=>eo((t-t0)/.7),fl=(i)=>Math.sin(t*1.1+i*2)*14,lab=(x,tx)=>`<text x="${x}" y="760" text-anchor="middle" font-size="36" fill="#fff3d0" style="${F};letter-spacing:3px;font-weight:700;paint-order:stroke;stroke:#000;stroke-opacity:.5;stroke-width:6">${tx}</text>`;
 s+=`<g opacity="${pop(.8)}">${book(430,470+fl(0),1.05*pop(.8)+.01)}${lab(430,"QUR'AN")}</g>`;
 s+=`<g opacity="${pop(2.6)}">${scroll(960,470+fl(1),1.05*pop(2.6)+.01)}${lab(960,'AUTHENTIC HADITH')}</g>`;
 s+=`<g opacity="${pop(4.4)}">${lamp(1490,480+fl(2),1.05*pop(4.4)+.01,t)}${lab(1490,"SCHOLARS' VIEWS")}</g>`;
 s+=orbs(34,t,100,1800,150,1000,'#fff3c8',.9);
 return cam({z:1.08-.04*p,x:-50+100*p,y:12*Math.sin(t*.6),r:-1+2*p},s)}
function sEnd(t){let s=sB(t*5.8/11);
 return s+ttl(t,.8,4.2,'SURAH AL-BAQARAH · 2:30',140,36,'#ffd98a',6,FS)}

const ST=[0.1, 0.88, 9.6, 14.29, 22.36, 25.81, 28.47, 33.54, 34.7, 40.21, 43.62, 49.27, 52.56, 57.5, 58.52, 60.61, 66.97, 74.62, 78.9, 83.94, 88.02, 94.69, 101.35, 104.03, 106.67, 108.76, 115.71, 117.97, 124.29, 127.97, 133.03, 140.19, 146.73, 149.65, 156.58, 158.0, 160.28, 165.22, 179.09, 183.73, 189.07, 193.06, 202.0, 221.32, 222.71, 228.91, 233.87, 238.96, 241.3, 244.43, 249.19, 255.63, 258.89, 274.72, 279.19, 282.32, 286.79, 289.16, 290.79, 299.75, 309.26, 312.71, 321.08, 323.56, 326.07, 330.85, 335.28, 342.26, 347.94, 349.34, 356.44, 366.8, 369.4, 373.15, 380.85, 383.52, 390.04, 400.44, 401.4, 407.72, 410.29, 416.18, 419.08, 428.16, 438.26, 444.2, 448.75, 458.86, 460.12, 461.34, 466.14, 467.42, 471.87, 478.22, 486.47, 497.46, 499.07, 501.23, 505.66, 513.73, 525.74, 528.99, 533.4, 545.79, 548.52, 553.87, 557.55, 562.54, 569.09, 572.85, 580.47, 582.67, 597.54, 601.56, 608.58, 613.73, 618.9, 620.12, 626.58, 631.47, 638.56, 640.65, 649.27, 658.21, 660.82, 667.45, 673.45, 674.37, 682.0, 683.31, 687.52, 696.0, 699.29, 710.81, 717.07, 719.82, 725.34, 728.82, 733.27, 743.11, 744.28, 748.73, 755.48, 760.98, 764.24, 769.29, 775.06, 775.77, 780.31, 788.8, 793.68, 795.36, 798.35, 804.03, 808.14, 822.94, 838.15, 842.03, 845.76, 850.12, 854.91, 857.01, 862.03, 866.88, 871.07, 875.01, 880.09, 885.39, 891.11, 893.62, 897.51, 903.0, 910.88, 913.74, 920.73, 922.59, 928.14, 931.67, 935.99, 937.52, 948.74, 951.52, 958.69, 961.84, 966.43, 973.89, 978.41, 988.21, 1000.82, 1002.52, 1009.01, 1012.34, 1015.78, 1024.71, 1031.69, 1035.8, 1040.15, 1045.18, 1054.95, 1060.9, 1072.62, 1075.38, 1086.51, 1096.49, 1100.94, 1105.66, 1109.25, 1109.76, 1114.52, 1126.0, 1129.95, 1131.8, 1136.96, 1138.89, 1140.68, 1142.99, 1144.55, 1147.81, 1154.16, 1156.49, 1161.01, 1165.97, 1174.76, 1179.22, 1182.43, 1184.67, 1187.59, 1190.63, 1192.94, 1197.46, 1205.0, 1213.5, 1218.31, 1227.39, 1233.16, 1239.19, 1240.65, 1243.87, 1248.36, 1251.68, 1257.2, 1260.65, 1263.29];let QT=99;
const PI=Math.PI,AA=i=>ST[i];
const pop=(T,i,o=0,w=.7)=>eo((T-ST[i]-o)/w);
const fr=(T,i,f,w=.7)=>eo((T-ST[i]-f*(ST[i+1]-ST[i]))/w);   // pop at fraction f of sentence i
const lb=(x,y,tx,sz=44,col='#fff3d0',op=1,ls=4)=>op<=.01?'':`<text x="${x}" y="${y}" font-size="${sz}" text-anchor="middle" fill="${col}" opacity="${op}" style="${FS};letter-spacing:${ls}px;font-weight:700;paint-order:stroke;stroke:#000;stroke-opacity:.55;stroke-width:7">${tx}</text>`;
const bgR=id=>`<rect x="-900" y="-700" width="3800" height="2600" fill="url(#${id})"/>`;
const glow=(x,y,r,o=1,id='gold')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})" opacity="${o}"/>`;
const camT=(t,d,k,z0=1,a=1)=>{const p=cl(t/d),q=(p-.5)*2;switch(k){
 case'in':return{z:z0+.2*a*p,x:0,y:0,r:0};case'out':return{z:z0+.2*a*(1-p),x:0,y:0,r:0};
 case'L':return{z:z0+.08,x:-130*a*q,y:0,r:0};case'R':return{z:z0+.08,x:130*a*q,y:0,r:0};
 case'up':return{z:z0+.08,x:0,y:-90*a*q,r:0};case'down':return{z:z0+.08,x:0,y:90*a*q,r:0};
 case'dut':return{z:z0+.06+.12*p,x:0,y:0,r:(-2+4*p)*a};case'drift':return{z:z0+.05,x:60*a*Math.sin(t*.4),y:30*a*Math.sin(t*.3),r:.8*Math.sin(t*.25)};}
 return{z:z0,x:0,y:0,r:0}};
function hum(x,y,s,pose='stand',col='#fff',fl=1){const H=(cx,cy,r=22)=>`<circle cx="${cx}" cy="${cy}" r="${r}"/>`;let b='';
 if(pose==='stand')b=H(0,-176)+`<path d="M-30,-150 Q0,-166 30,-150 L58,0 L-58,0Z"/><path fill="none" stroke-width="16" stroke-linecap="round" d="M-30,-146 L-46,-66 M30,-146 L46,-66"/>`;
 else if(pose==='raise')b=H(0,-176)+`<path d="M-30,-150 Q0,-166 30,-150 L58,0 L-58,0Z"/><path fill="none" stroke-width="15" stroke-linecap="round" d="M-28,-142 L-64,-208 M28,-142 L64,-208"/>`;
 else if(pose==='kneel')b=H(6,-120,21)+`<path d="M-26,-96 Q6,-110 34,-96 L62,0 L-62,0Z"/><path fill="none" stroke-width="14" stroke-linecap="round" d="M30,-94 L56,-40"/>`;
 else if(pose==='bow')b=H(62,-66,19)+`<path d="M-44,0 L-32,-80 Q10,-116 52,-82 L64,-48 L74,0Z"/>`;
 else if(pose==='lie')b=H(-84,-16,17)+`<path d="M-66,0 L92,0 Q100,-28 64,-32 L-62,-30Z"/>`;
 else if(pose==='sit')b=H(0,-128,21)+`<path d="M-28,-104 Q0,-118 28,-104 L76,0 L-76,0Z"/>`;
 else if(pose==='walk')b=H(4,-176)+`<path d="M-26,-150 Q4,-166 34,-150 L56,0 L-44,0Z"/><path fill="none" stroke-width="15" stroke-linecap="round" d="M-26,-146 L-52,-84 M34,-146 L58,-92"/>`;
 const W_=col==='#fff';return (W_?`<g transform="translate(${x},${y}) scale(${s*fl},${s})" fill="#000" stroke="#000" stroke-width="9" opacity=".35">${b}</g>`+glow(x,y-100*s,140*s,.35):'')+`<g transform="translate(${x},${y}) scale(${s*fl},${s})" fill="${col}" stroke="${col}">${b}</g>`}
function ang(x,y,s,t,i,pose='stand',a=1){const bob=Math.sin(t*1.6+i)*6;
 return `<g opacity="${a}" transform="translate(0,${bob})">${glow(x,y-110*s,150*s,.85)}<g opacity=".5" transform="translate(${x},${y}) scale(${s})"><path d="M-14,-150 C-120,-250 -190,-110 -70,-20 C-120,-110 -60,-170 -14,-150Z M14,-150 C120,-250 190,-110 70,-20 C120,-110 60,-170 14,-150Z" fill="#fff6d6"/></g>${hum(x,y,s,pose,'#fff4cf')}</g>`}
function fire(x,y,s,t,n=7,sp=60){let o='';for(let k=0;k<n;k++){const h=(150+70*rnd(k+3)+24*Math.sin(t*8+k*2))*s,w=34*s,X=x+(k-(n-1)/2)*sp*s,sw=6*Math.sin(t*6+k)*s;
 o+=`<path d="M${X-w},${y} C${X-w*1.3},${y-h*.45} ${X-w*.2},${y-h*.7} ${X+sw},${y-h} C${X+w*.5},${y-h*.7} ${X+w*1.3},${y-h*.45} ${X+w},${y}Z" fill="url(#flame)" opacity=".92"/><path d="M${X-w*.5},${y} C${X-w*.7},${y-h*.3} ${X-w*.1},${y-h*.45} ${X+sw*.6},${y-h*.62} C${X+w*.3},${y-h*.45} ${X+w*.7},${y-h*.3} ${X+w*.5},${y}Z" fill="#ffe9a0" opacity=".8"/>`}return o}
function ibl(x,y,s,t,fl=1){let c='';for(let k=0;k<5;k++){const a=(k-2)*.34,h=(70+30*rnd(k+9)+12*Math.sin(t*9+k))*s;c+=`<path transform="translate(${x},${y-190*s}) rotate(${a*57})" d="M${-12*s},0 Q${-20*s},${-h*.6} 0,${-h} Q${20*s},${-h*.6} ${12*s},0Z" fill="url(#flame)"/>`}
 return glow(x,y-100*s,170*s,.5,'redg')+hum(x,y,s,'stand','#140505',fl)+c+`<circle cx="${x-8*s}" cy="${y-178*s}" r="${3.6*s}" fill="#ff7a1a"/><circle cx="${x+8*s}" cy="${y-178*s}" r="${3.6*s}" fill="#ff7a1a"/>`}
function ic(k,x,y,s=1,col='#ffe3a0',t=0){let b='';switch(k){
 case'sun':b=`<circle r="26" fill="${col}"/>`+[...Array(10)].map((_,i)=>`<line x1="${Math.cos(i*PI/5)*36}" y1="${Math.sin(i*PI/5)*36}" x2="${Math.cos(i*PI/5)*52}" y2="${Math.sin(i*PI/5)*52}" stroke="${col}" stroke-width="6" stroke-linecap="round"/>`).join('');break;
 case'moon':b=`<path d="M12,-46 A46,46 0 1 0 12,46 A36,36 0 1 1 12,-46Z" fill="${col}"/>`;break;
 case'star':b=`<polygon fill="${col}" points="0,-46 13,-14 48,-12 20,10 30,44 0,24 -30,44 -20,10 -48,-12 -13,-14"/>`;break;
 case'mount':b=`<polygon fill="${col}" points="-60,40 -15,-40 10,0 30,-30 70,40"/>`;break;
 case'tree':b=`<rect x="-6" y="0" width="12" height="44" fill="${col}"/><circle cy="-14" r="34" fill="${col}"/>`;break;
 case'bird':b=`<path d="M-50,10 Q-25,-40 0,0 Q25,-40 50,10 Q25,-12 0,14 Q-25,-12 -50,10Z" fill="${col}"/>`;break;
 case'fish':b=`<ellipse rx="40" ry="22" fill="${col}"/><polygon points="34,0 62,-22 62,22" fill="${col}"/>`;break;
 case'drop':b=`<path d="M0,-50 C30,-10 36,10 0,38 C-36,10 -30,-10 0,-50Z" fill="${col}"/>`;break;
 case'leaf':b=`<path d="M0,-44 C44,-30 44,30 0,44 C-44,30 -44,-30 0,-44Z" fill="${col}"/><line y1="-40" y2="44" stroke="#0a3a24" stroke-width="3"/>`;break;
 case'fruit':b=`<circle r="30" fill="${col}"/><path d="M0,-30 Q8,-48 22,-50" stroke="#2f8f58" stroke-width="6" fill="none"/>`;break;
 case'wheat':b=`<line y1="44" y2="-36" stroke="${col}" stroke-width="5"/>`+[...Array(5)].map((_,i)=>`<ellipse cx="${i%2?-12:12}" cy="${-30+i*12}" rx="7" ry="13" fill="${col}"/>`).join('');break;
 case'grape':b=[...Array(9)].map((_,i)=>`<circle cx="${(i%3-1)*22+(Math.floor(i/3)%2)*11}" cy="${-20+Math.floor(i/3)*22}" r="12" fill="${col}"/>`).join('');break;
 case'robe':b=`<path d="M-22,-44 L22,-44 L50,44 L-50,44Z" fill="${col}"/><path d="M-22,-44 Q0,-30 22,-44" stroke="#000" stroke-opacity=".4" fill="none" stroke-width="4"/>`;break;
 case'crown':b=`<path d="M-50,30 L-56,-30 L-26,0 L0,-44 L26,0 L56,-30 L50,30Z" fill="${col}"/>`;break;
 case'inf':b=`<text y="26" font-size="110" text-anchor="middle" fill="${col}" style="${FS};font-weight:700">∞</text>`;break;
 case'q':b=`<text y="40" font-size="120" text-anchor="middle" fill="${col}" style="${F};font-weight:700">?</text>`;break;
 case'check':b=`<path d="M-44,0 L-14,34 L46,-36" stroke="${col}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;break;
 case'cross':b=`<path d="M-34,-34 L34,34 M34,-34 L-34,34" stroke="${col}" stroke-width="14" stroke-linecap="round"/>`;break;
 case'pen':b=`<polygon points="-8,-50 8,-50 8,30 0,50 -8,30" fill="${col}" transform="rotate(35)"/>`;break;
 case'needle':b=`<line x1="-40" y1="40" x2="40" y2="-40" stroke="${col}" stroke-width="6"/><ellipse cx="34" cy="-34" rx="5" ry="10" fill="none" stroke="${col}" stroke-width="3" transform="rotate(45 34 -34)"/><path d="M-40,40 Q-70,10 -56,-14" stroke="${col}" stroke-width="3" fill="none"/>`;break;
 case'bubble':b=`<path d="M-70,-44 H70 Q84,-44 84,-30 V26 Q84,40 70,40 H10 L-24,72 L-20,40 H-70 Q-84,40 -84,26 V-30 Q-84,-44 -70,-44Z" fill="${col}"/>`+[0,1,2].map(i=>`<circle cx="${-30+i*30}" cy="-2" r="7" fill="#1a1030" opacity="${.4+.6*Math.max(0,Math.sin(t*5-i*.9))}"/>`).join('');break;
 case'book':b=`<path d="M0,-30 Q-50,-44 -80,-30 V40 Q-50,26 0,40Z M0,-30 Q50,-44 80,-30 V40 Q50,26 0,40Z" fill="${col}" opacity=".92"/>`;break;
 case'hour':b=`<path d="M-44,-70 H44 L8,0 L44,70 H-44 L-8,0Z" fill="none" stroke="${col}" stroke-width="8" stroke-linejoin="round"/><path d="M-30,-60 H30 L4,-8 H-4Z" fill="${col}" opacity=".85"/><path d="M-30,62 Q0,20 30,62Z" fill="${col}"/>`;break;
 case'cloud':b=`<ellipse rx="60" ry="26" fill="${col}"/><circle cx="-24" cy="-18" r="26" fill="${col}"/><circle cx="14" cy="-26" r="32" fill="${col}"/>`;break;
 case'rock':b=`<polygon points="-50,34 -34,-20 0,-38 40,-18 54,34" fill="${col}"/>`;break;
 case'skull':b='';break;}
 return `<g transform="translate(${x},${y}) scale(${s})">${b}</g>`}
function mk(o){return (t,d,T)=>{let s=bgR(o.bg||'night');
 if(o.stars)s+=stars(o.stars,t,-4,o.seed||0);
 if(o.light){const[l,m,r,op]=o.light;s+=glow(l,m,r+10*Math.sin(t*1.5),op??.9)+(o.core?`<circle cx="${l}" cy="${m}" r="${o.core}" fill="#fff8e0"/>`:'')}
 if(o.rays)s+=rays(o.rays[0],o.rays[1],o.rays[2]||14,1800,t,o.rays[3]||2.2,o.rays[4]||.4);
 if(o.back)s+=o.back(t,d,T);
 if(o.orbs)s+=orbs(o.orbs,t,100,1800,100,1000,o.orbc||'#fff3c8',1);
 if(o.fg)s+=o.fg(t,d,T);
 let out=cam(camT(t,d,o.cam||'in',o.z0||1,o.amt||1),s);
 if(o.hud)out+=o.hud(t,d,T);return out}}
const REF0=(T,i,tx,dur=4.5,y=140)=>{const a=eo((T-ST[i])/.6)*(1-sm((T-ST[i]-dur)/.5));return a<=0?'':`<g opacity="${a}"><rect x="${960-tx.length*13-30}" y="${y-44}" width="${tx.length*26+60}" height="68" rx="34" fill="#000" opacity=".5"/>${lb(960,y,tx,34,'#ffd98a',1,6)}</g>`};

// ===== scenes part 1 =====
const crescent=(x,y,s,o)=>`<g opacity="${o}" transform="translate(${x},${y}) scale(${s})">${glow(0,0,160,.8)}<path d="M20,-70 A70,70 0 1 0 20,70 A54,54 0 1 1 20,-70Z" fill="#fff3c8"/><polygon transform="translate(62,-4) scale(.5)" fill="#fff3c8" points="0,-46 13,-14 48,-12 20,10 30,44 0,24 -30,44 -20,10 -48,-12 -13,-14"/></g>`;
const SC={};
const LOGO='logo.png';
SC.end=(t,d,T)=>{const a=eo(t/.8);let s=bgR('space')+stars(120,t,-3,45)+glow(960,540,600,.5*a)+rosette(960,500,420,t*3,.2)+rays(960,-100,12,1800,t,2,.25);
 return s+`<image href="${LOGO}" x="${960-130}" y="${300}" width="260" height="260" opacity="${a}"/>`+lb(960,660,'LORE DROPPING',64,'#fff',a,12)+lb(960,740,'THE ISLAMIC CHRONICLES',34,'#ffd98a',a,10)};

const bgV2=id=>`<rect x="-900" y="-700" width="3800" height="2600" fill="url(#${id})"/>`;
function pr(x,y,s,pose='stand',col='#fff',fl=1){let b='';
 const H=(cx,cy)=>`<ellipse cx="${cx}" cy="${cy}" rx="20" ry="24"/><path d="M${cx+17},${cy-4} l11,7 l-11,5Z"/><ellipse cx="${cx-1}" cy="${cy-20}" rx="25" ry="11"/>`;
 if(pose==='stand')b=H(4,-176)+`<path d="M-20,-152 Q8,-164 28,-150 L44,0 L-50,0Z"/><path fill="none" stroke-width="14" stroke-linecap="round" d="M14,-142 L44,-108"/>`;
 else if(pose==='walk')b=H(10,-176)+`<path d="M-14,-152 Q14,-164 34,-148 L50,0 L-36,0Z"/><path fill="none" stroke-width="14" stroke-linecap="round" d="M18,-142 L52,-112 M-6,-142 L-24,-96"/>`;
 else if(pose==='sit')b=H(4,-128)+`<path d="M-22,-104 Q8,-116 28,-102 L70,0 L-64,0Z"/>`;
 else if(pose==='raise')b=H(4,-176)+`<path d="M-20,-152 Q8,-164 28,-150 L44,0 L-50,0Z"/><path fill="none" stroke-width="14" stroke-linecap="round" d="M16,-146 L50,-212"/>`;
 else if(pose==='kneel')b=H(12,-118)+`<path d="M-26,-94 Q8,-108 34,-92 L58,0 L-52,0Z"/><path fill="none" stroke-width="13" stroke-linecap="round" d="M22,-90 L52,-48"/>`;
 else if(pose==='sujood')b=`<ellipse cx="52" cy="-16" rx="18" ry="16"/><path d="M-60,0 L-40,-48 Q0,-70 40,-30 L60,0Z"/>`;
 return `<g transform="translate(${x},${y}) scale(${s*fl},${s})" fill="${col}" stroke="${col}">${b}</g>`}
const pcloud=(x,y,s,col,op)=>`<g opacity="${op}" transform="translate(${x},${y}) scale(${s})" filter="url(#blur8)"><ellipse rx="170" ry="42" fill="${col}"/><ellipse cx="-70" cy="-26" rx="90" ry="40" fill="${col}"/><ellipse cx="50" cy="-34" rx="110" ry="46" fill="${col}"/></g>`;
// painted earth: tod = dawn|day|dusk|night
const TOD={dawn:['dawn','#ffd9a0','#7a5a8a','#2a2040','#0f0c1c'],day:['gold2','#fff6d6','#4f8f86','#2f6a5a','#143d2c'],dusk:['dusk','#ffcf8a','#7a3a5a','#3a1a30','#120810'],night:['night','#d8e8ff','#16204a','#0b1230','#05060f']};
function earth(t,tod='dusk',o={}){const[id,sun,m1,m2,gr]=TOD[tod],px=o.px||0;
 let s=bgV2(id)+(tod==='night'?stars(120,t,-4,o.seed||3):'');
 const sx=o.sx??1400,sy=o.sy??560;
 s+=glow(sx,sy,380,.85)+`<circle cx="${sx}" cy="${sy}" r="${tod==='night'?62:78}" fill="${sun}"/>`+rays(sx,sy+10,o.rays||12,1800,t,2.4,tod==='night'?.18:.4);
 for(let i=0;i<5;i++)s+=pcloud(((i*480+t*(10+i*4)+px*.3)%2600)-300,200+i*70+(i%2)*40,1.2+i*.2,tod==='night'?'#3a4a8a':'#fff0d8',tod==='night'?.22:.45);
 s+=mount(700,o.mh||260,m1,2,px*.2)+`<rect x="-900" y="560" width="3800" height="360" fill="${m1}" opacity=".18" filter="url(#blur8)"/>`+mount(790,200,m2,5,px*.5)+dune(880,60,m2,0,2,t,6)+dune(960,80,gr,300,5,t,12);
 for(let i=0;i<7;i++)s+=tree(60+i*300+((px*.8)%300),(o.ty||930)+(i%2)*12,.55+.1*(i%3),tod==='night'?'#0a1a1a':'#1a2a1a',t,i+(o.seed||0));
 s+=`<rect x="-900" y="1000" width="3800" height="500" fill="${gr}"/>`;
 return s}
const haze=(c,o)=>`<rect x="-900" y="500" width="3800" height="560" fill="${c}" opacity="${o}" filter="url(#blur8)"/>`;
const wave=(x,y,t0,T,col='#fff3c8',n=4)=>{let s='';for(let k=0;k<n;k++){const r=((T-t0)*140+k*80);if(r>0&&r<420)s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="3" opacity="${.6*(1-r/420)}"/>`}return s};
function listRows2(idx,t,ticks){let s='';
 for(let i=0;i<25;i++){const dd=i-idx;if(Math.abs(dd)>5.6)continue;const y=540+dd*175,far=cl(Math.abs(dd)/4.2),op=(1-far*.82),sz=82*(1-.22*far),nm=NAMES[i],w=nm.length*sz*.64,hi=Math.max(0,1-Math.abs(dd));
  s+=`<g opacity="${op}" ${Math.abs(dd)>2.6?'filter="url(#blur8)"':''}><text x="${960-w/2-110}" y="${y+10}" font-size="30" fill="#ffd98a" text-anchor="end" opacity=".8" style="${FS};letter-spacing:3px">${String(i+1).padStart(2,'0')}</text><rect x="560" y="${y-sz*.5}" width="${Math.max(0,960-w/2-120-560)}" height="2" fill="#ffd98a" opacity=".7"/><rect x="${960+w/2+60}" y="${y-sz*.5}" width="${Math.max(0,1360-(960+w/2+60))}" height="2" fill="#ffd98a" opacity=".7"/><text x="960" y="${y+sz*.3}" font-size="${sz}" text-anchor="middle" fill="${hi>.5?'#fff6d6':'#f3e6c4'}" style="${F};letter-spacing:6px;font-weight:700;paint-order:stroke;stroke:#000;stroke-opacity:.5;stroke-width:6">${nm}${i<24?`<tspan font-size="${sz*.34}" dx="14" fill="#ffd98a">(AS)</tspan>`:''}</text></g>`;
  const tk=ticks[i]||0;if(tk>0)s+=`<g transform="translate(${960+w/2+170},${y-6}) scale(${1.1*tk})" opacity="${tk*op}">${glow(0,0,90,.9)}<path d="M-40,0 L-12,32 L44,-34" stroke="#7dffb0" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="140" stroke-dashoffset="${140*(1-tk)}"/></g>`}
 return s}
const listBG=(t)=>bgV2('space')+`<ellipse cx="520" cy="300" rx="800" ry="380" fill="url(#vio)" opacity=".8"/><ellipse cx="1500" cy="800" rx="760" ry="340" fill="url(#teal)" opacity=".8"/>`+stars(150,t,0,0)+rosette(960,540,430,t*3,.22)+rosette(960,540,660,-t*2,.12)+rays(960,-120,12,1900,t,1.8,.32)+orbs(30,t,300,1600,100,1000,'#fff3c8',.9);

// ===== Idris scenes =====
const SI={};
const crowd=(n,y,sc,seed,t,fl=1,col='#fff',op=1,sp=0)=>{let s='';for(let i=0;i<n;i++){const x=((i*(1900/n)+rnd(i+seed)*60+t*sp*(i%2?1:.6))%2100)-100;s+=pr(x,y+rnd(i+seed+4)*14,sc*(.9+.2*rnd(i+seed+2)),i%3?'stand':'walk',col,fl*(i%4===0?-1:1))}return `<g opacity="${op}">${s}</g>`};
const gateA=(x,y,w,h,open,t)=>`<g><path d="M${x-w/2},${y} L${x-w/2},${y-h*.6} Q${x},${y-h*1.15} ${x+w/2},${y-h*.6} L${x+w/2},${y}Z" fill="#fff8e0" opacity="${.15+.8*open}"/>${glow(x,y-h*.5,w*1.1*open+10,.9*open)}<rect x="${x-w/2-8}" y="${y-h*.6}" width="8" height="${h*.6}" fill="#ffd98a"/><rect x="${x+w/2}" y="${y-h*.6}" width="8" height="${h*.6}" fill="#ffd98a"/><path d="M${x-w/2-8},${y-h*.6} Q${x},${y-h*1.2} ${x+w/2+8},${y-h*.6}" fill="none" stroke="#ffd98a" stroke-width="8"/></g>`;
const houses=(y,t,col)=>{let s='';for(let i=0;i<14;i++){const x=i*150-60,h=70+rnd(i+3)*70;s+=`<rect x="${x}" y="${y-h}" width="${110}" height="${h}" fill="${col}"/>`+(i%4===1?`<path d="M${x+10},${y-h} Q${x+55},${y-h-50} ${x+100},${y-h}Z" fill="${col}"/>`:'')+(rnd(i+8)>.55?`<rect x="${x+40}" y="${y-h+22}" width="22" height="30" fill="#ffd98a" opacity=".8"/>`:'')}return s};
const cm=(T,a,b)=>camT(T-a,b-a,'in');
// ===== NUH =====
const A=(T,i,o=0,w=.7)=>eo((T-ST[i]-o)/w);
const FO=(T,i,o=0,w=.6)=>1-sm((T-ST[i]-o)/w);
const between=(T,i,j)=>T>=ST[i]&&T<ST[j];
const OV=[];
const lbl=(T,i,x,y,tx,sz=48,col='#fff3d0',dur=99,ls=5)=>{const a=A(T,i)*(dur>90?1:FO(T,i,dur));if(a>.01)OV.push(lb(x,y<400?330:y,tx,sz,col,a,ls));return''};
const REF=(T,i,tx,dur=4.5,y=140)=>{const a=eo((T-ST[i])/.6)*(1-sm((T-ST[i]-dur)/.5));if(a>0)OV.push(`<g opacity="${a}"><rect x="${960-tx.length*13-30}" y="${y-44}" width="${tx.length*26+60}" height="68" rx="34" fill="#000" opacity=".5"/>${lb(960,y,tx,34,'#ffd98a',1,6)}</g>`);return''};
const gy=y=>y>900?y-48:y;
const Wh=(x,y,s,pose='stand',fl=1,op=1)=>(y=gy(y),`<g opacity="${op}"><g opacity=".38">${pr(x+4,y+4,s*1.03,pose,'#000',fl)}</g>${pr(x,y,s,pose,'#fff',fl)}</g>`);
const NUH=(x,y,s,pose='stand',fl=1,t=0,op=1)=>{y=gy(y);let ex='';
 if(pose==='stand'||pose==='walk')ex=`<path d="M10,-158 Q36,-152 26,-124 Q12,-140 0,-152Z"/><path fill="none" stroke-width="8" d="M46,-110 L62,0"/>`;
 else ex=`<path d="M10,-158 Q36,-152 26,-124 Q12,-140 0,-152Z"/>`;
 if(pose==='sit'||pose==='kneel')ex=`<path d="M12,-108 Q36,-102 28,-78 Q14,-92 2,-104Z"/>`;
 return `<g opacity="${op}">${glow(x,y-100*s,150*s,.28)}${Wh(x,y,s,pose,fl)}<g transform="translate(${x},${y}) scale(${s*fl},${s})" fill="#fff" stroke="#fff">${ex}</g></g>`};
const beam=(x,w,op,t,top=-100,bot=980)=>`<g opacity="${op}"><polygon points="${x-w*.12},${top} ${x+w*.12},${top} ${x+w},${bot} ${x-w},${bot}" fill="url(#wray)"/><polygon points="${x-w*.05},${top} ${x+w*.05},${top} ${x+w*.4},${bot} ${x-w*.4},${bot}" fill="url(#wray)" opacity=".8"/>${glow(x,bot-40,w*1.3,.5*op,'gold')}</g>`;
const idol=(x,y,s,k,gl=0)=>{const c='#6c5f6e',d='#3b3340';let b='';
 switch(k%5){
 case 0:b=`<rect x="-50" y="-200" width="100" height="200" rx="14" fill="${c}"/><circle cy="-232" r="44" fill="${c}"/><path d="M-30,-200 L30,-200 L0,-120Z" fill="${d}"/>`;break;
 case 1:b=`<rect x="-36" y="-260" width="72" height="260" fill="${c}"/><circle cy="-292" r="50" fill="${c}"/><circle cy="-292" r="26" fill="${d}"/>`;break;
 case 2:b=`<ellipse cy="-90" rx="110" ry="60" fill="${c}"/><rect x="-100" y="-60" width="30" height="60" fill="${c}"/><rect x="70" y="-60" width="30" height="60" fill="${c}"/><path d="M80,-130 L130,-192 L152,-150 L120,-108Z" fill="${c}"/>`;break;
 case 3:b=`<path d="M-40,0 L-26,-300 L26,-300 L40,0Z" fill="${c}"/><circle cy="-322" r="34" fill="${c}"/>`;break;
 default:b=`<path d="M-80,0 L-60,-120 L0,-250 L60,-120 L80,0Z" fill="${c}"/><path d="M0,-250 L52,-282 L30,-240Z" fill="${d}"/>`}
 return `<g transform="translate(${x},${y}) scale(${s})">${gl?glow(0,-150,200,gl,'gold'):''}${b}<rect x="-90" y="-8" width="180" height="16" fill="${d}"/></g>`};
const animal=(x,y,s,k,fl=1,t=0)=>{y=gy(y);const b=Math.sin(t*6+x*.1)*3;let g='';
 if(k%3===0)g=`<ellipse cx="0" cy="${-70+b}" rx="56" ry="30"/><rect x="-44" y="-50" width="12" height="50"/><rect x="30" y="-50" width="12" height="50"/><path d="M48,${-88+b} L86,-120 L98,-98 L62,-70Z"/>`;
 else if(k%3===1)g=`<path d="M-34,${-46+b} Q0,-96 34,-46 Q62,-76 76,-44 L40,-30 L-40,-30Z"/><path d="M62,-62 L90,-78 L84,-56Z"/><rect x="-8" y="-34" width="6" height="34"/><rect x="10" y="-34" width="6" height="34"/>`;
 else g=`<ellipse cx="0" cy="${-84+b}" rx="64" ry="28"/><circle cx="-10" cy="-120" r="22"/><rect x="-48" y="-60" width="11" height="60"/><rect x="34" y="-60" width="11" height="60"/><path d="M52,-100 L76,-150 L92,-142 L68,-90Z"/>`;
 return `<g transform="translate(${x},${y}) scale(${s*fl},${s})" fill="#fff" stroke="#fff" stroke-width="2"><g opacity=".3" transform="translate(3,3)" fill="#000" stroke="#000">${g}</g>${g}</g>`};
function ark(x,y,s,prog=1,t=0,tilt=0){let g='';const p=cl(prog),brown='#5b3a1f',br2='#7b5230',dk='#2e1c0e';
 const rib=cl(p/.4),pl=cl((p-.3)/.45),cab=cl((p-.72)/.28);
 for(let i=0;i<15;i++){const xx=-250+i*35.7,u=cl(rib*15-i);if(u<=0)continue;g+=`<path d="M${xx},${-70+(1-u)*40} Q${xx*.92},${10} ${xx*.5},${56}" fill="none" stroke="${br2}" stroke-width="7" opacity="${u}"/>`}
 if(pl>0){g+=`<g opacity="${.25+.75*pl}"><path d="M-268,-78 Q-250,-62 -262,-58 L262,-58 Q250,-70 276,-92 Q258,40 120,58 L-120,58 Q-250,36 -268,-78Z" fill="${brown}"/>`;
  for(let j=0;j<5;j++){const jy=-42+j*20;g+=`<path d="M${-250+j*16},${jy} L${250-j*14},${jy}" stroke="${dk}" stroke-width="3" opacity=".7"/>`}
  g+=`<path d="M-268,-78 Q-250,-62 -262,-58 L262,-58 Q250,-70 276,-92" fill="none" stroke="${br2}" stroke-width="8"/></g>`}
 if(cab>0){g+=`<g transform="translate(0,${-58}) scale(1,${cab})" opacity="${cab}"><rect x="-176" y="-130" width="352" height="130" fill="${brown}"/><path d="M-210,-130 L0,-214 L210,-130Z" fill="${dk}"/>`;
  for(let i=0;i<4;i++)g+=`<rect x="${-130+i*76}" y="-100" width="32" height="46" rx="6" fill="#ffd98a" opacity=".85"/>`;
  g+=`<path d="M-176,-130 L-176,0 M176,-130 L176,0" stroke="${dk}" stroke-width="5"/></g>`}
 return `<g transform="translate(${x},${y}) rotate(${tilt}) scale(${s})">${g}</g>`}
const sea=(t,y,amp,col,op=1,sp=1,seed=0)=>{let d=`M-300,1300 L-300,${y}`;for(let x=-300;x<=2300;x+=40)d+=` L${x},${y-Math.sin(x*.006+t*1.2*sp+seed)*amp-Math.sin(x*.015-t*1.7*sp+seed*2)*amp*.45}`;return `<path d="${d} L2300,1300Z" fill="${col}" opacity="${op}"/>`};
const seaY=(x,t,y,amp,sp=1,seed=0)=>y-Math.sin(x*.006+t*1.2*sp+seed)*amp-Math.sin(x*.015-t*1.7*sp+seed*2)*amp*.45;
const rain=(t,n,op,ang=.28)=>{let s='';for(let i=0;i<n;i++){const x=(rnd(i)*2600-300+t*300*ang*3)%2600-300,y=((rnd(i+9)*1400+t*(1100+rnd(i+4)*600))%1400)-150,l=40+rnd(i+2)*50;s+=`<line x1="${x}" y1="${y}" x2="${x-l*ang}" y2="${y+l}" stroke="#cfe6ff" stroke-width="2" opacity="${op*(.3+.5*rnd(i+5))}"/>`}return s};
const bolt=(x,seed,t,k=1)=>{const f=Math.pow(Math.max(0,Math.sin(t*1.7+seed)),24);if(f<.05)return'';let d=`M${x},-50`,cx=x,cy=-50;for(let i=0;i<9;i++){cx+=(rnd(i+seed)-.5)*110;cy+=110;d+=` L${cx},${cy}`}return `<path d="${d}" stroke="#fff" stroke-width="${6*k}" fill="none" opacity="${f}"/><rect x="-900" y="-700" width="3800" height="2600" fill="#dfeaff" opacity="${f*.18}"/>`};
const stormSky=(t,dark=1)=>bgR('night')+stars(40,t,-2,8)+[...Array(7)].map((_,i)=>pcloud(((i*400+t*(18+i*5))%2800)-400,120+i*55,2.2+i*.3,'#1c2447',.8*dark)).join('');
const tentOven=(x,y,s,gush,t)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-70" y="-90" width="140" height="90" rx="30" fill="#5a4636"/><ellipse cy="-90" rx="46" ry="14" fill="#1b1410"/>${gush>0?`<path d="M-30,-90 Q0,${-90-260*gush} 30,-90" fill="#9fd8ff" opacity=".85"/>`+[...Array(14)].map((_,i)=>`<circle cx="${(rnd(i)-.5)*100}" cy="${-90-gush*(120+rnd(i+3)*210)+Math.sin(t*9+i)*14}" r="${5+rnd(i+1)*7}" fill="#cfeaff" opacity=".8"/>`).join(''):''}</g>`;
const globe=(x,y,r,t,patch=0,floodOp=0)=>`<g transform="translate(${x},${y})"><circle r="${r*1.35}" fill="url(#gold)" opacity=".4"/><circle r="${r}" fill="url(#earth)"/><g opacity=".85" fill="#4f9a6a"><path transform="rotate(${t*6})" d="M-${r*.5},-${r*.3} Q-${r*.2},-${r*.7} ${r*.1},-${r*.4} Q${r*.5},-${r*.5} ${r*.4},-${r*.1} Q${r*.1},${r*.1} -${r*.2},${r*.3}Z"/><path transform="rotate(${t*6})" d="M${r*.1},${r*.3} Q${r*.5},${r*.2} ${r*.45},${r*.6} Q${r*.2},${r*.8} ${r*.05},${r*.55}Z"/></g>${floodOp>0?`<circle r="${r}" fill="#1f6fb8" opacity="${floodOp*.6}"/>`:''}${patch>0?`<ellipse cx="${r*.2}" cy="${-r*.1}" rx="${r*.38}" ry="${r*.28}" fill="#ffd98a" opacity="${.55*patch}" stroke="#fff3c8" stroke-width="4"/>`:''}</g>`;
const pillars=(x,y,s,n,op=1)=>`<g opacity="${op}" transform="translate(${x},${y}) scale(${s})">`+[...Array(n)].map((_,i)=>{const h=300+rnd(i+3)*220,xx=i*90-n*45;return `<rect x="${xx}" y="${-h}" width="44" height="${h}" fill="#c9a863"/><rect x="${xx-10}" y="${-h-18}" width="64" height="22" fill="#e6c98a"/><rect x="${xx-8}" y="-12" width="60" height="14" fill="#a8864a"/>`}).join('')+`</g>`;
const clip5=()=>'';
const CAM=(t,d,k,z0=1,a=1)=>camT(t,d,k,z0,a);
const SCN={};
const call=(x,y,dir,t,n=3)=>[...Array(n)].map((_,i)=>{const p=((t*.8+i/n)%1);return `<path d="M${x+dir*(80+p*340)},${y-70-p*40} q${dir*34},${70+p*40} 0,${140+p*80}" stroke="#ffe3a0" stroke-width="5" fill="none" opacity="${(1-p)*.9}"/>`}).join('');
const earH=(x,y,s,fl)=>{y=gy(y);return `<g transform="translate(${x},${y}) scale(${s*fl},${s})" stroke-linecap="round" fill="none"><path d="M14,-118 L-4,-170" stroke="#000" stroke-width="18" opacity=".55"/><path d="M14,-118 L-4,-170" stroke="#fff" stroke-width="10"/><circle cx="-6" cy="-174" r="9" fill="#fff" stroke="none"/></g>`};
const crown=(x,y,s,fl)=>{y=gy(y);return `<g transform="translate(${x},${y}) scale(${s*fl},${s})"><path d="M-14,-200 l6,-24 l10,16 l10,-16 l6,24Z" fill="#e6c25a"/></g>`};
const sp=(x,y,s,sz=40,col='#ffd98a')=>glow(x,y,s,.5)+`<circle cx="${x}" cy="${y}" r="${sz*.2}" fill="${col}"/>`;
// ------ generic building blocks ------
const crowdW=(n,y,sc,seed,t,fl,op=1,sp=0,x0=-100,x1=2100)=>{let s='';for(let i=0;i<n;i++){const x=x0+((i*((x1-x0)/n)+rnd(i+seed)*70+t*sp*(i%2?1:.7))%(x1-x0));s+=Wh(x,y+rnd(i+seed+4)*18,sc*(.88+.22*rnd(i+seed+2)),i%3?'stand':'walk',fl*(i%5===0?-1:1),op)}return s};
const sunMoon=(t,cx,cy,r,ph)=>{const a=ph*2*PI;return glow(cx+Math.cos(a)*r,cy-Math.sin(a)*r*.7,200,.6)+`<circle cx="${cx+Math.cos(a)*r}" cy="${cy-Math.sin(a)*r*.7}" r="46" fill="#fff0c0"/>`+glow(cx-Math.cos(a)*r,cy+Math.sin(a)*r*.7,160,.35)+`<circle cx="${cx-Math.cos(a)*r}" cy="${cy+Math.sin(a)*r*.7}" r="34" fill="#dfe8ff"/>`};
const cloakHead=(x,y0,s)=>{const y=gy(y0);return `<path d="M${x-26*s},${y-168*s} Q${x},${y-214*s} ${x+30*s},${y-166*s} L${x+34*s},${y-136*s} L${x-30*s},${y-136*s}Z" fill="#cfc6b8" opacity=".9"/>`};
const hl=(op,x,y,w,h)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="url(#gold)" opacity="${op}"/>`;
// =============== SCENES (keyed by name) ===============
SCN.recap=(t,d,T)=>{let s=bgR('space')+stars(160,t,-4,3)+rosette(960,480,380,t*4,.22)+rosette(960,480,600,-t*3,.12)+rays(960,-100,12,1900,t,2.0,.34)+orbs(24,t,200,1700,100,1000,'#fff3c8',.9);
 s+=sea(t,1020,10,'#0a1030',.9)+glow(480,700,380,.55)+glow(1440,700,380,.55);
 s+=NUH(1440,1040,2.2,'stand',-1,t)+Wh(1190,1040,1.8,'stand',-1)+Wh(1700,1040,1.9,'stand',1);
 s+=Wh(480,1040,2.2,'stand',1)+Wh(250,1040,1.7,'sit',1)+Wh(730,1040,1.8,'stand',-1);
 s+=lbl(T,1,1440,240,'IDRIS (AS)',54,'#fff6d6',3.5)+lbl(T,2,480,240,'ADAM (AS)',54,'#fff6d6',3.5);
 return cam(CAM(t,d,'in',1,.9),s)};
SCN.idolsRise=(t,d,T)=>{const u=cl((T-ST[3])/(ST[5]-ST[3]));let s=earth(t,'dusk',{px:t*14,seed:4});
 s+=`<g opacity="${.9}">`+[...Array(5)].map((_,i)=>idol(260+i*350,935,.9+.15*(i%2),i,.25*A(T,4,i*.25))).join('')+`</g>`;
 for(let r=0;r<3;r++)s+=crowdW(10+r*6,985+r*34,.9+r*.12,r*17,t,1,1,8+r*3);
 s+=lbl(T,3,960,170,'SHIRK',70,'#ffcf8a',9,10)+haze('#2a1030',.22);
 return cam(CAM(t,d,'L',1.08,1),s)};
SCN.lone=(t,d,T)=>{const a=A(T,5,0,2);let s=earth(t,'dusk',{sx:1500,sy:420,px:0});
 s+=`<g transform="translate(0,${40-40*a})">`+beam(960,520,.9*a,t,-100,900)+`</g>`;
 s+=`<path d="M560,1000 Q760,820 960,800 Q1160,820 1360,1000Z" fill="#2a2030"/>`+NUH(960,812,1.5,'stand',1,t);
 s+=crowdW(18,1010,.8,33,t,-1,.9,0,100,1800);
 s+=A(T,7)>.01?lb(960,260,String(Math.round(950*eo((T-ST[7])/1.6))),170,'#fff6d6',A(T,7)*FO(T,8,0),6):'';
 return cam(CAM(t,d,'in',1.02,1.3),s)};
SCN.fewmany=(t,d,T)=>{let s=earth(t,'night',{seed:5,sx:300,sy:300});
 s+=crowdW(26,985,1,55,t,1,1,4,700,1950)+crowdW(16,1040,1.2,66,t,1,1,3,700,1950);
 const g=A(T,8,.2,1);s+=glow(330,780,380,.55*g)+NUH(330,990,1.25,'stand',-1,t)+Wh(205,990,.95,'stand',-1,g)+Wh(460,990,.9,'stand',-1,g)+Wh(120,990,.8,'stand',-1,g);
 const w9=A(T,9,0,1.2);s+=Wh(560-120*w9,1000,.9,'walk',1,1-.4*w9)+Wh(600-140*w9,1000,.9,'walk',1,1-.4*w9);
 s+=lbl(T,8,330,520,'THODE LOG',40,'#ffd98a',4.4,6);
 return cam(CAM(t,d,'R',1.05,1),s)};
SCN.stormTease=(t,d,T)=>{let s=stormSky(t)+sea(t,880,34,'#0a1840',1,1.2)+sea(t,940,28,'#12306a',.9,1.4,2);
 const w=A(T,10,0,3);s+=`<g transform="translate(${900},${900-w*420}) scale(${1+w*.6})"><path d="M-500,420 Q-420,-80 -120,-80 Q80,-120 140,0 Q260,-40 380,420Z" fill="#1f4f9a" opacity=".9"/></g>`;
 s+=bolt(1300,2,t)+rain(t,120,.5)+crowdW(10,1000,.7,4,t,1,.9,0,100,900)+NUH(1500,1000,1.2,'stand',-1,t);
 return cam(CAM(t,d,'dut',1.05,1),s)};
SCN.title=(t,d,T)=>{let s=earth(t,'dusk',{seed:7,sx:1520,sy:300,px:t*20})+rosette(960,330,300,t*4,.2)+rays(960,-100,12,1800,t,2.2,.3)+orbs(26,t,100,1800,60,900,'#ffe3a0',.9);
 s+=`<circle cx="1500" cy="250" r="86" fill="#fff0c0"/><circle cx="1535" cy="232" r="78" fill="#c8668a" opacity=".92"/>`+glow(1500,250,260,.5);
 for(let i=0;i<8;i++){const x=((i*270+t*95)%2400)-240;s+=Wh(x,1000,1.25,'walk',1)+`<path d="M${x+52},${gy(1000)-136} L${x+68},${gy(1000)}" stroke="#fff" stroke-width="8"/>`}
 s+=`<rect width="1920" height="1080" fill="#fff4d0" opacity="${Math.max(0,1-t/.9)}"/>`;
 s+=lb(960,300,'LORE DROPPING PRESENTS',34,'#fff3d0',eo((t-.4)/.8),12)+ttl(t,.9,99,'THE ISLAMIC CHRONICLES',470,84,'#ffe0a0',10)+ttl(t,2.2,99,'STORIES OF THE PROPHETS',580,40,'#ffffff',10,FS);
 return cam(CAM(t,d,'in',1.02,.9),s)};
SCN.sources=(t,d,T)=>{let s=bgR('space')+stars(100,t,-3,21)+rays(960,-100,12,1800,t,2,.3)+rosette(960,520,380,t*3,.16);
 const q=A(T,14,0,.9),h=A(T,15,0,.9),u=A(T,16,0,.9);
 s+=`<g opacity="${q*FO(T,15,0)}">${book(960,560,1.4+.1*Math.sin(t))}</g>`;
 s+=`<g opacity="${h*FO(T,16,0)}">${scroll(960,560,1.3)}</g>`;
 const col=(x,k,nm,a)=>`<g opacity="${a}" transform="translate(${x},560)">${glow(0,0,210,.55)}${ic(k,0,0,2.6,'#ffe3a0',t)}${lb(0,200,nm,40,'#ffd98a',1,6)}</g>`;
 s+=col(480,'book','QURAN',u)+col(960,'pen','HADITH',u)+col(1440,'q','ULAMA',u);
 s+=lbl(T,14,960,220,'PEHLA SOURCE: QURAN',48,'#fff3d0',4)+lbl(T,15,960,220,'HADITH: KITAB + DARJA',48,'#fff3d0',5.2);
 return cam(CAM(t,d,'drift',1.04,1),s)};
SCN.ikhtilaf=(t,d,T)=>{let s=earth(t,'dusk',{px:t*8,seed:9});const a=A(T,17,0,1),b=A(T,18,0,1);
 s+=`<g opacity="${a}">`+Wh(560,985,1.2,'raise',1)+Wh(1360,985,1.2,'raise',-1)+`<path d="M700,640 Q960,560 1220,640" stroke="#ffd98a" stroke-width="6" fill="none" stroke-dasharray="14 12"/>`+`</g>`;
 s+=`<g opacity="${b}" transform="translate(960,420) scale(${1+.1*Math.sin(t*3)})">${glow(0,0,260,.6)}${ic('q',0,0,3.4,'#fff3c8',t)}</g>`;
 s+=lbl(T,17,960,200,'IKHTILAF',60,'#ffd98a',8,9);
 return cam(CAM(t,d,'dut',1.04,1),s)};
SCN.count25=(t,d,T)=>{let s=bgR('space')+stars(120,t,-3,31)+rosette(960,520,400,t*3,.2);
 const n=Math.round(25*eo((T-ST[19])/2.2));
 for(let i=0;i<25;i++){const x=560+(i%5)*200,y=360+Math.floor(i/5)*130,o=i<n?1:.15;s+=glow(x,y,70,.6*o)+`<polygon transform="translate(${x},${y}) scale(.9)" fill="#ffe3a0" opacity="${o}" points="0,-46 13,-14 48,-12 20,10 30,44 0,24 -30,44 -20,10 -48,-12 -13,-14"/>`}
 s+=lb(960,230,String(n),120,'#fff6d6',1,4)+lb(960,960,'NABI · STORIES OF THE PROPHETS',40,'#ffd98a',1,6);
 return cam(CAM(t,d,'in',1,.8),s)};
SCN.listIntro=(t,d,T)=>{const u=sm((T-ST[20]-2.6)/(ST[22]-ST[20]-2.6));const idx=2*u;let s=listBG(t)+listRows2(idx,t,{0:A(T,20,.6),1:A(T,20,2)});
 const zt=sm((T-ST[22]-.5)/1.4);s+=`<circle cx="960" cy="540" r="${260+260*zt}" fill="url(#gold)" opacity="${.15+.8*zt}"/>`;
 let o=cam({z:1+.05*cl(t/d)+1.1*zt,x:0,y:0,r:-.6*zt},s);const fl=sm((T-ST[23]-.3)/1.0);if(fl>0)o+=`<rect width="1920" height="1080" fill="#fff4d0" opacity="${fl}"/>`;return o};
SCN.ageBefore=(t,d,T)=>{const dusk=sm((T-ST[26])/1.5);let s=earth(t,dusk>.5?'dusk':'dawn',{px:t*6,seed:11});
 for(let i=0;i<9;i++)s+=pr(260+i*190,990+(i%2)*20,1,'sujood','#fff',1)+(i%2?'':'');
 s+=glow(960,800,700,.18)+lbl(T,24,960,180,'LOG EK RAASTE PAR',50,'#fff3d0',4.8,6)+(dusk>0?`<rect width="1920" height="1080" fill="#1a0f26" opacity="${.3*dusk}"/>`:'')
 return cam(CAM(t,d,'out',1.15,1),s)};
SCN.fiveIdols=(t,d,T)=>{const nm=['WADD','SUWA\'','YAGHUTH','YA\'UQ','NASR'];let s=earth(t,'dusk',{seed:13,sx:1500,sy:620});
 const t0=ST[27]+1.0,step=(ST[29]-t0-.8)/5;
 for(let i=0;i<5;i++){const a=eo((T-(t0+i*step))/.9);if(a<=0)continue;const x=300+i*330;s+=`<g transform="translate(0,${(1-a)*140})" opacity="${a}">`+idol(x,940,1+.1*(i%2),i,.35)+lb(x,1040,nm[i],36,'#ffd98a',1,4)+`</g>`}
 s+=REF(T,27,'NUH · 71:23',4.5)+haze('#2a1030',.2);
 return cam(CAM(t,d,'L',1.06,1),s)};
SCN.goodmen=(t,d,T)=>{const dim=sm((T-ST[30]-5)/2),sh=A(T,31,0,1.5);let s=earth(t,'dusk',{seed:15,sx:700,sy:560});
 for(let i=0;i<5;i++)s+=Wh(360+i*190,990,1.1,i%2?'sit':'stand',1,1-.8*dim);
 s+=`<g opacity="${sh}"><path d="M1500,300 Q1700,420 1540,560 Q1380,700 1560,860" stroke="#1a0a24" stroke-width="60" fill="none" opacity=".8" filter="url(#blur8)"/><circle cx="1500" cy="470" r="9" fill="#ff5a3a"/><circle cx="1540" cy="470" r="9" fill="#ff5a3a"/></g>`;
 s+=lbl(T,30,960,170,'SAHIH AL-BUKHARI (IBN ABBAS)',40,'#ffd98a',6,5)+haze('#2a1030',.2);
 return cam(CAM(t,d,'in',1.04,1.1),s)};
SCN.statues=(t,d,T)=>{const g=A(T,32,0,2),gone=sm((T-ST[33])/3),b=sm((T-ST[33]-3)/2);let s=earth(t,'dusk',{seed:17,sx:1400,sy:600});
 for(let i=0;i<5;i++)s+=idol(260+i*350,935,.95,i,.3*g);
 s+=crowdW(10,990,1,3,t,1,1-gone,3,100,1900);
 s+=`<g opacity="${b}">`+[...Array(14)].map((_,i)=>Wh(120+i*130,1010+(i%3)*14,1,'kneel',1)).join('')+`</g>`;
 s+=lbl(T,35,960,160,'SHIRK DHEERE DHEERE AAYA',52,'#ffcf8a',4,6);
 return cam(CAM(t,d,'R',1.08,1),s)};
SCN.sent=(t,d,T)=>{let s=earth(t,'dawn',{sx:960,sy:420,seed:21});const a=A(T,36,0,2);
 s+=beam(1000,520,.85*a,t,-100,900)+`<path d="M600,1000 Q820,800 1000,780 Q1200,800 1400,1000Z" fill="#2a2030"/>`+NUH(1000,790,1.55,'stand',-1,t);
 s+=crowdW(20,1020,.85,41,t,1,1,0,100,1100);
 const dk=sm((T-ST[38])/2);if(dk>0)s+=`<rect width="1920" height="1080" fill="#0a0f2a" opacity="${.5*dk}"/>`+pcloud(500,200,3,'#1c2447',.8*dk)+pcloud(1400,160,3.2,'#1c2447',.8*dk);
 s+=REF(T,37,'AL-A\'RAF · 7:59',4.5);
 return cam(CAM(t,d,'in',1,1.2),s)};
SCN.firstQ=(t,d,T)=>{let s=bgR('space')+stars(130,t,-3,23)+rays(960,-100,12,1800,t,2,.3)+rosette(960,500,380,t*3,.18);
 s+=`<g transform="translate(960,470)">${glow(0,0,300,.6)}${ic('q',0,0,3.6,'#fff3c8',t)}</g>`+NUH(960,1000,1.2,'stand',1,t,A(T,40,0,1))+lbl(T,39,960,170,'KYA NUH PEHLE RASOOL THE?',48,'#fff3d0',5.4,5);
 return cam(CAM(t,d,'down',1.04,1),s)};
SCN.hashr=(t,d,T)=>{const a=A(T,42,0,3);let s=bgR('dusk')+glow(960,300,700,.4)+rays(960,-100,14,1900,t,2.4,.3);
 s+=`<rect x="-900" y="800" width="3800" height="600" fill="#2a1a2a"/>`;
 for(let r=0;r<5;r++)s+=crowdW(26+r*4,880+r*42,.6+r*.14,r*13,t,1,.9,r%2?3:-3,-100,2100);
 const x=960;s+=glow(x,700,300,.5*a)+NUH(x,930-a*0,1.3,'stand',1,t,.4+.6*a);
 s+=REF(T,41,'BUKHARI 3340 · 4712',4.2,150)+REF(T,42,'MUSLIM 194',4.2,230);
 return cam(CAM(t,d,'in',1,1.35),s)};
SCN.twoThings=(t,d,T)=>{let s=bgR('space')+stars(110,t,-3,27)+rosette(960,520,430,t*3,.2)+rays(960,-100,12,1800,t,2,.3);
 const a=A(T,44,0,1),b=A(T,45,0,1);
 s+=`<g opacity="${a}" transform="translate(560,500)">${glow(0,0,260,.6)}${ic('star',0,0,3,'#fff3c8',t)}${lb(0,230,'PEHLE RASOOL',46,'#fff6d6',1,5)}</g>`;
 s+=`<g opacity="${b}" transform="translate(1360,500)">${glow(0,0,260,.6)}${ic('check',0,0,3,'#7dffb0',t)}${lb(0,230,'SHUKRGUZAR BANDA',46,'#fff6d6',1,5)}</g>`;
 s+=REF(T,46,'AL-ISRA · 17:3',4.5)+Wh(960,1000,1,'stand',1,.5);
 return cam(CAM(t,d,'drift',1.03,1),s)};
SCN.dawat1=(t,d,T)=>{let s=earth(t,'dusk',{sx:1500,sy:600,seed:31,px:0});
 s+=`<path d="M300,1000 Q560,800 760,790 Q940,800 1120,1000Z" fill="#2a2030"/>`+NUH(740,800,1.5,'raise',1,t)+call(820,700,1,t)+crowdW(16,1030,.85,7,t,-1,1,0,1000,2000);
 s+=houses(930,t,'#2b2030')+REF(T,48,'SURAH NUH · 71',4.2);
 return cam(CAM(t,d,'R',1.06,1),s)};
SCN.nightday=(t,d,T)=>{const ph=(T-ST[50])/6;let s=bgR(sm((Math.sin(ph*PI*2)+1)/2)>.5?'dawn2':'night')+stars(120,t,-3,5)+sunMoon(t,960,700,720,ph);
 s+=mount(740,260,'#16204a',2,0)+dune(900,50,'#0b1230',0,3,t,6)+`<rect x="-900" y="960" width="3800" height="500" fill="#05060f"/>`;
 s+=NUH(640,975,1.6,'raise',1,t)+call(740,700,1,t)+crowdW(10,1010,.8,9,t,-1,.9,0,1000,1900);
 s+=REF(T,50,'NUH · 71:5',4.5);
 return cam(CAM(t,d,'out',1.2,1),s)};
SCN.fingers=(t,d,T)=>{let s=earth(t,'dusk',{sx:300,sy:640,seed:33,px:t*10});
 let c='';for(let i=0;i<9;i++){const x=900+i*120+Math.sin(t*.8+i)*5,y=990+(i%3)*20;c+=Wh(x,y,1+.1*(i%2),'stand',-1)+(i%3?earH(x,y,1+.1*(i%2),-1):cloakHead(x,y,1))}
 s+=c+NUH(420,1000,1.4,'raise',1,t)+glow(420,820,360,.35);
 const w=A(T,53,0,1.2);s+=`<g opacity="${w}"><rect x="0" y="0" width="1920" height="1080" fill="#0a0f2a" opacity=".35"/>`+Wh(1500,985,1.1,'stand',1)+Wh(1650,990,.9,'sit',-1)+`<circle cx="1575" cy="760" r="120" fill="url(#gold)" opacity=".4"/></g>`;
 s+=REF(T,52,'NUH · 71:7',4.5)+lbl(T,53,1580,240,'KHULKE · CHUPKE',44,'#ffd98a',4.5,6);
 return cam(CAM(t,d,'L',1.06,1),s)};
SCN.everyway=(t,d,T)=>{const ph=(T-ST[54])/3.5;let s=bgR('dawn2')+stars(100,t,-3,5)+sunMoon(t,960,760,760,ph);
 s+=mount(780,240,'#16204a',3,0)+`<rect x="-900" y="980" width="3800" height="500" fill="#05060f"/>`+NUH(960,990,1.7,'raise',1,t)+glow(960,800,420,.3);
 return cam(CAM(t,d,'up',1.12,1),s)};
SCN.hope=(t,d,T)=>{let s=earth(t,'dawn',{sx:960,sy:520,seed:37,px:0});s+=rays(960,520,16,1700,t,2.4,.4)+NUH(960,1000,1.7,'stand',1,t)+[0,1,2,3,4,5].map(i=>Wh(260+i*220+(i>2?560:0),1030,1.1,'kneel',i>2?-1:1)).join('')+call(1060,720,1,t);
 s+=REF(T,58,'NUH · 71:10-12',4.5)+lbl(T,57,960,190,'DAR NAHI, UMMEED BHI',54,'#fff3d0',4,6);
 return cam(CAM(t,d,'in',1.02,1.2),s)};
SCN.rainGarden=(t,d,T)=>{const g=A(T,60,0,3);let s=stormSky(t,.5-.3*g)+`<rect x="-900" y="700" width="3800" height="700" fill="${g>.4?'#1f5f3a':'#16204a'}"/>`;
 s+=mount(740,200,'#2f7a63',5,0)+tree(300,930,1,'#2f7a63',t,1)+tree(700,950,1.1,'#2f7a63',t,2)+tree(1500,940,1,'#2f7a63',t,3)+tree(1700,950,.9,'#2f7a63',t,4);
 s+=`<path d="M-100,1010 Q500,960 960,1010 T2000,1000" stroke="#7fd8ff" stroke-width="${10+60*g}" fill="none" opacity=".8"/>`+rain(t,150,.55)+NUH(960,990,1.3,'raise',1,t,.9);
 return cam(CAM(t,d,'R',1.05,1),s)};
SCN.signs=(t,d,T)=>{let s=bgR('dawn2')+stars(90,t,-3,2)+rays(960,700,14,1700,t,2.2,.3);
 s+=sunMoon(t,960,760,700,.12+.06*Math.sin(t*.2))+mount(800,220,'#16204a',2,0)+`<rect x="-900" y="980" width="3800" height="500" fill="#05060f"/>`+NUH(960,990,1.5,'raise',1,t);
 s+=lbl(T,61,960,170,'CHAND = NOOR · SOORAJ = CHIRAAG',46,'#fff3d0',5,5);
 return cam(CAM(t,d,'out',1.15,1),s)};
SCN.elites=(t,d,T)=>{let s=earth(t,'dusk',{sx:300,sy:620,seed:41,px:0});
 s+=`<rect x="1040" y="860" width="800" height="140" fill="#5b3a1f"/><rect x="1040" y="850" width="800" height="14" fill="#c9a863"/>`;
 const pt=A(T,65,0,.8);for(let i=0;i<5;i++)s+=Wh(1130+i*150,858,1.25,pt>.2&&i%2?'raise':'stand',-1)+crown(1130+i*150,858,1.25,-1);
 s+=crowdW(9,1030,.8,7,t,1,.9,0,100,900)+NUH(640,1000,1.4,'stand',1,t)+glow(640,860,300,.3);
 s+=REF(T,64,'HUD · 11:27',4.5);
 return cam(CAM(t,d,'L',1.05,1),s)};
SCN.truthCrowd=(t,d,T)=>{let s=earth(t,'dusk',{sx:1500,sy:600,seed:43,px:0});const g=A(T,69,0,1.5);
 s+=crowdW(30,990,.9,3,t,1,.8,2,700,2000)+crowdW(20,1040,1.1,5,t,1,.8,2,700,2000);
 s+=glow(380,800,360,.4+.3*g)+NUH(380,990,1.3,'stand',-1,t)+Wh(240,990,1,'stand',-1)+Wh(520,990,.95,'stand',-1);
 s+=lbl(T,68,960,170,'SACH KI KASAUTI BHEED NAHI',52,'#fff3d0',5,5)+REF(T,70,'ASH-SHU\'ARA · 26:111',4.2);
 return cam(CAM(t,d,'dut',1.05,1),s)};
SCN.reply1=(t,d,T)=>{let s=earth(t,'dawn',{sx:960,sy:520,seed:47,px:0});const a=A(T,73,0,1);
 s+=NUH(960,1000,1.7,'raise',1,t)+call(1060,720,1,t)+call(860,720,-1,t)+glow(960,820,450,.35);
 s+=`<g opacity="${a*FO(T,75,0)}" transform="translate(1480,520)">${glow(0,0,230,.5)}<circle r="68" fill="#e6c25a" stroke="#fff3c8" stroke-width="6"/>${ic('cross',0,0,3.4,'#ff6a5a',t)}</g>`;
 s+=REF(T,73,'HUD · 11:29',4.5)+lbl(T,73,1480,720,'KOI MAAL NAHI',44,'#ffd98a',4.5,5);
 return cam(CAM(t,d,'in',1.05,1.1),s)};
SCN.believers=(t,d,T)=>{let s=earth(t,'dusk',{sx:1500,sy:640,seed:49,px:0});
 s+=crowdW(8,1000,.9,9,t,-1,1,0,1100,1900);
 const g=A(T,75,0,1.2);s+=glow(640,830,420,.45*g)+Wh(470,990,1,'stand',1)+Wh(820,990,1,'stand',1)+Wh(380,1010,.8,'stand',1)+Wh(900,1010,.8,'stand',1)+NUH(640,990,1.4,'stand',1,t);
 s+=`<path d="M1000,700 L860,700" stroke="#ff6a5a" stroke-width="12" marker-end="none" opacity="${A(T,76)}"/>`+lbl(T,76,960,200,'AGAR MAINE UNHE NIKAL DIYA?',48,'#fff3d0',5,5);
 return cam(CAM(t,d,'R',1.07,1),s)};
SCN.refuse=(t,d,T)=>{let s=earth(t,'dawn',{sx:960,sy:560,seed:51,px:0});
 s+=NUH(700,1000,1.7,'stand',1,t)+Wh(520,1015,1.1,'stand',1)+Wh(880,1015,1.1,'stand',-1)+Wh(420,1030,.9,'stand',1)+glow(700,800,420,.4)+[0,1,2,3,4,5].map(i=>Wh(1300+i*140+((T-ST[78])*70),1020,1,'walk',-1)+crown(1300+i*140+((T-ST[78])*70),1020,1,-1)).join('')+rays(960,560,14,1700,t,2.4,.35);
 s+=lbl(T,79,960,190,'IZZAT NAHI CHHODI',54,'#fff3d0',4,6);
 return cam(CAM(t,d,'out',1.2,1),s)};
SCN.mock=(t,d,T)=>{let s=earth(t,'dusk',{sx:300,sy:640,seed:53,px:0});
 s+=NUH(520,1000,1.4,'stand',1,t);for(let i=0;i<8;i++){const x=1000+i*110,sh=Math.sin(t*9+i)*5;s+=Wh(x,1000+(i%2)*20+sh,1,'raise',-1)}
 s+=REF(T,82,'AL-MU\'MINUN · 23:25',4.5);
 return cam(CAM(t,d,'L',1.07,1),s)};
SCN.stones=(t,d,T)=>{let s=earth(t,'dusk',{sx:300,sy:640,seed:55,px:0});const a=A(T,83,0,.5);
 s+=NUH(520,1000,1.5,'stand',1,t)+crowdW(8,1020,.95,20,t,-1,1,0,1000,1900);
 for(let i=0;i<9;i++){const p=((t*.5+rnd(i)*2)%1),x=1100-p*500,y=900-Math.sin(p*PI)*260+p*80;s+=`<circle cx="${x}" cy="${y}" r="${12+rnd(i+3)*8}" fill="#6c5f6e" opacity="${a}"/>`}
 s+=REF(T,83,'ASH-SHU\'ARA · 26:116',4.5);
 return cam({...CAM(t,d,'drift',1.08,1),x:Math.sin(t*20)*3},s)};
SCN.years=(t,d,T)=>{const a=A(T,86,0,1);let s=bgR('space')+stars(150,t,-3,61)+rosette(960,520,430,t*3,.22)+rays(960,-100,14,1900,t,2.4,.4);
 const n=T<ST[87]?'1000 − 50':String(Math.round(950*eo((T-ST[87])/1.1)));
 s+=glow(960,520,520,.6*a)+lb(960,560,n,T<ST[87]?150:210,'#fff6d6',a,6)+lb(960,760,'YEARS',54,'#ffd98a',a,12)+REF(T,86,'AL-ANKABUT · 29:14',4.5);
 s+=Wh(300,1000,1,'stand',1,.7)+Wh(1620,1000,1,'stand',-1,.7);
 return cam(CAM(t,d,'in',1,1.2),s)};
SCN.clarify=(t,d,T)=>{let s=bgR('space')+stars(100,t,-3,19)+rosette(960,540,420,t*3,.16);
 const a=A(T,91,0,1),b=A(T,92,0,1),c=A(T,93,0,1),e=A(T,94,0,1);
 s+=`<g opacity="${a}" transform="translate(500,520)">${glow(0,0,260,.55)}${ic('book',0,0,3,'#fff3c8',t)}${lb(0,220,'QURAN: 950 SAAL',44,'#fff6d6',1,5)}</g>`;
 s+=`<g opacity="${b}" transform="translate(1400,520)">${glow(0,0,220,.3)}${ic('q',0,0,3,'#aab6dd',t)}${lb(0,220,'UMR · NUBUWWAT?',44,'#c9d4ff',1,5)}</g>`;
 s+=`<g opacity="${c*(1-.6*e)}" transform="translate(960,800)">${scroll(0,0,.7)}${lb(0,170,'HAKIM · RIWAYAT',38,'#ffd98a',1,5)}</g>`;
 s+=lbl(T,94,960,190,'DARJA PAKKA NAHI',52,'#ff9a8a',5,6);
 return cam(CAM(t,d,'drift',1.03,1),s)};
SCN.gens=(t,d,T)=>{const ph=(T-ST[95])/4;let s=bgR('dawn2')+stars(80,t,-3,5)+sunMoon(t*4,960,780,780,t*.8);
 s+=mount(790,220,'#16204a',3,0)+houses(960,t,'#1a1a30')+`<rect x="-900" y="975" width="3800" height="500" fill="#05060f"/>`;
 for(let k=0;k<3;k++){const g=((T*.45+k*.33)%1);s+=crowdW(9,1000+k*20,.8+.1*k,k*9,t,1,Math.sin(g*PI),6,0,1900)}
 s+=lb(960,200,'950',130,'#fff6d6',.9,4);
 return cam(CAM(t,d,'out',1.2,1),s)};
SCN.inherit=(t,d,T)=>{let s=earth(t,'dusk',{sx:1500,sy:640,seed:57,px:0});
 s+=`<path d="M1300,1000 Q1480,860 1620,850 Q1760,860 1900,1000Z" fill="#2a2030"/>`+NUH(1640,858,.9,'stand',-1,t,.9);
 s+=Wh(500,990,1.3,'stand',1)+Wh(640,1000,.8,'stand',1)+`<path d="M560,820 Q900,700 1360,780" stroke="#ffd98a" stroke-width="5" fill="none" stroke-dasharray="12 12" opacity="${A(T,98)}"/>`;
 s+=lbl(T,98,960,180,'"IS AADMI KI MAT SUNNA"',54,'#fff3d0',5,5)+REF(T,99,'NUH · 71:27',4.5);
 return cam(CAM(t,d,'R',1.06,1),s)};
SCN.khabar=(t,d,T)=>{const a=A(T,101,0,2.5);let s=bgR('night')+stars(180,t,-2,71)+glow(960,400,600,.25);
 s+=mount(820,260,'#0b1230',3,0)+`<rect x="-900" y="960" width="3800" height="500" fill="#05060f"/>`+beam(960,420,.9*a,t,-100,960);
 s+=NUH(960,985,1.7,T<ST[103]?'stand':'kneel',1,t)+REF(T,102,'HUD · 11:36',4.5);
 return cam(CAM(t,d,'in',1.02,1.3),s)};
SCN.dua=(t,d,T)=>{let s=bgR('night')+stars(180,t,-2,73)+rays(960,-100,12,1700,t,2,.2);
 s+=mount(820,260,'#0b1230',5,0)+`<rect x="-900" y="960" width="3800" height="500" fill="#05060f"/>`+glow(960,760,520,.3)+NUH(960,985,1.8,'raise',1,t)+orbs(14,t,500,1400,200,980,'#fff3c8',.8);
 s+=REF(T,104,'NUH · 71:26',4.2)+REF(T,107,'AL-QAMAR · 54:10',4.5);
 return cam(CAM(t,d,'up',1.1,1),s)};
SCN.tired=(t,d,T)=>{let s=bgR('night')+stars(150,t,-1,75)+pcloud(500,300,3,'#1c2447',.7)+pcloud(1400,240,3.4,'#1c2447',.7);
 s+=mount(840,240,'#0b1230',7,0)+`<rect x="-900" y="970" width="3800" height="500" fill="#05060f"/>`+NUH(960,990,1.6,'sit',1,t)+glow(960,850,300,.25)+lbl(T,108,960,210,'MAIN MAGHLOOB HO GAYA HU',48,'#fff3d0',5,5);
 return cam(CAM(t,d,'out',1.28,1),s)};
SCN.stormStart=(t,d,T)=>{const k=sm((T-ST[110])/(ST[112]-ST[110]));let s=stormSky(t,.5+.5*k);
 s+=mount(840,240,'#0b1230',5,0)+`<rect x="-900" y="960" width="3800" height="500" fill="#05060f"/>`;
 for(let i=0;i<7;i++){const x=200+i*250,h=A(T,111,i*.12,1.4);s+=`<path d="M${x-16},980 Q${x},${980-480*h} ${x+16},980" fill="#9fd8ff" opacity="${.85*h}"/>`+`<ellipse cx="${x}" cy="978" rx="${40+30*h}" ry="12" fill="#9fd8ff" opacity="${.6*h}"/>`}
 s+=rain(t,60+160*k,.55)+bolt(900,3,t)+beam(960,300,A(T,112,0,1.5)*.8,t,-100,960)+NUH(960,985,1.5,'stand',1,t)+REF(T,111,'AL-QAMAR · 54:11-12',4.5);
 return cam(CAM(t,d,'dut',1.06,1),s)};
SCN.buildOrder=(t,d,T)=>{const p=.15+.55*sm((T-ST[113])/(ST[117]-ST[113]));let s=earth(t,'dawn',{sx:300,sy:640,seed:81,px:0});
 s+=ark(1000,1000,1.1,p,t,0)+NUH(520,1000,1.4,'stand',1,t)+Wh(1500,1000,1,'walk',-1)+Wh(1650,1005,.9,'stand',-1)+Wh(300,1010,.9,'stand',1);
 s+=REF(T,113,'HUD · 11:37',4.2)+REF(T,115,'AL-QAMAR · 54:13',4.5)+lbl(T,115,960,200,'TAKHTE AUR KEELEIN',50,'#ffd98a',4.5,6);
 return cam(CAM(t,d,'L',1.12,1),s)};
SCN.sizes=(t,d,T)=>{let s=earth(t,'dusk',{sx:300,sy:640,seed:83,px:0});s+=ark(960,1000,1.35,1,t,0);
 const a=A(T,117,0,1),b=A(T,118,0,1),c=A(T,119,0,1);
 s+=`<g opacity="${a}"><path d="M300,1060 L1620,1060 M300,1040 L300,1080 M1620,1040 L1620,1080" stroke="#ffd98a" stroke-width="5" stroke-dasharray="12 10"/><g transform="translate(960,520)">${glow(0,0,200,.5)}${ic('q',0,0,3.4,'#fff3c8',t)}</g></g>`;
 s+=`<g opacity="${b}" transform="translate(460,480)">${ic('tree',0,0,2.6,'#fff3c8',t)}${ic('q',90,-60,1.4,'#fff3c8',t)}</g><g opacity="${c}" transform="translate(1460,480)">${ic('book',0,0,2.4,'#fff3c8',t)}${ic('cross',70,-60,1.8,'#ff6a5a',t)}</g>`;
 s+=lbl(T,117,960,190,'NAAP QURAN MEIN NAHI',52,'#fff3d0',4.5,6);
 return cam(CAM(t,d,'in',1.05,1),s)};
SCN.picture=(t,d,T)=>{let s=earth(t,'dusk',{sx:1600,sy:620,seed:85,px:0});
 s+=ark(1000,1005,1.5,1,t,0)+NUH(460,1000,.9,'stand',1,t)+haze('#2a1030',.2);
 s+=REF(T,122,'HUD · 11:38',4.5)+lbl(T,120,960,170,'KHUSHKI MEIN KASHTI',54,'#fff3d0',4.5,6);
 return cam(CAM(t,d,'out',1.35,1),s)};
SCN.mockers=(t,d,T)=>{let s=earth(t,'dusk',{sx:300,sy:640,seed:87,px:0});const w=A(T,125,0,2);
 s+=ark(1250,1000,1,1,t,0)+NUH(500,1000,1.5,'stand',1,t)+crowdW(7,1040,1,13,t,-1,1,10,0,1200);
 s+=`<rect width="1920" height="1080" fill="#0a0f2a" opacity="${.4*w}"/>`+`<path d="M-100,800 Q400,${760-w*100} 960,820 T2000,780" stroke="#1f4f9a" stroke-width="${30*w}" fill="none" opacity="${w}"/>`;
 return cam(CAM(t,d,'R',1.08,1),s)};
SCN.tandoor=(t,d,T)=>{const g=A(T,127,.6,2.4);let s=earth(t,'dusk',{sx:300,sy:640,seed:89,px:0});
 s+=ark(1300,1000,.9,1,t,0)+tentOven(560,1000,1.6,g,t)+sea(t,1060-g*180,16,'#2a5fb0',.9,1)+NUH(380,1000,1.4,'stand',1,t)+REF(T,127,'HUD · 11:40',4.5)+rain(t,80,.4);
 return cam(CAM(t,d,'in',1.05,1.2),s)};
SCN.tandoorViews=(t,d,T)=>{let s=bgR('space')+stars(100,t,-3,41)+rosette(960,540,420,t*3,.15);
 s+=`<g transform="translate(500,560)">${glow(0,0,260,.4)}${tentOven(0,150,1.7,.4+.3*Math.sin(t*2),t)}${lb(0,330,'HAQEEQI TANDOOR',38,'#ffd98a',1,5)}</g>`;
 s+=`<g transform="translate(1400,560)">${glow(0,0,260,.4)}`+[...Array(5)].map((_,i)=>`<path d="M${-120+i*60},150 Q${-120+i*60},${-40-Math.sin(t*3+i)*40} ${-110+i*60},${-90}" stroke="#9fd8ff" stroke-width="14" fill="none"/>`).join('')+`${lb(0,330,'ZAMEEN KE CHASHME',38,'#ffd98a',1,5)}</g>`;
 s+=ic('q',960,200,2.6,'#fff3c8',t);
 return cam(CAM(t,d,'drift',1.03,1),s)};
SCN.pairs=(t,d,T)=>{const p=cl((T-ST[132])/(ST[136]-ST[132]));let s=stormSky(t,.5)+`<rect x="-900" y="930" width="3800" height="500" fill="#10183a"/>`+sea(t,1010,14,'#1f4f9a',.8,1);
 s+=ark(1400,960,1.05,1,t,0)+`<path d="M700,1010 L1160,900" stroke="#7b5230" stroke-width="14"/>`;
 for(let i=0;i<8;i++){const q=cl(p*1.3-i*.11),x=140+q*980,y=1010-Math.max(0,x-700)*.24;if(q>0&&q<1)s+=animal(x,y,.55,i,1,t)+animal(x-90,y+4,.5,i,1,t)}
 for(let i=0;i<4;i++){const q=cl(p*1.1-.5-i*.07),x=100+q*1000,y=1010-Math.max(0,x-700)*.24;if(q>0&&q<1)s+=Wh(x,y,.9,'walk',1)}
 s+=rain(t,100,.45)+NUH(820,1000,1.2,'stand',1,t)+REF(T,132,'HUD · 11:40',4.5);
 const n=A(T,135,0,.8);s+=`<g opacity="${n}">${lb(300,200,'8 · 80 · 72 ?',90,'#fff3d0',1,6)}${lb(300,270,'TAFSEER RIWAYAT · PAKKI NAHI',32,'#ffd98a',1,4)}</g>`;
 return cam(CAM(t,d,'L',1.08,1),s)};
SCN.bismillah=(t,d,T)=>{const lift=sm((T-ST[138])/8);let s=stormSky(t,.7)+sea(t,880-lift*30,30,'#0a1840',1,1.2)+sea(t,940-lift*30,26,'#12306a',.9,1.4,2);
 s+=ark(960,880-lift*60+Math.sin(t*1.2)*8,1.1,1,t,Math.sin(t*.9)*2)+NUH(840,760-lift*60,.7,'stand',1,t,.95)+rain(t,140,.5)+bolt(400,5,t);
 s+=sea(t,1010,24,'#1f4f9a',.8,1.6,5)+REF(T,138,'HUD · 11:41',4.2)+(A(T,139)>.01?lb(960,200,'BISMILLAHI MAJREHA WA MURSAHA',46,'#fff6d6',A(T,139),5):'');
 return cam(CAM(t,d,'in',1.05,1.2),s)};
SCN.waves=(t,d,T)=>{let s=stormSky(t,1);
 const bob=Math.sin(t*1.3)*30;s+=sea(t,720,90,'#0a1840',1,1.1,0)+ark(960,640+bob,1.1,1,t,Math.sin(t*1.3)*6)+sea(t,800,70,'#12306a',.95,1.2,2)+sea(t,900,60,'#1f4f9a',.95,1.4,4)+rain(t,200,.6)+bolt(500,2,t,1.4)+bolt(1500,6,t);
 s+=REF(T,142,'HUD · 11:42',4.5);
 return cam({...CAM(t,d,'dut',1.08,1.5),y:Math.sin(t*1.3)*10},s)};
SCN.callSon=(t,d,T)=>{let s=stormSky(t,1)+sea(t,880,50,'#0a1840',1,1.2)+`<path d="M1300,1100 Q1520,760 1700,740 Q1860,760 2000,1100Z" fill="#2a2030"/>`;
 s+=ark(560,860+Math.sin(t*1.3)*10,.85,1,t,Math.sin(t*1.3)*3)+NUH(740,720,.8,'raise',1,t)+Wh(1660,750,.9,'stand',-1)+sea(t,960,40,'#12306a',.9,1.4,2)+rain(t,160,.55)+bolt(1000,4,t);
 s+=lbl(T,145,960,170,'"HAMARE SAATH SAWAAR HO JA"',50,'#fff3d0',4.5,5);
 return cam(CAM(t,d,'R',1.06,1),s)};
SCN.sonMount=(t,d,T)=>{const rise=sm((T-ST[147])/(ST[149]-ST[147]));let s=stormSky(t,1)+`<path d="M1000,1200 Q1400,500 1700,380 Q1900,480 2100,1200Z" fill="#2a2030"/>`;
 s+=sea(t,1000-rise*430,36,'#12306a',.95,1.3,2)+Wh(1660,420+(1-rise)*500+rise*160,.9,'stand',-1)+ark(480,820+Math.sin(t*1.3)*10,.8,1,t,3)+rain(t,160,.55)+bolt(900,7,t);
 s+=lbl(T,147,960,160,'"MAIN PAHAD KI PANAH LOONGA"',48,'#fff3d0',4.5,5)+REF(T,148,'HUD · 11:43',4.2);
 return cam(CAM(t,d,'up',1.06,1),s)};
SCN.bigWave=(t,d,T)=>{const w=sm((T-ST[149])/3.2);let s=stormSky(t,1)+sea(t,880,40,'#0a1840',1,1.2);
 s+=ark(400,830,.8,1,t,2)+Wh(1600,560,.9,'stand',-1,1-w)+`<g transform="translate(${1500-w*700},${1000-w*560}) scale(${1+w*.8})"><path d="M-400,500 Q-380,-180 -60,-180 Q160,-220 260,-60 Q300,60 420,500Z" fill="#1f4f9a"/><path d="M-60,-180 Q160,-220 260,-60" stroke="#cfeaff" stroke-width="12" fill="none"/></g>`;
 s+=bolt(1000,5,t)+rain(t,160,.55)+`<rect width="1920" height="1080" fill="#000" opacity="${.25*sm((T-ST[149]-3)/1.2)}"/>`;
 return cam({...CAM(t,d,'dut',1.08,1.4),x:Math.sin(t*14)*4*(w>.3?1:0)},s)};
SCN.pause=(t,d,T)=>{let s=stormSky(t,.7)+sea(t,880,30,'#0a1840',1,.8)+sea(t,950,26,'#12306a',.9,1,2);
 s+=ark(960,830+Math.sin(t)*8,1,1,t,Math.sin(t*.8)*2)+rain(t,70,.35);
 s+=`<g transform="translate(1500,420)" opacity="${A(T,150,0,1)}">${glow(0,0,200,.4)}${ic('q',0,0,3,'#fff3c8',t)}</g>`;
 s+=lbl(T,151,960,170,'BETE KA NAAM QURAN MEIN NAHI',48,'#fff3d0',5.4,5);
 return cam(CAM(t,d,'out',1.2,1),s)};
SCN.wife=(t,d,T)=>{let s=earth(t,'night',{seed:91,sx:1500,sy:300});s+=NUH(640,1000,1.5,'stand',1,t)+Wh(1380,1000,1.4,'stand',-1,.55);
 s+=`<path d="M860,820 L1200,820" stroke="#ffd98a" stroke-width="5" stroke-dasharray="14 14" opacity="${A(T,154,0,1)}"/>`+`<g transform="translate(1030,760)" opacity="${A(T,154,.8,1)}">${ic('cross',0,0,1.8,'#ff6a5a',t)}</g>`;
 s+=REF(T,154,'AT-TAHRIM · 66:10',4.5)+lbl(T,153,960,170,'BEEWI KA NAAM NAHI',48,'#fff3d0',5.4,5);
 return cam(CAM(t,d,'in',1.04,1.1),s)};
SCN.samHam=(t,d,T)=>{let s=bgR('space')+stars(120,t,-3,45)+rosette(960,540,420,t*3,.14);
 const nm=['SAM','HAM','YAFITH'];for(let i=0;i<3;i++){const x=480+i*480,a=A(T,155,i*.5,.8);s+=`<g opacity="${a*(1-.4*A(T,156,0,1))}" transform="translate(${x},700)">${glow(0,-100,200,.3)}${Wh(0,0,1.3,'stand',1)}${lb(0,60,nm[i],42,'#ffd98a',1,6)}</g>`}
 s+=`<g opacity="${A(T,156,0,1)}" transform="translate(960,360)">${ic('cross',0,0,3,'#ff6a5a',t)}</g>`+lbl(T,156,960,220,'ZAEEF HADEES · QURAN NAHI',48,'#ff9a8a',5,5)+lbl(T,155,960,170,'MASHHOOR NAAM',48,'#fff3d0',5,5);
 return cam(CAM(t,d,'drift',1.03,1),s)};
SCN.father=(t,d,T)=>{let s=stormSky(t,.9)+sea(t,900,40,'#0a1840',1,1.2);
 s+=ark(960,840+Math.sin(t*1.2)*10,1.2,1,t,Math.sin(t*1.2)*3)+NUH(1180,740,.8,'raise',-1,t)+sea(t,980,34,'#12306a',.9,1.4,2)+rain(t,150,.5)+bolt(500,3,t)+REF(T,158,'HUD · 11:45',4.5);
 return cam(CAM(t,d,'in',1.05,1.3),s)};
SCN.answer=(t,d,T)=>{const a=A(T,161,0,2);let s=stormSky(t,1-.5*a)+sea(t,900,34,'#0a1840',1,1,0);
 s+=beam(960,300,.85*a,t,-100,860)+ark(960,840+Math.sin(t)*8,1.1,1,t,0)+NUH(1020,730,.8,'kneel',1,t)+sea(t,980,30,'#12306a',.9,1.2,2)+rain(t,100-60*a,.4)+Wh(1560,980,.7,'stand',-1,.25);
 s+=lbl(T,162,960,170,'WOH TERE GHAR WALON MEIN SE NAHI',46,'#fff3d0',5,5);
 return cam(CAM(t,d,'dut',1.05,1),s)};
SCN.refuge=(t,d,T)=>{let s=stormSky(t,.5)+sea(t,900,24,'#0a1840',1,.8);
 s+=ark(960,840+Math.sin(t*.8)*8,1.1,1,t,0)+NUH(980,730,.85,'kneel',1,t)+glow(980,700,300,.3)+sea(t,980,22,'#12306a',.9,1,2)+rain(t,50,.3)+REF(T,166,'HUD · 11:47',4.5);
 return cam(CAM(t,d,'out',1.25,1),s)};
SCN.bond=(t,d,T)=>{let s=bgR('space')+stars(120,t,-3,15)+rosette(960,540,420,t*3,.16);
 const a=A(T,168,0,1),b=A(T,170,0,1),br=sm((T-ST[169]-1)/1.5);
 s+=NUH(960,800,1.4,'stand',1,t)+Wh(300,800,1.2,'stand',1,.5)+Wh(1620,800,1.2,'stand',-1)+Wh(1500,820,.9,'stand',-1)+Wh(1740,820,.9,'stand',-1);
 s+=`<path d="M420,560 L${860-(500)*br*.4},560" stroke="#ff6a5a" stroke-width="8" stroke-dasharray="${br>.5?'8 20':'0'}" opacity="${a}"/>`+`<g opacity="${br}" transform="translate(620,560)">${ic('cross',0,0,1.6,'#ff6a5a',t)}</g>`;
 s+=`<path d="M1060,560 L1520,560" stroke="#ffd98a" stroke-width="14" opacity="${b}"/>`+glow(1290,560,200,.5*b)+lbl(T,169,300,420,'KHOON',44,'#ff9a8a',4,6)+lbl(T,170,1300,420,'IMAAN + AMAL',48,'#ffd98a',5,6);
 return cam(CAM(t,d,'in',1.02,1),s)};
SCN.ends=(t,d,T)=>{const rec=sm((T-ST[174])/(ST[176]-ST[174])),a=A(T,172,0,2);let s=bgR('dawn')+stars(40,t,-2,8)+glow(960,640,700,.4*a)+rays(960,640,14,1800,t,2.4,.3*a);
 s+=pcloud(500,220,3,'#6a5a8a',.5*(1-a))+pcloud(1400,180,3.2,'#6a5a8a',.5*(1-a))+sea(t,900-rec*40,22,'#2a5fb0',.9,.8)+ark(960,860-rec*40+Math.sin(t)*6,1.2,1,t,Math.sin(t*.7)*1.5)+sea(t,980,18,'#1f4f9a',.9,1,2);
 s+=REF(T,173,'HUD · 11:44',4.5)+lbl(T,175,960,170,'PAANI GHAT GAYA',54,'#fff3d0',4,6);
 return cam(CAM(t,d,'R',1.08,1),s)};
SCN.judi=(t,d,T)=>{let s=bgR('dawn')+stars(30,t,-2,8)+glow(1500,560,700,.5)+rays(1500,560,16,1900,t,2.4,.4);
 s+=mount(820,300,'#7a5a8a',2,0)+`<path d="M300,1100 Q800,520 1100,420 Q1380,520 1900,1100Z" fill="#2a2030"/>`+ark(1100,430,.8,1,t,-6);
 const dn=A(T,177,.5,2);for(let i=0;i<6;i++)s+=Wh(1260+i*70-dn*260,440+i*14+dn*120,.6,'walk',1,.5+.5*dn)+Wh(1000+i*50,470,.55,'stand',1,dn);
 s+=sea(t,1010,14,'#2a5fb0',.9,.8)+REF(T,178,'AL-JUDI',4.2)+REF(T,179,'HUD · 11:48',4.2,230);
 return cam(CAM(t,d,'up',1.1,1),s)};
SCN.question=(t,d,T)=>{let s=bgR('space')+stars(140,t,-3,16)+rosette(960,520,520,t*3,.12)+rays(960,-100,12,1800,t,2,.3);
 s+=globe(960,560,300,t,0,0)+`<g transform="translate(1500,280)" opacity="${A(T,180,.5,1)}">${ic('q',0,0,3.2,'#fff3c8',t)}</g>`+lbl(T,180,960,170,'PURI DUNIYA YA IS ILAAQE PAR?',50,'#fff3d0',5,5);
 return cam(CAM(t,d,'in',1,.9),s)};
SCN.sides=(t,d,T)=>{let s=bgR('space')+stars(140,t,-3,17)+rosette(960,520,500,t*3,.12);
 const pa=A(T,185,0,1.5),fa=A(T,184,0,1.5);
 s+=globe(480,520,230,t,0,fa)+globe(1440,520,230,t,pa,0);
 s+=lbl(T,184,480,860,'IBN KATHIR · BAGHAWI',42,'#ffd98a',5,5)+lbl(T,184,480,920,'POORI DUNIYA',38,'#fff3d0',5,5)+lbl(T,185,1440,860,'IBN ATIYYAH',42,'#ffd98a',6,5)+lbl(T,185,1440,920,'ILAAQAI',38,'#fff3d0',6,5)+lbl(T,186,1440,990,'NUH KI QAUM KE LIYE',34,'#c9d4ff',99,4);
 return cam(CAM(t,d,'drift',1.03,1),s)};
SCN.args=(t,d,T)=>{let s=bgR('space')+stars(140,t,-3,18)+rosette(960,520,500,t*3,.12);
 const a=A(T,187,0,1),b=A(T,188,0,1),c=A(T,189,0,1);
 s+=globe(960,520,260,t,0,0)+lbl(T,187,960,860,'"ARD" = ZAMEEN, BINA HAD KE',46,'#fff3d0',5,5)+`<g opacity="${A(T,188,0,1)}">${lb(960,940,'FAISLA NAHI, SABAQ',54,'#ffd98a',1,6)}</g>`;
 return cam(CAM(t,d,'in',1,1.1),s)};
SCN.sign=(t,d,T)=>{let s=bgR('night')+stars(200,t,-2,81)+glow(960,300,600,.3);
 s+=mount(840,340,'#0b1230',3,0)+`<path d="M400,1100 Q900,560 1100,520 Q1300,560 1700,1100Z" fill="#14182e"/>`+ark(1100,530,.7,.9,t,-4)+`<rect x="-900" y="990" width="3800" height="500" fill="#05060f"/>`;
 s+=REF(T,192,'AL-QAMAR · 54:15',4.5)+lbl(T,191,960,170,'EK NISHAANI',58,'#fff3d0',5,8);
 return cam(CAM(t,d,'up',1.08,1),s)};
SCN.peace=(t,d,T)=>{let s=earth(t,'dawn',{sx:960,sy:500,seed:97,px:0});
 s+=rays(960,500,16,1800,t,2.4,.5)+`<path d="M600,1000 Q820,780 960,760 Q1100,780 1320,1000Z" fill="#2a2030"/>`+NUH(960,770,1.7,'stand',1,t);
 s+=REF(T,193,'AS-SAFFAT · 37:75',4.2)+REF(T,194,'37:79 · SALAM',4,230)+REF(T,195,'37:81',3.4,310);
 return cam(CAM(t,d,'out',1.3,1),s)};
SCN.hadith=(t,d,T)=>{let s=bgR('space')+stars(110,t,-3,52)+rays(960,-100,12,1800,t,2,.3)+rosette(960,520,420,t*3,.16);
 s+=scroll(960,540,1.6)+REF(T,197,'MUSNAD AHMAD · 7101 / 6583',5,160)+lbl(T,198,960,900,'SAHIH ISNAD (AL-ARNA\'UT · DAR AL-SALAM)',38,'#7dffb0',5,4);
 return cam(CAM(t,d,'in',1,1),s)};
SCN.deathbed=(t,d,T)=>{let s=bgR('teal2')+`<rect x="-900" y="900" width="3800" height="500" fill="#1a1410"/>`+lamp(960,540,1.3,t);
 s+=NUH(960,945,1.5,'sit',1,t)+Wh(520,960,1.2,'sit',1)+Wh(700,970,1,'sit',1)+Wh(1320,960,1.2,'sit',-1)+Wh(1480,970,1,'sit',-1)+glow(960,800,700,.3);
 s+=lbl(T,199,960,200,'WASIYAT',64,'#ffd98a',8,10);
 return cam(CAM(t,d,'in',1.02,1.2),s)};
SCN.twoCmd=(t,d,T)=>{let s=bgR('space')+stars(130,t,-3,53)+rosette(960,520,460,t*3,.14)+rays(960,-100,12,1800,t,2,.3);
 const a=A(T,201,0,1),b=A(T,202,0,1),c=A(T,203,0,1),br=sm((T-ST[201]-3)/2);
 s+=`<g transform="translate(960,420)" opacity="${a*FO(T,202,0)}">`+[...Array(7)].map((_,i)=>`<circle r="${60+i*38}" fill="none" stroke="#ffd98a" stroke-width="${6-br*4}" stroke-dasharray="${br>.5?'30 20':'0'}" opacity="${.9-i*.08}"/>`).join('')+glow(0,0,160,.7)+`</g>`+lbl(T,201,960,880,'LA ILAHA ILLALLAH',66,'#fff6d6',99,8);
 s+=`<g opacity="${b*FO(T,203,0)}">${orbs(30,t,300,1600,100,950,'#fff3c8',1)}${lb(960,480,'SUBHANALLAHI WA BIHAMDIHI',62,'#fff6d6',1,6)}${lb(960,580,'HAR CHEEZ KI DUA',40,'#ffd98a',1,6)}</g>`;
 s+=`<g opacity="${c}"><g transform="translate(560,520)">${glow(0,0,200,.4)}${ic('cross',0,0,3,'#ff6a5a',t)}${lb(0,220,'SHIRK',54,'#fff6d6',1,8)}</g><g transform="translate(1360,520)">${glow(0,0,200,.4)}${ic('cross',0,0,3,'#ff6a5a',t)}${lb(0,220,'GHAMAND',54,'#fff6d6',1,8)}</g></g>`;
 return cam(CAM(t,d,'drift',1.03,1),s)};
SCN.kibr=(t,d,T)=>{let s=earth(t,'dusk',{sx:300,sy:640,seed:101,px:0});
 s+=Wh(960,820,1.9,'stand',1)+`<rect x="760" y="832" width="400" height="160" fill="#2a1a2a"/>`+crowdW(8,1030,.55,3,t,1,1,0,200,1700);
 s+=`<g opacity="${A(T,205,0,1)*FO(T,206,0)}" transform="translate(1500,420)">${glow(0,0,180,.4)}${ic('q',0,0,2.4,'#fff3c8',t)}</g><g opacity="${A(T,206,0,.8)}" transform="translate(1500,420)">${ic('cross',0,0,2.4,'#ff6a5a',t)}</g>`;
 s+=lbl(T,207,960,170,'HAQ KO THUKRANA · LOGON KO HAQEER SAMJHNA',42,'#fff3d0',5,3);
 return cam(CAM(t,d,'dut',1.05,1),s)};
SCN.revisit=(t,d,T)=>{let s=earth(t,'dusk',{seed:105,sx:960,sy:560,px:0})+crowdW(22,1030,.8,3,t,1,.75,3,0,1920)+haze('#2a1030',.25);
 const a=A(T,208,0,1),b=A(T,209,0,1),c=A(T,210,0,1),e=A(T,211,0,1);
 s+=`<g opacity="${a}" transform="translate(500,620)">${idol(0,200,.9,0,.3)}${lb(0,300,'SHIRK',50,'#ffd98a',1,8)}</g><g opacity="${c}" transform="translate(1420,620)">${Wh(0,200,1.5,'stand',1)}${lb(0,300,'GHAMAND',50,'#ffd98a',1,8)}</g>`;
 s+=`<g opacity="${b}" transform="translate(960,380)">${glow(0,0,240,.5)}${ic('cross',0,0,1.4,'#ff6a5a',t)}${lb(0,160,'DONO ONE CAUSE',1,'#fff',0,1)}</g>`;
 s+=lbl(T,211,960,170,'GAREEBON KO DEKH KAR EIMAAN NAHI LAAYE',40,'#fff3d0',5,3);
 return cam(CAM(t,d,'in',1.02,1),s)};
SCN.lessons=(t,d,T)=>{let s=earth(t,'dawn',{sx:960,sy:540,seed:103,px:0});
 const ic5=[['hour','1 · SABR',215],['q','2 · BHEED NAHI SACH',218],['inf','3 · IMAAN KA RISHTA',220],['q','4 · ILM NA HO TO RUJU',221],['tree','5 · SHIRK CHHOTE QADMON SE',222]];
 s+=NUH(560,1000,1.5,'stand',1,t)+rays(960,540,16,1700,t,2.4,.35);
 let cur=0;ic5.forEach((x,i)=>{if(T>=ST[x[2]])cur=i});const x=ic5[cur];const a=A(T,x[2],0,.8);
 s+=`<g opacity="${a}" transform="translate(1400,420)">${glow(0,0,260,.5)}${ic(x[0],0,0,3.2,'#fff3c8',t)}</g>`+lb(960,250,x[1],56,'#fff6d6',a,5);
 return cam(CAM(t,d,'out',1.15,.9),s)};
SCN.listBack=(t,d,T)=>{const sc=sm((T-ST[227]-.2)/1.6);let s=listBG(t)+listRows2(1+2.4*sc,t,{0:A(T,224,0,.5),1:A(T,225,0,.5),2:A(T,226,0,.5)});
 s+=lbl(T,227,960,960,'ABHI TOH BOHOT KUCH BACHA HAI',44,'#ffd98a',4,6);
 return cam({z:1+.04*cl(t/d),x:0,y:0,r:0},s)};
SCN.aad=(t,d,T)=>{let s=bgR('dusk')+glow(1500,560,600,.5)+rays(1500,560,14,1800,t,2.4,.35);
 s+=dune(820,80,'#7a3a5a',0,2,t,5)+dune(900,60,'#3a1a30',200,5,t,8)+`<rect x="-900" y="980" width="3800" height="500" fill="#120810"/>`;
 const pl=A(T,230,0,2);s+=pillars(1300,900,.8,9,pl)+NUH(480,990,1.5,'stand',1,t)+crowdW(10,1010,.8,6,t,-1,1,0,900,1900);
 s+=REF(T,228,'NEXT: HUD (AS)',4.2)+REF(T,230,'IRAM · PILLARS',4.5,230);
 return cam(CAM(t,d,'R',1.07,1),s)};
SCN.mighty=(t,d,T)=>{let s=bgR('dusk')+glow(960,560,700,.4);
 s+=dune(880,60,'#3a1a30',0,5,t,6)+pillars(960,920,1.1,11,1)+`<rect x="-900" y="980" width="3800" height="500" fill="#120810"/>`;
 for(let i=0;i<6;i++)s+=Wh(160+i*300,1010,2.1,i%2?'stand':'raise',1);
 s+=lbl(T,231,960,170,'HUMSE ZYADA TAQATWAR KAUN?',58,'#fff3d0',5,6)+(T>ST[232]?`<rect width="1920" height="1080" fill="#120810" opacity="${.2*sm((T-ST[232])/2)}"/>`:'');
 return cam(CAM(t,d,'out',1.2,1),s)};
SCN.cloud=(t,d,T)=>{const k=sm((T-ST[233])/(ST[236]-ST[233]));let s=bgR('dusk')+glow(1500,600,500,.4*(1-k));
 s+=dune(880,60,'#3a1a30',0,5,t,6)+`<rect x="-900" y="980" width="3800" height="500" fill="#120810"/>`;
 s+=`<g transform="translate(${1800-k*900},${300+k*20}) scale(${1+k*1.4})">${pcloud(0,0,2.4,'#2a1a3a',.9)}${pcloud(-120,40,1.8,'#1a1028',.9)}</g>`;
 s+=crowdW(14,1010,.9,7,t,1,1,0,100,1800);for(let i=0;i<5;i++)s+=Wh(300+i*300,1000,1,'raise',1);
 s+=REF(T,233,'AL-AHQAF · 46:24',4.5);
 return cam(CAM(t,d,'dut',1.06,1),s)};
SCN.windQ=(t,d,T)=>{const k=sm((T-ST[236])/(ST[238]-ST[236]));let s=bgR('night')+stars(60,t,-2,9)+pcloud(960,300,6+k*3,'#1a1028',.95)+pcloud(300,260,4,'#1a1028',.9)+pcloud(1600,240,4.4,'#1a1028',.9);
 s+=[...Array(30)].map((_,i)=>`<path d="M${(rnd(i)*2400+t*900*(1+rnd(i+2)))%2400-200},${200+rnd(i+1)*700} q60,-30 140,0" stroke="#cfd6ff" stroke-width="3" fill="none" opacity=".35"/>`).join('');
 s+=dune(900,50,'#120810',0,5,t,6)+pillars(960,960,.9,9,1)+`<g transform="translate(960,420)" opacity="${A(T,236,.6,1)}">${glow(0,0,300,.5)}${ic('q',0,0,4,'#fff3c8',t)}</g>`;
 s+=lbl(T,238,960,980,'AGLI VIDEO: PROPHET HUD (AS)',50,'#ffd98a',4,6);
 return cam({...CAM(t,d,'in',1.04,1.3),x:Math.sin(t*14)*3*k},s)};
SCN.comment=(t,d,T)=>{let s=bgR('space')+stars(150,t,-3,62)+rosette(960,520,480,t*3,.18)+rays(960,-100,12,1800,t,2,.3)+orbs(26,t,200,1700,100,1000,'#fff3c8',.9);
 for(let i=0;i<5;i++){const x=360+i*300,y=520+Math.sin(t*2+i)*24,a=A(T,239,i*.25,.6);s+=`<g opacity="${a}" transform="translate(${x},${y})">${glow(0,0,150,.4)}${ic('bubble',0,0,1.2,'#fff3c8',t)}</g>`}
 s+=lbl(T,239,960,260,'COMMENT MEIN BATAO',70,'#fff6d6',8,8)+lbl(T,240,960,860,'AGLA NABI KAUN?',60,'#ffd98a',99,8)+lbl(T,242,960,960,'ALLAH HAFIZ',50,'#fff6d6',99,10);
 return cam(CAM(t,d,'in',1,.8),s)};
// ---- timeline (sentence index -> scene) ----
const SB=[[0,'recap'],[3,'idolsRise'],[5,'lone'],[8,'fewmany'],[10,'stormTease'],[11,'title'],[14,'sources'],[17,'ikhtilaf'],[19,'count25'],[20,'listIntro'],[24,'ageBefore'],[27,'fiveIdols'],[29,'goodmen'],[32,'statues'],[36,'sent'],[39,'firstQ'],[41,'hashr'],[43,'twoThings'],[47,'dawat1'],[50,'nightday'],[52,'fingers'],[54,'everyway'],[56,'hope'],[59,'rainGarden'],[61,'signs'],[63,'elites'],[68,'truthCrowd'],[71,'reply1'],[75,'believers'],[78,'refuse'],[81,'mock'],[83,'stones'],[85,'years'],[90,'clarify'],[95,'gens'],[98,'inherit'],[101,'khabar'],[104,'dua'],[108,'tired'],[110,'stormStart'],[113,'buildOrder'],[117,'sizes'],[120,'picture'],[123,'mockers'],[126,'tandoor'],[129,'tandoorViews'],[132,'pairs'],[137,'bismillah'],[142,'waves'],[144,'callSon'],[147,'sonMount'],[149,'bigWave'],[150,'pause'],[153,'wife'],[155,'samHam'],[157,'father'],[161,'answer'],[165,'refuge'],[168,'bond'],[172,'ends'],[177,'judi'],[180,'question'],[184,'sides'],[187,'args'],[191,'sign'],[193,'peace'],[196,'hadith'],[199,'deathbed'],[200,'twoCmd'],[204,'kibr'],[208,'revisit'],[214,'lessons'],[223,'listBack'],[228,'aad'],[231,'mighty'],[233,'cloud'],[236,'windQ'],[239,'comment']];
const SBT=SB.map(([p,n],k)=>({a:ST[p],b:k+1<SB.length?ST[SB[k+1][0]]:DUR-3.6,n,f:SCN[n]}));SBT[0].a=0;SBT.push({a:DUR-3.6,b:DUR,n:'end',f:SC.end});
SBT.forEach(x=>{if(!x.f)console.log('MISSING scene',x.n)});
function renderAt(t){OV.length=0;let k=SBT.findIndex(x=>t<x.b);if(k<0)k=SBT.length-1;const S=SBT[k],T=t;let s=S.f(t-S.a,S.b-S.a,T);
 if(k>0&&t-S.a<.7){const P=SBT[k-1];s=`<g>${P.f(t-P.a,P.b-P.a,T)}</g><g opacity="${sm((t-S.a)/.7)}">${s}</g>`}
 s=DEFS+s+`<rect width="${W}" height="${H}" fill="url(#vig)"/>${OV.join('')}<rect width="${W}" height="${H}" filter="url(#grain)"/>`;
 const fd=t<.5?1-t/.5:(t>DUR-.8?cl((t-(DUR-.8))/.8):0);if(fd>0)s+=`<rect width="${W}" height="${H}" fill="#000" opacity="${fd}"/>`;
 document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;return true}

// ===== DIRECTOR: shots, camera presets, foreground, transitions =====
const NOFG=new Set(['end','title','listIntro','listBack','count25','recap','sources']);
const SHOTS=[];
SBT.forEach((S,k)=>{const len=S.b-S.a;const L=S.a<16?2.4:(S.a<70?3.4:4.4);let n=Math.max(1,Math.round(len/L));if(S.n==='end')n=1;
 for(let j=0;j<n;j++)SHOTS.push({a:S.a+len*j/n,b:S.a+len*(j+1)/n,k,j,n,nm:S.n})});
const TRN=[null];
for(let m=1;m<SHOTS.length;m++){const sb=SHOTS[m].k!==SHOTS[m-1].k;
 if(sb){const ty=['zoom','flash','whip','slide'][(m*3+1)%4];TRN.push({t:ty,d:ty==='whip'?.32:(ty==='slide'?.5:.5),sb:1})}
 else{const ty=['cut','whip','cut','flash'][m%4];TRN.push({t:ty,d:ty==='cut'?.16:(ty==='whip'?.3:.42),sb:0})}}
const PC=(i,p)=>{const e=sm(p);switch(i){
 case 0:return{z:1+.16*e,x:0,y:0,r:0};
 case 1:return{z:1.55,x:-330+120*e,y:70,r:-.6*e};
 case 2:return{z:1.5,x:330-120*e,y:-30,r:.8*e};
 case 3:return{z:1.32,x:0,y:130,r:-3+4*e};
 case 4:return{z:1.42-.37*e,x:80*(1-e),y:-90*(1-e),r:2*(1-e)};
 default:return{z:1.25+.06*e,x:-90*e,y:-150+170*e,r:1.5-2*e}}};
const fgL=(t,seed)=>{let s='';for(let i=0;i<46;i++){const x=-80+i*48,ed=Math.pow(Math.abs(x-960)/960,2.2),h=26+ed*(120+rnd(i+seed)*110),sw=Math.sin(t*1.4+i*.7+seed)*10*(ed+.3);
  s+=`<path d="M${x-9},1110 Q${x+sw*.5},${1080-h*.6} ${x+sw},${1080-h} Q${x+sw*.5+6},${1080-h*.5} ${x+9},1110Z"/>`}
 let m='';for(let i=0;i<30;i++){const x=(rnd(i+seed*3)*2200+t*(8+rnd(i)*14))%2200-150,y=((rnd(i+seed*5)*1300-t*(10+rnd(i+2)*22))%1300+1300)%1300-100,r=1.2+rnd(i+7)*3.6;m+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff4d6" opacity="${.18+.3*rnd(i+11)*(.6+.4*Math.sin(t*2+i))}"/>`}
 return `<g transform="translate(960,1080) scale(1.14) translate(-960,-1080)"><g fill="#03050a" opacity=".86">${s}</g></g>${m}`};
function shotSvg(sh,t){const S=SBT[sh.k];let s=S.f(t-S.a,S.b-S.a,t);const p=cl((t-sh.a)/(sh.b-sh.a));
 const pi=sh.n===1?(sh.k%2?4:0):((sh.j*5+sh.k*2)%6);const c=PC(pi,p);
 return cam(c,s+(NOFG.has(S.n)?'':fgL(t,sh.k)))}
function trans(ty,q,P,N){const e=sm(q);switch(ty){
 case'cut':return `<g transform="translate(960,540) scale(${1+.07*(1-e)}) translate(-960,-540)">${N}</g>`;
 case'whip':return q<.5?`<g transform="translate(${-2400*sm(q*2)*sm(q*2)},0)" filter="url(#blur8)">${P}</g>`:`<g transform="translate(${2400*(1-sm(q*2-1))*(1-sm(q*2-1))},0)" filter="url(#blur8)">${N}</g>`;
 case'flash':{const o=q<.35?q/.35:1-(q-.35)/.65;return (q<.35?P:N)+`<rect x="-100" y="-100" width="2200" height="1300" fill="#fff3d6" opacity="${.92*o}"/>`}
 case'zoom':return `<g opacity="${1-e}" transform="translate(960,540) scale(${1+1.3*e}) translate(-960,-540)">${P}</g><g opacity="${e}" transform="translate(960,540) scale(${.72+.28*e}) translate(-960,-540)">${N}</g>`;
 case'slide':return `<g transform="translate(${-420*e},0)">${P}</g><g transform="translate(${1920*(1-e)},0)"><rect x="-30" y="0" width="30" height="1080" fill="#000" opacity=".5"/>${N}</g>`}
 return N}
window.CUTS=SHOTS.map((x,m)=>m?{t:x.a,ty:TRN[m].t,sb:TRN[m].sb}:null).filter(Boolean);
function renderAt(t){OV.length=0;let m=SHOTS.findIndex(x=>t<x.b);if(m<0)m=SHOTS.length-1;const sh=SHOTS[m];let s=shotSvg(sh,t);
 if(m>0){const q=(t-sh.a)/TRN[m].d;if(q<1)s=trans(TRN[m].t,q,shotSvg(SHOTS[m-1],t),s)}
 s=DEFS+s+`<rect width="${W}" height="${H}" fill="url(#vig)"/>${OV.join('')}<rect width="${W}" height="${H}" filter="url(#grain)"/>`;
 const fd=t<.5?1-t/.5:(t>DUR-.8?cl((t-(DUR-.8))/.8):0);if(fd>0)s+=`<rect width="${W}" height="${H}" fill="#000" opacity="${fd}"/>`;
 document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;return true}
