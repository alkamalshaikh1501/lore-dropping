const W=1080,H=1920,DUR=54.610000;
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
<linearGradient id="dawn2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1233"/><stop offset=".55" stop-color="#3a2f6e"/><stop offset="1" stop-color="#e6a35a"/></linearGradient><linearGradient id="teal2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#021218"/><stop offset=".6" stop-color="#0a3340"/><stop offset="1" stop-color="#14505e"/></linearGradient><linearGradient id="flame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff3b0a"/><stop offset=".6" stop-color="#ff9a1a"/><stop offset="1" stop-color="#ffe27a"/></linearGradient><radialGradient id="redg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff4a1a" stop-opacity=".7"/><stop offset="1" stop-color="#ff4a1a" stop-opacity="0"/></radialGradient><linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02030c"/><stop offset="1" stop-color="#0d1438"/></linearGradient><linearGradient id="dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04040a"/><stop offset="1" stop-color="#17121f"/></linearGradient><linearGradient id="fire" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140403"/><stop offset=".6" stop-color="#5a1208"/><stop offset="1" stop-color="#c2410c"/></linearGradient><filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter><filter id="blur20"><feGaussianBlur stdDeviation="20"/></filter>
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

const FS="font-family:'DejaVu Sans','Noto Sans',Arial,sans-serif";
function capW(t,t0,t1,text,hi,y=965,sz=54){
 if(t<t0||t>t1+.5)return'';
 const fo=1-sm((t-t1)/.4),ws=text.split(' '),wid=w=>(w.length+1)*sz*.6;
 let lines=[],cur=[],cw=0;ws.forEach((w,i)=>{if(cw+wid(w)>1560&&cur.length){lines.push(cur);cur=[];cw=0}cur.push([w,i]);cw+=wid(w)});lines.push(cur);
 let out='';lines.forEach((ln,li)=>{const tot=ln.reduce((a,x)=>a+wid(x[0]),0)-sz*.6,yy=y-(lines.length-1-li)*sz*1.35;
  out+=`<rect x="${960-tot/2-34}" y="${yy-sz*.95}" width="${tot+68}" height="${sz*1.38}" rx="22" fill="#000" opacity="${.42*fo*cl((t-t0)/.25)}"/>`;
  out+=`<text x="960" y="${yy}" font-size="${sz}" text-anchor="middle" style="${FS};font-weight:800;white-space:pre;paint-order:stroke;stroke:#000;stroke-width:7;stroke-opacity:.55">`+ln.map(([w,i],k)=>{const al=eo((t-(t0+i*.13))/.22)*fo;return `<tspan fill="${hi.includes(w)?'#ffd24a':'#ffffff'}" fill-opacity="${al}" stroke-opacity="${.55*al}">${w}${k<ln.length-1?' ':''}</tspan>`}).join('')+`</text>`});
 return out}

const ST=[0.08, 4.32, 5.77, 7.5, 10.62, 14.99, 19.45, 21.17, 22.18, 24.5, 29.65, 33.25, 34.07, 40.87, 44.36, 45.5, 47.56, 50.22];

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


const FSS="font-family:'DejaVu Sans','Noto Sans',Arial,sans-serif";
const bgV=id=>`<rect x="-900" y="-900" width="2900" height="3800" fill="url(#${id})"/>`;
const starsV=(n,t,seed=0)=>[...Array(n)].map((_,i)=>{const x=rnd(i+seed)*1500-210,y=rnd(i+seed+7)*2300-190,r=.8+rnd(i+seed+3)*2.2;return `<circle cx="${x+Math.sin(t*.3+i)*8}" cy="${y}" r="${r}" fill="#fff" opacity="${(.3+.6*rnd(i+5))*(.6+.4*Math.sin(t*2+i))}"/>`}).join('');
const camV=(c,inner)=>`<g transform="translate(540,960) rotate(${c.r||0}) scale(${c.z||1}) translate(${-540-(c.x||0)},${-960-(c.y||0)})">${inner}</g>`;
const tx=(x,y,t,sz=60,col='#fff',op=1,ls=4)=>lb(x,y,t,sz,col,op,ls);
const P=(T,a,w=.7)=>eo((T-a)/w);
const V={};
const tiers=(t,n0,col)=>{let s='';[[1560,.8,5],[1290,.66,6],[1050,.54,7],[850,.44,8]].forEach(([y,sc,n],ti)=>{for(let i=0;i<n;i++){const x=540+(i-(n-1)/2)*(1000/n)*1.05;s+=ang(x,y,sc*.9,t,i+ti*3)}});return s};
V.s1=(T,a,b)=>{const t=T-a,d=b-a,p=cl(t/d);let s=bgV('space')+starsV(160,t,1)+glow(540,260,460,.8)+rays(540,-100,14,2300,t,2.2,.32)+tiers(t)+orbs(30,t,60,1000,100,1800,'#fff3c8',.9);
 const q=P(T,2.9,.9);return camV({z:1+.28*p,x:0,y:60*p,r:-1.2+2.4*p},s)+`<text x="540" y="560" font-size="${300+16*Math.sin(t*3)}" text-anchor="middle" fill="#ffe7a0" opacity="${q}" style="${F};font-weight:700;paint-order:stroke;stroke:#a86a1a;stroke-width:6">?</text>`};
V.s2=(T,a,b)=>{const t=T-a,d=b-a,p=cl(t/d),w=P(T,a+.2,1.2);
 let s=bgV('night')+starsV(100,t,3)+glow(540,60,520+60*Math.sin(t),.95)+`<circle cx="540" cy="60" r="${110+20*Math.sin(t*2)}" fill="#fff"/>`+rays(540,60,22,2300,t,3.0,.45)+`<polygon points="400,60 680,60 900,1500 180,1500" fill="url(#ray)" opacity=".5"/>`;
 for(let k=0;k<4;k++){const r=((t*160+k*220)%900);s+=`<circle cx="540" cy="60" r="${r}" fill="none" stroke="#fff3c8" stroke-width="3" opacity="${.35*(1-r/900)}"/>`}
 s+=mount(1480,300,'#0b1236',2,0)+dune(1600,70,'#14102a',0,1,t,5)+dune(1720,80,'#0a0814',300,4,t,9)+`<rect x="-300" y="1700" width="1700" height="400" fill="#0a0814"/>`+orbs(26,t,60,1000,200,1800,'#fff',.8);
 return camV({z:1.18-.16*p,x:0,y:-120+240*p,r:0},s)+(T>5.6?`<g opacity="${P(T,5.77,.6)*(1-sm((T-9.8)/.5))}"><rect x="140" y="1040" width="800" height="70" rx="35" fill="#000" opacity=".5"/>${tx(540,1090,'SURAH AL-BAQARAH · 2:30',34,'#ffd98a',1,6)}</g>`:'')+tx(540,1620,'A KHALIFA ON EARTH',56,'#fff',P(T,7.6,.8),6)};
V.s3=(T,a,b)=>{const t=T-a,d=b-a,p=cl(t/d),red=P(T,11.6,.8)*(1-P(T,16,1.5));
 let s=bgV('space')+starsV(120,t,5)+glow(540,200,420,.7)+rays(540,-100,12,2300,t,2.2,.28)+tiers(t)+`<rect x="-900" y="-900" width="2900" height="3800" fill="#7a0d0d" opacity="${.2*red*(.6+.4*Math.sin(t*6))}"/>`+orbs(24,t,60,1000,100,1800,'#fff3c8',.8);
 return camV({z:1.05+.18*p,x:30*Math.sin(t*.6),y:-60*p,r:1.5-3*p},s)+tx(540,420,'?',380,'#ffe7a0',P(T,10.8,.8)*.9,0)+tx(540,1760,'CORRUPTION',70,'#ff9a5a',P(T,11.8,.6)*(T<14.9?1:.0),8)+tx(540,1850,'BLOODSHED',70,'#ff6a4a',P(T,12.8,.6)*(T<14.9?1:.0),8)+tx(540,1780,'ONE WHO WOULD SPOIL THE EARTH?',46,'#fff',P(T,15.2,.8),3)};
V.s4=(T,a,b)=>{const t=T-a,d=b-a,p=cl(t/d),w=P(T,a,1.2);
 let s=bgV('gold2')+glow(540,700,900,.95)+`<circle cx="540" cy="700" r="${200+120*p}" fill="#fff"/>`+rays(540,700,30,2400,t,6.2,.55)+rosette(540,700,500,t*5,.3)+orbs(40,t,60,1000,100,1800,'#fff',1.2);
 [[200,1600],[360,1640],[540,1660],[720,1640],[880,1600]].forEach(([x,y],i)=>s+=hum(x,y,.9,'stand','#1a2a44'));
 const f=P(T,21.1,.6)*(1-sm((T-24.2)/.3));return camV({z:1.0+.22*p,x:0,y:0,r:0},s)+tx(540,1000,'I KNOW',110,'#1a1030',f,8)+tx(540,1130,'WHAT YOU DO',90,'#1a1030',f,6)+tx(540,1250,'NOT KNOW',110,'#1a1030',f,8)+`<rect width="1080" height="1920" fill="#fff" opacity="${P(T,a,.01)*(1-eo((T-a)/.5))*.9}"/>`};
const iconset=['sun','moon','star','mount','tree','bird','fish','drop','leaf','fruit'];
V.s5=(T,a,b)=>{const t=T-a,d=b-a,p=cl(t/d);
 let s=bgV('teal2')+starsV(60,t,9)+glow(540,900,560,.7)+rays(540,-100,12,2200,t,2.2,.28)+mount(1300,320,'#0a3a4a',3,t*3)+mount(1400,240,'#07242c',6,t*6);
 for(let i=0;i<9;i++)s+=tree(80+i*140,1560,.6+.12*(i%3),'#0f5a40',t,i);
 s+=`<rect x="-300" y="1560" width="1700" height="500" fill="#07241c"/>`+glow(540,1180,300,.6)+hum(540,1560,1.9,'stand','#fff');
 iconset.forEach((k,i)=>{const o=P(T,a+.2+i*.3,.6),an=t*.7+i*.63,rx=380,ry=200;const X=540+Math.cos(an)*rx,Y=980+Math.sin(an)*ry;s+=`<g opacity="${o}">${glow(X,Y,80,.7)}${ic(k,X,Y,1.1,'#fff3c8')}</g>`});
 [[110,1700],[970,1700]].forEach(([x,y],i)=>s+=ang(x,y,.8,t,i,P(T,27.3,.6)>.5?'bow':'stand'));
 return camV({z:1.0+.15*p,x:-50+100*p,y:0,r:0},s+orbs(36,t,60,1000,300,1800,'#fff3c8',1.1))+tx(540,330,'HE TAUGHT ADAM THE NAMES',46,'#ffe7a0',P(T,a+.3,.8),4)};
V.s6=(T,a,b)=>{const t=T-a,d=b-a,p=cl(t/d),sp=P(T,33.25,.6);
 let s=bgV('night')+starsV(110,t,11)+glow(540,100,420,.8)+rays(540,-100,14,2300,t,2.4,.3)+`<rect x="-300" y="1620" width="1700" height="500" fill="#06060f"/>`;
 const row=(y,sc,n,off)=>{for(let i=0;i<n;i++){const x=70+i*(940/(n-1));if(Math.abs(x-540)<90)continue;const bw=sm((T-a-.3-i*.25+off)/.8);s+=ang(x,y,sc,t,i,bw>.5?'bow':'stand')}};
 row(1620,.85,7,0);row(1350,.62,9,.4);row(1130,.48,11,.8);
 s+=`<polygon points="${540-60},-100 ${540+60},-100 ${540+280},1700 ${540-280},1700" fill="url(#ray)" opacity="${.9*sp}"/>`+ibl(540,1640,1.3,t)+fire(540,1700,.8,t,5,70);
 return camV({z:1.0+.2*p,x:0,y:-40*p,r:0},s)+tx(540,330,'ALL PROSTRATED',60,'#fff',P(T,30.2,.7)*(T<33.2?1:.0),6)+tx(540,330,'EXCEPT ONE',100,'#ff9a5a',sp,10)};
V.s7=(T,a,b)=>{const t=T-a,d=b-a,p=cl(t/d);
 let s=bgV('fire')+glow(540,1000,900,.5,'redg')+starsV(40,t,13).replace(/opacity="/g,'opacity="0.3')+`<rect x="-300" y="1650" width="1700" height="500" fill="#0a0303"/>`+fire(540,1750,1.3,t,6,170);
 s+=glow(540,1250,260,.5)+hum(540,1660,1.7,'stand','#fff');
 const D=[[540,150,.08,'FRONT'],[540,1780,.3,'BEHIND'],[40,1050,.55,'RIGHT'],[1040,1050,.75,'LEFT']];
 D.forEach(([x,y,f,tx_],i)=>{const k=eo((T-a-f*d)/.8);if(k<=0)return;const px=x+(540-x)*.35*k*0+0,ang_=Math.atan2(1250-y,540-x);s+=`<g opacity="${k}"><path d="M${x},${y} L${x+Math.cos(ang_)*(300+120*Math.sin(t*3))},${y+Math.sin(ang_)*(300+120*Math.sin(t*3))}" stroke="#ff6a1a" stroke-width="8" stroke-dasharray="20 12"/><g transform="translate(${x},${y})">${glow(0,0,150,.7,'redg')}<circle r="52" fill="#140505"/><circle cx="-14" cy="-6" r="6" fill="#ff7a1a"/><circle cx="14" cy="-6" r="6" fill="#ff7a1a"/></g></g>`});
 s+=orbs(30,t,60,1000,100,1800,'#ff9a5a',.9);
 return camV({z:1.05+.12*p,x:0,y:0,r:(-1.5+3*p)},s)+tx(540,250,'HIS OWN OATH',58,'#fff',P(T,a+.2,.8),6)};
V.s8=(T,a,b)=>{const t=T-a,d=b-a,p=cl(t/d);
 let s=bgV('teal2')+glow(540,700,700,.7)+glow(900,300,300,.8)+rays(900,300,14,2000,t,2.4,.4)+mount(1200,320,'#14505e',2,0)+mount(1320,240,'#0a3340',5,0);
 for(let i=0;i<9;i++)s+=tree(40+i*140,1480,.7+.1*(i%3),'#168a5a',t,i);
 s+=`<path d="M-300,1560 Q300,1500 700,1580 T1500,1560 L1500,2000 L-300,2000Z" fill="#3f8fb0"/><path d="M-300,1620 Q300,1560 700,1640 T1500,1620 L1500,2000 L-300,2000Z" fill="#7fc0d8" opacity=".4"/>`+tree(540,1520,2.2,'#2a9a62',t,77)+glow(440,1250,200,.6)+hum(440,1540,1.5,'stand','#fff')+hum(640,1540,1.4,'stand','#fff')+orbs(40,t,60,1000,200,1800,'#fff3c8',1.1);
 return camV({z:1.0+.14*p,x:60*Math.sin(t*.5),y:0,r:0},s)+tx(540,300,'PARADISE',90,'#ffe7a0',P(T,a+.2,.8),10)};
V.s9=(T,a,b)=>{const t=T-a,d=b-a,p=cl(t/d),dim=P(T,46.2,1.2);
 let s=bgV('teal2')+glow(540,900,800,.8*(1-dim*.6))+rays(540,200,14,2000,t,2.6,.4*(1-dim));
 s+=tree(540,1500,3.4+.8*p,'#1f8a5a',t,77);for(let i=0;i<7;i++)s+=glow(380+i*55+(i%2)*10,900+(i%3)*70,50,.9*(1-dim*.4))+ic('fruit',380+i*55,900+(i%3)*70,.8,'#ffd24a');
 s+=`<rect x="170" y="700" width="6" height="900" fill="#fff" opacity=".8"/><rect x="900" y="700" width="6" height="900" fill="#fff" opacity=".8"/>`+hum(150,1700,1.0,'stand','#fff')+hum(250,1700,.95,'stand','#fff')+`<rect x="-900" y="-900" width="2900" height="3800" fill="#05060f" opacity="${.5*dim}"/>`;
 return camV({z:1.0+.35*p,x:0,y:-80*p,r:0},s)+tx(540,420,'ONE RESTRICTION',70,'#fff',P(T,a+.2,.7),6)+`<text x="540" y="1000" font-size="360" text-anchor="middle" fill="#ffe7a0" opacity="${P(T,45.6,.8)}" style="${F};font-weight:700;paint-order:stroke;stroke:#a86a1a;stroke-width:8">?</text>`};
V.s10=(T,a,b)=>{const t=T-a,d=b-a,p=cl(t/d),dawn=P(T,a+1.0,1.8),up=P(T,a+1.4,.8);
 let s=bgV('night')+starsV(100,t,15)+`<rect x="-900" y="-900" width="2900" height="3800" fill="url(#dawn)" opacity="${.85*dawn}"/>`+glow(540,1500,600*dawn+60,.8*dawn)+rays(540,1500,16,2300,t,2.4,.5*dawn)+`<path d="M-300,1650 Q300,1560 540,1600 T1400,1580 L1400,2100 L-300,2100Z" fill="#120a08"/>`;
 s+=glow(540,1380,260*dawn+40,.6)+hum(540,1660,2.0,up>.5?'raise':'kneel','#fff');
 for(let i=0;i<14;i++){const ph=((t*.5+i*.07)%1);s+=`<circle cx="${566+Math.sin(i)*6}" cy="${1420+ph*240}" r="4" fill="#cfeaff" opacity="${up*(1-ph)}"/>`}
 return camV({z:1.12-.1*p,x:0,y:-60*p,r:0},s+orbs(30,t,60,1000,300,1800,'#ffe7a0',.9))+tx(540,330,'AFTER THE MISTAKE…',64,'#fff',P(T,a+.3,.8),5)+tx(540,430,'WHAT DID ALLAH DO?',62,'#ffe7a0',P(T,a+1.2,.8),6)};
V.s11=(T,a,b)=>{const t=T-a,e=P(T,a+1.2,.8);
 let s=bgV('space')+starsV(120,t,17)+glow(540,900,600,.5*e)+rosette(540,900,420,t*3,.2)+rays(540,-100,12,2300,t,2,.3);
 return camV({z:1+.05*cl(t/(b-a)),x:0,y:0,r:0},s)+tx(540,640,'PROPHET ADAM (AS)',64,'#ffe7a0',P(T,a+.2,.8),8)+tx(540,740,'THE FULL STORY',54,'#fff',P(T,a+.6,.8),6)+tx(540,810,'IN THE LONG VIDEO',54,'#fff',P(T,a+.9,.8),6)+`<image href="logo.png" x="${540-130}" y="${1000}" width="260" height="260" opacity="${e}"/>`+tx(540,1360,'LORE DROPPING',60,'#fff',e,10)+tx(540,1430,'THE ISLAMIC CHRONICLES',32,'#ffd98a',e,8)};
const SB=[[0,'s1'],[2.0,'s1'],[4.32,'s2'],[10.62,'s3'],[19.45,'s4'],[24.5,'s5'],[29.65,'s6'],[34.07,'s7'],[40.87,'s8'],[44.36,'s9'],[47.56,'s10'],[50.22,'s11']];
SB.splice(1,1);
const SBT=SB.map(([a,n],k)=>({a,b:k+1<SB.length?SB[k+1][0]:DUR,n,f:V[n]}));
function renderAt(t){let k=SBT.findIndex(x=>t<x.b);if(k<0)k=SBT.length-1;const S=SBT[k];let s=S.f(t,S.a,S.b);
 if(k>0&&t-S.a<.45){const P_=SBT[k-1];s=`<g>${P_.f(t,P_.a,P_.b)}</g><g opacity="${sm((t-S.a)/.45)}">${s}</g>`}
 s=DEFS+s+`<rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" filter="url(#grain)"/>`;
 const fd=t<.35?1-t/.35:(t>DUR-.6?cl((t-(DUR-.6))/.6):0);if(fd>0)s+=`<rect width="${W}" height="${H}" fill="#000" opacity="${fd}"/>`;
 document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;return true}
