const $=i=>document.getElementById(i),R=Math.random,cv=$('c'),g=cv.getContext('2d'),hc=$('hc'),hg=hc.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---------- saved progress ----------
let save={lv:1,stars:{},coins:100,boost:[2,2,2],pins:1,pstars:{},ghost:1,skin:0,skins:[0],ach:{},stat:{},daily:{},music:true,sfx:true};
try{const o=JSON.parse(localStorage.getItem('kf-save')||'null');if(o)save={...save,...o};else save.lv=Math.max(1,+localStorage.getItem('kf-level')||1)}catch(e){}
function store(){try{localStorage.setItem('kf-save',JSON.stringify(save))}catch(e){}document.querySelectorAll('.coins').forEach(e=>e.textContent=save.coins)}

// ---------- sound ----------
let ac,bus,noiseBuf,step=0,nextNote=0;
function audio(){
  if(ac){if(ac.state!=='running')ac.resume().catch(()=>{});return}
  try{ac=new(window.AudioContext||window.webkitAudioContext)();bus=ac.createDynamicsCompressor();bus.connect(ac.destination);
    noiseBuf=ac.createBuffer(1,ac.sampleRate*.6,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1}catch(e){ac=null}}
function tone(f,d,type='triangle',to=f,vol=.16,at=0){
  const n=ac.currentTime+at,o=ac.createOscillator(),v=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),n+d);
  v.gain.setValueAtTime(.0001,n);v.gain.linearRampToValueAtTime(vol,n+.008);v.gain.exponentialRampToValueAtTime(.0006,n+d);o.connect(v).connect(bus);o.start(n);o.stop(n+d+.02)}
function hiss(d,f0,f1,vol=.3,at=0){
  const n=ac.currentTime+at,o=ac.createBufferSource(),q=ac.createBiquadFilter(),v=ac.createGain();o.buffer=noiseBuf;o.loop=true;q.type='lowpass';q.frequency.setValueAtTime(f0,n);q.frequency.exponentialRampToValueAtTime(f1,n+d);
  v.gain.setValueAtTime(vol,n);v.gain.exponentialRampToValueAtTime(.0006,n+d);o.connect(q).connect(v).connect(bus);o.start(n);o.stop(n+d)}
const SFX={
 pop:n=>{for(let i=0;i<Math.min(6,n);i++)tone(330*2**(i*2/12+n*.03),.12,'triangle',520*2**(i*2/12),.13,i*.035);hiss(.12,3000,500,.12)},
 no:()=>tone(150,.12,'square',100,.07),
 make:()=>[0,4,7,12].forEach((s,i)=>tone(523*2**(s/12),.16,'square',523*2**(s/12),.05,i*.05)),
 rocket:()=>{hiss(.4,400,6000,.28);tone(200,.35,'sawtooth',1200,.05)},
 bomb:()=>{hiss(.55,1800,60,.6);tone(130,.45,'sine',35,.5)},
 zap:()=>{tone(900,.3,'sawtooth',200,.06);tone(1400,.25,'square',300,.03,.05)},
 coin:()=>{tone(988,.07,'square',988,.05);tone(1319,.2,'square',1319,.05,.07)},
 freeze:()=>[0,3,7,10,14].forEach((s,i)=>tone(1400*2**(s/12),.4,'sine',1400*2**(s/12),.07,i*.06)),
 hurt:()=>{hiss(.18,1600,200,.3);tone(220,.2,'square',90,.07)},
 roar:()=>{tone(95,.7,'sawtooth',48,.16);tone(142,.6,'sawtooth',60,.08);hiss(.6,700,120,.3)},
 ko:()=>{hiss(1,2600,50,.6);tone(160,.9,'sawtooth',28,.25);[0,5,9,12].forEach((q,i)=>tone(392*2**(q/12),.25,'triangle',392*2**(q/12),.14,.5+i*.09))},
 dove:()=>{for(let i=0;i<5;i++)hiss(.05,3500,900,.12,i*.07);tone(900,.15,'sine',1300,.07);tone(1100,.18,'sine',800,.06,.16)},
 light:()=>[0,7,12,19].forEach((q,i)=>tone(660*2**(q/12),.5,'sine',660*2**(q/12),.08,i*.05)),
 spuk:()=>{tone(500,.35,'sine',760,.05);tone(520,.35,'sine',700,.04,.08)},
 ach:()=>[0,4,7,12,16].forEach((q,i)=>tone(659*2**(q/12),.22,'triangle',659*2**(q/12),.12,i*.07)),
 click:()=>tone(520,.07,'triangle',700,.12),
 tick:()=>tone(90,.12,'sine',50,.4),
 win:()=>[0,4,7,12,7,12,16].forEach((s,i)=>{tone(392*2**(s/12),.3,'triangle',392*2**(s/12),.16,i*.11);tone(196*2**(s/12),.3,'square',196*2**(s/12),.03,i*.11)}),
 lose:()=>{[0,-2,-4,-7].forEach((s,i)=>tone(330*2**(s/12),.35,'triangle',320*2**(s/12),.15,i*.2));hiss(.3,900,80,.4)}};
const sfx=(n,a)=>{if(ac&&save.sfx&&!sim)SFX[n](a)};
function music(){ // small step sequencer, runs from the frame loop
  if(!ac||!save.music||ac.state!=='running'||sim)return;
  const n=ac.currentTime;if(nextNote<n)nextNote=n+.05;
  while(nextNote<n+.18){
    const hot=screen_==='game'&&state==='play'&&t/T>.7,at=nextNote-n,s16=step%16,bar=(step>>4)%8,ch=theme.chords[bar%4],root=theme.root*2**(ch/12);
    if(s16%8===0)tone(root/2,.45,'triangle',root/2,.15,at);if(s16===6||s16===14)tone(root/2*1.5,.2,'triangle',root/2*1.5,.09,at);
    if(screen_==='game'&&boss&&!boss.dead){if(s16%2===0)tone(root/2*(s16%8===6?1.5:1),.13,'sawtooth',root/2,.05,at);if(s16%4===0)tone(75,.1,'sine',40,.22,at)}
    if(s16%4===2)hiss(.04,9000,6000,.025,at);if(s16%8===4)hiss(.09,2600,900,.05,at);
    const h=hash(s16+(bar%4===3?31:0),(bar>>1)%2+THEMES.indexOf(theme)*7);
    if(s16%2===0&&h>.32||h>.9){const f=root*2*2**(theme.scale[h*8|0]/12)/2**(ch/12);tone(f,.28,'triangle',f,.055,at);tone(f*2,.12,'sine',f*2,.02,at)}
    nextNote+=hot?.108:.142;step++}}
document.addEventListener('visibilitychange',()=>{if(!ac)return;document.hidden?ac.suspend().catch(()=>{}):ac.resume().catch(()=>{});if(document.hidden&&screen_==='game'&&state==='play'&&!paused)pauseDlg()});
addEventListener('pointerdown',audio,true);addEventListener('click',audio,true);

// ---------- level ----------
let boss=null,daily=null,dmgMul=1,flare=0,spukT=0,cur=null,hover=null,rnd=Math.random;
let s=8,dpr=1,lv=1,cfg,screen_='map',state='idle',paused=false,sim=false,t=0,T=30,now=0,idle=0,board=[],grid=new Array(W*H).fill(null),grains=[],reserve=0,total=1,gold=0;
let parts=[],fx=[],jobs=[],msg=null,shake=0,flash=0,kx=17.6,door=0,hint=null,acc=0,tool=null,freeze=0,gooT=0,wx=33.5,tick=0,solidMap=[],shape=SHAPES[0],flip=false,ended=0;
function levelCfg(n){
  if(n>1000){const q=n-1000;return{world:4,shape:(q+1)%5,flip:q%2===0,kinds:4,reserve:60+q*12,T:q===10?30:16-q*.25,crates:q>4?4:0,iron:0,ice:0,goo:0,candles:q===10?4:3+q%3,spuk:q<2?0:Math.min(14,4+q),boss:q===10}}
  const w=(n-1)/10|0,world=w%4,late=Math.min(n,60);
  if(n%10===0)return{world,shape:n%5+3,flip:n%20===0,kinds:4,reserve:40,T:Math.max(26,40-late*.3),crates:2,iron:world===2?2:0,ice:world===1?4:0,goo:0,boss:true};
  return{world,shape:n<3?0:(n-1)%5,flip:n>2&&n%3===0,kinds:n<3?3:4,reserve:Math.min(230,(n-1)*9),
    T:Math.max(17,33-late*.27)+(n>4?3:0),
    crates:n<5?0:Math.min(12,4+(n%10>>1)*2)*(world===2?.5:1),iron:world===2||n>40?4+(n%5)*2:0,ice:world===1||n>40?6+(n%5)*2:0,goo:world===3?2+(n%5>>1)*2:0}}
const TIPS={
 1:['Rette den König!','Tippe auf Gruppen gleicher Blöcke. Das Geröll rutscht nach. Leere den Schacht, bevor die Stacheln da sind!',()=>TILES.icon(0)],
 2:['Rakete','Räumst du 5 oder 6 Blöcke auf einmal ab, entsteht eine Rakete. Sie fegt eine ganze Reihe oder Spalte weg.',()=>TILES.rocketH],
 3:['Bombe','7 oder 8 Blöcke ergeben eine Bombe. Zwei Spezialsteine nebeneinander explodieren gemeinsam noch stärker.',()=>TILES.bomb],
 4:['Regenbogenkugel','Ab 9 Blöcken bekommst du eine Kugel. Sie entfernt alle Blöcke einer Farbe.',()=>TILES.orb],
 6:['Brieftaube','Räumst du genau 4 Blöcke ab, die ein Quadrat bilden, schlüpft eine Taube. Sie fliegt zum nächsten Hindernis. Neben Rakete oder Bombe trägt sie diese mit!',()=>TILES.dove],
 1001:['Willkommen im Geisterschloss','Die Geister sind schnell, aber sie hassen Licht. Räume neben einer Kerze ab, dann weichen sie weit zurück!',()=>TILES.candle],
 1002:['Spukblöcke','Diese Blöcke wechseln alle paar Sekunden ihre Farbe. Unten rechts siehst du, welche als Nächstes kommt.',()=>x=>{TILES.icon(0)(x);TILES.spuk(x)}],
 5:['Holzkisten','Kisten kannst du nicht antippen. Räume Blöcke direkt daneben ab, dann zerbrechen sie.',()=>TILES.crate],
 11:['Willkommen in der Eishöhle','Eingefrorene Blöcke tauen auf, wenn du direkt daneben etwas abräumst.',()=>TILES.ice],
 21:['Willkommen im Drachenvulkan','Eisenkisten halten zwei Treffer aus. Spezialsteine helfen dir.',()=>TILES.iron],
 31:['Willkommen im Schleimsumpf','Schleim breitet sich aus, wenn du ihn in Ruhe lässt. Zerstöre ihn schnell!',()=>TILES.goo]};

const solid=(x,y)=>x<0||x>=W||y<0||y>=H||(screen_==='pins'?psol[y*W+x]:y<TOP?solidMap[y*W+x]:y>=H-B*board[x>>2].length);
const free=(x,y)=>!solid(x,y)&&!grid[y*W+x];
const mx=x=>flip?W-x:x;

const levelName=n=>daily?'Tagesrätsel':n>1000?'Geister '+(n-1000):'Level '+n;
function startLevel(n,day=null){
  daily=day;lv=n;cfg=day?dailyCfg(day.seed):levelCfg(n);rnd=day?seeded(day.seed):Math.random;theme=THEMES[cfg.world];shape=SHAPES[cfg.shape];flip=cfg.flip;
  board=Array.from({length:COLS},(_,c)=>Array.from({length:ROWS},(_,r)=>({k:rnd()*cfg.kinds|0,y:TOP-B*(r+2)-c*1.2-R()*2,vy:0,sh:0,pop:0,sq:0})));
  for(let c=0;c<COLS;c++)for(let r=0;r<ROWS;r++){const q=rnd();if(q<.1&&r)board[c][r].k=board[c][r-1].k;else if(q>.9&&c)board[c][r].k=board[c-1][r].k}
  const spots=[];for(let c=0;c<5;c++)for(let r=0;r<ROWS-1;r++)spots.push([c,r]);for(let i=spots.length;i-->1;){const j=rnd()*(i+1)|0;[spots[i],spots[j]]=[spots[j],spots[i]]}
  const put=(num,f)=>{for(;num>0&&spots.length;num-=2){const[c,r]=spots.pop();f(board[c][r]);if(c<4)f(board[8-c][r])}};
  put(cfg.crates,o=>{o.ob='crate';o.hp=1});put(cfg.iron,o=>{o.ob='iron';o.hp=2});put(cfg.goo,o=>{o.ob='goo';o.hp=1});put(cfg.ice,o=>o.ice=1);put(cfg.candles||0,o=>{o.ob='candle';o.hp=1});put(cfg.spuk||0,o=>{o.spuk=1;o.k2=(o.k+1+(rnd()*(cfg.kinds-1)|0))%cfg.kinds});
  boss=cfg.boss?{hp:3*phaseHp(n),at:7,cast:0,hurt:0,mad:0,since:0,aim:[]}:null;if(boss)boss.max=boss.hp;dmgMul=1;flare=0;spukT=0;hover=null;if(boss)wx=30;if(cur)cur=[4,3];
  fixMoves();
  solidMap=[];for(let y=0;y<TOP;y++)for(let x=0;x<W;x++){const a=mx(x+.5),b=y+.5;solidMap.push(a>13&&b>18.5||a>12&&b>30||[...shape,ROOF].some(p=>inside(p,a,b)))}
  grid=new Array(W*H).fill(null);grains=[];parts=[];fx=[];jobs=[];
  for(let y=0;y<TOP;y++)for(let x=0;x<W;x++)if(!solidMap[y*W+x])addGrain(x,y,y);
  for(let i=0;i<8+n%5;i++)grains[R()*grains.length|0].gold=1;
  reserve=cfg.reserve;total=grains.length+reserve;T=cfg.T;t=0;idle=0;hint=null;kx=17.6;door=0;shake=0;flash=0;msg=null;gold=0;tool=null;freeze=0;gooT=0;wx=cfg.boss?30:33.5;tick=0;ended=0;paused=false;state='ready';screen_='game';
  applyTheme();$('stars').hidden=false;
  $('lv').textContent=levelName(lv);$('bar').classList.toggle('hp',!!boss);$('map').hidden=true;$('game').hidden=false;$('ov').hidden=true;boosters();store();
  if(!sim){size();const q=!day&&TIPS[n],b=boss&&BOSS[theme.threat];if(b)dialog({title:b.name,pic:x=>{x.translate(.5,3.9);x.scale(.32,.32);BOSSART[theme.threat](x,0,0,0)},text:'Boss-Kampf! Jeder Block, den du abräumst, trifft ihn. Spezialsteine treffen doppelt. '+b.text,btn:[['Kämpfen',()=>sfx('roar')]]});else if(q&&n%1000>=(n>1000?save.ghost:save.lv))dialog({title:q[0],pic:q[2](),text:q[1],btn:[['Los geht’s',()=>{}]]})}}
function applyTheme(){const r=document.documentElement.style;for(const[k,v]of Object.entries({dark:theme.dark,deep:theme.deep,mid:theme.mid,rim:theme.css,wall:wall(theme)}))r.setProperty('--'+k,v)}
function addGrain(x,y,py){const o={x,y,px:x,py,v:R()*8|0,jx:R()*.4-.2,jy:R()*.4-.2,z:1.35+R()*.45};grid[y*W+x]=o;grains.push(o);return o}

// ---------- blocks ----------
const plain=o=>o&&!o.sp&&!o.ob&&!o.ice&&!o.dead;
function group(c,r){
  const o=board[c]?.[r];if(!plain(o))return[];
  const seen=new Set([c*10+r]),out=[[c,r]];
  for(let i=0;i<out.length;i++)for(const[dx,dy]of NB){const a=out[i][0]+dx,b=out[i][1]+dy,q=board[a]?.[b];
    if(plain(q)&&q.k===o.k&&!seen.has(a*10+b)){seen.add(a*10+b);out.push([a,b])}}
  return out}
const NB=[[1,0],[-1,0],[0,1],[0,-1]];
function best(){
  let m=null,ms=0;
  board.forEach((col,c)=>col.forEach((o,r)=>{let q,v=0;
    if(o.sp){q=[[c,r]];v=o.sp==='orb'?13:o.sp==='bomb'?9:o.sp==='dove'?6:8}else{q=group(c,r);if(q.length>1)v=q.length+(q.some(e=>mx(e[0]*4+2)<14)?2:0)}
    if(v>ms){ms=v;m=q}}));
  return m}
function fixMoves(){
  const all=board.flat();if(!all.length||best())return false;
  const p=all.filter(plain);
  for(let i=0;i<40&&!best();i++)for(const b of p)b.k=rnd()*cfg.kinds|0;
  if(!best()){const o=all[rnd()*all.length|0];o.ob=o.ice=0;o.sp='bomb';o.pop=1}
  return true}
const where=o=>{for(let c=0;c<COLS;c++){const r=board[c].indexOf(o);if(r>=0)return[c,r]}};
function shards(x,y,c,n=7,p=1){if(sim)return;for(let i=0;i<n;i++)parts.push({x:x+R()*2-1,y:y+R()*2-1,vx:(R()*26-13)*p,vy:(-R()*20+2)*p,r:R()*6,vr:R()*16-8,l:.5+R()*.4,c,z:.5+R()*.8})}
function hit(o){
  if(!o||o.dead)return;const p=where(o);if(!p)return;const x=p[0]*B+2,y=o.y+2;
  if(o.sp){if(!o.arm){o.arm=1;later(.13,()=>fire(o))}return}
  if(boss&&!boss.dead)strike(dmgMul,x,y);
  if(o.ice){o.ice=0;o.pop=.6;shards(x,y,'#c9f0ff',8);return}
  if(o.ob){shards(x,y,{crate:'#c98840',iron:'#9aa6b2',goo:'#8fd42e',candle:'#ffe07a'}[o.ob],8);if(o.ob==='candle'){flare=1;push(3.5);say('Licht!');sfx('light');if(!sim)fx.push({t:'boom',x,y,l:.5,d:.5,r:9})}if(o.ob==='goo')gooT=0;if(--o.hp>0){o.ob='crate';o.sh=.3;return}}
  else{shards(x,y,COL[o.k],4);shards(x,y,LITE[o.k],3);if(!sim)fx.push({t:'ring',x,y,l:.25,d:.25,r:2.6,c:LITE[o.k]})}
  stat('blocks');o.dead=1}
function sweep(){board=board.map(col=>col.filter(o=>!o.dead));if(!jobs.length&&!boss?.next&&fixMoves())say('Neu gemischt!')}
const rowHit=r=>{const c=board.map(q=>q[r]);if(r>=0&&r<ROWS)fx.push({t:'beam',h:1,p:H-B*r-2,l:.4,d:.4});return c},colHit=c=>{if(c>=0&&c<COLS)fx.push({t:'beam',h:0,p:c*B+2,l:.4,d:.4});return[...(board[c]||[])]};
const box=(c,r,n)=>{const o=[];for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++)o.push(board[c+a]?.[r+b]);fx.push({t:'boom',x:c*B+2,y:H-B*r-2,l:.45,d:.45,r:(n+.5)*B*1.15});return o};
function kick(n){shake=Math.max(shake,calm?0:n)}
function push(sec){t=Math.max(0,t-sec)}
function fire(o,mate){
  if(o.dead)return;const p=where(o);if(!p)return;const[c,r]=p,x=c*B+2,y=H-B*r-2;o.dead=1;stat({b:'bombs',o:'orbs',d:'doves'}[o.sp[0]]||'rockets');if(mate)stat('combos');let q=[],snd='rocket';const mul=dmgMul;dmgMul=2;const hit2=z=>{const m=dmgMul;dmgMul=2;hit(z);dmgMul=m};
  const kinds=[o.sp,mate?.sp].filter(Boolean),has=k=>kinds.filter(z=>z.startsWith(k)).length;if(mate)mate.dead=1;
  if(has('orb')){
    snd='zap';let k=o.sp==='orb'?o.k:mate.k;const cnt=i=>board.flat().filter(z=>!z.sp&&!z.ob&&!z.dead&&z.k===i);
    if(has('orb')===2){board.flat().forEach((z,i)=>{fx.push({t:'bolt',x,y,o:z,l:.5,d:.5});later(.15+i*.012,()=>{hit2(z);sweep()})});say('Unglaublich!');push(4);kick(1)}
    else{if(!cnt(k).length||mate)k=[0,1,2,3].sort((a,b)=>cnt(b).length-cnt(a).length)[0];const other=kinds.find(z=>z!=='orb');
      cnt(k).forEach((z,i)=>{fx.push({t:'bolt',x,y,o:z,l:.4+i*.03,d:.5});
        later(.12+i*.04,()=>{if(z.dead)return;if(other){z.ice=0;z.sp=other==='bomb'||other==='dove'?other:rnd()<.5?'rocketH':'rocketV';z.pop=1;z.arm=1;later(.35+i*.05,()=>fire(z))}else{hit2(z);sweep()}})});push(1.5)}}
  else if(has('dove')){snd='dove';const load=kinds.find(z=>z!=='dove'),n=has('dove')===2?3:1;for(const[a,b]of NB)q.push(board[c+a]?.[r+b]);for(let i=0;i<n;i++)flyDove(x,y,load,i);if(kinds.length>1)say(load?'Luftpost!':'Taubenschwarm!');push(.8)}
  else if(has('bomb')===2){q=box(c,r,2);snd='bomb';kick(1.2);say('Kawumm!');push(2)}
  else if(has('bomb')&&has('rocket')){for(let i=-1;i<2;i++)q.push(...rowHit(r+i),...colHit(c+i));snd='bomb';kick(1);say('Mega!');push(2)}
  else if(has('bomb')){q=box(c,r,1);snd='bomb';kick(.7);push(1)}
  else if(has('rocket')===2){q=[...rowHit(r),...colHit(c)];kick(.6);say('Doppelt!');push(1.2)}
  else{q=o.sp==='rocketH'?rowHit(r):colHit(c);kick(.35);push(.6)}
  sfx(snd);new Set(q).forEach(hit);dmgMul=mul;sweep()}
function tap(c,r){
  if(state==='ready')state='play';if(state!=='play'||daily&&daily.used>=daily.limit)return;
  const o=board[c]?.[r];if(!o||o.dead)return;idle=0;hint=null;
  if(tool!==null){const k=tool;tool=null;save.boost[k]--;store();boosters();
    if(k===0){o.ice=0;if(o.ob)o.hp=1;hit(o);kick(.5);sfx('pop',3);fx.push({t:'boom',x:c*B+2,y:o.y+2,l:.3,d:.3,r:3})}else{new Set(box(c,r,1)).forEach(hit);kick(.9);sfx('bomb')}
    sweep();return}
  if(o.sp){let m=null;const w=z=>z.sp==='orb'?3:z.sp==='bomb'?2:1;for(const[a,b]of NB){const z=board[c+a]?.[r+b];if(z?.sp&&!z.dead&&(!m||w(z)>w(m)))m=z}useMove();fire(o,m);return}
  const q=group(c,r);
  if(q.length<2){o.sh=.3;sfx('no');return}
  useMove();stat('big',q.length);
  const sp=isSquare(q)&&lv>5?'dove':q.length>8&&lv>3?'orb':q.length>6&&lv>2?'bomb':q.length>4&&lv>1?(rnd()<.5?'rocketH':'rocketV'):null;
  const near=new Set();for(const[a,b]of q)for(const[dx,dy]of NB){const z=board[a+dx]?.[b+dy];if(z&&(z.ob||z.ice))near.add(z)}
  const list=q.map(([a,b])=>board[a][b]);
  for(const z of list)if(z!==o||!sp)hit(z);near.forEach(hit);
  if(sp){o.sp=sp;o.pop=1;sfx('make')}
  sfx('pop',q.length);
  if(q.length>3)push(Math.min(2,(q.length-3)*.22));
  if(q.length>4)say(q.length>8?'Fantastisch!':q.length>6?'Klasse!':'Stark!');
  sweep()}
const say=x=>msg={x,l:1.1},later=(d,f)=>jobs.push({d,f});
function spreadGoo(dt){
  const goo=board.flat().filter(o=>o.ob==='goo');if(!goo.length||(gooT+=dt)<4.5)return;gooT=0;
  for(const o of goo.sort(()=>R()-.5)){const[c,r]=where(o);for(const[a,b]of NB){const z=board[c+a]?.[r+b];if(plain(z)){z.ob='goo';z.hp=1;z.pop=1;hint=null;return}}}}

// ---------- doves, bosses and spook ----------
const isSquare=q=>q.length===4&&new Set(q.map(e=>e[0])).size===2&&new Set(q.map(e=>e[1])).size===2;
const useMove=()=>{if(daily){daily.used++;boosters()}};
const restart=()=>screen_==='pins'?startPins(pn):daily?startDaily():startLevel(lv);
function flyDove(x,y,load,i){
  const pick=()=>{const all=board.flat().filter(o=>!o.dead&&!o.arm),ob=all.filter(o=>o.ob||o.ice),near=all.filter(o=>mx(where(o)[0]*B+2)<14),l=ob.length?ob:near.length?near:all;return l[rnd()*l.length|0]};
  let z=pick();if(!z)return;const p=where(z);fx.push({t:'fly',x,y,X:p[0]*B+2,Y:H-B*p[1]-2,load,l:.6+i*.12,d:.6+i*.12});
  later(.6+i*.12,()=>{if(z.dead||!where(z))z=pick();if(!z)return;const q=where(z),m=dmgMul;dmgMul=2;
    if(load){z.ice=z.ob=0;z.sp=load;z.arm=0;fire(z)}else{if(z.hp>1)z.hp=1;hit(z);if(z.ice===0&&!z.dead&&!z.sp)hit(z);for(const[a,b]of NB){const o=board[q[0]+a]?.[q[1]+b];if(o?.ob||o?.ice)hit(o)}kick(.3);sfx('pop',3)}dmgMul=m;sweep()})}
const phaseHp=n=>n>1000?56:Math.min(64,40+n*.4|0); // per phase; a full board holds 72 hits, so every phase can be won
function strike(n,x,y){
  // a phase has to be finished before the next one starts
  const floor=boss.max*(2-boss.mad)/3;boss.hp=Math.max(floor,boss.hp-n);boss.since+=n;if(boss.hp<=floor)boss.next=1;
  if(!sim&&fx.length<70)fx.push({t:'shot',x,y,X:mx(wx+2),Y:24.5,c:R()*10-5,col:R()<.5?'#ffd94a':'#ff7a5a',l:.3+R()*.15,d:.45});
  if(boss.hurt<=0){boss.hurt=.3;sfx('hurt')}
  if(boss.cast>0&&boss.since>=7){boss.cast=0;boss.at=6;boss.aim=[];say('Abgewehrt!')}}
// the angry boss sweeps the rubble off the board and fresh blocks come down
function bossPhase(){
  boss.next=0;boss.mad++;boss.cast=0;boss.aim=[];boss.at=6;push(T*.2);kick(1.4);flash=.35;hint=hover=null;say(boss.mad>1?'Letzte Runde!':'Runde 2!');sfx('roar');sfx('bomb');
  grains=grains.filter(o=>{if(o.y<TOP)return true;grid[o.y*W+o.x]=null;if(!sim&&R()<.3)parts.push({x:o.px,y:o.py,vx:R()*30-15,vy:-10-R()*24,r:R()*6,vr:R()*20-10,l:.5+R()*.5,c:'#b9aea6',z:1.1});return false});
  board.forEach((col,c)=>{for(let r=col.length,i=0;r<ROWS;r++,i++)col.push({k:rnd()*cfg.kinds|0,y:TOP-B*(i+1)-c*.8,vy:0,sh:0,pop:0,sq:0})});
  const l=board.flat().filter(plain),k=BOSS[theme.threat].throws;for(let i=0;i<2+boss.mad*2;i++){const o=l.splice(rnd()*l.length|0,1)[0];if(k==='ice')o.ice=1;else if(k==='spuk'){o.spuk=1;o.k2=(o.k+1)%cfg.kinds}else{o.ob=k;o.hp=k==='iron'?2:1}}
  fixMoves()}
function bossTick(dt){
  boss.hurt=Math.max(0,boss.hurt-dt);
  if(boss.hp<=0){boss.dead=1;sfx('ko');say('Boss besiegt!');kick(1.6);flash=.6;reserve=0;
    if(!sim)for(let i=0;i<6;i++)fx.push({t:'boom',x:mx(wx+1+R()*6),y:21+R()*7,l:.4+i*.1,d:.4+i*.1,r:5+R()*3});
    let k=0;grains=grains.filter(o=>{if(o.y>=31)return true;grid[o.y*W+o.x]=null;if(!sim&&k++%5===0)parts.push({x:o.px,y:o.py,vx:R()*40-20,vy:-R()*30,r:R()*6,vr:R()*20-10,l:.6+R()*.7,c:`hsl(${theme.peb(o.v)[0]} ${theme.peb(o.v)[1]}% ${theme.peb(o.v)[2]}%)`,z:1.2});return false});
    end(true);return}
  if(boss.next&&!jobs.length)return bossPhase();
  if(freeze>0||boss.next)return;
  if(boss.cast>0){boss.cast=Math.min(1,boss.cast+dt*.75);if(boss.cast>=1){boss.cast=0;boss.at=7.5-boss.mad*1.2;const k=BOSS[theme.threat].throws;
      for(const o of boss.aim){const p=where(o);if(!p||!plain(o))continue;fx.push({t:'shot',x:mx(wx),y:24,X:p[0]*B+2,Y:o.y+2,c:0,col:'#ff4a6a',l:.4,d:.4});
        if(k==='ice')o.ice=1;else if(k==='spuk'){o.spuk=1;o.k2=(o.k+1)%cfg.kinds;[o.k,o.k2]=[o.k2,o.k]}else{o.ob=k;o.hp=k==='iron'?2:1}o.pop=1}
      boss.aim=[];hint=hover=null;sfx('bomb');kick(.5);if(!jobs.length&&fixMoves())say('Neu gemischt!')}}
  else if((boss.at-=dt)<=0){const l=board.flat().filter(plain);boss.aim=[];for(let i=0;i<3+boss.mad&&l.length>6;i++)boss.aim.push(l.splice(R()*l.length|0,1)[0]);boss.cast=.01;boss.since=0;sfx('roar')}}
function spukTick(dt){
  if((spukT+=dt)<3.6)return;spukT=0;const l=board.flat().filter(o=>o.spuk&&!o.sp&&!o.ob);if(!l.length)return;
  for(const o of l){[o.k,o.k2]=[o.k2,o.k];o.pop=.7}hint=hover=null;sfx('spuk');if(!jobs.length&&fixMoves())say('Neu gemischt!')}

// ---------- rubble: falls, slides, then runs sideways towards the next drop ----------
function dropDir(x,y){let l=true,r=true;
  for(let k=1;k<W;k++){if(l){if(!free(x-k,y))l=false;else if(free(x-k,y+1))return -1}if(r){if(!free(x+k,y))r=false;else if(free(x+k,y+1))return 1}if(!l&&!r)return 0}return 0}
function stepSand(){
  for(let y=H-2;y>=0;y--)for(let i=0;i<W;i++){
    const x=y&1?i:W-1-i,o=grid[y*W+x];if(!o)continue;let nx=x,ny=y;const d=R()<.5?1:-1;
    if(free(x,y+1))ny++;else if(free(x+d,y+1)&&free(x+d,y)){nx+=d;ny++}else if(free(x-d,y+1)&&free(x-d,y)){nx-=d;ny++}
    else{const q=dropDir(x,y);if(!q)continue;nx+=q}
    o.moved=1;o.fall=ny>y?(o.fall||0)+1:0;grid[y*W+x]=null;grid[ny*W+nx]=o;o.x=nx;o.y=ny}
  for(const o of grains){if(!o.moved)o.fall=0;o.moved=0}
  for(let x=0;x<W&&reserve>0;x++)if(free(x,0)){const o=addGrain(x,0,-2);if(R()<.012)o.gold=1;reserve--}
  for(let i=grains.length;i--;){const o=grains[i];if(o.gold&&o.y>TOP+1&&(state==='play'||state==='win')){grid[o.y*W+o.x]=null;grains.splice(i,1);gold++;save.coins++;store();sfx('coin');if(!sim){fx.push({t:'plus',x:o.px,y:o.py,l:.9,d:.9});shards(o.px,o.py,'#ffe07a',6,.6)}}}}
const left=()=>{let n=reserve;for(const o of grains)if(o.y<28)n++;return n};

// ---------- input ----------
cv.addEventListener('pointerdown',e=>{if(paused||!$('ov').hidden)return;const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)/s-1,y=(e.clientY-b.top)/s-1;if(screen_==='pins')tapPins(x,y+V0);else if(x>=0&&x<W&&y>=TOP&&y<H)tap(...cellAt(x,y))});
// the block under the finger, also while it is still falling
function cellAt(x,y){const c=x/B|0,r=board[c].findIndex(o=>y>=o.y&&y<o.y+B);return[c,r<0?(H-y)/B|0:r]}
const BO=[
 ['Hammer','Tippe auf einen Block',60,'<path d="M17 14 6 30" stroke="#a5642c" stroke-width="5" stroke-linecap="round"/><path d="m9 5 17 11-4 7L5 12z" fill="#c9d3dd" stroke="#4a535d" stroke-width="2" stroke-linejoin="round"/><path d="m10 8 14 9" stroke="#fff" stroke-width="2"/>'],
 ['Dynamit','Tippe auf die Mitte',90,'<g stroke="#7d0d16" stroke-width="2"><rect x="5" y="11" width="8" height="20" rx="2" fill="#e3202f"/><rect x="21" y="11" width="8" height="20" rx="2" fill="#e3202f"/><rect x="13" y="9" width="8" height="22" rx="2" fill="#ff5560"/></g><path d="M4 18h26v5H4z" fill="#ffd548"/><path d="M17 9c0-6 6-7 8-4" fill="none" stroke="#fff0c8" stroke-width="2"/><circle cx="26" cy="5" r="3" fill="#ffb21c"/>'],
 ['Eiszeit','',75,'<g stroke="#bfeeff" stroke-width="3" stroke-linecap="round" fill="none"><path d="M17 3v28M5 10l24 14M29 10 5 24"/><path d="m13 6 4 4 4-4M13 28l4-4 4 4M5 15l5-2-1-5M29 19l-5 2 1 5M29 15l-5-2 1-5M5 19l5 2-1 5" stroke-width="2"/></g>']];
function boosters(){if(daily){$('boost').innerHTML=`<span class="moves"><b>${daily.limit-daily.used}</b> Züge übrig</span><button class="bo wide" id="again">Neu starten</button>`;return}$('boost').innerHTML=BO.map((b,i)=>`<button class="bo${tool===i?' on':''}" data-i="${i}" aria-label="${b[0]}, ${save.boost[i]?save.boost[i]+' übrig':'kaufen für '+b[2]+' Münzen'}"><svg viewBox="0 0 34 34">${b[3]}</svg>${save.boost[i]?'×'+save.boost[i]:'<i class="coin"></i>'+b[2]}</button>`).join('')}
$('boost').onclick=e=>{if(e.target.id==='again'){sfx('click');restart();return}const b=e.target.closest('.bo');if(!b||paused||(state!=='play'&&state!=='ready'))return;const i=+b.dataset.i;
  if(!save.boost[i]){if(save.coins<BO[i][2]){say('Zu wenig Münzen');sfx('no')}else{save.coins-=BO[i][2];save.boost[i]++;say(BO[i][0]+' gekauft');sfx('coin')}}
  else if(i===2){if(state==='ready')state='play';save.boost[2]--;freeze=7;say('Eiszeit!');sfx('freeze');flash=.5}
  else{tool=tool===i?null:i;sfx('click');if(tool!==null)say(BO[i][1])}
  store();boosters()};

// ---------- dialogs and map ----------
function dialog({title,text='',html='',pic,btn,low}){
  paused=true;$('ov').className=low?'low':'';const d=$('dlg');d.innerHTML=`<h2 id="ot"></h2>${html}${pic?'<canvas width="252" height="252"></canvas>':''}<p></p>`;
  d.querySelector('h2').textContent=title;d.querySelector('p').textContent=text;if(!text)d.querySelector('p').style.margin='8px';
  if(pic){const x=d.querySelector('canvas').getContext('2d');x.scale(63,63);if(title.includes('Eishöhle')){x.save();TILES.icon(3)(x);x.restore()}pic(x)}
  for(const[l,f,c,off]of btn){const b=document.createElement('button');b.className='big '+(c||'');b.textContent=l;b.disabled=!!off;b.onclick=()=>{sfx('click');$('ov').hidden=true;paused=false;f()};d.append(b)}
  d.style.animation='none';d.offsetWidth;d.style.animation='';$('ov').hidden=false;if(cur)d.querySelector('.big')?.focus()}
function pauseDlg(){
  dialog({title:'Pause',html:'<div class="tog"><button data-k="music">Musik</button><button data-k="sfx">Töne</button></div>',btn:[['Weiter',()=>{}],['Neu starten',restart,'alt'],['Zur Karte',openMap,'low']]});
  document.querySelectorAll('.tog button').forEach(b=>{const f=()=>b.setAttribute('aria-pressed',save[b.dataset.k]);f();b.onclick=()=>{save[b.dataset.k]=!save[b.dataset.k];store();f();sfx('click')}})}
$('pause').onclick=()=>{if(state==='play'||state==='ready')pauseDlg()};
const starHtml=st=>`<div class="s3" role="img" aria-label="${st} von 3 Sternen">${[1,2,3].map(i=>`<i class="${i<=st?'on':''}">★</i>`).join('')}</div>`;
const starsNow=()=>t/T<.45?3:t/T<.75?2:1;
function end(win){
  state=win?'win':'lose';hint=null;tool=null;jobs=[];boosters();if(daily&&!sim)return endDaily(win);
  if(win){
    const st=starsNow(),bonus=10+st*10;save.coins+=bonus;save.stars[lv]=Math.max(st,save.stars[lv]||0);const G=lv>1000,first=!G&&lv>=save.lv;if(G)save.ghost=Math.max(save.ghost,lv-999);else save.lv=Math.max(save.lv,lv+1);stat('wins');if(boss)stat('bosses');checkAch();
    let gift='';if(first&&lv%5===0){const i=(lv/5)%3;save.boost[i]++;gift=` Geschenk: 1 × ${BO[i][0]}.`}store();
    sfx('win');if(!sim)for(let i=0;i<110;i++)parts.push({x:R()*36,y:18+R()*8,vx:R()*30-15,vy:-12-R()*24,r:R()*6,vr:R()*16-8,l:1.4+R(),c:COL[R()*4|0],z:.7+R()*.7});
    ended=1.9;after=()=>dialog({title:'Gerettet!',low:1,html:starHtml(st),text:`+${bonus+gold} Münzen.${gift}`,btn:[...(lv===1010?[]:[[levelName(lv+1),()=>startLevel(lv+1)]]),['Zur Karte',openMap,lv===1010?'':'low']]})}
  else{sfx('lose');kick(1.3);ended=1.7;after=()=>dialog({title:{spikes:'Autsch!',ice:'Eingefroren!',fire:'Zu heiß!',slime:'Verschluckt!',ghost:'Buh!'}[theme.threat],low:1,text:boss?`${BOSS[theme.threat].name} hatte noch ${Math.ceil(100*boss.hp/boss.max)} % Leben.`:`Noch ${Math.round(100*left()/total)} % Geröll waren übrig.`,btn:[['Weiterspielen (80 Münzen)',()=>{save.coins-=80;store();state='play';t=T*.45;freeze=2},'alt',save.coins<80],['Nochmal',()=>startLevel(lv)],['Zur Karte',openMap,'low']]})}}
let after=null;
function openMap(){
  screen_='map';state='idle';paused=false;$('game').hidden=true;$('map').hidden=false;$('ov').hidden=true;theme=THEMES[((save.lv-1)/10|0)%4];
  applyTheme();
  const n=Math.max(4,Math.ceil(save.lv/10)),X=i=>50+30*Math.sin(i*1.15),Y=i=>62+i*90;
  $('worlds').innerHTML=pinSection()+ghostSection()+Array.from({length:n},(_,w)=>{const th=THEMES[w%4];let p='';for(let i=-.4;i<=9.6;i+=.1)p+=`${X(i).toFixed(1)},${Y(i).toFixed(0)} `;
    return`<div class="world" style='background:linear-gradient(#0000,${th.dark}cc),${wall(th).replace(th.brick+' ','')},${th.brick}'><h2 class="wname">${th.name}${w>3?' '+(w/4+1|0):''}</h2><div class="path"><svg viewBox="0 0 100 940" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke-linecap="round" vector-effect="non-scaling-stroke"><polyline points="${p}" stroke="${th.dark}" stroke-width="26" vector-effect="non-scaling-stroke"/><polyline points="${p}" stroke="${th.css}" stroke-width="7" stroke-dasharray="2 17" vector-effect="non-scaling-stroke"/></g></svg>${Array.from({length:10},(_,i)=>{const l=w*10+i+1,st=save.stars[l]||0,o=l<=save.lv;return`<button class="node${l===save.lv?' now':''}${l%10?'':' boss'}" data-l="${l}" style="left:${X(i)}%;top:${Y(i)}px" ${o?'':'disabled'} aria-label="Level ${l}${o?`, ${st} Sterne`:', gesperrt'}">${l}${o&&l<save.lv?`<span>${[1,2,3].map(k=>`<i class="${k<=st?'on':''}">★</i>`).join('')}</span>`:''}</button>`}).join('')}</div></div>`}).join('');
  $('play').textContent='Level '+save.lv;$('playpins').textContent='Stäbe '+save.pins;$('allstars').textContent=[...Object.values(save.stars),...Object.values(save.pstars)].reduce((a,b)=>a+b,0);$('map').scrollTop=0;menu();store()}
function pinSection(){const t={brick:'#7a5cc4',line:'#4a3390'};return`<div class="world" style='background:${wall(t)}'><h2 class="wname">Stäbe ziehen</h2><div class="pgrid">${PINS.map((_,i)=>{const l=i+1,st=save.pstars[l]||0,o=l<=save.pins;return`<button class="node${l===save.pins&&!st?' now':''}" data-p="${l}" ${o?'':'disabled'} aria-label="Stab-Rätsel ${l}${o?`, ${st} Sterne`:', gesperrt'}">${l}${st?`<span>${[1,2,3].map(k=>`<i class="${k<=st?'on':''}">★</i>`).join('')}</span>`:''}</button>`}).join('')}</div></div>`}
$('worlds').onclick=e=>{const b=e.target.closest('.node');if(b){sfx('click');b.dataset.p?startPins(+b.dataset.p):startLevel(+b.dataset.l)}};
$('playpins').onclick=()=>{sfx('click');startPins(save.pins)};
$('play').onclick=()=>{sfx('click');startLevel(save.lv)};

// ---------- pictures at the current size ----------
let maxDpr=2.5,peb=[],rocks=[],coal,goldPic,tiles={},back;
const sprite=(w,h,f)=>{const c=document.createElement('canvas');c.width=Math.ceil(w*s*dpr);c.height=Math.ceil(h*s*dpr);const x=c.getContext('2d');x.scale(s*dpr,s*dpr);f(x);return c};
const stone=(h,sat,l,i)=>x=>{x.translate(.9,.9);x.rotate(i*.8);const G=x.createRadialGradient(-.2,-.28,.05,0,0,.86);G.addColorStop(0,`hsl(${h} ${sat}% ${Math.min(98,l+18)}%)`);G.addColorStop(.55,`hsl(${h} ${sat}% ${l}%)`);G.addColorStop(1,`hsl(${h} ${sat}% ${Math.max(6,l-34)}%)`);x.fillStyle=G;
  x.beginPath();for(let a=0;a<9;a++){const q=a/9*TAU,r=.72+hash(a,i)*.13;x[a?'lineTo':'moveTo'](Math.cos(q)*r,Math.sin(q)*r*.86)}x.closePath();x.lineJoin='round';x.lineWidth=.12;x.strokeStyle=G;x.stroke();x.fill()};
function build(){
  peb=Array.from({length:8},(_,i)=>sprite(1.8,1.8,stone(...theme.peb(i),i)));goldPic=sprite(1.8,1.8,x=>{x.save();stone(44,95,58,3)(x);x.restore();fillP(x,'#fff',[[.6,.35],[.7,.6],[.95,.7],[.7,.8],[.6,1.05],[.5,.8],[.25,.7],[.5,.6]])});
  tiles={};for(let k=0;k<4;k++)tiles[k]=sprite(B,B,TILES.icon(k));for(const k in TILES)if(k!=='icon')tiles[k]=sprite(B,B,TILES[k]);for(let k=0;k<4;k++)tiles['s'+k]=sprite(1.5,1.5,x=>{oval(x,'#fff',.75,.75,.72);oval(x,DARK[k],.75,.75,.64);x.translate(.23,.2);x.scale(.26,.26);ICON[k](x);x.fillStyle=LITE[k];x.fill()});
  rocks=Array.from({length:8},(_,i)=>sprite(1.8,1.8,stone(28,14,40+i*3,i)));coal=sprite(1.8,1.8,stone(15,12,26,2));
  back=sprite(W+2,(screen_==='pins'?VH:H)+2,x=>screen_==='pins'?pinArt(x):sceneArt(x,shape,flip))}
function size(){
  dpr=Math.min(maxDpr,devicePixelRatio||1);
  if(screen_==='map'){hc.width=hc.clientWidth*dpr;hc.height=hc.clientHeight*dpr;return}
  const m=cv.parentElement,w=m.clientWidth,h=m.clientHeight;if(!w||!h)return;
  const pin=screen_==='pins';if(pin)pinView(w,h);else s=Math.min(w/(W+2),h/(H+2),20);const hh=(pin?VH:H)+2;
  cv.width=(W+2)*s*dpr;cv.height=hh*s*dpr;cv.style.width=(W+2)*s+'px';cv.style.height=hh*s+'px';build()}
const ro=new ResizeObserver(size);ro.observe(cv.parentElement);ro.observe(hc);

// ---------- draw ----------
const FONT='"Lilita One",Nunito,system-ui,sans-serif';
function label(x,a,b,z,c='#ffe07a'){g.font=`400 ${z}px ${FONT}`;g.textAlign='center';g.lineJoin='round';g.lineWidth=z*.28;g.strokeStyle=theme.deep;g.fillStyle=c;const w=g.measureText(x).width,k=Math.min(1,33/w);g.save();g.translate(a,b);g.scale(k,k);g.strokeText(x,0,0);g.fillText(x,0,0);g.restore()}
function ambient(x){for(let i=0;i<16;i++){const a=hash(i,1),p=(now*(.03+a*.05)+hash(i,2))%1,up=theme.threat==='fire'||theme.threat==='slime',y=(up?1-p:p)*H,X=hash(i,3)*W+Math.sin(now+i)*1.5;
  oval(x,theme.threat==='fire'?`rgba(255,${120+a*90|0},40,${.8-p*.7})`:theme.threat==='slime'?`rgba(190,240,90,${.25+a*.3})`:theme.threat==='ice'?`rgba(255,255,255,${.3+a*.5})`:`rgba(255,220,160,${.12+a*.15})`,X,y,.12+a*.16)}}
function room(x,danger,mode){torch(x,26,22,now);threat(x,wx,now,freeze>0,state==='lose',screen_==='map'?null:boss);if(flare>0){x.save();x.beginPath();x.rect(13,19,23,11);x.clip();x.globalCompositeOperation='lighter';x.fillStyle=`rgba(255,230,150,${flare*.7})`;x.fillRect(13,19,23,11);x.restore()}doorArt(x,door);king(x,kx,30,now,{mode,panic:danger})}
function draw(){
  const k=s*dpr;g.setTransform(1,0,0,1,0,0);g.drawImage(back,0,0);
  const j=shake*.9;g.setTransform(k,0,0,k,k+(R()-.5)*j*k,k+(R()-.5)*j*k);
  g.save();g.beginPath();g.rect(0,0,W,H);g.clip();ambient(g);
  // blocks
  g.save();g.beginPath();g.rect(0,TOP,W,TOP);g.clip();
  const lit=hint&&state!=='win'?new Set(hint.map(([c,r])=>board[c]?.[r])):null;
  board.forEach((col,c)=>{for(const o of col){
    const wob=o.arm?Math.sin(now*60)*.2:o.sh>0?Math.sin(o.sh*60)*.25:0,z=1+Math.sin(Math.max(0,o.pop)*Math.PI)*.28+(o.sp?Math.sin(now*5+c)*.025:0),sq=o.sq>0?Math.sin(o.sq*16)*.1*o.sq*4:0;
    g.save();g.translate(c*B+2+wob,o.y+4);g.scale(z*(1+sq),z*(1-sq));g.drawImage(tiles[o.sp||o.ob||o.k],-2,-4,B,B);if(o.spuk&&!o.sp&&!o.ob){g.globalAlpha=.65+.35*Math.sin(now*4);g.drawImage(tiles.spuk,-2,-4,B,B);g.globalAlpha=1;if(!o.ice)g.drawImage(tiles['s'+o.k2],.35,-1.75,1.5,1.5)}if(o.ice)g.drawImage(tiles.ice,-2,-4,B,B);
    if(o.ob==='candle')oval(g,`rgba(255,220,120,${.16+.1*Math.sin(now*9+c)})`,0,-2.7,1.5);
    if(o.sp){const q=(now*.7+c*.13)%1.6;if(q<1){g.save();g.beginPath();g.roundRect(-1.9,-3.9,3.8,3.6,.45);g.clip();fillP(g,'#ffffff66',[[-3.4+q*6,-4],[-2.4+q*6,-4],[-3.4+q*6,0],[-4.4+q*6,0]]);g.restore()}}
    if(boss?.cast>0&&boss.aim.includes(o)){g.strokeStyle=`rgba(255,60,90,${.5+.5*Math.sin(now*22)})`;g.lineWidth=.5;g.beginPath();g.roundRect(-1.8,-3.8,3.6,3.6,.5);g.stroke()}
    if(hover?.has(o)){g.strokeStyle='#fff';g.lineWidth=.28;g.beginPath();g.roundRect(-1.85,-3.85,3.7,3.65,.5);g.stroke()}
    if(lit?.has(o)){g.fillStyle=`rgba(255,255,255,${.28+.28*Math.sin(now*7)})`;g.beginPath();g.roundRect(-2,-4,B,B,.5);g.fill()}
    if(o.sp==='bomb'){oval(g,`rgba(255,230,120,${.5+R()*.5})`,1.25,-3.25,.3+R()*.35)}
    g.restore()}});g.restore();
  // rubble; odd rows are shifted so it looks heaped, not gridded
  for(const o of grains){const z=o.z,a=o.px+.5+o.jx+(o.y&1?.25:-.25),b=o.py+.5+o.jy;g.drawImage(o.gold?goldPic:peb[o.v],a-z/2,b-z/2,z,z)}
  g.save();if(flip){g.translate(W,0);g.scale(-1,1)}
  const m=state==='win'?(kx>13.7?'walk':'win'):state==='lose'?'lose':'push';room(g,state==='win'?0:Math.min(1,t/T),m);g.restore();
  // effects
  for(const f of fx){const p=1-f.l/f.d,q=f.l/f.d;
    if(f.t==='ring'){g.strokeStyle=f.c;g.globalAlpha=q;g.lineWidth=.5*q;g.beginPath();g.arc(f.x,f.y,f.r*(.4+p*.8),0,TAU);g.stroke()}
    else if(f.t==='boom'){g.globalAlpha=q;const G=g.createRadialGradient(f.x,f.y,0,f.x,f.y,f.r*(.5+p*.6));G.addColorStop(0,'#fff');G.addColorStop(.3,'#ffe88a');G.addColorStop(.7,'#ff7a1ccc');G.addColorStop(1,'#ff3a0000');oval(g,G,f.x,f.y,f.r*(.5+p*.6))}
    else if(f.t==='beam'){g.save();if(!f.h){g.beginPath();g.rect(0,TOP,W,TOP);g.clip();g.translate(0,TOP);g.translate(f.p,0);g.rotate(Math.PI/2)}else g.translate(0,f.p);g.globalAlpha=q;g.fillStyle='#ffb21c';g.fillRect(0,-1.6*q,W,3.2*q);g.fillStyle='#fff';g.fillRect(0,-.8*q,W,1.6*q);g.restore()}
    else if(f.t==='bolt'){const c=where(f.o);if(c||f.X!==undefined){if(c){f.X=c[0]*B+2;f.Y=f.o.y+2}g.globalAlpha=Math.min(1,q*2);for(const[w,c2]of[[.7,'#b05cff'],[.25,'#fff']]){g.strokeStyle=c2;g.lineWidth=w;g.beginPath();g.moveTo(f.x,f.y);for(let i=1;i<6;i++)g.lineTo(f.x+(f.X-f.x)*i/6+R()*1.4-.7,f.y+(f.Y-f.y)*i/6+R()*1.4-.7);g.lineTo(f.X,f.Y);g.stroke()}}}
    else if(f.t==='shot'){const e=p*p,a=f.x+(f.X-f.x)*e+Math.sin(p*Math.PI)*f.c,b=f.y+(f.Y-f.y)*e;g.globalAlpha=1;oval(g,'#ffffff55',a,b,1.1);oval(g,f.col,a,b,.7);oval(g,'#fff',a-.15,b-.15,.3)}
    else if(f.t==='fly'){const e=p<.5?2*p*p:1-2*(1-p)**2,a=f.x+(f.X-f.x)*e,b=f.y+(f.Y-f.y)*e-Math.sin(p*Math.PI)*7,fl=Math.sin(now*34);g.globalAlpha=1;g.save();g.translate(a,b);if(f.X>f.x)g.scale(-1,1);if(f.load)g.drawImage(tiles[f.load],-1.3,.4,2.6,2.6);fillP(g,'#dfe9f2',[[1,0],[2.9,-.7],[2.7,.7]]);oval(g,'#fff',0,0,1.8,1,.1);oval(g,'#fff',-1.6,-.9,.85);fillP(g,'#ff9a1c',[[-2.3,-1.1],[-3.2,-.7],[-2.3,-.5]]);oval(g,'#1c2430',-1.8,-1.05,.16);fillP(g,'#e8f1f8',[[-.7,-.3],[1.1,-.3],[.9,-3*fl]]);g.restore()}
    else if(f.t==='plus'){g.globalAlpha=Math.min(1,q*2);label('+1',f.x,f.y-p*5,2.6)}
    g.globalAlpha=1}
  g.restore();
  for(const p of parts){g.globalAlpha=Math.min(1,p.l*3);g.save();g.translate(p.x,p.y);g.rotate(p.r);fillP(g,p.c,[[-p.z*.6,-p.z*.4],[p.z*.6,-p.z*.2],[p.z*.1,p.z*.6]]);g.restore()}
  g.globalAlpha=1;
  if(flash>0){g.fillStyle=`rgba(190,240,255,${flash})`;g.fillRect(0,0,W,H)}
  if(boss&&state!=='win'&&boss.cast>0){g.fillStyle=`rgba(255,40,70,${.1*boss.cast})`;g.fillRect(0,TOP,W,TOP)}
  if(cur&&board[cur[0]]){const y=H-B*(cur[1]+1);g.strokeStyle='#fff';g.lineWidth=.8;g.strokeRect(cur[0]*B+.2,y+.2,B-.4,B-.4);g.strokeStyle='#e3202f';g.lineWidth=.4;g.strokeRect(cur[0]*B+.2,y+.2,B-.4,B-.4)}
  if(tool!==null){g.strokeStyle='#ffd548';g.globalAlpha=.6+.4*Math.sin(now*8);g.lineWidth=.6;g.strokeRect(.3,TOP+.3,W-.6,TOP-.6);g.globalAlpha=1}
  if(msg){const p=1.1-msg.l,z=p<.15?p/.15*1.15:1;g.globalAlpha=Math.min(1,msg.l*3);label(msg.x,18,43-p*3,Math.max(.5,5.4*z));g.globalAlpha=1}}
function drawHero(){
  const w=hc.width,h=hc.height;if(!w)return;state='idle';freeze=0;door=0;kx=17.6;const k=Math.min(Math.max(w/22,h/21),h/20);wx=30.5+Math.sin(now*.6)*1.4;
  hg.setTransform(k,0,0,k,w/2-k*21.2,h*(w>h*1.3?.76:.8)-k*30);const x0=21.2-w/2/k-1,x1=21.2+w/2/k+1;
  bricks(hg,Math.floor(x0/3.4)*3.4,30-1.7*16,x1,31,theme.brick,theme.line);floorArt(hg);hg.fillStyle=theme.rimD;hg.fillRect(12.4,18.4,99,13);hg.fillStyle=theme.rim;hg.fillRect(12.6,18.6,99,.4);
  roomBack(hg);for(let i=0;i<70;i++){const y=(i/7|0)*1.15+20.6,x=12.3-(i%7)*1.2-(y%2>1?.5:0);hg.save();hg.translate(x-.9,y-.9);stone(...theme.peb(i%8),i%8)(hg);hg.restore()}
  hg.fillStyle=theme.rimD;hg.fillRect(x0,31,x1-x0,99);hg.fillStyle=theme.mid;hg.fillRect(x0,31.5,x1-x0,99);room(hg,.6,'push');
  // on wide screens the scene gets a wall on both sides
  for(const[a,b,e]of[[x0,4.6,4.6],[36,x1,36]])if(b-a>1.2){hg.save();hg.beginPath();hg.rect(a,-9,b-a,40.2);hg.clip();bricks(hg,Math.floor(a/3.4)*3.4,30-1.7*22,b,31.2,theme.brick,theme.line);hg.restore();hg.fillStyle=theme.rimD;hg.fillRect(e-.5,18.4,1,12.8);hg.fillStyle=theme.rim;hg.fillRect(e-.25,18.4,.5,12.8)}
  hg.fillStyle=grad(hg,8,20,'#0007','#0000');hg.fillRect(x0,0,x1-x0,20)}

// ---------- loop ----------
function update(dt){
  now+=dt;if(paused)return;acc=Math.min(acc+dt,.07);while(acc>=1/60){stepSand();acc-=1/60}
  const e=1-Math.exp(-dt*24);for(const o of grains){o.px+=(o.x-o.px)*e;o.py+=(o.y-o.py)*e}
  for(const col of board)col.forEach((o,r)=>{const y=H-B*(r+1);if(o.y<y){o.vy+=190*dt;o.y+=o.vy*dt;if(o.y>=y){o.y=y;if(o.vy>14){o.sq=.25}o.vy=0}}else{o.y=y;o.vy=0}o.sh-=dt;o.pop=Math.max(0,o.pop-dt*3);o.sq-=dt});
  for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=60*dt;p.r+=p.vr*dt;p.l-=dt}parts=parts.filter(p=>p.l>0);if(parts.length>450)parts.splice(0,parts.length-450);
  for(const f of fx)f.l-=dt;fx=fx.filter(f=>f.l>0);
  if(jobs.length){const due=[];jobs=jobs.filter(q=>(q.d-=dt)>0||(due.push(q),false));due.forEach(q=>q.f());if(due.length&&!jobs.length)sweep()}
  if(msg&&(msg.l-=dt)<=0)msg=null;shake=Math.max(0,shake-dt*2.6);flare=Math.max(0,flare-dt*1.4);flash=Math.max(0,flash-dt);
  const n=left(),goal=boss?30-Math.min(1,t/T)*7.5:33.5-Math.min(1,t/T)*(theme.threat==='slime'?10:11);wx+=(goal-wx)*Math.min(1,dt*8);
  if(state==='ready'){idle+=dt;if(idle>1.5&&!hint&&!daily)hint=best()}
  if(state==='play'){
    if(daily)playDaily(dt,n);else if(freeze>0)freeze-=dt;else t+=dt;if(boss)bossTick(dt);if(state!=='play')return;spukTick(dt);
    idle+=dt;if(idle>3.5&&!daily&&!hint&&!jobs.length)hint=best();spreadGoo(dt);
    if(t/T>.72&&freeze<=0&&!daily&&(tick-=dt)<=0){tick=.65;sfx('tick')}
    if(n<=5&&!boss)end(true);else if(t>=T&&!daily)end(false)}
  else if(state==='win'){door=Math.min(11,door+dt*24);if(door>8&&kx>13.7)kx-=dt*10}
  if(ended>0&&(ended-=dt)<=0&&!sim)after();
  if(!sim){$('bar').firstChild.style.width=boss?100*Math.max(0,boss.hp)/boss.max+'%':Math.min(100,100*(1-Math.max(0,n-5)/(total-48)))+'%';$('game').querySelector('main').classList.toggle('danger',state==='play'&&t/T>.72);const q=daily?dailyStars():starsNow();[...$('stars').children].forEach((e,i)=>e.classList.toggle('on',i<q))}}
