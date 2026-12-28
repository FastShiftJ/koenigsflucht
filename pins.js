// Pin puzzles: pull the rods in the right order. Uses the grid, rubble steps and pictures of game.js and art.js.
// Maps: one character is 2x2 pebble units, 18 wide. # wall, \ / slopes, digits rods, L lava, W water, G gold, S rocks,
// K king, M slime monster, E exit. `h` sets the side of a rod's handle (l, r, u) where the default is not wanted.
const ROOM='##..............##',FULL='##################';
const PINS=[
{tip:['Zieh den Stab!','Tippe auf einen Stab, um ihn herauszuziehen. Bring dem König sein Gold!','pin'],m:`
####GGGGGGGGGG####
####GGGGGGGGGG####
####GGGGGGGGGG####
####\\GGGGGGGG/####
#####\\GGGGGG/#####
######\\GGGG/######
#######1111#######
#######....#######
${ROOM}
${ROOM}
${ROOM}
${ROOM}
##.....K........##`},
{tip:['Vorsicht, Lava!','Lava ist tödlich und verbrennt Gold. Nicht jeder Stab muss gezogen werden.','lava'],m:`
##LLLLLL##GGGGGG##
##LLLLLL##GGGGGG##
##LLLLLL##GGGGGG##
##LLLLLL##GGGGGG##
##\\LLLL/##\\GGGG/##
###\\LL/####\\GG/###
####11######22####
####..######..####
${ROOM}
${ROOM}
${ROOM}
${ROOM}
##......K.......##`},
{h:{1:'r',3:'r'},tip:['Wasser löscht Lava','Trifft Wasser auf Lava, verdampft beides. Überlege dir die richtige Reihenfolge!','water'],m:`
#WWWW#GGGGGG######
#WWWW#GGGGGG######
#WWWW#GGGGGG######
#WWWW#\\GGGG/######
#WWWW##1111#######
#WWWWW#LLLL#######
#WWWWW#LLLL#######
#WWWWW#LLLL#######
#WWWWW2LLLL#######
#WWWWW2LLLL#######
#######3333#######
#######....#######
${ROOM}
${ROOM}
${ROOM}
${ROOM}
##......K.......##`},
{tip:['Schleimmonster!','Das Monster frisst den König, sobald der Weg frei ist. Fallende Felsen und Lava besiegen es. Dann geht es zur Tür!','goo'],m:`
#########SSSSSS###
#########SSSSSS###
#########SSSSSS###
#########\\SSSS/###
##########1111####
##########....####
##.....2........##
##.....2........##
##.....2........##
##.....2........##
##..K..2..M...E.##`},
{h:{2:'r'},m:`
##SSSS####....####
##SSSS####....####
##SSSS####....####
##\\SS/####....####
###11#####.K..####
###..#####2222####
###..#####....####
${ROOM}
${ROOM}
${ROOM}
${ROOM}
##E.M...........##`},
{h:{1:'r'},m:`
####WWWWWW#LLLL###
####WWWWWW#LLLL###
####WWWWWW#LLLL###
####WWWWWW#LLLL###
####\\WWWW/#\\LL/###
######11####22####
######..####..####
##...3..........##
##...3..........##
##...3..........##
##...3..........##
##.K.3...M....E.##`},
{h:{1:'r'},m:`
##LLL#SSSS#GGGGG##
##LLL#SSSS#GGGGG##
##LLL#SSSS#GGGGG##
##LLL#SSSS#GGGGG##
##\\L/#\\SS/#\\GGG/##
###2###11###333###
###.###..###...###
##....4.........##
##....4.........##
##....4.........##
##....4.........##
##..K.4..M......##`},
{tip:['Der Lavagraben','Der König geht nicht durch Lava. Kühle den Graben erst ab, dann kommt er zur Tür.','lava'],m:`
##GGGGGGG#WWWWWW##
##GGGGGGG#WWWWWW##
##GGGGGGG#WWWWWW##
##\\GGGGG/#WWWWWW##
######\\G/#\\WWWW/##
#######1####22####
#######.####..####
${ROOM}
${ROOM}
${ROOM}
${ROOM}
##K...........E.##
#####LLLLLLLL#####`},
{h:{1:'r',2:'r',3:'r'},m:`
######GGGGGG######
######GGGGGG######
######GGGGGG######
######\\GGGG/######
#######1111#######
##WWW##LLLL#######
##WWW##LLLL#######
##WWW##LLLL#######
##WWW##2222#######
##WWW##....#######
##WWW4........####
##WWW4........####
##WWW4........####
##WWW4...M....####
#######3333#######
#######....#######
${ROOM}
${ROOM}
${ROOM}
${ROOM}
##......K.......##`},
{h:{2:'l'},m:`
##GGGGG#.....#..##
##GGGGG#.....#..##
##GGGGG#WWWWW#..##
##GGGGG#WWWWW3..##
##\\GGG/#WWWWW3..##
###\\G/##\\WWW/#..##
####1####222##..##
####.####...##..##
##...........#..##
##...........#..##
##...........#..##
##...........#..##
##K........E.#..##
####LLLLLLL###..##`},
{h:{1:'r',2:'l'},m:`
##GGGGGG##########
##GGGGGG##########
##GGGGGG##LLLLLL##
##\\GGGG/##LLLLLL##
###1111###LLLLLL##
###SSSS####\\LLL/##
###SSSS#####555###
###\\SS/#####...###
####22######...###
####..######...###
##....3....4....##
##....3....4....##
##....3....4....##
##....3....4....##
##..M.3.K..4..M.##`},
{h:{2:'l',4:'r'},m:`
##SSSS#GGGG#WWWW##
##SSSS#GGGG#WWWW##
##SSSS#GGGG#WWWW##
##\\SS/#\\GG/#WWWW##
###11###22##WWWW##
###..#LLLLL3WWWW##
###..#LLLLL3WWWW##
###..#\\LLL/#######
###..##444########
###..##...########
##...5..........##
##...5..........##
##...5..........##
##...5..........##
##.K.5....M...E.##`}];

const PICS={
 pin:x=>{plate(x,'#6a4ab8');rod(x,.45,2.05,2.35,2.05,.5)},
 lava:x=>{plate(x,'#3d1613');for(const[a,b,r]of[[1.2,2.4,.9],[2.6,2.5,1],[2,1.7,.9]])oval(x,'#e2401a',a,b,r);for(const[a,b,r]of[[1.2,2.3,.5],[2.6,2.4,.6],[2,1.6,.5]])oval(x,'#ffc83a',a,b,r)},
 water:x=>{plate(x,'#d8eefb');TILES.icon(3)(x)},
 goo:x=>TILES.goo(x)};
// a rod from its tip (a,b) to the ring handle (c,d)
function rod(x,a,b,c,d,w){
  x.save();x.lineCap='round';for(const[col,q,o]of[['#0006',w,w*.35],['#5a3508',w*1.15,0],['#e9a92a',w*.85,0]]){x.strokeStyle=col;x.lineWidth=q;x.beginPath();x.moveTo(a,b+o);x.lineTo(c,d+o);x.stroke()}
  x.strokeStyle='#fff3b0';x.lineWidth=w*.22;x.beginPath();const v=a===c;x.moveTo(a-(v?w*.2:0),b-(v?0:w*.2));x.lineTo(c-(v?w*.2:0),d-(v?0:w*.2));x.stroke();
  const n=Math.hypot(c-a,d-b)||1,X=c+(c-a)/n*w*1.1,Y=d+(d-b)/n*w*1.1;for(const[col,q]of[['#5a1010',w*1.05],['#ff4a4a',w*.65]]){x.strokeStyle=col;x.lineWidth=q;x.beginPath();x.arc(X,Y,w*1.25,0,TAU);x.stroke()}x.restore()}

let pn=0,pmap=[],pins=[],hero,mons=[],exit=null,got=0,goldAll=0,need=0,calmT=0,stuckT=0,cause='';
let pinRows=[0,32],V0=0,VH=H; // visible part of the map, in rows and in units
// zoom in on the used rows, then fill the rest of the height with wall
function pinView(w,h){const[a,b]=pinRows,need=(b-a)*2+3;s=Math.min(w/(W+2),h/(need+2),14);VH=Math.min(H,Math.max(need,h/s-2));V0=Math.max(0,Math.min(H-VH,a+b-VH/2))}
const psol=new Uint8Array(W*H);

function startPins(n){
  pn=n;selPin=null;daily=null;boss=null;const L=PINS[n-1];theme=THEMES[((n-1)/3|0)%4];screen_='pins';state='play';paused=false;
  let m=L.m.trim().split('\n');const pad=32-m.length-1,top=Math.ceil(pad/2);pmap=[...Array(top).fill(FULL),...m,...Array(pad-top+1).fill(FULL)];pinRows=[top-1,top+m.length+1];
  grid=new Array(W*H).fill(null);grains=[];parts=[];fx=[];jobs=[];board=[];reserve=0;msg=null;shake=flash=0;freeze=0;tool=null;ended=0;acc=0;
  psol.fill(0);mons=[];exit=null;got=goldAll=calmT=stuckT=0;cause='';const P={};
  pmap.forEach((row,j)=>[...row].forEach((ch,i)=>{const x=i*2,y=j*2,set=(a,b)=>psol[(y+b)*W+x+a]=1;
    if(ch==='#'||ch==='\\'||ch==='/'){set(0,1);set(1,1);if(ch!=='/')set(0,0);if(ch!=='\\')set(1,0)}
    else if(ch>='1'&&ch<='9'){(P[ch]??=[]).push([i,j]);for(let k=0;k<4;k++)set(k&1,k>>1)}
    else if('LWGS'.includes(ch))for(let k=0;k<4;k++){const o=addGrain(x+(k&1),y+(k>>1),y+(k>>1));o.t=ch;o.fall=0;if(ch==='G')goldAll++}
    else if(ch==='K')hero={x:x+2,y:y+2,h:8,vy:0,dir:-1,king:1};
    else if(ch==='M')mons.push({x:x+2,y:y+2,h:6,vy:0,dir:-1});
    else if(ch==='E')exit={x:x+2,y:y+2}}));
  need=Math.ceil(goldAll*.6);
  pins=Object.entries(P).map(([id,c])=>{const v=c.some(q=>q[1]!==c[0][1]),a=c[0],b=c.at(-1),side=v?'u':L.h?.[id]||(a[0]+b[0]<17?'l':'r');
    const y=a[1]*2+1,x=a[0]*2+1,l=a[0]*2,r=b[0]*2+2;
    return{id,cells:c,side,off:0,seg:side==='u'?[x,b[1]*2+1.6,x,a[1]*2-2.2]:side==='l'?[r-.4,y,l-2.6,y]:[l+.4,y,r+2.6,y]}});
  if(sim)return;
  applyTheme();$('lv').textContent='Stäbe '+n;$('stars').hidden=true;$('bar').classList.remove('hp');$('map').hidden=true;$('game').hidden=false;$('ov').hidden=true;$('game').querySelector('main').classList.remove('danger');
  $('boost').innerHTML='<button class="bo wide" id="again">Neu starten</button>';store();size();
  if(L.tip&&!save.pstars[n])dialog({title:L.tip[0],text:L.tip[1],pic:PICS[L.tip[2]],btn:[['Los geht’s',()=>{}]]})}

function pull(p){
  if(p.out||state!=='play'||!exit&&got>=need)return;p.out=1;stuckT=0;calmT=0;
  for(const[i,j]of p.cells)for(let k=0;k<4;k++)psol[(j*2+(k>>1))*W+i*2+(k&1)]=0;
  if(!sim&&ac&&save.sfx){hiss(.18,2500,7000,.2);tone(500,.2,'triangle',1100,.1)}}
let selPin=null;
function nearPin(x,y){let b=null,d=2.8;
  for(const p of pins){if(p.out)continue;const[a,e,c,f]=p.seg,n=(c-a)**2+(f-e)**2,t=Math.max(0,Math.min(1.12,((x-a)*(c-a)+(y-e)*(f-e))/n)),q=Math.hypot(x-a-t*(c-a),y-e-t*(f-e));if(q<d){d=q;b=p}}
  return b}
const tapPins=(x,y)=>{const b=nearPin(x,y);if(b)pull(b)};

// ---------- king and monsters ----------
const clear=(a,x,y)=>{for(let j=y-a.h;j<y;j++)for(let i=x-2;i<x+2;i++)if(i<0||i>=W||j<0||j>=H||psol[j*W+i])return false;return true};
const count=(a,x,y,f,extra=0)=>{let n=0;for(let j=Math.max(0,y-a.h);j<Math.min(H,y+extra);j++)for(let i=x-2;i<x+2;i++){const o=grid[j*W+i];if(o&&f(o))n++}return n};
// walks the way in thought; true if the target can be reached
function reach(a,tx,ty){
  let x=Math.round(a.x),y=Math.round(a.y);const d=Math.sign(tx-x);
  for(let i=0;i<W;i++){
    if(a.king&&i&&count(a,x,y,o=>o.t==='L',1))return false;
    if(a.king&&mons.some(m=>Math.abs(m.x-x)<5&&Math.abs(m.y-y)<7))return false;
    if(tx>=x-2&&tx<x+2)return ty>y-a.h-1&&ty<=y+1;
    x+=d;let k=0;while(k<3&&!clear(a,x,y-k))k++;if(k>2)return false;y-=k;while(clear(a,x,y+1))y++}
  return false}
function walk(a,tx,v){a.dir=Math.sign(tx-a.x)||a.dir;const n=a.x+a.dir*v/60,r=Math.round(n);let y=Math.round(a.y),k=0;while(k<3&&!clear(a,r,y-k))k++;if(k<3){a.x=n;a.y-=k;a.go=6}}
function fallen(a){const x=Math.round(a.x);if(clear(a,x,Math.floor(a.y)+1)){a.vy=Math.min(40,a.vy+1.4);let s=a.vy/60;while(s>0&&clear(a,x,Math.floor(a.y+Math.min(s,1))+(a.y%1?0:0)||0)&&clear(a,x,Math.ceil(a.y+Math.min(s,1)))){a.y+=Math.min(s,1);s-=1}if(s>0)a.y=Math.ceil(a.y);return true}
  if(a.vy){a.vy=0;a.y=Math.round(a.y)}return false}
const isRock=o=>o.t==='S'&&o.fall>4;

function stepPins(){
  stepSand();
  // lava meets water: both turn to steam. lava meets gold: the gold is lost
  let changed=false;const alive=[];
  for(const o of grains){if(o.gone)continue;
    if(o.t==='C'&&(o.life-=1/60)<=0){grid[o.y*W+o.x]=null;o.gone=changed=true;continue}
    if(o.t!=='L')continue;
    for(const[dx,dy]of NB){const X=o.x+dx,q=X<0||X>=W?null:grid[(o.y+dy)*W+X];if(!q||q.gone)continue;
      if(q.t==='W'){grid[q.y*W+q.x]=null;q.gone=changed=true;if(R()<.3){o.t='C';o.life=1}else{grid[o.y*W+o.x]=null;o.gone=true}
        if(!sim){if(R()<.5)fx.push({t:'steam',x:o.px,y:o.py,l:.8,d:.8,r:1.2+R()});if(R()<.08&&ac&&save.sfx)hiss(.25,5000,1500,.08)}break}
      if(q.t==='G'){q.t='C';q.life=1.2}}}
  if(changed)grains=grains.filter(o=>!o.gone);
  // liquids keep swashing sideways, so they level out and always find each other
  for(const o of grains)if((o.t==='W'||o.t==='L')&&!o.fall&&R()<.25){o.d??=R()<.5?1:-1;const X=o.x+o.d;if(free(X,o.y)){grid[o.y*W+o.x]=null;grid[o.y*W+X]=o;o.x=X}else o.d=-o.d}
  if(state!=='play'){if(state==='win'&&!exit)fallen(hero);return}
  calmT+=1/60;
  // monsters
  for(const m of mons){const f=fallen(m),x=Math.round(m.x),y=Math.round(m.y);m.go=Math.max(0,(m.go||0)-1);
    if(count(m,x,y,o=>o.t==='L')>2||count(m,x,y,isRock)>3){m.dead=1;if(!sim){shards(m.x,m.y-3,'#8fd42e',26,1.2);fx.push({t:'boom',x:m.x,y:m.y-3,l:.35,d:.35,r:5});kick(.6);sfx('bomb')}continue}
    if(Math.abs(m.x-hero.x)<4&&Math.abs(m.y-hero.y)<7)return pinEnd(false,'slime');
    if(!f&&reach(m,Math.round(hero.x),Math.round(hero.y)))walk(m,hero.x,8)}
  mons=mons.filter(m=>!m.dead);
  // king
  const a=hero,f=fallen(a),x=Math.round(a.x),y=Math.round(a.y);a.go=Math.max(0,(a.go||0)-1);
  if(count(a,x,y,o=>o.t==='L')>1)return pinEnd(false,'fire');
  if(count(a,x,y,isRock)>3)return pinEnd(false,'spikes');
  let took=0;for(let j=Math.max(0,y-a.h);j<=y;j++)for(let i=x-3;i<x+3;i++){const o=grid[j*W+i];if(o?.t==='G'&&!psol[j*W+i]){grid[j*W+i]=null;o.gone=true;took++;if(!sim&&R()<.35)shards(o.px,o.py,'#ffe07a',2,.5)}}
  if(took){got+=took;calmT=0;grains=grains.filter(o=>!o.gone);if((got-took)/8|0!==(got/8|0))sfx('coin')}
  const gold=grains.filter(o=>o.t==='G');
  if(got+gold.length<need)return pinEnd(false,'gold');
  let goal=null;
  if(!f){const c=gold.filter(o=>!o.fall&&o.y<=y+8&&o.y>y-a.h-1).sort((p,q)=>Math.abs(p.x-x)-Math.abs(q.x-x));const near=[c.find(o=>o.x<x),c.find(o=>o.x>=x)].filter(Boolean).sort((p,q)=>Math.abs(p.x-x)-Math.abs(q.x-x));
    goal=near.find(o=>reach(a,o.x,o.y));if(goal)walk(a,goal.x,12);
    else if(got>=need&&calmT>.6){if(!exit)return pinEnd(true);if(Math.abs(a.x-exit.x)<1)return pinEnd(true);if(reach(a,exit.x,exit.y)){goal=exit;walk(a,exit.x,12)}}}
  stuckT=goal||f?0:stuckT+1/60;if(pins.every(p=>p.out)&&stuckT>4)return pinEnd(false,'stuck')}

const LOST={fire:['Zu heiß!','Die Lava hat den König erwischt.'],slime:['Verschluckt!','Das Monster war schneller.'],spikes:['Autsch!','Die Felsen haben den König getroffen.'],gold:['Gold verloren!','Die Lava hat zu viel Gold verbrannt.'],stuck:['Sackgasse!','So kommt der König nicht weiter.']};
function pinEnd(win,why=''){
  state=win?'win':'lose';cause=why;if(sim)return;
  if(win){const q=goldAll?got/goldAll:1,st=q>=.9?3:q>=.75?2:1,first=!save.pstars[pn],bonus=first?30+st*10:5;
    save.coins+=bonus;save.pstars[pn]=Math.max(st,save.pstars[pn]||0);stat('wins');save.pins=Math.min(PINS.length,Math.max(save.pins,pn+1));checkAch();store();sfx('win');
    for(let i=0;i<110;i++)parts.push({x:R()*36,y:hero.y-12+R()*8,vx:R()*30-15,vy:-12-R()*24,r:R()*6,vr:R()*16-8,l:1.4+R(),c:COL[R()*4|0],z:.7+R()*.7});
    ended=1.7;const last=pn===PINS.length;
    after=()=>dialog({title:last?'Alle Rätsel gelöst!':'Gerettet!',low:1,html:starHtml(st),text:`+${bonus} Münzen.`,btn:[last?['Zur Karte',openMap]:['Stäbe '+(pn+1),()=>startPins(pn+1)],last?['Nochmal',()=>startPins(pn),'low']:['Zur Karte',openMap,'low']]})}
  else{sfx('lose');if(why!=='gold'&&why!=='stuck')kick(1.2);ended=1.4;after=()=>dialog({title:LOST[why][0],low:1,text:LOST[why][1]+' Versuch eine andere Reihenfolge.',btn:[['Nochmal',()=>startPins(pn)],['Zur Karte',openMap,'low']]})}}

function updatePins(dt){
  now+=dt;if(paused)return;acc=Math.min(acc+dt,.07);while(acc>=1/60){stepPins();acc-=1/60}
  if(sim)return;const e=1-Math.exp(-dt*26);for(const o of grains){o.px+=(o.x-o.px)*e;o.py+=(o.y-o.py)*e}
  for(const p of pins)if(p.out&&p.off<30)p.off+=dt*(20+p.off*6);
  for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=60*dt;p.r+=p.vr*dt;p.l-=dt}parts=parts.filter(p=>p.l>0);for(const f of fx)f.l-=dt;fx=fx.filter(f=>f.l>0);
  shake=Math.max(0,shake-dt*2.6);if(ended>0&&(ended-=dt)<=0)after();
  $('bar').firstChild.style.width=(goldAll?Math.min(100,100*got/need):state==='win'?100:0)+'%'}

// ---------- pictures ----------
function pinArt(x){
  x.fillStyle=theme.rimD;x.beginPath();x.roundRect(0,0,W+2,VH+2,1.4);x.fill();x.fillStyle=theme.rim;x.beginPath();x.roundRect(.15,.15,W+1.7,VH+1.4,1.3);x.fill();
  x.translate(1,1-V0);x.beginPath();x.rect(0,V0,W,VH);x.clip();bricks(x,0,0,W,H,theme.room,theme.roomL,.18);x.fillStyle='#0005';x.fillRect(0,0,W,H);
  const at=(i,j)=>pmap[j]?.[i]??'#',shape=()=>{x.beginPath();pmap.forEach((r,j)=>[...r].forEach((c,i)=>{const a=i*2,b=j*2;
    if(c==='#')x.rect(a-.01,b-.01,2.02,2.02);else if(c==='\\'){x.moveTo(a,b);x.lineTo(a+2,b+2);x.lineTo(a,b+2);x.closePath()}else if(c==='/'){x.moveTo(a+2,b);x.lineTo(a+2,b+2);x.lineTo(a,b+2);x.closePath()}}))};
  x.save();x.translate(.5,.8);shape();x.fillStyle='#0006';x.fill();x.restore();
  x.save();shape();x.clip();bricks(x,0,0,W,H,theme.brick,theme.line);x.fillStyle=grad(x,0,H,'#fff1','#0003');x.fillRect(0,0,W,H);x.restore();
  const E=[];pmap.forEach((r,j)=>[...r].forEach((c,i)=>{const a=i*2,b=j*2,open=(q,no)=>q!=='#'&&!no.includes(q);
    if(c==='#'){if(open(at(i-1,j),'/'))E.push([a,b,a,b+2]);if(open(at(i+1,j),'\\'))E.push([a+2,b,a+2,b+2]);if(open(at(i,j-1),'\\/'))E.push([a,b,a+2,b]);if(open(at(i,j+1),''))E.push([a,b+2,a+2,b+2])}
    else if(c==='\\')E.push([a,b,a+2,b+2]);else if(c==='/')E.push([a+2,b,a,b+2])}));
  x.lineCap='round';for(const[c,w]of[[theme.rimD,.95],[theme.rim,.5]]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();for(const[a,b,d,e]of E){x.moveTo(a,b);x.lineTo(d,e)}x.stroke()}}
function exitArt(x){const open=got>=need;x.save();x.translate(exit.x,exit.y);
  if(open){x.save();x.globalCompositeOperation='lighter';const G=x.createRadialGradient(0,-4,0,0,-4,8);G.addColorStop(0,'#ffe07a88');G.addColorStop(1,'#ffe07a00');x.fillStyle=G;x.fillRect(-8,-12,16,12);x.restore()}
  const arch=(c,w,h)=>{x.fillStyle=c;x.beginPath();x.moveTo(-w,0);x.lineTo(-w,-h+w);x.arc(0,-h+w,w,Math.PI,0);x.lineTo(w,0);x.fill()};
  arch(theme.rimD,2.9,9.3);arch(theme.rim,2.6,9);arch(open?'#fff2b8':'#6b3a17',2.1,8.4);
  if(open)arch('#ffd86a',1.5,6.6+Math.sin(now*4)*.3);else{x.strokeStyle='#3a1b0a';x.lineWidth=.18;x.beginPath();for(const a of[-.8,.6]){x.moveTo(a,-7.8);x.lineTo(a,0)}x.stroke();oval(x,'#ffc94a',1.3,-3.6,.32)}x.restore()}
function slime(x,m){const w=m.go?1+Math.sin(now*14)*.1:1+Math.sin(now*3+m.x)*.04;x.save();oval(x,'#0005',m.x,m.y-.05,3,.4);x.translate(m.x,m.y);x.scale(m.dir>0?-w:w,2-w);
  x.fillStyle=grad(x,-6.4,0,'#c8f24e','#6cbd20','#3a8212');x.beginPath();x.moveTo(-3,0);x.bezierCurveTo(-3.3,-4,-2.2,-6.4,0,-6.4);x.bezierCurveTo(2.2,-6.4,3.3,-4,3,0);x.quadraticCurveTo(2.2,-.5,1.5,0);x.quadraticCurveTo(.7,-.5,0,0);x.quadraticCurveTo(-.8,-.5,-1.5,0);x.quadraticCurveTo(-2.3,-.5,-3,0);x.fill();
  oval(x,'#efffb0bb',1.2,-5.2,.7,.35,.5);for(const a of[-1.5,.3]){oval(x,'#fff',a,-4.1,.8,.85);oval(x,'#c4121f',a-.2,-4,.4);oval(x,'#1b0508',a-.25,-4,.2)}
  fillP(x,'#2f6a0e',[[-2.4,-5.4],[-.7,-4.7],[-.8,-5.1]]);fillP(x,'#2f6a0e',[[1.2,-5.4],[-.4,-4.7],[-.3,-5.1]]);
  const o=.7+Math.abs(Math.sin(now*4))*.35;oval(x,'#3b0f22',-.6,-1.9,1.5,o);for(const a of[-1.5,-.7,.1])fillP(x,'#fff',[[a-.05,-1.9-o*.85],[a+.6,-1.9-o*.85],[a+.28,-1.9-o*.1]]);x.restore()}
function drawPins(){
  const k=s*dpr;g.setTransform(1,0,0,1,0,0);g.drawImage(back,0,0);const j=shake*.9;g.setTransform(k,0,0,k,k+(R()-.5)*j*k,k*(1-V0)+(R()-.5)*j*k);
  g.save();g.beginPath();g.rect(0,V0,W,VH);g.clip();if(exit)exitArt(g);
  const inDoor=exit&&state==='win';for(const m of mons)slime(g,m);
  if(!inDoor||ended>1){const a=hero;g.save();g.translate(a.x,a.y);const z=.78;g.scale(a.dir>0?-z:z,z);king(g,.0,0,now,{mode:state==='win'?'win':state==='lose'&&LOST[cause]&&cause!=='gold'&&cause!=='stuck'?'lose':a.go?'walk':'idle',cause,panic:mons.length?.6:0});g.restore()}
  // liquids: a dark rim, a full body, then light on the surface and a few bubbles
  const top=o=>grid[(o.y-1)*W+o.x]?.t!==o.t&&!o.fall,each=(t,c,r,dy=0,f)=>{g.fillStyle=c;g.beginPath();for(const o of grains)if(o.t===t&&(!f||f(o))){const a=o.px+.5,b=o.py+.5+dy;g.moveTo(a+r,b);g.arc(a,b,r,0,TAU)}g.fill()};
  each('W','#1a5fc4',1.02);each('W','#3f9bf5',.8);each('W','#a9dcff',.42,-.32,top);each('W','#6db8ff',.3+Math.sin(now*3)*.06,0,o=>o.v===0&&o.jx>0);
  each('L','#b3200c',1.02);each('L','#f4581a',.8);each('L',`hsl(36 100% ${54+Math.sin(now*4)*4}%)`,.75+Math.sin(now*2.6)*.12,0,o=>o.v<2);each('L','#ffdf6a',.42,-.3,top);
  for(const o of grains)if(o.t==='G'||o.t==='S'||o.t==='C'){const z=o.t==='C'?1.5:o.z,a=o.px+.5+o.jx*.6+(o.y&1?.2:-.2),b=o.py+.5+o.jy*.6;if(o.t==='C')g.globalAlpha=Math.min(1,o.life*2);g.drawImage(o.t==='G'?goldPic:o.t==='C'?coal:rocks[o.v],a-z/2,b-z/2,z,z);g.globalAlpha=1}
  for(const p of pins){if(p.off>=30)continue;const[a,b,c,d]=p.seg,q=p.off,X=p.side==='l'?-q:p.side==='r'?q:0,Y=p.side==='u'?-q:0;g.globalAlpha=Math.max(0,1-q/22);const pulse=pn===1&&!p.out?Math.sin(now*5)*.12:0;rod(g,a+X,b+Y,c+X,d+Y,1.15+pulse+(p===selPin?.25+Math.sin(now*8)*.1:0));g.globalAlpha=1}
  for(const f of fx){const q=f.l/f.d,p=1-q;if(f.t==='steam')oval(g,`rgba(235,245,250,${q*.5})`,f.x+Math.sin(f.x*9+p*3),f.y-p*7,f.r*(1+p));else if(f.t==='boom'){g.globalAlpha=q;oval(g,'#d8ff8a',f.x,f.y,f.r*(.5+p*.6));g.globalAlpha=1}}
  g.restore();
  for(const p of parts){g.globalAlpha=Math.min(1,p.l*3);g.save();g.translate(p.x,p.y);g.rotate(p.r);fillP(g,p.c,[[-p.z*.6,-p.z*.4],[p.z*.6,-p.z*.2],[p.z*.1,p.z*.6]]);g.restore()}g.globalAlpha=1}
