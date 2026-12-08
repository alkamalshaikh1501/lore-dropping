// The numbers are surah:ayah. Timing is keyed to this episode's recorded recitation and explanation.
const ayahWindows=[
  [40.5,43.39,'19:56'],[44.63,47.15,'19:57'],
  [66.52,76.97,'19:56'],[93.8,100,'19:54'],[100,106.1,'19:55'],
  [129.31,134.35,'19:41'],[134.35,140,'19:42'],[160.90,170.1,'19:57'],
  [209.96,220.26,'19:58'],[274.05,285.9,'21:85'],
  [292.85,299.55,'21:83'],[299.55,306.08,'21:84'],
  [306.08,312.93,'21:85'],[401.2,414.25,'21:86'],
  [447.4,452.62,'21:85'],
  [715.8,723,'19:56'],[723,726.8,'19:57'],[728,734.27,'21:85'],
  [857.15,861.4,'7:59'],[862.2,871.3,'71:5'],[871.9,883.45,'71:7'],
  [896.83,904.75,'71:5']
];
const chapterNames={7:'SURAH AL-A’RAF',19:'SURAH MARYAM',21:'SURAH AL-ANBIYA',71:'SURAH NUH'};

function smallCaps(text,x,y,size,fill,space=3){
  return label(text,x,y,size,fill,{font:sans,space});
}
function ayahBoard(t,entry){
  const [start,end,ref]=entry;
  const verse=arabicVerses[ref];
  const existing=verses.find(c=>c[2].endsWith(' '+ref));
  const x=960;
  const long=verse.lines>=3;
  const english=existing?.[4]??['When he said to his father: Why do you worship what can neither hear nor see, nor help you in any way?'];
  const keyword=existing?.[3]??'A QUESTION TO HIS FATHER';
  const h=verse.height;
  const arabicTop=long?258:301+(verse.lines===1?72:30);
  let s=sky('night')+disk(1650,527,860,'url(#teal)',.76)+
    disk(207,546,826,'url(#violet)',.65)+motes(t-start,20,[0,0,W,H],'#ceac7e',3);
  s+=group(geometry(0,0,(t-start)*.11,.9),'translate(1800 540)',.64);
  s+=group(geometry(0,0,-(t-start)*.11,.9),'translate(120 540)',.60);
  s+=rect(160,77,1600,932,'#101b26','rx="18" stroke="#cba875" stroke-width="1.8" stroke-opacity=".60"')+
    rect(177,94,1566,898,'none','rx="12" stroke="#d5b689" stroke-width="1" stroke-opacity=".27"');
  s+=smallCaps(chapterNames[ref.split(':')[0]],x,163,39,'#fff1cf',5);
  s+=smallCaps(ref,x,220,41,'#f3d38c',3);
  s+=line('M314 244H789 M1131 244H1606','#d5b579',1.7,.74);
  const w=long?1400:1480;
  s+='<image x="'+(x-w/2)+'" y="'+arabicTop+'" width="'+w+'" height="'+(h*w/verse.width)+'" href="'+verse.image+'"/>';
  let englishTop=long?810:698;
  if(english.length){
    s+=smallCaps('ENGLISH MEANING'+(['7:59','19:58','21:83','21:84','71:7'].includes(ref)?' · EXCERPT':''),x,englishTop-43,21,'#b2cfca',3);
    const phrase=english.join(' ');
    const firstWords=[], secondWords=[];
    for(const token of phrase.split(' ')){
      const row=(firstWords.join(' ').length+token.length<86 && secondWords.length===0)?firstWords:secondWords;
      row.push(token);
    }
    for(const [i,row] of [firstWords,secondWords].entries()){
      if(row.length) s+=label(row.join(' '),x,englishTop+i*43,31,'#f4ead8',{space:.1});
    }
  }
  if(keyword){
    s+=line('M584 896H1336','#9cbdb2',1,.39);
    s+=smallCaps(keyword,x,952,33,'#f3d38c',4);
  }
  return s;
}

const doorAssets='<defs><linearGradient id="doorWood" x2="1" y2=".25"><stop stop-color="#231b1b"/><stop offset=".53" stop-color="#77583d"/><stop offset="1" stop-color="#362822"/></linearGradient><linearGradient id="doorWall" x2="1" y2=".2"><stop stop-color="#191d25"/><stop offset=".38" stop-color="#534941"/><stop offset=".7" stop-color="#282b30"/><stop offset="1" stop-color="#141d28"/></linearGradient><radialGradient id="beyondDoor"><stop stop-color="#d1e5dc" stop-opacity=".88"/><stop offset=".35" stop-color="#5f9eac" stop-opacity=".65"/><stop offset="1" stop-color="#252d4d" stop-opacity="0"/></radialGradient></defs>';
const doorRange = [
  [15.32,19.71,'approach'],[19.71,22.08,'bolt'],[22.08,24.21,'hinges'],[24.21,25.11,'reverse'],[25.11,31.68,'beyond'],
  [477.27,481.64,'approach'],[481.64,485.70,'bolt'],[485.70,488.75,'hinges'],[488.75,495.09,'reverse'],
  [564.81,571.74,'approach'],[571.74,579.45,'bolt'],[579.45,582.06,'hinges'],
  [582.06,584.63,'reverse'],[584.63,587.2,'beyond']
];

function doorOpening(t,phase){
  const x=960,y=990;
  const w=815,h=814;
  const outline=pointingArch(x,y,w,h);
  const outer=pointingArch(x,y,w+216,h+137);
  const mid=pointingArch(x,y,w+94,h+61);
  const open=smooth((t-.06)/1.94);
  const depth=phase==='reverse'?1:0;
  let s=sky('veil');
  if(phase==='bolt'){
    s=rect(-400,-250,2770,1640,'url(#doorWood)');
    s+=times(17,i=>{
      const left=-460+i*181;
      return line('M'+left+' -260 l133 1700','#160e0e',8,.68)+line('M'+(left+13)+' -260 l133 1700','#bd9564',2,.37);
    });
    s+=rect(0,421,1920,160,'#3d3938')+rect(0,425,1920,5,'#a68b66');
    const travel=136*smooth((t-.28)/.71);
    s+=rect(379-travel,473,721,63,'#a07d51','rx="15" stroke="#4e3b32" stroke-width="5"')+
      rect(420-travel,464,108,82,'#b79b66','rx="12" stroke="#453629" stroke-width="9"');
    s+=rect(1060,445,115,117,'#584841','rx="7" stroke="#b1946a" stroke-width="9"')+
      disk(1128,614,46,'#a08760')+disk(1128,614,34,'#2b2727');
    return oldCamera({x:107-t*37,y:-36,z:1.12,r:-9},s+disk(1350,425,386,'url(#amber)',.28));
  }
  if(phase==='beyond'){
    s=sky('veil')+disk(905,594,850,'url(#beyondDoor)',.92)+stars(74,t*.26,2,38);
    const shift=t*24;
    s+=path('M-400 1240Q363 876 1920 1003V1400H-400Z','#1d2c3b');
    s+=times(9,i=>{
      const y=669+i*42;
      return line('M-100 '+(y+56)+'Q875 '+(y-82)+' 2120 '+(y+84),'#d7d4bd',1.2,.06+i*.019);
    });
    return oldCamera({x:shift,y:11,z:1.08,r:0},s+motes(t,29,[0,130,W,H],'#e4dfbf',8));
  }
  s+=rect(-380,-250,2690,1590,'url(#doorWall)');
  s+=path('M-400 990H2340V1380H-400Z','url(#ground)');
  s+=times(9,i=>{
    const yy=102+i*102;
    return line('M-430 '+yy+'H2360','#b9a78f',2.25,.20);
  });
  s+=path(outer+' '+outline,'url(#plaster)','fill-rule="evenodd"')+
    path(mid+' '+outline,'#6e5947','fill-rule="evenodd"')+line(mid,'#b09871',5,.69);
  const openAmount=phase==='approach'?0:phase==='reverse'?.84+.14*smooth(t/1.1):open;
  const interior=rect(x-w/2,159,w,850,'#23374a')+
    disk(x,593,441,'url(#beyondDoor)',.85)+
    path('M490 908Q991 705 1430 912V1020H490Z','#4e646b','opacity=".56"')+
    line('M566 918Q946 838 1385 914','#d3c9ae',2,.39);
  const seenThrough=phase==='reverse'
    ? sky('earth-night')+disk(858,477,366,'url(#beyondDoor)',.42)+disk(851,429,34,'#f2dcad',.94)
      +ridge(14,700,'#8a9391',119,'#435063','#b1aaa1')+ridge(32,801,'#ab9f8b',96,'#303946','#9e824f')
    : interior;
  s+='<clipPath id="doorAperture"><path d="'+outline+'"/></clipPath><g clip-path="url(#doorAperture)">'+seenThrough;
  for(const side of [-1,1]){
    const pivot=x+side*w/2;
    const halfPath='M'+pivot+' '+y+' V583 Q'+pivot+' 390 '+x+' 178V'+y+'Z';
    const angle=openAmount*(Math.PI*.468);
    const foreshorten=Math.cos(angle);
    const shear=side*(depth===1?-1:1)*Math.sin(angle)*.19;
    let leaf=path(halfPath,'url(#doorWood)')+line(halfPath,'#b49a74',9,.75);
    const bars=times(7,i=>{
      const cx=pivot-side*(i+1)*56;
      return line('M'+cx+' 158V1007','#251c19',4,.59)+line('M'+(cx+3)+' 158V1007','#d3a775',1.9,.28);
    });
    const clip='leaf'+(side+1);
    leaf+='<clipPath id="'+clip+'"><path d="'+halfPath+'"/></clipPath>'+
      '<g clip-path="url(#'+clip+')">'+bars+rect(Math.min(pivot,x),653,w/2,28,'#aa8a59','opacity=".64"')+
      disk(x+side*47,685,21,'#c8a771')+disk(x+side*47,685,12,'#564535')+'</g>';
    s+=group(leaf,'translate('+pivot+' 0) matrix('+foreshorten+' '+shear+' 0 1 0 0) translate('+(-pivot)+' 0)');
  }
  s+='</g>';
  if(openAmount>.02){
    const spread=95+408*openAmount;
    s+=path('M'+(x-81*openAmount)+' '+y+'H'+(x+81*openAmount)+'L'+(x+spread)+' 1280H'+(x-spread)+'Z',
      '#e6ddb4','opacity="'+openAmount*.38+'"');
  }
  if(phase==='reverse'){
    s+=path('M-386-290H2420V1210H-386Z '+pointingArch(1135,1100,1680,1348),'#24272b','fill-rule="evenodd" opacity=".90"');
    s+=line(pointingArch(1135,1100,1670,1340),'#b29672',10,.45);
  }
  return oldCamera({
    x:phase==='approach'?-238+t*67:phase==='reverse'?210-t*48:Math.sin(t*.55)*32,
    y:phase==='approach'?31:phase==='reverse'?30:4,
    z:phase==='approach'?1.11:phase==='reverse'?1.17:1.04,
    r:phase==='approach'?-4+t*.37:phase==='reverse'?6:0
  },s);
}

const earlierRender=renderAt;
renderAt=function(t){
  const passage=ayahWindows.find(([a,b])=>t>=a&&t<b);
  const door=doorRange.find(([a,b])=>t>=a&&t<b);
  if(!passage&&!door) return earlierRender(t);
  let art=passage?ayahBoard(t,passage):doorOpening(t-door[0],door[2]);
  if(!passage) art+=headlines(t);
  document.getElementById('root').innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">'+defs+extraDefs+cinemaDefs+doorAssets+art+'</svg>';
  return true;
};
