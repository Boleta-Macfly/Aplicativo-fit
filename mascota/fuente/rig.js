const C={fur:'#30353d',furHi:'#5a626e',furSh:'#1f2329',skin:'#b3b9c2',skinHi:'#d6dbe1',skinSh:'#8b929d',line:'#0b0d10',rim:'#e3e7ec',hot:'#ff3b30',silver:'#dfe4ea',belt:'#15181c'};
const W=11;
const f=n=>n.toFixed(1);
const st=(w=W)=>`stroke="${C.line}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
function limb(a,b,r1,r2,bulge,fill,hiSide=1){
 const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
 const m=[a[0]+dx*.45,a[1]+dy*.45],k=(r1+r2)/2+bulge*2;
 const P=(p,r,s)=>[p[0]+nx*r*s,p[1]+ny*r*s];
 const A1=P(a,r1,1),B1=P(b,r2,1),B2=P(b,r2,-1),A2=P(a,r1,-1),c1=P(m,k,1),c2=P(m,k,-1);
 const d=`M${A1.map(f)} Q${c1.map(f)} ${B1.map(f)} A${r2} ${r2} 0 0 0 ${B2.map(f)} Q${c2.map(f)} ${A2.map(f)} A${r1} ${r1} 0 0 0 ${A1.map(f)}Z`;
 // brillo en el lado que mira arriba/izquierda
 const s=(nx*-.6+ny*-.8)>0?1:-1;
 const h=(t,r)=>f(a[0]+dx*t+nx*r*s)+','+f(a[1]+dy*t+ny*r*s);
 return `<path d="${d}" fill="${fill}" ${st()}/>`+
 `<path d="M${h(.18,r1*.62)} Q${h(.45,(r1+r2)/2*.72+bulge*.8)} ${h(.72,r2*.66)}" fill="none" stroke="${fill===C.hot?'#ff8a80':C.furHi}" stroke-width="13" stroke-linecap="round"/>`;
}
const cap=(x1,y1,x2,y2,w,fill)=>`<path d="M${x1},${y1}L${x2},${y2}" stroke="${C.line}" stroke-width="${w+W*1.7}" stroke-linecap="round"/><path d="M${x1},${y1}L${x2},${y2}" stroke="${fill}" stroke-width="${w}" stroke-linecap="round"/>`;
function hand(type,p,ang,flip=1){
 let g='';
 const wrap=`<rect x="-50" y="-2" width="100" height="44" rx="14" fill="${C.belt}" ${st()}/><path d="M-44,13H44M-44,28H44" stroke="${C.silver}" stroke-width="6"/>`;
 if(type==='open'){
  g+=cap(-36,-75,-58,-128,25,C.skin)+cap(-12,-82,-19,-146,26,C.skin)+cap(14,-82,20,-146,26,C.skin)+cap(38,-74,58,-126,24,C.skin)+cap(40,-30,84,-62,28,C.skin);
  g+=`<path d="M-54,-8 C-68,-62 -44,-94 0,-94 C46,-94 66,-60 52,-8 Q0,14 -54,-8Z" fill="${C.skin}" ${st()}/>`;
  g+=`<path d="M-30,-52 Q0,-34 30,-56 M22,-22 Q8,-40 22,-58" fill="none" stroke="${C.skinSh}" stroke-width="7" stroke-linecap="round"/>`;
 }else{
  if(type==='point') g+=cap(-24,-70,-30,-158,29,C.skin);
  g+=`<path d="M-60,-20 C-68,-84 -44,-104 0,-104 C46,-104 68,-84 60,-20 Q0,16 -60,-20Z" fill="${C.skin}" ${st()}/>`;
  for(let i=type==='point'?1:0;i<4;i++) g+=`<rect x="${-58+i*29.5}" y="-98" width="29" height="54" rx="14" fill="${C.skin}" ${st(8)}/><path d="M${-49+i*29.5},-86h9" stroke="${C.skinHi}" stroke-width="7" stroke-linecap="round"/>`;
  g+=cap(46,-34,-8,-34,24,C.skin);
 }
 return `<g transform="translate(${f(p[0])},${f(p[1])}) rotate(${f(ang)}) scale(${flip},1)">${g}${wrap}</g>`;
}
function arm(p,side){ // side -1 izq de imagen, 1 der
 const S=[500+side*236,462],{e,h,hand:t='fist',hot}=p;
 const ang=Math.atan2(h[0]-e[0],-(h[1]-e[1]))*180/Math.PI;
 const upper=limb(S,e,88,66,20,hot?C.hot:C.fur);
 const n=[Math.cos(ang*Math.PI/180),Math.sin(ang*Math.PI/180)];
 const fore=limb(e,h,70,46,20,C.fur);
 const x=k=>500+side*k;
 const delt=`<path d="M${x(150)},410 C${x(196)},338 ${x(322)},346 ${x(336)},462 C${x(332)},540 ${x(262)},568 ${x(214)},540 C${x(184)},508 ${x(180)},452 ${x(150)},410Z" fill="${C.fur}" ${st()}/><path d="M${x(214)},388 Q${x(290)},380 ${x(308)},446" fill="none" stroke="${C.furHi}" stroke-width="16" stroke-linecap="round"/><path d="M${x(222)},520 Q${x(226)},470 ${x(204)},436" fill="none" stroke="${C.furSh}" stroke-width="9" stroke-linecap="round"/>`;
 return {upper,fore,delt,hand:hand(t,h,ang+(p.tw||0),p.flip??side)};
}
function leg(side,atras){
 const x=s=>500+side*s;
 return `<path d="M${x(6)},812 C${x(60)},770 ${x(180)},770 ${x(192)},850 C${x(200)},930 ${x(186)},985 ${x(178)},1040 L${x(66)},1040 C${x(60)},980 ${x(44)},930 ${x(6)},890Z" fill="${C.fur}" ${st()}/>
 <path d="M${x(158)},850 Q${x(172)},910 ${x(158)},960" fill="none" stroke="${C.furHi}" stroke-width="14" stroke-linecap="round"/>
 <path d="M${x(70)},985 l${side*14},22 l${side*12},-20 l${side*14},24 l${side*14},-22 l${side*14},22 l${side*12},-20" fill="none" stroke="${C.furSh}" stroke-width="8" stroke-linejoin="round"/>
 <path d="M${x(44)},1088 C${x(34)},1040 ${x(80)},1018 ${x(124)},1020 C${x(190)},1020 ${x(236)},1046 ${x(232)},1088 Q${x(228)},1104 ${x(206)},1104 L${x(66)},1104 Q${x(48)},1104 ${x(44)},1088Z" fill="${C.skin}" ${st()}/>
 ${(atras?[]:[78,112,146,180]).map(k=>`<path d="M${x(k+10)},1102v-24" ${st(8)}/>`).join('')}
 <path d="M${x(92)},1042 Q${x(130)},1030 ${x(170)},1044" fill="none" stroke="${C.skinHi}" stroke-width="10" stroke-linecap="round"/>`;
}
const cuerpo=()=>`<path d="M330,372 C236,410 206,520 240,606 C272,690 340,722 344,800 C346,850 420,880 500,880 C580,880 654,850 656,800 C660,722 728,690 760,606 C794,520 764,410 670,372 C600,330 400,330 330,372Z" fill="${C.fur}" ${st()}/>${[-1,1].map(s=>{const x=k=>500+s*k;return `<path d="M${x(236)},580 Q${x(210)},664 ${x(156)},712" fill="none" stroke="${C.furHi}" stroke-width="13" stroke-linecap="round"/><path d="M${x(196)},580 Q${x(180)},640 ${x(142)},676" fill="none" stroke="${C.furSh}" stroke-width="10" stroke-linecap="round"/>`}).join('')}`;
const trapecios=()=>`<path d="M410,226 C372,236 330,244 292,284 C262,316 240,344 236,400 C290,424 340,440 400,452 L600,452 C660,440 710,424 764,400 C760,344 738,316 708,284 C670,244 628,236 590,226Z" fill="${C.fur}" ${st()}/>${[-1,1].map(s=>{const x=k=>500+s*k;return `<path d="M${x(160)},270 Q${x(200)},282 ${x(230)},326" fill="none" stroke="${C.furHi}" stroke-width="16" stroke-linecap="round"/><path d="M${x(134)},322 Q${x(170)},330 ${x(192)},378" fill="none" stroke="${C.furSh}" stroke-width="10" stroke-linecap="round"/>`}).join('')}`;
function torso(){return `
 ${cuerpo()}${trapecios()}
 <path d="M372,560 C368,650 392,720 398,776 L602,776 C608,720 632,650 628,560Z" fill="${C.skin}" ${st(9)}/>
 <path d="M500,585V770 M418,640Q458,656 494,644 M582,640Q542,656 506,644 M414,702Q458,718 494,706 M586,702Q542,718 506,706" fill="none" stroke="${C.line}" stroke-width="8" stroke-linecap="round"/>
 <path d="M428,612q22,8 42,6 M428,676q22,8 42,6 M532,618q22,2 42,-6 M532,682q22,2 42,-6" fill="none" stroke="${C.skinHi}" stroke-width="9" stroke-linecap="round"/>
 ${[-1,1].map(s=>{const x=k=>500+s*k;return `<path d="M${x(2)},430 C${x(40)},408 ${x(150)},402 ${x(176)},462 C${x(190)},540 ${x(140)},600 ${x(80)},600 C${x(36)},600 ${x(4)},580 ${x(2)},548Z" fill="${C.skin}" ${st()}/><path d="M${x(20)},572 C${x(70)},592 ${x(140)},566 ${x(162)},506" fill="none" stroke="${C.skinSh}" stroke-width="13" stroke-linecap="round"/>`}).join('')}
 <path d="M362,450 Q398,428 446,436 M536,436 Q570,430 592,436" fill="none" stroke="${C.skinHi}" stroke-width="14" stroke-linecap="round"/>`}
function belt(){return `<path d="M334,768 Q500,806 666,768 L664,836 Q500,876 336,836Z" fill="${C.belt}" ${st()}/><path d="M346,786 Q500,820 654,786 M346,824 Q500,862 654,824" fill="none" stroke="#59616c" stroke-width="5" stroke-dasharray="14 10"/>
 <rect x="436" y="778" width="128" height="86" rx="18" fill="${C.silver}" ${st()}/><path d="M452,794h74" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
 <path d="M462,824h76 M474,806v36 M526,806v36 M460,814v20 M540,814v20" stroke="${C.line}" stroke-width="10" stroke-linecap="round"/>`}
function head(face,tilt=0){
 const F={
 feliz:{brow:[[-108,-40],[-58,-40],[-12,-12]],eye:.8,look:[0,4],mouth:`<path d="M-74,74 Q0,98 74,74 Q66,150 0,152 Q-66,150 -74,74Z" fill="#5a1418" ${st()}/><path d="M-66,80 Q0,102 66,80 L61,100 Q0,118 -61,100Z" fill="#fff"/><path d="M-36,138 Q0,112 36,138 Q0,154 -36,138Z" fill="#e8555a"/>`},
 grito:{brow:[[-112,-46],[-56,-30],[-8,4]],eye:.72,look:[0,4],mouth:`<path d="M-66,82 Q0,58 66,82 Q82,156 0,160 Q-82,156 -66,82Z" fill="#5a1418" ${st()}/><path d="M-60,84 Q0,64 60,84 L56,102 Q0,88 -56,102Z" fill="#fff"/><path d="M-56,88l8,30l14,-32Z M56,88l-8,30l-14,-32Z" fill="#fff"/><path d="M-38,146 Q0,116 38,146 Q0,160 -38,146Z" fill="#e8555a"/>`},
 serio:{brow:[[-112,-40],[-56,-28],[-8,4]],eye:.6,look:[0,6],mouth:`<path d="M-66,116 Q0,82 66,116" fill="none" ${st(13)}/><path d="M-34,136 Q0,122 34,136" fill="none" stroke="${C.skinSh}" stroke-width="9" stroke-linecap="round"/>`},
 esfuerzo:{brow:[[-110,-42],[-56,-30],[-8,3]],eye:.66,look:[0,-2],mouth:`<rect x="-66" y="78" width="132" height="50" rx="22" fill="#fff" ${st()}/><path d="M-60,103H60 M-33,80V126 M0,80V126 M33,80V126" stroke="${C.line}" stroke-width="7"/>`}}[face];
 const b=F.brow, bp=s=>`M${s*b[0][0]},${b[0][1]} Q${s*b[1][0]},${b[1][1]} ${s*b[2][0]},${b[2][1]}`;
 return `<g transform="translate(500,276) rotate(${tilt}) scale(.9) translate(0,-6)">
 ${[-1,1].map(s=>`<ellipse cx="${s*142}" cy="14" rx="32" ry="40" fill="${C.skin}" ${st()}/><path d="M${s*150},-4 q${s*-20},16 ${s*-2},36" fill="none" stroke="${C.skinSh}" stroke-width="9" stroke-linecap="round"/>`).join('')}
 <path d="M-128,120 C-160,40 -150,-60 -104,-116 C-84,-150 -66,-172 -46,-184 L-34,-168 L-14,-204 L4,-178 L30,-200 L38,-172 C66,-160 88,-140 104,-116 C150,-60 160,40 128,120 C90,180 -90,180 -128,120Z" fill="${C.fur}" ${st()}/>
 <path d="M-100,-84 Q-80,-128 -44,-146" fill="none" stroke="${C.furHi}" stroke-width="16" stroke-linecap="round"/>
 <path d="M0,-52 C-40,-84 -112,-74 -120,-14 C-124,22 -108,40 -100,58 C-118,96 -100,172 0,174 C100,172 118,96 100,58 C108,40 124,22 120,-14 C112,-74 40,-84 0,-52Z" fill="${C.skin}" ${st()}/>
 <path d="M-104,-36 Q-80,-64 -40,-54" fill="none" stroke="${C.skinHi}" stroke-width="12" stroke-linecap="round"/>
 ${[-1,1].map(s=>`<g transform="translate(${s*50},2)"><clipPath id="e${face}${s}"><ellipse rx="31" ry="${34}"/></clipPath><ellipse rx="31" ry="34" fill="#fff" ${st(9)}/><circle cx="${F.look[0]-s*7}" cy="${F.look[1]+2}" r="14" fill="${C.line}"/><circle cx="${F.look[0]-s*7+5}" cy="${F.look[1]-4}" r="5" fill="#fff"/></g>`).join('')}
 <path d="${bp(1)}" fill="none" stroke="${C.line}" stroke-width="42" stroke-linecap="round"/><path d="${bp(-1)}" fill="none" stroke="${C.line}" stroke-width="42" stroke-linecap="round"/>
 <path d="${bp(1)}" fill="none" stroke="${C.furSh}" stroke-width="24" stroke-linecap="round"/><path d="${bp(-1)}" fill="none" stroke="${C.furSh}" stroke-width="24" stroke-linecap="round"/>
 <path d="M-46,56 C-50,30 -24,24 0,34 C24,24 50,30 46,56 C40,72 18,66 0,60 C-18,66 -40,72 -46,56Z" fill="${C.skinSh}" ${st(9)}/><ellipse cx="-22" cy="51" rx="11" ry="8" fill="${C.line}"/><ellipse cx="22" cy="51" rx="11" ry="8" fill="${C.line}"/>
 ${F.mouth}</g>`}
function bar(y){const pl=(x,h,w)=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="10" fill="#6d7580" ${st()}/><path d="M${x-w/4},${y-h/2+16}v${h-32}" stroke="#aab1bb" stroke-width="6" stroke-linecap="round"/>`;
 return `<path d="M-26,${y}H1026" stroke="${C.line}" stroke-width="32" stroke-linecap="round"/><path d="M-26,${y}H1026" stroke="${C.silver}" stroke-width="13" stroke-linecap="round"/>${pl(52,200,40)}${pl(8,150,32)}${pl(948,200,40)}${pl(992,150,32)}`}
function espalda(){const P='#b9c0c9',PH='#e4e8ed',PS='#8a929d';return `${cuerpo()}${trapecios()}
 <path d="M500,452 C420,456 330,470 262,520 C262,600 330,680 372,762 Q500,800 628,762 C670,680 738,600 738,520 C670,470 580,456 500,452Z" fill="${P}" ${st(9)}/>
 <path d="M500,300V752" stroke="${C.line}" stroke-width="10" stroke-linecap="round"/>
 ${[-1,1].map(s=>{const x=k=>500+s*k;return `<path d="M${x(14)},640 C${x(60)},560 ${x(120)},520 ${x(196)},498 M${x(20)},742 C${x(40)},690 ${x(80)},640 ${x(150)},612 M${x(46)},498 Q${x(104)},500 ${x(130)},474" fill="none" stroke="${C.line}" stroke-width="8" stroke-linecap="round"/><path d="M${x(40)},628 Q${x(90)},572 ${x(160)},542 M${x(30)},540V590 M${x(52)},726 Q${x(74)},684 ${x(112)},662" fill="none" stroke="${PH}" stroke-width="13" stroke-linecap="round"/>`}).join('')}
 <path d="M334,768 Q500,806 666,768 L664,836 Q500,876 336,836Z" fill="${C.belt}" ${st()}/><path d="M346,786 Q500,820 654,786 M346,824 Q500,862 654,824" fill="none" stroke="#59616c" stroke-width="5" stroke-dasharray="14 10"/>`}
const nuca=()=>`<g transform="translate(500,276) scale(.9) translate(0,-6)">${[-1,1].map(s=>`<ellipse cx="${s*142}" cy="14" rx="30" ry="38" fill="${C.skinSh}" ${st()}/>`).join('')}<path d="M-128,110 C-160,40 -150,-60 -104,-116 C-84,-150 -66,-172 -46,-184 L-34,-168 L-14,-204 L4,-178 L30,-200 L38,-172 C66,-160 88,-140 104,-116 C150,-60 160,40 128,110 Q60,150 0,150 Q-60,150 -128,110Z" fill="${C.fur}" ${st()}/><path d="M0,-150V60 M-60,86l16,22l16,-20l14,22l14,-22l16,22l16,-20l14,18" fill="none" stroke="${C.furSh}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M-100,-84 Q-80,-128 -44,-146" fill="none" stroke="${C.furHi}" stroke-width="16" stroke-linecap="round"/></g>`;
function gorila(p){
 if(p.atras){const L=arm(p.L,-1),R=arm(p.R,1);return `<g filter="url(#rim)">${leg(-1,1)}${leg(1,1)}${L.fore}${R.fore}${L.hand}${R.hand}${L.upper}${R.upper}${espalda()}${L.delt}${R.delt}${nuca()}</g>`}
 const L=arm(p.L,-1),R=arm(p.R,1),fr=a=>a.upper+a.fore;
 const body=`${leg(-1)}${leg(1)}${p.back?L.upper+R.upper:''}${torso()}${belt()}${p.back?'':L.upper+R.upper}${L.delt}${R.delt}${p.headFront===false?head(p.face,p.tilt):''}${p.bar?'':L.fore+R.fore}${p.headFront===false?'':head(p.face,p.tilt)}${p.bar?L.fore+R.fore+bar(p.bar):''}${L.hand}${R.hand}`;
 return `<g filter="url(#rim)"><g transform="translate(0,0)">${body}</g></g>`}
const defs=`<defs><filter id="rim" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="7" result="d"/><feGaussianBlur in="d" stdDeviation="1.2" result="s"/><feComponentTransfer in="s" result="t"><feFuncA type="linear" slope="6" intercept="-2.5"/></feComponentTransfer><feFlood flood-color="${C.rim}"/><feComposite in2="t" operator="in" result="r"/><feMerge><feMergeNode in="r"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
const m=p=>[1000-p[0],p[1]];
const poses={
 saludar:{face:'feliz',tilt:-4,L:{e:[160,618],h:[292,742],flip:1},R:{e:[884,560],h:[884,350],hand:'open',flip:-1}},
 celebrar:{face:'grito',tilt:0,L:{e:[84,462],h:[140,278],flip:1},R:{e:[916,462],h:[860,278],flip:-1}},
 regañar:{face:'serio',tilt:4,L:{e:[160,618],h:[292,742],flip:1},R:{e:[884,590],h:[838,408],hand:'point',flip:1}},
 dominante:{face:'serio',tilt:0,L:{e:[142,640],h:[176,822],flip:1},R:{e:[858,640],h:[824,822],flip:-1}},
 pecho:{face:'grito',tilt:-3,L:{e:[136,640],h:[322,548],flip:1},R:{e:[892,600],h:[752,440],flip:-1}},
 espalda:{atras:true,L:{e:[84,462],h:[140,278],flip:1},R:{e:[916,462],h:[860,278],flip:-1}},
};
const curl=t=>{const a=Math.PI*(0.04+t*0.92),e=[204-8*t,652],len=175-10*t;
 const h=[e[0]-34-22*Math.sin(a)-10*t,e[1]+len*Math.cos(a)];
 const d=Math.hypot(h[0]-e[0],h[1]-e[1]),y=h[1]+52*(h[1]-e[1])/d;const m=p=>[1000-p[0],p[1]];
 return {face:t>.4?'esfuerzo':'serio',L:{e,h,hot:t>.25,flip:1},R:{e:m(e),h:m(h),hot:t>.25,flip:-1},bar:y}};
const svg=(p,bg='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -72 1100 1265" width="1000" height="1150">${defs}${bg}${gorila(p)}</svg>`;
module.exports={svg,poses,curl,gorila,defs,C};
