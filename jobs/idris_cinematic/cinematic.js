const cream='#fff2d3', sunGold='#f2ce81', mint='#abe0d8';
const cinemaDefs='<defs><linearGradient id="cinemaPanel"><stop stop-color="#09151e"/><stop offset="1" stop-color="#132a35" stop-opacity=".91"/></linearGradient><radialGradient id="seaLight"><stop stop-color="#c4f5e6" stop-opacity=".64"/><stop offset=".34" stop-color="#7cbfce" stop-opacity=".34"/><stop offset="1" stop-color="#43638b" stop-opacity="0"/></radialGradient><radialGradient id="cinemaGlow"><stop stop-color="#fbdda0" stop-opacity=".88"/><stop offset=".29" stop-color="#d9a96e" stop-opacity=".43"/><stop offset="1" stop-color="#c28f77" stop-opacity="0"/></radialGradient></defs>';
const verses=[
  [66.86,77.05,'MARYAM 19:56','SIDDIQ  /  TRUTHFULNESS',['Remember Idris in the Book.','He was a man of truth','and a prophet.'],'book'],
  [94.4,100,'MARYAM 19:54','TRUE TO HIS PROMISE',['Remember Ismail in the Book.','He was true to his promise,','a messenger and a prophet.'],'book'],
  [100,106.75,'MARYAM 19:55','PRAYER &amp; CHARITY',['He told his family to pray','and give zakah, and was','pleasing to his Lord.'],'hall'],
  [129.75,135.2,'MARYAM 19:41','TRUTHFULNESS',['Remember Ibrahim in the Book.','He was a man of truth','and a prophet.'],'book'],
  [160.91,169.1,'MARYAM 19:57','A HIGH STATION',['And We raised him','to a high station.'],'cliff'],
  [210.73,218.05,'MARYAM 19:58','PROSTRATION',['When the verses of the Most','Merciful were recited to them,','they fell down in prostration','and wept.'],'hall'],
  [274.6,285.8,'AL-ANBIYA 21:85','PATIENCE',['And remember Ismail, Idris,','and Dhul-Kifl. All were','among the patient.'],'three'],
  [293.18,299.75,'AL-ANBIYA 21:83','MERCY',['Adversity has touched me,','and You are the Most','Merciful of the merciful.'],'lamp'],
  [300.45,305.9,'AL-ANBIYA 21:84','ANSWERED',['So We answered him and','removed the adversity','that afflicted him.'],'river'],
  [404.24,413.06,'AL-ANBIYA 21:86','MERCY',['We admitted them into','Our mercy. They were','among the righteous.'],'hall'],
  [857.33,861.12,'AL-A’RAF 7:59','WORSHIP',['O my people, worship Allah.','You have no god besides Him.'],'hall'],
  [862.42,871,'NUH 71:5','NIGHT AND DAY',['My Lord, I called my people','night and day.'],'river'],
  [872.5,880.6,'NUH 71:7','TURNING AWAY',['Whenever I called them so','You might forgive them, they','put their fingers in their ears','and covered themselves.'],'hall']
];

const inserts=[
 [9.46,12.07,'cliff'],[12.07,15.32,'river'],[15.32,19.71,'hall'],[19.71,22.08,'lock'],
 [22.08,25.11,'hall'],[25.11,31.68,'rings'],[31.68,35.28,'portrait'],[35.28,39.63,'book'],
 [51.12,57.39,'book'],[57.39,61.35,'seal'],[79.05,85.4,'portrait'],[116.15,122.23,'seal'],
 [151.59,160.91,'cliff'],[169.1,175.08,'cliff'],[192.81,200.58,'hall'],[201.8,209.9,'book'],
 [218.05,225.67,'river'],[233.85,240.93,'aerial'],[256.02,261.7,'lock'],[265.65,273.75,'river'],
 [285.8,293.18,'lamp'],[306.15,310.4,'book'],[326.31,332.25,'aerial'],[344.82,350.9,'aerial'],
 [356.45,363.5,'river'],[368.76,376.7,'hall'],[378.15,383.1,'lamp'],[397.14,404.24,'book'],
 [415.14,420.02,'cliff'],[426.35,435.19,'river'],[441.39,446.9,'portrait'],[450,457.77,'seal'],
 [457.77,467.52,'hall'],[467.52,477.27,'orbit'],[477.27,481.64,'lock'],[481.64,485.7,'hall'],
 [485.7,495.09,'rings'],[495.09,504.15,'orbit'],[504.15,513.27,'hall'],[513.27,523.23,'cliff'],
 [523.23,531.51,'rings'],[531.51,538.5,'first'],[546,551.82,'second'],[551.82,556.59,'third'],
 [556.59,564.81,'orbit'],[564.81,571.74,'lock'],[571.74,579.45,'hall'],[579.45,587.2,'fourth'],
 [587.2,595.65,'portrait'],[595.65,602.31,'signal'],[602.31,608.1,'signal'],[625.49,634.01,'rings'],
 [642.83,649.43,'orbit'],[656.59,662.09,'book'],[662.09,669.11,'signal'],[684.41,689.63,'orbit'],
 [704.21,712.1,'seal'],[712.1,719.06,'book'],[726.89,734.57,'rings'],[740.12,745.4,'river'],
 [750.57,756.2,'portrait'],[759.05,766.79,'aerial'],[789.47,797.87,'hall'],[806.94,813.83,'portrait'],
 [826.96,837.65,'river'],[837.65,847.3,'book'],[880.6,886.16,'hall'],[886.16,896.84,'river'],
 [904.64,912.74,'cliff']
];

function word(s,x,y,size,color=cream,spacing=0,font=sans) {
  return label(s,x,y,size,color,{font,space:spacing}).replace('text-anchor="middle"','text-anchor="start"');
}

function hall(t,seed) {
  const vx=960+Math.sin(seed)*270+Math.sin(t*.7)*143;
  const vy=439+Math.cos(t*.52+seed)*64;
  let s=sky('veil')+disk(vx,vy,810,'url(#cinemaGlow)',.58);
  s+=path('M-400 1420L960 430 2320 1420Z','#2e3133');
  s+=times(17,i=>silk('M'+(-540+i*190)+' 1370L'+vx+' '+vy,'#cca879',3,.36));
  s+=times(14,i=>{
    const q=((i+t*.83)%14)/14, y=vy+1040*q*q;
    return silk('M-400 '+y+'h2710','#c5aa7b',1+q*5,.12+.36*q);
  });
  s+=times(11,i=>{
    const q=((10-i+t*.66)%11)/11, d=q*q, x=vx+(960-vx)*d;
    const y=vy+171+1270*d, w=228+2300*d,h=376+1440*d;
    const arch=pointingArch(x,y,w,h), outside=pointingArch(x,y,w+65*d+8,h+48*d+6);
    return path(outside+' '+arch,'url(#plaster)','fill-rule="evenodd" opacity="'+Math.min(.98,q*3.3)+'"')+
      silk(arch,cream,3+19*d,Math.min(.86,q*1.9))+
      disk(x-w*.5,y-h*.36,24+220*d,'url(#cinemaGlow)',.85*d);
  });
  return oldCamera({x:Math.sin(t*.6)*48,y:-10,z:1.1+t*.021,r:Math.sin(seed)*5},s+motes(t,24,[440,200,1040,720],sunGold,19));
}

function special(t,kind,seed) {
  const p=Math.sin(t*.59+seed);
  const side=seed%2?'left':'right';
  if(kind==='hall') return hall(t,seed);
  if(kind==='book'||kind==='seal'||kind==='lamp'||kind==='lock'){
    const names={book:'folio',seal:'seal',lamp:'lamp',lock:'lock'};
    const c={kind:names[kind],seed,frame:seed%6===4?'right':seed%3===0?'center':side,mode:'dusk',prop:'glint'};
    let s=metal(t,c)+disk(side==='left'?521:1380,350,530,'url(#cinemaGlow)',.29+.13*p);
    s+=motes(t,17,[0,70,W,H],'#e8c798',14);
    return oldCamera({x:48*p,y:kind==='lock'?82:11,z:(kind==='lock'?1.47:1.13)+t*.031,r:(seed%2?-11:10)+p*3},s);
  }
  if(kind==='portrait'){
    const reveal=seed===8||seed===9;
    const x=reveal?1438:seed%2?1350:577;
    const mode=seed%3?'dawn':'dusk';
    const c={seed,kind:'ridge',mode,frame:side,prop:'reed'};
    const scale=seed%2?1.88:1.57;
    const s=dunes(t,c)+disk(x+190,432,620,'url(#cinemaGlow)',.59)+
      path('M-700 1370Q502 1031 1120 1090Q1455 1074 2380 1100V1460H-700Z','#343d3b')+
      idris(x,1080,t,reveal?1.82:scale,reveal?false:seed%2===0)+times(17,i=>stem(-97+i*127,1130,t,i,1.23));
    return oldCamera({x:p*44,y:20-t*7,z:1.12+t*.024,r:p*2},s);
  }
  if(['cliff','river','aerial'].includes(kind)){
    const shape={cliff:'ledge',river:'ford',aerial:'furrow'};
    const c={kind:shape[kind],frame:side,mode:kind==='river'?(seed%2?'rain':'night'):'dawn',seed,prop:kind==='river'?'rainlines':'wheat'};
    let s=vista(t,c);
    if(kind==='river') s+=branches(t,c,side==='right'?136:1800,1217,3.1,'olives');
    if(kind==='aerial') s+=times(21,i=>{
      const y=650+i*28;
      return silk('M-500 '+(y+135)+'Q386 '+(y-220)+' 1200 '+(y+57)+'T2460 '+(y-205),'#f5d59c',2+i%5,.29);
    });
    return oldCamera({x:side==='left'?t*18:-t*17,y:kind==='cliff'?98-t*27:kind==='aerial'?155+t*12:43,
      z:(kind==='aerial'?1.36:1.14)+t*.029,r:(kind==='aerial'?12:kind==='river'?-7:6)+p*2},
      s+foreground(t,c));
  }
  let s=sky('veil')+stars(100,t*.59,2,seed)+disk(1210,545,810,'url(#seaLight)',.77);
  const heaven=['first','second','third','fourth'].indexOf(kind)+1;
  if(heaven){
    const cx=heaven%2?1080:1320;
    s+=times(heaven+1,i=>{
      const d=(heaven-i)*.27+1+t*.033;
      const arch=pointingArch(cx,1140,480*d,710*d);
      return silk(arch,i%2?mint:sunGold,3+i,.86)+silk(arch,i%2?mint:sunGold,23,.11);
    });
    s+=times(heaven,i=>starMark(cx+160*(i-(heaven-1)/2),426+32*Math.abs(i-(heaven-1)/2),20,t,i));
    if(heaven===4){
      const open=201*smooth(t/2.1);
      s+=path('M'+cx+' 422L'+(cx+open)+' 1214H'+(cx-open)+'Z','url(#amber)')+
        disk(cx,717,400+open,'url(#cinemaGlow)',.88);
    }
  } else if(kind==='signal') {
    const x=593+p*84,y=636+p*45;
    s+=disk(x,y,450,'url(#cinemaGlow)',.78)+disk(x+726,y-50,460,'url(#ice)',.76);
    s+=times(7,i=>{
      const r=37+((i*35+t*68)%295);
      return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+r*.72+'" fill="none" stroke="'+sunGold+'" opacity=".35" stroke-width="2"/>';
    });
    s+=silk('M'+x+' '+y+'Q960 382 '+(x+726)+' '+(y-50),cream,4,.72);
  } else {
    s+=times(15,i=>{
      const d=((i+t*.85)%15)/15, r=52+1051*d*d;
      if(kind==='orbit'){
        return '<ellipse cx="'+(1000+145*p*d)+'" cy="'+(630+95*d)+'" rx="'+r+'" ry="'+(r*.26)+'" fill="none" stroke="'+(i%2?mint:sunGold)+'" opacity="'+(.18+d*.48)+'" stroke-width="'+(1+d*7)+'"/>';
      }
      return group(star8(r,i%2?mint:sunGold,1+d*7),'translate('+(980+p*99*d)+' 520) rotate('+(t*10+d*71)+') scale(1 .72)',.13+.36*d);
    });
    if(kind==='three') s+=times(3,i=>starMark(1100+i*228,695-i*100,48,t,i*7));
  }
  return oldCamera({x:94*p,y:-24-t*7,z:1.04+t*.04,r:Math.sin(seed)*9+p*4},s);
}

function verseScene(t,c) {
  const [start,end,ref,key,lines,kind]=c;
  const age=t-start, left=1-smooth(age/.34);
  const seed=Math.round(start)%30;
  let s=kind==='book'||kind==='lamp'?special(age,kind,seed%6===4?seed:seed+((4-seed%6+6)%6)):special(age,kind,seed);
  const panel='M-90 182Q469 158 1057 168L1141 196 1040 918Q442 975-90 875Z';
  let words=path(panel,'url(#cinemaPanel)')+silk('M94 260H843',sunGold,2,.67);
  words+=word('QURAN',94,238,24,mint,5)+word(ref,94,322,49,sunGold,2)+word(['MARYAM 19:58','AL-ANBIYA 21:83','AL-ANBIYA 21:84','AL-A’RAF 7:59','NUH 71:5','NUH 71:7'].includes(ref)?'ENGLISH MEANING • EXCERPT':'ENGLISH MEANING',95,377,22,'#d6ddd1',4);
  words+=lines.map((s,i)=>{
    const d=1-smooth((age-.07*i)/.39);
    return group(word(s,95,462+i*72,50,i===lines.length-1?sunGold:cream,0,serif),'translate('+(-22*d)+' 0)',1-d*.67);
  }).join('');
  words+=silk('M95 777H841',mint,2,.38)+word(key,95,853,key.length>16?52:75,sunGold,2);
  return s+group(words,'translate('+(-105*left)+' 0)',1-.62*left);
}

const extraHeadlines=[
  [22.25,25.04,'THE DOOR OPENS','THE NIGHT OF MI’RAJ',0],
  [72.45,76.90,'SIDDIQ','TRUTHFULNESS  /  QURAN 19:56',0],
  [327.6,333.1,'PATIENCE','SURAH AL-ANBIYA  /  21:85',0],
  [417.2,423.7,'MERCY','SURAH AL-ANBIYA  /  21:86',0],
  [645.8,651.4,'SALAM','A GREETING OF PEACE',0],
  
  [896.1,902.15,'NIGHT AND DAY','SURAH NUH  /  71:5',0]
];
function headlines(t) {
  const cue=extraHeadlines.find(([a,b])=>t>=a&&t<b)||editorial.find(([a,b])=>t>=a&&t<b);
  if(!cue) return '';
  const [start,end,name,ref,hero]=cue;
  const y=hero?449:252,a=smooth((t-start)/.37),b=smooth((end-t)/.42);
  const size=hero?106:name.length>27?55:74;
  const w=Math.max(568,Math.min(1170,name.length*size*.66)+142);
  const panel=path('M-170 '+(y-143)+'L'+w+' '+(y-151)+'L'+(w-71)+' '+(y+74)+'H-170Z','url(#cinemaPanel)','opacity=".82"');
  return group(panel+silk('M91 '+(y-104)+'h'+(142*a),mint,4,.92)+word(name,91,y,size,cream,hero?2.2:.4)+
    word(ref,92,y+53,25,sunGold,3),'translate('+(-61*(1-a))+' 0)',a*b);
}

renderAt=function(t){
  const idx=Math.max(0,rebuildCues.findLastIndex(c=>c.at<=t));
  const c=rebuildCues[idx], age=t-c.at;
  const verse=verses.find(([a,b])=>t>=a&&t<b);
  const insert=inserts.findIndex(([a,b])=>t>=a&&t<b);
  let art;
  if(verse) art=verseScene(t,verse);
  else if(insert>=0) art=special(t-inserts[insert][0],inserts[insert][2],insert+2);
  else if(c.prop) {
    const dir=c.frame==='left'?-1:1;
    const zoom=idx%3===0?1.18:1.06;
    art=oldCamera({x:dir*age*14,y:idx%4===0?92-age*18:-36+age*4,z:zoom+age*.019,r:dir*(idx%3+1.6)},staged(age,c));
  } else art=staged(age,c);
  art+=rect(0,0,W,H,'url(#filmPaper)','opacity=".28"');
  art+=rect(0,0,W,H,'url(#vignette)','opacity=".49"');
  if(!verse) art+=headlines(t);
  art+=rect(0,0,W,H,'#090e19','opacity="'+reveal(t,episodeDuration-.65,.65)+'"');
  document.getElementById('root').innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">'+defs+extraDefs+cinemaDefs+art+'</svg>';
  return true;
};
