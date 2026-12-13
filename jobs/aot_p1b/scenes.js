const W=1080,H=1920,DUR=65.4;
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
// ===== AoT Part 1 (environment/objects only) =====
const ss=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const GD=`<defs>${ss('sDusk','#2a1c46','#e8803a')}${ss('sNight','#05081a','#1b2a52')}${ss('sDawn','#27345e','#f2b27a')}${ss('sTeal','#031a24','#0f7a86')}${ss('sEmb','#1a0a0c','#a8451e')}${ss('sGrey','#15171c','#5a5e68')}${ss('sGold','#5a3a12','#ffd27a')}<radialGradient id="wg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".95"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient><radialGradient id="tg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9ff5ff" stop-opacity=".95"/><stop offset="1" stop-color="#1fc8e0" stop-opacity="0"/></radialGradient><radialGradient id="rgd" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff3a1a" stop-opacity=".8"/><stop offset="1" stop-color="#ff3a1a" stop-opacity="0"/></radialGradient></defs>`;
const ggl=(x,y,r,o,id='wg')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})" opacity="${o}"/>`;
const hills=(y,col,amp,seed,px=0,sc=1)=>{let d=`M-200,2100 L-200,${y}`;for(let x=-200;x<=1300;x+=30){const xx=x+px;d+=` L${x},${(y-amp*(Math.sin(xx*.005*sc+seed)+.55*Math.sin(xx*.012*sc+seed*2.3)+.25*Math.sin(xx*.03+seed))).toFixed(1)}`}return `<path d="${d} L1300,2100Z" fill="${col}"/>`};
const pines=(y,col,n,seed,px,sc=1,t=0)=>{let s='';for(let i=0;i<n;i++){const xi=rnd(i+seed)*1500-200,x=(((xi-px+200)%1500)+1500)%1500-200,h=(150+rnd(i+seed+9)*170)*sc,w=h*.34,sw=Math.sin(t*1.3+i)*3;s+=`<g fill="${col}" transform="translate(${x},${y})"><polygon points="${-w},0 ${sw},${-h} ${w},0"/><polygon points="${-w*.8},${-h*.35} ${sw},${-h*1.05} ${w*.8},${-h*.35}"/></g>`}return s};
const fig=(x,y,s,o={})=>{const p=o.p||'stand',d=o.d||1,col=o.col||'#07070c',t=o.t||0;let a='',l='';const sh=[0,-105];
 if(p==='run'){const k=Math.sin(t*12);l=`<path d="M0,-48 L${k*26},-4 M0,-48 L${-k*26},-4" />`;a=`<path d="M0,-100 L${-k*30*d},-70 M0,-100 L${k*30*d},-76" />`}
 else if(p==='walk'){const k=Math.sin(t*5);l=`<path d="M0,-48 L${k*14},-2 M0,-48 L${-k*14},-2" />`;a=`<path d="M0,-100 L${-k*10},-62 M0,-100 L${k*10},-62" />`}
 else if(p==='point'){l=`<path d="M0,-48 L-9,0 M0,-48 L9,0" />`;a=`<path d="M0,-100 L${d*66},-122 M0,-100 L${-d*10},-62" />`}
 else if(p==='kneel'){l=`<path d="M0,-30 L${d*26},-2 M0,-30 L${-d*12},-2" />`;a=`<path d="M0,-84 L${d*20},-56 M0,-84 L${-d*10},-54" />`}
 else if(p==='fall'){l=`<path d="M0,-48 L-14,-6 M0,-48 L14,-12" />`;a=`<path d="M0,-100 L-44,-136 M0,-100 L44,-132" />`}
 else {l=`<path d="M0,-48 L-9,0 M0,-48 L9,0" />`;a=`<path d="M0,-100 L-16,-60 M0,-100 L16,-60" />`}
 const bodyY=p==='kneel'?-84:-100;
 return `<g transform="translate(${x},${y}) scale(${s})" fill="${col}" stroke="${col}" stroke-linecap="round" stroke-width="9"><g fill="none">${l}${a}</g><circle cx="0" cy="${bodyY-28}" r="15" stroke="none"/><path d="M-15,${bodyY} L15,${bodyY} L11,${p==='kneel'?-30:-46} L-11,${p==='kneel'?-30:-46}Z" stroke-width="2"/></g>`};
const pig=(x,y,s,d,t)=>{const k=Math.sin(t*14);return `<g transform="translate(${x},${y}) scale(${s*d},${s})"><ellipse cx="0" cy="-34" rx="46" ry="26" fill="#6d4636"/><ellipse cx="46" cy="-38" rx="20" ry="17" fill="#7c5240"/><ellipse cx="62" cy="-34" rx="8" ry="7" fill="#c98a7a"/><polygon points="40,-52 50,-66 54,-50" fill="#5a392c"/><path d="M-44,-40 q-16,-10 -8,-24" stroke="#5a392c" stroke-width="5" fill="none"/><path d="M-28,-14 L${-28+k*14},4 M-12,-14 L${-12-k*14},4 M16,-14 L${16+k*14},4 M32,-14 L${32-k*14},4" stroke="#4a2e24" stroke-width="8" stroke-linecap="round"/></g>`};
const hut=(x,y,s,col,lit,t)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-70" y="-90" width="140" height="90" fill="${col}"/><polygon points="-100,-84 0,-190 100,-84" fill="${col}"/><rect x="-18" y="-60" width="36" height="60" fill="#ffb55a" opacity="${.85*lit}"/>${ggl(0,-30,90,.5*lit)}<circle cx="${20+Math.sin(t)*6}" cy="-210" r="${14+Math.sin(t*2)*3}" fill="#ccc" opacity=".2"/><circle cx="${28+Math.sin(t*.8)*9}" cy="-240" r="20" fill="#ccc" opacity=".12"/></g>`;
const posts=(x0,x1,y,col,h=120,gap=34)=>{let s='';for(let x=x0;x<x1;x+=gap){const hh=h+rnd(x)*30;s+=`<polygon points="${x},${y} ${x},${y-hh+14} ${x+8},${y-hh-8} ${x+16},${y-hh+14} ${x+16},${y}" fill="${col}"/>`}return s};
const torch=(x,y,s,t)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-4" y="-70" width="8" height="70" fill="#1a0f08"/>${ggl(0,-84,70+Math.sin(t*20+x)*10,.9)}<path d="M-12,-72 Q0,${-120+Math.sin(t*18+x)*8} 12,-72 Q0,-60 -12,-72Z" fill="#ffd27a"/></g>`;
const moon=(x,y,r,c='#f4eedd')=>`<circle cx="${x}" cy="${y}" r="${r*2.4}" fill="url(#wg)" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const grass=(y,col,t,seed,n=60,sc=1)=>{let s='';for(let i=0;i<n;i++){const x=rnd(i+seed)*1250-80,h=(70+rnd(i+seed+4)*110)*sc,sw=Math.sin(t*2+i)*14;s+=`<path d="M${x-10},${y} Q${x+sw*.5},${y-h*.6} ${x+sw},${y-h} Q${x+sw*.5+6},${y-h*.5} ${x+10},${y}Z" fill="${col}"/>`}return s};
const dust=(t,n,seed,col='#ffe2b0',sp=1)=>{let s='';for(let i=0;i<n;i++){const x=((rnd(i+seed)*1300+t*30*sp*(.4+rnd(i+1)))%1300)-100,y=((rnd(i+seed+2)*2100-t*(20+50*rnd(i+3))*sp)%2100+2100)%2100-60;s+=`<circle cx="${x}" cy="${y}" r="${1+rnd(i+4)*3}" fill="${col}" opacity="${.2+.5*rnd(i+5)}"/>`}return s};
const WORDS=[[0.24, "एक"], [0.47, "टाइटन"], [0.78, "ने"], [1.09, "दीवार"], [1.56, "तोड़"], [2.29, "दी"], [2.4, "लेकिन"], [2.8, "पहला"], [3.22, "टाइटन"], [3.59, "बना"], [3.68, "कैसे"], [4.42, "दो"], [4.64, "हज़ार"], [5.09, "साल"], [5.35, "पहले"], [6.07, "ईमीर"], [6.57, "नाम"], [6.68, "की"], [6.79, "एक"], [7.17, "लड़की"], [7.4, "किंग"], [7.64, "फ्रिट्ज़"], [7.71, "की"], [7.78, "ग़ुलाम"], [8.95, "थी"], [9.22, "जब"], [9.47, "बाड़े"], [9.73, "से"], [9.98, "सूअर"], [10.8, "भाग"], [10.93, "गए"], [11.26, "सबने"], [11.63, "ईमीर"], [11.94, "की"], [12.25, "तरफ़"], [13.11, "उँगली"], [13.46, "उठा"], [14.29, "दी"], [14.68, "फ्रिट्ज़"], [14.81, "ने"], [15.74, "कहा"], [16.01, "तुम"], [16.22, "आज़ाद"], [16.38, "हो"], [16.54, "फिर"], [16.87, "उसने"], [17.0, "अपने"], [17.34, "शिकारी"], [18.32, "उसके"], [18.84, "पीछे"], [19.22, "छोड़"], [19.39, "दिए"], [19.49, "ज़ख़्मी"], [19.9, "ईमीर"], [20.41, "जंगल"], [20.85, "में"], [21.22, "भागी"], [21.42, "और"], [21.53, "एक"], [21.64, "विशाल"], [22.02, "पेड़"], [22.24, "के"], [22.4, "अंदर"], [23.47, "पानी"], [23.58, "में"], [23.92, "गिर"], [24.15, "गई"], [24.45, "गहराई"], [24.8, "में"], [25.16, "एक"], [25.38, "अजीब"], [25.67, "जीव"], [26.56, "उसकी"], [26.87, "रीढ़"], [27.49, "से"], [27.61, "जुड़"], [27.77, "गया"], [28.44, "और"], [28.88, "वहीं"], [29.01, "पहली"], [29.3, "बार"], [30.0, "एक"], [30.2, "टाइटन"], [30.51, "पैदा"], [31.13, "हुआ"], [31.34, "ईमीर"], [31.52, "के"], [31.7, "पास"], [31.92, "अब"], [32.73, "इतनी"], [33.01, "ताक़त"], [33.3, "थी"], [33.38, "कि"], [33.46, "वो"], [33.67, "फ्रिट्ज़"], [33.85, "से"], [34.03, "बच"], [35.05, "सकती"], [35.95, "थी"], [36.19, "फिर"], [36.26, "भी"], [36.33, "वो"], [36.64, "उसके"], [37.83, "पास"], [37.98, "लौट"], [38.09, "गई"], [38.38, "फ्रिट्ज़"], [38.55, "ने"], [38.72, "उसकी"], [39.14, "ताक़त"], [39.31, "से"], [39.49, "सड़कें"], [39.81, "बनवाईं"], [40.83, "जंग"], [41.0, "जीती"], [41.77, "और"], [42.01, "अपनी"], [42.48, "सल्तनत"], [42.9, "बढ़ा"], [43.28, "दी"], [43.66, "तेरह"], [44.21, "साल"], [44.78, "बाद"], [44.93, "ईमीर"], [45.3, "ने"], [45.42, "फ्रिट्ज़"], [45.54, "की"], [45.72, "जान"], [45.87, "बचाने"], [46.09, "के"], [46.3, "लिए"], [46.43, "एक"], [47.34, "भाला"], [47.47, "अपने"], [47.88, "ऊपर"], [48.02, "ले"], [48.15, "लिया"], [48.92, "उसकी"], [49.3, "मौत"], [49.48, "हो"], [49.59, "गई"], [50.31, "लेकिन"], [50.67, "फ्रिट्ज़"], [50.88, "ने"], [51.34, "उसकी"], [51.73, "तीन"], [51.94, "बेटियों"], [53.04, "मारिया"], [53.22, "रोज़"], [54.44, "और"], [54.59, "शीना"], [54.7, "को"], [55.5, "अपनी"], [55.7, "माँ"], [55.88, "के"], [56.09, "अवशेष"], [56.68, "खाने"], [56.8, "पर"], [57.05, "मजबूर"], [58.21, "किया"], [58.37, "ईमीर"], [58.53, "की"], [58.68, "कहानी"], [59.14, "यहीं"], [59.31, "ख़त्म"], [60.32, "हुई"], [60.57, "टाइटन"], [60.82, "की"], [60.99, "ताक़त"], [61.42, "अब"], [61.59, "अगली"], [61.85, "पीढ़ी"], [62.18, "में"], [62.36, "पहुँच"], [62.46, "चुकी"], [62.71, "थी"]];
const ST=[0.24, 2.4, 4.42, 9.22, 14.68, 16.54, 19.49, 24.45, 28.44, 31.34, 36.19, 38.38, 43.66, 48.92, 50.31, 58.37, 60.57];
const lab=T=>{const txt=T<4.42?'???':(T<43.66?'2,000 YEARS AGO':'13 YEARS LATER');const k=T<4.42?4.42:(T<43.66?4.42:43.66);const o=sm(Math.min((T-k)/.35+(k===4.42&&T<4.42?1:0),1));return `<rect x="0" y="0" width="1080" height="190" fill="#000" opacity=".28"/><text x="540" y="108" font-size="44" text-anchor="middle" fill="#ffe9b8" opacity="${T<.3?T/.3:1}" style="${FS};font-weight:900;letter-spacing:5px;paint-order:stroke;stroke:#000;stroke-width:8px">${txt}</text><rect x="240" y="132" width="600" height="3" fill="#ffd98a" opacity=".6"/>`};
const capZ=T=>{let w=null;for(let i=0;i<WORDS.length;i++){if(WORDS[i][0]<=T&&T<(WORDS[i+1]?Math.min(WORDS[i+1][0],WORDS[i][0]+1.0):WORDS[i][0]+1.0)){w=WORDS[i];break}}if(!w)return'';const k=Math.min(1,(T-w[0])/.1),sc=1.18-.18*eo(k),sz=Math.min(128,980/(w[1].length*.66));return `<g transform="translate(540,1420) scale(${sc})"><text x="0" y="0" font-size="${sz}" text-anchor="middle" fill="#fff" style="font-family:'CapFont','DejaVu Sans',sans-serif;font-weight:900;paint-order:stroke;stroke:#000;stroke-width:${sz*.16}px;stroke-linejoin:round">${w[1]}</text></g>`};
// ===== rigged original characters =====
const CHD={
 girl:{skin:'#c58a5e',hair:'#16101a',dress:'#2d7d76',dress2:'#1f5a56',acc:'#d0463a',style:'pony',h:1,w:1,bare:1},
 king:{skin:'#d6a07a',hair:'#e6e2da',dress:'#6a1a26',dress2:'#4a1019',acc:'#e0b240',style:'king',h:1.22,w:1.45,bare:0},
 d1:{skin:'#dca47e',hair:'#1b1220',dress:'#7b4fb0',dress2:'#573682',acc:'#f2c84a',style:'bun',h:1,w:1,bare:0},
 d2:{skin:'#dca47e',hair:'#2a1810',dress:'#d95a8c',dress2:'#a8406a',acc:'#fff2c0',style:'twin',h:.84,w:.95,bare:0},
 d3:{skin:'#dca47e',hair:'#201418',dress:'#e8b848',dress2:'#b88a2a',acc:'#c8443a',style:'short',h:.64,w:.9,bare:0}};
const limbR=(x,y,a1,l1,a2,l2,w,c1,c2)=>{const r1=a1*Math.PI/180,r2=(a1+a2)*Math.PI/180,x1=x+Math.sin(r1)*l1,y1=y+Math.cos(r1)*l1,x2=x1+Math.sin(r2)*l2,y2=y1+Math.cos(r2)*l2;
 return `<g stroke-linecap="round"><line x1="${x}" y1="${y}" x2="${x1}" y2="${y1}" stroke="${c1}" stroke-width="${w}"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c2||c1}" stroke-width="${w*.86}"/></g><circle cx="${x2}" cy="${y2}" r="${w*.5}" fill="${c2||c1}"/>`};
function chr(k,x,y,s,Pp,t,dir=1){
 const c=CHD[k],p=Object.assign({lean:0,bob:0,aF:[10,12],aB:[-10,12],lF:[4,-8],lB:[-4,-8],head:0,mood:'n',look:0,rot:0,sway:0,tear:0},Pp),Wd=c.w,hy=-140+p.bob;
 const bl=Math.sin(t*1.9+x)>.97?.12:1,sw=p.sway;
 let o=`<g transform="translate(${x},${y}) scale(${s*c.h*dir},${s*c.h}) rotate(${p.rot} 0 -70)">`;
 const legC=c.bare?c.skin:(k==='king'?'#2a1a14':c.dress2),armC=c.bare?c.skin:(k==='king'?c.dress2:c.dress);
 // back leg + back arm
 o+=limbR(-8,hy,p.lB[0],70,p.lB[1],70,19,legC,'#1a1014');
 o+=`<g transform="translate(0,${hy}) rotate(${p.lean})">`;
 // hair back
 const hb=-124;
 if(c.style==='pony')o+=`<path d="M10,${hb-20} Q${44+sw},${hb-10} ${36+sw*1.6},${hb+50+Math.sin(t*6)*8}" stroke="${c.hair}" stroke-width="20" fill="none" stroke-linecap="round"/>`;
 if(c.style==='twin')o+=`<path d="M-28,${hb-4} Q${-44-sw*.4},${hb+36} ${-36+Math.sin(t*5)*6},${hb+70}" stroke="${c.hair}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M28,${hb-4} Q${44+sw*.4},${hb+36} ${36+Math.sin(t*5+1)*6},${hb+70}" stroke="${c.hair}" stroke-width="14" fill="none" stroke-linecap="round"/>`;
 o+=limbR(-14*Wd,-86,p.aB[0],60,p.aB[1],56,15*(k==='king'?1.2:1),armC,c.skin);
 // torso
 o+=`<path d="M${-25*Wd},-88 Q${-30*Wd},-40 ${-21*Wd},0 L${21*Wd},0 Q${30*Wd},-40 ${25*Wd},-88 Q0,-100 ${-25*Wd},-88Z" fill="${c.dress}"/><rect x="${-22*Wd}" y="-12" width="${44*Wd}" height="9" fill="${c.acc}"/>`;
 if(k==='king')o+=`<ellipse cx="0" cy="-90" rx="${34*Wd}" ry="12" fill="#cfc8b8"/><ellipse cx="0" cy="-90" rx="${28*Wd}" ry="8" fill="#a89f8c"/>`;
 // skirt/robe
 const L=k==='king'?118:(k==='girl'?70:76);o+=`<path d="M${-22*Wd},-4 L${22*Wd},-4 L${(44*Wd)+sw},${L} L${-44*Wd+sw*.4},${L}Z" fill="${c.dress2}" transform="translate(0,0)"/>`;
 // neck + head
 o+=`<rect x="-7" y="-102" width="14" height="18" fill="${c.skin}"/>`;
 o+=`<g transform="translate(0,-124) rotate(${p.head})">`;
 o+=`<ellipse cx="0" cy="0" rx="29" ry="33" fill="${c.skin}"/><circle cx="-28" cy="4" r="6" fill="${c.skin}"/><circle cx="28" cy="4" r="6" fill="${c.skin}"/>`;
 // hair front
 if(c.style==='pony')o+=`<path d="M-32,-4 Q-36,-46 0,-48 Q36,-46 32,-4 Q20,-28 2,-26 Q-18,-24 -32,-4Z" fill="${c.hair}"/><path d="M-31,-20 Q0,-30 31,-20" stroke="${c.acc}" stroke-width="6" fill="none"/>`;
 if(c.style==='bun')o+=`<circle cx="0" cy="-52" r="15" fill="${c.hair}"/><path d="M-32,2 Q-36,-46 0,-48 Q36,-46 32,2 Q22,-26 0,-25 Q-22,-26 -32,2Z" fill="${c.hair}"/><circle cx="0" cy="-52" r="5" fill="${c.acc}"/>`;
 if(c.style==='twin')o+=`<path d="M-32,2 Q-36,-46 0,-48 Q36,-46 32,2 Q22,-26 0,-24 Q-22,-26 -32,2Z" fill="${c.hair}"/><circle cx="-30" cy="-6" r="5" fill="${c.acc}"/><circle cx="30" cy="-6" r="5" fill="${c.acc}"/>`;
 if(c.style==='short')o+=`<path d="M-34,16 Q-38,-46 0,-48 Q38,-46 34,16 Q26,-10 20,-24 Q0,-18 -20,-24 Q-26,-10 -34,16Z" fill="${c.hair}"/>`;
 if(c.style==='king')o+=`<path d="M-26,-28 L-26,-40 L-14,-33 L0,-46 L14,-33 L26,-40 L26,-28Z" fill="${c.acc}"/><path d="M-24,-10 Q0,-20 24,-10" stroke="#e6e2da" stroke-width="5" fill="none"/>`;
 // face
 const lk=p.look*3,m=p.mood;
 [-11,11].forEach(ex=>{o+=`<ellipse cx="${ex+lk}" cy="-2" rx="6.5" ry="${7*bl}" fill="#fff"/><circle cx="${ex+lk*1.3}" cy="-1" r="${3.6*bl}" fill="#1a1216"/><circle cx="${ex+lk*1.3+1.2}" cy="-2.4" r="1.1" fill="#fff"/>`});
 const bw=k==='king'?'#e6e2da':'#2a1a16',bsz=k==='king'?4.5:3;
 if(m==='scared')o+=`<path d="M-19,-13 L-6,-19 M6,-19 L19,-13" stroke="${bw}" stroke-width="${bsz}" stroke-linecap="round"/>`;
 else if(m==='sad')o+=`<path d="M-19,-9 L-6,-15 M6,-15 L19,-9" stroke="${bw}" stroke-width="${bsz}" stroke-linecap="round"/>`;
 else if(m==='angry')o+=`<path d="M-19,-16 L-5,-10 M5,-10 L19,-16" stroke="${bw}" stroke-width="${bsz+1}" stroke-linecap="round"/>`;
 else o+=`<path d="M-19,-13 L-5,-14 M5,-14 L19,-13" stroke="${bw}" stroke-width="${bsz}" stroke-linecap="round"/>`;
 if(k==='king')o+=`<path d="M-14,16 Q0,10 14,16 Q0,24 -14,16Z" fill="#e6e2da"/>`;
 const my=k==='king'?22:17;
 if(m==='scared'||m==='shout')o+=`<ellipse cx="0" cy="${my}" rx="${m==='shout'?8:5}" ry="${m==='shout'?9:7}" fill="#5a1f22"/>`;
 else if(m==='sad')o+=`<path d="M-7,${my+3} Q0,${my-3} 7,${my+3}" stroke="#7a3b3b" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
 else if(m==='smile')o+=`<path d="M-8,${my-1} Q0,${my+7} 8,${my-1}" stroke="#7a3b3b" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
 else o+=`<path d="M-6,${my} L6,${my}" stroke="#7a3b3b" stroke-width="2.6" stroke-linecap="round"/>`;
 if(p.tear)o+=`<ellipse cx="${-14+lk}" cy="${8+((t*30)%26)}" rx="2.4" ry="4" fill="#9fd4ff" opacity=".85"/>`;
 o+=`</g>`;
 // front arm
 o+=limbR(14*Wd,-86,p.aF[0],60,p.aF[1],56,15*(k==='king'?1.2:1),armC,c.skin);
 o+=`</g>`;
 o+=limbR(8,hy,p.lF[0],70,p.lF[1],70,19,legC,'#1a1014');
 return o+`</g>`}
const posRun=(t,k=9)=>{const ph=t*k,s=Math.sin(ph);return{lean:14,bob:-Math.abs(Math.cos(ph))*9,lF:[48*s,-14-40*Math.max(0,-s)],lB:[-48*s,-14-40*Math.max(0,s)],aF:[-55*s,80],aB:[55*s,80],mood:'scared',sway:-34,head:-5}};
const posWalk=(t,k=4.5)=>{const ph=t*k,s=Math.sin(ph);return{lean:3,bob:-Math.abs(Math.cos(ph))*3,lF:[24*s,-8-14*Math.max(0,-s)],lB:[-24*s,-8-14*Math.max(0,s)],aF:[-16*s,14],aB:[16*s,14],sway:-6}};
const posIdle=t=>({bob:Math.sin(t*2)*2,aF:[6+Math.sin(t*2)*2,10],aB:[-6,10],head:Math.sin(t*.8)*3,sway:Math.sin(t*1.3)*6});

const V={};
// S1 wall breaks
V.a=(T,a,b)=>{const t=T-a,k=eo((t-1.3)/2.9);let s=GD+bgV('sEmb')+starsV(30,t,2)+ggl(540,640,760,.8,'rgd');
 s+=hills(900,'#2a1210',90,3,t*6,1)+hills(1000,'#1b0b0c',60,5,t*10,1.3);
 // wall
 s+=`<rect x="-200" y="700" width="1500" height="1300" fill="#3b3836"/>`;for(let r=0;r<14;r++){s+=`<rect x="-200" y="${700+r*90}" width="1500" height="4" fill="#1d1b1a"/>`;for(let c=-1;c<8;c++)s+=`<rect x="${c*190+(r%2)*95}" y="${700+r*90}" width="4" height="90" fill="#1d1b1a"/>`}
 s+=`<rect x="-200" y="700" width="1500" height="38" fill="#4d4946"/>`;
 s+=`<path d="M540,700 L520,820 L566,900 L500,1010 L580,1120 L520,1240 L560,1380 L540,1460" stroke="#ff9a3a" stroke-width="14" fill="none"/><path d="M540,700 L520,820 L566,900 L500,1010 L580,1120 L520,1240 L560,1380 L540,1460" stroke="#fff3c0" stroke-width="5" fill="none"/>`;
 for(let i=0;i<14;i++){const x=480+rnd(i)*120,y=((t*(220+rnd(i+1)*260)+rnd(i+2)*900)%1200)+700;s+=`<rect x="${x}" y="${y}" width="${10+rnd(i+3)*22}" height="${8+rnd(i+4)*16}" fill="#2a2725" transform="rotate(${t*90+i*40} ${x} ${y})"/>`}
 s+=dust(t,50,4,'#ffb070');
 s+=`<g opacity="${cl((t-3.0)/.9)}">${ggl(540,1100,1100,1,'tg')}</g>`;
 return camV({z:1+3.4*k,x:0,y:380*k,r:0},s)+`<rect width="1080" height="1920" fill="#7ff2ff" opacity="${cl((t-3.8)/.6)*.9}"/>`};
// S2 village dusk
V.b=(T,a,b)=>{const t=T-a,pan=t*26;let s=GD+bgV('sDusk')+moon(780,420,60,'#ffe8b8')+ggl(540,1000,900,.7);
 s+=hills(1050,'#4a2a48',130,2,pan*.15)+pines(1090,'#2d1a3a',16,3,pan*.3,1.2,t)+hills(1180,'#241530',90,6,pan*.5,1.4);
 s+=posts(-120,1250,1330,'#140a10',150,36);
 for(let i=0;i<4;i++)s+=hut(((i*430+300-pan*.9)%1800+1800)%1800-300,1340,1.15,'#10080f',.9,t);
 // line of workers
 for(let i=0;i<9;i++)s+=fig(1250-((t*70+i*110)%1700),1450,.55,{p:'walk',t:t+i,col:'#07040a'});
 s+=`<rect x="-100" y="1450" width="1300" height="600" fill="#0b0508"/>`;
 s+=hut(-40-pan*1.4+200,1900,2.9,'#050205',1,t);s+=chr('girl',460+pan*.8,1860,1.85,Object.assign(posIdle(t),{mood:T>7.6?'sad':'n',look:Math.sin(t*1.2)}),t,1);
 s+=dust(t,60,6,'#ffd9a0',.6);
 return camV({z:1.08+.1*cl(t/(b-a)),x:-80+pan*.8,y:-50,r:0},s)};
// S3 pigs escape, crowd points
V.c=(T,a,b)=>{const t=T-a,sh=Math.sin(T*47)*4+Math.sin(T*31)*3;let s=GD+bgV('sDusk')+ggl(540,900,800,.5)+hills(1000,'#3b2438',100,4,t*8)+pines(1060,'#26172c',14,8,t*14,1.1,t);
 s+=`<rect x="-100" y="1260" width="1300" height="700" fill="#2a1a16"/>`;
 // crowd
 for(let i=0;i<11;i++){const x=120+i*80+(i%2)*14,pt=T>12.2&&i%2===0&&T>11.6+(i*.05);s+=fig(x,1330+(i%3)*14,.9,{p:pt?'point':'stand',d:-1,t:t+i})}
 s+=chr('girl',900+Math.sin(T*40)*2,1780,1.9,{aF:[55,105],aB:[45,105],mood:'scared',head:-6,lean:-8,bob:Math.sin(T*30)*2,look:-1,lF:[8,-8],lB:[-6,-8]},T,-1);
 // fence broken + pigs
 s+=posts(-100,400,1560,'#1a0e0a',170,40);
 const run=T>10.0;for(let i=0;i<4;i++)s+=pig(((1300+i*160)-(Math.max(0,T-9.9))*520)%1900-200,1620+i*20,1.5-i*.1,-1,t+i);
 for(let i=0;i<8;i++){const q=cl((T-10.0)/1.2),x=300+i*30+q*i*60,y=1500-q*(180-i*30)+q*q*300;s+=`<rect x="${x}" y="${y}" width="16" height="${90}" fill="#2a160e" transform="rotate(${q*(40+i*20)} ${x} ${y})"/>`}
 s+=grass(1960,'#0a0608',t,5,40,1.2)+dust(t,40,2,'#ffd0a0',.8);
 return camV({z:1.05+.12*cl(t/(b-a)),x:sh,y:sh,r:sh*.15},s)};
// S4 gate + hunters
V.d=(T,a,b)=>{const t=T-a,A=T<16.54;let s=GD;
 if(A){const o=eo((T-14.7)/1.1);s+=bgV('sGold')+ggl(540,900,1000,.9)+rays(540,900,16,2200,t,6.2,.25)+`<rect x="-100" y="1380" width="1300" height="700" fill="#1a0e08"/>`+
  `<rect x="0" y="480" width="${380-o*260}" height="900" fill="#2a1708"/><rect x="${700+o*260}" y="480" width="400" height="900" fill="#2a1708"/>`+posts(0,380-o*260,1380,'#120a05',260,50)+posts(700+o*260,1100,1380,'#120a05',260,50)+chr('king',540,1600,1.9,Object.assign(posIdle(t),{aF:[20+(T>15.4?85*sm((T-15.4)/.5):0),(T>15.4?-14:12)],mood:T>16?'angry':'n',head:T>16?-3:0}),T,1)+dust(t,50,8,'#ffe4a0',.5);
  return camV({z:1.0+.25*o,x:0,y:60-60*o,r:0},s)}
 const q=T-16.54;s+=bgV('sNight')+starsV(50,t,6)+moon(200,420,54)+hills(1100,'#0a1020',110,9,t*40)+pines(1180,'#070b16',18,2,q*60,1.4,t);
 for(let i=0;i<8;i++){const x=1250-((q*320+i*140)%1700);s+=torch(x,1500+(i%3)*30,1.4,t+i)+fig(x+30,1500+(i%3)*30,1.1,{p:'run',t:t+i,col:'#04060c'})}
 for(let i=0;i<6;i++){const x=((q*1500+i*400)%2200)-300,y=900+i*120;s+=`<path d="M${x-120},${y} L${x},${y}" stroke="#e8e0c8" stroke-width="4"/><polygon points="${x},${y-6} ${x+18},${y} ${x},${y+6}" fill="#e8e0c8"/>`}
 s+=`<rect x="-100" y="1560" width="1300" height="500" fill="#04060c"/>`+grass(1960,'#030408',t,3,40,1.3)+dust(t,40,3,'#9fb4ff',2);
 return camV({z:1.12,x:-100+q*34,y:0,r:-2+q*.6},s)};
// S5 chase then giant tree fall
V.e=(T,a,b)=>{const t=T-a,P2=T>22.3;let s=GD;
 if(!P2){const px=t*220;s+=bgV('sNight')+starsV(40,t,1)+moon(820,360,50)+hills(1000,'#0b1428',140,1,px*.1)+pines(1180,'#08101e',16,3,px*.3,1.6,t)+pines(1300,'#050a14',14,6,px*.6,2.2,t)+`<rect x="-100" y="1560" width="1300" height="500" fill="#03060c"/>`;
  
  for(let i=0;i<5;i++){const x=(((t*900+i*360)%2000)-700);s+=`<path d="M${x-140},${1450+i*30} L${x},${1450+i*30}" stroke="#e8e0c8" stroke-width="5"/>`}
  for(let i=0;i<5;i++){const x=-80-((t*240+i*210)%1100)*-1;s+=torch(((i*300-t*160)%1800+1800)%1800-300,1580,1.1,t+i)}
  s+=pines(1700,'#010204',10,11,px*1.3,3,t)+grass(1960,'#010103',t,9,40,1.5)+dust(t,40,4,'#a0b0ff',3);s+=chr('girl',560,1700,1.75,posRun(t),t,1);
  return camV({z:1.1,x:0,y:0,r:-1.5+Math.sin(t*3)*.8},s)}
 const q=T-22.3,f=eo(q/2.0);s+=bgV('sNight')+starsV(40,t,1)+hills(1500-f*0,'#08101e',60,2,0);
 s+=`<rect x="120" y="-200" width="840" height="2300" fill="#120c08"/>`+[...Array(14)].map((_,i)=>`<path d="M${150+i*60},-200 Q${150+i*60+Math.sin(i)*20},900 ${150+i*60},2100" stroke="#0a0604" stroke-width="10" fill="none"/>`).join('');
 s+=ggl(540,1100,420+f*80,.55*(.5+f),'tg')+`<ellipse cx="540" cy="1100" rx="${190+f*40}" ry="${240+f*30}" fill="#041a22"/><ellipse cx="540" cy="1100" rx="${150}" ry="${200}" fill="url(#tg)" opacity="${.6+.4*f}"/>`;
 const fy=1000+Math.max(0,q-.9)*320;if(q>.2)s+=chr('girl',540,fy+110,1.0*(1-.25*cl((q-1)/1.2)),{aF:[165,8],aB:[-165,8],lF:[20,-30],lB:[-20,-30],rot:q*150,mood:'scared',head:0},t,1);
 s+=dust(t,50,8,'#8ff',1.5);
 return camV({z:1.15,x:0,y:-140+f*200,r:0},s)};
// S6 underwater, spine of light, eruption
V.f=(T,a,b)=>{const t=T-a;let s=GD+bgV('sTeal')+rays(540,-50,16,2400,t,3.2,.18)+ggl(540,1000,900,.25,'tg');
 for(let i=0;i<34;i++){const x=rnd(i)*1200-60,y=((rnd(i+1)*2200-t*(60+rnd(i+2)*140))%2200+2200)%2200-100;s+=`<circle cx="${x+Math.sin(t*2+i)*14}" cy="${y}" r="${4+rnd(i+3)*14}" fill="none" stroke="#bfffff" stroke-width="2.5" opacity=".55"/>`}
 for(let i=0;i<9;i++)s+=`<path d="M${i*140-40},2100 Q${i*140+Math.sin(t*.8+i)*60},1500 ${i*140-40+Math.sin(t+i)*40},900" stroke="#05222c" stroke-width="${26+rnd(i)*20}" fill="none" opacity=".8"/>`;
 const g1=cl((T-25.4)/1.6),g2=cl((T-26.6)/1.4);
 s+=ggl(540,1100,520*g1,.8*g1,'tg');
 for(let i=0;i<16;i++){const a0=i/16*Math.PI*2,r=(1-g2)*620+40,x=540+Math.cos(a0)*r,y=1100+Math.sin(a0)*r*1.3;s+=`<path d="M${x},${y} Q${(x+540)/2+Math.sin(t*3+i)*30},${(y+1100)/2} 540,1100" stroke="#a8fbff" stroke-width="${3+2*g1}" fill="none" opacity="${g1*.8}"/>`}
 for(let i=0;i<9;i++){const yy=900+i*54*(.4+g2*.6);s+=`<rect x="${540-10*(1+g2)}" y="${yy}" width="${20*(1+g2)}" height="12" rx="5" fill="#eaffff" opacity="${g2*.9}"/>`}
 const B=T>28.44,q=T-28.44;
 if(B){const e=eo(q/.9),r=e*1500;s+=`<circle cx="540" cy="1100" r="${r}" fill="none" stroke="#fff" stroke-width="${40*(1-e)+6}" opacity="${1-e}"/><circle cx="540" cy="1100" r="${r*.6}" fill="none" stroke="#9ff5ff" stroke-width="20" opacity="${(1-e)*.8}"/>`+ggl(540,1100,1400,Math.max(0,1-q/1.4)*.9,'tg')+`<rect width="1080" height="1920" fill="#fff" opacity="${Math.max(0,.9-q*1.6)}"/>`;
  if(q>1){const s2=eo((q-1)/1.6);s+=`<rect x="-100" y="${1400-s2*0}" width="1300" height="700" fill="#07141c"/>`+[...Array(7)].map((_,i)=>`<circle cx="${160+i*140}" cy="${1360-s2*200*(.5+rnd(i))}" r="${70+rnd(i+3)*90}" fill="#cfd8dc" opacity="${.5*s2}"/>`).join('')}}
 return camV({z:1.05+.25*cl(t/(b-a)),x:0,y:-60+Math.sin(t*1.5)*20,r:Math.sin(t)*1.2},s)};
// S7 returns
V.g=(T,a,b)=>{const t=T-a,px=t*14;let s=GD+bgV('sDawn')+ggl(300,980,800,.9)+hills(1000,'#4a3a5a',120,3,px*.2)+pines(1100,'#2a2038',14,5,px*.4,1.3,t)+hills(1200,'#1d1626',100,8,px*.7,1.2);
 for(let i=0;i<5;i++)s+=torch(900+i*60-px*1.2,1220,.8,t+i)+hut(960+i*150-px*1.2,1210,.55,'#120a14',.9,t);
 s+=`<rect x="-100" y="1500" width="1300" height="600" fill="#150d14"/><path d="M-100,1900 Q540,1500 1200,1380" stroke="#2a1c22" stroke-width="90" fill="none"/>`;
 const fx=200+t*54;s+=`<ellipse cx="${fx+170}" cy="1640" rx="220" ry="18" fill="#000" opacity=".4"/>`+chr('girl',fx,1690,1.6,Object.assign(posWalk(t),{mood:T<36.2?'n':'sad',head:3}),t,1);
 s+=grass(1960,'#06030a',t,2,36,1.4)+dust(t,60,7,'#ffd7a0',.8);
 return camV({z:1.1,x:-60+t*8,y:-30+Math.sin(t*.7)*10,r:0},s)};
// S8 roads, war, empire
V.h=(T,a,b)=>{const t=T-a;let s=GD;
 if(T<40.7){const px=t*30;s+=bgV('sDawn')+ggl(800,900,900,.8)+hills(1000,'#5a4a5a',120,2,px*.2)+hills(1180,'#3a2d3a',90,4,px*.5)+`<rect x="-100" y="1380" width="1300" height="700" fill="#2a2020"/>`;
  for(let i=0;i<9;i++){const x=i*170-((px*4)%170);s+=`<rect x="${x}" y="1440" width="160" height="44" fill="#6a5a50" stroke="#2a2020" stroke-width="5"/><rect x="${x+60}" y="1496" width="190" height="44" fill="#5a4a42" stroke="#2a2020" stroke-width="5"/>`}
  s+=`<rect x="300" y="1320" width="380" height="120" fill="#7a6a5e" stroke="#1a1414" stroke-width="6" transform="translate(${Math.sin(t*3)*4},0)"/>`;
  for(let i=0;i<8;i++){const x=40+i*60;s+=fig(x,1330,1.2,{p:'walk',t:t+i*.3,col:'#0a0608'})+`<path d="M${x+10},1250 L${300+Math.sin(t*3)*4},1360" stroke="#2a1a10" stroke-width="5"/>`}
  s+=dust(t,50,5,'#e0c0a0',1.2);return camV({z:1.1+.06*cl(t/2.3),x:px*.6-40,y:-20,r:0},s)}
 if(T<42.3){const q=T-40.7;s+=bgV('sGrey')+ggl(540,800,900,.4)+hills(1000,'#2a2c34',100,6,q*30);
  for(let r=0;r<4;r++)for(let i=0;i<14;i++){const x=i*110-((q*120*(1+r*.2))%110)+r*20,y=1250+r*95;s+=`<rect x="${x}" y="${y-230}" width="6" height="230" fill="#0a0a0e"/><polygon points="${x},${y-230} ${x+60},${y-200} ${x},${y-170}" fill="${r%2?'#a8261e':'#7a1812'}"/><path d="M${x+3},${y-230} l0,-26" stroke="#0a0a0e" stroke-width="4"/>`+fig(x+26,y,.62,{p:'walk',t:t+i,col:'#050508'})}
  s+=dust(t,30,9,'#aaa',1);return camV({z:1.12,x:-50+q*40,y:0,r:-1+q},s)}
 const q=T-42.3,g=eo(q/1.0);s+=bgV('sGold')+`<rect x="60" y="560" width="960" height="880" rx="14" fill="#cdb48a" stroke="#4a3418" stroke-width="12"/>`;
 s+=`<path d="M200,1100 Q180,800 400,720 Q640,640 780,820 Q900,980 760,1180 Q560,1300 340,1260 Q220,1230 200,1100Z" fill="#b69a6e" stroke="#7a5c30" stroke-width="4"/>`;
 s+=`<path d="M200,1100 Q180,800 400,720 Q640,640 780,820 Q900,980 760,1180 Q560,1300 340,1260 Q220,1230 200,1100Z" fill="#b22a1e" opacity=".85" transform="translate(540 1000) scale(${.22+.95*g}) translate(-480 -1000)" />`;
 for(let i=0;i<12;i++)s+=`<circle cx="${rnd(i)*800+140}" cy="${rnd(i+1)*600+640}" r="6" fill="#4a3418"/>`;
 return camV({z:1.0+.08*q,x:0,y:0,r:-2+q*1.2},s)};
// S9 spear then fall
V.i=(T,a,b)=>{const t=T-a,hit=T>47.9;let s=GD+bgV('sGrey')+ggl(540,900,900,.35)+hills(1000,'#2a2e36',100,5,t*8)+`<rect x="-100" y="1360" width="1300" height="700" fill="#1a1c22"/>`;
 s+=`<rect x="760" y="1000" width="260" height="360" fill="#14161c"/>`+chr('king',880,1380,1.25,Object.assign(posIdle(t),{mood:T>47.3?'scared':'n',aF:[T>47.3?100:8,T>47.3?-10:10]}),t,-1);
 const sp=T<47.3?0:cl((T-47.3)/.6),sx=-300+sp*(560-(-300)),sy=900+sp*400;
 if(T>45.3){const k=eo((T-45.3)/2.0);s+=`<g transform="translate(${-300+k*400},${700+k*20}) rotate(14)"><rect x="-200" y="-5" width="400" height="10" fill="#6a4a2a"/><polygon points="200,-12 270,0 200,12" fill="#cfd4dc"/></g>`}
 if(T>47.3)s+=`<g transform="translate(${-300+sp*420},${900+sp*320}) rotate(34)"><rect x="-200" y="-6" width="400" height="12" fill="#6a4a2a"/><polygon points="200,-14 280,0 200,14" fill="#fff"/></g>`;
 {const gx=T<46.6?300:(T<47.3?300+260*eo((T-46.6)/.7):560);const pp=T<46.6?posIdle(t):(T<47.3?posRun(t):(!hit?{aF:[95,0],aB:[-95,0],lean:-6,mood:'shout'}:{aF:[40,20],aB:[-40,20],rot:Math.min(90,(T-47.9)*140),mood:'sad',lean:0}));s+=chr('girl',gx,hit?1560:1500,1.55,pp,t,1)}
 if(T>48.9){const f=cl((T-48.9)/1.4);s+=`<rect width="1080" height="1920" fill="#000" opacity="${.45*f}"/>`}
 s+=dust(t,60,8,'#c8c8c8',.6);
 const up=eo((T-48.9)/1.4);return camV({z:1.2-.15*up,x:0,y:50-250*up,r:0},s)};
// S10 hall, three small figures
V.j=(T,a,b)=>{const t=T-a,k=cl(t/(b-a));let s=GD+bgV('sEmb')+`<rect x="-100" y="1300" width="1300" height="700" fill="#150a0c"/>`;
 for(let i=0;i<7;i++)s+=`<rect x="${i*170-40}" y="200" width="46" height="1120" fill="#1f1114"/>`;
 s+=`<rect x="300" y="1280" width="480" height="30" fill="#2a1a1a"/><rect x="330" y="1310" width="12" height="150" fill="#1a0d0d"/><rect x="740" y="1310" width="12" height="150" fill="#1a0d0d"/>`;
 [[180,1150],[900,1150]].forEach(([x,y],i)=>{s+=torch(x,y,1.8,t+i)});
 s+=ggl(180,1060,420,.5)+ggl(900,1060,420,.5);
 const sx=[420,540,660],nm=['MARIA','ROSE','SINA'],tt=[53.0,53.2,54.6];
 ['d1','d2','d3'].forEach((kk,i)=>{s+=chr(kk,sx[i]+Math.sin(T*35+i)*1.2,1790-i*6,1.5,Object.assign(posIdle(t+i),{mood:'sad',head:7,look:0,tear:T>53.0+i*.7?1:0,aF:[10,16],aB:[-10,16]}),t+i,1)})
 // looming shadow
 const g=eo((T-51.3)/3);s+=`<path d="M0,1920 L${340},${1920-1100*g} L${740},${1920-1100*g} L1080,1920Z" fill="#000" opacity="${.35*g}"/>`;
 const lx=[];let L='';for(let i=0;i<3;i++){const o=P(T,tt[i],.4);if(o>.01)L+=`<text x="${lx[i]}" y="${1555}" font-size="32" text-anchor="middle" fill="#ffd98a" opacity="${o}" style="${FS};font-weight:900;letter-spacing:3px">${nm[i]}</text>`}
 return camV({z:1.04+.25*k,x:0,y:-10-90*k,r:0},s)};
// S11 walking away
V.k=(T,a,b)=>{const t=T-a;let s=GD+bgV('sDawn')+ggl(540,980,900,.9)+hills(1050,'#6a5a6a',100,2,0)+hills(1180,'#3a2e3e',90,4,0)+`<rect x="-100" y="1380" width="1300" height="700" fill="#241a22"/>`;
 ['d1','d2','d3'].forEach((kk,i)=>{s+=chr(kk,470+i*80,1420-t*20+i*10,1.1-.1*t,posWalk(t+i),t+i,1)});
 s+=`<rect x="-100" y="1000" width="1300" height="400" fill="#f7d9b0" opacity=".18"/>`+dust(t,40,3,'#fff',.5);
 return camV({z:1.12-.06*t/2.2,x:0,y:-40,r:0},s)};
// S12 end
V.l=(T,a,b)=>{const t=T-a,e=P(T,a+.2,.6),ee=P(T,a+1.2,.6);let s=GD+bgV('sTeal')+ggl(540,900,900,.45,'tg')+rays(540,-100,12,2300,t,2.2,.2)+dust(t,50,2,'#bfffff',1);
 return camV({z:1+.03*cl(t/(b-a)),x:0,y:0,r:0},s)+tx(540,640,'PART 2',112,'#fff',e,10)+tx(540,740,'COMING NEXT',44,'#9ff5ff',e,10)+`<image href="logo.png" x="410" y="980" width="260" height="260" opacity="${ee}"/>`+tx(540,1360,'LORE DROPPING',60,'#fff',ee,10)};

const ovl=T=>{const fade=(a,b)=>Math.min(sm((T-a)/.3),1-sm((T-b+.3)/.3));let o='';
 const full=(img,a,b,z0,z1,fx0,fy0,fx1,fy1)=>{if(T<a||T>=b)return '';const k=cl((T-a)/(b-a)),e=eo(k),z=z0+(z1-z0)*e,fx=fx0+(fx1-fx0)*e,fy=fy0+(fy1-fy0)*e;return `<g opacity="${fade(a,b)}">${camV({z,x:fx,y:fy,r:0},`<image href="${img}" x="0" y="0" width="1080" height="1920" preserveAspectRatio="none"/>`)}<rect width="1080" height="1920" fill="#2a1408" opacity=".12"/></g>`};
 o+=full('ymir.jpg',6.0,9.22,1.02,1.3,0,0,0,-330);
 o+=full('king.jpg',14.68,16.54,1.02,1.28,0,60,-60,-120);
 o+=full('ymir.jpg',32.2,36.19,1.25,1.0,0,-330,0,0);
 if(T>=53.0&&T<55.4){const P3=[['maria.jpg','MARIA',53.0,200],['rose.jpg','ROSE',53.7,110],['sina.jpg','SINA',54.6,200]];const g=fade(53.0,55.4);o+=`<g opacity="${g}"><rect width="1080" height="1920" fill="#000" opacity=".55"/>`;P3.forEach(([im,nm,t0,x0],i)=>{const e=eo((T-t0)/.5);if(e<=0)return;const x=30+i*350;o+=`<g opacity="${e}" transform="translate(0,${(1-e)*60})"><svg x="${x}" y="330" width="320" height="1100" viewBox="${x0} 0 367 1344" overflow="hidden"><image href="${im}" x="0" y="0" width="756" height="1344"/></svg><rect x="${x}" y="330" width="320" height="1100" fill="none" stroke="#ffd98a" stroke-width="4"/><text x="${x+160}" y="1500" font-size="54" text-anchor="middle" fill="#fff" style="${FS};font-weight:900;letter-spacing:4px;paint-order:stroke;stroke:#000;stroke-width:8px">${nm}</text></g>`});o+='</g>'}
 return o};
const SB=[[0,'a'],[4.42,'b'],[9.22,'c'],[14.68,'d'],[19.49,'e'],[24.45,'f'],[31.34,'g'],[38.38,'h'],[43.66,'i'],[50.31,'j'],[58.37,'k'],[60.57,'l']];
const SBT=SB.map(([a,n],k)=>({a,b:k+1<SB.length?SB[k+1][0]:DUR,n,f:V[n]}));
function renderAt(t){let k=SBT.findIndex(x=>t<x.b);if(k<0)k=SBT.length-1;const S=SBT[k];let s=S.f(t,S.a,S.b);
 if(k>0&&t-S.a<.35){const P_=SBT[k-1];s=`<g>${P_.f(t,P_.a,P_.b)}</g><g opacity="${sm((t-S.a)/.35)}">${s}</g>`}
 s=DEFS+s+`<rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" filter="url(#grain)"/>`;
 if((t<2.4)||(t>=4.42&&t<8.4)||(t>=43.66&&t<48.2)){s+=lab(t)}
 const fd=t<.25?1-t/.25:(t>DUR-.6?cl((t-(DUR-.6))/.6):0);if(fd>0)s+=`<rect width="${W}" height="${H}" fill="#000" opacity="${fd}"/>`;
 document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;return true}
