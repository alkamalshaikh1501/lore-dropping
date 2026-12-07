const W=1920,H=1080,DUR=60;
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
<linearGradient id="dawn2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1233"/><stop offset=".55" stop-color="#3a2f6e"/><stop offset="1" stop-color="#e6a35a"/></linearGradient><linearGradient id="teal2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#021218"/><stop offset=".6" stop-color="#0a3340"/><stop offset="1" stop-color="#14505e"/></linearGradient><filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter><filter id="blur20"><feGaussianBlur stdDeviation="20"/></filter>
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
 s+=`<g opacity="${eo((t-5.8)/1.2)}"><text x="960" y="470" font-size="${300+14*Math.sin(t*2)}" text-anchor="middle" fill="#fff6d6" style="${F};font-weight:700" filter="url(#blur8)" opacity=".6">?</text><text x="960" y="470" font-size="${300+14*Math.sin(t*2)}" text-anchor="middle" fill="#ffe7a0" style="${F};font-weight:700;paint-order:stroke;stroke:#a86a1a;stroke-width:6">?</text></g>`;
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
const SCN=[[0,9,s0],[9,29,sList],[29,39,sHall],[39,49,sSrc],[49,60,sEnd]];
const CAPS=[[.9,2.8,"Assalamu alaykum, guys!",["Assalamu","alaykum,"]],[3.0,6.0,"Welcome to Lore Dropping's new series",["series"]],
[9.6,13.2,"Our first journey: Stories of the Prophets",["Prophets"]],[13.5,19.0,"One by one, in order, from the Qur'an and authentic Hadith alone",["Qur'an","Hadith"]],
[19.6,23.4,"Every name holds a whole world.",["world."]],[23.9,28.8,"But today, we stop at the first name.",["first","name."]],
[29.5,33.4,"His story doesn't begin on Earth.",["Earth."]],[33.8,38.8,"It begins with a question the angels asked.",["question"]],
[39.5,42.8,"Three things, kept separate:",["separate:"]],[45.2,48.9,"Where it's not certain, I'll say so.",["not","certain,"]],
[49.5,52.6,"Then, an announcement came.",["announcement"]],[53.3,59.4,"\"Indeed, I will make upon the earth a successive authority.\"",["successive","authority.\""]]];
function renderAt(t){let idx=SCN.findIndex(x=>t<x[1]);if(idx<0)idx=SCN.length-1;const[a,b,f]=SCN[idx];let s=f(t-a);
 if(idx>0&&t-a<.6){const pv=SCN[idx-1];s=`<g>${pv[2](t-pv[0])}</g><g opacity="${sm((t-a)/.6)}">${s}</g>`}
 s=DEFS+s+`<rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" filter="url(#grain)"/>`;
 CAPS.forEach(c=>{s+=capW(t,c[0],c[1],c[2],c[3],c[0]>49?990:965,c[0]>49?46:54)});
 let fd=t<.6?1-t/.6:(t>DUR-.8?cl((t-(DUR-.8))/.8):0);if(fd>0)s+=`<rect width="${W}" height="${H}" fill="#000" opacity="${fd}"/>`;
 document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;return true}
