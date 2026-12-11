
const W=1920,H=1080;
const cap=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=cap(x);return x*x*(3-2*x)};
const rnd=i=>{const n=Math.sin(i*57.198+37.47)*43758.5453;return n-Math.floor(n)};
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const r=(x,y,w,h,c,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${a}/>`;
const p=(d,c,a='')=>`<path d="${d}" fill="${c}" ${a}/>`;
const l=(d,c,w=2,a=1)=>p(d,'none',`stroke="${c}" stroke-width="${w}" opacity="${a}" stroke-linecap="round" stroke-linejoin="round"`);
const el=(x,y,rx,ry,c,a=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${a}"/>`;
const dot=(x,y,z,c,a=1)=>el(x,y,z,z,c,a);
const g=(s,tr='',op=1)=>`<g transform="${tr}" opacity="${op}">${s}</g>`;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const tx=(s,x,y,z,c='#f9edda',a='start',w=700,sp=0,font='DejaVu Sans')=>`<text x="${x}" y="${y}" font-family="${font}" font-size="${z}" font-weight="${w}" letter-spacing="${sp}" fill="${c}" text-anchor="${a}">${esc(s)}</text>`;
const knife='#d9ae70', ice='#90c5cb', white='#f7eee0', red='#eb7a60', gold='#f1c780';
function grad(id,stops,y=1){return `<linearGradient id="${id}" x2="${y?0:1}" y2="${y}">${stops.map(([p,c])=>`<stop offset="${p}" stop-color="${c}"/>`).join('')}</linearGradient>`}
function glow(id,c){return `<radialGradient id="${id}"><stop stop-color="${c}"/><stop offset=".33" stop-color="${c}" stop-opacity=".36"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`}
const defs=`<defs>${grad('ns',[[0,'#101724'],[.61,'#26394a'],[1,'#623c43']])}
 ${grad('ds',[[0,'#453b56'],[.6,'#b77a65'],[1,'#ecbb7e']])}
 ${grad('floor',[[0,'#4d3c39'],[1,'#111824']])}
 ${grad('office',[[0,'#171e2a'],[.7,'#344053'],[1,'#715248']],0)}
 ${grad('wood',[[0,'#8e6450'],[.29,'#503932'],[1,'#261f27']])}
 ${grad('table',[[0,'#6c5143'],[1,'#35282a']])}
 ${grad('paper',[[0,'#fff2ca'],[1,'#cdb182']])}
 ${grad('metal',[[0,'#494f57'],[.38,'#b4b6b6'],[.72,'#575d67'],[1,'#191f2b']])}
 ${grad('suit',[[0,'#383d50'],[1,'#171d2b']])}
 ${grad('red',[[0,'#b44743'],[.6,'#7b282f'],[1,'#421c2a']])}
 ${grad('panel',[[0,'#111b28'],[1,'#233644']],0)}
 ${grad('screen',[[0,'#889eac'],[.57,'#414e67'],[1,'#212743']])}
 ${grad('window',[[0,'#142235'],[1,'#486474']])}
 ${glow('lamp','#ffc784')}${glow('cyan','#92d4d0')}${glow('redlight','#ff6852')}
 <radialGradient id="vignette"><stop offset=".42" stop-color="#08101e" stop-opacity="0"/><stop offset="1" stop-color="#08101e" stop-opacity=".74"/></radialGradient>
 <pattern id="grain" width="104" height="79" patternUnits="userSpaceOnUse">${seq(47,i=>dot(rnd(i)*103,rnd(i+91)*78,.55+rnd(i+900)*.69,i%2?'#f9c99a':'#080812',.1+rnd(i+432)*.13))}</pattern>
 <pattern id="scan" width="6" height="7" patternUnits="userSpaceOnUse"><path d="M0 1h6" opacity=".15" stroke="#101a28"/></pattern>
 </defs>`;
const sceneFill=id=>r(-650,-450,3220,2080,`url(#${id})`);
const cam=(art,{x=0,y=0,z=1.05,rot=0}={})=>g(art,`translate(960 540) rotate(${rot}) scale(${z}) translate(${-960-x} ${-540-y})`);
const useful=(t,n,x,y,w,h,seed)=>seq(n,i=>{
 const q=rnd(i+seed), x1=x+((rnd(i*9+seed)*w+t*(2+q*9))%w), y1=y+rnd(i*7+seed)*h+Math.sin(t*.57+i)*9;
 return dot(x1,y1,.75+q*2.9,'#e9c798',.16+q*.42);
});

function skyline(t,dark,seed) {
 let s=sceneFill(dark?'ns':'ds');
 const mid=Math.sin(t*.38)*24;
 s+=dot(1450+mid,245,460,'url(#lamp)',dark?.23:.59)+dot(1450+mid,245,dark?27:54,dark?'#d7e0d7':'#f4bf7e',.91);
 s+=seq(18,i=>{
   const x=-680+i*222-mid*.44, y=435+rnd(i+seed*2)*161;
   return p(`M${x-200} ${y}q130 -${19+rnd(i)*45} 238 -7q159 -35 333 9q-131 18 -363 15Z`,'#d9b087',`opacity="${dark?.10:.20}"`);
 });
 for(let row=0;row<2;row++){
   s+=seq(27,i=>{
     const h=110+rnd(i+77+seed)*267+(row?40:0), x=-550+i*116-row*mid*.7, y=835+row*88-h,w=87+rnd(12*i+seed)*91;
     return r(x,y,w,h+20,row?'#1a2531':'#2d3946')+
       seq(row?18:7,j=>{
         const x2=x+12+(j%3)*23, y2=y+23+((j/3)|0)*31;
         return r(x2,y2,7+(j%3)*2,13,'#e7b878',`opacity="${dark?.24+rnd(j+i*13+seed)*.67:.22}"`);
       });
   });
 }
 s+=p('M-650 904Q306 827 984 900T2550 886V1490H-650Z','#14202b');
 return s;
}

function kremlin(t,c){
 const dark=c.mode!=='day';
 let s=skyline(t,dark,c.seed);
 const base=917;
 const walls=p('M-210 850H2480V1200H-210Z','#6c3739')+
 seq(23,i=>r(-850+i*155,817,79,45,i%2?'#8e4a43':'#80423b'))+
 l('M-850 879H2540','#c67c65',3,.62);
 s+=walls;
 const tower=(x,y,z,clock)=>g(p('M-94 0H94V-368H-94Z','#8e4b48')+
 p('M-112-365H112L92-407H-92Z','#9b5851')+
 p('M-87-411H87L0-687Z','#344c4b')+
 l('M0-675V-737','#a99e76',4)+p('M0-752l7 16 17 1-13 11 4 18-15-10-15 10 4-18-13-11 17-1Z','#df8062')+
 seq(5,i=>l(`M${-60+i*28} -354V-27`,'#d99479',2,.29))+
 (clock?dot(0,-265,61,'#181e28')+dot(0,-265,52,'#f6d4a0')+dot(0,-265,47,'#403646')+
 seq(12,i=>g(l('M0 -308v8','#f1d6a4',2),`rotate(${i*30} 0 -265)`))+
 l('M0 -265v-34m0 34l26 7','#fbdf9e',4):r(-34,-298,68,161,'#413039','rx="29"')),
 `translate(${x} ${y}) scale(${z})`);
 s+=tower(1288+Math.sin(t*.37)*8,base,1.06,true)+tower(1590,base,.66,false)+tower(217,base,.72,false);
 s+=p('M-400 984 Q225 910 818 970 Q1280 933 2170 959 L2460 1360H-400Z','#59626c')+
 seq(18,i=>l(`M${i*138-257} ${982+rnd(i)*81}l66 -8`,'#c5d1d7',2,.42));
 if(c.prop==='flag') {
   const raised=c.extra==='russia';
   const lower=c.extra==='lower'?Math.min(1.22,(c.angle==='reverse'?.64:.02)+.66*ease(t/6)):
       raised?.86*(1-ease(t/4.9)):0;
   s+=flag(1531,208,1.05,raised?'russia':'ussr',t,lower);
 }
 if(c.prop==='bell') {
   const swing=Math.sin(t*4.9)*5;
   s+=g(p('M-52 31H52Q40 10 35-43Q30-73 0-75Q-30-73-35-43Q-40 10-52 31Z','#b18460')+
       l('M-56 31h112','#e1b587',5)+dot(0,45,10,'#bd956e'),`translate(1288 448) rotate(${swing})`,.81);
 }
 s+=snow(t,c.seed,64);
 return cam(s,{x:c.angle==='close'?404+t*7:(c.angle==='reverse'?-1:1)*t*24-44,
               y:c.angle==='close'?-201:-33,z:c.angle==='close'?1.59:1.09+t*.014,rot:c.angle==='dutch'?-3:0});
}
function snow(t,seed,count){
 return seq(count,i=>{
  const x=-120+(rnd(i*17+seed)*2280+t*(8+9*rnd(i*4)))%2280;
  const y=-120+(rnd(i*7+seed)*1340+t*(21+i%6*13))%1370;
  return el(x,y,.6+rnd(i*42)*2.8,1+rnd(i*43)*3.1,'#e4eeee',.19+rnd(i*27)*.34);
 });
}

function flag(x,y,z,kind,t,lower=0){
 const w=274,h=152;
 const flutter=i=>Math.sin(t*2.12+i*.47)*9;
 const ribbon=(y0,y1,col)=>{
    const nodes=Array.from({length:13},(_,i)=>[i*w/12,y0+flutter(i)]);
    const top=nodes.map((v,i)=>`${i?'L':'M'}${v[0]} ${v[1]}`).join(' ');
    const bot=nodes.slice().reverse().map(([x1,y])=>`L${x1} ${y+y1-y0}`).join(' ');
    return p(top+' '+bot+'Z',col);
 };
 let s=l('M0 -29V366','#acaa9b',8)+dot(0,-34,9,'#e4cc8e');
 let f=kind==='ussr'?ribbon(0,h,'#a83136')+
   g(p('M0-20l6 13 15 1-11 9 3 15-13-8-13 8 3-15-11-9 15-1Z','#f3d17a')+
   l('M-1 38l21 24m-27 -21q13-12 20-4 q-1 9-18 19m-11 -13q9 31 32 24q20-6 23-25','#f3d17a',5),
   `translate(54 ${29+flutter(2)}) scale(.64)`):
   kind==='india'?ribbon(0,h/3,'#ed9f5d')+ribbon(h/3,h*2/3,'#fbefdb')+ribbon(h*2/3,h,'#548e5e')+dot(139,76+flutter(6),13,'#354b7c'):
   ribbon(0,h/3,'#ebebe2')+ribbon(h/3,h*2/3,'#486aa3')+ribbon(h*2/3,h,'#a54245');
 s+=g(f,`translate(0 ${lower*194})`);
 return g(s,`translate(${x} ${y}) scale(${z})`);
}
const paints={
 gorb:{skin:'#d8a389',shadow:'#a66761',hair:'#69616b',suit:'#2a344a',tie:'#803849',profile:'gorb'},
 yeltsin:{skin:'#d4a18b',shadow:'#9a6665',hair:'#e1ddd7',suit:'#282c43',tie:'#4a698d',profile:'yeltsin'},
 kr:{skin:'#bf9274',shadow:'#8d5954',hair:'#403943',suit:'#3d4052',tie:'#995d5b',profile:'kr'},
 bush:{skin:'#d1a58d',shadow:'#90696a',hair:'#a89b91',suit:'#2e4154',tie:'#7d3e4a',profile:'bush'},
 kravchuk:{skin:'#d4a089',shadow:'#945a58',hair:'#d5c4b8',suit:'#3c4354',tie:'#795b75',profile:'kravchuk'},
 shushkevich:{skin:'#d4a28c',shadow:'#ab6b5f',hair:'#66575d',suit:'#2e4051',tie:'#958466',profile:'shushkevich'},
 crew:{skin:'#b98477',shadow:'#845556',hair:'#292931',suit:'#334654',tie:'#6f7783',profile:'crew'}
};
function actor(name,x,y,scale,t,{turn=1,talk=false,arms='rest',mood='neutral',seated=false}={}){
 const v=paints[name]||paints.kr, nod=Math.sin(t*1.05+scale)*1.3, inhale=Math.sin(t*2.2)*2;
 const faceD='M-83-69Q-84-136-25-152Q36-166 78-120Q95-103 91-42L80 15 66 60Q53 85 10 90Q-52 77-75 39Z';
 let body=p('M-206 221Q-193 118-140 103L-63 76H64L152 105Q199 125 207 221Z','url(#suit)')+
 p('M-49 68H48L48 108 0 166-48 109Z',v.shadow)+p('M-60 101L0 145 58 99 38 218H-39Z','#dfdfd2')+
 p('M-17 133L17 133 14 157 27 218H-26L-11 157Z',v.tie)+
 p('M-62 98L-113 112 -134 181 -96 164 -84 206 -38 221Z',v.suit)+
 p('M62 97L117 112 144 181 101 164 88 207 47 221Z',v.suit)+
 l('M-147 165l-18 51m317-50l18 51','#8498aa',3,.34);
 if(!seated) body+=p('M-169 216L-152 343H144L166 214Z',v.suit);
 if(arms==='point'){
   const a=-13*ease(t/1.2)+Math.sin(t*1.75)*6;
   body+=g(p('M113 140Q143 146 169 177L244 113 268 138Q209 208 147 214L108 187Z',v.suit)+
       el(251,125,27,17,v.skin)+p('M247 118l51 -19 5 9 -48 25Z',v.skin),'rotate('+a+' 118 153)');
 }
 if(arms==='phone'){
   body+=p('M109 162Q172 143 176 80L131 28 108 46 129 98 86 142Z',v.suit)+
   el(119,48,29,17,v.skin)+g(receiver(0,0,.38),'translate(87 -8) rotate(72)');
 }
 const brows=mood==='angry'?['M-55-36l30 7','M16-31l30-11']:['M-55-38q12-8 28-4','M16-42q17-5 32 1'];
 const blink=(t+.7)%4.6>4.46;
 const jaw=talk?(2+9*Math.abs(Math.sin(t*8.7)*Math.sin(t*4.3))):2.3;
 let head=el(-79,-13,18,31,v.shadow)+el(82,-10,13,26,v.skin)+p(faceD,v.skin)+
   p('M-68-83Q-72-27-63 8Q-53 57-12 77L-25 88Q-57 71-75 42L-83-39Z',v.shadow,'opacity=".38"')+
   p('M30-117Q60-111 73-88L80-48Q72-50 61-54Z','#f4c0a3','opacity=".31"');
 if(name==='gorb') head+=p('M-82-69Q-98-117-52-138L-39-128Q-77-108-75-68 M74-101Q91-91 91-56L81-57Z',v.hair)+
   p('M-1-138Q21-145 29-127Q21-114 7-122Q-4-120-12-129Z','#a15b63','opacity=".70"');
 else if(name==='yeltsin') head+=p('M-88-54Q-108-137-48-160Q-5-196 45-159Q91-163 99-113L86-59 68-84Q49-125 21-115Q-30-105-69-110L-74-52Z',v.hair)+
   l('M-75-118Q-43-151 20-145Q59-155 78-126 M-60-135Q-5-159 29-154','#fffcf2',3,.62);
 else head+=p('M-85-46Q-104-118-54-147Q-7-174 48-147Q94-136 97-77L85-49 69-90Q44-125 9-112Q-22-106-67-114L-73-57Z',v.hair)+
   l('M-64-123Q-5-157 43-136','#c1aaa0',3,.45);
 head+=l(brows[0]+' '+brows[1],name==='yeltsin'?'#887777':'#44373f',5,.84)+
    el(-43,-23,13,blink?1:5.3,'#efe3d6')+el(31,-23,14,blink?1:5.5,'#efe3d6')+
    dot(-39,-23,blink?.9:3.9,'#262c37')+dot(35,-23,blink?.9:3.9,'#262c37')+
    l('M-5-20Q-3-7-11 7Q-6 14 11 10','#975f59',3,.8)+
    el(0,40,21,jaw,mood==='angry'?'#662b37':'#663743')+l('M-18 38q19-5 36-1','#a66b62',2,.73)+
    l('M-49-3q10 5 20 3 M26 0q11 4 21-2 M-15 57q15 4 28-1','#99625e',2,.37);
 return g(body+g(head,`translate(0 ${inhale}) rotate(${nod} 0 62)`),`translate(${x} ${y}) scale(${scale*turn} ${scale})`);
}

function receiver(x,y,z){return g(p('M-173-31Q0-134 171-31L154 12 -156 12Z','#464249')+
 p('M-170-43Q-158-63-108-47L-87 23Q-127 62-183 29Z','#21212a')+
 p('M170-43Q155-63 107-47L87 23Q127 62 183 29Z','#21212a')+
 l('M-91-22Q0-71 90-21','#898082',5,.53),`translate(${x} ${y}) scale(${z})`)}

function studioCamera(x,y,z,t,turn=1){
 let s=p('M-168-118H33Q49-118 49-98V37H-171V-106Z','#1a2330')+
  r(-156,-106,192,121,'#333646','rx="11"')+
  p('M48-87H103L158-121V9L104-12H48Z','#171e2a')+
  el(143,-53,24,59,'#53656d')+el(145,-54,16,48,'#131f2a')+el(150,-67,7,19,'#98bfc4',.7)+
  r(-93,-147,72,33,'#1b2430','rx="4"')+r(-118,-134,110,11,'#383b4a')+
  dot(-125,-75,8,'#e36156',.55+.44*Math.abs(Math.sin(t*3.6)))+
  r(-1,-80,27,54,'#131f29')+seq(4,i=>l(`M-131 ${-51+i*12}h61`,'#788191',1.5,.55))+
  l('M-88 27l-107 293M-72 41l47 280m-45-280l181 270','#1a212c',14)+l('M-82 47l-95 266','#65707a',3,.42);
 return g(s,`translate(${x} ${y}) scale(${z*turn} ${z})`);
}

function office(t,c){
 const x=c.angle==='reverse'?1370:1320;
 const pan=c.angle==='reverse'?-1:1;
 let s=sceneFill('office')+
  seq(10,i=>{
    const xx=-315+i*268;
    return r(xx,105,219,602,'#3b343a',`stroke="#a87d5a" stroke-opacity=".35" stroke-width="3"`)+
      r(xx+16,118,188,571,'#4e3c42',`stroke="#976b50" stroke-opacity=".43" stroke-width="2"`);
  });
 s+=p('M-400 773L2300 747V1440H-400Z','url(#floor)')+
 seq(15,i=>l(`M${-700+i*250} 1248L${700+i*18} 758`,'#bda078',2,.17));
 s+=r(1031,69,742,587,'#7b6757','stroke="#d4b180" stroke-width="10"')+
 r(1052,90,700,548,'url(#window)')+dot(1432,226,218,'url(#cyan)',.46)+dot(1470,205,29,'#c7e5d9',.76);
 s+=seq(17,i=>{
   const x0=1053+i*41, h=77+rnd(i*87+c.seed)*161, y0=578-h;
   return r(x0,y0,30+rnd(i)*14,h,'#162235')+seq(5,j=>r(x0+7+j%2*10,y0+31+j*11,4,6,gold,`opacity="${.2+rnd(i*83+j)*.67}"`));
 });
 s+=l('M1400 90V641 M1052 379H1752','#73635a',13,.8);
 s+=p('M1757 37H2007V809Q1845 680 1752 798Z','url(#red)')+l('M1803 73q-22 334 33 671m91-667q-26 368 40 655','#ef986e',5,.25);
 s+=dot(732,415,460,'url(#lamp)',.4)+flag(787,313,.92,'ussr',t);
 s+=p('M866 611Q840 430 913 385H1435Q1515 404 1503 614L1406 755H947Z','#392932')+
  p('M893 593Q869 433 948 414H1401Q1478 427 1469 603L1389 702H972Z','#734b48','opacity=".75"');
 const character=c.who||'gorb';
 s+=actor(character,x-88,601,c.angle==='close'?1.29:1.16,t,{turn:c.angle==='reverse'?-1:1,seated:true,
     talk:c.prop==='speech',arms:c.prop==='phone'?'phone':c.prop==='anger'?'point':'rest',mood:character==='yeltsin'&&c.prop==='anger'?'angry':'neutral'});
 s+=p('M511 795L1510 749 1836 951H316Z','url(#table)')+p('M315 948H1836V1230H315Z','url(#wood)')+
  l('M319 948H1836 M424 992H1736','#d7a579',6,.46);
 s+=g(docBody(false,1),'translate(1130 797) rotate(-5) scale(.32 .18)')+
   el(974,817,99,16,'#24222a',.55)+r(950,810,72,12,'#191b27','rx="5"')+
   l('M980 810q-15-72 50-92','#222734',8)+dot(1029,720,11,'#434653');
 s+=ifLamp(1464,767,t,.95);
 if(c.angle==='press'){
    s+=actor('crew',493,688,1.48,t,{turn:-1})+studioCamera(373,787,1.62,t);
    s+=studioCamera(1636,1060,1.83,t,-1);
 } else if(c.angle==='reverse') {
    s+=g(actor('crew',362,870,1.52,t,{turn:-1})+studioCamera(545,944,1.42,t),'translate(-106 39)');
 }
 const isClose=c.angle==='close';
 return cam(s,{x:isClose?270+t*6:c.angle==='press'?-119+t*17:-27+pan*t*10,
              y:isClose?96:19,z:isClose?1.54:1.1,rot:c.angle==='reverse'?2.7:c.angle==='press'?-1.5:0});
}
function ifLamp(x,y,t,z){
 return g(dot(3,-125,182,'url(#lamp)',.6+.03*Math.sin(t*7))+
 p('M-90-149H87L64-72H-69Z','#c29a6a')+
 l('M-83-149H79 M-66-73H59 M1-69V-6 M-47-4H46','#d7b482',5,.68),`translate(${x} ${y}) scale(${z})`);
}
function docBody(lines=true,stamp=0){
 let s=p('M-308-386H228L307-303V390H-308Z','#222129','transform="translate(19 25)" opacity=".58"')+
 p('M-310-387H228L307-303V389H-310Z','url(#paper)')+
 p('M228-387V-302H307Z','#ae946c')+l('M-260-232H240','#a0735d',3,.78);
 if(lines) s+=seq(16,i=>l(`M-261 ${-179+i*28}h${i===15?180:493-rnd(i*77)*125}`,'#5d5353',3,.51));
 if(stamp) s+=g(dot(0,0,73,'none')+p('M-133-41H132V40H-133Z','none','stroke="#b25142" stroke-width="7"')+
 tx(stamp,0,12,31,'#a44239','middle',700,2),'translate(133 259) rotate(-15)',.75);
 return s;
}

function hand(x,y,z,t,reverse=false){
 const f=reverse?-z:z;
 const arm=p('M-600 22Q-403 19-222-46L-139-27 -119 70Q-334 173-600 169Z','url(#suit)')+
     p('M-233-39l75-19 51 116 -91 35Z','#d5cfbd')+
     p('M-156-42Q-105-68-58-60L11-46q38 16 47 29q4 15-22 22l-48-12 17 22q18 24-10 38q-44 16-101 8l-39-17Z','#c9957c')+
     l('M-100-37q31 2 53 17m-66 14q29 16 60 12m-52 13q30 15 60 15','#9a635c',4,.69);
 return g(arm,`translate(${x} ${y}) scale(${f} ${z})`);
}
function pen(x,y,z,heading){
 const s=p('M-174-10H146L187 0 146 10H-174Q-184 1-174-10Z','url(#metal)')+
   r(-156,-10,197,20,'#4c303c','rx="6"')+r(-153,-8,26,16,'#bf9865','rx="3"')+
   l('M-144-3h259','#e0be89',1.5,.87)+p('M183-3l24 3 -24 3Z','#151c28');
 return g(s,`translate(${x} ${y}) rotate(${heading}) scale(${z})`);
}
function details(t,c){
 const cx=c.angle==='reverse'?1260:1020, grain=c.seed;
 let s=sceneFill('wood')+dot(1340,191,810,'url(#lamp)',.75);
 s+=seq(37,i=>{
  const y=i*48-331;
  return l(`M-640 ${y}Q-150 ${y-56+rnd(i+grain)*113} 601 ${y-13}T2540 ${y-23}`,i%4?'#e4b58e':'#211b22',i%5+1,.12+rnd(i)*.16);
 });
 if(c.prop==='phone') {
   s+=l('M1280 680q132-94 203-20t113 26t111 55t149-7t160-58','#211f29',15,.86);
   s+=g(r(-193,-55,388,202,'#5f4e4d','rx="30"')+dot(0,53,78,'#2f323d')+dot(0,53,59,'#a3978e')+
     seq(10,i=>dot(Math.cos(i*.63)*42,53+Math.sin(i*.63)*42,9,'#353642'))+
     receiver(-10,-69,1.15),'translate(1155 494) rotate(-14)');
   s+=hand(785+64*ease(t/1.8),527,1.14,t);
   return cam(s,{x:101-t*16,y:-54,z:1.35,rot:-8});
 }
 if(c.prop==='key'||c.prop==='case'){
   const bx=1195, by=538;
   s+=el(bx,746,395,47,'#20191e',.60);
   s+=g(p('M-334-159Q-334-198-299-198H298Q333-198 333-160V200H-334Z','#33333b')+
         r(-315,-174,628,350,'#3d4149','rx="22" stroke="#7f7770" stroke-width="5"')+
         l('M-300-40H305 M-305 163H299','#1c2430',7,.81)+
         p('M-100-205V-258Q-100-278-79-278H77Q99-278 99-258V-205H68V-247H-70V-205Z','#252833')+
         seq(2,i=>r(i?203:-243,-81,41,95,'url(#metal)','rx="8"'))+
         l('M-279-146H276','#7b7980',3,.64),`translate(${bx} ${by}) rotate(${-10+t*.8})`);
   if(c.prop==='key') s+=hand(741+t*13,689,.79,t)+g(dot(0,0,41,'none')+l('M-12-39a41 41 0 1 0 25 0 M40 0h141v16h-26v17h-23V14H42','#d2ab68',12),`translate(${760+25*t} 678) rotate(-22)`);
 } else if(c.prop==='clock'){
   s+=dot(cx,550,305,'#2f2d35')+dot(cx,550,286,'#e1c295')+dot(cx,550,259,'#e9d1a5')+dot(cx,550,240,'#242732');
   s+=seq(60,i=>g(l('M0 -230V'+(i%5===0?-210:-222),i%5===0?'#eaca8c':'#969690',i%5===0?5:2),
           `translate(${cx} 550) rotate(${i*6})`))+
     seq(12,i=>tx(i===0?'12':i,cx+Math.sin(i*Math.PI/6)*181,563-Math.cos(i*Math.PI/6)*181,37,gold,'middle'))+
     g(g(l('M0 16V-126','#ead5a6',12),`rotate(${c.extra==='late'?228:c.extra==='debate'?112:210})`)+
       g(l('M0 16V-184','#ead5a6',8),`rotate(${c.extra==='late'?211:c.extra==='debate'?95:0})`)+
       g(l('M0 30V-203','#d47364',2.5),`rotate(${t*6})`)+dot(0,0,11,'#eaca8c'),
       `translate(${cx} 550)`);
 } else {
   const ang=c.angle==='dutch'?-19:11;
   s+=g(docBody(c.prop!=='tv',c.extra==='stamp'?'SIGNED':0),`translate(${cx} 512) rotate(${ang}) scale(.95)`);
   if(c.prop==='handoff'){
     const offer=ease(t/2.2), accept=ease((t-2.0)/1.2);
     s+=hand(560+351*offer,716,.91,t)+pen(728+361*offer-11*accept,648,1.04,-7)+
        hand(1568-410*accept,651,.95,t,true);
   } else if(c.prop==='failed'){
     const q=Math.sin(t*5.4);
     s+=hand(742+q*18,700,.92,t)+pen(929+q*17,634+3*Math.sin(t*5.4),1.05,-28);
     s+=l('M1062 625l24-5 m7 0l9-2','#5d5656',2,.45);
   } else if(c.prop==='pen'||c.prop==='sign'){
     const q=ease(t/2.6), dx=c.prop==='sign'?68*q:145*q;
     s+=hand(740+dx,708,.89,t)+pen(934+dx,643-q*12,1.04,-21);
     if(c.prop==='sign') s+=l('M1001 641q25-40 44-1t46 2q19-28 33 7t52 13','#443751',4,cap(q*2));
   }
 }
 return cam(s,{x:c.angle==='reverse'?181-t*17:36+t*9,y:0,z:c.angle==='close'?1.28:1.07,rot:c.angle==='dutch'?3:0});
}

function crt(t,c){
 const z=c.angle==='close'?1.20:1.02;
 let picture=sceneFill('office')+r(124,0,481,1080,'#574548')+flag(1480,266,1.9,'ussr',t)+
 actor(c.who||'gorb',970,584,2.48,t,{talk:true,seated:true})+
 p('M-80 831Q887 743 1990 802V1100H-80Z','url(#wood)')+
 l('M0 829q790-55 1920-32','#d6a57a',6,.44);
 if(c.prop==='off'){
   const q=ease((t-.85)/.8);
   picture=g(picture,`translate(0 ${540*q}) scale(1 ${Math.max(.003,1-q)})`)+
     l('M-15 540H2000','#d6e5f4',9,.88*Math.sin(Math.PI*q))+
     r(0,0,W,H,'#101827',`opacity="${q*.97}"`);
 }
 return sceneFill('panel')+dot(755,419,920,'url(#cyan)',.34)+
      r(353,94,1214,859,'#282a35','rx="100" stroke="#7a6f70" stroke-width="7"')+
      r(382,127,1161,748,'#131b26','rx="63"')+
      '<clipPath id="tv-window"><rect x="417" y="157" width="1096" height="677" rx="57"/></clipPath>'+
      '<g clip-path="url(#tv-window)">'+g(picture,`translate(${387-41*t} 132) scale(${.68*z})`)+
      r(417,157,1096,677,'url(#scan)')+r(444,184,124,45,'#a64043','rx="5"')+
      tx('ON AIR',506,215,26,'#fff0d4','middle',700,2)+'</g>'+
      dot(1490,907,10,'#f27760',.60+.33*Math.sin(t*7))+seq(8,i=>l(`M${431+i*26} 897v21`,'#796970',3,.6));
}

function crowd(t,c){
 const dark=c.mode!=='day', bg=skyline(t,dark,c.seed);
 let s=bg+sceneFill('vignette');
 s+=p('M-420 839Q485 762 1281 804 Q1689 821 2260 803V1280H-420Z','#3d3e49');
 const mode=c.prop||'queue';
 if(mode==='queue') {
   s+=r(1113,389,507,499,'#514341')+r(1151,428,437,125,'#201f2b')+
   r(1151,589,438,252,'#262230')+tx('SHOP',1370,520,61,'#e2c096','middle',700,7)+
   l('M1162 640H1571 M1162 698H1571 M1162 755H1571','#8c7165',5,.54);
 }
 if(mode==='wall') s+=seq(13,i=>r(-169+i*190,550-rnd(i)*105,182,355+rnd(i)*105,'#797c80','stroke="#3f4d5c" stroke-width="7"'));
 if(mode==='plane'){
   s+=g(p('M-300-59H191Q278-40 303-2Q270 23 225 28H-303L-385-2Z','#a4abb1')+
    p('M-5-18l-151 51 -104 83 125-13 196-76 75-14Z','#797f8c')+
    p('M-300-54l-89-77h50l111 80Z','#888c92')+
    seq(10,i=>r(-235+i*40,-25,19,13,'#344652','rx="3"')),
    `translate(${652+t*123} ${449-t*12}) rotate(-8) scale(.98)`);
 }
 const n=c.angle==='close'?6:12;
 for(let i=0;i<n;i++){
  const col=['#7f565d','#5f6c79','#786351','#7a666d','#354a59'][i%5];
  const x=90+i*(c.angle==='close'?291:152)+Math.sin(i+c.seed)*25+(mode==='queue'?6*t:15*Math.sin(t*.5+i));
  const y=867+((i*7)%5)*16, z=(c.angle==='close'?1.2:.79)+rnd(i+c.seed)*.41;
  const step=Math.sin(t*(2.3+i*.07)+i)*.1;
  const a=mode==='protest'?l('M56-103l43 -87','#574c46',8)+p('M73-254h122v72H73Z','#c9bc9d')+
             l('M97-226h73 m-62 18h57','#9e594e',5,.69):'';
  s+=g(el(0,5,69,9,'#141822',.54)+
     l('M-23-96L'+(-24+step*118)+' 1 M25-102L'+(22-step*115)+' 1','#26242e',18)+
     p('M-57-127Q-53-172-24-179H25Q49-171 56-129L54-64H-56Z',col)+
     el(4,-206,39,45,'#b68071')+p('M-37-212q-1-38 36-45q41-4 48 27v14q-40-9-85 4Z','#424454')+a,
     `translate(${x} ${y}) scale(${z})`);
 }
 return cam(s+snow(t,c.seed,38),{x:(c.angle==='reverse'?-1:1)*t*19,y:12,z:1.10,rot:c.angle==='dutch'?-2.4:0});
}

