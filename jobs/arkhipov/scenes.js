const WJ=[[0, "27", 0.17], [0, "October", 0.67], [0, "1962", 1.01], [0, "समंदर", 1.96], [0, "के", 2.325], [0, "नीचे", 2.69], [0, "एक", 2.99], [0, "Soviet", 3.15], [0, "submarine", 3.48], [0, "फँसी", 4.07], [0, "थी", 4.21], [0, "और", 4.45], [0, "ऊपर", 4.59], [0, "से", 5.0], [0, "US", 5.25], [0, "Navy", 5.4], [0, "के", 5.63], [0, "जहाज़", 6.0600000000000005], [0, "depth", 6.55], [0, "charges", 6.7], [0, "गिरा", 6.82], [0, "रहे", 7.3500000000000005], [0, "थे", 7.51], [1, "अंदर", 7.66], [1, "गर्मी", 8.07], [1, "और", 8.28], [1, "घुटन", 8.59], [1, "थी", 8.950000000000001], [1, "और", 9.13], [1, "Moscow", 9.32], [1, "से", 9.565000000000001], [1, "कोई", 9.81], [1, "contact", 10.14], [1, "नहीं", 10.41], [1, "था", 10.645], [1, "Captain", 10.88], [1, "को", 11.015], [1, "लगा", 11.15], [1, "कि", 11.540000000000001], [1, "जंग", 11.77], [1, "शुरू", 12.08], [1, "हो", 12.35], [1, "चुकी", 12.46], [1, "है", 12.665000000000001], [2, "उसके", 12.870000000000001], [2, "पास", 13.61], [2, "एक", 13.76], [2, "nuclear", 13.89], [2, "torpedo", 14.200000000000001], [2, "था", 14.530000000000001], [2, "और", 14.73], [2, "उसने", 15.0], [2, "कहा", 15.48], [2, "इसे", 15.82], [2, "अभी", 16.02], [2, "चलाओ", 16.580000000000002], [2, "पर", 16.830000000000002], [2, "उसके", 17.12], [2, "लिए", 17.400000000000002], [2, "3", 17.89], [2, "officers", 18.19], [2, "की", 18.35], [2, "सहमति", 18.51], [2, "चाहिए", 19.0], [2, "थी", 19.38], [3, "2", 19.53], [3, "ने", 19.64], [3, "हाँ", 19.71], [3, "कर", 19.78], [3, "दी", 19.97], [3, "3rd", 20.16], [3, "आदमी", 20.330000000000002], [3, "का", 20.79], [3, "नाम", 20.98], [3, "था", 21.14], [3, "Vasili", 21.38], [3, "Arkhipov", 21.93], [3, "उसने", 22.47], [3, "साफ़", 23.05], [3, "मना", 23.34], [3, "कर", 23.67], [3, "दिया", 23.92], [4, "वो", 24.07], [4, "नहीं", 24.26], [4, "माना", 24.8], [4, "और", 24.97], [4, "आख़िरकार", 25.23], [4, "submarine", 25.98], [4, "ऊपर", 26.54], [4, "आई", 26.94], [4, "और", 27.27], [4, "जंग", 27.44], [4, "टल", 27.91], [4, "गई", 28.34], [5, "अगर", 28.560000000000002], [5, "उस", 28.94], [5, "दिन", 29.41], [5, "वो", 29.59], [5, "हाँ", 29.85], [5, "बोल", 30.04], [5, "देता", 30.19], [5, "तो", 30.435000000000002], [5, "शायद", 30.68], [5, "हम", 30.98], [5, "आज", 31.54], [5, "ये", 31.75], [5, "video", 31.88], [5, "देख", 32.21], [5, "ही", 32.45], [5, "नहीं", 32.59], [5, "रहे", 32.69], [5, "होते", 33.17], [6, "ऐसी", 33.42], [6, "ही", 33.54], [6, "और", 33.87], [6, "कहानियों", 34.12], [6, "के", 34.46], [6, "लिए", 34.86], [6, "Lore", 35.14], [6, "Dropping", 35.31], [6, "को", 35.475], [6, "follow", 35.64], [6, "करो", 35.89]];const SS=[0.17, 7.66, 12.870000000000001, 19.53, 24.07, 28.560000000000002, 33.42];
const W=1080,H=1920,DUR=36.11;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),eo=x=>1-Math.pow(1-cl(x),3),
 rnd=(i)=>{let x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const F="font-family:'DejaVu Sans',Arial,sans-serif;font-weight:800";
const DEFS=`<defs>
<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#127aa3"/><stop offset=".45" stop-color="#07335a"/><stop offset="1" stop-color="#010a16"/></linearGradient>
<linearGradient id="hull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#d3e0ea"/><stop offset=".75" stop-color="#7f97aa"/><stop offset="1" stop-color="#3f566a"/></linearGradient>
<linearGradient id="dome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#bccddb"/><stop offset="1" stop-color="#6b8499"/></linearGradient>
<linearGradient id="shaft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a6e4ff" stop-opacity=".42"/><stop offset="1" stop-color="#a6e4ff" stop-opacity="0"/></linearGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#ffd98a" stop-opacity=".95"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
<radialGradient id="cyan"><stop offset="0" stop-color="#7fe0ff" stop-opacity=".9"/><stop offset="1" stop-color="#7fe0ff" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>
<radialGradient id="flash"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".35" stop-color="#bff0ff" stop-opacity=".7"/><stop offset="1" stop-color="#7fe0ff" stop-opacity="0"/></radialGradient>
<linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3c4" stop-opacity=".55"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient>
<pattern id="weave" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#26303a"/><rect width="7" height="7" fill="#3a4753"/><rect x="7" y="7" width="7" height="7" fill="#3a4753"/></pattern>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .09 0"/></filter>
<filter id="caus" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".008 .02" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .85  0 0 0 0 1  0 0 0 1.6 -.55"/></filter>
<linearGradient id="cylS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".12" stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset=".85" stop-color="#021626" stop-opacity=".45"/><stop offset="1" stop-color="#021626" stop-opacity=".75"/></linearGradient>
<linearGradient id="cylH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#021626" stop-opacity=".5"/><stop offset=".1" stop-color="#021626" stop-opacity="0"/><stop offset=".85" stop-color="#7fe0ff" stop-opacity=".0"/><stop offset="1" stop-color="#021626" stop-opacity=".35"/></linearGradient>
<radialGradient id="metal" cx=".3" cy=".25" r="1"><stop offset="0" stop-color="#e9f2f8"/><stop offset=".5" stop-color="#8aa0b2"/><stop offset="1" stop-color="#2b3d4d"/></radialGradient>
<linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#001018" stop-opacity="0"/><stop offset="1" stop-color="#001018" stop-opacity=".7"/></linearGradient>
<filter id="bloom" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="22"/></filter><filter id="blur1"><feGaussianBlur stdDeviation="1.4"/></filter>
<filter id="surf" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035 .5" numOctaves="3" seed="11" result="n"/><feSpecularLighting in="n" surfaceScale="2.2" specularConstant=".7" specularExponent="22" lighting-color="#cfeeff" result="sp"><feDistantLight azimuth="235" elevation="55"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="spc"/><feComposite in="SourceGraphic" in2="spc" operator="arithmetic" k1="0" k2="1" k3=".55" k4="0"/></filter>
<filter id="metalS" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="2" seed="5" result="n"/><feSpecularLighting in="n" surfaceScale="1.6" specularConstant=".6" specularExponent="18" lighting-color="#ffffff" result="sp"><feDistantLight azimuth="220" elevation="50"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="spc"/><feComposite in="SourceGraphic" in2="spc" operator="arithmetic" k1="0" k2="1" k3=".35" k4="0"/></filter>
<filter id="beamF" x="-10%" y="-30%" width="120%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".006 .02" numOctaves="3" seed="2" result="n"/><feColorMatrix in="n" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 2.2 -.6" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>
<filter id="dof"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="redOnly"><feColorMatrix values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"/></filter><filter id="blueOnly"><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"/></filter><filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter><filter id="blur3"><feGaussianBlur stdDeviation="3"/></filter>
</defs>`;
function bg(t,dark=0,drift=1,seabed=0){let s=`<rect width="${W}" height="${H}" fill="url(#sea)"/>`;
 s+=`<rect width="${W}" height="${H}" filter="url(#caus)" opacity="${.28*(1-dark)}" transform="translate(${Math.sin(t*.3)*40},0)"/>`;
 for(let i=0;i<6;i++){let x=120+i*340+Math.sin(t*.35+i)*70;s+=`<polygon points="${x},-20 ${x+110},-20 ${x+420},${H} ${x-120},${H}" fill="url(#shaft)" opacity="${(.7-dark*.65)*(.55+.45*Math.sin(t*.7+i*2))}"/>`}
 if(seabed){s+=`<path d="M0,${H} L0,900 Q300,840 560,910 T1100,880 T1560,920 T1920,860 L1920,${H}Z" fill="#02070d"/><path d="M0,${H} L0,980 Q500,930 900,990 T1920,950 L1920,${H}Z" fill="#010408"/>`}
 for(let L=0;L<3;L++){let sp=[16,38,85][L]*drift,r=[1.6,2.8,5][L],o=[.35,.55,.8][L];
  for(let i=0;i<40;i++){let x=(rnd(i+L*50)*W+Math.sin(t*.7+i)*16*(L+1)+W)%W,y=((rnd(i*3+L)*H+t*sp)%H);
   s+=`<circle cx="${x}" cy="${H-y}" r="${r*(.6+rnd(i))}" fill="#d8f3ff" opacity="${o*(1-dark*.55)}" ${L==2?'filter="url(#blur3)"':''}/>`}}
 for(let i=0;i<7;i++){let x=(rnd(i+90)*W+t*(8+i*3))%W,y=H-((rnd(i+70)*H+t*(22+i*6))%H);s+=`<circle cx="${x}" cy="${y}" r="${26+rnd(i)*40}" fill="#bfe9ff" opacity="${.07+rnd(i+2)*.07}" filter="url(#dof)"/>`}
 s+=`<rect width="${W}" height="${H}" fill="url(#fog)" opacity="${.5+dark*.4}"/>`;
 return s}
function sub(x,y,sc,rot=0,lit=1,t=0,beam=1){let sp=t*14;return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})">
${beam?`<polygon points="270,-18 1500,-300 1500,300 270,18" fill="url(#beam)" opacity="${.8*lit}" filter="url(#beamF)"/><polygon points="270,-14 900,-120 900,120 270,14" fill="url(#beam)" opacity="${.5*lit}"/>`:''}
<ellipse cx="-20" cy="165" rx="330" ry="26" fill="#000" opacity=".22" filter="url(#blur8)"/>
<g transform="translate(-300,0)"><rect x="-70" y="-14" width="70" height="28" rx="8" fill="#22384a"/><g transform="translate(-76,0)"><ellipse cx="0" cy="0" rx="9" ry="${60+Math.sin(sp)*8}" fill="#9fd4ec" opacity=".7"/><ellipse cx="0" cy="0" rx="4" ry="52" fill="#2d4f66"/></g></g>
<rect x="-300" y="-98" width="525" height="196" rx="24" fill="url(#hull)" filter="url(#metalS)"/>
<path d="M225,-98 A98,98 0 0 1 225,98 Z" fill="url(#dome)"/>
<rect x="-300" y="-98" width="525" height="196" rx="24" fill="url(#cylS)"/><rect x="-300" y="-98" width="525" height="196" rx="24" fill="url(#cylH)"/>
<path d="M225,-98 A98,98 0 0 1 225,98 Z" fill="url(#cylS)"/><ellipse cx="175" cy="-50" rx="60" ry="14" fill="#fff" opacity=".55" transform="rotate(-14 175 -50)"/>
${Array.from({length:44},(_,i)=>`<circle cx="${-290+(i%22)*24+((i>21)?0:0)}" cy="${i<22?-84:84}" r="2.4" fill="#5c7488" opacity=".75"/>`).join('')}${[0,1,2,3,4,5,6].map(i=>`<path d="M${-250+i*70+rnd(i)*20},${-60+rnd(i+4)*100} l${14+rnd(i)*26},${-4+rnd(i+2)*8}" stroke="#fff" stroke-width="1.4" opacity=".35"/>`).join('')}${[-230,-110,10,130].map(x=>`<rect x="${x}" y="-98" width="6" height="196" fill="#0b2233" opacity=".18"/>`).join('')}
<rect x="-296" y="-92" width="515" height="22" rx="11" fill="#fff" opacity=".85"/>
<rect x="-300" y="52" width="525" height="46" rx="20" fill="#28445a" opacity=".35"/>
<path d="M-300,-12 H225" stroke="#3b6a8a" stroke-width="3" opacity=".6"/>
<rect x="-215" y="98" width="370" height="24" rx="8" fill="#23384a"/><rect x="-170" y="122" width="280" height="14" rx="6" fill="#d6401f"/>
<rect x="-300" y="-72" width="22" height="144" rx="8" fill="#365269"/>
<path d="M-190,-98 v-26 h70 v26" fill="#bfd0dc" stroke="#7e97aa" stroke-width="4"/><circle cx="-155" cy="-124" r="9" fill="#d6401f"/>
<rect x="-110" y="-62" width="150" height="26" rx="6" fill="#d6401f"/><rect x="-96" y="-58" width="120" height="7" rx="3" fill="#fff" opacity=".55"/>
<circle cx="105" cy="-4" r="50" fill="#0b2233" stroke="#f1f7fb" stroke-width="10"/><circle cx="105" cy="-4" r="34" fill="#2ab4e6" opacity="${.55+.4*lit}"/><ellipse cx="92" cy="-16" rx="12" ry="7" fill="#fff" opacity=".7"/>
<circle cx="262" cy="0" r="36" fill="#0b2233" stroke="#f1f7fb" stroke-width="8"/><circle cx="262" cy="0" r="22" fill="#fff6d0" opacity="${lit}"/>
<circle cx="262" cy="0" r="${200+Math.sin(t*3)*8}" fill="url(#glow)" opacity="${.6*lit}"/><circle cx="105" cy="-4" r="70" fill="#2ab4e6" opacity="${.35*lit}" filter="url(#bloom)"/><circle cx="262" cy="0" r="40" fill="#fff6d0" opacity="${.9*lit}" filter="url(#blur3)"/>
<path d="M-296,-92 A24,24 0 0 1 -276,-98" stroke="#fff" stroke-width="6" fill="none"/></g>`}
function bubbles(t,x,y,n=14){let s='';for(let i=0;i<n;i++){let p=((t*.6+rnd(i))%1),bx=x+Math.sin(p*9+i)*18+i*4,by=y-p*320;s+=`<circle cx="${bx}" cy="${by}" r="${3+rnd(i+9)*6}" fill="none" stroke="#e8f8ff" stroke-width="2" opacity="${1-p}"/>`}return s}
function txt(t,t0,str,x,y,sz,col='#fff',anchor='middle',dur=.5){let a=eo((t-t0)/dur);if(a<=0)return'';
 return `<g opacity="${a}" transform="translate(0,${(1-a)*26})"><text x="${x}" y="${y+5}" font-size="${sz}" text-anchor="${anchor}" fill="#000" opacity=".5" style="${F};letter-spacing:3px" filter="url(#blur3)">${str}</text><text x="${x}" y="${y}" font-size="${sz}" text-anchor="${anchor}" fill="${col}" style="${F};letter-spacing:3px">${str}</text></g>`}
function cam(t,a,b,z0,z1,fx,fy,inner,shake=0){let p=cl((t-a)/(b-a)),z=z0+(z1-z0)*p,sx=Math.sin(t*37)*shake,sy=Math.cos(t*41)*shake;return `<g transform="translate(${fx+sx},${fy+sy}) scale(${z}) translate(${-fx},${-fy})">${inner}</g>`}
function gauge(x,y,r,v,t){let ang=-210+v*240,a=ang*Math.PI/180;let s=`<circle cx="${x}" cy="${y}" r="${r+22}" fill="#0f2a3d" stroke="#355f7c" stroke-width="10"/><circle cx="${x}" cy="${y}" r="${r}" fill="#050f18" stroke="#8fd8ff" stroke-width="5"/><path d="M${x+Math.cos(-.5)*r*.86},${y+Math.sin(-.5)*r*.86} A${r*.86},${r*.86} 0 0 1 ${x+Math.cos(.52)*r*.86},${y+Math.sin(.52)*r*.86}" stroke="#ff5a4a" stroke-width="14" fill="none" opacity=".8"/>`;
 for(let i=0;i<=24;i++){let aa=(-210+i*10)*Math.PI/180,big=i%2==0;s+=`<line x1="${x+Math.cos(aa)*r*(big?.78:.85)}" y1="${y+Math.sin(aa)*r*(big?.78:.85)}" x2="${x+Math.cos(aa)*r*.93}" y2="${y+Math.sin(aa)*r*.93}" stroke="#cfeeff" stroke-width="${big?6:3}"/>`}
 let j=v>.8?Math.sin(t*70)*3:0;
 return s+`<circle cx="${x}" cy="${y}" r="${r*.95}" fill="url(#cyan)" opacity=".18"/><line x1="${x}" y1="${y}" x2="${x+Math.cos(a)*r*.78+j}" y2="${y+Math.sin(a)*r*.78}" stroke="#ffd27a" stroke-width="10" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="16" fill="#ffd27a"/>`}
function ring(x,y,R,th,t,stress,crack=0){let s=`<circle cx="${x}" cy="${y}" r="${R+th/2+8}" fill="#000" opacity=".25" filter="url(#blur8)"/><circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="url(#weave)" stroke-width="${th}"/><circle cx="${x}" cy="${y}" r="${R+th/2}" fill="none" stroke="#9fb3c2" stroke-width="4"/><path d="M${x-R*.8},${y-R*.62} A${R},${R} 0 0 1 ${x+R*.3},${y-R*.96}" stroke="#fff" stroke-width="7" fill="none" opacity=".6" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${R-th/2}" fill="#06141f" stroke="#c9d6df" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${R-th/2}" fill="url(#cyan)" opacity="${.12+.25*stress}"/>`;
 s+=`<circle cx="${x}" cy="${y}" r="${R-th/2-30}" fill="none" stroke="#3b82a8" stroke-width="2" stroke-dasharray="10 14" opacity=".5"/>`;
 for(let i=0;i<32;i++){let a=i/32*Math.PI*2,d=R+th/2+36+(1-stress)*170+Math.sin(t*9+i)*7*stress;
  let x1=x+Math.cos(a)*d,y1=y+Math.sin(a)*d,x2=x+Math.cos(a)*(R+th/2+8),y2=y+Math.sin(a)*(R+th/2+8);
  s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#58cbff" stroke-width="6" stroke-linecap="round" opacity="${.3+.7*stress}"/><polygon points="${x2},${y2} ${x2+Math.cos(a+2.7)*24},${y2+Math.sin(a+2.7)*24} ${x2+Math.cos(a-2.7)*24},${y2+Math.sin(a-2.7)*24}" fill="#58cbff" opacity="${.3+.7*stress}"/>`}
 if(crack>0){let cx=x+R,cy=y-10;s+=`<circle cx="${cx}" cy="${cy}" r="${40+30*crack+Math.sin(t*20)*4}" fill="url(#glow)" opacity=".75"/><path d="M${cx+14},${cy-6} l-${34*crack},${10*crack} l${14*crack},${30*crack} l-${34*crack},${20*crack} M${cx},${cy} l${10*crack},-${34*crack}" stroke="#ff6a5a" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`}
 return s}
function orb(x,y,r,a,col='#ffd98a'){return `<circle cx="${x}" cy="${y}" r="${r*3.2}" fill="url(#glow)" opacity="${a*.55}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${a}"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.35}" fill="#fff" opacity="${a*.8}"/>`}
function fish(x,y,sc,t,dir=1,col='#7fb6cf'){let w=Math.sin(t*9+x)*8;return `<g transform="translate(${x},${y}) scale(${sc*dir},${sc})"><path d="M-40,0 Q-5,-26 40,0 Q-5,26 -40,0Z" fill="${col}"/><path d="M-40,0 L-64,${-18+w} L-64,${18+w}Z" fill="${col}" opacity=".85"/><path d="M-5,-18 Q10,-34 22,-12Z" fill="#a8d6ea" opacity=".8"/><ellipse cx="14" cy="-4" rx="5" ry="5" fill="#04121c"/><path d="M-30,-6 Q0,-20 34,-4" stroke="#fff" opacity=".35" stroke-width="3" fill="none"/></g>`}
function school(t,x0,y0,n,dir=1,sc=.5){let s='';for(let i=0;i<n;i++){let px=x0+((t*70*dir+i*rnd(i)*160+i*90)%2400)*dir-(dir<0?0:0),yy=y0+Math.sin(t*1.3+i)*30+i*22%140;s+=fish(((px%2300)+2300)%2300-200,yy,sc*(.7+rnd(i+5)*.6),t+i,dir)}return s}
const DEF2=`<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02050f"/><stop offset=".6" stop-color="#0b1f3a"/><stop offset="1" stop-color="#27506f"/></linearGradient>
<linearGradient id="seaW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b6a8c"/><stop offset=".18" stop-color="#0a3a5c"/><stop offset=".6" stop-color="#03182b"/><stop offset="1" stop-color="#000509"/></linearGradient>
<linearGradient id="sovH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fa39c"/><stop offset=".3" stop-color="#55696a"/><stop offset=".7" stop-color="#1f2d33"/><stop offset="1" stop-color="#091014"/></linearGradient>
<linearGradient id="redBG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a0709"/><stop offset=".6" stop-color="#1c0305"/><stop offset="1" stop-color="#080001"/></linearGradient>
<radialGradient id="redGl"><stop offset="0" stop-color="#ff5a3a" stop-opacity=".95"/><stop offset="1" stop-color="#ff2a10" stop-opacity="0"/></radialGradient>
<radialGradient id="sunG"><stop offset="0" stop-color="#fff6cf"/><stop offset=".25" stop-color="#ffd37a" stop-opacity=".9"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
<linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c3d6e"/><stop offset=".55" stop-color="#e8885a"/><stop offset="1" stop-color="#ffd58a"/></linearGradient>
<linearGradient id="torp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d2c4"/><stop offset=".35" stop-color="#8d8a80"/><stop offset=".75" stop-color="#3b3d3c"/><stop offset="1" stop-color="#0f1111"/></linearGradient>
<linearGradient id="beamV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f6ff" stop-opacity=".5"/><stop offset="1" stop-color="#e6f6ff" stop-opacity="0"/></linearGradient>
<radialGradient id="earth" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#17406f"/><stop offset=".6" stop-color="#071b36"/><stop offset="1" stop-color="#01060e"/></radialGradient>
<radialGradient id="atmo" cx=".5" cy=".5" r=".5"><stop offset=".86" stop-color="#4fb8ff" stop-opacity="0"/><stop offset=".95" stop-color="#4fb8ff" stop-opacity=".55"/><stop offset="1" stop-color="#4fb8ff" stop-opacity="0"/></radialGradient>
<filter id="blur5"><feGaussianBlur stdDeviation="5"/></filter><filter id="blur14"><feGaussianBlur stdDeviation="14"/></filter>
</defs>`;
const sm=x=>{x=cl(x);return x*x*(3-2*x)};
const wt=(s,k)=>{let w=WJ.find(x=>x[0]==s&&x[1].includes(k));if(!w){console.log('MISSING',s,k);return 0}return w[2]-SS[s]};
const CUTS=SS.concat([DUR]);
function K(t,t0,str,y,sz,col='#ffd98a',t1=99,x=540){let a=eo((t-t0)/.2)*(1-cl((t-t1)/.3));if(a<=0.01)return'';let sc=1+.6*(1-eo((t-t0)/.25))+Math.sin(cl((t-t0)/.35)*3.14)*.05;
 return `<g opacity="${a}" transform="translate(${x},${y}) scale(${sc})"><text y="10" font-size="${sz}" text-anchor="middle" fill="#000" opacity=".6" filter="url(#blur3)" style="${F};letter-spacing:3px">${str}</text><text font-size="${sz}" text-anchor="middle" fill="${col}" stroke="#05091c" stroke-width="${sz/14}" paint-order="stroke" style="${F};letter-spacing:3px">${str}</text></g>`}
function waterline(y,t,col='#9fdcff',amp=10){let p=`M-300,${y}`;for(let x=-300;x<=1400;x+=50)p+=` L${x},${y+Math.sin(x*.012+t*1.6)*amp+Math.sin(x*.031+t*2.3)*amp*.5}`;
 return `<path d="${p} L1400,${y+80} L-300,${y+80}Z" fill="${col}" opacity=".18"/><path d="${p}" fill="none" stroke="${col}" stroke-width="4" opacity=".7"/>`}
function destroyer(x,y,sc,t,lit=1){let r=Math.cos(t*2)*.4;return `<g transform="translate(${x},${y}) scale(${sc})">
<g transform="rotate(${Math.sin(t*.8)*.8})"><polygon points="-430,-34 410,-34 470,-70 380,44 -340,44" fill="#16202a"/><polygon points="-430,-34 410,-34 470,-70 -430,-70" fill="#232f3b"/>
<rect x="-170" y="-150" width="330" height="82" fill="#1d2935"/><rect x="-80" y="-210" width="150" height="62" fill="#26323f"/><rect x="70" y="-190" width="62" height="124" fill="#111a22"/><rect x="-250" y="-100" width="70" height="34" fill="#1d2935"/>
<line x1="-5" y1="-210" x2="-5" y2="-340" stroke="#0e161d" stroke-width="7"/><ellipse cx="-5" cy="-330" rx="${70*Math.abs(Math.cos(t*1.8))+6}" ry="9" fill="#2c3b49"/>
<circle cx="300" cy="-84" r="34" fill="#202c38"/><rect x="300" y="-96" width="130" height="14" fill="#202c38"/>
${[...Array(9)].map((_,i)=>`<rect x="${-150+i*38}" y="-125" width="16" height="12" fill="#ffd98a" opacity="${.5*lit+.3*Math.sin(t*3+i)}"/>`).join('')}
<polyline points="-430,-70 470,-70" stroke="#7fa6c0" stroke-width="3" opacity=".55" fill="none"/><polyline points="-170,-150 160,-150 160,-68" stroke="#7fa6c0" stroke-width="3" opacity=".4" fill="none"/></g>
</g>`}
function sov(x,y,sc,rot=0,t=0,alarm=0){let sp=t*14;return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})">
<ellipse cx="0" cy="140" rx="420" ry="26" fill="#000" opacity=".25" filter="url(#blur8)"/>
<g transform="translate(-455,0)"><polygon points="0,-8 -60,-70 -40,-4 -60,70 0,8" fill="#16242a"/><ellipse cx="-30" cy="0" rx="9" ry="${58+Math.sin(sp)*9}" fill="#9fd4e8" opacity=".35"/></g>
<path d="M-440,0 Q-420,-64 -250,-70 L300,-70 Q430,-56 475,0 Q430,46 300,56 L-250,62 Q-420,56 -440,0Z" fill="url(#sovH)" filter="url(#metalS)"/>
<path d="M-420,-30 Q-400,-62 -250,-66 L300,-66 Q420,-54 460,-8" fill="none" stroke="#cfe6ee" stroke-width="3" opacity=".5"/>
<path d="M-300,22 L360,22" stroke="#0a1216" stroke-width="3" opacity=".6"/>
<path d="M-90,-68 L-60,-148 Q-55,-160 -40,-160 L90,-160 Q108,-160 114,-146 L150,-68Z" fill="url(#sovH)" stroke="#9db6bd" stroke-width="2" stroke-opacity=".5"/>
<rect x="-45" y="-150" width="120" height="22" fill="#0b1418" opacity=".6"/>
<line x1="20" y1="-160" x2="20" y2="-230" stroke="#2a3a40" stroke-width="7"/><line x1="52" y1="-160" x2="52" y2="-205" stroke="#2a3a40" stroke-width="6"/>
<g transform="translate(15,-108)"><circle r="17" fill="#8e1313"/><polygon points="0,-12 3,-3 12,-3 5,3 7,12 0,6 -7,12 -5,3 -12,-3 -3,-3" fill="#ffd45a"/></g>
<circle cx="-200" cy="-8" r="16" fill="#ff5a3a" opacity="${.35+.5*alarm*(Math.sin(t*8)>0?1:.2)}"/><circle cx="-200" cy="-8" r="60" fill="url(#redGl)" opacity="${.5*alarm*(Math.sin(t*8)>0?1:.2)}"/>
</g>`}
function dcharge(x,y,sc,rot,t){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})"><rect x="-40" y="-52" width="80" height="104" rx="18" fill="#47525c"/><rect x="-40" y="-52" width="80" height="104" rx="18" fill="url(#cylH)"/><rect x="-40" y="-22" width="80" height="12" fill="#1a2128"/><rect x="-40" y="14" width="80" height="12" fill="#1a2128"/><rect x="-14" y="-66" width="28" height="18" rx="5" fill="#2c353d"/><rect x="-36" y="-48" width="14" height="96" rx="7" fill="#fff" opacity=".18"/></g>`}
function blast(x,y,p,sc=1){if(p<=0||p>=1)return'';let a=1-p;let s=`<circle cx="${x}" cy="${y}" r="${(120+380*p)*sc}" fill="url(#flash)" opacity="${a*.45}"/>`;
 for(let k=0;k<3;k++){let q=cl(p*1.25-k*.12);if(q>0&&q<1)s+=`<circle cx="${x}" cy="${y}" r="${q*(420+k*180)*sc}" fill="none" stroke="#dff6ff" stroke-width="${16*(1-q)+2}" opacity="${(1-q)*.8}"/>`}
 for(let i=0;i<18;i++){let an=rnd(i)*6.28,d=p*(200+rnd(i+4)*300)*sc;s+=`<circle cx="${x+Math.cos(an)*d}" cy="${y+Math.sin(an)*d*.8-p*80}" r="${(6+rnd(i+8)*14)*(1-p*.5)}" fill="#e8fbff" opacity="${a*.8}"/>`}return s}
function trefoil(x,y,r,col='#ffd45a',bgc='#111',a=1){let s=`<g transform="translate(${x},${y})" opacity="${a}"><circle r="${r}" fill="${bgc}" stroke="${col}" stroke-width="${r*.08}"/>`;
 for(let i=0;i<3;i++){let a0=(i*120-90-30)*Math.PI/180,a1=(i*120-90+30)*Math.PI/180,R=r*.84,q=r*.22;s+=`<path d="M${Math.cos(a0)*q},${Math.sin(a0)*q} L${Math.cos(a0)*R},${Math.sin(a0)*R} A${R},${R} 0 0 1 ${Math.cos(a1)*R},${Math.sin(a1)*R} L${Math.cos(a1)*q},${Math.sin(a1)*q}Z" fill="${col}"/>`}
 return s+`<circle r="${r*.14}" fill="${col}"/></g>`}
function torpedo(x,y,sc,rot,t,glow=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})">
<ellipse cx="0" cy="190" rx="700" ry="30" fill="#000" opacity=".35" filter="url(#blur14)"/>
<path d="M-720,-90 L420,-90 Q640,-80 760,0 Q640,80 420,90 L-720,90Z" fill="url(#torp)" filter="url(#metalS)"/>
<path d="M-720,-90 L420,-90 Q640,-80 760,0 Q640,80 420,90 L-720,90Z" fill="url(#cylS)"/>
<rect x="-20" y="-90" width="40" height="180" fill="#111" opacity=".55"/><rect x="200" y="-90" width="26" height="180" fill="#9c1b1b"/><rect x="-460" y="-90" width="26" height="180" fill="#111" opacity=".5"/>
<polygon points="-720,-90 -820,-210 -690,-90" fill="#2a2e2e"/><polygon points="-720,90 -820,210 -690,90" fill="#2a2e2e"/>
${trefoil(330,0,64,'#ffd45a','#161616')}
<circle cx="330" cy="0" r="${160+Math.sin(t*6)*14}" fill="url(#redGl)" opacity="${glow*.8}"/>
<path d="M-700,-70 L400,-70" stroke="#fff" stroke-width="5" opacity=".35"/></g>`}
function officer(x,y,sc,o={}){let {skin='#d9a27f',mood='calm',sweat=0,t=0,tint=0,beard=0,cap='#16222f',dim=1,blur=0,tilt=0}=o;
 let brow=mood=='angry'?[-14,14]:mood=='yes'?[-4,6]:mood=='no'?[-6,10]:[0,0];
 let mouth=mood=='angry'?'M-24,60 Q0,46 24,60':mood=='no'?'M-26,58 L26,58':mood=='yes'?'M-22,54 Q0,66 22,54':'M-22,58 L22,58';
 return `<g transform="translate(${x},${y}) rotate(${tilt}) scale(${sc})" opacity="${dim}" ${blur?`filter="url(#blur${blur>6?'14':'5'})"`:''}>
<ellipse cx="0" cy="330" rx="230" ry="26" fill="#000" opacity=".3"/>
<path d="M-200,300 Q-205,150 -80,126 L80,126 Q205,150 200,300Z" fill="#1c2a3a"/><path d="M-200,300 Q-205,150 -80,126 L-40,126 L-70,300Z" fill="#fff" opacity=".07"/>
<polygon points="-70,126 0,200 70,126 40,126 0,160 -40,126" fill="#e8eef2"/><polygon points="-8,170 8,170 12,290 -12,290" fill="#0d1620"/>
<g fill="#ffd45a"><rect x="-150" y="190" width="42" height="9"/><rect x="-150" y="206" width="42" height="9"/><rect x="108" y="190" width="42" height="9"/><rect x="108" y="206" width="42" height="9"/></g>
<rect x="-30" y="84" width="60" height="50" fill="${skin}"/><rect x="-30" y="84" width="60" height="50" fill="#000" opacity=".25"/>
<ellipse cx="-80" cy="10" rx="16" ry="26" fill="${skin}"/><ellipse cx="80" cy="10" rx="16" ry="26" fill="${skin}"/>
<ellipse cx="0" cy="8" rx="78" ry="98" fill="${skin}"/><ellipse cx="0" cy="8" rx="78" ry="98" fill="url(#cylH)" opacity=".5"/>
${beard?`<path d="M-76,20 Q-70,110 0,112 Q70,110 76,20 Q50,70 0,72 Q-50,70 -76,20Z" fill="#3b2f2a" opacity=".92"/>`:''}
<path d="M-96,-46 Q0,-130 96,-46 L100,-30 Q0,-70 -100,-30Z" fill="${cap}"/><path d="M-84,-42 Q0,-118 84,-42 L84,-26 Q0,-60 -84,-26Z" fill="#26364a"/>
<path d="M-102,-34 Q0,-62 102,-34 L110,-14 Q0,-48 -110,-14Z" fill="#05090e"/><circle cx="0" cy="-60" r="16" fill="#ffd45a"/><polygon points="0,-72 4,-62 15,-62 6,-55 9,-44 0,-51 -9,-44 -6,-55 -15,-62 -4,-62" fill="#a41212"/>
<g transform="translate(0,-2)"><ellipse cx="-34" cy="14" rx="15" ry="9" fill="#fff"/><ellipse cx="34" cy="14" rx="15" ry="9" fill="#fff"/><circle cx="${-34+Math.sin(t*1.3)*3}" cy="14" r="6" fill="#1a1010"/><circle cx="${34+Math.sin(t*1.3)*3}" cy="14" r="6" fill="#1a1010"/>
<line x1="-52" y1="${-4+brow[0]}" x2="-16" y2="${-4+brow[1]}" stroke="#2a1a14" stroke-width="9" stroke-linecap="round"/><line x1="52" y1="${-4+brow[0]}" x2="16" y2="${-4+brow[1]}" stroke="#2a1a14" stroke-width="9" stroke-linecap="round"/></g>
<path d="M0,20 L-8,48 L8,48" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="5"/>
${beard?'':`<path d="${mouth}" fill="none" stroke="#5a2a22" stroke-width="7" stroke-linecap="round"/>`}
${[...Array(Math.round(sweat*5))].map((_,i)=>{let p=((t*.9+rnd(i))%1);return `<ellipse cx="${-60+i*30}" cy="${-20+p*120}" rx="5" ry="9" fill="#e9fbff" opacity="${.85*(1-p)}"/>`}).join('')}
${tint?`<rect x="-210" y="-140" width="420" height="480" fill="#ff2a10" opacity="${tint}" style="mix-blend-mode:multiply"/>`:''}
</g>`}
function globe(x,y,r,rot,off,t){let s=`<circle cx="${x}" cy="${y}" r="${r*1.12}" fill="#4fb8ff" opacity=".12" filter="url(#blur14)"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#earth)"/>`;
 const CT=[[-95,40],[-75,-10],[5,50],[30,10],[78,22],[110,32],[135,36],[-45,-18],[20,-30]];
 for(let i=0;i<520;i++){let c=CT[i%CT.length];let lonD=(c[0]+(rnd(i)-.5)*34+(rnd(i+7)-.5)*14),latD=(c[1]+(rnd(i+500)-.5)*26);let lon=lonD*Math.PI/180+rot,lat=latD*Math.PI/180;
  let cx0=Math.cos(lat)*Math.sin(lon),cz=Math.cos(lat)*Math.cos(lon);if(cz<=.05)continue;
  let px=x+cx0*r,py=y-Math.sin(lat)*r;let thr=rnd(i+77);if(off>thr)continue;let fl=.65+.35*Math.sin(t*5+i);let rr=(2+rnd(i+3)*4.5)*(r/430);
  s+=`<circle cx="${px}" cy="${py}" r="${rr*3.2}" fill="#ffb84a" opacity="${.22*fl*cz}"/><circle cx="${px}" cy="${py}" r="${rr}" fill="#fff1c4" opacity="${cz}"/>`}
 return s+`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#atmo)" transform="translate(${x},${y}) scale(1.14) translate(${-x},${-y})"/>`}
const SC=[];
const LYR=(c,k,inner)=>`<g transform="translate(${-c.x*k},${-c.y*k})">${inner}</g>`;
const CAMW=(c,inner)=>`<g transform="translate(540,960) scale(${c.z}) rotate(${c.r}) translate(-540,-960)">${inner}</g>`;
const snow=(t,n,k,o=.5)=>{let s='';for(let i=0;i<n;i++){let x=(rnd(i)*1500-200+Math.sin(t*.5+i)*20),y=((rnd(i+40)*4000+t*(20+rnd(i)*30))%4000)-300;s+=`<circle cx="${x}" cy="${y}" r="${1.5+rnd(i+9)*3.5}" fill="#cfeeff" opacity="${o*(.4+rnd(i+3)*.6)}"/>`}return s};
// S0 hook: ships -> tilt down -> sub, depth charges
SC.push(t=>{const c={x:Math.sin(t*.6)*16,y:sm(t/6.3)*1000,z:1.04+.08*sm(t/7),r:Math.sin(t*.7)*.9+(t>6.3?Math.sin(t*50)*.9*Math.exp(-(t-6.3)*1.2):0)};
 const tdc=wt(0,'US'),tex=wt(0,'depth');let sh=0;
 let far=`<rect x="-300" y="-500" width="1700" height="1400" fill="url(#sky)"/>`+[...Array(40)].map((_,i)=>`<circle cx="${rnd(i)*1500-200}" cy="${rnd(i+3)*700-300}" r="${1+rnd(i+6)*2}" fill="#fff" opacity="${.3+.5*rnd(i+8)}"/>`).join('')+`<circle cx="860" cy="170" r="70" fill="#f3f1dc"/><circle cx="860" cy="170" r="200" fill="url(#sunG)" opacity=".25"/>`;
 let mid=`<rect x="-300" y="820" width="1700" height="2900" fill="url(#seaW)"/>`;
 for(let i=0;i<6;i++){let x=100+i*180+Math.sin(t*.4+i)*50;mid+=`<polygon points="${x},820 ${x+90},820 ${x+300},2800 ${x-140},2800" fill="url(#shaft)" opacity="${.45*(.5+.5*Math.sin(t*.8+i))}"/>`}
 mid+=`<rect x="-300" y="820" width="1700" height="520" filter="url(#caus)" opacity=".22"/>`;
 let sw=Math.sin(t*1.1)*.5;
 let ship2=`<g opacity=".8">`+destroyer(930,800,.62,t+3,.6)+`</g>`+waterline(822,t*.8,'#7fb8d8',5);
 let ship=`<polygon points="${470+60*1.4},${800-330*1.4} ${470+60*1.4-120+sw*380},${1500} ${470+60*1.4+260+sw*380},${1500}" fill="url(#beamV)" opacity=".5"/>`+destroyer(470,800,1.4,t,1)+waterline(812,t,'#bfe6ff',9);
 let sub=sov(540,2280+Math.sin(t*1.3)*10,1.12,-3+Math.sin(t*.9)*2+(t>6.3?Math.sin(t*20)*3*Math.exp(-(t-6.3)):0),t,t>tex-1?1:0);
 let dc='';for(let i=0;i<4;i++){let t0=tdc-.2+i*.12,p=cl((t-t0)/1.5);if(p>0&&p<1){let x=200+i*190;dc+=dcharge(x,830+p*p*1420,1.1,Math.sin(t*3+i)*12,t)+`<circle cx="${x}" cy="${830+p*p*1420-80}" r="10" fill="#e8fbff" opacity=".6"/>`}}
 let bl='';[[tex,300,2150,1],[tex+.25,700,2200,1.2],[tex+.5,250,2420,1],[tex+.75,820,2320,1.4]].forEach(([t0,x,y,sc])=>{bl+=blast(x,y,(t-t0)/.9,sc*.6)});
 [[3.6,700,1100],[4.3,150,1400]].forEach(([t0,x,y])=>{bl+=`<g opacity=".5" filter="url(#blur5)">${blast(x,y,(t-t0)/.9,.6)}</g>`});
 let near=snow(t,50,1.6,.5)+`<ellipse cx="540" cy="2900" rx="900" ry="300" fill="#000" opacity=".5" filter="url(#blur14)"/>`;
 let s=CAMW(c,LYR(c,.3,far)+LYR(c,1,mid)+LYR(c,.85,ship2)+LYR(c,1,ship)+LYR(c,1,sub+dc+bl)+LYR(c,1.6,near));
 s+=K(t,0.05,'27 OCT 1962',420,124,'#ffd98a',2.4);
 let fl=t>tex?Math.exp(-(t-tex)*5)*.5:0;if(fl>.02)s+=`<rect width="${W}" height="${H}" fill="#fff" opacity="${fl}"/>`;
 return s});
// S1 inside the sub: captain, no contact, war
SC.push(t=>{const sh=Math.sin(t*31)*4+Math.sin(t*17)*3,c={x:Math.sin(t*.8)*30,y:Math.cos(t*.6)*20,z:1.05+.14*sm(t/5.2),r:Math.sin(t*.5)*2.2};
 let far=`<rect x="-300" y="-300" width="1700" height="2500" fill="url(#redBG)"/>`;
 for(let i=0;i<8;i++){far+=`<rect x="-300" y="${150+i*240}" width="1700" height="64" fill="#4a1417" opacity=".55"/><rect x="-300" y="${150+i*240}" width="1700" height="64" fill="url(#cylS)" opacity=".5"/>`}
 for(let i=0;i<6;i++)far+=`<rect x="${-100+i*260}" y="-300" width="36" height="2500" fill="#3a0f12" opacity=".6"/>`;
 let mid='';for(let i=0;i<3;i++){let x=170+i*370,y=420+(i%2)*700;mid+=`<g transform="translate(${x},${y})"><circle r="120" fill="#12080a" stroke="#6a2a22" stroke-width="10"/><circle r="100" fill="#2a1512"/>${[...Array(9)].map((_,k)=>`<line x1="${Math.cos(k*.7)*80}" y1="${Math.sin(k*.7)*80}" x2="${Math.cos(k*.7)*92}" y2="${Math.sin(k*.7)*92}" stroke="#ffb09a" stroke-width="4"/>`).join('')}<line x1="0" y1="0" x2="${Math.cos(-2+rnd(i)*3+Math.sin(t*20+i)*.12)*78}" y2="${Math.sin(-2+rnd(i)*3+Math.sin(t*20+i)*.12)*78}" stroke="#ff5a3a" stroke-width="7" stroke-linecap="round"/></g>`}
 mid+=`<g transform="translate(900,1250) rotate(${t*14})"><circle r="110" fill="none" stroke="#7a2a24" stroke-width="16"/>${[0,1,2,3].map(k=>`<line x1="-110" y1="0" x2="110" y2="0" stroke="#7a2a24" stroke-width="14" transform="rotate(${k*45})"/>`).join('')}</g>`;
 let bulb=`<g transform="translate(${100+Math.sin(t*1.3)*40},0)"><line x1="0" y1="-300" x2="0" y2="140" stroke="#222" stroke-width="6"/><circle cy="170" r="260" fill="url(#redGl)" opacity="${.5+.25*Math.sin(t*9)}"/><circle cy="170" r="30" fill="#ffd0b0"/></g>`;
 let cap=officer(540,1240,2.1,{skin:'#c99472',mood:t>wt(1,'जंग')?'angry':'calm',sweat:1,t,tint:.28});
 let near=`<rect x="-300" y="1650" width="1700" height="140" fill="#1a0507"/><rect x="-300" y="1650" width="1700" height="140" fill="url(#cylS)" opacity=".6"/>`+[...Array(10)].map((_,i)=>{let p=((t*.7+rnd(i))%1);return `<ellipse cx="${rnd(i+2)*1100-20}" cy="${-100+p*2100}" rx="5" ry="9" fill="#ffd0c0" opacity=".5"/>`}).join('')+`<ellipse cx="540" cy="1000" rx="700" ry="1100" fill="none" stroke="#000" stroke-width="320" opacity=".35" filter="url(#blur14)"/>`;
 let s=CAMW(c,LYR(c,.3,far)+LYR(c,.7,mid)+LYR(c,.5,bulb)+LYR(c,1,cap)+LYR(c,1.7,near));
 s+=`<rect width="${W}" height="${H}" fill="#ff1a10" opacity="${.07+.07*Math.sin(t*8)}"/>`;
 let tm=wt(1,'Moscow'),tc=wt(1,'contact');
 s+=K(t,tm,'MOSCOW',330,120,'#ffffff',tc+.2);
 if(t>=tc){let b=Math.sin(t*10)>-.3?1:.3;s+=`<g opacity="${b}">`+K(t,tc,'NO CONTACT',330,100,'#ff5a4a')+`</g>`}
 s+=K(t,wt(1,'जंग'),'WAR?',1620,200,'#ff4030');
 return s+`<rect x="0" y="0" width="${W}" height="${H}" fill="#fff" opacity="${t<.1?.4:0}"/>`});
// S2 nuclear torpedo
SC.push(t=>{const tc=wt(2,'चलाओ'),t3=wt(2,'3'),c={x:sm(t/3.5)*-180+(t>tc?Math.sin(t*45)*8*Math.exp(-(t-tc)*3):0),y:Math.sin(t*.5)*14,z:1.0+.22*sm(t/4),r:-5+sm(t/5)*3};
 let far=`<rect x="-300" y="-300" width="1700" height="2500" fill="url(#redBG)"/>`+[...Array(5)].map((_,i)=>`<rect x="-300" y="${100+i*400}" width="1700" height="30" fill="#4a1417" opacity=".5"/>`).join('');
 let mid='';for(let i=0;i<4;i++)mid+=`<g transform="translate(${60+i*330},${300+(i%2)*1000})" opacity=".7"><rect x="-80" y="-130" width="160" height="260" rx="14" fill="#1b0a0c" stroke="#5a2a24" stroke-width="6"/><circle cy="-50" r="36" fill="#ff3a2a" opacity="${.3+.4*Math.abs(Math.sin(t*3+i))}"/></g>`;
 let tp=torpedo(300+Math.max(0,t-t3+.1)*2400,980,1.0,-8,t,t>wt(2,'nuclear')?1:0);
 let rack=`<rect x="-300" y="1380" width="1700" height="110" fill="#1d0a0b"/><rect x="-300" y="1380" width="1700" height="110" fill="url(#cylS)" opacity=".5"/>`;
 let near=`<rect x="-300" y="1700" width="1700" height="400" fill="#0a0203"/><rect x="-300" y="-100" width="1700" height="120" fill="#0a0203" opacity=".7"/>`;
 let s=CAMW(c,LYR(c,.3,far)+LYR(c,.7,mid)+LYR(c,1,rack)+LYR(c,1.25,tp)+LYR(c,1.8,near));
 if(t<t3)s+=K(t,wt(2,'nuclear'),'NUCLEAR',380,120,'#ffd45a',t3-.1)+K(t,wt(2,'torpedo'),'TORPEDO',520,110,'#fff',t3-.1);
 if(t>=tc&&t<t3){let f=Math.exp(-(t-tc)*3);s+=`<rect width="${W}" height="${H}" fill="#ff2010" opacity="${.35*f+.08}"/>`+K(t,tc,'FIRE!',1560,230,'#ff3a28',t3-.1)}
 if(t>=t3){let a=eo((t-t3)/.35);s+=`<rect width="${W}" height="${H}" fill="#050202" opacity="${a*.82}"/>`;
  s+=`<g opacity="${a}" transform="translate(540,560) scale(${1+.5*(1-a)})"><text font-size="560" text-anchor="middle" fill="#ffd98a" stroke="#05091c" stroke-width="20" paint-order="stroke" style="${F}" y="190">3</text></g>`;
  let to=t3+.1;for(let i=0;i<3;i++){let q=eo((t-to-i*.12)/.4);if(t>=to)s+=officer(190+i*350,1420+(1-q)*600,1.0,{skin:['#d3a07c','#c99472','#dba988'][i],mood:'angry',t:t+i,tint:.25,cap:'#16222f'})}
  s+=K(t,wt(2,'officers'),'OFFICERS',900,100,'#fff')}
 return s});
// S3 the vote: 2 yes, 1 no
SC.push(t=>{const ta=wt(3,'Vasili'),tn=wt(3,'मना'),p=sm((t-ta+.4)/1.0),c={x:0,y:0,z:1+.12*p+.04*sm(t/3),r:Math.sin(t*.4)*1.2+(t>tn?Math.sin(t*60)*1.4*Math.exp(-(t-tn)*4):0)};
 let far=`<rect x="-300" y="-300" width="1700" height="2500" fill="url(#redBG)"/>`+[...Array(6)].map((_,i)=>`<rect x="${-100+i*260}" y="-300" width="30" height="2500" fill="#3a0f12" opacity=".5"/>`).join('')+`<circle cx="540" cy="900" r="700" fill="url(#redGl)" opacity="${.25+.2*p}"/>`;
 let ofs='';[[0,200,'#d3a07c',.1],[1,880,'#dba988',.3]].forEach(([i,x,sk,tk])=>{let bl=p*10;ofs+=officer(x,1180+30*p,1.15-.15*p,{skin:sk,mood:t>tk?'yes':'angry',t:t+i,tint:.28,dim:1-.55*p,blur:p>.3?5:0});
   if(t>=tk){let q=eo((t-tk)/.25);ofs+=`<g opacity="${(1-.6*p)*q}" transform="translate(${x},${560-20*(1-q)}) scale(${.7+.3*q})"><circle r="92" fill="#12a35a" stroke="#fff" stroke-width="10"/><polyline points="-44,4 -12,38 48,-34" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/></g>`}});
 let mid=officer(540,1180+20*p,1.15+.55*p,{skin:'#d9aa86',mood:t>tn-.5?'no':'calm',t,tint:.15,beard:0,tilt:t>tn?Math.sin(t*40)*2*Math.exp(-(t-tn)*5):0});
 let near=`<rect x="-300" y="1780" width="1700" height="400" fill="#0a0203"/><ellipse cx="540" cy="1000" rx="760" ry="1100" fill="none" stroke="#000" stroke-width="320" opacity="${.35+.25*p}" filter="url(#blur14)"/>`;
 let s=CAMW(c,LYR(c,.3,far)+LYR(c,1,ofs)+LYR(c,1.1,mid)+LYR(c,1.7,near));
 if(t>=ta){let a=eo((t-wt(3,'Arkhipov'))/.3);if(a>0)s+=`<g opacity="${a}" transform="translate(540,1700)"><rect x="-290" y="-70" width="580" height="120" rx="18" fill="#071a3a" stroke="#ffd98a" stroke-width="6"/><text y="30" font-size="76" text-anchor="middle" fill="#ffd98a" style="${F};letter-spacing:4px">ARKHIPOV</text></g>`}
 if(t>=tn){let a=eo((t-tn)/.15),sc=1+.9*(1-a);s+=`<rect width="${W}" height="${H}" fill="#ff1a10" opacity="${.3*Math.exp(-(t-tn)*4)}"/><g opacity="${a}" transform="translate(540,470) rotate(-8) scale(${sc})"><rect x="-230" y="-150" width="460" height="260" rx="14" fill="none" stroke="#ff3a2a" stroke-width="22"/><text y="70" font-size="240" text-anchor="middle" fill="#ff3a2a" stroke="#fff" stroke-width="6" paint-order="stroke" style="${F}">NO</text></g>`}
 return s});
// S4 surfacing, war averted
SC.push(t=>{const ts=wt(4,'ऊपर'),tw=wt(4,'टल'),p=sm(t/3.9),c={x:Math.sin(t*.8)*10,y:(1-p)*1500,z:1.02+.06*sm(t/4.5),r:Math.sin(t*.9)*.8};
 const dawn=sm((t-ts+.5)/2.5);
 let far=`<rect x="-300" y="-1300" width="1700" height="2100" fill="url(#dawn)"/><circle cx="540" cy="760" r="${260+dawn*120}" fill="url(#sunG)" opacity="${.3+.7*dawn}"/><circle cx="540" cy="${780-dawn*140}" r="80" fill="#fff6cf" opacity="${dawn}"/>`;
 let mid=`<rect x="-300" y="800" width="1700" height="3300" fill="url(#seaW)"/><rect x="-300" y="800" width="1700" height="3300" fill="#ffb26a" opacity="${.12*dawn}"/>`+[...Array(7)].map((_,i)=>`<polygon points="${60+i*160},800 ${150+i*160},800 ${290+i*160+Math.sin(t+i)*40},2800 ${-120+i*160},2800" fill="url(#shaft)" opacity="${.5*(.5+.5*Math.sin(t*.9+i))}"/>`).join('');
 let sy=2180-sm(t/3.8)*1370;let sub=sov(540,sy,1.15,-2+Math.sin(t*1.4)*1.5,t,0)+bubbles(t,300,sy+60,10)+bubbles(t+.4,820,sy+40,8);
 let wl=waterline(805,t,'#ffe2b0',8);
 let near=snow(t,40,1.6,.5)+`<ellipse cx="540" cy="3400" rx="900" ry="300" fill="#000" opacity=".5" filter="url(#blur14)"/>`;
 let s=CAMW(c,LYR(c,.3,far)+LYR(c,1,mid)+LYR(c,1,sub)+LYR(c,1,wl)+LYR(c,1.6,near));
 if(t>=tw)s+=`<rect width="${W}" height="${H}" fill="#fff4cf" opacity="${.5*Math.exp(-(t-tw)*3)}"/>`+K(t,tw,'NO WAR',300,200,'#ffe9a0');
 return s});
// S5 what if
SC.push(t=>{const tn=wt(5,'नहीं'),off=cl((t-tn+.1)/1.8);const c={x:0,y:0,z:1.0+.22*sm(t/4.8),r:0};
 let far=`<rect x="-300" y="-300" width="1700" height="2500" fill="#01040a"/>`+[...Array(70)].map((_,i)=>`<circle cx="${rnd(i)*1400-160}" cy="${rnd(i+3)*2300-150}" r="${.8+rnd(i+6)*1.8}" fill="#fff" opacity="${(.2+.6*rnd(i+8))*(.6+.4*Math.sin(t*2+i))}"/>`).join('');
 let gl=globe(540,1000,440,t*.1+.2,off,t);
 let s=CAMW(c,LYR(c,.3,far)+LYR(c,1,gl));
 s+=`<rect width="${W}" height="${H}" fill="#000" opacity="${.5*off}"/>`;
 s+=K(t,0.0,'WHAT IF',330,150,'#ffffff',wt(5,'हाँ')+.5);
 s+=K(t,wt(5,'हाँ'),'HE SAID YES?',1620,115,'#ff6a5a',tn-.1);
 if(t>=tn)s+=K(t,tn,'NO US.',1580,180,'#ffffff');
 return s});
// S6 CTA
SC.push(t=>{let s=bg(t,.35,1,0)+sov(540,1800,.9,-2,t,0).replace('<g transform','<g opacity=".45" transform')+snow(t,40,1,.6);let tl=wt(6,'Lore'),tf=wt(6,'follow'),a=eo((t-tl)/.4);
 s+=`<circle cx="540" cy="780" r="${420+Math.sin(t*4)*20}" fill="url(#glow)" opacity=".35"/><g transform="translate(540,780) scale(${1.05+.05*Math.sin(t*3)})"><image href="logo_big.png" x="-300" y="-300" width="600" height="600"/></g>`;
 s+=`<g transform="translate(540,1130) scale(${.9+.1*a})" opacity="${a}"><text y="0" font-size="86" text-anchor="middle" fill="#fff" style="${F};letter-spacing:6px">LORE DROPPING</text></g>`;
 s+=K(t,wt(6,'कहानियों'),'MORE STORIES',1330,96,'#fff',tf);if(t>=tf)s+=K(t,tf,'FOLLOW',1330,150,'#ffd98a')+`<g transform="translate(540,1590) rotate(${Math.sin(t*14)*10})"><path d="M-90,60 Q-90,-20 -60,-60 Q-40,-110 0,-110 Q40,-110 60,-60 Q90,-20 90,60Z" fill="#ffd45a"/><rect x="-110" y="60" width="220" height="24" rx="12" fill="#f0b83a"/><circle cy="108" r="22" fill="#ffd45a"/></g>`;
 return s});
function renderAt(t0){let t=t0,i=0;while(i<SC.length-1&&t>=CUTS[i+1])i++;let lt=t-CUTS[i];
 let sc=SC[i](lt);let punch=1+.08*Math.exp(-lt*10)*(i>0?1:0);
 sc=`<g transform="translate(540,960) scale(${punch}) translate(-540,-960)">${sc}</g>`;
 let s=DEFS+DEF2+sc+`<g style="mix-blend-mode:screen" opacity=".3" filter="url(#bloom)">${sc}</g><rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" filter="url(#grain)"/>`;
 let fl=i>0?Math.exp(-lt*14)*.4:0;if(fl>.02)s+=`<rect width="${W}" height="${H}" fill="#fff" opacity="${fl}"/>`;
 s+=`<image href="logo.png" x="40" y="60" width="150" height="150"/>`;
 let fade=t>DUR-.5?cl((t-(DUR-.5))/.5):0;if(t<.2)fade=1-t/.2;if(fade>0)s+=`<rect width="${W}" height="${H}" fill="#000" opacity="${fade}"/>`;
 document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;return true}
