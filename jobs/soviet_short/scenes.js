const W=1080,H=1920,DUR=61.49;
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

const ST=[0.21,1.92,6.82,11.7,14.2,18.01,19.53,29.69,38.25,41.28,45.46,49.17,51.28,54.82,58.96];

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

// ===== Idris engine additions =====
const PS=[0,4,8,9,14,18,21,31,38,41,45,53,60,67,72,74,82,87,94,103,105,108,111,117,125,134,140,146,150,153,157,164,170,178,183,186,190,195,205,213,215,218,222,228,234,238];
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

const gateA=(x,y,w,h,open,t)=>`<g><path d="M${x-w/2},${y} L${x-w/2},${y-h*.6} Q${x},${y-h*1.15} ${x+w/2},${y-h*.6} L${x+w/2},${y}Z" fill="#fff8e0" opacity="${.15+.8*open}"/>${glow(x,y-h*.5,w*1.1*open+10,.9*open)}<rect x="${x-w/2-8}" y="${y-h*.6}" width="8" height="${h*.6}" fill="#ffd98a"/><rect x="${x+w/2}" y="${y-h*.6}" width="8" height="${h*.6}" fill="#ffd98a"/><path d="M${x-w/2-8},${y-h*.6} Q${x},${y-h*1.2} ${x+w/2+8},${y-h*.6}" fill="none" stroke="#ffd98a" stroke-width="8"/></g>`;


function book(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})"><circle r="260" cy="-40" fill="url(#gold)" opacity=".55"/><path d="M0,-40 Q-110,-70 -230,-40 L-230,150 Q-110,120 0,150Z" fill="#0f3d4a" stroke="#ffd98a" stroke-width="5"/><path d="M0,-40 Q110,-70 230,-40 L230,150 Q110,120 0,150Z" fill="#14505e" stroke="#ffd98a" stroke-width="5"/>`;
 for(const sx of[-1,1])for(let i=0;i<6;i++)g+=`<path d="M${sx*22},${-8+i*22} Q${sx*110},${-34+i*22} ${sx*205},${-8+i*22}" stroke="#ffd98a" stroke-width="3" fill="none" opacity=".55"/>`;
 return g+`<g transform="translate(0,-150)">${star8(52,'#ffe3a0',3)}</g></g>`}
// ===== Soviet Short scenes =====
const ST2=[0.21,1.92,6.82,11.7,14.2,18.01,19.53,29.69,38.25,41.28,45.46,49.17,51.28,54.82,58.96];
const ss=(id,a,b,c)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const GD=`<defs>${ss('gA','#1c1a24','#07070d')}${ss('gB','#2a1216','#08060a')}${ss('gC','#10131f','#050509')}${ss('gN','#0b1230','#2a1c3a')}<radialGradient id="skG" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f0c9a8"/><stop offset="1" stop-color="#cf9c78"/></radialGradient><radialGradient id="rg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff2a1a" stop-opacity=".9"/><stop offset="1" stop-color="#ff2a1a" stop-opacity="0"/></radialGradient><linearGradient id="lea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a33"/><stop offset="1" stop-color="#0c0c11"/></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
const gl2=(x,y,r,o=1,id='rg')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})" opacity="${o}"/>`;
const sstar=(x,y,r,col)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r;p+=`${x+Math.cos(a)*rr},${y+Math.sin(a)*rr} `}return `<polygon points="${p}" fill="${col}"/>`};
// illustrated face. who: 'g' Gorbachev, 'y' Yeltsin. mood: n,w,s
const face=(x,y,s,who,mood='n',look=0,t=0)=>{const G=who==='g';const rx=G?100:114,ry=G?130:138;const SKD='#b98866';
 let o=`<g transform="translate(${x},${y}) scale(${s})">`;
 o+=`<path d="M-250,360 Q-215,200 -95,172 L95,172 Q215,200 250,360 Z" fill="#161a26"/>`;
 o+=`<rect x="-52" y="100" width="104" height="90" fill="${SKD}"/><path d="M-52,150 Q0,190 52,150 L52,190 L-52,190Z" fill="#8f6548" opacity=".6"/>`;
 o+=`<path d="M-64,170 L0,268 L64,170 Z" fill="#f2f2f2"/><path d="M-13,216 L13,216 L19,340 L0,362 L-19,340 Z" fill="${G?'#7a1620':'#24407d'}"/><path d="M-94,172 L-30,296 L-140,340 L-215,310 Z M94,172 L30,296 L140,340 L215,310 Z" fill="#0d101a"/>`;
 o+=`<ellipse cx="${-rx-4}" cy="8" rx="20" ry="36" fill="${SKD}"/><ellipse cx="${rx+4}" cy="8" rx="20" ry="36" fill="${SKD}"/>`;
 if(!G)o+=`<ellipse cx="-62" cy="86" rx="62" ry="58" fill="#d4a37f"/><ellipse cx="62" cy="86" rx="62" ry="58" fill="#d4a37f"/>`;
 o+=`<ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="url(#skG)"/>`;
 o+=`<path d="M${rx*.55},-90 Q${rx+4},-10 ${rx*.5},${ry*.82} Q${rx*.95},${ry*.4} ${rx*.8},-80Z" fill="#a8744f" opacity=".35"/>`;
 if(G){o+=`<path d="M-100,-6 Q-116,-74 -76,-100 Q-98,-60 -88,-4Z M100,-6 Q116,-74 76,-100 Q98,-60 88,-4Z" fill="#a9a9b0"/><path d="M-58,-96 Q-34,-118 -4,-100 Q12,-80 -14,-70 Q-42,-66 -58,-82Z" fill="#9a4a3c" opacity=".9"/>`}
 else{o+=`<path d="M-118,-20 Q-132,-160 0,-162 Q132,-160 118,-20 Q110,-84 52,-104 Q-20,-120 -86,-70 Q-96,-44 -104,-14Z" fill="#dcdce2"/><path d="M-70,-120 Q-20,-140 40,-124 M-90,-86 Q-30,-112 60,-100" stroke="#9c9ca6" stroke-width="3" fill="none"/>`}
 const by=G?-48:-52,bth=G?5:11,ang=mood==='s'?20:(mood==='w'?-5:0);
 o+=`<path d="M-66,${by+ang*.6} L-18,${by-ang*.9}" stroke="${G?'#6c6c72':'#c4c4ca'}" stroke-width="${bth}" stroke-linecap="round"/><path d="M66,${by+ang*.6} L18,${by-ang*.9}" stroke="${G?'#6c6c72':'#c4c4ca'}" stroke-width="${bth}" stroke-linecap="round"/>`;
 const bl=(Math.sin(t*1.7)>.985)?.15:1;
 [-40,40].forEach(ex=>{o+=`<ellipse cx="${ex}" cy="-18" rx="17" ry="${9*bl}" fill="#f4f1ea"/><circle cx="${ex+look*6}" cy="-18" r="${7*bl}" fill="${G?'#47617a':'#3b5a40'}"/><circle cx="${ex+look*6}" cy="-18" r="${3.4*bl}" fill="#05050a"/><path d="M${ex-19},-20 Q${ex},-30 ${ex+19},-20" stroke="#6b4a38" stroke-width="3" fill="none"/>`});
 o+=`<path d="M-8,-12 Q-${G?16:24},24 -${G?14:22},38 Q0,48 ${G?14:22},38 Q${G?16:24},24 8,-12" fill="#d1a07c" stroke="#a8744f" stroke-width="2.5"/>`;
 if(mood==='s')o+=`<path d="M-52,96 Q-40,66 0,62 Q40,66 52,96 Q30,124 0,126 Q-30,124 -52,96Z" fill="#2a0709"/><rect x="-34" y="64" width="68" height="13" fill="#f2efe8"/><ellipse cx="0" cy="112" rx="22" ry="9" fill="#8f2a35"/><path d="M-60,50 Q-70,80 -62,100 M60,50 Q70,80 62,100" stroke="#8a5a3e" stroke-width="4" fill="none"/>`;
 else if(mood==='w')o+=`<path d="M-34,84 Q0,70 34,86" stroke="#7a3b3b" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 else o+=`<path d="M-32,82 Q0,90 32,82" stroke="#7a3b3b" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 return o+'</g>'};
const penS=(x,y,s,rot,glow=0)=>`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="0" y="-26" width="470" height="52" rx="24" fill="#0b0b10"/><rect x="0" y="-26" width="470" height="14" rx="7" fill="#fff" opacity=".18"/><rect x="190" y="-27" width="16" height="54" fill="#d8b04a"/><rect x="330" y="-27" width="10" height="54" fill="#d8b04a"/><rect x="40" y="-22" width="150" height="9" rx="4" fill="#d8b04a"/><circle cx="-4" cy="0" r="28" fill="#0b0b10"/><circle cx="-6" cy="0" r="19" fill="#f5f5f5"/>${sstar(-6,0,16,'#d9d9de')}<polygon points="470,-22 560,-3 470,22" fill="#101018"/><polygon points="540,-6 600,0 540,6" fill="#d8b04a"/>${glow?`<circle cx="300" cy="0" r="160" fill="url(#gl)" opacity="${glow}"/>`:''}</g>`;
const paper=(x,y,w,h,rot=0)=>`<g transform="translate(${x},${y}) rotate(${rot})"><rect x="${-w/2+10}" y="${-h/2+14}" width="${w}" height="${h}" fill="#000" opacity=".35"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="#efe9d8"/>${[...Array(9)].map((_,i)=>`<rect x="${-w/2+36}" y="${-h/2+46+i*30}" width="${w-72-(i%3)*50}" height="5" fill="#8a8470" opacity=".5"/>`).join('')}</g>`;
const briefcase=(x,y,s,t,led=1)=>`<g transform="translate(${x},${y}) scale(${s})">${gl2(0,0,520,.55*led)}<rect x="-90" y="-250" width="180" height="70" rx="30" fill="none" stroke="#1a1a20" stroke-width="22"/><rect x="-290" y="-190" width="580" height="380" rx="26" fill="url(#lea)"/><rect x="-290" y="-190" width="580" height="380" rx="26" fill="none" stroke="#3a3a44" stroke-width="5"/><rect x="-262" y="-166" width="524" height="332" rx="16" fill="none" stroke="#2c2c35" stroke-width="3" stroke-dasharray="14 8"/><rect x="-200" y="-196" width="60" height="38" rx="8" fill="#c9a24a"/><rect x="140" y="-196" width="60" height="38" rx="8" fill="#c9a24a"/><rect x="-34" y="-20" width="68" height="52" rx="10" fill="#b08a38"/><circle cx="0" cy="6" r="9" fill="#2a2108"/><circle cx="0" cy="-92" r="13" fill="${Math.sin(t*5)>0?'#ff2a1a':'#6a100a'}"/><path d="M-290,-60 L290,-60" stroke="#000" stroke-width="3" opacity=".6"/><rect x="-290" y="-190" width="580" height="90" rx="26" fill="url(#gl)" opacity=".18"/></g>`;
const clock=(x,y,r,h,m)=>{let s=`<circle cx="${x}" cy="${y}" r="${r}" fill="#f3efe2" stroke="#222" stroke-width="12"/>`;for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=`<line x1="${x+Math.sin(a)*r*.82}" y1="${y-Math.cos(a)*r*.82}" x2="${x+Math.sin(a)*r*.93}" y2="${y-Math.cos(a)*r*.93}" stroke="#222" stroke-width="${i%3?5:9}"/>`}
 const ha=(h%12+m/60)*Math.PI/6,ma=m*Math.PI/30;s+=`<line x1="${x}" y1="${y}" x2="${x+Math.sin(ha)*r*.5}" y2="${y-Math.cos(ha)*r*.5}" stroke="#111" stroke-width="13" stroke-linecap="round"/><line x1="${x}" y1="${y}" x2="${x+Math.sin(ma)*r*.76}" y2="${y-Math.cos(ma)*r*.76}" stroke="#111" stroke-width="8" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="10" fill="#b22"/>`;return s};
const usFlag=(x,y,s,t)=>{let o=`<g transform="translate(${x},${y}) scale(${s}) skewY(${Math.sin(t*3)*3})">`;for(let i=0;i<13;i++)o+=`<rect x="0" y="${i*22}" width="440" height="22" fill="${i%2?'#f4f4f4':'#b22234'}"/>`;o+=`<rect x="0" y="0" width="190" height="154" fill="#3c3b6e"/>`;for(let r=0;r<5;r++)for(let c=0;c<6;c++)o+=`<circle cx="${18+c*30}" cy="${18+r*28}" r="4" fill="#fff"/>`;return o+`<rect x="-8" y="-20" width="9" height="420" fill="#8a7a55"/></g>`};
const suFlag=(x,y,s,t,drop=0)=>{let a='',b='';const w=420,h=270,n=14;for(let i=0;i<=n;i++){const u=i/n;a+=`${i?'L':'M'}${u*w},${Math.sin(u*5-t*4)*12*u}`}for(let i=n;i>=0;i--){const u=i/n;b+=`L${u*w},${h+Math.sin(u*5-t*4)*12*u}`}return `<g transform="translate(${x},${y}) scale(${s})"><path d="${a}${b}Z" fill="#c8101e"/>${sstar(80,70,34,'#f2c230')}<path d="M44,150 Q80,190 112,150" stroke="#f2c230" stroke-width="10" fill="none"/></g>`};
const rfl=(x,y,s,t)=>{let o=`<g transform="translate(${x},${y}) scale(${s})">`;[['#f4f4f4',0],['#0039a6',1],['#d52b1e',2]].forEach(([c,k])=>{let a='',b='';for(let i=0;i<=12;i++){const u=i/12;a+=`${i?'L':'M'}${u*420},${Math.sin(u*5-t*4)*12*u+k*90}`}for(let i=12;i>=0;i--){const u=i/12;b+=`L${u*420},${Math.sin(u*5-t*4)*12*u+(k+1)*90}`}o+=`<path d="${a}${b}Z" fill="${c}"/>`});return o+'</g>'};
const spasky=(x,y,s,lit=1)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-380" width="180" height="380" fill="#4a2420"/><rect x="-108" y="-404" width="216" height="30" fill="#5a2a24"/>${[-1,0,1].map(k=>`<rect x="${k*50-12}" y="-300" width="24" height="46" rx="12" fill="#ffd27a" opacity="${.8*lit}"/>`).join('')}<rect x="-74" y="-580" width="148" height="176" fill="#5a2a24"/><circle cx="0" cy="-500" r="46" fill="#f2ead2"/><line x1="0" y1="-500" x2="0" y2="-530" stroke="#222" stroke-width="5"/><line x1="0" y1="-500" x2="20" y2="-490" stroke="#222" stroke-width="5"/><polygon points="-74,-580 0,-800 74,-580" fill="#2e6a4a"/><rect x="-5" y="-860" width="10" height="70" fill="#8a6a2a"/>${sstar(0,-880,46,'#e8222a')}${gl2(0,-880,150,.9*lit)}</g>`;
const missile=(x,y,s,col)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-7" y="-26" width="14" height="46" fill="${col}"/><polygon points="-7,-26 0,-46 7,-26" fill="${col}"/><polygon points="-7,12 -15,26 -7,20" fill="${col}"/><polygon points="7,12 15,26 7,20" fill="${col}"/></g>`;
const V={};
V.a=(T,a,b)=>{const t=T-a,z=1+1.9*(1-eo(t/3.6)),cx=20*(1-eo(t/3.6)),cy=380*(1-eo(t/3.6));
 let s=GD+bgV('gA')+gl2(540,520,700,.35,'rg')+`<rect x="-100" y="1380" width="1300" height="700" fill="#2a1d14"/><rect x="-100" y="1380" width="1300" height="10" fill="#5a3f2a"/>`;
 s+=paper(560,1500,560,300,-4);
 const sc=T>a+.3?`<path d="M470,1490 q30,-30 60,0 q30,30 60,0 q20,-20 50,0" stroke="#8a8470" stroke-width="3" fill="none" opacity="${.8*P(T,a+.3,.4)}"/>`:'';
 s+=sc+penS(560+Math.sin(t*14)*8,1480+Math.cos(t*11)*5,.95,-24+Math.sin(t*9)*3);
 const fy=P(T,a+1.5,.9);s+=`<g opacity="${fy}">${face(540,700,1.35,'g','w',Math.sin(t*1)*.6,t)}</g>`;
 s+=`<rect x="0" y="0" width="1080" height="360" fill="#000" opacity="${.35*fy}"/>`;
 return camV({z,x:cx,y:cy,r:0},s)+tx(540,230,'25 DEC 1991',92,'#fff',P(T,a+.1,.5),8)+tx(540,330,'KREMLIN · MOSCOW',40,'#ff6a5a',P(T,a+.5,.6),10)};
V.b=(T,a,b)=>{const t=T-a,k=cl(t/(b-a));let s=GD+bgV('gB')+suFlag(60,260,2.4,t,0).replace('<g ','<g opacity="'+(.55-.4*P(T,11.7,1.2))+'" ')+gl2(540,1100,520,.35,'rg');
 s+=paper(540,1500,720,360,3);
 const hx=1200-1020*eo((T-a-.2)/.9);
 s+=`<g transform="translate(${hx},1130)"><path d="M300,-70 L120,-60 L-10,-40 L-10,60 L120,70 L300,90Z" fill="#161a26"/><rect x="100" y="-62" width="60" height="132" fill="#f0f0f0"/>${penS(-70,6,.7,-6,P(T,9.8,.6)*.8)}<ellipse cx="-30" cy="-14" rx="62" ry="26" fill="#d6a784"/><ellipse cx="-4" cy="24" rx="58" ry="22" fill="#cc9b78"/><ellipse cx="-80" cy="-34" rx="30" ry="14" fill="#e0b494" transform="rotate(-24 -80 -34)"/></g>`;
 const sg=cl((T-11.7)/1.8);if(sg>0)s+=`<path d="M300,1530 q40,-90 80,0 q20,50 50,-20 q30,-60 60,20 q40,70 90,-20 l110,10" pathLength="1" stroke="#1a2a8a" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="${1-sg}"/>`;
 return camV({z:1.05+.12*k,x:-60*k,y:30*k,r:-2*(1-k)},s)+tx(540,230,'TOM JOHNSON · CNN',58,'#fff',P(T,8.5,.5),6)+tx(540,305,'MONT BLANC PEN',46,'#ffd98a',P(T,9.8,.5),8)+tx(540,420,'A SUPERPOWER ENDS',64,'#ff4a3a',P(T,11.9,.6),6)};
V.c=(T,a,b)=>{const t=T-a,k=cl(t/(b-a));let s=GD+bgV('gC')+starsV(30,t,3)+gl2(540,980,760,.6+.2*Math.sin(t*5),'rg')+`<rect x="-100" y="1240" width="1300" height="700" fill="#0b0b10"/><rect x="-100" y="1240" width="1300" height="6" fill="#3a1a1a"/>`;
 s+=briefcase(540,1020,1.18,T);
 const q=P(T,18.01,.5);
 return camV({z:1.4-.35*eo(k*1.3),x:0,y:-20,r:0},s)+tx(540,330,'THE BLACK SUITCASE',74,'#fff',P(T,a+.8,.6),8)+(q>0?`<text x="540" y="760" font-size="${320*q}" text-anchor="middle" fill="#ff2a1a" opacity="${q*.85}" style="font-weight:900;font-family:Impact,sans-serif">?</text>`:'')};
V.d=(T,a,b)=>{const t=T-a,k=cl(t/(b-a));let s=GD+bgV('gC')+gl2(540,1500,900,.25,'rg');
 const hot=T>26.07?Math.ceil(.41*130*eo((T-26.07)/1.0)):0;
 for(let i=0;i<130;i++){const c=i%10,r=Math.floor(i/10),x=95+c*100,y=1330-r*90+((T>20.5)?-Math.max(0,(T-27.9)*(60+r*12)*(i<hot?1:0)):0);s+=missile(x,y,1.6,i<hot?'#ff3b2a':'#5b6070')}
 const c1=Math.round(27000*eo((T-21.0)/1.4)),c2=Math.round(11000*eo((T-26.07)/1.4));
 s+=P(T,27.56,.6)>0?`<g opacity="${P(T,27.56,.6)}">${usFlag(640,520,.9,t)}</g>`:'';
 return camV({z:1.05+.12*k,x:0,y:60-120*k,r:1.2*k},s)+tx(540,200,c1.toLocaleString('en-US'),150,'#ffd98a',P(T,21.0,.5),4)+tx(540,270,'NUCLEAR WEAPONS',44,'#fff',P(T,21.6,.5),8)+tx(300,520,c2.toLocaleString('en-US'),104,'#ff4a3a',P(T,26.07,.5),4)+tx(300,580,'COULD REACH',34,'#fff',P(T,26.4,.5),6)};
V.e=(T,a,b)=>{const t=T-a,k=cl(t/(b-a));let s=GD+bgV('gA');
 for(let i=0;i<9;i++){const u=i/9,w=1100*(1-u)+60,y=1300-i*95;s+=`<rect x="${540-w/2}" y="${y-300*(1-u)-40}" width="${w}" height="${300*(1-u)+80}" fill="${i%2?'#2a2130':'#1e1824'}" opacity=".9"/>`;if(i<8)s+=`<rect x="${540-w/2+14}" y="${y-250*(1-u)}" width="${w*.06+6}" height="${230*(1-u)+20}" fill="#0a0810"/><rect x="${540+w/2-w*.06-20}" y="${y-250*(1-u)}" width="${w*.06+6}" height="${230*(1-u)+20}" fill="#0a0810"/>`;s+=gl2(540,y-300*(1-u)-30,120*(1-u)+30,.5,'rg')}
 s+=`<rect x="-100" y="1300" width="1300" height="700" fill="#15101a"/>`;
 s+=`<g opacity="${P(T,29.9,.8)}">${face(250,860,.95,'g','w',1,t)}${face(830,860,1.05,'y','n',-1,t)}</g>`;
 s+=briefcase(540,1480,.62,T);
 return camV({z:1.02+.16*eo(k),x:0,y:20,r:-1.4+2.8*k},s)+tx(540,200,'IRISH TIMES',50,'#ffd98a',P(T,29.8,.5),10)+tx(540,290,'THE HANDOVER GOES WRONG',58,'#fff',P(T,33.5,.5),5)+tx(540,1720,'NEITHER WOULD BLINK',70,'#ff4a3a',P(T,35.8,.5),6)};
V.f=(T,a,b)=>{const t=T-a,k=cl(t/(b-a));let s=GD+bgV('gN')+gl2(540,700,800,.25,'rg')+`<rect x="-100" y="1300" width="1300" height="700" fill="#2a1a12"/><rect x="-100" y="1290" width="1300" height="26" fill="#6a4630"/>`;
 s+=clock(540,520,230,7,0);
 s+=face(540,1000,1.2,'g','n',0,t)+`<rect x="150" y="1290" width="780" height="24" fill="#3a2418"/><rect x="520" y="1190" width="14" height="100" fill="#222"/><ellipse cx="527" cy="1180" rx="26" ry="18" fill="#111"/>`;
 s+=`<g transform="translate(110,1180)"><rect x="0" y="0" width="150" height="110" rx="14" fill="#15151a"/><circle cx="75" cy="55" r="34" fill="#05050a"/><circle cx="128" cy="16" r="9" fill="${Math.sin(t*6)>0?'#ff2a1a':'#5a0a08'}"/></g>`;
 return camV({z:1.02+.22*k,x:0,y:-40*k,r:0},s)+tx(540,1620,'7:00 PM',90,'#fff',P(T,38.8,.4),8)+tx(540,1700,'27 CNN CREW LIVE',40,'#ffd98a',P(T,39.3,.5),8)};
V.g=(T,a,b)=>{const t=T-a,k=cl(t/(b-a)),sh=T>44.1?(Math.sin(T*70)*7+Math.sin(T*43)*5):0;let s=GD+bgV('gB')+gl2(540,760,800,.55,'rg')+rays(540,500,14,1800,t,3.4,.18);
 s+=face(540,820+sh*.6,1.7,'y',T>43.2?'s':'n',Math.sin(t*2)*.5,t);
 return camV({z:1.0+.22*k,x:sh,y:-20,r:sh*.12},s)+tx(540,260,'YELTSIN',80,'#fff',P(T,42.41,.4),10)+tx(540,1640,'"SWITCH IT OFF"',92,'#ff3b2a',P(T,44.28,.35),4)};
V.h=(T,a,b)=>{const t=T-a,k=cl(t/(b-a));let s=GD+bgV('gN')+starsV(60,t,9)+`<circle cx="840" cy="320" r="70" fill="#e8ecff" opacity=".85"/>`+spasky(540,1500,1.15,1)+`<rect x="-100" y="1500" width="1300" height="500" fill="#1a1620"/>`;
 const dy=eo((T-46.55)/2.4)*620,ry=620-eo((T-48.2)/1.2)*620;
 s+=`<rect x="140" y="380" width="12" height="1100" fill="#9a8a5a"/>`+suFlag(152,380+dy,.62,t)+(T>48.2?rfl(152,380+ry+ -10,.62,t):'');
 s+=snow(t);
 return camV({z:1.06,x:0,y:-120*k+60,r:0},s)+tx(540,200,'KREMLIN · 25 DEC',50,'#ffd98a',P(T,45.6,.5),10)+tx(540,1760,'~7:30 PM · THE FLAG COMES DOWN',44,'#fff',P(T,46.9,.5),5)};
const snow=(t)=>{let s='';for(let i=0;i<110;i++){const z=.4+rnd(i)*.9,x=((rnd(i+1)*1300+t*20*z+Math.sin(t*.7+i)*30)%1300)-100,y=((rnd(i+2)*2100+t*(70+90*z))%2100)-60;s+=`<circle cx="${x}" cy="${y}" r="${1.4+2.4*z}" fill="#fff" opacity="${.35+.45*z}"/>`}return s};
V.i=(T,a,b)=>{const t=T-a,k=cl(t/(b-a));let s=GD+bgV('gC')+starsV(50,t,5)+spasky(540,1380,.9,.7)+`<rect x="-100" y="1380" width="1300" height="600" fill="#14121a"/>`;
 for(let i=0;i<22;i++){const x=80+rnd(i)*920,y=1560+rnd(i+3)*260,sc=.6+rnd(i+5)*.5;s+=`<g transform="translate(${x},${y}) scale(${sc})" fill="#05050a"><circle cx="0" cy="-70" r="16"/><path d="M-20,-52 L20,-52 L26,30 L-26,30Z"/></g>`}
 s+=snow(t);
 return camV({z:1.02+.06*k,x:0,y:-40*k,r:0},s)+tx(540,420,'NO SHOTS FIRED',100,'#fff',P(T,50.29,.4),6)};
V.j=(T,a,b)=>{const t=T-a,k=cl(t/(b-a));let s=GD+bgV('gC')+gl2(540,980,760,.55,'rg')+`<rect x="-100" y="1240" width="1300" height="700" fill="#0b0b10"/>`+briefcase(540,1020,1.1,T);
 const rem=Math.max(0,72*3600*(1-eo((T-55.4)/3.4))),hh=String(Math.floor(rem/3600)).padStart(2,'0'),mm=String(Math.floor(rem%3600/60)).padStart(2,'0'),sec=String(Math.floor(rem%60)).padStart(2,'0');
 return camV({z:1.05+.2*k,x:0,y:-30*k,r:0},s)+`<text x="540" y="1700" font-size="150" text-anchor="middle" fill="#ff3b2a" opacity="${P(T,54.9,.4)}" style="font-family:monospace;font-weight:900">${hh}:${mm}:${sec}</text>`+tx(540,1780,'THE LAST 72 HOURS',44,'#fff',P(T,56.0,.5),10)+tx(540,330,'WHY DID IT GO WRONG?',70,'#fff',P(T,51.5,.6),6)};
V.k=(T,a,b)=>{const t=T-a,e=P(T,a+.1,.6);let s=GD+bgV('gB')+gl2(540,900,700,.35*e,'rg')+rays(540,-100,12,2300,t,2,.22);
 return camV({z:1+.03*cl(t/(b-a)),x:0,y:0,r:0},s)+tx(540,640,'THE FULL STORY',66,'#fff',P(T,a+.1,.6),6)+tx(540,730,'IN THE LONG VIDEO',58,'#ffd98a',P(T,a+.3,.6),6)+`<image href="logo.png" x="410" y="900" width="260" height="260" opacity="${e}"/>`+tx(540,1300,'LORE DROPPING',60,'#fff',e,10)};
const SB=[[0,'a'],[6.82,'b'],[14.2,'c'],[19.53,'d'],[29.69,'e'],[38.25,'f'],[41.28,'g'],[45.46,'h'],[49.17,'i'],[51.28,'j'],[58.96,'k']];

const SBT=SB.map(([a,n],k)=>({a,b:k+1<SB.length?SB[k+1][0]:DUR,n,f:V[n]}));
function renderAt(t){let k=SBT.findIndex(x=>t<x.b);if(k<0)k=SBT.length-1;const S=SBT[k];let s=S.f(t,S.a,S.b);
 if(k>0&&t-S.a<.45){const P_=SBT[k-1];s=`<g>${P_.f(t,P_.a,P_.b)}</g><g opacity="${sm((t-S.a)/.45)}">${s}</g>`}
 s=DEFS+s+`<rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" filter="url(#grain)"/>`;
 const fd=t<.35?1-t/.35:(t>DUR-.6?cl((t-(DUR-.6))/.6):0);if(fd>0)s+=`<rect width="${W}" height="${H}" fill="#000" opacity="${fd}"/>`;
 document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;return true}
