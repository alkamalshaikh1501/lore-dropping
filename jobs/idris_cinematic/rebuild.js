
const composition = Object.freeze({
  left: {x:515,dir:1}, right:{x:1395,dir:-1}, center:{x:960,dir:1}
});
const objectOutline='#eed4a2';
const styles={
  wheat:['#dcbb77','#ead298'], reed:['#799070','#bea773'],
  olives:['#8d986a','#d2b57b'], textile:['#b17364','#efd6a2'],
  stones:['#5d6466','#b5a699'], rainlines:['#779a9d','#e0e9e1'],
  petals:['#d6ab91','#f6dfb7'], haze:['#b3abb3','#e6d0ac']
};
const silk=(d,col,w=2,a=.7)=>line(d,col,w,a);
const elliptical=(x,y,rx,ry,color,a=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" opacity="${a}"/>`;
const rotate=(s,x,y,r)=>group(s,`rotate(${r} ${x} ${y})`);

function dunes(t,c) {
  const {seed,mode}=c, p=palettes[mode];
  let s=sky(`earth-${mode}`);
  const sunX=320+rand(seed+32)*1250+Math.sin(t*.13)*9, sunY=230+rand(seed+18)*350;
  s+=disk(sunX,sunY,620,`url(#sun-${mode})`,.76)+disk(sunX,sunY,32+rand(seed)*27,p[3],.75);
  if(mode==='night') s+=stars(63,t*.2,.8,seed);
  s+=group(cloudBank(seed,p[2],260,.14)+cloudBank(seed+17,p[3],435,.18),`translate(${-2.1*t} 0)`);
  const field=c.kind==='furrow'||c.kind==='valley'||c.kind==='grove';
  const cliffs=c.kind==='ledge'||c.kind==='escarp'||c.kind==='ravine'||c.kind==='plateau';
  const depth=cliffs?230:115;
  s+=ridge(seed+4,580,p[2],depth,p[4],p[2]);
  s+=group(ridge(seed+12,676,p[2],depth*.68,p[5],p[2]),`translate(${-3.9*t} 0)`);
  const hill=`M-400 799 Q75 ${740-rand(seed)*118} 640 741 T1330 763 Q1760 799 2350 ${654+rand(seed*2)*220} V1500H-400Z`;
  s+=path(hill,`url(#land-${mode})`);
  if(cliffs) {
    const x=composition[c.frame].x;
    s+=path(`M-400 1180 L${x-610} 873 ${x-435} 869 ${x-332} 745 ${x-64} 745 ${x+37} 667 ${x+254} 693 ${x+412} 925 L2390 1135 V1480H-400Z`,p[6]);
    s+=times(16,i=>{
      const dx=rand(seed+i*6)*1760-230, y=888+rand(i*5+seed)*190;
      return silk(`M${dx} ${y}l${48+rand(i)*185} ${-20-rand(i*14)*35}`,i%3?'#292d2c':p[3],i%5+1,.22);
    });
  }
  if(field) s+=times(13,i=>{
    const y=738+18*i+2.2*i*i;
    return silk(`M-230 ${y+33} Q480 ${y-128} 1032 ${y-31} Q1590 ${y+6} 2190 ${y-112}`,i%3?'#786e49':'#e0c485',3+i*.9,.48);
  });
  s+=times(95,i=>{
    const x=rand(i*17+seed)*2400-260,y=793+rand(4*i+seed)*339,w=2+rand(i+1)*(y-772)*.12;
    return path(`M${x} ${y} q${w} ${-w*.32} ${w*2} 0q${-w} ${w*.24} ${-2*w} 0Z`,i%3?p[7]:p[3],`opacity="${.11+rand(i)*.20}"`);
  });
  return s;
}

function branches(t,c,x,y,scale,kind) {
  const shades=styles[kind]||styles.olives;
  const trunk='M-12 8C-10-96-39-151-83-214L-70-221Q-22-164-2-144Q-5-202 26-262L43-260Q16-207 14-169Q61-195 101-222L108-211Q61-179 24-122Q4-68 12 7Z';
  let s=path(trunk,'#463b30');
  s+=times(55,i=>{
    const a=i*2.39996, r=15+Math.sqrt(i)*17;
    const px=Math.cos(a)*r, py=Math.sin(a)*r*.52-203;
    const a2=24*rand(c.seed+i)-12+Math.sin(t*1.1+i*.49)*6;
    const w=8+rand(i+c.seed)*31;
    return rotate(path(`M${px-w} ${py}Q${px} ${py-w*.43} ${px+w} ${py}Q${px} ${py+w*.25} ${px-w} ${py}Z`,shades[i%2],`opacity="${.47+rand(i)*.43}"`),px,py,a2);
  });
  return group(s,`translate(${x} ${y}) scale(${scale})`);
}

function vista(t,c) {
  const {x,dir}=composition[c.frame], p=palettes[c.mode];
  let s=dunes(t,c);
  if(c.kind==='ridge'||c.kind==='witness') {
    const y=c.kind==='witness'?962:865;
    s+=path(`M-360 1140 Q327 ${y-85} 814 ${y+19} Q1420 ${y-73} 2330 1014 V1450H-360Z`,'#434837');
    s+=silk(`M-210 1083 Q375 ${y-65} 810 ${y+14} Q1300 ${y-54} 1790 ${y+20}`,p[3],3,.46);
    if(c.kind==='witness') {
      const scale=1.06+rand(c.seed*3)*.56;
      s+=idris(x,y+24,t,scale,c.frame==='left');
    }
  }
  if(c.kind==='grove'||c.prop==='olives'||c.prop==='foliage') {
    s+=branches(t,c,x+420*dir,999,1.65,'olives');
    s+=branches(t,c,x+158*dir,876,.75,c.prop);
    s+=branches(t,c,x-670*dir,1168,2.2,'olives');
  }
  if(c.kind==='ford'||c.kind==='reflection'||c.kind==='rain') {
    const reverse=c.frame==='left'?'translate(1920 0) scale(-1 1)':'translate(0 0)';
    let water=path('M1075 682 C1272 753 736 755 713 857 Q680 970 1540 1210H2270 C1770 1030 978 952 972 859 Q963 796 1098 753 Q1155 716 1075 682Z',
                   'url(#river)');
    water+=times(37,i=>{
      const y=810+i*8,x=841+rand(i+c.seed)*(y-767)*1.42+Math.sin(i*.37+t)*12;
      return silk(`M${x} ${y}h${8+rand(i+8)*(y-800)*.32}`,'#f2ddad',1.5,.22+.09*Math.sin(t*2+i));
    });
    s+=group(water,reverse);
  }
  if(c.kind==='firstlight'||c.kind==='horizon') {
    const rays=times(8,i=>{
      const d=i*94;
      return path(`M${x+dir*(d-300)} 620 Q${x+dir*(d-180)} 461 ${x+dir*(d+50)} 451 Q${x+dir*(d+12)} 536 ${x+dir*(d-290)} 620Z`,p[3],'opacity=".10"');
    });
    s+=group(rays,`translate(${Math.sin(t*.4)*24} -6)`);
  }
  s+=times(26,i=>{
    const x2=i*93-200+rand(c.seed+i)*65, y=1030+rand(i+c.seed)*136;
    return stem(x2,y,t,i,.43+rand(i*2+c.seed)*.67);
  });
  return s;
}

function cloth(t,x,y,color,span=340) {
  const a=Math.sin(t*.9)*12;
  const edge=`M${x} ${y}Q${x+span*.48} ${y-10} ${x+span} ${y}L${x+span+a} ${y+261}Q${x+span*.52} ${y+232} ${x+a*.7} ${y+272}Z`;
  return path(edge,color)+times(9,i=>silk(`M${x+17} ${y+16+i*28}Q${x+span*.54} ${y+6+i*29} ${x+span-15} ${y+17+i*28}`,
                                                i%2?'#f3cc99':'#3e3435',i%4?2:4,.35));
}

function jar(x,y,s,tone) {
  const p='M-28-165H29L34-142 Q32-129 42-119 Q79-91 69-44 Q61-13 39 0H-40 Q-77-19-72-60 Q-67-94-41-119 Q-31-129-35-145Z';
  const body=path(p,tone)+path('M-39-116 Q-68-80-54-44 Q-43-12-22-8 Q-61-77-25-123Z','#e5ac78','opacity=".32"')+
    elliptical(0,-161,31,6,'#392f2c')+silk('M-62-73Q0-57 65-75 M-64-61Q0-45 65-63','#ddb67d',3,.66);
  return group(body,`translate(${x} ${y}) scale(${s})`);
}

function market(t,c) {
  const {x,dir}=composition[c.frame];
  let s=dunes(t,c);
  const left=c.frame!=='left';
  const skyline=times(14,i=>{
    const x2=-410+i*211+rand(c.seed+i)*102,y=759+rand(i+c.seed)*67;
    return dwelling(x2,y,132+rand(i)*122,105+rand(i+c.seed+19)*166,c.seed+i,c.mode==='night'&&i%3===0);
  });
  if(c.kind==='town'||c.kind==='roof') {
    s+=group(skyline,`translate(${-3.3*t} ${c.kind==='roof'?-114:11})`);
    if(c.kind==='roof') s+=path('M-120 899L340 676 812 865 1116 746 1460 827 1904 618 2320 818V1290H-120Z','#443e36');
    s+=path('M-180 1080Q398 879 842 908T2090 879V1340H-180Z','#8b7055','opacity=".55"');
    if(c.mode==='night') s+=times(8,i=>lamp(x-870+i*235,877+rand(i)*37,t+i*.23,.69));
  } else {
    s+=group(skyline,'translate(0 -20)',.88);
    const face=left?'M-320-210H522V1030L-320 1230Z':'M1335-210H2270V1236L1335 1047Z';
    s+=path(face,'url(#plaster)')+path(face,'url(#masonry)');
    s+=path(`M${x-454*dir} 895 L${x+98*dir} 756 ${x+504*dir} 953 ${x+607*dir} 1248 H${x-550*dir}Z`,
             '#8f7253','opacity=".7"');
    if(c.kind==='stairs') {
      s+=times(11,i=>{
        const y=710+i*37,sx=83+i*22;
        return path(`M${x-sx} ${y}H${x+sx}L${x+sx+22} ${y+18}H${x-sx-22}Z`,'#bc9b70')+
          rect(x-sx-22,y+18,sx*2+44,19,'#68534a');
      });
    } else if(c.kind==='passage'||c.kind==='casement') {
      const portal=pointingArch(x,985,690,842);
      const wall=`M-320-300H2310V1250H-320Z ${portal}`;
      s+=path(wall,'url(#interior)','fill-rule="evenodd"')+
        path(wall,'url(#masonry)','fill-rule="evenodd" opacity=".54"')+
        silk(portal,'#bf9a6d',14,.74);
      if(c.kind==='casement') {
        s+=times(4,i=>silk(`M${x-240+i*159} 421V985`,'#2e322e',7,.65));
        s+=silk(`M${x-302} 726h604`,'#2e322e',7,.65);
      }
    } else {
      s+=rect(x-455,350,19,654,'#48352a')+rect(x+456,350,19,654,'#48352a');
      s+=cloth(t,x-458,344,c.prop==='textile'?'#82564a':'#99724e',927);
      s+=jar(x-262,980,1.34,'#a76447')+jar(x+207,965,1.12,'#826755')+jar(x+309,989,.72,'#b88a5d');
    }
  }
  return s;
}

function metal(t,c) {
  const {x,dir}=composition[c.frame];
  const type=c.kind;
  let s=sky('interior')+disk(x,638,845,'url(#amber)',.49)+path('M-300 613Q820 541 2160 529V1300H-300Z','url(#desk)');
  s+=times(20,i=>silk(`M-250 ${554+i*34}Q737 ${592+i*28} 2150 ${528+i*36}`,'#ebc18a',1.2,.16));
  if(type==='folio') {
    const left='M-468-271 Q-267-324-6-211 V295 Q-201 208-508 261Z';
    const right='M6-211 Q233-313 470-276 L507 257 Q250 219 6 295Z';
    const spread=left+' '+right;
    let page=path(spread,'#312d25','transform="translate(15 26) scale(1.04)"')+
      path(spread,'url(#page)')+path(spread,'url(#paperFibre)')+
      silk('M0-209V290','#5f4636',7,.56);
    for(const side of [-1,1]){
      const inner='M-429-232 Q-250-277-39-188V241Q-230 175-466 218Z';
      page+=group(silk(inner,'#866243',3,.69)+group(star8(74,'#966a47',3)+star8(94,'#ac7e51',1.8),'translate(-252 -12) rotate(22.5)',.75),
        side===-1?'scale(1 1)':'scale(-1 1)');
    }
    s+=group(page,`translate(${x} ${571+Math.sin(t*.34)*10}) rotate(${dir*13+t*.28}) scale(${c.frame==='center'?1.03:.91})`);
    s+=lamp(x-dir*610,552,t,1.55);
    return s;
  }
  if(type==='seal') {
    const b=path('M-312-260Q-218-276 249-232L296 259Q64 289-333 248Z','url(#cover)')+
      silk('M-292-238Q-119-259 227-216L268 236Q-54 260-305 226Z',objectOutline,3,.68)+
      group(star8(120,'#c3a075',4)+star8(156,'#c3a075',1.5),`rotate(${t*.22} 0 0)`);
    s+=group(b,`translate(${x} 566) rotate(${dir*-10})`);
  }
  if(type==='vessel'||type==='lamp') {
    s+=elliptical(x,765,280,38,'#241f1c',.36)+jar(x+dir*240,745,1.86,'#a2684e');
    s+=lamp(x,722,t,2.85);
    s+=path(`M${x-441} 735 q145-75 285 17l-190 232-180-61Z`,'#806148','opacity=".73"');
  }
  if(type==='lock') {
    s=sky('interior')+rect(-160,-100,2270,1280,'url(#desk)');
    s+=times(14,i=>rect(i*173-124,0,4,1100,'#282424','opacity=".62"'));
    s+=rect(-60,450,2080,145,'#514745')+rect(-60,450,2080,10,'#b38963','opacity=".72"');
    s+=elliptical(x,542,77,135,'#282526')+elliptical(x,538,59,112,'#867151');
    s+=disk(x,524,24,'#262925')+path(`M${x-10} 532h20l11 73h-42Z`,'#262925');
    s+=disk(x,456,280,'url(#amber)',.23+.07*Math.sin(t));
  }
  if(type==='thread'||type==='milestone') {
    s+=cloth(t,x-385,468,'#6e5144',780);
    s+=silk(`M${x-399} 730 Q${x-189} 607 ${x+33} 674 Q${x+294} 767 ${x+448} 595`,'#eba970',4,.89);
    s+=silk(`M${x-444} 864 Q${x-107} 661 ${x+195} 795`,'#ecd6a1',2,.71);
  }
  if(type==='shadow'||type==='shadows') {
    s+=rect(-180,-160,2340,1300,'url(#plaster)')+rect(-180,-160,2340,1300,'url(#masonry)');
    const sweep=x+38*Math.sin(t*.38);
    s+=path(`M${sweep-434} 1110L${sweep-220} 365 Q${sweep-174} 311 ${sweep-106} 334 Q${sweep-54} 360 ${sweep-74} 455L${sweep+444} 1135Z`,'#2d3131','opacity=".55"');
    s+=lamp(x-dir*456,896,t,1.6);
  }
  return s;
}

function door(t,c) {
  const {x,dir}=composition[c.frame];
  let s=sky('veil')+disk(x,570,785,'url(#ice)',.35)+stars(72,t*.28,1.2,c.seed);
  if(c.kind==='portal') s=dunes(t,c);
  if(c.kind==='first'||c.kind==='second'||c.kind==='third'||c.kind==='fourth') {
    const n=['first','second','third','fourth'].indexOf(c.kind)+1;
    const accents=['#b4cbd1','#bcddd0','#e5ba88','#e5dfbb'];
    for(let j=n;j>=1;j--){
      const width=490+j*181, height=512+j*117;
      s+=silk(pointingArch(x,1160+j*30,width,height),accents[n-1],j===1?5:2.5,.49-j*.06);
    }
    const opening=n===4?smooth(t/3.4):.2+.06*Math.sin(t*.45);
    s+=disk(x,774,275+opening*205,'url(#ice)',.32+opening*.62);
    s+=times(n,i=>starMark(x+(i-(n-1)/2)*135,412,15+i*2,t,i));
  } else if(c.kind==='route'||c.kind==='stairsky'||c.kind==='nightend') {
    const d=`M${x-460*dir} 1100 Q${x-339*dir} 775 ${x} 675 Q${x+396*dir} 550 ${x+499*dir} 278`;
    s+=silk(d,'#769ab5',2.3,.58);
    s+=times(13,i=>{
      const offset=(i*94+t*(c.kind==='nightend'?-8:13))%1310;
      return elliptical(x-dir*450+offset*.66*dir,1090-offset*.60,39-i*1.9,3+i*.24,'#d4c5a3',.49);
    });
  } else if(c.kind==='lanterns'||c.kind==='arrival') {
    const gleam=.62+.29*Math.sin(t*.55);
    s+=disk(x-241,604,290,'url(#amber)',gleam)+disk(x+241,604,290,'url(#ice)',gleam);
    s+=silk(`M${x-242} 604Q${x} ${490+18*Math.sin(t*.7)} ${x+242} 604`,'#f2ddb1',2,.66);
    s+=starMark(x-242,604,27,t,2)+starMark(x+242,604,27,t,6);
  } else {
    const height=619+rand(c.seed*11)*214,width=460+rand(c.seed+8)*243;
    const bottom=1060, begin=pointingArch(x,bottom,width,height);
    const level=c.opens||c.kind==='threshold'?smooth((t-.15)/2.8):0;
    const opening=`M${x-level*width*.48} ${bottom} V${bottom-height*.63}L${x} ${bottom-height+10}L${x+level*width*.48} ${bottom-height*.63}V${bottom}Z`;
    s+=path(pointingArch(x,bottom,width+118,height+62)+' '+begin,'url(#plaster)','fill-rule="evenodd"')+
      path(begin,'url(#desk)')+silk(begin,'#daba88',6,.72)+path(opening,'#78969d',`opacity="${level*.95}"`);
    s+=disk(x,805,250+level*245,'url(#ice)',level*.77);
    s+=silk(`M${x-level*width*.48-13} ${bottom}v${-height*.57} M${x+level*width*.48+13} ${bottom}v${-height*.57}`,'#d8a76e',3,.34);
  }
  return s;
}

function starMark(x,y,r,t,i) {
  const a=.57+.31*Math.sin(t*1.35+i*.9);
  return disk(x,y,r*4.5,'url(#amber)',a*.49)+path(`M${x} ${y-r} l${r*.25} ${r*.72} ${r*.75} ${r*.28} ${-r*.75} ${r*.28} ${-r*.25} ${r*.72} ${-r*.25} ${-r*.72} ${-r*.75} ${-r*.28} ${r*.75} ${-r*.28}Z`,'#e9dfbe',`opacity="${a}"`);
}

const landscapeShots=new Set('ridge witness escarp plateau ravine ledge reflection ford rain grove furrow valley firstlight horizon'.split(' '));
const marketShots=new Set('town courtyard casement passage market stairs roof'.split(' '));
const objectShots=new Set('folio thread milestone seal lamp vessel lock shadow shadows'.split(' '));

function foreground(t,c) {
  if(c.prop==='birds') return times(8,i=>{
    const x=142+i*182+t*(30+i*.75), y=140+rand(i+c.seed)*196;
    const a=6+8*Math.sin(t*7.4+i*.13);
    return silk(`M${x-24} ${y-a}q17 -2 24 10q9 -12 24 ${-10-a}`,'#383b3b',3.3,.72);
  });
  if(c.mode==='rain'||c.prop==='droplets') {
    return times(62,i=>{
      const x=rand(i*11+c.seed)*2190;
      const y=(rand(i+c.seed)*1290+t*(321+i*3))%1250-75;
      return silk(`M${x} ${y}l-27 62`,'#bad2cf',1.5,.11+rand(i)*.25);
    });
  }
  if(c.prop==='textile' && landscapeShots.has(c.kind)) {
    const x=c.frame==='left'?1510:-145;
    return cloth(t,x,904,'#685052',520);
  }
  if (['dust','glint','sparks','light','petals','leaf','haze','stars'].includes(c.prop)) {
    return motes(t,19,[82,210,1760,845],c.prop==='petals'?'#e8b6a2':'#ecce96',11);
  }
  return '';
}

function staged(t,c) {
  if(draws[c.kind] && !c.prop) return draws[c.kind](t,c);
  const {dir}=composition[c.frame];
  const terrestrialArchitecture=marketShots.has(c.kind) && (c.mode!=='night' || c.kind!=='passage');
  const scene=landscapeShots.has(c.kind)?vista:
    terrestrialArchitecture?market:
    objectShots.has(c.kind)?metal:door;
  const speed=.68+rand(c.seed*14)*2.03;
  const zoom0=1.025+rand(c.seed+73)*.073;
  const zoom=zoom0+(c.seed%4===0?-.0026:.0045)*t;
  const tilt=(rand(c.seed+295)-.5)*16 + Math.sin(t*.45)*2.6;
  return camera(scene(t,c)+foreground(t,c),dir*t*speed,tilt,zoom);
}

function titleGraphic(time) {
  const cue=editorial.find(([start,end])=>start<=time&&end>time);
  if(!cue) return '';
  const [start,end,heading,reference,hero]=cue;
  const age=time-start;
  const a=reveal(age,0,.42)*smooth((end-time)/.55);
  const x=hero?112:98,y=(hero?372:184)+12*(1-smooth(age/.59));
  const size=hero?88:heading.length>29?51:58;
  const width=hero?820:Math.min(1020,heading.length*size*.65);
  const panel=rect(x-44,y-(hero?129:91),width+136,hero?169:161,'url(#captionShadow)');
  const text=label(heading,x,y,size,'#fff0d4',{space:hero?3:0.6}).replace('text-anchor="middle"','text-anchor="start"');
  const meta=reference?label(reference,x,hero?y-82:y+55,24,'#f1d3a0',{font:sans,space:3}).replace('text-anchor="middle"','text-anchor="start"'):'';
  return group(panel+rect(x,hero?y-121:y-65,64*smooth(age/.8),3,'#e7bd86')+
               (hero?rect(x,y+26,width*smooth(age/.9),1,'#b98f63'):'')+text+meta,
               'translate(0 0)',a);
}
const titleDefinitions='<defs><linearGradient id="captionShadow"><stop stop-color="#111722" stop-opacity=".70"/><stop offset=".70" stop-color="#17212a" stop-opacity=".32"/><stop offset="1" stop-color="#17212a" stop-opacity="0"/></linearGradient></defs>';

renderAt=function(time) {
  const n=Math.max(0,rebuildCues.findLastIndex(cue=>cue.at<=time));
  const c=rebuildCues[n], age=time-c.at;
  let s=staged(age,c);
  const crossfade=c.kind==='complete'||c.kind==='logo'?0.28:0;
  if(n>0&&age<crossfade){
    const prev=rebuildCues[n-1];
    s=staged(time-prev.at,prev)+group(s,'translate(0 0)',smooth(age/crossfade));
  }
  s+=rect(0,0,W,H,'url(#filmPaper)','opacity=".35"');
  s+=rect(0,0,W,H,'url(#vignette)','opacity=".39"');
  s+=titleGraphic(time);
  s+=rect(0,0,W,H,'#090e19',`opacity="${reveal(time,episodeDuration-.65,.65)}"`);
  document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${extraDefs}${titleDefinitions}${s}</svg>`;
  return true;
};

