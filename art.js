// Pictures: everything is drawn in pebble units. Shaft on top (rows 0-31), 9x8 blocks of 4x4 units below.
const W=36,H=64,COLS=9,ROWS=8,B=4,TOP=32,TAU=Math.PI*2;

const THEMES=[
 {name:'Alte Burg',brick:'#e08a30',line:'#99501a',rim:'#ffc94a',rimD:'#8f5a0c',inner:'#2a1a14',room:'#4a2c20',roomL:'#2a1710',dark:'#5a2410',deep:'#2b1009',mid:'#8a3a18',css:'#f2b632',tile:'#e9dfd6',
  peb:i=>[32,7,58+i*4],threat:'spikes',root:196,scale:[0,2,4,7,9,12,14,16],chords:[0,-3,5,7]},
 {name:'Eishöhle',brick:'#5fa9d0',line:'#2f6e98',rim:'#e6f8ff',rimD:'#3a7ba8',inner:'#0d2338',room:'#1f4a6b',roomL:'#0f2a42',dark:'#123f63',deep:'#071d30',mid:'#24699a',css:'#a9e2fb',tile:'#e2eef5',
  peb:i=>[205,45,70+i*3.4],threat:'ice',root:220,scale:[0,3,5,7,10,12,15,17],chords:[0,-4,3,-2]},
 {name:'Drachenvulkan',brick:'#7a3b34',line:'#3d1613',rim:'#ff9a35',rimD:'#7d1f0a',inner:'#1e0b0a',room:'#48201a',roomL:'#220c0a',dark:'#48120f',deep:'#200605',mid:'#8a2a18',css:'#ff8a2a',tile:'#e2d3cb',
  peb:i=>i%4===3?[18,95,52]:[12,10,30+i*4],threat:'fire',root:164.8,scale:[0,1,4,5,7,8,12,13],chords:[0,1,-2,0]},
 {name:'Schleimsumpf',brick:'#78923f',line:'#435522',rim:'#e3d264',rimD:'#5f5418',inner:'#121d15',room:'#2c4427',roomL:'#18281a',dark:'#23401f',deep:'#0e1d0d',mid:'#4a7030',css:'#d8c75a',tile:'#e4e6d2',
  peb:i=>[i%2?38:75,20,42+i*4],threat:'slime',root:174.6,scale:[0,2,3,7,9,12,14,15],chords:[0,5,-2,3]},
 {name:'Geisterschloss',brick:'#8672b8',line:'#483975',rim:'#cbb8ff',rimD:'#4a3a80',inner:'#150f26',room:'#30245a',roomL:'#171030',dark:'#33255f',deep:'#140d2b',mid:'#5b449f',css:'#b79cff',tile:'#e6e0f2',
  peb:i=>i%4===1?[265,45,64]:[255,12,36+i*4],threat:'ghost',root:185,scale:[0,2,3,6,7,11,12,14],chords:[0,-1,3,-4]}];

const ROOF=[[37,11.7],[10.3,17],[9.9,18],[10.6,18.9],[37,18.9]];
const oct=(x,y,r)=>Array.from({length:8},(_,i)=>[x+r*Math.cos((i+.5)*TAU/8),y+r*Math.sin((i+.5)*TAU/8)]);
const SHAPES=[
 [[[-1,4.9],[22.4,9.1],[23,10],[22.4,10.9],[-1,10.9]]],
 [[[-1,2.6],[12.6,7.4],[13.2,8.2],[12.6,9],[-1,9]],[[37,2.6],[20.8,7.4],[20.2,8.2],[20.8,9],[37,9]]],
 [oct(7,6,1.7),oct(14.5,9.6,1.7),oct(21.5,5.4,1.7),oct(29.5,7.4,1.7),oct(5.5,13.5,1.7)],
 [[[18,2.2],[27.5,5.8],[18,9.2],[8.5,5.8]]],
 [[[37,3],[13.2,7.1],[12.6,7.9],[13.2,8.7],[37,8.7]]]];
const inside=(p,x,y)=>{let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r};

const COL=['#e3202f','#22a52b','#f6a713','#2f7df0'],DARK=['#8f0d1a','#0f6118','#a85f00','#12479c'],LITE=['#ff8b8f','#8be67d','#ffe07a','#a5d0ff'];
const poly=(x,p)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath()};
const fillP=(x,c,p)=>{x.fillStyle=c;poly(x,p);x.fill()};
const oval=(x,c,a,b,r,q=r,rot=0)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,r,q,rot,0,TAU);x.fill()};
const rr=(x,c,a,b,w,h,r)=>{x.fillStyle=c;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
const grad=(x,y0,y1,...c)=>{const G=x.createLinearGradient(0,y0,0,y1);c.forEach((q,i)=>G.addColorStop(i/(c.length-1),q));return G};
const hash=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5;return v-Math.floor(v)};

function bricks(x,x0,y0,x1,y1,fill,line,tint=.12){
  x.fillStyle=fill;x.fillRect(x0,y0,x1-x0,y1-y0);
  for(let y=y0,i=0;y<y1;y+=1.7,i++)for(let a=x0-(i%2?1.7:0);a<x1;a+=3.4){
    const q=hash(a,y);x.fillStyle=q>.5?`rgba(255,255,255,${(q-.5)*tint*2})`:`rgba(0,0,0,${(.5-q)*tint*2.4})`;x.fillRect(a,y,3.4,1.7);
    x.fillStyle='#ffffff22';x.fillRect(a+.15,y+.12,3.1,.18)}
  x.strokeStyle=line;x.lineWidth=.17;x.beginPath();
  for(let y=y0,i=0;y<y1;y+=1.7,i++){x.moveTo(x0,y);x.lineTo(x1,y);for(let a=x0+(i%2?1.7:3.4);a<x1;a+=3.4){x.moveTo(a,y);x.lineTo(a,Math.min(y1,y+1.7))}}x.stroke()}

// ---------- block pictures (4x4 units) ----------
const ICON=[
 x=>poly(x,[[1.15,.75],[2.85,.75],[3.5,1.6],[2,3.4],[.5,1.6]]),
 x=>{x.beginPath();for(const[a,b]of[[2,1.2],[1.25,2.1],[2.75,2.1]]){x.moveTo(a+.76,b);x.arc(a,b,.76,0,TAU)}x.moveTo(1.85,2);x.lineTo(2.15,2);x.lineTo(2.45,3.45);x.lineTo(1.6,3.45);x.closePath()},
 x=>poly(x,[[.55,1.1],[1.35,1.95],[2,.65],[2.65,1.95],[3.45,1.1],[3.15,3.25],[.85,3.25]]),
 x=>{x.beginPath();x.moveTo(2,.45);x.bezierCurveTo(2.5,1.4,3.25,1.8,3.25,2.4);x.arc(2,2.25,1.25,.1,Math.PI-.1);x.bezierCurveTo(.75,1.8,1.5,1.4,2,.45)}];
const DETAIL=[
 x=>{fillP(x,'#ffb3b5',[[1.3,.9],[2.7,.9],[2.35,1.55],[1.65,1.55]]);fillP(x,'#ff5a66',[[1.65,1.6],[2.35,1.6],[2,3.1]]);fillP(x,'#b81222',[[2.45,1.6],[3.35,1.6],[2.05,3.2]]);fillP(x,'#ff7a80',[[.7,1.55],[1.2,.95],[1.55,1.55]])},
 x=>{for(const[a,b]of[[1.8,1],[1.05,1.9],[2.55,1.9]])oval(x,'#d3ffc4aa',a,b,.28,.2,-.5)},
 x=>{x.fillStyle='#c97d08';x.fillRect(.9,2.65,2.2,.22);oval(x,'#e3202f',2,2.3,.26);oval(x,'#2f7df0',1.3,2.35,.17);oval(x,'#2f7df0',2.7,2.35,.17);oval(x,'#fff3b0',2,.75,.2)},
 x=>{oval(x,'#e6f4ffcc',1.45,2.15,.22,.45,.25);oval(x,'#ffffffaa',1.55,2.85,.13)}];
function plate(x,c='#e9dfd6'){
  rr(x,'#0006',.04,.1,3.92,3.9,.5);rr(x,'#8d8078',.06,.06,3.88,3.88,.5);rr(x,c,.08,.06,3.84,3.62,.48);
  x.fillStyle=grad(x,.25,3.6,'#00000026','#0000000d');x.beginPath();x.roundRect(.32,.3,3.36,3.2,.32);x.fill();rr(x,'#ffffff80',.5,.1,3,.12,.06)}
const TILES={
 icon:k=>x=>{plate(x,theme.tile);x.lineJoin='round';
  x.save();x.translate(0,.16);ICON[k](x);x.fillStyle=x.strokeStyle='#0004';x.lineWidth=.35;x.stroke();x.fill();x.restore();
  ICON[k](x);x.strokeStyle=DARK[k];x.lineWidth=.34;x.stroke();x.fillStyle=grad(x,.6,3.4,LITE[k],COL[k],COL[k],DARK[k]);x.fill();DETAIL[k](x)},
 rocketH:x=>{rr(x,'#3b2a86',.06,.06,3.88,3.88,.5);rr(x,grad(x,0,3.8,'#8a78ff','#5540c9'),.08,.06,3.84,3.62,.48);
  fillP(x,'#ffe07a',[[1.5,1.1],[2.5,1.1],[2.7,.75],[1.3,.75]]);fillP(x,'#ffe07a',[[1.5,2.9],[2.5,2.9],[2.7,3.25],[1.3,3.25]]);
  rr(x,'#0005',.95,1.35,2.1,1.55,.2);fillP(x,'#c4121f',[[1.05,1],[1.05,3],[.15,2]]);fillP(x,'#c4121f',[[2.95,1],[2.95,3],[3.85,2]]);
  rr(x,grad(x,1.2,2.8,'#fff','#fff','#c9cfe0'),1,1.2,2,1.6,.2);oval(x,'#2f7df0',2,2,.45);oval(x,'#a5d0ff',1.88,1.86,.17)},
 rocketV:x=>{x.translate(4,0);x.rotate(Math.PI/2);TILES.rocketH(x)},
 bomb:x=>{rr(x,'#6b1f0a',.06,.06,3.88,3.88,.5);rr(x,grad(x,0,3.8,'#ffb04a','#e2601a'),.08,.06,3.84,3.62,.48);
  x.strokeStyle='#fff0c8';x.lineWidth=.22;x.lineCap='round';x.beginPath();x.moveTo(2.4,1.2);x.quadraticCurveTo(2.7,.4,3.2,.75);x.stroke();
  oval(x,'#0004',1.95,2.45,1.32,1.2);const G=x.createRadialGradient(1.4,1.7,.1,1.9,2.2,1.4);G.addColorStop(0,'#8d93b5');G.addColorStop(.4,'#2f3350');G.addColorStop(1,'#0d0e1c');oval(x,G,1.9,2.2,1.28);
  rr(x,'#474c70',1.95,.88,.75,.45,.12);oval(x,'#ffffffcc',1.4,1.65,.28,.18,-.6);oval(x,'#ffe07a',3.25,.75,.3);oval(x,'#fff',3.25,.75,.14)},
 orb:x=>{rr(x,'#1d1440',.06,.06,3.88,3.88,.5);rr(x,grad(x,0,3.8,'#4a3a9a','#241a58'),.08,.06,3.84,3.62,.48);
  ['#ff4a5a','#ffb21c','#ffe84a','#4fd64a','#3aa0ff','#b05cff'].forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.moveTo(2,1.95);x.arc(2,1.95,1.45,i*TAU/6,(i+1)*TAU/6+.02);x.fill()});
  const G=x.createRadialGradient(1.6,1.5,.1,2,1.95,1.5);G.addColorStop(0,'#ffffffee');G.addColorStop(.35,'#ffffff44');G.addColorStop(.8,'#0000');G.addColorStop(1,'#0006');oval(x,G,2,1.95,1.45)},
 crate:x=>{rr(x,'#4a2408',.06,.06,3.88,3.88,.35);rr(x,'#b8722e',.1,.06,3.8,3.65,.3);x.strokeStyle='#7a4316';x.lineWidth=.13;x.beginPath();for(const a of[1.3,2.6]){x.moveTo(a,.3);x.lineTo(a,3.5)}x.stroke();
  x.strokeStyle='#d99a50';x.lineWidth=.62;x.strokeRect(.42,.38,3.16,3);x.beginPath();x.moveTo(.6,3.2);x.lineTo(3.4,.6);x.stroke();x.strokeStyle='#7a4316';x.lineWidth=.1;x.strokeRect(.75,.72,2.5,2.32);for(const a of[.42,3.58])for(const b of[.38,3.38])oval(x,'#5a2f0c',a,b,.12)},
 iron:x=>{TILES.crate(x);rr(x,'#4d5864d9',.06,.06,3.88,3.7,.35);x.fillStyle=grad(x,0,3.7,'#c9d3dd','#717c88');for(const a of[.55,2.75])x.fillRect(a,.06,.7,3.65);x.fillRect(.1,1.5,3.8,.75);for(const a of[.9,3.1])for(const b of[.5,1.87,3.25])oval(x,'#414a54',a,b,.16)},
 goo:x=>{rr(x,'#1f5a0c',.06,.2,3.88,3.75,1);rr(x,grad(x,0,3.8,'#c4f04a','#5fae1c'),.1,.1,3.8,3.55,1);oval(x,'#efffb0',1.1,.7,.5,.22,-.4);
  for(const a of[1.3,2.6]){oval(x,'#fff',a,1.7,.5,.55);oval(x,'#1b2a08',a+.08,1.8,.23,.28)}x.strokeStyle='#23500c';x.lineWidth=.2;x.lineCap='round';x.beginPath();x.arc(1.95,2.5,.55,.2,Math.PI-.2);x.stroke()},
 dove:x=>{rr(x,'#1c5c8c',.06,.06,3.88,3.88,.5);rr(x,grad(x,0,3.8,'#8fdcff','#3a96d8'),.08,.06,3.84,3.62,.48);
  x.fillStyle='#0003';x.beginPath();x.ellipse(2.1,2.75,1.2,.55,0,0,TAU);x.fill();fillP(x,'#dfe9f2',[[2.7,2.1],[3.65,1.75],[3.55,2.6]]);oval(x,'#fff',2.1,2.2,1.05,.72,.1);oval(x,'#fff',1.25,1.5,.58);
  x.fillStyle='#e8f1f8';x.beginPath();x.moveTo(1.6,2.2);x.quadraticCurveTo(1.9,.4,3.4,.55);x.quadraticCurveTo(3.2,2,2.6,2.6);x.closePath();x.fill();x.strokeStyle='#9fb6c9';x.lineWidth=.1;x.stroke();fillP(x,'#ff9a1c',[[.75,1.4],[.2,1.65],[.8,1.75]]);oval(x,'#1c2430',1.1,1.42,.11);rr(x,'#e3202f',.75,1.95,1,.22,.1)},
 candle:x=>{rr(x,'#2b1d55',.06,.06,3.88,3.88,.5);rr(x,grad(x,0,3.8,'#7a63c4','#3f2f7d'),.08,.06,3.84,3.62,.48);const G=x.createRadialGradient(2,1.1,0,2,1.1,1.9);G.addColorStop(0,'#ffe9a0cc');G.addColorStop(1,'#ffe9a000');x.fillStyle=G;x.fillRect(.1,.1,3.8,3.5);
  oval(x,'#c97d08',2,3.15,1.15,.3);rr(x,'#fff4dc',1.45,1.75,1.1,1.45,.15);rr(x,'#e0cfae',2.15,1.75,.4,1.45,.15);x.fillStyle='#ff9a1c';x.beginPath();x.moveTo(1.6,1.45);x.quadraticCurveTo(1.6,.9,2,.35);x.quadraticCurveTo(2.45,.9,2.4,1.45);x.quadraticCurveTo(2,1.8,1.6,1.45);x.fill();oval(x,'#fff3b0',2,1.35,.2,.32)},
 spuk:x=>{x.globalAlpha=.5;rr(x,'#a883ff',.08,.06,3.84,3.62,.48);x.globalAlpha=1;x.strokeStyle='#e9dcff';x.lineWidth=.18;x.setLineDash([.5,.35]);x.beginPath();x.roundRect(.25,.22,3.5,3.3,.4);x.stroke();x.setLineDash([])},
 ice:x=>{x.globalAlpha=.72;rr(x,grad(x,0,4,'#e8faff','#8fd4f5','#c4edff'),.04,.04,3.92,3.92,.4);x.globalAlpha=1;x.strokeStyle='#fff';x.lineWidth=.16;x.strokeRect(.2,.2,3.6,3.6);x.lineWidth=.12;x.beginPath();x.moveTo(.5,1.8);x.lineTo(1.8,.5);x.moveTo(.5,2.5);x.lineTo(1.1,1.9);x.moveTo(2.4,3.6);x.lineTo(3,2.6);x.lineTo(3.6,2.4);x.stroke()}};

// ---------- king's room ----------
function roomBack(x){
  bricks(x,13,19,W,30,theme.room,theme.roomL,.2);
  x.fillStyle=grad(x,19,30,'#000c','#0002','#0004');x.fillRect(13,19,23,11);
  if(theme.threat==='ice'){for(let i=0;i<11;i++)fillP(x,i%2?'#cfeefc':'#8fcbe8',[[16+i*1.9,18.9],[17.3+i*1.9,18.9],[16.6+i*1.9,20.2+hash(i,3)*1.8]])}
  else if(theme.threat==='slime'){for(let i=0;i<9;i++){const l=.6+hash(i,5)*2;rr(x,'#5b8a2a',16+i*2.2,18.4,.7,l+.6,.35)}}
  else if(theme.threat==='fire'){x.strokeStyle='#ff7a1c';x.lineWidth=.2;x.beginPath();x.moveTo(24,30);x.lineTo(25,27.5);x.lineTo(24.4,26);x.lineTo(26,24);x.moveTo(25,27.5);x.lineTo(27,26.8);x.stroke()}
  else if(theme.threat==='ghost'){rr(x,theme.rimD,19.6,20.2,4,4.6,[2,2,.2,.2]);rr(x,'#0f0a2e',19.95,20.55,3.3,3.95,[1.65,1.65,.1,.1]);oval(x,'#fff3c4',22.1,21.9,.8);oval(x,'#0f0a2e',22.5,21.65,.7);for(const[a,b]of[[20.6,22],[21.2,23.6],[22.7,23.7]])oval(x,'#fff',a,b,.09);x.strokeStyle=theme.rimD;x.lineWidth=.22;x.beginPath();x.moveTo(21.6,20.6);x.lineTo(21.6,24.4);x.moveTo(20,22.8);x.lineTo(23.2,22.8);x.stroke();x.strokeStyle='#ffffff55';x.lineWidth=.09;x.beginPath();for(let i=0;i<4;i++){x.moveTo(15.2,19);x.lineTo(15.2+Math.sin(i*.5)*3.6,19+Math.cos(i*.5)*3.2)}for(const q of[1,2,3]){x.moveTo(15.2,19+q);x.quadraticCurveTo(15.2+q*.5,19+q*.75,15.2+q,19.2)}x.stroke()}
  else{rr(x,'#9c1c26',21,19,2.6,4.6,0);fillP(x,theme.room,[[21,23.7],[23.6,23.7],[22.3,22.5]]);x.save();x.translate(20.8,18.7);x.scale(.75,.75);ICON[2](x);x.fillStyle='#ffc94a';x.fill();x.restore()}
}
function floorArt(x){x.fillStyle=theme.rimD;x.fillRect(12,30,24,2);x.fillStyle=theme.rim;x.fillRect(12,30,24,.45);x.fillStyle=theme.mid;x.fillRect(12.3,30.7,23.7,.9);
  x.fillStyle=theme.rim+'99';for(let a=12.6;a<35.5;a+=1.5)fillP(x,theme.rim+'99',[[a,31.6],[a+.6,30.8],[a+1.2,31.6]])}
function torch(x,a,b,now){
  const f=1+Math.sin(now*13)*.08+Math.sin(now*7.3)*.08,c=theme.threat==='ice'?['#5fd0ff','#d8f6ff','80,190,255']:theme.threat==='slime'?['#8fe03a','#f0ffb8','150,230,60']:theme.threat==='ghost'?['#8a5cff','#eadcff','150,110,255']:['#ff8a1c','#fff0a0','255,150,40'];
  x.save();x.globalCompositeOperation='lighter';const G=x.createRadialGradient(a,b,0,a,b,7*f);G.addColorStop(0,`rgba(${c[2]},.42)`);G.addColorStop(1,`rgba(${c[2]},0)`);x.fillStyle=G;x.fillRect(a-8,Math.max(19,b-8),16,30-Math.max(19,b-8));x.restore();
  fillP(x,'#3b2212',[[a-.5,b+.4],[a+.5,b+.4],[a+.2,b+2.4],[a-.2,b+2.4]]);rr(x,'#8d97a3',a-.65,b+.3,1.3,.4,.1);
  for(const[z,q]of[[1,c[0]],[.55,c[1]]]){x.fillStyle=q;x.beginPath();x.moveTo(a-.6*z,b+.3);x.quadraticCurveTo(a-.8*z,b-.7*z,a+Math.sin(now*9)*.25*z,b-1.9*z*f);x.quadraticCurveTo(a+.8*z,b-.7*z,a+.6*z,b+.3);x.fill()}}
function threat(x,w,now,frozen,bite,boss){
  if(boss){if(!boss.dead)bossDraw(x,w,now,boss,frozen);return}
  x.save();x.beginPath();x.rect(13,19,23,11);x.clip();const k=theme.threat;if(frozen)now=0;
  if(k==='spikes'||k==='ice'){const I=k==='ice';
    x.fillStyle=I?'#4f9cc8':'#8d97a3';x.fillRect(w,19,W-w,11);x.fillStyle=I?'#b5e5fa':'#c9d1d9';x.fillRect(w+.8,19,.8,11);x.fillStyle=I?'#2f6e98':'#59626c';x.fillRect(w+2.4,19,.3,11);x.fillStyle=I?'#e6f8ff':'#e0a21f';x.fillRect(w,19,.6,11);
    for(let y=19.8,i=0;y<29.5;y+=1.75,i++){const l=I?2.4+hash(i,1)*1.1:3;fillP(x,'#fff',[[w,y-.1],[w-l,y+.65],[w,y+.65]]);fillP(x,I?'#6fbfe6':'#77828e',[[w,y+.65],[w-l,y+.65],[w,y+1.4]]);if(!I)oval(x,'#7a5208',w+.3,y+.65,.2)}}
  else if(k==='fire'){x.fillStyle=grad(x,19,30,'#ffcf3a','#ff7a1c','#d92a0a');x.fillRect(w,19,W-w,11);
    for(const[c,l,z]of[['#c9220a',3.4,1.5],['#ff7a1c',2.4,1.25],['#ffd94a',1.3,1]])for(let i=0;i<8;i++){const y=19.2+i*1.45,q=l*(.65+.35*Math.sin(now*9+i*2.1+l));x.fillStyle=c;x.beginPath();x.moveTo(w+1,y-.9*z);x.quadraticCurveTo(w-q*.3,y-.5*z,w-q,y-.9);x.quadraticCurveTo(w-q*.2,y+.6*z,w+1,y+1*z);x.fill()}
    for(let i=0;i<9;i++){const p=(now*.8+hash(i,2))%1;oval(x,'#ffe07a',w-p*4+hash(i,4)*3,29-p*10,.18*(1-p)+.05)}}
  else if(k==='ghost')ghostWall(x,w,now);
  else{x.fillStyle=grad(x,19,30,'#b4e53c','#5fae1c','#357a10');x.beginPath();x.moveTo(37,18);x.lineTo(w+1,18);
    for(let i=0;i<=22;i++){const y=19+i*.5;x.lineTo(w-1.6-Math.sin(i/22*Math.PI)*1.2+Math.sin(now*3+i*.9)*.35,y)}x.lineTo(37,31);x.fill();
    const o=.7+Math.abs(Math.sin(now*3.5))*1.5+(bite?1:0);x.save();x.translate(w+1.4,26.2);oval(x,'#3b0f22',0,0,2.6,o);x.beginPath();x.ellipse(0,0,2.6,o,0,0,TAU);x.clip();oval(x,'#e8506a',.4,o,1.7,o*.7);for(let i=-2;i<3;i++){fillP(x,'#fff',[[i*1-.45,-o-.2],[i*1+.45,-o-.2],[i*1,-o+.9]])}x.restore();
    for(const a of[-.2,2.8]){oval(x,'#2f6a0e',w+a+.4,22.3,1.45);oval(x,'#fff',w+a+.4,22.2,1.3);oval(x,'#c4121f',w+a,22.4,.62);oval(x,'#1b0508',w+a-.1,22.4,.32)}
    fillP(x,'#357a10',[[w-1.6,20.2],[w+1.6,21.4],[w+1.4,20.5]]);fillP(x,'#357a10',[[w+4.6,20.2],[w+1.9,21.4],[w+2.1,20.5]]);oval(x,'#e6ff9acc',w+4.5,24.5,.5,.3);oval(x,'#e6ff9acc',w+.2,28.7,.35)}
  if(frozen){x.fillStyle='#9fe3ff88';x.fillRect(w-3,19,W-w+3,11);x.strokeStyle='#fff';x.lineWidth=.2;x.beginPath();for(let i=0;i<5;i++){const a=w+1+i*2.5,b=20.5+hash(i,8)*8;for(let j=0;j<3;j++){const t=j*Math.PI/3;x.moveTo(a-Math.cos(t)*.9,b-Math.sin(t)*.9);x.lineTo(a+Math.cos(t)*.9,b+Math.sin(t)*.9)}}x.stroke()}
  x.restore()}
function doorArt(x,up){x.save();x.beginPath();x.rect(12,18.9,4,11.1);x.clip();x.translate(0,-up);x.fillStyle='#3a1b0a';x.fillRect(13,19,2.1,11);x.fillStyle='#9a5a2c';x.fillRect(13.15,19,1.7,11);x.fillStyle='#7b431c';x.fillRect(13.9,19,.15,11);
  for(const y of[20.6,24.4,28.2]){x.fillStyle='#8f5a0c';x.fillRect(12.9,y,2.2,.9);x.fillStyle='#ffc94a';x.fillRect(12.9,y,2.2,.6);oval(x,'#8f5a0c',14,y+.3,.2)}x.restore()}

// ---------- the king ----------
// m: {mode:'push'|'walk'|'win'|'lose'|'pant', panic:0..1}
function king(x,kx,ky,now,m){
  const lose=m.mode==='lose',win=m.mode==='win',push=m.mode==='push',idle=m.mode==='idle',th=m.cause||theme.threat,S=SKINS[m.skin??skin]||SKINS[0],burnt=lose&&th==='fire';
  const c=q=>burnt?({'#fff':'#fff','#22130c':'#22130c'}[q]||'#332a28'):q,E=(q,a,b,r,s,t)=>oval(x,c(q),a,b,r,s,t),pan=m.panic||0;
  const walk=push?now*(7+pan*7):m.mode==='walk'?now*15:0,hop=win?Math.abs(Math.sin(now*7))*.9:0;
  x.save();oval(x,'#0005',kx+.6,ky-.05,2.6,.4);x.translate(kx,ky-hop);if(lose&&th==='spikes')x.scale(.6,1.06);x.lineCap='round';x.lineJoin='round';
  // legs
  for(const d of[0,Math.PI]){const a=Math.sin(walk+d);x.strokeStyle=c(d?'#1d3174':'#2f4db0');x.lineWidth=1.15;x.beginPath();x.moveTo(.7,-2.6);x.lineTo(1.2+a*1.1,-.8);x.stroke();E(d?'#4a2210':'#6e3819',.85+a*1.1,-.5,1,.52);E('#ffc832',.7+a*1.1,-.75,.25,.18)}
  x.rotate(push?-.2+Math.sin(walk)*.035:0);
  // far arm
  x.strokeStyle=c(S.cape);x.lineWidth=1;x.beginPath();x.moveTo(0,-5.4);x.lineTo(...(win?[1.8,-8.4]:idle?[-1.5,-3.5]:[-2,-4.2]));x.stroke();E('#e2a274',...(win?[1.8,-8.5]:idle?[-1.6,-3.4]:[-2.1,-4.2]),.5);
  // robe
  const fl=Math.sin(now*8)*.18;x.fillStyle=burnt?'#332a28':grad(x,-6.8,-1.6,S.robe[0],S.robe[1]);x.beginPath();x.moveTo(-.9,-6.6);x.bezierCurveTo(1.6,-6.8,2.9,-4.6,3.2+fl,-1.8);x.lineTo(-1.3,-1.8);x.bezierCurveTo(-2,-3.6,-1.7,-5.6,-.9,-6.6);x.fill();
  x.fillStyle=c(S.cape);x.beginPath();x.moveTo(1.3,-6);x.quadraticCurveTo(2.3,-4.4,2,-1.9);x.lineTo(3.2+fl,-1.9);x.quadraticCurveTo(2.8,-4.8,1.3,-6);x.fill();
  x.strokeStyle=c(S.trim);x.lineWidth=.75;x.beginPath();x.moveTo(-1.25,-1.8);x.lineTo(3.15+fl,-1.8);x.stroke();for(let i=0;i<4;i++)E(S.spot,-.8+i*1.15,-1.8,.13,.17);
  x.strokeStyle=c('#c97d08');x.lineWidth=.6;x.beginPath();x.moveTo(-1.55,-3.7);x.quadraticCurveTo(.4,-3,2.6,-3.8);x.stroke();rr(x,c('#ffd94a'),-1.35,-4.05,.95,.9,.2);
  // collar, head, beard
  E(S.trim,.1,-6.5,1.65,.68);for(const a of[-.9,.1,1.1])E(S.spot,a,-6.4,.13,.17);
  E('#f4b98c',-.2,-7.85,1.42,1.4);E('#ffcfa6',-.5,-8.2,.7,.5);
  x.fillStyle=c('#a34a1c');x.beginPath();x.moveTo(-1.6,-7.5);x.bezierCurveTo(-2.3,-6,-1.2,-5.2,-.5,-5.5);x.bezierCurveTo(.8,-5.4,1.5,-6.6,1.3,-8.4);x.bezierCurveTo(.9,-8.3,.7,-7.7,.5,-7.4);x.quadraticCurveTo(-.6,-7.7,-1.6,-7.5);x.fill();
  x.strokeStyle=c('#c4662c');x.lineWidth=.16;x.beginPath();for(const a of[-1.1,-.5,.1]){x.moveTo(a,-6.8);x.quadraticCurveTo(a-.1,-6.2,a+.1,-5.8)}x.stroke();
  E('#f4b98c',.75,-7.95,.32,.42);
  if(win){x.fillStyle='#5a1010';x.beginPath();x.arc(-.95,-7,.5,0,Math.PI);x.fill();x.fillStyle='#fff';x.fillRect(-1.4,-7,.9,.18)}else if(pan>.45||lose)oval(x,'#5a1010',-1,-6.75,.36,.3+.15*Math.sin(now*12));
  x.strokeStyle=c('#8c3c14');x.lineWidth=.5;x.beginPath();x.moveTo(-1.9,-7.05);x.quadraticCurveTo(-1.1,-7.55,-.2,-7.1);x.stroke();
  E('#f09a6c',-1.6,-7.75,.5,.42);E('#ffd2b0',-1.75,-7.9,.17,.13);
  // eyes: he glances back when the danger is close
  const back=pan>.55&&Math.sin(now*2.4)>.3?.28:0;
  if(lose&&th!=='ice'){x.strokeStyle='#22130c';x.lineWidth=.17;x.beginPath();for(const a of[-1.15,-.25]){x.moveTo(a-.22,-8.55);x.lineTo(a+.22,-8.1);x.moveTo(a+.22,-8.55);x.lineTo(a-.22,-8.1)}x.stroke()}
  else{const o=1+pan*.25;for(const a of[-1.2,-.3]){oval(x,'#fff',a,-8.3,.36*o,.42*o);oval(x,'#22130c',a-.1+back,-8.28,.19,.23);oval(x,'#fff',a-.15+back,-8.37,.07)}}
  x.strokeStyle=c('#7c3512');x.lineWidth=.26;x.beginPath();const br=win?-.12:.16+pan*.12;x.moveTo(-1.65,-8.9+br);x.lineTo(-1.05,-9-br*.3);x.moveTo(-.55,-9-br*.3);x.lineTo(.05,-8.9+br*.4);x.stroke();
  // near arm
  x.strokeStyle=burnt?'#332a28':S.arm;x.lineWidth=1.15;x.beginPath();x.moveTo(.4,-5.5);const hx=win?-1.9:idle?-.7:-2.25,hy=win?-8.9:idle?-3.3:-5.3+Math.sin(walk)*.08;x.lineTo(hx,hy);x.stroke();x.strokeStyle=c(S.trim);x.lineWidth=1.2;x.beginPath();x.moveTo(hx+.62,hy+(win?.75:-.05));x.lineTo(hx+.6,hy+(win?.72:-.05));x.stroke();E('#f4b98c',hx,hy,.58);
  S.over?.(x,now);
  // hat
  x.save();x.translate(0,-9.05-(lose?1.6+Math.abs(Math.sin(now*6))*.8:0));x.rotate(lose?Math.sin(now*5)*.3:0);S.hat(x);x.restore();
  // sweat
  if(push&&pan>.25)for(let i=0;i<3;i++){const p=(now*1.6+i/3)%1;oval(x,`rgba(150,220,255,${1-p})`,1.2+p*1.8,-9-Math.sin(p*3)*1.1+i*.5,.17,.26,.6)}
  if(lose){if(th==='ice')rr(x,'#a5e2fbaa',-3,-10.4,6.6,10.4,.8);else if(th==='ghost'){x.globalAlpha=.6;rr(x,'#bfa5ff',-3,-9.8,6.8,9.8,2.4);x.globalAlpha=1}else if(th==='slime'){x.globalAlpha=.6;rr(x,'#7cc92a',-3,-9.4,6.8,9.4,2.4);x.globalAlpha=1}else if(burnt)for(let i=0;i<4;i++){const p=(now*.7+i/4)%1;oval(x,`rgba(160,150,145,${.6*(1-p)})`,Math.sin(i*3+now)*.8,-9-p*4,.4+p*.8)}
    else for(let i=0;i<4;i++){const a=now*4+i*TAU/4;oval(x,'#ffe07a',Math.cos(a)*2.6,-9.6+Math.sin(a)*.7,.3)}}
  x.restore()}

// ---------- static scene ----------
function sceneArt(x,shape,flip){
  x.fillStyle=theme.rimD;x.beginPath();x.roundRect(0,0,W+2,H+2,1.4);x.fill();x.fillStyle=theme.rim;x.beginPath();x.roundRect(.15,.15,W+1.7,H+1.4,1.3);x.fill();
  x.translate(1,1);x.beginPath();x.rect(0,0,W,H);x.clip();bricks(x,0,0,W,H,theme.inner,'#0005',.1);
  x.save();if(flip){x.translate(W,0);x.scale(-1,1)}
  roomBack(x);
  for(const p of[...shape,ROOF]){
    x.save();x.translate(.5,.9);fillP(x,'#0006',p);x.restore();
    x.save();poly(x,p);x.clip();bricks(x,-1.7,.6,40,20,theme.brick,theme.line);x.fillStyle=grad(x,Math.min(...p.map(q=>q[1])),Math.max(...p.map(q=>q[1])),'#fff2','#0004');x.fillRect(-2,0,41,20);x.restore();
    poly(x,p);x.lineJoin='round';x.lineWidth=.85;x.strokeStyle=theme.rimD;x.stroke();x.lineWidth=.46;x.strokeStyle=theme.rim;x.stroke()}
  floorArt(x);x.restore();
  x.fillStyle='#0004';for(let i=0;i<COLS;i++)for(let j=0;j<ROWS;j++)if((i+j)%2)x.fillRect(i*B,TOP+j*B,B,B);
  let G=x.createLinearGradient(0,0,W,0);G.addColorStop(0,'#0008');G.addColorStop(.06,'#0000');G.addColorStop(.94,'#0000');G.addColorStop(1,'#0008');x.fillStyle=G;x.fillRect(0,0,W,H);x.fillStyle=grad(x,0,3,'#0009','#0000');x.fillRect(0,0,W,3)}
const wall=t=>{const e=q=>encodeURIComponent(q).replace(/'/g,'%27');return`${t.brick} url("data:image/svg+xml,${e(`<svg xmlns='http://www.w3.org/2000/svg' width='72' height='48'><path d='M0 0h18v24H0z' fill='#0001'/><path d='M18 24h36v24H18z' fill='#fff1'/><path d='M0 0h72M0 24h72M18 0v24M54 24v24' stroke='${t.line}' stroke-width='3'/><path d='M20 3h50M0 3h15M2 27h50M57 27h15' stroke='#fff' stroke-opacity='.25' stroke-width='2'/></svg>`)}")`};
let theme=THEMES[0];
