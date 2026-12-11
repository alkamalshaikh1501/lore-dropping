const W=1920,H=1080,DUR=1124.62;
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
<linearGradient id="dawn2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1233"/><stop offset=".55" stop-color="#3a2f6e"/><stop offset="1" stop-color="#e6a35a"/></linearGradient><linearGradient id="teal2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#021218"/><stop offset=".6" stop-color="#0a3340"/><stop offset="1" stop-color="#14505e"/></linearGradient><linearGradient id="flame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff3b0a"/><stop offset=".6" stop-color="#ff9a1a"/><stop offset="1" stop-color="#ffe27a"/></linearGradient><radialGradient id="redg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff4a1a" stop-opacity=".7"/><stop offset="1" stop-color="#ff4a1a" stop-opacity="0"/></radialGradient><linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02030c"/><stop offset="1" stop-color="#0d1438"/></linearGradient><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1236"/><stop offset=".55" stop-color="#b24a6e"/><stop offset="1" stop-color="#ff9a5a"/></linearGradient><linearGradient id="fire" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140403"/><stop offset=".6" stop-color="#5a1208"/><stop offset="1" stop-color="#c2410c"/></linearGradient><linearGradient id="dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04040a"/><stop offset="1" stop-color="#17121f"/></linearGradient><linearGradient id="moscow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a1c"/><stop offset=".55" stop-color="#1f1a3a"/><stop offset="1" stop-color="#6a3030"/></linearGradient><linearGradient id="redn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0508"/><stop offset="1" stop-color="#3a0c12"/></linearGradient><linearGradient id="sovd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14070a"/><stop offset="1" stop-color="#3a0d14"/></linearGradient><filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter><filter id="blur20"><feGaussianBlur stdDeviation="20"/></filter>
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

const ST=[0.11, 1.67, 2.4, 10.75, 14.28, 20.11, 21.01, 21.62, 26.37, 33.46, 38.23, 38.85, 45.92, 49.73, 53.84, 60.32, 67.69, 73.2, 79.15, 81.23, 89.47, 94.73, 99.63, 104.03, 113.76, 116.34, 123.89, 127.89, 130.05, 132.85, 140.76, 144.7, 146.68, 154.86, 158.47, 167.08, 175.54, 184.54, 190.02, 192.51, 202.5, 204.8, 206.07, 208.59, 213.51, 219.43, 223.68, 233.88, 236.93, 242.42, 248.71, 250.88, 254.12, 259.84, 266.0, 271.22, 274.58, 275.22, 282.87, 286.12, 292.99, 295.06, 303.82, 305.41, 307.66, 315.65, 319.76, 324.35, 332.86, 339.5, 343.96, 345.71, 356.14, 358.76, 366.03, 368.45, 375.23, 379.42, 387.65, 389.38, 394.32, 401.72, 407.63, 411.26, 414.13, 418.45, 420.05, 425.14, 431.49, 434.08, 435.53, 437.35, 443.98, 446.96, 450.93, 457.47, 461.3, 463.65, 465.64, 470.77, 473.57, 480.78, 488.95, 491.21, 496.06, 497.77, 502.29, 505.99, 508.18, 515.26, 515.45, 516.14, 521.66, 523.34, 527.3, 530.32, 531.49, 537.2, 540.38, 547.76, 552.52, 554.29, 556.16, 559.25, 562.23, 571.83, 578.63, 579.16, 592.89, 598.35, 602.04, 608.8, 617.55, 623.31, 626.5, 632.01, 635.75, 644.28, 651.07, 654.06, 655.41, 660.62, 668.12, 671.07, 673.07, 675.6, 678.19, 683.94, 688.33, 693.43, 702.55, 709.09, 711.11, 716.86, 719.17, 722.49, 727.84, 730.01, 735.47, 745.22, 748.82, 752.37, 766.17, 773.88, 783.09, 789.06, 793.25, 797.41, 805.88, 810.65, 815.18, 822.17, 829.36, 832.2, 835.33, 836.63, 838.09, 842.14, 845.93, 849.18, 854.8, 862.07, 868.49, 876.63, 882.09, 886.06, 891.19, 892.3, 895.07, 900.33, 901.86, 909.89, 915.99, 927.52, 934.15, 936.35, 943.88, 955.83, 961.49, 962.69, 966.43, 971.56, 973.24, 978.41, 983.2, 990.23, 994.97, 1002.59, 1007.62, 1014.22, 1018.14, 1020.49, 1027.0, 1031.35, 1035.93, 1041.04, 1046.83, 1056.81, 1064.65, 1069.61, 1074.82, 1077.64, 1080.57, 1082.34, 1093.15, 1095.29, 1098.88, 1101.98, 1107.71, 1111.37, 1116.24, 1117.81, 1122.29];let QT=99;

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
const REF=(T,i,tx,dur=4.5,y=140)=>{const a=eo((T-ST[i])/.6)*(1-sm((T-ST[i]-dur)/.5));return a<=0?'':`<g opacity="${a}"><rect x="${960-tx.length*13-30}" y="${y-44}" width="${tx.length*26+60}" height="68" rx="34" fill="#000" opacity=".5"/>${lb(960,y,tx,34,'#ffd98a',1,6)}</g>`};

// ===== Idris engine additions =====
const PS=[0, 5, 8, 12, 17, 21, 28, 33, 40, 46, 50, 55, 62, 68, 77, 81, 85, 90, 97, 104, 112, 117, 120, 125, 130, 133, 138, 147, 151, 160, 164, 165, 168, 174, 177, 184, 187, 194, 200, 206, 210, 215, 218, 224, 230];
const PT=p=>ST[PS[p]],PE=p=>p+1<PS.length?ST[PS[p+1]]:DUR,PF=(p,f)=>PT(p)+f*(PE(p)-PT(p));
const pp2=(T,p,f=0,w=.8)=>eo((T-PF(p,f))/w);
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

// ===== Soviet helpers =====
const snow=(t,n=90,sp=1,op=.8)=>{let s='';for(let i=0;i<n;i++){const z=.4+rnd(i)*.9,x=((rnd(i+1)*2100+t*18*z*sp+Math.sin(t*.7+i)*30)%2100)-100,y=((rnd(i+2)*1200+t*(60+80*z)*sp)%1200)-60;s+=`<circle cx="${x}" cy="${y}" r="${1.2+z*2.2}" fill="#fff" opacity="${op*(.3+.5*z)}"/>`}return s};
const star5=(x,y,r,col)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r;p+=`${x+Math.cos(a)*rr},${y+Math.sin(a)*rr} `}return `<polygon points="${p}" fill="${col}"/>`};
const tower=(x,y,s,col,t,lit=1)=>`<g transform="translate(${x},${y}) scale(${s})" fill="${col}"><rect x="-70" y="-330" width="140" height="330"/><rect x="-86" y="-350" width="172" height="26"/><rect x="-56" y="-470" width="112" height="124"/><rect x="-44" y="-560" width="88" height="96"/><polygon points="-52,-560 0,-700 52,-560"/><rect x="-6" y="-740" width="12" height="50"/>${lit?glow(0,-760,90,.9,'redg')+star5(0,-760,34,'#ff3b2a'):''}<circle cx="0" cy="-270" r="38" fill="#e9d9a0" opacity="${.55*lit}"/><rect x="-18" y="-210" width="36" height="60" fill="#e9d9a0" opacity="${.35*lit}"/></g>`;
const wallK=(y,col,x0=-100,x1=2100)=>{let s=`<rect x="${x0}" y="${y}" width="${x1-x0}" height="160" fill="${col}"/>`;for(let x=x0;x<x1;x+=44)s+=`<polygon points="${x},${y} ${x},${y-22} ${x+14},${y-34} ${x+28},${y-22} ${x+28},${y}" fill="${col}"/>`;return s};
const basil=(x,y,s,col)=>{const D=[[0,-210,50,120],[-90,-150,34,90],[90,-150,34,90],[-150,-100,28,70],[150,-100,28,70]];let o=`<g transform="translate(${x},${y}) scale(${s})" fill="${col}"><rect x="-190" y="-110" width="380" height="110"/>`;D.forEach(([dx,dy,r,h])=>{o+=`<rect x="${dx-r*.6}" y="${dy}" width="${r*1.2}" height="${-dy-90}"/><path d="M${dx-r},${dy} Q${dx-r*1.1},${dy-h*.7} ${dx},${dy-h*1.3} Q${dx+r*1.1},${dy-h*.7} ${dx+r},${dy}Z"/>`});return o+`</g>`};
const flagSU=(x,y,s,t,drop=0)=>{const w=300,h=190,n=14;let top='',bot='';for(let i=0;i<=n;i++){const u=i/n;top+=`${i?'L':'M'}${u*w},${Math.sin(u*5-t*4)*10*u}`}for(let i=n;i>=0;i--){const u=i/n;bot+=`L${u*w},${Math.sin(u*5-t*4)*10*u+h}`}
 return `<g transform="translate(${x},${y+drop}) scale(${s})"><rect x="-8" y="-20" width="12" height="${h+420}" fill="#2a2a30"/><path d="${top}${bot}Z" fill="#c8102e"/><g stroke="#ffd34a" stroke-width="7" fill="none"><path d="M54,70 q30,-44 62,-10" /><path d="M64,32 l44,52"/></g>${star5(150,52,20,'#ffd34a')}</g>`};
const flagRU=(x,y,s,t)=>{const w=300,h=190;let o='';[['#fff',0],['#0039a6',1],['#d52b1e',2]].forEach(([c,k])=>{let a='',b='';for(let i=0;i<=12;i++){const u=i/12;a+=`${i?'L':'M'}${u*w},${Math.sin(u*5-t*4)*10*u+k*h/3}`}for(let i=12;i>=0;i--){const u=i/12;b+=`L${u*w},${Math.sin(u*5-t*4)*10*u+(k+1)*h/3}`}o+=`<path d="${a}${b}Z" fill="${c}"/>`});return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-8" y="-20" width="12" height="${h+420}" fill="#2a2a30"/>${o}</g>`};
const man=(x,y,s,pose='stand',col='#0a0a12',fl=1,hat=0,rim='#ffb36a')=>{let b='';const head=(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="22"/>`+(hat?`<path d="M${cx-25},${cy-6} Q${cx},${cy-44} ${cx+25},${cy-6} L${cx+29},${cy+6} L${cx-29},${cy+6}Z"/>`:'');
 const body=`<path d="M-34,-156 Q0,-170 34,-156 L46,0 L-46,0Z"/>`;
 if(pose==='stand')b=head(0,-182)+body;else if(pose==='walk')b=head(8,-182)+`<path d="M-30,-156 Q6,-170 38,-154 L56,0 L-34,0Z"/><path fill="none" stroke-width="14" stroke-linecap="round" d="M14,-146 L48,-104"/>`;
 else if(pose==='sit')b=head(0,-132)+`<path d="M-34,-108 Q0,-122 34,-108 L52,0 L-52,0Z"/>`;else if(pose==='point')b=head(0,-182)+body+`<path fill="none" stroke-width="14" stroke-linecap="round" d="M20,-146 L78,-176"/>`;
 else if(pose==='fist')b=head(0,-182)+body+`<path fill="none" stroke-width="14" stroke-linecap="round" d="M20,-146 L40,-222"/>`;
 return `<g transform="translate(${x},${y}) scale(${s*fl},${s})" fill="${col}" stroke="${col}" style="filter:drop-shadow(${3*fl}px 0 0 ${rim})">${b}</g>`};
const crowdS=(n,y,sc,seed,t,col,op=1,hat=1)=>{let s='';for(let i=0;i<n;i++){const x=(i+.5)*(2000/n)+rnd(i+seed)*40-60;s+=man(x,y+rnd(i+seed+3)*22,sc*(.85+.3*rnd(i+seed+5)),i%5===0?'fist':(i%3?'stand':'walk'),col,i%2?1:-1,hat&&i%3!==0)}return `<g opacity="${op}">${s}</g>`};
const tank=(x,y,s,col,fl=1)=>`<g transform="translate(${x},${y}) scale(${s*fl},${s})" fill="${col}"><rect x="-120" y="-50" width="240" height="44" rx="14"/><path d="M-70,-50 L-50,-92 L60,-92 L84,-50Z"/><rect x="50" y="-84" width="170" height="14"/><circle cx="-90" cy="-16" r="16"/><circle cx="-45" cy="-14" r="16"/><circle cx="0" cy="-14" r="16"/><circle cx="45" cy="-14" r="16"/><circle cx="90" cy="-16" r="16"/></g>`;
const blocks=(y,col,seed=1,lit='#ffcf7a')=>{let s='';for(let i=0;i<10;i++){const x=i*210-80,h=220+rnd(i+seed)*260;s+=`<rect x="${x}" y="${y-h}" width="180" height="${h}" fill="${col}"/>`;for(let r=0;r<Math.floor(h/48);r++)for(let c=0;c<4;c++)if(rnd(i*31+r*7+c+seed)>.55)s+=`<rect x="${x+14+c*40}" y="${y-h+16+r*46}" width="22" height="28" fill="${lit}" opacity=".7"/>`}return s};
const sky=(id,t,seed,mx=1500,my=240)=>bgV2(id)+stars(100,t,-2,seed)+glow(mx,my,340,.45)+`<circle cx="${mx}" cy="${my}" r="54" fill="#e8ecff"/>`+pcloud(((t*14)%2600)-300,200,1.8,'#2a3566',.35)+pcloud(((t*9+900)%2600)-300,310,2.2,'#2a3566',.3);
const gnd=(y,col)=>`<rect x="-300" y="${y}" width="2600" height="${1200-y}" fill="${col}"/>`;
const chip=(x,y,tx,op=1,sz=40,col='#ffd98a')=>op<=.01?'':`<g opacity="${op}"><rect x="${x-tx.length*sz*.36-28}" y="${y-sz*.9}" width="${tx.length*sz*.72+56}" height="${sz*1.5}" rx="${sz*.75}" fill="#000" opacity=".55"/>${lb(x,y,tx,sz,col,1,5)}</g>`;
const SU_RED='#c8102e';
const tiles=(x0,y0,cw,ch,n,col,t,lit)=>{let s='';for(let i=0;i<n;i++){const c=i%5,r=Math.floor(i/5),px=x0+c*cw,py=y0+r*ch,l=lit?lit(i):1;s+=`<rect x="${px+4}" y="${py+4}" width="${cw-8}" height="${ch-8}" rx="10" fill="${l?col:'#3a3a44'}" opacity="${l?.85+.1*Math.sin(t*2+i):.5}"/>`+star5(px+cw/2,py+ch/2,Math.min(cw,ch)*.2,l?'#ffd34a':'#55555f')}return s};
const globeT=(T,p,f,to,dig=0)=>{const v=to*eo((T-PF(p,f))/1.6);return dig?v.toFixed(dig):Math.round(v).toLocaleString('en-US')};
const pp=pp2;

// ===== Soviet scenes A =====
const SS={};
const C=(t,d,k,z,s)=>cam(camT(t,d,k,z,1),s);
SS.hook=(t,d,T)=>{let s=bgV2('redn')+`<rect x="0" y="700" width="1920" height="400" fill="#120508"/>`+flagSU(250,220,1.6,t)+`<polygon points="1200,0 1500,0 1700,1080 900,1080" fill="url(#ray)" opacity=".18"/><polygon points="520,0 720,0 900,1080 380,1080" fill="url(#ray)" opacity=".14"/>`
 +`<rect x="780" y="720" width="620" height="60" fill="#2a1a14"/><rect x="800" y="780" width="580" height="300" fill="#1a0e0c"/>`+man(1090,720,2.1,'sit','#07060a',1,0,'#ffb36a')+glow(1090,520,200,.35)
 +[0,1,2].map(i=>`<g transform="translate(${1500+i*130},${900-i*10})"><rect x="-40" y="-90" width="80" height="60" fill="#111"/><rect x="-60" y="-30" width="120" height="14" fill="#111"/><circle cx="26" cy="-76" r="7" fill="#ff2a2a" opacity="${.5+.5*Math.sin(t*6+i)}"/></g>`).join('')+snow(t,50,.6,.35);
 return C(t,d,'in',1.05,s)+chip(960,150,'25 DEC 1991 · 7:00 PM',pp(T,0,.02,.8),44)+chip(1560,1010,'CNN · 27',pp(T,0,.42,.7),38)};
SS.static=(t,d,T)=>{let s=bgV2('dark'),f=sm((T-PT(1))/(PE(1)-PT(1)));s+=flagSU(820,280,2.0,t,0);let g='';for(let i=0;i<34;i++)for(let j=0;j<20;j++){const v=rnd(i*53+j*7+Math.floor(t*14));g+=`<rect x="${i*58}" y="${j*56}" width="58" height="56" fill="#fff" opacity="${v*.25*f}"/>`}
 return C(t,d,'dut',1.05,s+g)+lb(960,960,'USSR',100,'#fff',(1-f)*.9,30)};
SS.yeltsin=(t,d,T)=>{const f=cl((T-PT(2))/(PE(2)-PT(2)));let s=bgV2('redn')+`<polygon points="1400,300 1700,300 1760,1080 1340,1080" fill="#ffb36a" opacity=".12"/><rect x="1400" y="300" width="300" height="780" fill="#2a1410" opacity=".9"/><polygon points="1360,1080 1740,1080 1700,300 1400,300" fill="url(#ray)" opacity=".18"/>`;
 s+=`<g transform="translate(${260+f*60},${900-f*340}) rotate(-8)">${[0,1].map(i=>`<polygon points="-16,0 16,0 12,-${180+i*50} -12,-${180+i*50}" fill="#ddd"/>`).join('')}<polygon points="-26,-220 26,-220 0,-300" fill="#ddd"/>${glow(0,40,90,.9,'redg')}</g>`;
 s+=man(1050,1040,2.6,'fist','#050408',-1,0,'#ff8a5a')+glow(1050,720,220,.3,'redg')+snow(t,40,.5,.2);
 return C(t,d,'L',1.06,s)+chip(960,170,'SWITCH IT OFF',pp(T,2,.62,.5),64,'#fff')};
SS.clock72=(t,d,T)=>{const f=cl((T-PT(3))/(PE(3)-PT(3))),v=72*(1-f),hh=Math.floor(v),mm=Math.floor((v-hh)*60);
 let s=sky('moscow',t,5,1500,200)+tower(1560,900,.8,'#06060d',t)+wallK(820,'#080810')+snow(t,70,.9,.6)+gnd(960,'#0b0b14')+basil(430,930,1.15,'#07070e');
 s+=`<circle cx="960" cy="470" r="250" fill="#0c0c18" stroke="#ffd98a" stroke-width="10" opacity=".95"/>`+[...Array(12)].map((_,i)=>`<line x1="${960+Math.sin(i*Math.PI/6)*210}" y1="${470-Math.cos(i*Math.PI/6)*210}" x2="${960+Math.sin(i*Math.PI/6)*236}" y2="${470-Math.cos(i*Math.PI/6)*236}" stroke="#ffd98a" stroke-width="6"/>`).join('')+`<line x1="960" y1="470" x2="${960+Math.sin(f*Math.PI*2*3)*170}" y2="${470-Math.cos(f*Math.PI*2*3)*170}" stroke="#ff4a3a" stroke-width="8" stroke-linecap="round"/><line x1="960" y1="470" x2="${960+Math.sin(f*Math.PI*2*36)*120}" y2="${470-Math.cos(f*Math.PI*2*36)*120}" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`;
 let o=C(t,d,'in',1.04,s)+lb(960,780,`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`,100,'#fff',pp(T,3,.2,.8),12);
 [['23 DEC',.38],['24 DEC',.52],['25 DEC',.66],['26 DEC',.8]].forEach(([w,fr],i)=>{o+=chip(380+i*380,930,w,pp(T,3,fr,.6),38)});return o};
SS.india=(t,d,T)=>{let s=sky('dusk',t,8,900,300)+gnd(900,'#0d0b12')+`<g fill="#0a0810"><rect x="150" y="480" width="70" height="420"/><rect x="520" y="480" width="70" height="420"/><rect x="150" y="440" width="440" height="60"/><path d="M220,900 L220,640 Q370,520 520,640 L520,900Z" fill="#cf7a3a" opacity=".12"/></g>`+tower(1500,900,.8,'#0a0810',t)+wallK(850,'#0a0810',1100,2100);
 const k=pp(T,4,.35,1.6);s+=`<path d="M590,560 Q960,${300-80*k} 1330,520" stroke="#ffd98a" stroke-width="${6+6*k}" fill="none" opacity="${k}" stroke-dasharray="14 10"/>`+glow(960,430,160*k,.6*k)+crowdS(7,1020,1.0,3,t,'#07060b',1,1)+snow(t,30,.5,.3);
 return C(t,d,'R',1.05,s)+chip(960,180,'1971 · FRIENDSHIP TREATY',pp(T,4,.4,.8),46)+chip(370,980,'INDIA',pp(T,4,.2,.6),34)+chip(1500,980,'USSR',pp(T,4,.3,.6),34)};
SS.union=(t,d,T)=>{const f=pp(T,5,.1,1.2);let s=bgV2('sovd')+glow(960,540,900,.35,'redg')+`<g transform="translate(960,540) scale(${.9+.1*f}) translate(-960,-540)">${tiles(360,170,240,200,15,SU_RED,t)}</g>`+rays(960,540,18,1500,t,2.8,.12);
 return C(t,d,'out',1.12,s)+chip(960,100,'15 REPUBLICS',pp(T,5,.12,.7),64)+chip(480,1000,'USSR',pp(T,5,.3,.6),42,'#fff')+chip(1440,1000,'USA',pp(T,5,.45,.6),42,'#9ec3ff')+chip(960,1000,'COLD WAR',pp(T,5,.6,.7),44,'#ff9a8a')};
SS.queue=(t,d,T)=>{let s=sky('dusk',t,9,400,260)+blocks(900,'#0d0a14',3)+gnd(900,'#14131c')+`<rect x="1300" y="560" width="520" height="340" fill="#1a1620"/><rect x="1330" y="600" width="460" height="230" fill="#0a0810"/>`+[0,1,2].map(i=>`<rect x="1344" y="${628+i*64}" width="432" height="10" fill="#3a3340"/>`).join('')+crowdS(11,1000,1.35,1,t,'#06050a',1,1)+snow(t,100,1,.7);
 return C(t,d,'R',1.06,s)+chip(500,170,'1985',pp(T,6,.05,.8),80)+chip(500,260,'AGE 54',pp(T,6,.2,.8),42,'#fff')+chip(1550,500,'EMPTY SHELVES',pp(T,6,.6,.8),32,'#ff9a8a')};
SS.events=(t,d,T)=>{const f=cl((T-PT(7))/(PE(7)-PT(7))),k=f<.26?0:f<.52?1:f<.8?2:3;let s='',lab='';const A=(i,body)=>{const o=i===k?1:0;return o?body:''};
 if(k===0){s=bgV2('fire')+`<rect x="-100" y="760" width="2200" height="400" fill="#0a0408"/><path d="M700,760 Q760,420 740,300 L1180,300 Q1160,420 1220,760Z" fill="#171117"/>`+fire(960,300,.9,t,6,70)+glow(960,300,380,.8,'redg')+snow(t,50,.4,.3);lab='1986 · CHERNOBYL'}
 else if(k===1){s=bgV2('dawn2')+mount(700,380,'#2a2038',3,t*4)+mount(800,300,'#14101c',7,t*8)+gnd(850,'#0a0810')+[0,1,2,3,4,5].map(i=>man(300+((i*180+t*28)%1500),960,1.2,'walk','#050409',1,1,'#ffb36a')).join('')+tank(1500,880,1.1,'#050409',-1);lab='1989 · AFGHANISTAN'}
 else if(k===2){s=bgV2('night')+stars(90,t,-1,4)+`<rect x="-100" y="640" width="2200" height="440" fill="#0b0b14"/>`+[...Array(10)].map((_,i)=>`<rect x="${i*196-40}" y="300" width="190" height="400" fill="#555560" stroke="#222" stroke-width="3"/>`).join('')+`<path d="M900,300 L940,420 L900,520 L960,640 L930,700" stroke="#ffd98a" stroke-width="6" fill="none" opacity=".9"/>`+glow(930,500,260,.5)+crowdS(14,1040,1.2,7,t,'#07060b',1,0);lab='1989 · BERLIN WALL'}
 else{s=bgV2('gold2')+glow(960,500,500,.8)+rays(960,500,22,1600,t,3,.3)+`<circle cx="960" cy="500" r="170" fill="#e8c14a" stroke="#fff3b0" stroke-width="10"/><circle cx="960" cy="500" r="130" fill="none" stroke="#a8841a" stroke-width="6"/>`+star5(960,500,70,'#a8841a')+`<path d="M850,650 L880,820 L960,760 L1040,820 L1070,650Z" fill="#c8102e"/>`;lab='1990 · NOBEL PEACE PRIZE'}
 return C(t,d,'drift',1.05,s)+chip(960,150,lab,.99,52)};
SS.glasnost=(t,d,T)=>{let s=bgV2('moscow')+blocks(900,'#0a0a14',5)+gnd(900,'#12121c')+crowdS(9,1040,1.5,12,t,'#07060b',1,1);
 [['?',300,.2],['!',700,.34],['?',1180,.46],['!',1560,.6]].forEach(([c,x,f])=>{const a=pp(T,8,f,.5);s+=`<g opacity="${a}"><path d="M${x-70},430 h140 a30,30 0 0 1 30,30 v60 a30,30 0 0 1 -30,30 h-90 l-30,40 v-40 h-20 a30,30 0 0 1 -30,-30 v-60 a30,30 0 0 1 30,-30z" fill="#fff"/>${lb(x,520,c,70,'#c8102e',1,0)}</g>`});
 return C(t,d,'up',1.05,s)+chip(620,150,'GLASNOST · OPENNESS',pp(T,8,.05,.8),46)+chip(1300,260,'PERESTROIKA · REBUILDING',pp(T,8,.14,.8),38,'#fff')};
SS.ballot=(t,d,T)=>{let s=bgV2('dusk')+gnd(900,'#14111a')+`<rect x="760" y="560" width="400" height="340" fill="#2a1d1a" stroke="#ffd98a" stroke-width="6"/><rect x="900" y="560" width="120" height="14" fill="#000"/>`+[...Array(8)].map((_,i)=>{const ph=((t*.5+i*.125)%1);return `<rect x="${600+i*90}" y="${200+ph*360}" width="70" height="90" fill="#fff" opacity="${.9*(1-ph*.6)}" transform="rotate(${Math.sin(t+i)*18} ${640+i*90} ${250+ph*360})"/>`}).join('')+tiles(150,720,170,70,15,'#c8102e',t,i=>!(i%5===0&&i<15&&i%3===0)&&i!==2&&i!==7)+snow(t,40,.6,.3);
 return C(t,d,'in',1.05,s)+chip(960,150,'MARCH 1991 · REFERENDUM',pp(T,9,.05,.8),48)+chip(1500,820,'SOME BOYCOTTED',pp(T,9,.6,.8),32,'#ff9a8a')};
SS.republics=(t,d,T)=>{const k=pp(T,10,.4,1);let s=bgV2('sovd')+glow(960,500,800,.3,'redg')+`<g transform="translate(0,0)">${tiles(360,150,240,200,15,SU_RED,t,i=>true)}</g>`;
 [0,1,2].forEach(i=>{s+=`<g transform="translate(${360+i*240+240*0},${150+0}) rotate(${Math.sin(t*3+i)*3*k})"><rect x="4" y="4" width="232" height="192" rx="10" fill="#ffd34a" opacity="${.35*k}"/></g>`});
 s+=`<g opacity="${pp(T,10,.6,.8)}"><rect x="780" y="720" width="360" height="230" fill="#e8e0c8" transform="rotate(-4 960 835)"/>${[0,1,2,3].map(i=>`<rect x="810" y="${750+i*40}" width="300" height="10" fill="#7a7260" transform="rotate(-4 960 835)"/>`).join('')}</g>`;
 return C(t,d,'dut',1.08,s)+chip(960,100,'UNION TREATY',pp(T,10,.55,.8),56)+chip(1500,200,'BALTICS',pp(T,10,.2,.8),38,'#ffd34a')};
SS.rivals=(t,d,T)=>{let s=sky('moscow',t,11,960,230)+tower(960,920,.8,'#06060d',t)+wallK(850,'#080810')+gnd(930,'#0b0b14')+basil(1500,940,1.1,'#07070e')+man(380,1010,3.0,'stand','#04040a',1,0,'#ffb36a')+man(1560,1010,3.0,'point','#04040a',-1,1,'#ff6a4a')+snow(t,60,.8,.5);
 const tear=pp(T,11,.45,1.2);s+=`<g opacity="${tear}" transform="translate(960,360) rotate(${-8*tear})"><rect x="-90" y="-56" width="86" height="112" fill="#c8102e"/><rect x="4" y="-56" width="86" height="112" fill="#c8102e" transform="translate(${30*tear},${12*tear}) rotate(${12*tear})"/></g>`;
 return C(t,d,'drift',1.05,s)+chip(380,180,'GORBACHEV',pp(T,11,.08,.7),36,'#fff')+chip(1560,180,'BORIS YELTSIN',pp(T,11,.2,.7),36,'#ff9a8a')+chip(960,560,'1990 · PARTY CARD',pp(T,11,.5,.8),32)};
SS.coup1=(t,d,T)=>{const f=cl((T-PT(12))/(PE(12)-PT(12)));let s;if(f<.5){s=bgV2('dawn2')+`<rect x="-100" y="720" width="2200" height="360" fill="#0b2a44"/>`+[...Array(8)].map((_,i)=>`<path d="M${i*260-100},${760+i%2*30} q60,-20 120,0" stroke="#7fb3e0" stroke-width="4" fill="none" opacity=".5"/>`).join('')+mount(700,260,'#1a1320',4,t*3)+`<rect x="1050" y="470" width="420" height="250" fill="#1a1215"/><polygon points="1030,470 1260,360 1490,470" fill="#120a0e"/><rect x="1180" y="540" width="80" height="120" fill="#ffcf7a" opacity=".85"/>`+man(1220,640,.8,'stand','#050409',1)+man(900,820,1.5,'stand','#050409',1,1)+man(1650,810,1.5,'stand','#050409',-1,1)}
 else{s=sky('moscow',t,12,500,230)+blocks(900,'#0a0a14',7)+gnd(900,'#101018')+[0,1,2,3].map(i=>tank(((i*560+t*70)%2400)-250,1010-(i%2)*30,1.9,'#030308',1)).join('')+snow(t,60,.8,.5)}
 return C(t,d,f<.5?'R':'in',1.05,s)+chip(960,150,f<.5?'AUG 1991 · CRIMEA':'19 AUG · TANKS IN MOSCOW',.99,46)};
SS.coup2=(t,d,T)=>{let s=sky('moscow',t,13,300,220)+`<g fill="#08080f"><rect x="1000" y="500" width="700" height="440"/><rect x="1260" y="380" width="180" height="130"/><polygon points="1240,380 1350,300 1460,380"/></g>`+flagRU(1340,260,.6,t)+gnd(920,'#0d0d16')+tank(700,990,1.8,'#030308')+man(700,860,1.9,'fist','#030308',1,0,'#ff8a5a')+crowdS(10,1050,1.2,4,t,'#05050a',1,1)+snow(t,60,.8,.5);
 return C(t,d,'dut',1.05,s)+[['19 AUG',.15],['21 AUG',.4],['24 AUG',.7]].map(([w,f],i)=>chip(300+i*660,150,w,pp(T,13,f,.6),44)).join('')};
SS.sov90=(t,d,T)=>{let s=sky('dusk',t,14,300,300)+`<g fill="#0a0810"><rect x="600" y="520" width="720" height="400"/><rect x="860" y="400" width="200" height="130"/><polygon points="840,400 960,320 1080,400"/></g>`+flagRU(1020,200,.65,t)+gnd(920,'#0d0b12')+crowdS(10,1040,1.25,6,t,'#06050a',1,1)+snow(t,50,.8,.4);
 return C(t,d,'in',1.05,s)+chip(960,150,'12 JUN 1990 · RUSSIA DECLARES SOVEREIGNTY',pp(T,14,.1,.8),40)};
SS.elect=(t,d,T)=>{const f=pp(T,15,.3,2);let s=sky('moscow',t,15,1500,230)+gnd(860,'#0d0d16')+man(700,1010,3.2,'stand','#04040a',1,0,'#ffb36a')+man(1300,1010,3.0,'fist','#04040a',-1,1,'#ff6a4a')+snow(t,60,.8,.5);
 let cr='';for(let i=0;i<6;i++){const L=f*(220+i*40);cr+=`<path d="M700,1020 l${Math.sin(i)*L*.6},${L*.3} l${Math.cos(i*2)*L*.4},${L*.2}" stroke="#ffd98a" stroke-width="4" fill="none" opacity="${f}"/>`}
 return C(t,d,'up',1.05,s+cr)+chip(960,150,'JUN 1991 · RUSSIA ELECTS YELTSIN',pp(T,15,.05,.8),40)};
SS.baltic=(t,d,T)=>{let s=sky('dusk',t,16,300,240)+`<g fill="#0a0810"><rect x="640" y="540" width="640" height="40"/>${[0,1,2,3,4,5].map(i=>`<rect x="${670+i*104}" y="580" width="40" height="320"/>`).join('')}<polygon points="620,540 960,420 1300,540"/><rect x="600" y="900" width="720" height="40"/></g>`+gnd(940,'#0d0b12')+[0,1,2].map(i=>`<g opacity="${pp(T,16,.1+i*.1,.8)}"><rect x="${300+i*460}" y="250" width="230" height="140" rx="10" fill="#2a8a4a"/>${star5(415+i*460,320,34,'#ffd34a')}</g>`).join('')+snow(t,40,.6,.3);
 return C(t,d,'R',1.05,s)+chip(960,150,'6 SEP · 17 SEP 1991 · BALTICS FREE · UN',pp(T,16,.05,.8),38)+['ESTONIA','LATVIA','LITHUANIA'].map((w,i)=>chip(415+i*460,470,w,pp(T,16,.12+i*.1,.8),28,'#fff')).join('')};
SS.ukraine=(t,d,T)=>{const v=globeT(T,17,.35,90.3,0);let s=bgV2('dawn2')+`<rect x="-100" y="660" width="2200" height="420" fill="#d4a62a"/>`+[...Array(40)].map((_,i)=>`<path d="M${i*52-30},1100 q${Math.sin(t*1.5+i)*12},-160 ${Math.sin(t+i)*20},-300" stroke="#f1c84a" stroke-width="10" fill="none" opacity=".8"/>`).join('')+`<rect x="-100" y="0" width="2200" height="660" fill="#2a6fd0" opacity=".28"/>`+glow(960,560,400,.4);
 return C(t,d,'up',1.04,s)+lb(960,520,`${Math.round(90.3*eo((T-PF(17,.35))/1.8))}%`,230,'#fff',pp(T,17,.3,.7),6)+chip(960,150,'1 DEC 1991 · UKRAINE VOTES',pp(T,17,.05,.8),48)+chip(960,760,'INDEPENDENCE',pp(T,17,.5,.8),52)};
SS.lodge=(t,d,T)=>{let s=bgV2('night')+stars(100,t,-1,16)+glow(1500,200,300,.35)+`<circle cx="1500" cy="200" r="48" fill="#e8ecff"/>`+gnd(800,'#dfe8f4')+`<rect x="-100" y="800" width="2200" height="300" fill="#b9c8e0" opacity=".4"/>`+[...Array(18)].map((_,i)=>tree(40+i*115,820+(i%3)*20,1.0+.4*rnd(i),'#05110f',t,i)).join('')+`<rect x="720" y="500" width="500" height="320" fill="#2a1a12"/><polygon points="690,500 970,370 1250,500" fill="#120a08"/><rect x="800" y="580" width="110" height="110" fill="#ffcf7a"/><rect x="1030" y="580" width="110" height="110" fill="#ffcf7a"/>`+glow(855,635,130,.7)+glow(1085,635,130,.7)+man(855,690,.6,'stand','#0a0508',1,1,'#ffb36a')+man(1085,690,.6,'stand','#0a0508',-1,1,'#ffb36a')+snow(t,120,1.2,.9);
 return C(t,d,'in',1.1,s)+chip(960,130,'8 DEC 1991 · BELOVEZHA',pp(T,18,.05,.8),48)+[['YELTSIN',.35],['KRAVCHUK',.5],['SHUSHKEVICH',.65]].map(([w,f],i)=>chip(420+i*540,1020,w,pp(T,18,f,.6),34,'#fff')).join('')};
SS.grab=(t,d,T)=>{let s=bgV2('sovd')+gnd(860,'#10080a');[['KGB',420,.12],['PARLIAMENT',960,.35],['PRESIDENT OFFICE',1500,.58]].forEach(([w,x,f],i)=>{const a=pp(T,19,f,1),col=a>.5?'#0d1a44':'#2a0d12';s+=`<g><rect x="${x-130}" y="520" width="260" height="340" fill="${col}"/><polygon points="${x-150},520 ${x},430 ${x+150},520" fill="${col}"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${x-100+c*72}" y="${560+r*80}" width="36" height="46" fill="#ffcf7a" opacity=".6"/>`).join('')).join('')}</g>`+flagRU(x-10,300,.45*a,t)+chip(x,930,w,a,28,'#fff')});
 s+=man(960,1050,1.3,'stand','#04040a',1,0)+snow(t,40,.6,.3);return C(t,d,'R',1.05,s)};
SS.alma=(t,d,T)=>{const k=i=>!(i===3||i===4||i===8||i===9);let s=bgV2('sovd')+glow(960,540,800,.3,'redg')+tiles(360,150,240,200,15,'#2a8a4a',t,k)+rays(960,540,14,1400,t,2.8,.1);
 return C(t,d,'out',1.08,s)+chip(960,90,'21 DEC 1991 · ALMA-ATA',pp(T,20,.05,.8),48)+chip(960,980,'11 IN · GEORGIA + BALTICS OUT',pp(T,20,.4,.8),40)};
SS.accepted=(t,d,T)=>{const k=eo((T-PF(21,.5))/.3);let s=bgV2('dark')+`<rect x="760" y="640" width="400" height="300" fill="#2a1a14"/><rect x="800" y="560" width="320" height="90" rx="10" fill="#14100f"/>`+`<g transform="translate(960,420) rotate(-5)"><rect x="-200" y="-130" width="400" height="260" fill="#e8e0c8"/>${[0,1,2,3,4].map(i=>`<rect x="-160" y="${-90+i*34}" width="${300-i*20}" height="10" fill="#7a7260"/>`).join('')}</g>`+man(420,1010,2.6,'stand','#04040a',1,0,'#ffb36a')+`<g transform="translate(980,440) rotate(-12) scale(${2.4-1.4*k})" opacity="${k}"><rect x="-190" y="-50" width="380" height="100" fill="none" stroke="#2fa84a" stroke-width="12"/>${lb(0,24,'ACCEPTED',70,'#2fa84a',1,6)}</g>`;
 return C(t,d,'in',1.05,s)};
SS.kremgate=(t,d,T)=>{const w=cl((T-PT(22))/(PE(22)-PT(22)));let s=sky('moscow',t,17,400,220)+tower(1100,900,1.3,'#06060d',t)+wallK(850,'#080810',-100,2100)+gnd(920,'#0b0b14')+man(300+w*500,1040,2.4,'walk','#030307',1,1,'#ffb36a')+snow(t,90,1,.7);
 return C(t,d,'R',1.08,s)+chip(960,150,'THE QUESTION: HOW?',pp(T,22,.45,.8),50)+`<g opacity="${pp(T,22,.7,.8)}">${glow(1500,420,140,.6,'redg')}${lb(1500,470,'☢',150,'#ff4a3a',1,0)}</g>`};
SS.ten=(t,d,T)=>{const f=cl((T-PT(23))/(PE(23)-PT(23)));let s=bgV2('redn')+`<rect x="560" y="640" width="800" height="50" fill="#2a1a14"/><rect x="600" y="690" width="40" height="390" fill="#1a0e0c"/><rect x="1280" y="690" width="40" height="390" fill="#1a0e0c"/>`+man(520,640,2.5,'sit','#050408',1,0,'#ffb36a')+man(1400,640,2.5,'sit','#050408',-1,0,'#ff8a5a')+`<g transform="translate(960,300)"><circle r="130" fill="#0c0c18" stroke="#ffd98a" stroke-width="8"/>${[...Array(12)].map((_,i)=>`<line x1="${Math.sin(i*Math.PI/6)*108}" y1="${-Math.cos(i*Math.PI/6)*108}" x2="${Math.sin(i*Math.PI/6)*122}" y2="${-Math.cos(i*Math.PI/6)*122}" stroke="#ffd98a" stroke-width="5"/>`).join('')}<line x1="0" y1="0" x2="${Math.sin(f*Math.PI*2*10)*88}" y2="${-Math.cos(f*Math.PI*2*10)*88}" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>`+`<rect x="800" y="610" width="320" height="30" fill="#e8e0c8" opacity="${pp(T,23,.7,1)}"/>`;
 return C(t,d,'drift',1.05,s)+chip(960,100,'23 DEC · 10 HOURS',pp(T,23,.05,.8),50)+chip(960,980,`${Math.floor(f*10)}h`,.99,52,'#fff')};
SS.un=(t,d,T)=>{const f=sm((T-PF(24,.2))/(PE(24)-PF(24,.2)));let s=sky('moscow',t,18,1600,200)+gnd(900,'#0b0b14')+tower(330,900,.7,'#06060d',t)+`<g fill="#0a0d1a"><rect x="1230" y="420" width="360" height="480"/>${[...Array(8)].map((_,i)=>`<rect x="${1250+i*42}" y="450" width="26" height="420" fill="#1a2040"/>`).join('')}</g>`+[...Array(6)].map((_,i)=>`<rect x="${1260+i*52}" y="330" width="6" height="90" fill="#444"/><rect x="${1266+i*52}" y="330" width="42" height="26" fill="#9ec3ff" opacity=".7"/>`).join('')+`<g transform="translate(${420+f*900},${500-Math.sin(f*Math.PI)*180}) rotate(${-10+f*20})"><rect x="-60" y="-38" width="120" height="76" fill="#f1ead6"/><path d="M-60,-38 L0,8 L60,-38" stroke="#b5ad98" stroke-width="4" fill="none"/></g>`+snow(t,60,.8,.5);
 return C(t,d,'R',1.05,s)+chip(960,150,'24 DEC · LETTER TO THE UN',pp(T,24,.05,.8),44)+chip(1410,980,'SECURITY COUNCIL SEAT',pp(T,24,.55,.8),32,'#fff')};
SS.dacha=(t,d,T)=>{const f=cl((T-PT(25))/(PE(25)-PT(25)));let s=sky('dusk',t,19,300,260)+gnd(840,'#d8e2f0')+`<rect x="-100" y="840" width="2200" height="300" fill="#a6b6d4" opacity=".4"/>`+[...Array(12)].map((_,i)=>tree(60+i*170,860+(i%3)*14,1.0+.4*rnd(i),'#06100d',t,i)).join('')+`<rect x="620" y="520" width="520" height="320" fill="#2a1a14"/><polygon points="590,520 880,380 1170,520" fill="#120a08"/><rect x="720" y="610" width="100" height="100" fill="#ffcf7a"/><rect x="940" y="610" width="100" height="100" fill="#ffcf7a"/>`+glow(770,660,130,.5)+man(1300,950,1.5,'stand','#05050a',-1,1,'#ff6a4a')+man(1400,950,1.5,'stand','#05050a',-1,1,'#ff6a4a')+man(700+f*500,960,1.3,'walk','#05050a',1,0,'#ffb36a')+man(780+f*500,960,1.2,'walk','#05050a',1,0,'#ffb36a')+snow(t,130,1.2,.9);
 return C(t,d,'L',1.05,s)+chip(960,140,'25 DEC · THE FAMILY LEAVES',pp(T,25,.1,.8),46)};

// ===== Soviet scenes B =====
SS.nukes=(t,d,T)=>{let s=bgV2('sovd')+glow(960,540,900,.3,'redg')+rays(960,1100,14,1900,t,2.4,.12);
 for(let i=0;i<60;i++){const a=pp(T,26,.08+i*.004,.5);s+=`<g opacity="${a}" transform="translate(${130+(i%20)*88},${640+Math.floor(i/20)*70})"><polygon points="0,0 14,-60 28,0" fill="${i<22?'#ff4a3a':'#ffd98a'}"/></g>`}
 s+=`<g transform="translate(960,380)">${glow(0,0,160,.7,'redg')}<rect x="-110" y="-70" width="220" height="140" rx="14" fill="#0d0d12" stroke="#ffd98a" stroke-width="5"/><rect x="-20" y="-86" width="40" height="22" rx="6" fill="#0d0d12" stroke="#ffd98a" stroke-width="5"/><circle cx="0" cy="0" r="22" fill="#c8102e"/></g>`;
 return C(t,d,'in',1.05,s)+lb(560,230,globeT(T,26,.2,27000),96,'#fff',pp(T,26,.2,.6),4)+lb(560,290,'NUCLEAR WEAPONS',32,'#ffd98a',pp(T,26,.2,.6),6)+lb(1360,230,globeT(T,26,.42,11000),96,'#ff6a5a',pp(T,26,.42,.6),4)+lb(1360,290,'COULD REACH AMERICA',32,'#ffd98a',pp(T,26,.42,.6),6)+chip(960,1010,'3 CASES · 3.3 LB',pp(T,26,.7,.8),40)};
SS.corridor=(t,d,T)=>{let s=bgV2('dark')+`<polygon points="0,0 700,380 700,700 0,1080" fill="#0e0b10"/><polygon points="1920,0 1220,380 1220,700 1920,1080" fill="#0e0b10"/><rect x="700" y="380" width="520" height="320" fill="#ffcf7a" opacity=".16"/><polygon points="700,700 1220,700 1920,1080 0,1080" fill="#14100f"/>`+[0,1,2].map(i=>glow(300+i*660,300,110,.35)).join('')+man(560,980,3.0,'stand','#030307',1,0,'#ffb36a')+man(1400,980,3.0,'stand','#030307',-1,1,'#ff6a4a')+`<g transform="translate(980,900)">${glow(0,-20,120,.7,'redg')}<rect x="-70" y="-60" width="140" height="90" rx="10" fill="#0d0d12" stroke="#ffd98a" stroke-width="4"/></g>`;
 return C(t,d,'in',1.06,s)+chip(960,130,'NEITHER WOULD BLINK',pp(T,27,.2,.8),48,'#fff')};
SS.pen=(t,d,T)=>{const f=pp(T,28,.45,.9),sc=pp(T,28,.25,.5);let s=bgV2('redn')+`<polygon points="900,0 1300,0 1500,1080 700,1080" fill="url(#ray)" opacity=".2"/><rect x="500" y="640" width="920" height="440" fill="#2a1a14"/><rect x="620" y="680" width="520" height="340" fill="#e8e0c8" transform="rotate(-3 880 850)"/>`
 +`<path d="M700,780 q40,-30 80,0 t80,0 t80,0" stroke="#7a7260" stroke-width="5" fill="none" opacity="${sc}" stroke-dasharray="6 14"/>`+`<g transform="translate(${760+Math.sin(t*5)*8*(1-f)},${700}) rotate(30)"><rect x="-4" y="-130" width="8" height="150" fill="#2a4aa0"/><polygon points="-4,20 4,20 0,40" fill="#aaa"/></g>`
 +`<g transform="translate(${1500-f*600},640) rotate(34)" opacity="${f}"><rect x="-8" y="-180" width="16" height="200" rx="6" fill="#0a0a0a"/><rect x="-9" y="-190" width="18" height="16" fill="#e0c060"/><polygon points="-8,20 8,20 0,50" fill="#d8d8d8"/></g>`+[0,1,2,3].map(i=>`<g transform="translate(${1350+i*130},${850-i*18})"><rect x="-44" y="-90" width="88" height="62" fill="#111"/><circle cx="28" cy="-78" r="8" fill="#ff2a2a" opacity="${.5+.5*Math.sin(t*6+i)}"/></g>`).join('')+man(1550,560,1.5,'stand','#07060a',-1,0,'#ffb36a');
 return C(t,d,'in',1.06,s)+chip(960,120,'THE PEN DID NOT WORK',pp(T,28,.3,.8),48,'#fff')+chip(960,1030,'MONT BLANC · CNN',pp(T,28,.6,.8),36)};
SS.speech=(t,d,T)=>{let s=bgV2('redn')+flagSU(250,220,1.5,t)+`<polygon points="1100,0 1500,0 1700,1080 900,1080" fill="url(#ray)" opacity=".2"/><rect x="760" y="720" width="620" height="60" fill="#2a1a14"/><rect x="780" y="780" width="580" height="300" fill="#1a0e0c"/>`+man(1070,720,2.4,'sit','#07060a',1,0,'#ffb36a')+glow(1070,500,200,.3)+snow(t,40,.5,.25);
 return C(t,d,'in',1.07,s)+chip(960,150,'~10 MINUTES · LIVE ON TV',pp(T,29,.02,.8),38)+[['"I HEREBY DISCONTINUE MY ACTIVITIES"',.18],['"MISTAKES WERE MADE"',.5],['"NO REGRETS"',.76]].map(([w,f],i)=>chip(960,300+i*0,w,pp(T,29,f,.5)*(T<PF(29,f+.25)?1:0),44,'#fff')).join('')};
SS.switchoff=(t,d,T)=>{let s=bgV2('redn')+glow(960,500,500,.4,'redg')+man(960,1100,5.0,'fist','#030308',1,0,'#ff6a4a')+snow(t,30,.5,.2);return C(t,d,'in',1.1,s)+chip(960,230,'SWITCH IT OFF',1,86,'#fff')};
SS.bush=(t,d,T)=>{const f=pp(T,31,.5,.8);let s=bgV2('dark')+`<rect x="360" y="260" width="520" height="360" rx="22" fill="#14141c" stroke="#555" stroke-width="8"/><rect x="390" y="290" width="460" height="300" fill="#1a2a52"/>`+star5(620,440,60,'#fff')+`<rect x="390" y="290" width="460" height="150" fill="#8a1a2a" opacity="${f}"/>`+`<g transform="translate(1250,700)"><path d="M-110,0 q-60,-80 0,-150 q60,-40 160,-10 l20,40 q-80,30 -90,90 l50,40 z" fill="#0a0a10"/><rect x="-170" y="10" width="350" height="46" rx="16" fill="#0a0a10"/></g>`+man(1500,1040,2.4,'stand','#05050a',-1,0,'#ffb36a')+glow(620,440,420,.3);
 return C(t,d,'drift',1.05,s)+chip(960,140,'NUCLEAR CONTROL → YELTSIN',pp(T,31,.05,.8),42)+chip(620,700,'USA · 11 REPUBLICS RECOGNIZED',pp(T,31,.55,.8),30,'#fff')};
SS.flag=(t,d,T)=>{const f=cl((T-PF(32,.3))/(PF(32,.62)-PF(32,.3))),g=sm(f);let s=sky('moscow',t,20,1500,200)+wallK(780,'#07070e')+tower(960,800,1.4,'#05050b',t)+basil(260,800,1.2,'#06060c')+gnd(900,'#0b0b14')+flagSU(1330,300+g*260,.9,t,0)+(g>.55?flagRU(1330,300+(1-sm((g-.55)/.45))*260+0*0,.9,t):'')+crowdS(10,1040,1.2,9,t,'#05050a',1,1)+snow(t,100,1,.8);
 return C(t,d,'up',1.06,s)+chip(960,140,'7:30 – 7:45 PM',pp(T,32,.2,.8),50)+chip(960,1030,'SAVIOUR TOWER BELLS',pp(T,32,.75,.8),32,'#fff')};
SS.quiet=(t,d,T)=>{let s=sky('moscow',t,21,1200,200)+basil(960,900,1.7,'#06060c')+gnd(900,'#0d0d18')+`<rect x="-300" y="900" width="2600" height="200" fill="#c9d4ea" opacity=".12"/>`+man(1560,1050,1.8,'stand','#030307',-1,1,'#ffb36a')+snow(t,160,.8,.9);
 return C(t,d,'out',1.1,s)+chip(960,170,'NO GUNS. NO BLOOD.',pp(T,33,.02,.8),64,'#fff')};
SS.vote=(t,d,T)=>{let s=bgV2('dark')+glow(960,560,700,.25,'redg')+`<g transform="translate(960,820)">`;for(let r=0;r<5;r++)for(let i=0;i<22;i++){const a=Math.PI*i/21,R=230+r*70,x=-Math.cos(a)*R*1.3,y=-Math.sin(a)*R*.8,up=i<11;s+=`<circle cx="${x}" cy="${y}" r="20" fill="${up?'#ffd98a':'#2a2a34'}" opacity="${up?.9:.5}"/>`}
 s+=`</g>`+lb(960,860,'142-N',140,'#fff',pp(T,34,.4,.8),8);
 return C(t,d,'dut',1.05,s)+chip(960,100,'26 DEC · SOVIET OF THE REPUBLICS',pp(T,34,.05,.8),42)+chip(1500,250,'NO QUORUM SINCE 12 DEC',pp(T,34,.65,.8),30,'#ff9a8a')};
SS.office=(t,d,T)=>{let s=bgV2('redn')+`<rect x="560" y="620" width="800" height="50" fill="#2a1a14"/><rect x="600" y="670" width="40" height="410" fill="#1a0e0c"/><rect x="1280" y="670" width="40" height="410" fill="#1a0e0c"/>`+man(960,640,2.7,'sit','#050408',1,0,'#ff8a5a')+flagRU(1500,200,1.0,t)+glow(960,420,220,.3,'redg')+snow(t,30,.4,.2);
 return C(t,d,'in',1.05,s)+chip(960,130,'27 DEC · YELTSIN MOVES IN',pp(T,35,.1,.8),46)};
SS.gdp=(t,d,T)=>{const B=[['GEORGIA',78],['ARMENIA',63],['AVERAGE',51],['LITHUANIA',44],['RUSSIA',40]];let s=bgV2('dark')+`<line x1="200" y1="300" x2="1720" y2="300" stroke="#555" stroke-width="3"/>`;
 B.forEach(([n,v],i)=>{const a=eo((T-PF(36,.3+i*.1))/1.2),h=v*6*a,x=300+i*310;s+=`<rect x="${x-70}" y="300" width="140" height="${h}" fill="${n==='AVERAGE'?'#ffd34a':'#c8102e'}" rx="6"/>`+lb(x,300+h+56,`-${Math.round(v*a)}%`,52,'#fff',a,2)+lb(x,250,n,30,'#ffd98a',a,4)});
 return C(t,d,'in',1.03,s)+chip(960,120,'GDP · 1990 → 2000',pp(T,36,.2,.8),48)};
SS.twoviews=(t,d,T)=>{let s=`<rect x="0" y="0" width="960" height="1080" fill="#e8c36a"/><rect x="960" y="0" width="960" height="1080" fill="#1a0e18"/>`+glow(480,500,520,.6)+glow(1440,500,420,.25,'redg')+man(480,1010,3.6,'stand','#0a0806',1,0,'#fff')+man(1440,1010,3.6,'stand','#e8e0d0',-1,0,'#ff4a3a')+rays(480,0,14,1400,t,2.4,.25);
 return C(t,d,'drift',1.04,s)+chip(480,150,'ENDED THE COLD WAR',pp(T,37,.25,.8),40,'#ffd98a')+chip(1440,150,'LOST A SUPERPOWER',pp(T,37,.55,.8),40,'#fff')};
SS.nukemap=(t,d,T)=>{const P=[['RUSSIA',700,420,.1],['UKRAINE',420,600,.3],['BELARUS',470,430,.45],['KAZAKHSTAN',1100,640,.6]];let s=bgV2('sovd')+`<path d="M200,520 L420,300 L900,260 L1500,320 L1720,520 L1500,760 L900,820 L420,780Z" fill="#2a1418" stroke="#ffd98a" stroke-width="4" opacity=".9"/>`;
 P.forEach(([n,x,y,f],i)=>{const a=pp(T,38,f,.7);s+=`<g opacity="${a}">${glow(x+(i>2?400:300),y+(i>1?60:0),90,.8,'redg')}<circle cx="${x+(i>2?400:300)}" cy="${y+(i>1?60:0)}" r="16" fill="#ff4a3a"/></g>`+chip(x+(i>2?400:300),y+(i>1?60:0)+70,n,a,26,'#fff')});
 return C(t,d,'in',1.04,s)+chip(960,100,'WHO GETS THE WEAPONS?',pp(T,38,.02,.8),50)};
SS.newyear=(t,d,T)=>{const f=sm((T-PF(39,.3))/(PE(39)-PF(39,.3)));let s=bgV2('night')+stars(120,t,-1,22);for(let i=0;i<8;i++){const ph=((t*.5+i*.14)%1),x=200+i*230,y=300+rnd(i)*200;s+=glow(x,y,140*ph,.6*(1-ph),'gold');for(let k=0;k<14;k++){const a=k/14*Math.PI*2;s+=`<circle cx="${x+Math.cos(a)*200*ph}" cy="${y+Math.sin(a)*200*ph}" r="4" fill="#ffd98a" opacity="${1-ph}"/>`}}
 for(let i=0;i<15;i++){const c=i%5,r=Math.floor(i/5),px=360+c*240+(c-2)*f*60,py=500+r*140+(r-1)*f*30+f*90*rnd(i),rot=(rnd(i+3)-.5)*30*f;s+=`<g transform="translate(${px+110},${py+60}) rotate(${rot})"><rect x="-96" y="-56" width="192" height="112" rx="8" fill="${SU_RED}" opacity="${.9-.35*f}"/>${star5(0,0,24,'#ffd34a')}</g>`}
 return C(t,d,'out',1.06,s)+chip(960,100,'31 DEC 1991 · 15 NEW COUNTRIES',pp(T,39,.05,.8),48)};
SS.threepaths=(t,d,T)=>{let s=bgV2('moscow')+gnd(900,'#0b0b14');const L=[['GORBACHEV','#ffd98a',.2,1100],['YELTSIN','#ff6a5a',.5,1500],['UKRAINE','#6ab0ff',.35,1300]];L.forEach(([n,c,sp,to],i)=>{const f=sm((T-PF(40,.08+i*.1))/(PE(40)-PF(40,.1)));const x=300+f*to*.9*(i===1?1:i===2?.9:.6),y=360+i*210;s+=`<line x1="260" y1="${y}" x2="${x}" y2="${y}" stroke="${c}" stroke-width="8" stroke-linecap="round" opacity=".9"/><circle cx="${x}" cy="${y}" r="26" fill="${c}"/>${glow(x,y,90,.6)}`+lb(520,y-44,n,34,c,1,4)});
 return C(t,d,'R',1.04,s)+chip(960,150,'THREE ROADS · ONE WON',pp(T,40,.05,.8),48)};
SS.peace=(t,d,T)=>{let s=bgV2('moscow')+blocks(900,'#0a0a14',9)+gnd(900,'#101018')+`<g transform="translate(960,640)"><rect x="-50" y="-30" width="100" height="60" rx="10" fill="#0d0d12" stroke="#ffd98a" stroke-width="4"/><circle cx="0" cy="0" r="12" fill="#c8102e"/></g>`+man(600,1040,2.6,'stand','#030307',1,0,'#ffb36a')+man(1320,1040,2.6,'stand','#030307',-1,1,'#ff6a4a')+glow(960,640,200,.4,'redg')+snow(t,120,.6,.8);
 return C(t,d,'in',1.04,s)+chip(960,160,'A TRANSFER LIKE AN OFFICE HANDOVER',pp(T,41,.4,.8),40)};
SS.final=(t,d,T)=>{const f=pp(T,42,.4,1);let s=bgV2('sovd')+glow(960,540,800,.3,'redg')+tiles(360,150,240,200,15,SU_RED,t)+`<path d="M780,150 L860,500 L760,640 L900,880 L840,1080 M1130,150 L1080,430 L1180,600 L1100,820" stroke="#000" stroke-width="10" fill="none" opacity="${f}"/>`;
 return C(t,d,'dut',1.06,s)+lb(960,640,'?',380,'#ffd98a',pp(T,42,.3,.8),0)+chip(960,990,'INEVITABLE?',pp(T,42,.55,.8),58)};
SS.recap=(t,d,T)=>{let s=bgV2('moscow')+blocks(900,'#0a0a14',11)+gnd(900,'#101018')+snow(t,60,.8,.5);const I=[['23 DEC','10 HOURS',.1],['24 DEC','UN LETTER',.3],['25 DEC','PEN · CASE · FLAG',.5],['26 DEC','LAST VOTE',.72]];I.forEach(([a,b,f],i)=>{const o=pp(T,43,f,.7);s+=`<g opacity="${o}" transform="translate(${340+i*414},540) scale(${.8+.2*o})"><rect x="-170" y="-210" width="340" height="420" rx="26" fill="#14101a" stroke="#ffd98a" stroke-width="5"/>${star5(0,-80,50,'#ffd34a')}${lb(0,60,a,52,'#fff',1,4)}${lb(0,130,b,28,'#ffd98a',1,3)}</g>`});
 return C(t,d,'in',1.03,s)};
SS.ask=(t,d,T)=>{let s=bgV2('moscow')+stars(120,t,-1,25)+tower(1500,900,1.0,'#06060d',t)+wallK(840,'#08080f')+gnd(940,'#0b0b14')+basil(380,950,1.3,'#07070e')+snow(t,90,.8,.6);
 return C(t,d,'up',1.04,s)+lb(960,480,'?',300,'#ffd98a',pp(T,44,.0,.8),0)+chip(960,760,'COMMENT BELOW',pp(T,44,.5,.8),64)};
SS.end=(t,d,T)=>{const a=eo(t/.8);let s=bgV2('dark')+glow(960,540,600,.4*a,'redg')+rays(960,-100,12,1800,t,2,.18);return s+`<image href="logo.png" x="${960-130}" y="300" width="260" height="260" opacity="${a}"/>`+lb(960,660,'LORE DROPPING',64,'#fff',a,12)};

const SC={};
Object.assign(SC,SS);
const SB=[[0, "hook"], [1, "static"], [2, "yeltsin"], [3, "clock72"], [4, "india"], [5, "union"], [6, "queue"], [7, "events"], [8, "glasnost"], [9, "ballot"], [10, "republics"], [11, "rivals"], [12, "coup1"], [13, "coup2"], [14, "sov90"], [15, "elect"], [16, "baltic"], [17, "ukraine"], [18, "lodge"], [19, "grab"], [20, "alma"], [21, "accepted"], [22, "kremgate"], [23, "ten"], [24, "un"], [25, "dacha"], [26, "nukes"], [27, "corridor"], [28, "pen"], [29, "speech"], [30, "switchoff"], [31, "bush"], [32, "flag"], [33, "quiet"], [34, "vote"], [35, "office"], [36, "gdp"], [37, "twoviews"], [38, "nukemap"], [39, "newyear"], [40, "threepaths"], [41, "peace"], [42, "final"], [43, "recap"], [44, "ask"]];
const SBT=SB.map(([p,n],k)=>({a:PT(p),b:k+1<SB.length?PT(SB[k+1][0]):DUR-3.6,n,f:SC[n]}));SBT.push({a:DUR-3.6,b:DUR,n:'end',f:SC.end});
function renderAt(t){let k=SBT.findIndex(x=>t<x.b);if(k<0)k=SBT.length-1;const S=SBT[k],T=t;let s=S.f(t-S.a,S.b-S.a,T);
 if(k>0&&t-S.a<.6){const P=SBT[k-1];s=`<g>${P.f(t-P.a,P.b-P.a,T)}</g><g opacity="${sm((t-S.a)/.6)}">${s}</g>`}
 s=DEFS+s+`<rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" filter="url(#grain)"/>`;
 const fd=t<.5?1-t/.5:(t>DUR-.8?cl((t-(DUR-.8))/.8):0);if(fd>0)s+=`<rect width="${W}" height="${H}" fill="#000" opacity="${fd}"/>`;
 document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;return true}
