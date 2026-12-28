// What keeps you playing: achievements, costumes and the daily puzzle. Also keyboard and mouse, the frame loop and the start.

// ---------- achievements ----------
const stat=(k,n)=>{if(sim)return;const q=save.stat;q[k]=n===undefined?(q[k]||0)+1:Math.max(q[k]||0,n)};
const S_=k=>()=>save.stat[k]||0,allStars=()=>[...Object.values(save.stars),...Object.values(save.pstars)].reduce((a,b)=>a+b,0);
const ACH=[
 ['first','Erste Rettung','Rette den König einmal',1,()=>Math.max(save.stat.wins||0,Object.keys(save.stars).length,Object.keys(save.pstars).length),30],
 ['blocks','Abrissbirne','Räume 1000 Blöcke ab',1000,S_('blocks'),80],
 ['big','Riesengruppe','Räume 12 Blöcke auf einmal ab',12,S_('big'),60],
 ['rockets','Raketenstart','Zünde 25 Raketen',25,S_('rockets'),50],
 ['bombs','Sprengmeister','Zünde 20 Bomben',20,S_('bombs'),60],
 ['orbs','Regenbogen','Nutze 8 Regenbogenkugeln',8,S_('orbs'),80],
 ['doves','Taubenpost','Lass 15 Tauben fliegen',15,S_('doves'),60],
 ['combos','Doppelt hält besser','Kombiniere 10-mal zwei Spezialsteine',10,S_('combos'),100],
 ['boss1','Bossbezwinger','Besiege einen Boss',1,S_('bosses'),50],
 ['boss5','Bossjäger','Besiege 5 Bosse',5,S_('bosses'),150],
 ['pins','Stabmeister','Löse alle 12 Stab-Rätsel',12,()=>Object.keys(save.pstars).length,150],
 ['star20','Sternensammler','Sammle 20 Sterne',20,allStars,60],
 ['star60','Sternenhimmel','Sammle 60 Sterne',60,allStars,150],
 ['daily','Stammgast','Löse 3 Tage nacheinander das Tagesrätsel',3,()=>save.daily.best||0,120],
 ['ghost','Geisterjäger','Schaffe alle 10 Geisterlevel',10,()=>Object.keys(save.stars).filter(k=>k>1000).length,200]];
const toasts=[];
function checkAch(){
  if(sim)return;for(const[id,name,,goal,val,coins]of ACH)if(!save.ach[id]&&val()>=goal){save.ach[id]=1;save.coins+=coins;toasts.push([name,coins,SKINS.find(q=>q.ach===id)])}
  if(toasts.length&&$('toast').hidden)nextToast()}
function nextToast(){const q=toasts.shift(),e=$('toast');if(!q){e.hidden=true;return}
  e.innerHTML='<i class="st">★</i><span><b></b><br></span>';e.querySelector('b').textContent='Erfolg: '+q[0];e.querySelector('span').append(`+${q[1]} Münzen${q[2]?', Kostüm „'+q[2].name+'“':''}`);
  e.hidden=true;e.offsetWidth;e.hidden=false;sfx('ach');store();setTimeout(nextToast,2600)}

// ---------- panels ----------
function panel(title,html){dialog({title,html,btn:[['Fertig',()=>{menu()}]]});$('ov').className='wide'}
function achPanel(){
  panel('Erfolge',`<div class="list">${ACH.map(([id,n,tx,goal,val,c])=>{const v=Math.min(goal,val()),ok=save.ach[id],k=SKINS.find(q=>q.ach===id);return`<div class="row${ok?' ok':''}"><i class="st">★</i><div><b>${n}</b><small>${tx}</small><div class="mini"><i style="width:${100*v/goal}%"></i></div></div><span>${ok?'Geschafft':v+'/'+goal}<small>+${c}${k?' und Kostüm':''}</small></span></div>`}).join('')}</div>`)}
function skinPanel(){
  panel('Garderobe',`<p class="have"><i class="coin"></i> <b class="coins">${save.coins}</b></p><div class="skins">${SKINS.map((q,i)=>{const own=save.skins.includes(i)||q.ach&&save.ach[q.ach],a=q.ach&&ACH.find(z=>z[0]===q.ach);
    return`<button class="skin${skin===i?' on':''}" data-s="${i}" ${own||q.price?'':'disabled'}><canvas width="200" height="240"></canvas><b>${q.name}</b><small>${skin===i?'Angezogen':own?'Anziehen':q.price?`<i class="coin"></i> ${q.price}`:'Erfolg „'+a[1]+'“'}</small></button>`}).join('')}</div>`);
  document.querySelectorAll('.skin').forEach((b,i)=>{const x=b.querySelector('canvas').getContext('2d'),q=SKINS[i];x.scale(17,17);if(b.disabled)x.globalAlpha=.45;king(x,5.6,13.4,.4,{mode:'idle',skin:i,cause:'none'});
    b.onclick=()=>{const own=save.skins.includes(i)||q.ach&&save.ach[q.ach];if(!own){if(save.coins<q.price){sfx('no');b.querySelector('small').textContent='Zu wenig Münzen';return}save.coins-=q.price;save.skins.push(i);sfx('coin')}else sfx('click');save.skin=skin=i;store();const y=$('dlg').scrollTop;skinPanel();$('dlg').scrollTop=y}})}

// ---------- daily puzzle: same board for everyone on that day, moves instead of time ----------
const today=(d=0)=>{const q=new Date();q.setDate(q.getDate()+d);return q.getFullYear()*10000+(q.getMonth()+1)*100+q.getDate()};
const seeded=a=>()=>{a=a+0x6D2B79F5|0;let q=Math.imul(a^a>>>15,1|a);q=q+Math.imul(q^q>>>7,61|q)^q;return((q^q>>>14)>>>0)/4294967296};
function dailyCfg(seed){const q=seeded(seed*7+1),i=n=>q()*n|0;return{world:i(5),shape:i(5),flip:q()<.5,kinds:4,reserve:70+i(90),T:100,crates:2+i(3)*2,iron:i(3)*2,ice:i(3)*2,goo:0,candles:0,spuk:0}}
// the game plays the day's board itself first: that proves it can be solved and sets the number of moves
function solveDaily(seed){
  const day={seed,used:0,limit:99},was=sim;sim=true;startLevel(999,day);state='play';
  while(state==='play'&&day.used<40){const q=best();if(q)tap(...q[0]);for(let i=0;i<110&&state==='play';i++)update(1/60);if(!q)break}
  const ok=state==='win';sim=was;return ok?day.used:0}
function dailyPuzzle(d){for(let i=0;i<20;i++){const seed=d*10+i,n=solveDaily(seed);if(n)return{d,seed,limit:n+2}}}
function startDaily(){
  const d=today();if(save.daily.d!==d||!save.daily.seed){const q=dailyPuzzle(d);Object.assign(save.daily,q);store()}
  startLevel(999,{seed:save.daily.seed,limit:save.daily.limit,used:0,quiet:0})}
function dailyIntro(){startDaily();dialog({title:'Tagesrätsel',text:`Heute hast du ${daily.limit} Züge, um den Schacht zu leeren. Die Gefahr rückt nur vor, wenn du ziehst. Denk also in Ruhe nach!`,pic:x=>{plate(x,'#ffe9b8');x.fillStyle='#e3202f';x.fillRect(.08,.3,3.84,.9);x.fillStyle='#5a2410';x.font='700 1.9px "Lilita One",sans-serif';x.textAlign='center';x.fillText(new Date().getDate(),2,3.05)},btn:[['Los geht’s',()=>{}]]})}
const dailyStars=()=>{const q=daily.limit-daily.used;return q>=3?3:q>=1?2:1};
let lastLeft=0;
function playDaily(dt,n){
  const goal=T*.97*daily.used/daily.limit;t+=(goal-t)*Math.min(1,dt*4);
  daily.quiet=jobs.length||n!==lastLeft||board.some((q,c)=>q.some((o,r)=>o.y<H-B*(r+1)))?0:(daily.quiet||0)+dt;lastLeft=n;
  if(daily.used>=daily.limit&&n>5&&daily.quiet>1.4)end(false)}
function endDaily(win){
  const q=save.daily,d=today(),fresh=win&&q.done!==d;
  if(win){const st=dailyStars();let text='Morgen wartet ein neues Rätsel.';
    if(fresh){q.streak=q.done===today(-1)?(q.streak||0)+1:1;q.best=Math.max(q.best||0,q.streak);q.done=d;const c=40+10*Math.min(6,q.streak);save.coins+=c;stat('wins');text=`+${c} Münzen. ${q.streak>1?q.streak+' Tage in Folge! ':''}${text}`}
    q.stars=Math.max(fresh?0:q.stars||0,st);checkAch();store();sfx('win');for(let i=0;i<110;i++)parts.push({x:R()*36,y:18+R()*8,vx:R()*30-15,vy:-12-R()*24,r:R()*6,vr:R()*16-8,l:1.4+R(),c:COL[R()*4|0],z:.7+R()*.7});
    ended=1.9;after=()=>dialog({title:'Tagesrätsel gelöst!',low:1,html:starHtml(st),text,btn:[['Zur Karte',openMap],['Nochmal',startDaily,'low']]})}
  else{sfx('lose');ended=1;after=()=>dialog({title:'Keine Züge mehr!',low:1,text:'Große Gruppen und Spezialsteine sparen Züge. Du kannst es beliebig oft versuchen.',btn:[['Nochmal',startDaily],['Zur Karte',openMap,'low']]})}}

// ---------- map additions ----------
function menu(){
  const n=ACH.filter(a=>save.ach[a[0]]).length,done=save.daily.done===today();
  $('menu').innerHTML=`<button data-m="daily"><svg viewBox="0 0 34 34"><rect x="4" y="6" width="26" height="24" rx="4" fill="#fff4dc"/><path d="M4 10a4 4 0 0 1 4-4h18a4 4 0 0 1 4 4v4H4z" fill="#e3202f"/><path d="M11 3v6M23 3v6" stroke="#5a2410" stroke-width="3" stroke-linecap="round"/><path d="m11 22 4 4 8-8" fill="none" stroke="${done?'#3f9f22':'#d8c7a4'}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Tagesrätsel</b><small>${done?'Gelöst':'Neu!'}</small></button>
  <button data-m="skin"><svg viewBox="0 0 34 34"><path d="M5 27 3 10l8 6 6-10 6 10 8-6-2 17z" fill="#ffc832" stroke="#8f5a0c" stroke-width="2" stroke-linejoin="round"/><circle cx="17" cy="21" r="3" fill="#e3202f"/></svg><b>Garderobe</b><small>${SKINS[skin].name}</small></button>
  <button data-m="ach"><svg viewBox="0 0 34 34"><path d="m17 3 4.300 9 9.700 1.200-7.200 6.800 1.900 9.700L17 25l-8.700 4.700 1.900-9.700L3 13.200 12.700 12z" fill="#ffd23c" stroke="#8f5a0c" stroke-width="2" stroke-linejoin="round"/></svg><b>Erfolge</b><small>${n} von ${ACH.length}</small></button>`}
$('menu').onclick=e=>{const b=e.target.closest('button');if(!b)return;sfx('click');({daily:dailyIntro,skin:skinPanel,ach:achPanel})[b.dataset.m]()};
const GHOST_AT=20;
function ghostSection(){
  const th=THEMES[4],have=allStars(),open=have>=GHOST_AT||save.ghost>1;
  return`<div class="world" style='background:${wall(th)}'><h2 class="wname">Geisterschloss</h2>${open?'':`<p class="lock">Öffnet sich mit ${GHOST_AT} Sternen. Du hast ${have}.</p>`}<div class="pgrid g5">${Array.from({length:10},(_,i)=>{const l=1001+i,st=save.stars[l]||0,o=open&&i<save.ghost;return`<button class="node${o&&!st?' now':''}${i===9?' boss':''}" data-l="${l}" ${o?'':'disabled'} aria-label="Geisterlevel ${i+1}${i===9?', Boss':''}${o?`, ${st} Sterne`:', gesperrt'}">${i+1}${st?`<span>${[1,2,3].map(k=>`<i class="${k<=st?'on':''}">★</i>`).join('')}</span>`:''}</button>`}).join('')}</div></div>`}

// ---------- mouse and keyboard ----------
cv.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||paused||!$('ov').hidden){hover=null;return}const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)/s-1,y=(e.clientY-b.top)/s-1;hover=null;cur=null;
  if(screen_==='pins'){cv.style.cursor=nearPin(x,y+V0)?'pointer':'';return}
  let hot=false;if(x>=0&&x<W&&y>=TOP&&y<H){const[c,r]=cellAt(x,y),o=board[c]?.[r];if(tool!==null&&o){hover=new Set([o]);hot=true}else if(o?.sp){hover=new Set([o]);hot=true}else{const q=group(c,r);if(q.length>1){hover=new Set(q.map(([a,b])=>board[a][b]));hot=true}}}cv.style.cursor=hot?'pointer':''});
cv.addEventListener('pointerleave',()=>hover=null);
cv.addEventListener('pointerdown',e=>{cur=null;hover=null},true);
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||screen_==='map')return;audio();const k=e.key,lo=k.toLowerCase();
  if(!$('ov').hidden){if(k==='Escape'&&$('dlg').querySelector('.tog'))$('dlg').querySelector('.big').click();return}
  if(k==='Escape'||lo==='p'){$('pause').click();e.preventDefault();return}
  if(lo==='r'){restart();return}
  const on=document.activeElement;if((k==='Enter'||k===' ')&&on?.tagName==='BUTTON'&&!cur&&screen_!=='pins')return;
  const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[k];
  if(screen_==='pins'){const l=pins.filter(p=>!p.out);if(!l.length)return;if(d){const i=l.indexOf(selPin);selPin=l[(i+(d[0]+d[1]>0?1:-1)+l.length*2)%l.length];e.preventDefault()}else if((k==='Enter'||k===' ')&&selPin&&!selPin.out){pull(selPin);selPin=null;on?.blur?.();e.preventDefault()}return}
  if(d){on?.blur?.();cur=cur?[Math.max(0,Math.min(COLS-1,cur[0]+d[0])),Math.max(0,Math.min(ROWS-1,cur[1]+d[1]))]:[4,3];e.preventDefault()}
  else if((k==='Enter'||k===' ')&&cur){tap(...cur);e.preventDefault()}
  else if('123'.includes(k))$('boost').querySelector(`[data-i="${k-1}"]`)?.click()});

// ---------- loop ----------
let last=0,slow=0;
function frame(ts){
  const dt=Math.min(.05,(ts-last)/1000||0),a=performance.now();last=ts;
  if(screen_==='map'){now+=dt;drawHero()}else if(screen_==='pins'){updatePins(dt);drawPins()}else{update(dt);draw()}music();
  // weak device: draw fewer pixels instead of stuttering
  slow+=((performance.now()-a)-slow)*.03;if(slow>13&&maxDpr>1.5&&dpr>1.5){maxDpr=maxDpr>2?2:1.5;slow=0;size()}
  requestAnimationFrame(frame)}
skin=save.skins.includes(save.skin)||save.ach[SKINS[save.skin]?.ach]?save.skin:0;
checkAch();openMap();size();
// A new version reloads open pages: come back into the same level
const hot=window.claude?.hot,boot=d=>{if(d?.pin)startPins(d.pin);else if(d?.lv)startLevel(d.lv)};hot?.snapshot?.(()=>({lv:screen_==='game'&&!daily?lv:0,pin:screen_==='pins'?pn:0}));if(hot?.ready)hot.ready(boot);
requestAnimationFrame(frame);
