
const regionCodes=['RUS','UKR','BLR','EST','LVA','LTU','MDA','GEO','ARM','AZE','KAZ','UZB','TKM','KGZ','TJK'];
const regionNames={RUS:'RUSSIA',UKR:'UKRAINE',BLR:'BELARUS',EST:'ESTONIA',LVA:'LATVIA',LTU:'LITHUANIA',KAZ:'KAZAKHSTAN',IND:'INDIA'};
const regionColors=['#ae5049','#e1ae60','#a5b79e','#93b6c1','#7290aa','#c1969d','#a2ad86','#d69777','#b290a4','#b1a07e','#7089a6','#8fb7ae','#c6a07e','#d39583','#9ba6b9'];
const pointsOfInterest={Moscow:[37.61,55.76],Kyiv:[30.52,50.45],Minsk:[27.56,53.90],AlmaAta:[76.89,43.24],Delhi:[77.21,28.63],Berlin:[13.40,52.52],Foros:[33.78,44.39],Pripyat:[30.06,51.41]};
const projection=([lng,lat])=>[350+(lng+11)*7.5,877-(lat-27)*14.3];

function outline(t,c){
 const split=['split','cis','recognition','arsenals','baltic','ukraine'].includes(c.prop);
 const focus=c.prop==='baltic'?['EST','LVA','LTU']:c.prop==='ukraine'?['UKR']:c.prop==='cis'?['RUS','BLR','UKR','KAZ','ARM','AZE','MDA','UZB','TKM','KGZ','TJK']:
    c.prop==='arsenals'?['RUS','UKR','BLR','KAZ']:c.prop==='india'?['IND','RUS']:regionCodes;
 let s=sceneFill('panel')+dot(861,486,869,'url(#cyan)',.21);
 s+=seq(14,i=>l(`M-100 ${112+i*82}H2150`,'#9fb4ba',1,.12))+
    seq(18,i=>l(`M${-200+i*128} -90V1200`,'#9fb4ba',1,.12));
 for(const [code,pathData] of Object.entries(mapPaths)){
   const i=regionCodes.indexOf(code);
   const united=i>=0&&!split;
   const fill=united?'#ad524c':i>=0?(focus.includes(code)?regionColors[i]:'#47505f'):focus.includes(code)?'#b78460':'#344b57';
   const edge=united?'#d58572':'#8c9da6';
   s+=p(pathData,fill,`stroke="${edge}" stroke-opacity=".77" stroke-width="${i>=0?1.55:.77}" fill-rule="evenodd"`);
 }
 const [mx,my]=projection(pointsOfInterest.Moscow);
 const spot=(which,label)=>{const [x,y]=projection(pointsOfInterest[which]);return dot(x,y,35+10*Math.sin(t*2),'url(#lamp)',.69)+dot(x,y,7,gold)+tx(label,x+18,y-12,25,gold,'start',700,2)};
 if(c.prop==='india'){
   const [x,y]=projection(pointsOfInterest.Delhi);
   s+=l(`M${mx} ${my}Q${mx+110} ${my-110} ${x} ${y}`,gold,4,.77)+spot('Delhi','DELHI');
 }
 if(c.prop==='ukraine') s+=spot('Kyiv','KYIV');
 if(c.prop==='almaty') s+=spot('AlmaAta','ALMA-ATA');
 if(c.prop==='crimea') s+=spot('Foros','FOROS');
 if(c.prop==='belarus') s+=spot('Minsk','MINSK');
 if(c.prop==='chernobyl') s+=spot('Pripyat','CHERNOBYL');
 if(c.prop==='berlin') s+=spot('Berlin','BERLIN');
 if(c.prop==='arsenals') s+=spot('Kyiv','UKRAINE')+spot('Minsk','BELARUS')+spot('AlmaAta','KAZAKHSTAN');
 s+=spot('Moscow','MOSCOW');
 if(c.prop==='split'||c.prop==='cis'||c.prop==='baltic'){
   for(const [code,coord] of Object.entries({RUS:[79,60],UKR:[31,46.9],BLR:[28,52],KAZ:[72,48]})) {
    const [x,y]=projection(coord);
    if(focus.includes(code)) s+=tx(regionNames[code],x,y,22,'#ffecd4','middle',700,2);
   }
 }
 const tight=c.angle==='close';
 let art=cam(s,{x:tight?-368+t*10:-30+t*12,y:tight?-51:-16,z:tight?1.36:1.075,rot:0});
 art+=tx('PRESENT-DAY BOUNDARIES FOR REFERENCE',1817,1030,16,'#b7c8ce','end',600,2);
 return art;
}

function meeting(t,c){
 const noct=c.mode!=='day';
 const bg=sceneFill(noct?'office':'ds')+dot(1160,328,692,'url(#lamp)',noct?.43:.66);
 const side=c.angle==='reverse'?-1:1;
 let s=bg+seq(10,i=>r(i*235-260,84,192,522,'#433f47',`stroke="#82685a" stroke-width="2" stroke-opacity=".55"`));
 if(c.prop==='lodge'){
   s=sceneFill('ns')+
      seq(24,i=>{const xx=i*111-321,y=630+rnd(i+c.seed)*194;return p(`M${xx} ${y-378}l-77 302h40l-76 134h216l-85-134h40Z`,i%3?'#243a3d':'#405653')} )+
      p('M276 687L960 313 1637 687Z','#563c39')+
      r(357,681,1205,361,'#724d3d')+
      seq(10,i=>l(`M363 ${683+i*38}h1198`,'#372a2b',5,.75))+
      seq(5,i=>r(490+i*218,736,112,101,'#face92','stroke="#4f3837" stroke-width="9"'))+
      p('M-400 1005Q332 930 716 990Q1255 965 2200 982V1500H-400Z','#696f79')+snow(t,c.seed,65);
   return cam(s,{x:-92+t*23,y:74,z:1.19,rot:-2});
 }
 if(c.prop==='hall'){
   const v=960+side*(160-t*18), h=480;
   s=sceneFill('office')+p(`M-700 1450L${v} ${h} 2600 1450Z`,'url(#floor)');
   for(let i=8;i>=0;i--){
     const q=((i+.5+t*.31)%9)/9;
     const z=q*q,w=376+1770*z,b=h+116+960*z,hh=320+1250*z;
     const xx=v+(960-v)*z;
     s+=l(`M${xx-w/2} ${b}v${-hh}H${xx+w/2}v${hh}`,'#a48265',3+26*z,.31+.57*z)+
        dot(xx-w*.46,b-hh*.46,49+144*z,'url(#lamp)',.51+.34*z);
   }
   if(c.who==='both'){
     s+=actor('gorb',1150,644,.77,t,{seated:false})+
       actor('yeltsin',829,664,.83,t,{turn:-1,arms:'point',mood:'angry'});
   }
   return cam(s,{x:-40+side*t*12,y:26,z:1.075,rot:side*3});
 }
 const sceneWho=c.who||'both';
 s+=r(674,75,648,407,'url(#window)','stroke="#7e7063" stroke-width="12"')+
     dot(946,225,252,'url(#lamp)',.53);
 if(sceneWho!=='us') s+=flag(382,287,.8,'ussr',t)+flag(1502,287,.8,'russia',t);
 if(sceneWho==='us'){
   s+=flag(746,391,1.12,'india',t)+flag(1180,391,1.12,'ussr',t)+
      p('M264 831L1463 753 1840 984H82Z','url(#table)')+
      g(docBody(true),'translate(992 677) rotate(-8) scale(.57 .28)')+
      pen(1067,743,.79,11);
 } else if(c.prop==='chamber'){
   s+=seq(4,i=>{
    const y=478+i*102;
    return el(960,y,690+i*41,180,'#564346',.74)+seq(13,j=>{
      const x=218+j*122, tr=Math.sin(t*.5+j)*7;
      return actor(j%4===0?'bush':'kr',x,y-65+tr,.33+i*.024,t+i,{seated:true,turn:j%2?1:-1});
    });
   });
   s+=p('M723 906L818 688H1105L1197 907Z','url(#wood)')+r(723,902,475,204,'url(#table)')+
     actor('kr',962,572,.82,t,{talk:true,seated:true});
 } else {
   const first=sceneWho==='belavezh'?'kravchuk':'gorb';
   const second='yeltsin';
   s+=actor(first,557,630,1.14,t,{seated:true,talk:true,arms:c.prop==='treaty'?'rest':'point'})+
     actor(second,1346,630,1.19,t,{seated:true,turn:-1,talk:false,arms:c.prop==='treaty'?'rest':'point',mood:'angry'});
   if(c.prop==='treaty') s+=actor(sceneWho==='belavezh'?'shushkevich':'kr',958,576,1.10,t,{seated:true,turn:1,talk:false});
   s+=p('M294 754L1476 747 1811 986H114Z','url(#table)')+p('M114 985H1811V1200H114Z','url(#wood)')+
     l('M130 986H1805','#e1b07b',6,.57)+g(docBody(true),'translate(1010 809) scale(.38 .15)')+
     el(570,817,23,32,'#6b9494',.72)+el(1410,817,24,32,'#6b9494',.74);
 }
 return cam(s,{x:c.angle==='close'?side*(254-t*16):side*t*18-31,y:c.angle==='close'?31:0,z:c.angle==='close'?1.43:1.075,rot:side*(c.angle==='dutch'?6:1.7)});
}

function objectGraphic(t,c){
 let s=sceneFill('panel')+dot(1130,501,740,'url(#cyan)',.53)+seq(23,i=>l(`M-340 ${187+i*46}H2218`,'#b0c4b6',1,.09));
 const gX=1110,gY=628;
 if(c.prop==='studio'){
   s+=studioCamera(gX,gY,2.18,t)+dot(1130,476,285,'url(#redlight)',.36);
 } else if(c.prop==='space'){
   const ey=770;
   s+=dot(1018,ey,427,'#315474')+dot(1018,ey,447,'none')+
     seq(9,i=>el(1018,ey,65+i*46,424,'none').replace('/>',' stroke="#84b6bd" stroke-width="2" stroke-opacity=".37"/>'))+
     seq(23,i=>dot(-200+rnd(i*7)*2400,rnd(i*91)*700,.8+rnd(i)*2,'#e6d3b1',.67));
   const q=t*.72;
   s+=g(p('M-116-51H76L135-28V38L76 65H-116Z','url(#metal)')+
      dot(69,5,74,'#b9b1a2')+dot(71,-15,50,'#d6c4a6',.56)+dot(118,-1,22,'#506878')+
      l('M-84-49l-67-55m99 59l-18-87m-10 184l-78 58m111-53l-11 66','#aeb5b3',5),
      `translate(${1018+Math.cos(q)*485} ${593+Math.sin(q)*197}) rotate(${30+q*42}) scale(.82)`);
 } else if(c.prop==='tanks'){
   const tread=p('M-268 69H253Q331 69 327 120Q320 176 259 176H-266Q-334 169-331 123Q-335 75-268 69Z','#252a2f');
   let shape=tread+seq(9,i=>dot(-248+i*65,123,28,i%2?'#6c7968':'#565f59'))+
     p('M-306 77L-269 0H210L307 76Z','#747d69')+p('M-173-2L-129-99H132L198-1Z','#9a9a73')+
     p('M81-57l342-52 5 23 -341 65Z','#969478');
   const x=943+Math.sin(t*.31)*107;
   s=skyline(t,c.mode!=='day',c.seed)+g(shape,`translate(${x} 784) scale(1.32)`);
   if(c.who==='yeltsin') s+=actor('yeltsin',x+13,507,.92,t,{seated:true,arms:'point',talk:true});
   else s+=g(shape,`translate(${x-540} 738) scale(.69)`);
 } else if(c.prop==='reactor'){
   s=skyline(t,true,c.seed)+rectFacade()+
   dot(1407,472,430,'url(#redlight)',.68+.2*Math.sin(t*.7))+
   seq(13,i=>el(1071+i*32,305+rnd(i+c.seed)*135-Math.sin(t*.32+i)*29,49+rnd(i)*72,26+rnd(i+3)*57,'#525363',.28));
 } else if(c.prop==='scales'){
   const a=Math.sin(t*.53+c.seed)*8;
   s+=l('M960 362v459m-126 3h252','#d3ad72',13,.88)+
    g(l('M501 494H1420 M584 491l-82 196h167l-80-196 m740 0l-78 196h170l-83-196',gold,8,.91)+
    p('M496 687H679q-26 81-93 78q-66 0-90-78ZM1241 687H1428q-23 77-92 78q-75 0-95-78Z','#ad925f'),
    `rotate(${a} 960 494)`);
 } else if(c.prop==='calendar'){
   const day=c.extra||'25';
   s+=r(660,246,600,620,'#e9d6b2','rx="23"')+r(660,245,600,142,'url(#red)','rx="23"')+
      tx('DECEMBER',960,344,63,'#fff0d1','middle',700,5)+
      tx(day,960,697,286,'#242837','middle',700,3)+
      tx('1991',960,792,52,'#63565a','middle',700,4);
 } else if(c.prop==='portrait'){
   const slug=c.who||'gorb';
   s+=dot(1132,510,572,'url(#lamp)',.44)+actor(slug,1172,580,2.08,t,{seated:false,talk:false});
 } else if(c.prop==='seal'){
   s+=g(docBody(true,'DECLARATION'),'translate(1192 570) rotate(-10) scale(.83)')+
      dot(1342,736,126,'#974d49')+dot(1342,736,99,'#c8745e')+
      tx('142',1342,760,72,'#f0b889','middle',700,1);
 } else if(c.prop==='keys'){
   s+=g(l('M-42-36a65 65 0 1 0 91 79l270 -2v-58h-81v32h-62v-28H31','#d8ab68',16,.85)+
         el(-20,-7,25,21,'#47423e'),'translate(1064 603) rotate(-15)');
   s+=hand(776+t*20,708,.86,t);
 } else {
   s+=g(docBody(true),'translate(1110 566) rotate(9) scale(.86)');
 }
 return cam(s,{x:c.angle==='close'?190-t*15:42+Math.sin(t*.5)*41,y:-12,z:c.angle==='close'?1.25:1.07,rot:c.angle==='dutch'?-4:0});
}

function rectFacade(){return r(514,622,1087,285,'#51545c')+r(1108,356,104,528,'#565c64')+r(1260,422,135,470,'#53515a')+l('M530 728H1519 M536 846H1541','#a88472',6,.34)}
function data(t,c){
 const dataSets={
  vote:[['YES',90.3,'90.3%'],['OTHER',9.7,'9.7%']],
  gdp:[['FORMER SOVIET AREA',51,'≈ 51%'],['ARMENIA',63,'≈ 63%'],['LITHUANIA',40,'≈ 40%'],['RUSSIA',40,'≈ 40%']],
  nations:[['SIGNED AT BELAVEZHA',3,'3'],['JOINED AT ALMA-ATA',8,'+8'],['CIS PARTICIPANTS',11,'11']],
  paths:[['REFORMED UNION',66,'GORBACHEV'],['RUSSIAN SOVEREIGNTY',84,'YELTSIN'],['INDEPENDENCE',96,'UKRAINE']]
 };
 let s=sceneFill('panel')+dot(193,447,916,'url(#cyan)',.33);
 if(c.prop==='clock') return details(t,{...c,prop:'clock'});
 if(c.prop==='count'){
  const x=333,y=395, how=String(c.extra??'15'), v=Number(how), z=cap(t/2.2);
  s+=tx(how,x,y+214,245,gold,'start',700,4);
  s+=seq(Math.min(30,v),i=>g(r(0,0,71,44,i%3?'#b69674':'#c6b7a3','rx="9"'),'translate('+(916+(i%5)*119)+' '+(390+Math.floor(i/5)*71)+')',.18+.8*ease(z*1.9-i*.04)));
  return s;
 }
 const rows=dataSets[c.prop]||dataSets.paths;
 const highest=Math.max(...rows.map(([,n])=>n),c.prop==='vote'?100:0);
 s+=rows.map(([name,n,display],i)=>{
  const y=402+i*111, a=ease((t-i*.18)/1.46), w=n/highest*845*a;
  return tx(name,274,y-13,29,white,'start',700,1.5)+
      r(275,y+7,845,26,'#263948','rx="8"')+
      r(275,y+7,w,26,i%2?ice:gold,'rx="8"')+
      g(tx(display,1166,y+37,47,i%2?ice:gold,'start',700,1),'translate(0 0)',.22+.78*a);
 }).join('');
 if(c.prop==='gdp') s+=tx('ESTIMATES CITED IN THE NARRATION',278,998,22,'#b9c5c7','start',600,2);
 return s;
}

const renderers={city:kremlin,office,desk:details,tv:crt,people:crowd,map:outline,meeting,object:objectGraphic,data};
function headline(c,t){
 const a=ease((t+.03)/.34);
 if(!c.head) return '';
 const main=c.head.split('|'), max=Math.max(...main.map(s=>s.length));
 const size=Math.min(max>29?63:max>22?72:max>15?83:100,Math.floor(1460/(Math.max(max,1)*.66)));
 const x=c.titleSide==='right'?1792:100, anchor=c.titleSide==='right'?'end':'start';
 const y=c.scene==='data'?214:199;
 const backWidth=Math.min(1490,Math.max(360,max*size*.66+64));
 const bx=c.titleSide==='right'?x-backWidth+38:x-38;
 const yy=y-125;
 let s=r(bx,yy,backWidth,main.length*size+124,'#101923','rx="8" opacity=".84"')+
 l(`M${anchor==='start'?x:x-78} ${yy+27}h${78*a}`,c.color==='red'?red:gold,3.6,.89);
 s+=main.map((phrase,i)=>tx(phrase,x,y+i*(size+5),size,c.color==='red'?red:white,anchor,700,1.2)).join('');
 if(c.sub) s+=tx(c.sub,x,y+(main.length-1)*(size+5)+52,27,gold,anchor,700,2.8);
 return g(s,`translate(0 ${-15*(1-a)})`,a);
}
function finalLogo(t,duration){
 return sceneFill('panel')+dot(960,430,597,'url(#lamp)',.57)+
   '<image xlink:href="'+logoHref+'" x="853" y="260" width="214" height="214"/>'+
   tx('LORE DROPPING',960,567,71,white,'middle',700,9)+
   tx('COULD THE SOVIET UNION HAVE SURVIVED?',960,655,31,gold,'middle',700,4)+
   useful(t,34,20,40,1885,1000,177);
}

function renderAt(time){
 const index=Math.max(0,cuts.findLastIndex(c=>c.at<=time));
 const c=cuts[index], t=time-c.at;
 let visual=c.scene==='end'?finalLogo(t,episodeDuration-c.at):renderers[c.scene](t,c);
 visual+=r(0,0,W,H,'url(#grain)','opacity=".31"')+r(0,0,W,H,'url(#vignette)','opacity=".55"');
 visual+=headline(c,t);
 const fade=ease((time-(episodeDuration-.65))/.65);
 if(fade) visual+=r(0,0,W,H,'#0c1420',`opacity="${fade}"`);
 document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${visual}</svg>`;
 return true;
}

