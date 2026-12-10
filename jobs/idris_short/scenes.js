const W=1080,H=1920,DUR=72.99;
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

const ST=[0.21, 5.03, 7.43, 10.65, 15.26, 23.62, 27.91, 36.43, 40.17, 46.25, 49.18, 49.63, 51.71, 66.22, 66.9];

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
const V={};
const vbg=(t,tod,o={})=>{const[id,sun,m1,m2,gr]=TOD[tod];let s=bgV(id)+(tod==='night'?starsV(120,t,o.seed||3):'');
 const sx=o.sx??540,sy=o.sy??900;s+=glow(sx,sy,420,.85)+`<circle cx="${sx}" cy="${sy}" r="${tod==='night'?70:86}" fill="${sun}"/>`+rays(sx,sy+10,12,2300,t,2.4,tod==='night'?.2:.42);
 for(let i=0;i<5;i++)s+=pcloud(((i*380+t*(12+i*4))%1700)-300,300+i*110+(i%2)*60,1.2+i*.2,tod==='night'?'#3a4a8a':'#fff0d8',tod==='night'?.24:.5);
 s+=mount(1280,o.mh||380,m1,2,(o.px||0)*.2)+mount(1370,300,m2,5,(o.px||0)*.5)+dune(1460,60,m2,0,2,t,6)+dune(1540,80,gr,300,5,t,12);
 for(let i=0;i<6;i++)s+=tree(40+i*220,1560+(i%2)*14,.6+.1*(i%3),tod==='night'?'#0a1a1a':'#1a2a1a',t,i+(o.seed||0));
 return s+`<rect x="-300" y="1600" width="1700" height="500" fill="${gr}"/>`};
const hz=(c,o)=>`<rect x="-300" y="1100" width="1700" height="700" fill="${c}" opacity="${o}" filter="url(#blur8)"/>`;
const sp=(n,t,col)=>orbs(n,t,60,1000,200,1800,col,1);
V.a=(T,a,b)=>{const t=T-a,p=cl(t/(b-a));let s=vbg(t,'night',{seed:4,sx:800,sy:700,px:t*8})+hz('#16204a',.3)+`<g transform="translate(540,820) scale(${1+.04*Math.sin(t)})">${glow(0,0,260,.7)}${book(0,0,1.35)}</g>`+pr(300,1640,2.6,'stand','#fff')+sp(30,t,'#ffe7a0');
 return camV({z:1.15-.12*p,x:0,y:-40*p,r:-1+2*p},s)+tx(540,420,'ONLY 2 PLACES',74,'#fff',P(T,a+.4,.7),6)+tx(540,520,'IN THE QUR\'AN',60,'#ffe7a0',P(T,a+1.3,.7),6)+tx(540,1760,'PROPHET IDRIS',50,'#fff',P(T,a+2.4,.7),8)};
V.b=(T,a,b)=>{const t=T-a,p=cl(t/(b-a));let s=vbg(t,'dawn',{seed:2,sx:300,sy:1000,px:t*6})+hz('#ffb98a',.2)+`<g transform="translate(560,760) scale(1.7)">${glow(0,0,150,.8)}${book(0,0,1)}</g>`+pr(420,1650,2.6,'stand','#fff')+sp(30,t,'#fff3c8');
 return camV({z:1.12,x:-60+120*p,y:0,r:0},s)+`<g opacity="${P(T,a+.2,.6)}"><rect x="170" y="330" width="740" height="76" rx="38" fill="#000" opacity=".5"/>${tx(540,382,'SURAH MARYAM · 19:56–57',36,'#ffd98a',1,6)}</g>`};
V.c=(T,a,b)=>{const t=T-a,p=cl(t/(b-a));let s=vbg(t,'dawn',{seed:6,sx:540,sy:1050,px:t*8})+hz('#ffb98a',.22)+pr(560,1640,3.1,'stand','#fff')+glow(560,1250,280,.45)+sp(40,t,'#fff3c8');
 return camV({z:1.25-.15*p,x:0,y:-120+100*p,r:0},s)+tx(540,420,'A MAN OF TRUTH',80,'#ffe7a0',P(T,a+.3,.7),8)+tx(540,520,'A PROPHET',60,'#fff',P(T,a+1.4,.7),8)};
V.d=(T,a,b)=>{const t=T-a,r=sm(t/(b-a)),f=P(T,a+1.2,.9);let s=vbg(t,'night',{seed:8,sx:900,sy:500,px:t*4,mh:480})+hz('#16204a',.3)+`<polygon points="400,${1700-r*1500} 680,${1700-r*1500} 960,1700 120,1700" fill="url(#ray)" opacity="${.3+.5*r}"/>`+glow(540,60,520*r+60,r)+`<polygon points="230,1700 440,1360 640,1360 850,1700" fill="#05060f"/>`;
 s+=pr(540,1380-r*1050,2.4-r*1.1,'raise','#fff')+glow(540,1200-r*1050,110,.7)+sp(40,t,'#ffe7a0');
 return camV({z:1.1+.1*r,x:0,y:-120*r,r:0},s)+tx(540,300,'"WE RAISED HIM',64,'#fff',f,6)+tx(540,390,'TO A HIGH STATION"',64,'#ffe7a0',P(T,a+2.1,.8),6)};
V.e=(T,a,b)=>{const t=T-a,p=cl(t/(b-a));let s=vbg(t,'dusk',{seed:10,sx:540,sy:1100,px:t*5})+hz('#8a3a5a',.25);
 [[220,'ISMAIL',2.0,.18],[540,'IDRIS',2.2,.38],[860,'DHUL-KIFL',2.0,.58]].forEach(([x,n,sc,f],i)=>{s+=pr(x,1650,sc,'sit','#fff',i===2?-1:1)+`<g opacity="${P(T,a+f*(b-a),.8)}">${glow(x,1250,100,.6)}${ic('hour',x,1250,.9,'#ffe3a0')}</g>`});
 s+=sp(30,t,'#ffb347');let o=camV({z:1.1,x:-50+100*p,y:0,r:0},s)+`<g opacity="${P(T,a+.2,.6)}"><rect x="130" y="330" width="820" height="76" rx="38" fill="#000" opacity=".5"/>${tx(540,382,'AL-ANBIYA · 21:85–86',36,'#ffd98a',1,6)}</g>`;
 [[220,'ISMAIL',.18],[540,'IDRIS',.38],[860,'DHUL-KIFL',.58]].forEach(([x,n,f])=>{o+=tx(x,1000,n,36,'#ffe7a0',P(T,a+f*(b-a),.7),4)});return o+tx(540,520,'THE PATIENT',68,'#fff',P(T,a+(b-a)*.75,.7),8)};
V.f=(T,a,b)=>{const t=T-a,m=P(T,a,1.5);let s=vbg(t,'day',{seed:12,sx:540,sy:400,px:t*6})+glow(540,500,800,.5*m)+rays(540,0,26,2300,t,3.2,.5*m);
 for(let i=0;i<9;i++)s+=pr(60+i*130,1640+(i%3)*18,1.5+.2*(i%2),i%3?'stand':'walk','#fff',i%4?1:-1);
 for(let i=0;i<60;i++){const ph=((t*.25+i*.0167)%1);s+=`<circle cx="${rnd(i)*1100}" cy="${-50+ph*1900}" r="${2+(i%3)*1.5}" fill="#ffe7a0" opacity="${.9*m*(1-ph*.3)}"/>`}
 let o=camV({z:1.12-.08*cl(t/(b-a)),x:0,y:0,r:0},s)+tx(540,330,'"INTO OUR MERCY"',70,'#fff',P(T,a+.2,.8),6);
 [['TRUTH',.5],['SABR',.65],['MERCY',.8]].forEach(([w,f],i)=>{o+=tx(540,1000+i*110,w,80,'#ffe7a0',P(T,a+f*(b-a),.7),10)});return o};
V.g=(T,a,b)=>{const t=T-a,p=cl(t/(b-a));let s=vbg(t,'night',{seed:14,sx:540,sy:520,px:t*4})+hz('#16204a',.3)+pr(540,1650,2.6,'stand','#fff')+`<g opacity="${P(T,a+.3,.8)}">${glow(540,1000,260,.6)}<text x="540" y="1120" font-size="340" text-anchor="middle" fill="#ffd98a" style="${F};font-weight:700">?</text></g>`+sp(40,t,'#cfe0ff');
 let o=camV({z:1.15-.1*p,x:0,y:0,r:0},s)+tx(540,330,'WHERE IS THAT STATION?',56,'#fff',P(T,a+.3,.8),6);
 if(T>b-1.8)o+=tx(540,430,'SCHOLARS: 2 VIEWS',56,'#ffe7a0',P(T,b-1.7,.7),8);return o};
V.h=(T,a,b)=>{const t=T-a,r=sm(t/(b-a)),g=P(T,a+(b-a)*.6,1.2);let s=bgV('space')+starsV(200,t,6)+glow(540,0,700,.35)+rays(540,-100,14,2300,t,2.4,.22)+pcloud(200,1500-r*80,2.4,'#2a3a7a',.5)+pcloud(900,1650-r*80,2.6,'#2a3a7a',.5);
 s+=gateA(540,760,420,640,g,t)+pr(440,820,1.9,'stand','#fff',1)+pr(660,820,1.9,'stand','#fff',-1)+`<polygon points="440,1900 620,1900 700,${1500-r*400} 540,${1500-r*400}" fill="url(#ray)" opacity=".3"/>`+pr(500,1800-r*560,2.4-r*.6,'stand','#fff')+sp(40,t,'#cfe0ff');
 return camV({z:1.1+.06*r,x:0,y:-80*r,r:0},s)+tx(540,230,'THE NIGHT OF THE MIRAJ',52,'#fff',P(T,a+.3,.7),6)+tx(540,320,'FOURTH HEAVEN',70,'#ffe7a0',P(T,a+(b-a)*.35,.8),8)+tx(540,1860,'A GREETING UNLIKE ADAM\'S',44,'#fff',P(T,a+(b-a)*.78,.8),4)};
V.i=(T,a,b)=>{const t=T-a;let s=bgV('space')+starsV(200,t,9)+glow(540,900,600,.6)+rays(540,900,20,2300,t,3,.4)+pr(300,1700,2.6,'stand','#fff')+pr(780,1700,2.6,'stand','#fff',-1)+`<text x="540" y="1100" font-size="${380+14*Math.sin(t*3)}" text-anchor="middle" fill="#ffe7a0" style="${F};font-weight:700">?</text>`+sp(30,t,'#cfe0ff');
 return camV({z:1+.06*cl(t/(b-a)),x:0,y:0,r:0},s)+tx(540,420,'WHAT DID HE SAY?',72,'#fff',P(T,a+1.2,.7),6)};
V.j=(T,a,b)=>{const t=T-a,e=P(T,a+.8,.8);let s=bgV('space')+starsV(120,t,17)+glow(540,900,600,.5*e)+rosette(540,900,420,t*3,.2)+rays(540,-100,12,2300,t,2,.3);
 return camV({z:1+.05*cl(t/(b-a)),x:0,y:0,r:0},s)+tx(540,640,'PROPHET IDRIS (AS)',64,'#ffe7a0',P(T,a+.2,.8),8)+tx(540,740,'THE FULL STORY',54,'#fff',P(T,a+.5,.8),6)+tx(540,810,'IN THE LONG VIDEO',54,'#fff',P(T,a+.8,.8),6)+`<image href="logo.png" x="${540-130}" y="1000" width="260" height="260" opacity="${e}"/>`+tx(540,1360,'LORE DROPPING',60,'#fff',e,10)+tx(540,1430,'THE ISLAMIC CHRONICLES',32,'#ffd98a',e,8)};
const SB=[[0,'a'],[5.03,'b'],[10.65,'c'],[15.26,'d'],[23.62,'e'],[36.43,'f'],[46.25,'g'],[51.71,'h'],[63.6,'i'],[66.9,'j']];
const SBT=SB.map(([a,n],k)=>({a,b:k+1<SB.length?SB[k+1][0]:DUR,n,f:V[n]}));
function renderAt(t){let k=SBT.findIndex(x=>t<x.b);if(k<0)k=SBT.length-1;const S=SBT[k];let s=S.f(t,S.a,S.b);
 if(k>0&&t-S.a<.45){const P_=SBT[k-1];s=`<g>${P_.f(t,P_.a,P_.b)}</g><g opacity="${sm((t-S.a)/.45)}">${s}</g>`}
 s=DEFS+s+`<rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" filter="url(#grain)"/>`;
 const fd=t<.35?1-t/.35:(t>DUR-.6?cl((t-(DUR-.6))/.6):0);if(fd>0)s+=`<rect width="${W}" height="${H}" fill="#000" opacity="${fd}"/>`;
 document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;return true}
