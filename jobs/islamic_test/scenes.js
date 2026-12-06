const W=1920,H=1080,DUR=16;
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
<filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter><filter id="blur20"><feGaussianBlur stdDeviation="20"/></filter>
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
 return cam(c,s)+cap(t,2.2,5.4,['THE ISLAMIC CHRONICLES'],900,38,'#ffd98a')+cap(t,3.0,5.6,['PROPHET ADAM (AS)'],990,60,'#ffffff')}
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
 return out+cap(t,2.6,5.6,['SURAH AL-BAQARAH · 2:30'],150,34,'#ffd98a')+cap(t,2.9,5.7,['"Indeed, I will make upon the earth','a successive authority."'],225,46,'#ffffff')}
// Scene C: garden of light, tracking shot (11-16)
function sC(t){const p=t/5,c={x:-300+p*600,y:0,z:1.12-.06*sm(p),r:-1+2*p};
 let s=`<rect x="-900" y="-400" width="4000" height="2000" fill="url(#gold2)"/>`;
 s+=`<circle cx="1300" cy="360" r="300" fill="url(#gold)" opacity=".9"/>`+rays(1300,380,14,1500,t,2.4,.45);
 s+=mount(640,200,'#4f8f86',2,0)+mount(700,160,'#2f7a63',5,150);
 s+=`<g transform="translate(${-c.x*.2},0)">${[0,1,2,3,4,5,6].map(i=>tree(100+i*330,760,.5+.08*(i%3),'#2f8f58',t,i)).join('')}</g>`;
 s+=`<path d="M-300,800 Q500,760 1100,830 T2400,780 L2400,1100 L-300,1100Z" fill="#3f8fb0"/><path d="M-300,860 Q500,820 1100,880 T2400,840 L2400,1100 L-300,1100Z" fill="#7fc0d8" opacity=".5"/>`+[...Array(26)].map((_,i)=>`<line x1="${rnd(i)*2200-200}" y1="${850+rnd(i+3)*180}" x2="${rnd(i)*2200-200+60+rnd(i+1)*80}" y2="${850+rnd(i+3)*180}" stroke="#fff6d0" stroke-width="3" opacity="${.15+.3*Math.sin(t*2+i)**2}"/>`).join('');
 s+=`<rect x="-300" y="940" width="2800" height="300" fill="#143d2c"/>`+[...Array(9)].map((_,i)=>tree(-100+i*330,1040+rnd(i)*30,.7+.25*rnd(i+3),'#0d3a24',t,i+20)).join('')+`<circle cx="1280" cy="620" r="520" fill="url(#gold)" opacity=".5"/>`+tree(1280,930,2.3,'#2a9a62',t,77)+``;
 s+=orbs(46,t,-100,2000,300,1050,'#fff3c8',1.1);
 const A=cam(c,s);
 
 return A+cap(t,.6,4.4,['SURAH AL-BAQARAH · 2:31'],160,34,'#ffd98a')+cap(t,.9,4.5,['"And He taught Adam the names, all of them."'],235,44,'#ffffff')+cap(t,3.4,5.2,['ADAM (AS) · THE FIRST HUMAN BEING'],960,40,'#ffd98a')}
function renderAt(t){let s;
 if(t<5.6)s=sA(t);else if(t<11)s=sB(t-5.4);else s=sC(t-11);
 if(t>5.4&&t<5.9){let k=(5.9-t)/.5;s=sA(5.59)+`<g opacity="${1-k}">${sB(t-5.4)}</g>`}
 if(t>10.8&&t<11.3){let k=(t-10.8)/.5;s=`${sB(5.59)}<g opacity="${k}">${sC(t-11<0?0:t-11)}</g>`}
 s=DEFS+s+`<rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" filter="url(#grain)"/>`;
 let f=t<.6?1-t/.6:(t>DUR-.7?cl((t-(DUR-.7))/.7):0);if(f>0)s+=`<rect width="${W}" height="${H}" fill="#000" opacity="${f}"/>`;
 document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;return true}
