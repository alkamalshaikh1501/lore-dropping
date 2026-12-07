const W=1920,H=1080,DUR=1254.264000;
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
</defs>`;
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

const ST=[0.0, 1.7, 5.07, 9.76, 14.46, 15.93, 20.22, 23.35, 25.81, 27.48, 32.02, 36.37, 42.51, 44.34, 47.42, 49.46, 51.84, 54.69, 58.03, 60.89, 64.27, 66.8, 69.15, 74.22, 76.63, 81.77, 85.12, 89.8, 94.37, 97.71, 100.51, 108.85, 117.56, 123.33, 128.15, 129.87, 134.33, 135.55, 137.8, 139.89, 142.91, 148.39, 152.15, 155.14, 159.25, 166.0, 168.57, 170.21, 171.3, 176.35, 179.13, 182.55, 184.15, 185.97, 186.86, 189.21, 190.64, 193.35, 196.93, 199.36, 203.98, 210.99, 214.23, 221.09, 224.28, 228.61, 229.88, 232.96, 236.06, 237.73, 241.65, 246.23, 248.79, 251.71, 260.12, 263.9, 273.21, 275.58, 277.88, 278.7, 281.31, 291.7, 296.37, 299.6, 302.53, 307.19, 311.82, 316.63, 318.36, 324.7, 328.95, 331.17, 334.14, 340.57, 346.07, 351.7, 354.71, 361.63, 368.88, 370.98, 373.03, 376.81, 378.66, 379.43, 385.97, 389.16, 393.34, 397.24, 402.23, 403.47, 407.77, 414.79, 419.82, 422.24, 425.1, 435.13, 439.94, 447.43, 449.66, 452.94, 454.47, 455.81, 461.75, 467.15, 471.46, 476.55, 480.15, 485.94, 489.28, 492.67, 495.66, 496.49, 500.7, 503.26, 510.16, 511.3, 513.17, 520.95, 525.84, 528.68, 530.57, 532.17, 537.42, 541.16, 546.61, 551.23, 554.62, 557.78, 559.5, 561.03, 564.03, 566.06, 569.25, 578.78, 584.75, 590.0, 594.16, 599.28, 603.04, 605.33, 609.98, 614.01, 615.67, 618.17, 621.64, 625.79, 630.78, 632.89, 634.49, 638.66, 641.24, 645.74, 654.7, 663.49, 666.95, 670.41, 672.99, 676.04, 679.3, 681.17, 682.87, 688.1, 698.46, 702.8, 707.49, 710.02, 714.7, 716.97, 722.3, 725.82, 733.14, 738.22, 746.4, 753.81, 757.87, 762.13, 766.21, 768.0, 772.47, 777.32, 781.69, 784.43, 785.78, 787.67, 797.51, 805.63, 807.1, 808.51, 812.63, 815.36, 827.52, 831.44, 834.24, 836.49, 841.38, 852.15, 858.78, 862.96, 867.96, 871.79, 881.72, 891.22, 892.03, 894.35, 899.31, 901.55, 905.52, 909.22, 914.46, 917.56, 921.66, 927.73, 930.82, 938.67, 949.62, 952.38, 954.63, 959.34, 963.75, 968.5, 974.79, 977.51, 979.32, 986.82, 993.3, 997.4, 1004.84, 1008.72, 1015.55, 1017.53, 1019.06, 1025.48, 1031.44, 1035.48, 1038.24, 1041.94, 1044.85, 1046.47, 1048.46, 1053.1, 1056.45, 1059.1, 1063.9, 1069.75, 1071.45, 1074.71, 1078.6, 1085.8, 1093.23, 1097.16, 1101.63, 1104.43, 1110.33, 1114.08, 1118.35, 1121.63, 1126.06, 1129.01, 1133.27, 1135.59, 1136.89, 1138.39, 1143.84, 1146.46, 1147.92, 1150.06, 1153.05, 1155.22, 1160.51, 1163.57, 1168.07, 1173.49, 1176.21, 1179.33, 1184.14, 1185.69, 1187.29, 1189.89, 1193.57, 1196.17, 1201.51, 1206.79, 1210.67, 1214.28, 1216.24, 1226.41, 1232.58, 1237.19, 1238.94, 1242.65, 1243.49, 1251.33];const CAPS=[[0, "", "Assalamu alaykum, guys!"], [1, "", "Welcome to the new series from Lore Dropping: The Islamic Chronicles"], [2, "", "Our first journey: Stories of the Prophets"], [3, "", "One by one, in order, from the Qur'an and authentic Hadith alone"], [4, "", "Here is our complete list."], [5, "", "The Prophets whose stories we'll tell in this series"], [6, "", "So many names, and a whole world behind each one."], [7, "", "But today, we stop at the first name."], [8, "", "Prophet Adam, peace be upon him."], [9, "", "His story doesn't begin where you think."], [10, "", "Not with his arrival on Earth, but with a question before it."], [11, "a", "A question the angels asked,"], [11, "b", "and an answer that holds the biggest secret of every human story."], [12, "", "First, let me be clear."], [13, "", "In this video, we keep three things separate."], [14, "", "One: what the Qur'an itself tells us."], [15, "", "Two: what is in authentic Hadith."], [16, "", "Three: what later scholars explained."], [17, "", "Where something isn't certain, I'll say so clearly."], [18, "", "And Allah, we will never show."], [19, "", "We tell the story through atmosphere, light and earth."], [20, "", "Now, to the announcement."], [21, "", "Surah Al-Baqarah, verse 30."], [22, "", "Allah tells the angels: \"I will make upon the earth a successive authority.\""], [23, "", "Meaning: I am going to place a Khalifa on Earth."], [24, "", "In Arabic, khalifa means one coming after another, a successor."], [25, "", "Scholars explained its meaning a little differently."], [26, "", "Ibn Kathir: one generation after another."], [27, "", "Others: one who judges between people."], [28, "", "We'll only say: this is the word in the verse."], [29, "", "And here comes the angels' reply."], [30, "a", "\"Will You place on Earth one who causes corruption"], [30, "b", "and sheds blood, while we glorify You and declare Your purity?\""], [31, "a", "Will You create one who spreads corruption and bloodshed,"], [31, "b", "while we praise You and call You pure?"], [32, "", "Ibn Kathir: not an objection or envy, but a question to understand the wisdom."], [33, "", "And the Qur'an says elsewhere: angels never disobey Allah's command."], [34, "", "Now notice something."], [35, "", "Allah didn't answer with a long argument."], [36, "", "Just one sentence."], [37, "", "\"Indeed, I know that which you do not know.\""], [38, "", "Meaning: I know what you don't know."], [39, "", "In this one sentence, the whole story turns."], [40, "", "The angels saw one side of the human. Allah knew the whole."], [41, "", "Then the Qur'an tells us something very special."], [42, "", "Verse 31: \"And He taught Adam the names, all of them.\""], [43, "", "Allah taught Adam all the names."], [44, "", "Then He placed those things before the angels,"], [45, "", "\"Tell Me their names, if you are truthful.\""], [46, "", "This is about knowledge."], [47, "", "What did the angels say?"], [48, "", "Verse 32: \"Exalted are You; we have no knowledge except what You taught us.\""], [49, "", "\"Indeed, You are the Knowing, the Wise.\""], [50, "", "Glory to You. We only know what You taught us."], [51, "", "Here you see the humility of the angels."], [52, "", "No stubbornness. No argument."], [53, "", "A straight answer."], [54, "", "Now the question: what were those \"names\"?"], [55, "", "Scholars differ on this."], [56, "", "Some: the names of everything."], [57, "", "Others: the identity and qualities of things."], [58, "", "The Qur'an itself gives no detail."], [59, "", "So no one can say exactly what the names were, and neither will I."], [60, "", "Verse 33: \"O Adam, inform them of their names.\""], [61, "", "Adam told them their names."], [62, "", "Then Allah said: \"Did I not tell you that I know the unseen of the heavens and the earth?\""], [63, "", "\"And I know what you reveal and what you have concealed.\""], [64, "", "Did I not tell you? I know the unseen of the heavens and the earth."], [65, "", "So far, the story is clear."], [66, "", "An announcement. A question. An answer."], [67, "", "But one question remains, the root of this whole story."], [68, "", "What was this human made of?"], [69, "", "The Qur'an says something truly astonishing about it."], [70, "", "And then comes a command that one refused to obey."], [71, "", "So what was this human made of?"], [72, "", "The Qur'an answers, and not in just one place."], [73, "", "Al-Hijr 26: \"We did certainly create man out of clay from an altered black mud.\""], [74, "", "We created man from black, altered, muddy clay."], [75, "", "Sad 71: Allah tells the angels, \"I am going to create a human being from clay.\""], [76, "", "I am going to create a human from clay."], [77, "", "Both verses say the same thing."], [78, "", "The foundation is clay."], [79, "", "Now, a Hadith about this clay."], [80, "", "Abu Musa al-Ash'ari (RA) reports that the Prophet (SAW) said: Allah created Adam from one handful taken from the whole Earth."], [81, "", "So the children of Adam come in all kinds, just like the soil of the Earth."], [82, "", "Some light, some dark, some in between."], [83, "", "Some gentle, some harsh, some good, some bad."], [84, "", "This Hadith is in Sunan Abi Dawud, graded Sahih by Al-Albani."], [85, "", "The Hadith links people's colours and natures to that same soil."], [86, "", "Then comes the verse that makes you think the most."], [87, "", "Surah Sad, verse 75."], [88, "", "Allah asks Iblis: \"What prevented you from prostrating to that which I created with My hands?\""], [89, "", "What stopped you from bowing to what I created with My hands?"], [90, "", "But what does \"hands\" mean here?"], [91, "", "Scholars have taken different approaches."], [92, "", "One: accept the word as it came, and Allah is not like any creation."], [93, "", "Others: it means Allah's power and special care."], [94, "", "We side with neither, and we will draw no picture or form."], [95, "", "Surah Al-Hijr, verse 29."], [96, "", "\"When I have proportioned him and breathed into him of My created soul,\""], [97, "", "\"then fall down to him in prostration.\""], [98, "", "Here, two things appear together."], [99, "", "On one side: clay, the earth."], [100, "", "On the other: the soul, connected to Allah."], [101, "", "A human is the meeting of these two."], [102, "", "So what is this soul?"], [103, "", "Surah Al-Isra, verse 85: people asked the Prophet (SAW) about it."], [104, "", "The answer: \"The soul is of the affair of my Lord.\""], [105, "", "\"And mankind have not been given of knowledge except a little.\""], [106, "", "The soul belongs to my Lord's affair, and your knowledge is little."], [107, "", "So whatever anyone says about the soul's reality, the Qur'an itself drew a limit."], [108, "", "Now, one more Hadith."], [109, "", "Sahih al-Bukhari, from Abu Hurairah (RA)."], [110, "", "When Allah created Adam, his height was sixty cubits."], [111, "", "A cubit is a forearm's length, about 45 to 50 centimetres."], [112, "", "That's roughly 27 to 30 metres."], [113, "", "This is only an estimate. The Hadith says just \"sixty cubits\"."], [114, "", "In the same Hadith, Allah told Adam: go greet those angels and listen to their reply."], [115, "", "Adam said \"As-salamu alaykum\", and they replied and added \"wa rahmatullah\"."], [116, "", "Whoever enters Paradise will be in Adam's form, and human height has shrunk ever since."], [117, "", "This is in the Hadith, not the Qur'an."], [118, "", "So we present it as a Hadith."], [119, "", "When was Adam created?"], [120, "", "The Qur'an gives no date."], [121, "", "But a Hadith in Sahih Muslim: the best day the sun rose on is Friday."], [122, "", "On this day Adam was created, entered Paradise, and was sent out."], [123, "", "So Friday is not an ordinary day. It is the day of the whole human story."], [124, "", "Now the clay was ready, the soul breathed in, the angels called to prostrate."], [125, "", "But the very next moment, a voice of refusal rose."], [126, "", "Al-Hijr 30 and 31: the Qur'an tells us plainly."], [127, "", "\"So the angels prostrated, all of them entirely.\""], [128, "", "\"Except Iblis; he refused to be with those who prostrated.\""], [129, "", "All the angels prostrated. Not one was left."], [130, "", "Except Iblis."], [131, "", "He refused to be with those who prostrated."], [132, "", "First, who was Iblis?"], [133, "", "Al-Kahf 50: the angels prostrated, except Iblis."], [134, "", "\"He was of the jinn.\""], [135, "", "So Iblis was from the jinn."], [136, "", "Al-Hijr 27: the jinn were created earlier, from \"scorching fire\"."], [137, "", "Scholars differ on his status among the angels."], [138, "", "We say only: the Qur'an calls him a jinn."], [139, "", "Now Allah questioned him."], [140, "", "Surah Al-Hijr, verse 32."], [141, "", "\"O Iblis, what is the matter with you, that you are not with those who prostrate?\""], [142, "", "Why are you not with those who prostrate?"], [143, "", "And in Sad 75, further:"], [144, "", "\"Were you arrogant, or were you among the haughty?\""], [145, "", "Notice: Allah gave him a chance to explain."], [146, "", "And now the answer, the real story."], [147, "", "Surah Sad, verse 76."], [148, "", "\"I am better than him.\""], [149, "", "\"You created me from fire and created him from clay.\""], [150, "", "I am better than him."], [151, "", "You made me from fire, and him from clay."], [152, "", "And in Al-Hijr 33, he said:"], [153, "", "\"I would never prostrate to a human You created from altered black mud.\""], [154, "", "Notice: Iblis did not deny that Allah exists."], [155, "", "His objection wasn't to the wisdom of the command, but to his own greatness."], [156, "", "Sad 74 says it clearly:"], [157, "", "\"He was arrogant and became among the disbelievers.\""], [158, "", "The verse itself gives the reason: arrogance."], [159, "", "Iblis's own argument was a comparison: I am better."], [160, "", "Think how one comparison changed an entire path."], [161, "", "Now came Allah's decree."], [162, "", "Al-Hijr 34 and 35."], [163, "", "\"Then get out of it, for indeed, you are expelled.\""], [164, "", "\"And indeed, upon you is the curse until the Day of Recompense.\""], [165, "", "Leave. You are expelled, and cursed until the Day of Judgment."], [166, "", "But the story doesn't end here."], [167, "", "Iblis asked for something."], [168, "", "He asked for respite, until the day all are raised."], [169, "", "And Allah granted him respite."], [170, "", "And then he said something that applies to all of human history."], [171, "", "Al-A'raf 16 and 17: \"Since You let me go astray, I will lie in wait for them on Your straight path.\""], [172, "", "\"Then I will come to them from before them and from behind them, from their right and from their left.\""], [173, "", "\"And You will not find most of them grateful.\""], [174, "", "Note: this is Iblis's own claim, his own oath."], [175, "", "Do not take it as Allah's decree."], [176, "", "The Qur'an quotes it from his own tongue."], [177, "", "And so, a struggle began within human life."], [178, "", "Now the story enters Paradise."], [179, "", "There was one restriction, just one."], [180, "", "And from there begins the story that people still feel inside themselves."], [181, "", "Al-Baqarah 35: Allah said, you and your wife, live in Paradise and eat freely from wherever you wish."], [182, "", "But He set one restriction: \"Do not approach this tree,\""], [183, "", "\"or you will be among the wrongdoers.\""], [184, "", "A few things must be made clear."], [185, "", "First: the Qur'an does not name Adam's wife."], [186, "", "She is called \"zawj\", a mate, a spouse."], [187, "", "The name \"Hawwa\" comes from Hadith and Tafsir narrations, not the Qur'an."], [188, "", "Second: which tree? The Qur'an is silent."], [189, "", "Wheat, grapes, figs appear in some narrations, but none is authentically proven."], [190, "", "So we say only: it was a tree he was forbidden."], [191, "", "Third: where was this Paradise, in the heavens or a garden on Earth? Scholars differ, and we won't pick a side."], [192, "", "Allah had already warned Adam, Ta-Ha 117 to 119."], [193, "", "\"O Adam, indeed this is an enemy to you and to your wife.\""], [194, "", "\"So let him not remove you from Paradise, lest you suffer.\""], [195, "", "He is an enemy to you both. Don't let him get you expelled."], [196, "", "And the promise of Paradise was clear too."], [197, "", "\"You will not be hungry therein, nor unclothed,\""], [198, "", "\"and you will not be thirsty therein, nor suffer the sun's heat.\""], [199, "", "No hunger, no lack of clothing, no thirst, no scorching sun."], [200, "", "No lack. No hardship."], [201, "", "And yet, he came."], [202, "", "Surah Ta-Ha, verse 120."], [203, "", "\"Then Satan whispered to him: O Adam, shall I direct you to the tree of eternity and a possession that will not deteriorate?\""], [204, "", "Satan whispered: shall I show you the tree of eternal life and a kingdom that never ends?"], [205, "", "Look carefully at his method."], [206, "", "He didn't show fear."], [207, "", "He showed desire, what a human craves from within."], [208, "", "Eternal life, and power that never fades."], [209, "", "Al-A'raf 20 and 21: he said, your Lord forbade this tree only so you wouldn't become angels or immortals."], [210, "", "And he swore: I am a sincere well-wisher to you."], [211, "", "Then came what is in Ta-Ha 121."], [212, "", "\"And Adam disobeyed his Lord and erred.\""], [213, "", "Adam disobeyed his Lord and slipped."], [214, "", "Before that, verse 115, Allah says:"], [215, "", "\"We had taken a covenant from Adam before, but he forgot, and We found no determination in him.\""], [216, "", "So the verse speaks of forgetting, and of no firm resolve."], [217, "", "We add nothing of our own, only what the verse says."], [218, "", "The Qur'an describes what followed."], [219, "", "Al-A'raf 22: when they tasted the tree, their shame became apparent, and they began to cover themselves with the leaves of Paradise."], [220, "", "And at that moment their Lord called to them: Did I not forbid you that tree? Did I not say Satan is your clear enemy?"], [221, "", "Here is the turning point."], [222, "", "The mistake was made, but the story doesn't end here."], [223, "", "Because in the very next verse comes something that became humanity's greatest hope."], [224, "", "Surah Al-Baqarah, verse 37."], [225, "", "\"Then Adam received from his Lord some words, and He accepted his repentance.\""], [226, "", "\"Indeed, He is the Accepting of repentance, the Merciful.\""], [227, "", "Adam learned some words from his Lord, and Allah accepted his repentance."], [228, "", "The verse says only that he received some words."], [229, "", "What were these words? Scholars differ."], [230, "", "Ibn Kathir explains them through the du'a in Al-A'raf 23."], [231, "", "He also narrated other reports from Ibn Abbas."], [232, "", "\"Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us,\""], [233, "", "\"we will surely be among the losers.\""], [234, "", "In this du'a, there is no excuse and no blame on anyone."], [235, "", "Only an admission of the mistake."], [236, "", "Then Ta-Ha 122, the heart of this whole story."], [237, "", "\"Then his Lord chose him and turned to him in forgiveness and guided him.\""], [238, "", "His Lord chose him, forgave him, and guided him."], [239, "", "Notice: verse 121 has the slip, and the very next verse has choice, forgiveness and guidance."], [240, "", "Even after the mistake, Allah did not abandon Adam."], [241, "", "Then a command came too."], [242, "", "Al-Baqarah 36 and Al-A'raf 24: go down, some of you enemies to others."], [243, "", "\"On the earth you will have a place of settlement and provision for a time.\""], [244, "", "A place to settle on Earth, and provision for a time."], [245, "", "Al-A'raf 25: \"Therein you will live, and therein you will die,\""], [246, "", "\"and from it you will be brought forth.\""], [247, "", "The story of the Khalifa announced in verse 30 now continues on Earth."], [248, "", "And at the descent, a promise was made."], [249, "", "Surah Ta-Ha, verse 123."], [250, "", "\"Whoever follows My guidance will neither go astray nor suffer.\""], [251, "", "Whoever follows My guidance won't go astray in the world, nor suffer in the Hereafter."], [252, "", "From the moment he came to Earth, the human was not left alone."], [253, "", "The promise of guidance came from day one."], [254, "", "After this, the Qur'an mentions two sons of Adam."], [255, "", "Surah Al-Ma'idah, verses 27 to 30."], [256, "", "Each offered a sacrifice."], [257, "", "One was accepted, the other not."], [258, "", "The one not accepted threatened to kill his brother."], [259, "", "The reply: \"Indeed, Allah only accepts from the righteous.\""], [260, "", "Allah accepts only from the God-fearing."], [261, "", "And the brother said: I will not raise my hand against you, because I fear Allah."], [262, "", "Still, his own nafs drove him to kill his brother, and he became among the losers."], [263, "", "Another thing to clarify."], [264, "", "The Qur'an calls them \"two sons of Adam\" and gives no names."], [265, "", "The names Habil and Qabil come from Tafsir narrations."], [266, "", "Ibn Kathir relates the event with these names, and says many early and later scholars hold this view."], [267, "", "What was offered isn't detailed in the Qur'an, so we only take what the verse itself says."], [268, "", "Now back to that first question the angels asked."], [269, "", "\"Will You place upon it one who causes corruption and sheds blood?\""], [270, "", "And the answer was: \"I know that which you do not know.\""], [271, "", "Looking back across the centuries, the human story holds both:"], [272, "", "forgetting, falling, and then repentance, return and guidance."], [273, "", "Adam's story isn't only the story of the first human."], [274, "", "It is the story of every human who falls and returns."], [275, "", "So that was the story of Prophet Adam, the first human."], [276, "", "Who fell, returned, and was chosen by Allah."], [277, "", "And look, the first name on our list now has a tick."], [278, "", "But look further down the list."], [279, "", "So many names remain."], [280, "", "There is still so much left."], [281, "", "Are you enjoying this Islamic series from Lore Dropping? Tell us in the comments."], [282, "", "Your opinion will help us make it better."], [283, "", "Now, the next name."], [284, "", "Prophet Idris, peace be upon him."], [285, "", "He is mentioned very little in the Qur'an, only in two places."], [286, "", "But what is there carries great weight."], [287, "", "Maryam 56: \"And mention in the Book, Idris.\""], [288, "", "\"Indeed, he was a man of truth and a prophet.\""], [289, "", "Mention Idris in the Book. He was truthful, and a prophet."], [290, "", "And in the very next verse is a line that has made scholars think to this day."], [291, "", "\"And We raised him to a high station.\""], [292, "", "We lifted him to a lofty place."], [293, "", "Al-Anbiya 85 counts him with Ismail and Dhul-Kifl."], [294, "", "\"All were of the patient.\""], [295, "", "All of them were among the patient."], [296, "", "And that is all the Qur'an says."], [297, "", "His city, his people, his era: nothing is told."], [298, "", "Later books carry many popular stories."], [299, "", "Some call him the first to write, some a knower of the stars, some a tailor."], [300, "", "But all of this is from Tafsir and historical narrations, not the Qur'an or authentic Hadith."], [301, "", "So we treat them not as fact, only as narration."], [302, "", "Now the question that has puzzled this story the most."], [303, "", "What was this \"high station\", really?"], [304, "", "On the night of Isra, the Prophet (SAW) met Idris, who said: \"Welcome, pious prophet and pious brother.\""], [305, "", "Ibn Kathir reports from Mujahid: the high station means the fourth heaven."], [306, "", "While Al-Hasan and some scholars said it means Paradise."], [307, "", "So scholars hold two views on this."], [308, "", "So what do you think? To which station was he raised?"], [309, "", "Tell us in the comments."], [310, "", "In the next part we open Idris's full story, with things that might make you stop."], [311, "", "InshaAllah, see you in the next part."]];

// ===== helpers =====
const PI=Math.PI,A=i=>ST[i];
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
function hum(x,y,s,pose='stand',col='#07070f',fl=1){const H=(cx,cy,r=22)=>`<circle cx="${cx}" cy="${cy}" r="${r}"/>`;let b='';
 if(pose==='stand')b=H(0,-176)+`<path d="M-30,-150 Q0,-166 30,-150 L58,0 L-58,0Z"/><path fill="none" stroke-width="16" stroke-linecap="round" d="M-30,-146 L-46,-66 M30,-146 L46,-66"/>`;
 else if(pose==='raise')b=H(0,-176)+`<path d="M-30,-150 Q0,-166 30,-150 L58,0 L-58,0Z"/><path fill="none" stroke-width="15" stroke-linecap="round" d="M-28,-142 L-64,-208 M28,-142 L64,-208"/>`;
 else if(pose==='kneel')b=H(6,-120,21)+`<path d="M-26,-96 Q6,-110 34,-96 L62,0 L-62,0Z"/><path fill="none" stroke-width="14" stroke-linecap="round" d="M30,-94 L56,-40"/>`;
 else if(pose==='bow')b=H(62,-66,19)+`<path d="M-44,0 L-32,-80 Q10,-116 52,-82 L64,-48 L74,0Z"/>`;
 else if(pose==='lie')b=H(-84,-16,17)+`<path d="M-66,0 L92,0 Q100,-28 64,-32 L-62,-30Z"/>`;
 else if(pose==='sit')b=H(0,-128,21)+`<path d="M-28,-104 Q0,-118 28,-104 L76,0 L-76,0Z"/>`;
 else if(pose==='walk')b=H(4,-176)+`<path d="M-26,-150 Q4,-166 34,-150 L56,0 L-44,0Z"/><path fill="none" stroke-width="15" stroke-linecap="round" d="M-26,-146 L-52,-84 M34,-146 L58,-92"/>`;
 return `<g transform="translate(${x},${y}) scale(${s*fl},${s})" fill="${col}" stroke="${col}">${b}</g>`}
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
const REF=(T,i,tx,dur=4.5,y=140)=>{const a=eo((T-ST[i])/.6)*(1-sm((T-ST[i]-dur)/.5));return a<=0?'':`<g opacity="${a}"><rect x="${960-tx.length*13-30}" y="${y-44}" width="${tx.length*26+60}" height="68" rx="34" fill="#000" opacity=".5"/>${lb(960,y,tx,34,'#ffd98a',1,6)}</g>`};

// ===== scenes part 1 =====
const crescent=(x,y,s,o)=>`<g opacity="${o}" transform="translate(${x},${y}) scale(${s})">${glow(0,0,160,.8)}<path d="M20,-70 A70,70 0 1 0 20,70 A54,54 0 1 1 20,-70Z" fill="#fff3c8"/><polygon transform="translate(62,-4) scale(.5)" fill="#fff3c8" points="0,-46 13,-14 48,-12 20,10 30,44 0,24 -30,44 -20,10 -48,-12 -13,-14"/></g>`;
const SC={};
SC.title=(t,d,T)=>{let s=sA(cl(t/d)*5.6);
 s+=`<g opacity="${eo((t-2.4)/1.2)}">${rosette(960,470,170,t*8,.6)}</g>`+ttl(t,3.0,99,'THE ISLAMIC CHRONICLES',500,92,'#ffe0a0',10)+ttl(t,4.2,99,'A LORE DROPPING SERIES',590,34,'#ffffff',9,FS);
 s+=ttl(t,6.4,99,'STORIES OF THE PROPHETS (AS)',700,44,'#ffd98a',5,FS);
 const c=1-sm((t-1.9)/.6);if(c>0)s+=crescent(960,420,1.6,c);return s};
SC.list=(t,d,T)=>sList(t*1.45);
SC.hall=(t,d,T)=>{QT=8.2;return sHall(t*.66)};
SC.src=(t,d,T)=>{const p=cl(t/d),pp=i=>pop(T,i,0,.7),fl=i=>Math.sin(t*1.1+i*2)*14,lab=(x,tx)=>lb(x,760,tx,36);
 let s=bgR('teal2')+rosette(960,540,520,t*3,.2)+rosette(960,540,780,-t*2,.12)+rosette(960,540,300,t*6,.2)+stars(70,t,-4,12)+rays(960,-100,13,1800,t,1.9,.3);
 s+=`<g opacity="${pp(14)}">${book(430,470+fl(0),1.05*pp(14)+.01)}${lab(430,"QUR'AN")}</g><g opacity="${pp(15)}">${scroll(960,470+fl(1),1.05*pp(15)+.01)}${lab(960,'AUTHENTIC HADITH')}</g><g opacity="${pp(16)}">${lamp(1490,480+fl(2),1.05*pp(16)+.01,t)}${lab(1490,"SCHOLARS' VIEWS")}</g>`;
 const q=pop(T,17,0,.8);s+=ic('q',1490,300,2.2*q+.01,'#ffd98a');s+=orbs(34,t,100,1800,150,1000,'#fff3c8',.9);
 return cam({z:1.08-.04*p,x:-50+100*p,y:12*Math.sin(t*.6),r:-1+2*p},s)};
SC.light=(t,d,T)=>{const p=cl(t/d),w=pop(T,18,.3,1.2);
 let s=bgR('night')+stars(90,t,-3,5)+rays(960,150,22,1900,t,3.2,.5*w+.15)+glow(960,150,330+260*p,w)+`<circle cx="960" cy="150" r="${60+30*p}" fill="#fff"/>`;
 for(let k=0;k<5;k++)s+=`<circle cx="960" cy="150" r="${(((t*90+k*160)%800))}" fill="none" stroke="#fff3c8" stroke-width="3" opacity="${.35*(1-(((t*90+k*160)%800))/800)}"/>`;
 s+=`<path d="M-300,1080 Q300,820 960,880 T2200,860 L2200,1300 L-300,1300Z" fill="#050914"/><path d="M-300,1080 Q300,820 960,880 T2200,860" fill="none" stroke="#9fd8ff" stroke-width="5" opacity=".5"/>`;
 s+=`<text x="960" y="260" font-size="120" text-anchor="middle" fill="#ffffff" opacity="${w}" style="${FS};font-weight:700">الله</text>`+orbs(26,t,100,1800,200,1000,'#fff',.8);
 return cam(camT(t,d,'in',1,.5),s)+lb(960,700,'LIGHT AND ATMOSPHERE — NEVER A FACE',34,'#ffd98a',pop(T,19,0,1))};
SC.ann=(t,d,T)=>sB(cl(t/d)*5.8)+(()=>{let o=glow(960,640,420+60*Math.sin(t),.3);return o})();
SC.succ=(t,d,T)=>{let s=bgR('dusk')+glow(1400,640,300,.9)+`<circle cx="1400" cy="640" r="70" fill="#fff6d6"/>`+rays(1400,660,14,1700,t,2.5,.4)+mount(760,240,'#6a3d5e',2,t*4)+dune(860,60,'#8a4f3c',0,2,t,6)+dune(940,80,'#4a2a2a',300,5,t,10);
 const rows=[[900,.45,'#2a1620',14,18],[960,.7,'#160c12',10,28],[1030,1,'#07070f',7,44]];
 rows.forEach(([y,sc,col,n,sp],ri)=>{for(let i=0;i<n;i++){const x=((i*260+t*sp*(ri%2?-1:1))%(n*260))-200;s+=hum(x,y,sc,'walk',col,ri%2?-1:1)}});
 s+=dune(1090,60,'#07070f',500,9,t,14);
 return cam(camT(t,d,'L',1.02,1),s)+lb(960,150,'KHALIFA: ONE GENERATION AFTER ANOTHER',40,'#ffd98a',pop(T,24,.6,1))+(T>A(27)?lb(960,220,'OR: ONE WHO JUDGES BETWEEN PEOPLE',38,'#ffffff',pop(T,27,.3,1)):'')};
SC.angels=(t,d,T)=>{let s=bgR('space')+stars(110,t,-4,2)+glow(960,-40,520,.95)+`<circle cx="960" cy="-40" r="120" fill="#fff"/>`+rays(960,-30,18,1900,t,2.4,.35+.2*pop(T,35,0,1));
 const tiers=[[880,.95,8,0],[700,.62,11,3],[560,.42,14,7]];tiers.forEach(([y,sc,n,sd])=>{for(let i=0;i<n;i++){const x=960+(i-(n-1)/2)*(1700/n)*(1+.06*Math.sin(t*.3));s+=ang(x,y,sc,t,i+sd)}});
 const red=pop(T,31,.5,.6)*(1-pop(T,32,0,.6));if(red>0)s+=`<rect x="-900" y="-700" width="3800" height="2600" fill="#7a0d0d" opacity="${.22*red*(.6+.4*Math.sin(t*6))}"/>`;
 s+=orbs(30,t,100,1800,100,1000,'#fff3c8',.8);
 return cam(camT(t,d,'in',1,1),s)+`<text x="960" y="520" font-size="${260+20*Math.sin(t*3)}" text-anchor="middle" fill="#ffe7a0" opacity="${pop(T,30,0,.8)*(1-sm((T-A(33))/.8))*.9}" style="${F};font-weight:700;paint-order:stroke;stroke:#a86a1a;stroke-width:6">?</text>`+REF(T,30,'THE ANGELS ASK',5,110)};
SC.know=(t,d,T)=>{const w=pop(T,35,0,1.2),k=pop(T,37,0,1);
 let s=bgR('gold2')+glow(960,300,500+200*w,.9)+`<circle cx="960" cy="300" r="${120+60*w}" fill="#fff"/>`+rays(960,300,26,1900,t,3.4,.5);
 [[300,860,.5],[560,880,.58],[800,890,.66],[1120,890,.66],[1360,880,.58],[1620,860,.5]].forEach(([x,y,sc],i)=>s+=hum(x,y+60,sc*1.3,i%2?'bow':'stand','#1a2a44',i%3?1:-1));
 s+=orbs(36,t,100,1800,100,1000,'#fff',1);
 let o=cam(camT(t,d,'up',1,1),s);
 o+=lb(960,560,'I KNOW WHAT YOU DO NOT KNOW',62,'#ffffff',k*(1-sm((T-A(39)-1)/.8)),5);
 if(T>A(40)){const h=pop(T,40,0,1.2);o+=`<g opacity="${h}"><circle cx="960" cy="660" r="150" fill="#0a1233" stroke="#ffd98a" stroke-width="4"/><path d="M960,510 A150,150 0 0 1 960,810Z" fill="#ffe7a0"/>${lb(790,880,'ANGELS SAW ONE SIDE',30,'#ffd98a',h)}${lb(1130,880,'ALLAH KNOWS ALL',30,'#ffffff',h)}</g>`}
 return o};
const OBJ=['sun','moon','star','mount','tree','bird','fish','drop','leaf','fruit'];
SC.names=(t,d,T)=>{const p=cl(t/d);
 let s=bgR('gold2')+glow(1300,340,300,.9)+rays(1300,360,14,1500,t,2.4,.45)+mount(640,200,'#4f8f86',2,0)+mount(700,160,'#2f7a63',5,150);
 s+=[0,1,2,3,4,5,6].map(i=>tree(100+i*330,760,.5+.08*(i%3),'#2f8f58',t,i)).join('')+`<rect x="-300" y="800" width="2800" height="400" fill="#143d2c"/>`;
 s+=hum(960,960,1.5,'stand','#07070f');
 OBJ.forEach((k,i)=>{const a=pop(T,43,i*.9,.8)*(T<A(47)?1:.55),ang_=t*.5+i*.63,rr=300+60*Math.sin(t+i);
  s+=`<g opacity="${a}">${glow(960+Math.cos(ang_)*rr*1.5,520+Math.sin(ang_)*rr*.55,70,.7)}${ic(k,960+Math.cos(ang_)*rr*1.5,520+Math.sin(ang_)*rr*.55,1.1,'#fff3c8')}</g>`});
 const aN=pop(T,44,0,1);[220,420,1500,1700].forEach((x,i)=>{const bw=pop(T,47,i*.25,1);s+=ang(x,980,.7*aN+.01,t,i,bw>.5?'bow':'stand',aN)});
 s+=orbs(46,t,-100,2000,300,1050,'#fff3c8',1.1);
 return cam(camT(t,d,'R',1.04,1),s)+REF(T,42,'SURAH AL-BAQARAH · 2:31',4.5,120)+(T>A(47)?REF(T,48,'2:32',5,120):'')};
SC.views=(t,d,T)=>{let s=bgR('teal2')+rosette(960,540,420,t*3,.18)+stars(60,t,-3,8)+rays(960,-100,12,1800,t,1.9,.25);
 const a=pop(T,56,0,.8),b=pop(T,57,0,.8);
 s+=`<g opacity="${a}">${glow(500,500,260,.6)}${['sun','mount','fish','bird','tree'].map((k,i)=>ic(k,380+(i%3)*120,430+Math.floor(i/3)*130,1,'#fff3c8')).join('')}${lb(500,760,'NAMES OF EVERYTHING',36)}</g>`;
 s+=`<g opacity="${b}">${glow(1420,500,260,.6)}${lamp(1420,520+10*Math.sin(t*1.2),.9,t)}${lb(1420,760,'THEIR NATURE & QUALITIES',36)}</g>`;
 const q=pop(T,58,0,.9);s+=`<g opacity="${q}">${book(960,300,.7)}${ic('q',960,300,1.6*q+.01,'#ffd98a')}</g>`;
 const o=cam(camT(t,d,'drift',1.03,1),s);return o+REF(T,54,'WHAT WERE THE "NAMES"?',5,120)+lb(960,880,'NO ONE CAN SAY EXACTLY',44,'#ffffff',pop(T,59,.4,.8))};
SC.unseen=(t,d,T)=>{let s=bgR('night')+stars(150,t,-5,6)+glow(960,420,400,.7);
 for(let k=0;k<6;k++){const op=1-pop(T,62,k*.5,1.2)*.9;if(op>.05)s+=`<rect x="${-200+k*340+t*(k%2?20:-20)-pop(T,62,k*.5,1.2)*(k<3?500:-500)}" y="-200" width="520" height="1500" fill="#1a2a5e" opacity="${.55*op}"/>`}
 s+=glow(960,420,160+90*pop(T,62,0,2),1)+rays(960,420,20,1800,t,3.2,.35)+`<path d="M-300,1080 Q300,860 960,900 T2200,880 L2200,1300 L-300,1300Z" fill="#050914"/>`+hum(960,930,1.2,'stand')+orbs(30,t,100,1800,100,1000,'#fff3c8',.9);
 let o=cam(camT(t,d,'in',1,1),s);
 if(T>A(63))o+=`<g opacity="${pop(T,63,0,1)}">${lb(620,230,'WHAT YOU REVEAL',34,'#ffd98a')}${lb(1300,230,'WHAT YOU CONCEAL',34,'#ffd98a')}</g>`;
 return o+REF(T,60,'2:33',4,120)+lb(960,800,'THE UNSEEN OF THE HEAVENS AND THE EARTH',36,'#fff',pop(T,62,0,.8)*(T<A(63)?1:.0))};
SC.recap=(t,d,T)=>{let s=bgR('space')+stars(120,t,-4,3)+rosette(960,500,360,t*4,.2)+rays(960,-100,12,1800,t,2.0,.3);
 const o3=[[560,'ANNOUNCEMENT',66,0],[960,'QUESTION',66,1.1],[1360,'ANSWER',66,2.1]];
 o3.forEach(([x,tx,i,off])=>{const a=pop(T,i,off,.7);s+=`<g opacity="${a}">${glow(x,520,170,.9)}<circle cx="${x}" cy="520" r="60" fill="#fff3c8"/>${lb(x,720,tx,32,'#ffd98a')}</g>`});
 const a4=pop(T,67,0,.9);s+=`<g opacity="${a4}"><circle cx="960" cy="860" r="70" fill="#0a0a14" stroke="#ffd98a" stroke-width="4"/>${ic('q',960,860,.7,'#ffd98a')}</g>`;
 return cam(camT(t,d,'out',1.05,1),s)};
SC.q=(t,d,T)=>{let s=bgR('dark')+stars(60,t,-2,4)+`<ellipse cx="960" cy="1000" rx="900" ry="180" fill="#2a1a10"/>`;
 for(let i=0;i<110;i++){const a=t*.9+i*.31,r=(((i*37)%500)+120)*(1-.25*Math.sin(t+i)),k=i%4;s+=`<circle cx="${960+Math.cos(a)*r*1.5}" cy="${540+Math.sin(a)*r*.6}" r="${3+(i%5)*1.6}" fill="${['#7a4a2a','#a8431f','#d9c6a0','#2a1a10'][k]}" opacity=".8"/>`}
 s+=`<text x="960" y="650" font-size="${520+30*Math.sin(t*2)}" text-anchor="middle" fill="#ffe7a0" opacity="${pop(T,68,0,1)}" style="${F};font-weight:700;paint-order:stroke;stroke:#a86a1a;stroke-width:8">?</text>`;
 return cam(camT(t,d,'dut',1,1),s)};
SC.clay=(t,d,T)=>{const mud=pop(T,73,0,1),form=pop(T,74,0,12),hard=pop(T,77,0,2);
 let s=bgR('dark')+glow(960,360,520,.35)+rays(960,-100,10,1800,t,1.6,.22);
 s+=`<rect x="-300" y="800" width="2600" height="500" fill="#1d130c"/><rect x="-300" y="800" width="2600" height="500" fill="#3a2414" opacity="${mud}"/>`;
 for(let i=0;i<14;i++){const x=200+i*120,ph=(t*.6+i*.37)%1;s+=`<circle cx="${x}" cy="${850+60*Math.sin(i)}" r="${10+18*ph}" fill="none" stroke="#6a4a2a" stroke-width="3" opacity="${(1-ph)*mud}"/>`}
 for(let i=0;i<30;i++){const x=300+rnd(i)*1300,ph=(t*.7+rnd(i+4)*3)%1.6;s+=`<circle cx="${x}" cy="${300+ph*540}" r="${4+rnd(i+2)*5}" fill="#4a2e1a" opacity="${(ph<1?1:0)*mud}"/>`}
 s+=`<g opacity="${form}">${glow(960,640,380,.45)}<g transform="translate(0,${(1-form)*60})">${hum(960,860,2.3,'stand','#5a3b22')}</g></g>`;
 if(hard>0)for(let i=0;i<16;i++)s+=`<path d="M${860+rnd(i)*200},${420+rnd(i+3)*400} l${8+rnd(i)*20},${14+rnd(i+1)*24} l${-10},${10}" stroke="#d9b98a" stroke-width="3" fill="none" opacity="${hard*.7}"/>`;
 return cam(camT(t,d,'drift',1.04,1),s)+REF(T,73,'AL-HIJR · 15:26',4.5,120)+REF(T,75,'SAD · 38:71',4.5,120)+lb(960,200,'CLAY',110,'#e0b878',hard*pop(T,77,0,1),12)};

// ===== scenes part 2 =====
const gnd=(y,col,amp=40,seed=1,t=0)=>dune(y,amp,col,seed*100,seed,t,6);
SC.soils=(t,d,T)=>{const C=['#a8431f','#1a1410','#e8dcc0','#7a5a38','#c9a26a'];
 let s=bgR('dusk')+glow(960,540,420,.6)+rays(960,-100,12,1800,t,2.0,.3);
 s+=`<circle cx="960" cy="540" r="${290}" fill="#0a2a5e" opacity="${.5*(1-pop(T,80,2,1))}"/>`;
 for(let i=0;i<150;i++){const a=i*2.399+t*.35,ph=((t*.25+i*.037)%1),r=(1-ph)*820+30,p=pop(T,80,0,2);s+=`<circle cx="${960+Math.cos(a)*r*1.4}" cy="${540+Math.sin(a)*r*.75}" r="${3+(i%4)*2}" fill="${C[i%5]}" opacity="${.85*p}"/>`}
 const lump=pop(T,81,0,1.5);s+=`<g opacity="${lump}"><circle cx="960" cy="540" r="${100+20*lump}" fill="#7a5a38"/>`+C.map((c,i)=>`<path d="M960,540 L${960+Math.cos(i*1.256)*120},${540+Math.sin(i*1.256)*120} A120,120 0 0 1 ${960+Math.cos((i+1)*1.256)*120},${540+Math.sin((i+1)*1.256)*120}Z" fill="${c}"/>`).join('')+`</g>`;
 let o=cam(camT(t,d,'in',1,1),s);
 if(T>A(82)){[[560,'#e8dcc0'],[800,'#c9a26a'],[1120,'#7a5a38'],[1360,'#1a1410']].forEach(([x,c],i)=>{const a=pop(T,82,i*.7,.8);o+=`<g opacity="${a}"><circle cx="${x}" cy="860" r="${60}" fill="${c}" stroke="#ffd98a" stroke-width="3"/></g>`})}
 if(T>A(83)){[['cloud',620,'SOFT'],['rock',860,'HARD'],['star',1100,'GOOD'],['cloud',1340,'BAD']].forEach(([k,x,tx],i)=>{const a=pop(T,83,i*.7,.7);o+=`<g opacity="${a}">${ic(k,x,300,1.3,i==3?'#3a3a4a':'#fff3c8')}${lb(x,400,tx,30,'#ffd98a')}</g>`})}
 return o+REF(T,80,'SUNAN ABI DAWUD · SAHIH',5,120)};
SC.hands=(t,d,T)=>{let s=bgR('night')+stars(80,t,-3,9)+glow(960,500,520,.9)+rosette(960,500,300,t*5,.35)+rosette(960,500,480,-t*3,.2)+rays(960,500,24,1800,t,6.2,.3)+`<circle cx="960" cy="500" r="${90+10*Math.sin(t*2)}" fill="#fff"/>`;
 s+=orbs(30,t,100,1800,100,1000,'#fff',.9);let o=cam(camT(t,d,'dut',1,1),s);
 const a=pop(T,92,0,.8),b=pop(T,93,0,.8);
 if(T>A(91)){o+=`<g opacity="${a}">${glow(520,760,170,.6)}${star8(60,'#ffe3a0',4).replace('<g ','<g transform="translate(520,760)" ')}${lb(520,900,'TAKE IT AS IT IS',30)}</g><g opacity="${b}">${glow(1400,760,170,.6)}${star8(60,'#ffe3a0',4).replace('<g ','<g transform="translate(1400,760) rotate(45)" ')}${lb(1400,900,'POWER AND SPECIAL CARE',30)}</g>`}
 if(T>A(94)){const f=pop(T,94,0,1);o+=`<rect x="680" y="250" width="560" height="360" fill="none" stroke="#ffd98a" stroke-width="6" opacity="${f}"/>`+lb(960,690,'NO IMAGE IS DRAWN',40,'#fff',f)}
 return o+REF(T,87,'SAD · 38:75',5,120)+lb(960,200,'"WITH MY HANDS"',52,'#fff',pop(T,88,0,.8)*(T<A(91)?1:0))};
SC.soul=(t,d,T)=>{const lie=1-sm((T-A(97)-3.5)/2),sp=pop(T,96,0,2),w=pop(T,98,0,1);
 let s=bgR('night')+stars(120,t,-3,11)+`<path d="M-300,1100 Q500,880 960,900 T2200,880 L2200,1300 L-300,1300Z" fill="#150f0a"/>`;
 s+=`<polygon points="760,-100 1160,-100 1010,900 910,900" fill="url(#ray)" opacity="${.8*sp}"/>`+glow(960,-20,420,.9*sp);
 s+=`<g opacity="${lie}">${hum(960,905,1.9,'lie','#5a3b22')}</g><g opacity="${1-lie}">${glow(960,640,300,.8)}${hum(960,905,2.3,'stand','#07070f')}</g>`;
 for(let i=0;i<40;i++){const ph=((t*.4+i*.11)%1);s+=`<circle cx="${960+Math.sin(i)*90*(1-ph)}" cy="${900-ph*900}" r="${3+(i%3)*2}" fill="#fff3c8" opacity="${sp*(1-ph)*.9}"/>`}
 let o=cam(camT(t,d,'down',1.02,1),s)+REF(T,95,'AL-HIJR · 15:29',5,120);
 if(T>A(99))o+=`<g opacity="${pop(T,99,0,.8)}">${lb(480,900,'CLAY',64,'#e0b878',1,10)}</g>`;
 if(T>A(100))o+=`<g opacity="${pop(T,100,0,.8)}">${lb(1440,900,'SOUL',64,'#fff',1,10)}</g>`;
 return o};
SC.soulq=(t,d,T)=>{let s=bgR('night')+stars(160,t,-4,13)+glow(960,460,380+30*Math.sin(t*2),.9)+`<circle cx="960" cy="460" r="${70+8*Math.sin(t*3)}" fill="#fff"/>`;
 for(let k=0;k<8;k++){const a=k*.785+t*.5;s+=`<path d="M960,460 Q${960+Math.cos(a)*200},${460+Math.sin(a)*200} ${960+Math.cos(a+.5)*420},${460+Math.sin(a+.5)*300}" stroke="#ffe7a0" stroke-width="3" fill="none" opacity=".5"/>`}
 for(let i=0;i<9;i++)s+=hum(260+i*180,1000,.55+.1*(i%2),'stand','#07070f');
 let o=cam(camT(t,d,'in',1,.8),s)+REF(T,103,'AL-ISRA · 17:85',5,120);
 if(T>A(105)){const k=pop(T,105,0,1);o+=`<g opacity="${k}"><circle cx="960" cy="800" r="150" fill="none" stroke="#ffd98a" stroke-width="3"/><circle cx="960" cy="800" r="5" fill="#fff"/>${lb(960,990,'ALL KNOWLEDGE',26,'#ffd98a',1,6)}${lb(1250,806,'YOURS: A LITTLE',30,'#fff')}</g>`}
 if(T>A(107))o+=`<rect x="0" y="640" width="1920" height="6" fill="#ffd98a" opacity="${pop(T,107,0,1)*.7}"/>`+lb(960,600,'THE QUR\'AN SETS THE LIMIT',38,'#fff',pop(T,107,0,1));
 return o};
SC.size=(t,d,T)=>{const g=pop(T,110,0,1.4);
 let s=bgR('dusk')+glow(1500,520,300,.9)+`<circle cx="1500" cy="520" r="70" fill="#fff6d6"/>`+rays(1500,540,12,1700,t,2.4,.35)+gnd(980,'#2a1620',50,1,t);
 [200,420,1650,1800].forEach((x,i)=>s+=tree(x,1000,.8,'#1b2a2a',t,i));
 const H=g*980;s+=`<g transform="translate(960,1010)"><g transform="scale(${1.0})">${hum(0,0,Math.max(.01,H/200),'stand','#07070f')}</g></g>`;
 s+=hum(1250,1010,1,'stand','#07070f')+hum(1330,1010,.9,'stand','#07070f');
 let o=cam(camT(t,d,'up',1,.8),s)+REF(T,109,'SAHIH AL-BUKHARI',5,120);
 if(T>A(111)){const a=pop(T,111,0,.8);o+=`<g opacity="${a}"><line x1="760" y1="30" x2="760" y2="1010" stroke="#ffd98a" stroke-width="4" stroke-dasharray="14 10"/>${lb(600,500,'60 CUBITS',54,'#ffe7a0')}</g>`}
 if(T>A(112))o+=lb(600,590,'≈ 27–30 METRES',44,'#fff',pop(T,112,0,.8));
 if(T>A(113))o+=lb(960,1060,'JUST AN ESTIMATE',30,'#ffd98a',pop(T,113,0,.8));
 return o};
SC.greet=(t,d,T)=>{let s=bgR('gold2')+glow(960,260,420,.9)+rays(960,260,16,1700,t,2.8,.4)+mount(700,170,'#4f8f86',3,0)+`<rect x="-300" y="860" width="2800" height="400" fill="#143d2c"/>`;
 s+=hum(520,990,2.2,'stand','#07070f');[1180,1340,1500,1660].forEach((x,i)=>s+=ang(x,990,.95,t,i));
 let o=cam(camT(t,d,'L',1.02,1),s);
 const a=pop(T,115,0,.7),b=pop(T,115,2.4,.7);
 o+=`<g opacity="${a}">${lb(620,360,'AS-SALAMU ALAYKUM',54,'#fff')}</g><g opacity="${b}">${lb(1420,400,'WA RAHMATULLAH',54,'#ffe7a0')}</g>`;
 if(T>A(116)){const c=pop(T,116,0,1);for(let i=0;i<7;i++)o+=hum(500+i*140,1060,2.2*Math.pow(.78,i)*c+.01,'stand','#0a0a14');o+=lb(960,200,'IN PARADISE: ADAM\'S FORM — AND HEIGHT SHRINKS OVER TIME',32,'#ffd98a',c)}
 return o};
SC.week=(t,d,T)=>{let s=bgR('dawn')+glow(960,700,520,.8)+rays(960,720,18,1800,t,3.0,.4)+gnd(980,'#2a160d',60,2,t);
 const days=['SAT','SUN','MON','TUE','WED','THU','FRI'];const hl=pop(T,121,0,.8);
 days.forEach((dn,i)=>{const a=-PI/2+(i-6)*.55+ (i===6?0:0),x=960+Math.cos(a-.0)*420,y=560+Math.sin(a)*300;const f=i===6;s+=`<circle cx="${x}" cy="${y}" r="${f?70+30*hl:44}" fill="${f?'#ffd98a':'#1a1030'}" opacity="${f?.5+.5*hl:.7}" stroke="#ffd98a" stroke-width="3"/>`+lb(x,y+10,dn,f?34:24,f?'#fff':'#ffd98a')});
 let o=cam(camT(t,d,'dut',1,1),s)+REF(T,121,'SAHIH MUSLIM',5,120)+lb(960,900,'THE BEST DAY ON WHICH THE SUN ROSE',40,'#fff',pop(T,121,0,.8));
 [[122,0,'BORN'],[122,2,'ENTERED PARADISE'],[122,4,'SENT DOWN']].forEach(([i,off,tx],k)=>{o+=lb(300+k*660,260,tx,40,'#ffe7a0',pop(T,i,off,.7)*(T<A(123)?1:.35))});
 return o};
SC.prost=(t,d,T)=>{const gather=pop(T,124,0,1.5),flick=pop(T,125,0,.5),bowT=A(127)+.5;
 let s=bgR('space')+stars(100,t,-3,15)+glow(960,-40,500,.9)+rays(960,-30,16,1900,t,2.4,.4)+`<path d="M-300,1100 Q400,880 960,900 T2200,880 L2200,1300 L-300,1300Z" fill="#0a0a14"/>`;
 const f=T>A(125)?.55+.45*Math.sin(t*14):1;
 const cols=[420,560,700,840,1080,1220,1360,1500],pos=(i)=>{const b=sm((T-bowT-i*.18)/1.0);return b};
 cols.forEach((x,i)=>{const b=pos(i);s+=`<g opacity="${gather*(flick>0?(.5+.5*f):1)}">${ang(x,960,.95,t,i,b>.5?'bow':'stand')}</g>`});
 s+=hum(960,1000,1.6,'stand','#07070f')+glow(960,800,200,.4);
 if(T>A(128)){const o=pop(T,128,0,1.2);s+=`<g opacity="${o}">${ibl(1700,1000,1.0,t)}</g>`}
 if(T>A(125)&&T<A(127))s+=`<rect x="-900" y="-700" width="3800" height="2600" fill="#000" opacity="${.35*flick*(.6+.4*Math.sin(t*9))}"/>`;
 let o=cam(camT(t,d,'in',1,.8),s)+REF(T,126,'AL-HIJR · 15:30–31',5,120);
 if(T>A(130))o+=lb(960,200,'EXCEPT IBLIS',70,'#ff9a5a',pop(T,130,0,.6),10);
 return o};
SC.jinn=(t,d,T)=>{const w=pop(T,136,0,1.4);
 let s=bgR('fire')+glow(960,900,900,.6,'redg')+fire(960,1100,1.8*(.5+.5*w),t,9,150)+`<rect x="-300" y="1040" width="2800" height="200" fill="#0a0303"/>`+ibl(960,1030,1.5,t);
 for(let i=0;i<80;i++){const ph=((t*.3+rnd(i)*2)%1);s+=`<circle cx="${rnd(i+1)*2000-40+Math.sin(t+i)*20}" cy="${1000-ph*1000}" r="${2+rnd(i+3)*3}" fill="#ffb347" opacity="${(1-ph)*.8}"/>`}
 let o=cam(camT(t,d,'in',1,1),s)+REF(T,133,'AL-KAHF · 18:50',4,120)+REF(T,136,'AL-HIJR · 15:27',4,120);
 if(T>A(135))o+=lb(960,260,'JINN',120,'#ffb347',pop(T,135,0,.7),14);
 if(T>A(136))o+=lb(960,380,'"SCORCHING FIRE"',50,'#fff',pop(T,136,.5,.7)*(T<A(137)?1:0));
 if(T>A(137))o+=`<g opacity="${pop(T,137,0,.8)*(T<A(138)?1:.3)}">${ic('q',700,520,1.4,'#ffd98a')}${ic('q',1220,520,1.4,'#ffd98a')}${lb(960,620,'SCHOLARS DIFFER ON HIS STATUS',36,'#fff')}</g>`;
 return o};
SC.quest=(t,d,T)=>{const w=pop(T,139,0,1.4);
 let s=bgR('dark')+`<polygon points="${960-80-300*w},-100 ${960+80+300*w},-100 ${960+420+200*w},1000 ${960-420-200*w},1000" fill="url(#ray)" opacity="${.9*w}"/>`+glow(960,-20,420,w)+`<ellipse cx="960" cy="1000" rx="${420+200*w}" ry="70" fill="#fff3c8" opacity="${.35*w}"/>`;
 for(let k=0;k<5;k++){const r=((t*160+k*180)%900);s+=`<ellipse cx="960" cy="1000" rx="${r}" ry="${r*.16}" fill="none" stroke="#fff3c8" stroke-width="3" opacity="${.5*(1-r/900)*w}"/>`}
 s+=ibl(960,1010,1.3,t)+orbs(24,t,300,1600,100,1000,'#fff',.7);
 let o=cam(camT(t,d,'dut',1,1),s)+REF(T,140,'AL-HIJR · 15:32',4,120);
 if(T>A(143))o+=REF(T,143,'SAD · 38:75',4,120);
 if(T>A(145))o+=lb(960,200,'A CHANCE TO EXPLAIN',56,'#fff',pop(T,145,0,.8),8);
 return o};
SC.compare=(t,d,T)=>{const L=pop(T,148,0,1);const turn=pop(T,152,1,1.2);
 let s=bgR('fire')+`<rect x="960" y="-300" width="1500" height="1800" fill="#1d130c"/>`+glow(480,700,500,.8,'redg')+fire(480,1100,1.2+.3*L,t,6,110)+`<g opacity=".45"><rect x="960" y="800" width="1500" height="300" fill="#3a2414"/></g>`+glow(1440,600,360,.3);
 s+=`<g transform="translate(${480},${(1-L)*0})">${ibl(0,1000,1.1+.35*L,t,turn>.5?-1:1)}</g>`+hum(1440,1000,1.4-.2*L,'stand','#5a3b22')+`<rect x="955" y="-300" width="10" height="1800" fill="#000" opacity=".7"/>`;
 let o=cam(camT(t,d,'drift',1.03,1),s)+lb(480,180,'FIRE',100,'#ffb347',pop(T,149,0,.7),12)+lb(1440,180,'CLAY',100,'#e0b878',pop(T,151,0,.7),12);
 if(T>A(148))o+=lb(960,980,'"I AM BETTER THAN HIM"',54,'#fff',pop(T,148,0,.6)*(T<A(152)?1:0));
 if(T>A(152))o+=REF(T,152,'AL-HIJR · 15:33',4,120)+lb(960,980,'"NEVER WOULD I PROSTRATE"',54,'#fff',pop(T,153,0,.6));
 return o+REF(T,147,'SAD · 38:76',4,120)};
SC.arr=(t,d,T)=>{const g=pop(T,155,0,3);
 let s=bgR('fire')+glow(960,600,700,.5,'redg')+`<rect x="-300" y="1000" width="2800" height="300" fill="#080303"/>`;
 for(let i=0;i<9;i++)s+=`<polygon points="${100+i*210},1000 ${160+i*210},${700-rnd(i)*160-g*200} ${220+i*210},1000" fill="#150606"/>`;
 s+=ibl(960,1010,1.2+.9*g,t)+orbs(30,t,100,1800,100,1000,'#ff9a5a',.8);
 let o=cam(camT(t,d,'out',1.1,1),s)+REF(T,156,'SAD · 38:74',4,120)+lb(960,230,'ARROGANCE',110,'#ffb347',pop(T,158,0,.7)*(.7+.3*Math.sin(t*5)),14);
 if(T>A(155)&&T<A(158))o+=lb(960,980,'OBJECTION TO HIS OWN SIZE — NOT TO WISDOM',40,'#fff',pop(T,155,.6,.8));
 return o};
SC.fork=(t,d,T)=>{const p=cl(t/d);
 let s=bgR('dusk')+glow(960,420,420,.8)+rays(960,440,12,1700,t,2.4,.35)+mount(520,200,'#5a3050',4,0);
 s+=`<path d="M640,1200 L930,560 L990,560 L1280,1200Z" fill="#3a2430"/><path d="M930,580 L520,470 L580,440 L960,540Z" fill="#6a5a50"/><path d="M990,580 L1400,470 L1340,440 L960,540Z" fill="#1a0a10"/><path d="M930,580 L520,470" stroke="#ffe7a0" stroke-width="6" opacity=".8"/>`;
 s+=hum(880+p*-300,1100-p*500,1.3-p*.9,'walk','#07070f')+`<rect x="-900" y="-700" width="3800" height="2600" fill="#1a0505" opacity="${.35*pop(T,160,0,1.5)}"/>`;
 return cam(camT(t,d,'in',1,1),s)+lb(960,160,'ONE COMPARISON CHANGED A WHOLE PATH',46,'#fff',pop(T,159,.8,.8))};
SC.expel=(t,d,T)=>{const w=1-.72*pop(T,163,1,3);let s=bgR('dawn2')+glow(960,500,300+240*w,.9)+`<circle cx="960" cy="500" r="${60+40*w}" fill="#fff8e0"/>`+rays(960,540,20,1800,t,3.0,.4*w+.1);
 s+=`<path fill-rule="evenodd" fill="#0a0f2a" d="M-3000,-3000 H5000 V3000 H-3000Z M${960-250*w-30},1100 L${960-250*w-30},560 Q960,${300+100*(1-w)} ${960+250*w+30},560 L${960+250*w+30},1100Z"/>`+`<rect x="-300" y="1000" width="2800" height="300" fill="#05060f"/>`;
 s+=ibl(960+pop(T,163,0,5)*300,1030,1.0-.45*pop(T,163,0,5),t);
 s+=`<g opacity="${pop(T,164,0,1.5)*.8}">${ic('cloud',960,200,3,'#1a0a14')}${ic('cloud',1300,260,2.4,'#1a0a14')}</g>`;
 return cam(camT(t,d,'out',1.1,1),s)+REF(T,162,'AL-HIJR · 15:34–35',5,120)+lb(960,980,'"EXPELLED"',70,'#ff9a5a',pop(T,165,0,.7)*(T<A(166)?1:0),12)};
SC.respite=(t,d,T)=>{const f=cl((T-A(167))/(ST[169]-ST[167])),flip=sm((T-A(169))/1.2);
 let s=bgR('night')+stars(140,t,-3,17)+glow(960,540,520,.6)+rays(960,540,14,1800,t,6,.2);
 s+=`<g transform="translate(960,540) rotate(${flip*180}) scale(5)"><path d="M-44,-70 H44 L8,0 L44,70 H-44 L-8,0Z" fill="none" stroke="#ffd98a" stroke-width="3" stroke-linejoin="round"/><path d="M${-30+f*20},${-60+f*56} H${30-f*20} L4,-8 H-4Z" fill="#ffd98a" opacity="${1-f}"/><path d="M${-30+f*10},62 Q0,${62-60*f} ${30-f*10},62Z" fill="#ffd98a"/><line x1="0" y1="-8" x2="0" y2="62" stroke="#ffd98a" stroke-width="2" opacity="${1-flip}"/></g>`;
 s+=orbs(26,t,300,1600,100,1000,'#fff3c8',.8);
 return cam(camT(t,d,'in',1,.6),s)+lb(960,170,'RESPITE: UNTIL THE DAY OF RESURRECTION',44,'#ffe7a0',pop(T,168,0,.8))};
SC.vow=(t,d,T)=>{const dirs=[['IN FRONT',.12,960,300,0],['BEHIND',.34,960,820,1],['RIGHT',.58,1520,640,2],['LEFT',.8,400,640,3]];
 let s=bgR('dark')+glow(960,640,460,.35)+`<path d="M760,1200 L900,360 L1020,360 L1160,1200Z" fill="#fff3c8" opacity=".25"/>`+rays(960,-100,8,1700,t,1.2,.25)+hum(960,1010,1.0,'walk','#07070f')+glow(960,900,150,.7);
 dirs.forEach(([tx,f,x,y,i])=>{const a=fr(T,172,f,.8);if(a<=0)return;const ang_=Math.atan2(640-y,960-x),dist=1-.28*a;s+=`<g opacity="${a}"><path d="M${x},${y} L${x+Math.cos(ang_)*200},${y+Math.sin(ang_)*200}" stroke="#ff6a1a" stroke-width="8" stroke-dasharray="20 12"/><g transform="translate(${x},${y})">${glow(0,0,120,.6,'redg')}<circle r="44" fill="#140505"/><circle cx="-12" cy="-6" r="5" fill="#ff7a1a"/><circle cx="12" cy="-6" r="5" fill="#ff7a1a"/></g></g>`});
 let o=cam(camT(t,d,'dut',1,1),s)+REF(T,171,'AL-A\'RAF · 7:16–17',5,120);
 dirs.forEach(([tx,f,x,y])=>{o+=lb(x===960?960:x,y===300?240:(y===820?925:y+90),tx,36,'#ff9a5a',fr(T,172,f,.8))});
 if(T>A(174))o+=lb(960,160,'HIS OWN CLAIM — NOT ALLAH\'S DECISION',44,'#fff',pop(T,174,0,.8)*(T<A(177)?1:0));
 if(T>A(177)){const k=pop(T,177,0,1.2);o+=`<rect x="-100" y="0" width="${960*k}" height="1080" fill="#fff3c8" opacity=".18"/><rect x="${2020-960*k}" y="0" width="${960*k}" height="1080" fill="#140505" opacity=".35"/>`+lb(960,200,'A BATTLE BEGINS IN HUMAN LIFE',50,'#fff',k)}
 return o};
SC.gate=(t,d,T)=>{QT=99;return sHall(t*1.1)};

// ===== scenes part 3 =====
const garden=(t,tr=1,glw=1)=>{let s=bgR('gold2')+glow(1300,340,300,.9)+rays(1300,360,14,1500,t,2.4,.45)+mount(640,200,'#4f8f86',2,0)+mount(700,160,'#2f7a63',5,150);
 s+=[0,1,2,3,4,5,6].map(i=>tree(100+i*330,760,.5+.08*(i%3),'#2f8f58',t,i)).join('');
 s+=`<path d="M-300,800 Q500,760 1100,830 T2400,780 L2400,1100 L-300,1100Z" fill="#3f8fb0"/><path d="M-300,860 Q500,820 1100,880 T2400,840 L2400,1100 L-300,1100Z" fill="#7fc0d8" opacity=".5"/><rect x="-300" y="940" width="2800" height="300" fill="#143d2c"/>`;
 s+=glow(960,620,520*glw,.5)+tree(960,930,2.3*tr,'#2a9a62',t,77);return s};
SC.tree=(t,d,T)=>{const bar=pop(T,182,0,1.2);
 let s=garden(t)+`<g opacity="${bar}"><rect x="700" y="420" width="6" height="560" fill="#fff" opacity=".8"/><rect x="1220" y="420" width="6" height="560" fill="#fff" opacity=".8"/></g>`;
 s+=hum(380,1010,.8,'stand','#07070f')+hum(470,1010,.76,'stand','#07070f');
 for(let i=0;i<8;i++)s+=`<circle cx="${820+(i%4)*90}" cy="${430+Math.floor(i/4)*90}" r="16" fill="#ffd98a"/>`;
 s+=orbs(40,t,-100,2000,300,1050,'#fff3c8',1.1);
 let o=cam(camT(t,d,'drift',1.05,1),s)+REF(T,181,'AL-BAQARAH · 2:35',5,120);
 if(T>A(182))o+=lb(960,300,'"DO NOT APPROACH THIS TREE"',48,'#fff',bar*(T<A(184)?1:0));
 if(T>A(185)){const a=pop(T,185,0,.8)*(T<A(188)?1:0);o+=`<g opacity="${a}">${lb(470,830,'HIS WIFE: "ZAWJ" — NO NAME IN QUR\'AN',34,'#fff')}${T>A(187)?lb(470,880,'"HAWWA": FROM HADITH & TAFSIR',30,'#ffd98a'):''}</g>`}
 if(T>A(188)){const a=pop(T,188,0,.8)*(T<A(191)?1:0);o+=`<g opacity="${a}">${ic('q',960,300,2,'#ffd98a')}${lb(960,220,'WHICH TREE? THE QUR\'AN IS SILENT',40,'#fff')}`+(T>A(189)?[['wheat',600],['grape',960],['fruit',1320]].map(([k,x])=>`<g opacity=".8">${ic(k,x,560,1.4,'#ffe3a0')}${ic('cross',x,560,1.4,'#ff6a6a')}</g>`).join('')+lb(960,720,'NOT ESTABLISHED BY AUTHENTIC PROOF',34,'#ffd98a'):'')+`</g>`}
 if(T>A(191)){const a=pop(T,191,0,.8);o+=`<g opacity="${a}">${glow(600,500,180,.6)}${ic('cloud',600,500,1.6,'#fff3c8')}${ic('tree',1320,500,1.8,'#7fe0a0')}${lb(960,480,'OR',44,'#ffd98a')}${lb(960,760,'WHERE WAS PARADISE? SCHOLARS DIFFER',36,'#fff')}</g>`}
 return o};
SC.promise=(t,d,T)=>{let s=garden(t,.8,1.2)+hum(960,1010,1.0,'stand','#07070f')+hum(1060,1010,.95,'stand','#07070f');
 const w=pop(T,193,0,1.5);for(let i=0;i<5;i++)s+=`<path d="M${60+i*70},${900+i*10} q40,-120 10,-240 q-30,100 -40,240Z" fill="#050509" opacity="${.65*w*(.6+.4*Math.sin(t*3+i))}"/>`;
 let o=cam(camT(t,d,'R',1.03,1),s)+REF(T,192,'TA-HA · 20:117–119',5,120);
 const P=[['fruit',197,.2,'NOT HUNGRY'],['robe',197,.6,'NOT UNCLOTHED'],['drop',198,.15,'NOT THIRSTY'],['sun',198,.6,'NOT SCORCHED']];
 P.forEach(([k,i,f,tx],j)=>{const a=fr(T,i,f,.7),x=380+j*387;o+=`<g opacity="${a}">${glow(x,330,130,.6)}${ic(k,x,330,1.8,k==='drop'?'#8fd8ff':'#ffe3a0')}${lb(x,470,tx,32,'#fff')}</g>`});
 return o};
SC.whisper=(t,d,T)=>{const w=pop(T,201,0,2),tr=pop(T,204,0,1.4),f=pop(T,208,0,1);
 let s=garden(t,1,1+.4*tr)+hum(700,1010,1.1,'stand','#07070f')+hum(800,1010,1.05,'stand','#07070f');
 for(let k=0;k<7;k++){const ph=((t*.12+k*.14)%1);s+=`<path d="M${1900-ph*1000},${300+k*90} q-120,-80 -240,0 t-240,0 t-240,0" stroke="#0a0510" stroke-width="${26-ph*10}" fill="none" opacity="${w*.7*(1-ph*.4)}" stroke-linecap="round"/>`}
 for(let k=0;k<4;k++){const r=((t*120+k*200)%700);s+=`<circle cx="760" cy="700" r="${r}" fill="none" stroke="#1a0a24" stroke-width="3" opacity="${.5*w*(1-r/700)}"/>`}
 let o=cam(camT(t,d,'in',1,1),s)+REF(T,202,'TA-HA · 20:120',5,120);
 if(T>A(204)){o+=`<g opacity="${tr*(T<A(205)?1:.0)}">${ic('inf',700,340,1.6,'#ffe7a0')}${ic('crown',1220,340,1.6,'#ffd24a')}${lb(960,520,'ETERNITY · A KINGDOM THAT NEVER FADES',38,'#fff')}</g>`}
 if(T>A(205)){const a=pop(T,205,0,.8);o+=`<g opacity="${a}">${glow(600,440,160,.2)}<g opacity=".35">${ic('cloud',600,440,1.8,'#222')}${ic('cross',600,440,1.8,'#ff6a6a')}</g>${lb(600,600,'FEAR',44,'#aaa')}${glow(1320,440,200,.9)}${ic('star',1320,440,2,'#ffe7a0')}${lb(1320,600,'DESIRE',54,'#ffd98a')}</g>`}
 if(T>A(209)){const a=pop(T,209,0,.8)*(T<A(210)?1:0);o+=`<g opacity="${a}">${ic('inf',560,300,1.3,'#ffe7a0')}${lb(960,330,'"…LEST YOU BECOME ANGELS OR IMMORTAL"',38,'#fff')}</g>`}
 if(T>A(210))o+=lb(960,300,'AL-A\'RAF · 7:20–21',36,'#ffd98a',pop(T,210,0,.8));
 return o};
SC.fall=(t,d,T)=>{const dim=pop(T,212,0,2.5),p=cl(t/d);
 let s=bgR('gold2')+glow(960,540,620,.8*(1-dim*.7))+rays(960,100,14,1700,t,2.6,.4*(1-dim));
 s+=tree(960,980,3.2+.8*p,'#2a9a62',t,77);for(let i=0;i<7;i++)s+=`<g>${glow(780+i*60+(i%2)*10,520+(i%3)*80,50,.9*(1-dim*.4))}${ic('fruit',780+i*60,520+(i%3)*80,.8,'#ffd24a')}</g>`;
 s+=hum(380,1020,1.0,'stand','#07070f')+hum(480,1020,.95,'stand','#07070f');
 s+=`<rect x="-900" y="-700" width="3800" height="2600" fill="#05060f" opacity="${.5*dim}"/>`;
 let o=cam(camT(t,d,'in',1,1.2),s)+REF(T,211,'TA-HA · 20:121',5,120);
 if(T>A(214)){const a=pop(T,214,0,.8);o+=`<g opacity="${a}">${scroll(560,540,.9)}<g opacity="${pop(T,215,0,2.5)}"><rect x="360" y="300" width="400" height="500" fill="#05060f"/></g>${lb(560,800,'THE COVENANT: FORGOTTEN',30,'#ffd98a')}${glow(1360,560,150,.5)}<g transform="translate(1360,560)"><ellipse rx="12" ry="${34*(1-.6*pop(T,215,0,3))}" fill="#ffd98a"/></g>${lb(1360,800,'NO FIRM RESOLVE',30,'#ffd98a')}</g>`}
 if(T>A(217))o+=lb(960,980,'ONLY WHAT THE VERSE SAYS — NOTHING ADDED',36,'#fff',pop(T,217,0,.8));
 return o};
SC.cover=(t,d,T)=>{const c=pop(T,219,0,2),call=pop(T,220,0,1);
 let s=bgR('night')+stars(60,t,-2,19)+glow(960,300,400,.35)+tree(1500,1000,2.5,'#14402a',t,5)+tree(400,1000,2,'#14402a',t,6);
 for(let i=0;i<40;i++){const x=(rnd(i)*2000+t*(20+rnd(i+1)*30)*(i%2?1:-1)+2000)%2000,y=(rnd(i+2)*1100+t*(40+rnd(i+3)*40))%1100;s+=`<g transform="translate(${x},${y}) rotate(${t*60+i*40}) scale(.45)">${ic('leaf',0,0,1,'#2f8f58')}</g>`}
 s+=hum(860,1030,1.15,'kneel','#07070f')+hum(1040,1030,1.1,'kneel','#07070f');
 for(let i=0;i<10;i++)s+=`<g transform="translate(${800+i*34},${900-(i%3)*40}) rotate(${i*30}) scale(.6)" opacity="${c}">${ic('leaf',0,0,1,'#2f8f58')}</g>`;
 s+=`<polygon points="880,-100 1040,-100 1100,1000 820,1000" fill="url(#ray)" opacity="${.9*call}"/>`+glow(960,-30,380,call);
 for(let k=0;k<4;k++){const r=((t*140+k*180)%800);s+=`<ellipse cx="960" cy="1000" rx="${r}" ry="${r*.14}" fill="none" stroke="#fff3c8" stroke-width="3" opacity="${.5*call*(1-r/800)}"/>`}
 return cam(camT(t,d,'down',1.03,1),s)+REF(T,219,'AL-A\'RAF · 7:22',5,120)};
SC.repent=(t,d,T)=>{const dawn=pop(T,227,0,6),words=pop(T,225,0,1.5),dua=pop(T,232,0,1.5),low=pop(T,235,0,1.5);
 let s=bgR('night')+`<rect x="-900" y="-700" width="3800" height="2600" fill="url(#dawn)" opacity="${.9*dawn}"/>`+stars(120,t,-3,21).replace(/opacity="/g,'opacity="0.')+glow(960,980,520*dawn+60,.7*dawn)+rays(960,1000,16,1800,t,2.2,.5*dawn)+`<path d="M-300,1100 Q500,960 960,990 T2200,970 L2200,1300 L-300,1300Z" fill="#120a08"/>`;
 for(let i=0;i<60;i++){const ph=((t*.3+i*.093)%1);s+=`<circle cx="${960+Math.sin(i*3)*260*(1-ph*.6)}" cy="${-20+ph*880}" r="${3+(i%3)*1.5}" fill="#ffe7a0" opacity="${words*(1-ph)*.9}"/>`}
 s+=hum(960,1000+low*18,1.8,dua>.4?'raise':'kneel','#07070f');
 for(let i=0;i<14;i++){const ph=((t*.5+i*.07)%1);s+=`<circle cx="${985+Math.sin(i)*6}" cy="${760+ph*230}" r="4" fill="#cfeaff" opacity="${dua*(1-ph)}"/>`}
 let o=cam(camT(t,d,'in',1,1),s)+REF(T,224,'AL-BAQARAH · 2:37',4.5,120)+REF(T,232,'AL-A\'RAF · 7:23',5,120);
 if(T>A(226))o+=lb(960,220,'HE ACCEPTED HIS REPENTANCE',50,'#fff',pop(T,226,0,.8)*(T<A(228)?1:0));
 if(T>A(229)&&T<A(232))o+=`<g opacity="${pop(T,229,0,.8)}">${ic('q',960,300,1.6,'#ffd98a')}${lb(960,420,'WHAT WERE THESE WORDS? SCHOLARS DIFFER',38,'#fff')}</g>`;
 if(T>A(233)&&T<A(234))o+=lb(960,220,'"WE HAVE WRONGED OURSELVES"',54,'#fff',pop(T,233,0,.8));
 if(T>A(234)){const a=pop(T,234,0,.8);o+=`<g opacity="${a}"><g opacity=".9">${ic('cross',560,260,1.1,'#ff9a9a')}${lb(560,360,'NO EXCUSE',34,'#fff')}${ic('cross',1360,260,1.1,'#ff9a9a')}${lb(1360,360,'NO BLAME',34,'#fff')}</g></g>`}
 if(T>A(235))o+=lb(960,230,'ONLY AN ADMISSION',64,'#ffe7a0',pop(T,235,0,.8),8);
 return o};
SC.chosen=(t,d,T)=>{const b=pop(T,236,0,1.5);
 let s=bgR('gold2')+glow(960,540,900*b+100,.95)+`<circle cx="960" cy="540" r="${160+300*b}" fill="#fff8e0" opacity="${.5*b}"/>`+rays(960,560,28,2000,t,6.2,.55)+rosette(960,540,420,t*4,.25)+`<path d="M-300,1100 Q500,960 960,990 T2200,970 L2200,1300 L-300,1300Z" fill="#1a1008"/>`+hum(960,1010,2.0,'raise','#07070f')+orbs(60,t,100,1800,100,1000,'#fff',1.3);
 let o=cam(camT(t,d,'out',1.15,1),s)+REF(T,236,'TA-HA · 20:122',5,120);
 [['CHOSEN',237,.0],['FORGIVEN',237,.4],['GUIDED',238,.2]].forEach(([tx,i,f],k)=>{o+=lb(500+k*460,300,tx,60,'#fff',fr(T,i,f,.6),8)});
 if(T>A(239))o+=lb(960,960,'MISTAKE IN VERSE 121 · CHOICE IN VERSE 122',44,'#fff',pop(T,239,0,.8));
 if(T>A(240))o+=lb(960,960,'EVEN AFTER THE MISTAKE — NOT ABANDONED',48,'#ffe7a0',pop(T,240,0,.8));
 return o};
SC.descend=(t,d,T)=>{const p=cl(t/d),fallp=cl((T-A(241))/(ST[243]-ST[241]+6));
 let s=bgR('dawn2')+stars(100,t,0,23).replace(/opacity="/g,'opacity="0.')+glow(960,200,400,.5);
 for(let L=0;L<3;L++)for(let k=0;k<6;k++){const y=((k*260-(t*(80+L*90))%1560)+1560)%1560-200;s+=`<g opacity="${.5+L*.15}">${ic('cloud',(k*377+L*130)%2000,y,3+L,L?'#e8d8ff':'#8070a8')}</g>`}
 for(let i=0;i<14;i++){const x=rnd(i)*1900,y=((t*(300+rnd(i+1)*300)+rnd(i+3)*1200)%1400)-200;s+=`<line x1="${x}" y1="${y}" x2="${x-40}" y2="${y-160}" stroke="#fff3c8" stroke-width="3" opacity=".6"/>`}
 const land=sm((p-.55)/.4);s+=`<g transform="translate(0,${(1-land)*700})">${mount(760,240,'#6c4a6e',3,0)}${dune(860,70,'#c98f58',0,1,t,5)}${dune(960,90,'#7a4a2a',420,7,t,14)}${hum(900,1060,1.0,'walk','#07070f')}${hum(1010,1060,.95,'walk','#07070f',-1)}</g>`;
 let o=cam(camT(t,d,'dut',1.05,1),s)+REF(T,242,'AL-BAQARAH · 2:36 · AL-A\'RAF · 7:24',5,120);
 if(T>A(243))o+=lb(960,260,'A PLACE TO SETTLE · PROVISION FOR A TIME',44,'#fff',pop(T,243,0,.8)*(T<A(245)?1:0));
 [[245,.1,'sun','LIVE'],[245,.55,'mount','DIE'],[246,.2,'star','RAISED']].forEach(([i,f,k,tx],j)=>{const a=fr(T,i,f,.8)*(T<A(247)?1:0);o+=`<g opacity="${a}">${glow(520+j*440,420,130,.6)}${ic(k,520+j*440,420,1.5,'#ffe3a0')}${lb(520+j*440,560,tx,38,'#fff')}</g>`});
 if(T>A(247))o+=lb(960,260,'THE KHALIFA\'S STORY CONTINUES ON EARTH',46,'#ffe7a0',pop(T,247,0,.8));
 return o};
SC.guide=(t,d,T)=>{const p=cl(t/d);
 let s=bgR('dawn')+glow(1300,720,300,.95)+`<circle cx="1300" cy="720" r="70" fill="#fff6d6"/>`+rays(1300,740,14,1700,t,2.6,.45)+mount(740,260,'#6c4a6e',3,p*80)+dune(850,70,'#c98f58',0,1,t,5)+dune(960,90,'#a9703f',420,7,t,12);
 s+=`<path d="M-100,1010 Q700,940 1500,1000" stroke="#ffe7a0" stroke-width="8" fill="none" opacity=".35" stroke-dasharray="22 16"/>`;
 const n=T<A(252)?1:1+Math.min(4,Math.floor((T-A(252))*1.2));for(let i=0;i<n;i++){const x=200+p*900+i*-110;s+=hum(x,1040,1-.05*i,'walk','#07070f')+glow(x+44,930,70,.9)+`<ellipse cx="${x+44}" cy="935" rx="10" ry="16" fill="#fff0b0"/>`}
 let o=cam(camT(t,d,'L',1.03,1),s)+REF(T,249,'TA-HA · 20:123',5,120);
 if(T>A(250))o+=lb(960,230,'"WHOEVER FOLLOWS MY GUIDANCE WILL NOT GO ASTRAY"',44,'#fff',pop(T,250,0,.8)*(T<A(252)?1:0));
 if(T>A(252))o+=lb(960,230,'NEVER LEFT ALONE · GUIDANCE CAME ON DAY ONE',46,'#ffe7a0',pop(T,252,0,.8));
 return o};
SC.sons=(t,d,T)=>{const acc=pop(T,257,0,1.5),thr=pop(T,258,0,2),calm=pop(T,261,0,1.5),dk=pop(T,262,0,2.5);
 let s=bgR('dusk')+`<rect x="-900" y="-700" width="3800" height="2600" fill="#3a0808" opacity="${.5*thr*(1-calm)}"/>`+glow(960,500,500,.6)+mount(780,200,'#4a2a4a',3,0)+gnd(940,'#2a1620',50,1,t)+rays(480,-100,6,1700,t,.8,.4*acc)+`<polygon points="400,-100 560,-100 540,900 420,900" fill="url(#ray)" opacity="${acc*.9}"/>`;
 s+=`<g><rect x="430" y="850" width="110" height="70" fill="#5a4a3a"/>${glow(485,830,110*acc+10,acc)}<ellipse cx="485" cy="835" rx="${18*acc+2}" ry="${34*acc+2}" fill="#ffe7a0"/></g><g><rect x="1380" y="850" width="110" height="70" fill="#3a3030"/></g>`;
 s+=hum(330,1010,1.15,'stand','#07070f')+hum(1560,1010,1.15+.2*thr,'stand','#07070f',-1)+hum(1290,1010,1.1,calm>.5?'bow':'stand','#07070f');
 s+=`<rect x="-900" y="-700" width="3800" height="2600" fill="#05060f" opacity="${.5*dk}"/>`;
 let o=cam(camT(t,d,'drift',1.04,1),s)+REF(T,255,'AL-MA\'IDAH · 5:27–30',5,120);
 if(T>A(257))o+=lb(960,260,'ONE ACCEPTED · ONE NOT',50,'#fff',acc*(T<A(259)?1:0),6);
 if(T>A(259))o+=lb(960,260,'"ALLAH ONLY ACCEPTS FROM THE RIGHTEOUS"',44,'#ffe7a0',pop(T,259,0,.8)*(T<A(261)?1:0));
 if(T>A(261))o+=lb(960,260,'"I FEAR ALLAH" — HE WOULD NOT RAISE HIS HAND',42,'#fff',calm*(T<A(262)?1:0));
 if(T>A(262)&&T<A(263))o+=lb(960,260,'BUT HIS NAFS PUSHED HIM',50,'#ff9a5a',pop(T,262,0,.8));
 if(T>A(263)){const a=pop(T,263,0,.8);o+=`<g opacity="${a}">${lb(480,760,'?',120,'#ffd98a')}${lb(1440,760,'?',120,'#ffd98a')}${T>A(265)?lb(960,200,'NAMES COME FROM TAFSIR — NOT THE QUR\'AN',40,'#fff',pop(T,265,0,.8)):lb(960,200,'THE QUR\'AN SAYS: "TWO SONS OF ADAM"',40,'#fff')}${T>A(267)?lb(960,300,'WHAT WAS OFFERED? NOT STATED',40,'#ffd98a',pop(T,267,0,.8)):''}</g>`}
 return o};
SC.reflect=(t,d,T)=>{let s=bgR('space')+stars(100,t,-3,25)+glow(960,-40,520,.9)+rays(960,-30,16,1900,t,2.4,.4);
 const row=T<A(273)?1:0;
 for(let i=0;i<11;i++){const x=200+i*152,k=cl((T-A(274)-i*.28)/.9),fallT=sm((T-A(271)-i*.2)/1.0),pose=(T>A(271)&&T<A(274)+i*.28+.5)?(i%2?'bow':'kneel'):'stand';s+=ang(x,640,.5,t,i)}
 s+=`<path d="M-300,1100 Q500,900 960,940 T2200,920 L2200,1300 L-300,1300Z" fill="#0a0a14"/>`;
 const big=pop(T,273,0,1.5);
 if(T<A(273))for(let i=0;i<11;i++)s+=hum(200+i*152,1030,.8,T>A(274)?'stand':(T>A(271)&&i%3===0?'bow':'stand'),'#07070f');
 else s+=glow(960,800,300,.6)+hum(960,1020,1.7+.2*big,'stand','#07070f');
 if(T>A(274)){const rs=cl((T-A(274))/(ST[275]-ST[274]));for(let i=0;i<11;i++){const k=cl((rs*11-i)/2);s+=hum(200+i*152,1040-(1-k)*0,.8*(1-pop(T,274,0,.5)),'stand','#07070f')}}
 let o=cam(camT(t,d,'out',1.05,1),s);
 if(T>A(269)&&T<A(271))o+=lb(960,200,'"WILL YOU PLACE ON EARTH ONE WHO CAUSES CORRUPTION?"',42,'#fff',pop(T,269,0,.8));
 if(T>A(270)&&T<A(271))o+=lb(960,300,'"I KNOW WHAT YOU DO NOT KNOW"',46,'#ffe7a0',pop(T,270,0,.8));
 if(T>A(271)&&T<A(273))o+=lb(960,200,'FORGETTING · FALLING · REPENTING · RETURNING',44,'#ffe7a0',pop(T,271,0,.8));
 if(T>A(273))o+=lb(960,200,'THE STORY OF EVERY HUMAN WHO FALLS AND RETURNS',44,'#fff',pop(T,273,0,.8));
 return o};

// ===== scenes part 4 =====
function listRows(idx,t,tick,glowAll=0){let s='';
 for(let i=0;i<25;i++){const dd=i-idx;if(Math.abs(dd)>5.6)continue;const y=540+dd*175,far=cl(Math.abs(dd)/4.2),op=(1-far*.82),sz=82*(1-.22*far),nm=NAMES[i],w=nm.length*sz*.64;
  s+=`<g opacity="${op}" ${Math.abs(dd)>2.6?'filter="url(#blur8)"':''}><text x="${960-w/2-110}" y="${y+10}" font-size="30" fill="#ffd98a" text-anchor="end" opacity=".8" style="${FS};letter-spacing:3px">${String(i+1).padStart(2,'0')}</text><rect x="560" y="${y-sz*.5}" width="${Math.max(0,960-w/2-120-560)}" height="2" fill="#ffd98a" opacity=".7"/><rect x="${960+w/2+60}" y="${y-sz*.5}" width="${Math.max(0,1360-(960+w/2+60))}" height="2" fill="#ffd98a" opacity=".7"/><text x="960" y="${y+sz*.3}" font-size="${sz}" text-anchor="middle" fill="${i===0?'#fff6d6':'#f3e6c4'}" style="${F};letter-spacing:6px;font-weight:700;paint-order:stroke;stroke:#000;stroke-opacity:.5;stroke-width:6">${nm}${i<24?`<tspan font-size="${sz*.34}" dx="14" fill="#ffd98a">(AS)</tspan>`:''}</text></g>`;
  if(i===0&&tick>0)s+=`<g transform="translate(${960+w/2+170},${y-6}) scale(${1.1*tick})" opacity="${tick}">${glow(0,0,90,.9)}<path d="M-40,0 L-12,32 L44,-34" stroke="#7dffb0" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="140" stroke-dashoffset="${140*(1-tick)}"/></g>`}
 return s}
SC.listend=(t,d,T)=>{const tick=pop(T,277,0,.9),scr=sm((T-A(278))/(ST[279]-ST[278])),idx=scr*6.2;
 let s=bgR('space')+`<ellipse cx="520" cy="300" rx="800" ry="380" fill="url(#vio)" opacity=".8"/><ellipse cx="1500" cy="800" rx="760" ry="340" fill="url(#teal)" opacity=".8"/>`+stars(150,t,0,0)+rosette(960,540,430,t*3,.22)+rosette(960,540,660,-t*2,.12)+rays(960,-120,12,1900,t,1.8,.32);
 s+=rect_(500)+rect_(1417);
 s+=listRows(idx,t,tick);
 s+=orbs(30,t,300,1600,100,1000,'#fff3c8',.9);
 const out=T>A(280)?pop(T,280,0,2.5):0;
 let o=cam({z:1-.35*out,x:0,y:0,r:-2*out+Math.sin(t*.3)},s);
 if(T>A(280))o+=lb(960,960,'SO MANY STORIES STILL TO COME',50,'#ffe7a0',out);
 return o};
const rect_=x=>`<rect x="${x}" y="-600" width="3" height="2600" fill="#ffd98a" opacity=".3"/>`;
SC.comment=(t,d,T)=>{const a=pop(T,281,0,.9),b=pop(T,282,0,.9);
 let s=bgR('space')+stars(120,t,-3,28)+glow(960,540,520,.5)+rosette(960,540,500,t*3,.2)+rays(960,-100,12,1800,t,2,.3);
 s+=`<g transform="translate(0,${6*Math.sin(t*2)})">${glow(960,520,300,.7)}<g opacity="${a}">${ic('bubble',960,520,2.6*a+.01,'#fff3d0',t)}</g></g>`;
 for(let i=0;i<8;i++){const ph=((t*.3+i*.125)%1);s+=`<g opacity="${b*(1-ph)}" transform="translate(${760+i*60},${760-ph*320}) scale(.7)"><path d="M0,20 C-40,-10 -30,-40 0,-20 C30,-40 40,-10 0,20Z" fill="#ff7a9a"/></g>`}
 return cam(camT(t,d,'in',1,.6),s)+lb(960,230,'LIKING THE ISLAMIC SERIES?',60,'#fff',a,6)+lb(960,900,'TELL US IN THE COMMENTS',50,'#ffe7a0',a)+lb(960,980,'YOUR VOICE SHAPES IT',40,'#ffd98a',b)};
const ngt=(t,sd=30)=>bgR('night')+stars(150,t,-3,sd)+glow(1500,230,220,.35);
SC.idris=(t,d,T)=>{let s=ngt(t,31)+mount(760,260,'#0b1236',3,0)+dune(900,60,'#14102a',0,1,t,5)+dune(990,70,'#0a0814',300,4,t,9);
 s+=hum(430,1000,1.2,'sit','#030308')+glow(430,860,90,.5)+`<ellipse cx="470" cy="880" rx="16" ry="22" fill="#ffe7a0"/>`;
 const a=pop(T,284,0,1),b=pop(T,285,0,.9),c=pop(T,286,0,.9);
 s+=rosette(1200,420,300,t*3,.22*a)+rays(1200,-100,8,1700,t,1.0,.25);
 let o=cam(camT(t,d,'in',1,1),s)+lb(1200,430,'IDRIS',130,'#ffe7a0',a,16)+lb(1200,520,'(AS)',50,'#ffd98a',a,8)+lb(1200,600,'THE NEXT NAME',34,'#fff',pop(T,283,0,.8)*(T<A(285)?1:0),10);
 if(T>A(285))o+=`<g opacity="${b*(T<A(286)?1:.4)}">${ic('book',700,200,1.2,'#ffe3a0')}${ic('book',900,200,1.2,'#ffe3a0')}${lb(800,310,'ONLY TWO PLACES IN THE QUR\'AN',30,'#fff')}</g>`;
 if(T>A(286))o+=`<g opacity="${c}">${glow(1200,820,200,.8)}${ic('rock',1200,820,2.2,'#7a7a8a')}${lb(1200,960,'BUT WHAT IS THERE IS HEAVY',44,'#fff')}</g>`;
 return o};
SC.truth=(t,d,T)=>{const a=pop(T,288,0,1.2);
 let s=ngt(t,33)+glow(960,540,520,.7)+rosette(960,540,420,t*3,.25)+rays(960,-100,14,1800,t,2.0,.4)+book(960,560,2.4+.05*Math.sin(t))+orbs(40,t,300,1600,100,1000,'#fff3c8',1);
 return cam(camT(t,d,'in',1,.8),s)+REF(T,287,'MARYAM · 19:56',5,120)+lb(960,200,'"A MAN OF TRUTH AND A PROPHET"',56,'#fff',a,6)+lb(960,960,'SIDDIQ',70,'#ffe7a0',pop(T,289,0,.8),14)};
SC.raised=(t,d,T)=>{const r=sm((T-A(291))/(ST[293]-ST[291])*1.0);
 let s=ngt(t,35)+mount(900,360,'#0b1236',2,0)+mount(960,240,'#05060f',6,0);
 s+=`<polygon points="880,${1000-r*1100} 1040,${1000-r*1100} 1100,1000 820,1000" fill="url(#ray)" opacity="${.5+.5*r}"/>`+glow(960,-40,420,r);
 s+=hum(960,860-r*820,1.0-r*.5,'raise','#030308')+glow(960,740-r*820,120,.8);
 for(let i=0;i<50;i++){const ph=((t*.3+i*.02)%1);s+=`<circle cx="${960+Math.sin(i*5)*140}" cy="${1000-ph*1100}" r="${2+(i%3)}" fill="#ffe7a0" opacity="${(1-ph)*.8}"/>`}
 return cam(camT(t,d,'up',1.05,1),s)+REF(T,290,'MARYAM · 19:57',5,120)+lb(960,230,'"WE RAISED HIM TO A HIGH STATION"',54,'#fff',pop(T,291,0,.8))};
SC.patient=(t,d,T)=>{let s=bgR('dusk')+glow(1500,700,300,.9)+`<circle cx="1500" cy="700" r="70" fill="#fff6d6"/>`+rays(1500,720,12,1700,t,2.4,.35)+mount(780,200,'#4a2a4a',3,0)+dune(900,70,'#8a4f3c',0,2,t,6)+dune(990,80,'#2a1620',300,5,t,10);
 [[560,1.1],[860,1.0],[1160,1.05]].forEach(([x,sc],i)=>s+=hum(x,1030,sc,'sit','#07070f')+`<g opacity="${pop(T,294,i*.9,.8)}">${glow(x,700,110,.6)}${ic('hour',x,700,.9,'#ffe3a0')}</g>`);
 return cam(camT(t,d,'R',1.03,1),s)+REF(T,293,'AL-ANBIYA · 21:85',5,120)+lb(560,320,'IDRIS',44,'#ffe7a0',pop(T,293,0,.7))+lb(860,320,'ISMAIL',44,'#ffe7a0',pop(T,293,.9,.7))+lb(1160,320,'DHUL-KIFL',44,'#ffe7a0',pop(T,293,1.8,.7))+lb(960,980,'ALL WERE OF THE PATIENT',52,'#fff',pop(T,294,0,.8))};
SC.unknown=(t,d,T)=>{let s=bgR('dark')+glow(960,520,500,.2)+stars(70,t,-2,37);
 for(let k=0;k<8;k++)s+=`<ellipse cx="${(k*300+t*(14+k*3))%2300-200}" cy="${700+k*40}" rx="520" ry="70" fill="#3a3a4a" opacity=".22"/>`;
 s+=hum(960,1020,1.5,'stand','#05050a')+glow(960,760,160,.25);
 const qs=[['?',560,420,'CITY'],['?',960,300,'PEOPLE'],['?',1360,420,'ERA']];
 qs.forEach(([q,x,y,tx],i)=>{s+=`<g opacity="${pop(T,297,i*.8,.8)*(T<A(298)?1:0)}">${ic('q',x,y,1.8,'#ffd98a')}${lb(x,y+120,tx,34,'#fff')}</g>`});
 let o=cam(camT(t,d,'in',1,.8),s)+lb(960,180,'THE QUR\'AN SAYS NOTHING MORE',48,'#fff',pop(T,296,0,.8)*(T<A(298)?1:0));
 if(T>A(298)){const ic3=[['pen',500,'FIRST TO WRITE'],['star',960,'KNEW THE STARS'],['needle',1420,'SEWED CLOTHES']];ic3.forEach(([k,x,tx],i)=>{o+=`<g opacity="${fr(T,299,i*.3,.8)*(T<A(300)?1:.55)}">${glow(x,360,130,.5)}${ic(k,x,360,1.8,'#ffe3a0')}${lb(x,520,tx,32,'#fff')}</g>`})}
 if(T>A(300)){const a=pop(T,300,0,.9);o+=`<g opacity="${a}"><rect x="360" y="600" width="1200" height="160" rx="24" fill="#000" opacity=".6"/>${lb(960,672,'FROM TAFSIR & HISTORY NARRATIONS',44,'#ffd98a')}${lb(960,732,'NOT FROM THE QUR\'AN OR AUTHENTIC HADITH',36,'#fff')}</g>`}
 if(T>A(301))o+=lb(960,880,'A NARRATION — NOT TREATED AS FACT',48,'#ffe7a0',pop(T,301,0,.8));
 return o};
SC.heavens=(t,d,T)=>{const p=cl(t/d);
 let s=ngt(t,41)+rays(960,1100,14,2000,t,1.8,.18);
 for(let i=0;i<7;i++){const r=200+i*120,hl=(i===3&&T>A(305)?1:0),hp=(i===6&&T>A(306)?1:0);s+=`<ellipse cx="960" cy="1060" rx="${r*1.5}" ry="${r*.9}" fill="none" stroke="${hl?'#ffe7a0':'#5a6aa0'}" stroke-width="${hl?8:3}" opacity="${hl?1:.5}"/>`+lb(960+r*1.5-40,1060-r*.9+40,String(i+1),22,'#9fb0ff',.7,0)}
 const up=sm((T-A(304))/(ST[305]-ST[304]));s+=`<polygon points="900,1100 1020,1100 990,${-100} 930,${-100}" fill="url(#ray)" opacity="${.35+.5*pop(T,304,0,1)}"/>`+hum(960,1070-up*520,.6-up*.2,'stand','#030308')+glow(960,980-up*520,80,.8);
 if(T>A(306)){const g=pop(T,306,0,1.2);s+=glow(960,-20,520,g)+tree(480,260,.9,'#2a9a62',t,3)+tree(1440,260,.9,'#2a9a62',t,4)}
 let o=cam(camT(t,d,'down',1.04,1),s)+lb(960,150,'WHAT WAS THE "HIGH STATION"?',56,'#fff',pop(T,303,0,.8)*(T<A(304)?1:0));
 if(T>A(304))o+=REF(T,304,'THE NIGHT OF ISRA',5,120)+lb(960,230,'"WELCOME, PIOUS PROPHET AND PIOUS BROTHER"',44,'#fff',pop(T,304,0,.8)*(T<A(305)?1:0));
 if(T>A(305))o+=lb(500,300,'4TH HEAVEN',60,'#ffe7a0',pop(T,305,0,.8)*(T<A(307)?1:.5),8)+lb(500,370,'IBN KATHIR FROM MUJAHID',28,'#fff',pop(T,305,.3,.8)*(T<A(306)?1:0));
 if(T>A(306))o+=lb(1420,300,'PARADISE',60,'#ffe7a0',pop(T,306,0,.8)*(T<A(307)?1:.5),8)+lb(1420,370,'AL-HASAN & OTHERS',28,'#fff',pop(T,306,.3,.8)*(T<A(307)?1:0));
 if(T>A(307))o+=lb(960,980,'TWO VIEWS AMONG SCHOLARS',50,'#fff',pop(T,307,0,.8));
 return o};
SC.ask=(t,d,T)=>{const a=pop(T,308,0,.9),b=pop(T,309,0,.8),n=pop(T,310,0,1);
 let s=bgR('space')+stars(140,t,-3,43)+glow(960,540,520,.5)+rosette(960,540,480,t*3,.2)+rays(960,-100,12,1800,t,2,.3);
 s+=`<g opacity="${a*(1-.85*n)}">${glow(520,560,230,.7)}${ic('cloud',520,560,2.2,'#fff3c8')}${lb(520,740,'4TH HEAVEN',44,'#ffe7a0')}${glow(1400,560,230,.7)}${ic('tree',1400,560,2.2,'#7fe0a0')}${lb(1400,740,'PARADISE',44,'#ffe7a0')}${lb(960,580,'OR',50,'#fff')}</g>`;
 s+=`<g opacity="${b}">${ic('bubble',960,880,1.2,'#fff3d0',t)}</g>`;
 return cam(camT(t,d,'in',1,.6),s)+lb(960,200,'WHERE WAS HE RAISED TO?',64,'#fff',a,6)+lb(960,990,'TELL US IN THE COMMENTS',42,'#ffe7a0',b)+(T>A(310)?`<rect x="0" y="0" width="1920" height="1080" fill="#000" opacity="${.45*n}"/>`+lb(960,470,'NEXT: IDRIS (AS)',90,'#ffe7a0',n,12)+lb(960,570,'THE FULL STORY — WITH THINGS THAT MAY STOP YOU',36,'#fff',n):'')};
const LOGO='logo.png';
SC.end=(t,d,T)=>{const a=eo(t/.8);let s=bgR('space')+stars(120,t,-3,45)+glow(960,540,600,.5*a)+rosette(960,500,420,t*3,.2)+rays(960,-100,12,1800,t,2,.25);
 return s+`<image href="${LOGO}" x="${960-130}" y="${300}" width="260" height="260" opacity="${a}"/>`+lb(960,660,'LORE DROPPING',64,'#fff',a,12)+lb(960,740,'THE ISLAMIC CHRONICLES',34,'#ffd98a',a,10)};

let QT=5.8;
const SB=[[0,'title'],[4,'list'],[9,'hall'],[12,'src'],[18,'light'],[20,'ann'],[24,'succ'],[29,'angels'],[34,'know'],[41,'names'],[54,'views'],[60,'unseen'],[65,'recap'],[68,'q'],[71,'clay'],[79,'soils'],[86,'hands'],[95,'soul'],[102,'soulq'],[108,'size'],[114,'greet'],[119,'week'],[124,'prost'],[132,'jinn'],[139,'quest'],[146,'compare'],[154,'arr'],[159,'fork'],[161,'expel'],[166,'respite'],[170,'vow'],[178,'gate'],[181,'tree'],[192,'promise'],[201,'whisper'],[211,'fall'],[218,'cover'],[224,'repent'],[236,'chosen'],[241,'descend'],[248,'guide'],[254,'sons'],[268,'reflect'],[275,'listend'],[281,'comment'],[283,'idris'],[287,'truth'],[290,'raised'],[293,'patient'],[296,'unknown'],[302,'heavens'],[308,'ask'],[311,'end']];
const SBT=SB.map(([i,n],k)=>({a:ST[i],b:k+1<SB.length?ST[SB[k+1][0]]:DUR,n,f:SC[n]}));
const HI=/^(Allah|Adam|Iblis|Qur'an|Hadith|Paradise|Earth|clay|soul|fire|Idris|angels|Khalifa|jinn|repentance|forgiveness|guidance|arrogance|desire|Friday|truth|Hadith,)/i;
const CP=CAPS.map(([i,h,tx])=>{const a=ST[i],b=i+1<ST.length?ST[i+1]:DUR-.4,m=(a+b)/2;
 return {a:h==='b'?m:a+.04,b:h==='a'?m:b-.06,tx}});
function capX(t,c){if(t<c.a||t>c.b+.4)return'';const ws=c.tx.split(' '),n=ws.length,dur=Math.max(.5,c.b-c.a),fo=1-sm((t-c.b)/.3),sz=ws.length>14?44:50;
 const wid=w=>(w.length+1)*sz*.58;let lines=[],cur=[],cw=0;ws.forEach((w,i)=>{if(cw+wid(w)>1500&&cur.length){lines.push(cur);cur=[];cw=0}cur.push([w,i]);cw+=wid(w)});lines.push(cur);
 let o='';lines.forEach((ln,li)=>{const tot=ln.reduce((a,x)=>a+wid(x[0]),0)-sz*.58,yy=1010-(lines.length-1-li)*sz*1.3;
  o+=`<rect x="${960-tot/2-30}" y="${yy-sz*.92}" width="${tot+60}" height="${sz*1.32}" rx="20" fill="#000" opacity="${.5*fo*cl((t-c.a)/.2)}"/><text x="960" y="${yy}" font-size="${sz}" text-anchor="middle" style="${FS};font-weight:800;white-space:pre;paint-order:stroke;stroke:#000;stroke-width:6">`+ln.map(([w,i],k)=>{const al=eo((t-(c.a+(i/n)*dur*.6))/.2)*fo,cw_=w.replace(/[^A-Za-z']/g,'');return `<tspan fill="${HI.test(cw_)?'#ffd24a':'#fff'}" fill-opacity="${al}" stroke-opacity="${.5*al}">${w.replace(/&/g,'&amp;')}${k<ln.length-1?' ':''}</tspan>`}).join('')+`</text>`});return o}
function renderAt(t){let k=SBT.findIndex(x=>t<x.b);if(k<0)k=SBT.length-1;const S=SBT[k],T=t;let s=S.f(t-S.a,S.b-S.a,T);
 if(k>0&&t-S.a<.6){const P=SBT[k-1];s=`<g>${P.f(t-P.a,P.b-P.a,T)}</g><g opacity="${sm((t-S.a)/.6)}">${s}</g>`}
 s=DEFS+s+`<rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" filter="url(#grain)"/>`;
 if(k<SBT.length-1||true){let any=false;CP.forEach(c=>{if(t>=c.a&&t<=c.b+.4&&!(S.n==='end')){s+=capX(t,c)}})}
 const fd=t<.5?1-t/.5:(t>DUR-.8?cl((t-(DUR-.8))/.8):0);if(fd>0)s+=`<rect width="${W}" height="${H}" fill="#000" opacity="${fd}"/>`;
 document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;return true}
