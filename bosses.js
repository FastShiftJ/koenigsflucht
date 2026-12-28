// Bosses, the ghost world and the king's costumes. Drawn in pebble units like art.js.

// ---------- costumes ----------
const star=(x,c,a,b,r)=>{x.fillStyle=c;x.beginPath();for(let i=0;i<10;i++){const q=i*TAU/10-TAU/4,z=i%2?r*.45:r;x[i?'lineTo':'moveTo'](a+Math.cos(q)*z,b+Math.sin(q)*z)}x.closePath();x.fill()};
const crownHat=x=>{x.fillStyle=grad(x,-1.9,.2,'#fff0a0','#ffc832','#d98a0a');x.strokeStyle='#8f5a0c';x.lineWidth=.17;poly(x,[[-1.35,.1],[-1.6,-1.6],[-.72,-.85],[0,-2],[.72,-.85],[1.6,-1.6],[1.35,.1]]);x.fill();x.stroke();oval(x,'#e3202f',0,-.45,.28);oval(x,'#2f7df0',-.82,-.38,.17);oval(x,'#2f7df0',.82,-.38,.17);for(const[a,b]of[[-1.6,-1.65],[0,-2.05],[1.6,-1.65]])oval(x,'#fff3b0',a,b,.2)};
const SKINS=[
 {name:'König',robe:['#8b3fd0','#5a1f8c'],cape:'#4b1878',arm:'#7a35b5',trim:'#fff4dc',spot:'#3b2a20',hat:crownHat},
 {name:'Ritter',price:150,robe:['#d5dde6','#7f8b98'],cape:'#a3121f',arm:'#aab5c0',trim:'#e9eef3',spot:'#59626c',hat:x=>{
   x.fillStyle='#c4121f';x.beginPath();x.moveTo(.2,-1);x.bezierCurveTo(.5,-3.4,3,-3.2,3.1,-.4);x.bezierCurveTo(2.2,-1.6,1.4,-1.4,.9,-.6);x.fill();
   x.fillStyle=grad(x,-1.2,1.6,'#f2f6fa','#aab5c0','#6d7885');x.beginPath();x.moveTo(-1.75,.35);x.bezierCurveTo(-1.8,-1.7,1.6,-1.7,1.65,.4);x.lineTo(1.65,1.9);x.lineTo(.75,1.7);x.lineTo(.6,.35);x.closePath();x.fill();x.strokeStyle='#4a535d';x.lineWidth=.14;x.stroke();rr(x,'#e0a21f',-1.85,.1,2.6,.35,.1)}},
 {name:'Pirat',price:250,robe:['#d8323f','#8f1420'],cape:'#5e0b14',arm:'#c22935',trim:'#ffd94a',spot:'#a86a00',
   over:x=>{x.strokeStyle='#17131a';x.lineWidth=.16;x.beginPath();x.moveTo(-1.6,-8.75);x.lineTo(1.1,-8.2);x.stroke();oval(x,'#17131a',-.28,-8.3,.46,.46)},
   hat:x=>{x.fillStyle='#231c2b';x.beginPath();x.moveTo(-2.5,.25);x.quadraticCurveTo(-1.9,-2.3,0,-2.1);x.quadraticCurveTo(1.9,-2.3,2.5,.25);x.quadraticCurveTo(0,-.7,-2.5,.25);x.fill();x.strokeStyle='#ffd94a';x.lineWidth=.2;x.stroke();oval(x,'#fff',0,-1.25,.42,.38);x.fillStyle='#fff';x.fillRect(-.22,-1,.44,.3);oval(x,'#231c2b',-.15,-1.25,.11);oval(x,'#231c2b',.16,-1.25,.11)}},
 {name:'Zauberer',price:350,robe:['#3a63e0','#1c2f8c'],cape:'#142266',arm:'#3252c4',trim:'#ffe07a',spot:'#c97d08',
   over:x=>{star(x,'#ffe07a',.6,-4.9,.34);star(x,'#ffe07a',1.6,-3,.28);star(x,'#ffe07a',-.6,-2.7,.24)},
   hat:x=>{x.fillStyle=grad(x,-4,.3,'#5b82ff','#1c2f8c');x.beginPath();x.moveTo(-1.5,.1);x.lineTo(-.2,-3);x.quadraticCurveTo(.4,-4.2,1.6,-3.7);x.quadraticCurveTo(.9,-3.2,1,-2.4);x.lineTo(1.5,.1);x.fill();oval(x,'#142266',0,.1,2.3,.42);oval(x,'#ffe07a',0,-.12,1.5,.24);star(x,'#ffe07a',.1,-1.5,.42)}},
 {name:'Astronaut',price:500,robe:['#ffffff','#b9c6d6'],cape:'#8b9bb0',arm:'#dfe7f0',trim:'#ff7a1c',spot:'#fff',
   over:x=>{rr(x,'#3a4658',-.9,-5.6,1.7,1.1,.2);oval(x,'#ff4a4a',-.5,-5.05,.2);oval(x,'#4fd64a',.05,-5.05,.2);oval(x,'#bfe8ff44',-.2,-7.9,2.25,2.2);x.strokeStyle='#eef6ff';x.lineWidth=.25;x.beginPath();x.ellipse(-.2,-7.9,2.25,2.2,0,0,TAU);x.stroke();x.strokeStyle='#ffffffcc';x.lineWidth=.3;x.beginPath();x.arc(-.2,-7.9,1.75,3.5,4.4);x.stroke()},
   hat:x=>{x.strokeStyle='#8b9bb0';x.lineWidth=.18;x.beginPath();x.moveTo(.7,-1);x.lineTo(1.1,-2.1);x.stroke();oval(x,'#ff4a4a',1.1,-2.2,.25)}},
 {name:'Drache',ach:'boss1',robe:['#5fc93a','#2a7d18'],cape:'#1d5c10',arm:'#4cae2c',trim:'#ffe07a',spot:'#ffe07a',
   over:x=>{for(let i=0;i<4;i++)fillP(x,'#ff9a35',[[1.5+i*.42,-6+i*1.05],[2.7+i*.4,-5.6+i*1.05],[2+i*.36,-4.9+i*1.05]])},
   hat:x=>{fillP(x,'#fff3b0',[[-.9,-.7],[-1.5,-2.3],[-.2,-1]]);fillP(x,'#fff3b0',[[.7,-.9],[1.3,-2.4],[1.4,-.5]]);x.fillStyle='#4cae2c';x.beginPath();x.moveTo(-1.8,.5);x.bezierCurveTo(-1.9,-1.8,1.9,-1.8,1.7,.8);x.lineTo(1.75,2.2);x.lineTo(.8,1.8);x.lineTo(.6,.4);x.closePath();x.fill();oval(x,'#fff',-1.15,-.35,.36);oval(x,'#1b2a08',-1.25,-.32,.17);oval(x,'#fff',-.2,-.45,.36);oval(x,'#1b2a08',-.3,-.42,.17)}},
 {name:'Goldkönig',ach:'star60',robe:['#ffe98a','#d98a0a'],cape:'#a86a00',arm:'#ffc832',trim:'#fff',spot:'#e3202f',
   over:x=>{for(const[a,b,c]of[[.4,-5,'#e3202f'],[1.4,-3.1,'#2f7df0'],[-.5,-2.7,'#22a52b']])oval(x,c,a,b,.26)},hat:x=>{x.save();x.scale(1.3,1.35);crownHat(x);x.restore()}},
 {name:'Gespenst',ach:'ghost',robe:['#f4efff','#b7a6e0'],cape:'#8f7cc4',arm:'#e6dcff',trim:'#fff',spot:'#b7a6e0',
   over:x=>{x.fillStyle=grad(x,-9.6,-1.4,'#ffffff','#d9ccf7');x.beginPath();x.moveTo(-1.7,-7.6);x.bezierCurveTo(-1.7,-10,1.5,-10,1.6,-7.6);x.bezierCurveTo(2.2,-5,3,-3.6,3.3,-1.3);x.quadraticCurveTo(2.5,-2.1,1.9,-1.4);x.quadraticCurveTo(1.1,-2.1,.4,-1.4);x.quadraticCurveTo(-.4,-2.1,-1.5,-1.3);x.bezierCurveTo(-1.9,-3.5,-1.9,-5.6,-1.7,-7.6);x.fill();oval(x,'#2b1c4a',-1.05,-7.9,.3,.42);oval(x,'#2b1c4a',-.15,-7.9,.3,.42);oval(x,'#2b1c4a',-.65,-6.9,.26,.34);oval(x,'#ffb0c888',-1.35,-7.2,.25,.16);oval(x,'#ffb0c888',.25,-7.2,.25,.16)},hat:crownHat}];
let skin=0;

// ---------- ghosts ----------
function ghost(x,a,b,z,now,c0='#ffffff',c1='#9d86e0'){
  x.save();x.translate(a,b+Math.sin(now*2.2+a)*.25);x.scale(z,z);x.fillStyle=grad(x,-3,3,c0,c1);x.beginPath();x.moveTo(-2,0);x.bezierCurveTo(-2.1,-4,2.1,-4,2,0);
  for(let i=0;i<=8;i++)x.lineTo(2-i*.5,2.5+Math.sin(now*6+i*1.6)*.45);x.closePath();x.fill();
  for(const q of[-.95,.25]){oval(x,'#1c0f38',q,-.75,.42,.6);oval(x,'#d9b8ff',q-.08,-.7,.16,.22)}oval(x,'#1c0f38',-.35,.65,.55,.5+Math.abs(Math.sin(now*3+a))*.45);
  x.fillStyle=c0;x.beginPath();x.ellipse(-2.1,.5+Math.sin(now*4)*.2,.9,.42,.5,0,TAU);x.fill();x.restore()}
function ghostWall(x,w,now){
  const G=x.createLinearGradient(w-2.5,0,w+5,0);G.addColorStop(0,'#b79cff00');G.addColorStop(.45,'#8a6cdccc');G.addColorStop(1,'#3b2570');x.fillStyle=G;x.fillRect(w-2.5,19,W-w+3,11);
  for(let i=0;i<7;i++)oval(x,'#d3c2ff33',w+1+hash(i,2)*8+Math.sin(now+i)*1.2,20+i*1.5,2.4,1.1);
  ghost(x,w+6.5,22.4,.85,now+1);ghost(x,w+6,27.2,.9,now+2);ghost(x,w+.2,22.2,.95,now);ghost(x,w+.4,27,1.02,now+.7)}

// ---------- bosses: front edge at x=0, feet at y=0, facing left ----------
const BOSS={
 spikes:{name:'Baron Blech',throws:'crate',text:'Er wirft Kisten auf dein Feld.'},
 ice:{name:'Yeti Zottel',throws:'ice',text:'Er friert deine Blöcke ein.'},
 fire:{name:'Drache Glut',throws:'iron',text:'Er schleudert Eisenkisten auf dein Feld.'},
 slime:{name:'König Glibber',throws:'goo',text:'Er spuckt Schleim, der sich ausbreitet.'},
 ghost:{name:'Graf Grusel',throws:'spuk',text:'Er verhext deine Blöcke, damit sie die Farbe wechseln.'}};
const eye=(x,a,b,r,mad,c='#c4121f')=>{oval(x,'#fff',a,b,r,r*1.05);oval(x,c,a-r*.25,b+r*.08,r*.5);oval(x,'#140508',a-r*.3,b+r*.08,r*.26);x.strokeStyle='#1b0d0d';x.lineWidth=r*.42;x.lineCap='round';x.beginPath();x.moveTo(a-r*1.1,b-r*(1.25-mad*.2));x.lineTo(a+r*.9,b-r*(1.25+mad*.3));x.stroke()};
const BOSSART={
 spikes(x,now,m,cast){
  x.strokeStyle='#59626c';x.lineWidth=1.3;x.lineCap='round';for(const a of[3.4,5.6]){x.beginPath();x.moveTo(a,-2.4);x.lineTo(a-.2,-.6);x.stroke();oval(x,'#3a424b',a-.5,-.45,1.1,.55)}
  x.save();x.translate(7,-5.6);x.rotate(-.5-cast*1.1+Math.sin(now*2)*.08);x.strokeStyle='#7a4316';x.lineWidth=.7;x.beginPath();x.moveTo(0,0);x.lineTo(1.2,-3.4);x.stroke();for(let i=0;i<8;i++){const q=i*TAU/8;fillP(x,'#c9d1d9',[[1.3+Math.cos(q)*2,-4.4+Math.sin(q)*2],[1.3+Math.cos(q+.35)*1.1,-4.4+Math.sin(q+.35)*1.1],[1.3+Math.cos(q-.35)*1.1,-4.4+Math.sin(q-.35)*1.1]])}oval(x,'#77828e',1.3,-4.4,1.25);x.restore();
  oval(x,grad(x,-7,-1.4,'#aab5c0','#5a6570'),4.6,-4,3,2.9);x.fillStyle='#8c4a1c';for(const[a,b]of[[5.6,-5],[3.7,-2.6],[6.3,-3]])oval(x,'#a55a2688',a,b,.7,.4);
  x.fillStyle='#d92a3a';x.beginPath();x.moveTo(4.4,-10);x.bezierCurveTo(5.5,-11.6,8.6,-10.6,8,-7.2);x.bezierCurveTo(7.2,-8.8,6,-9,5,-9);x.fill();
  x.fillStyle=grad(x,-10.4,-5.8,'#e6ecf2','#8d97a3','#59626c');x.beginPath();x.roundRect(1.8,-10.2,4.6,4.6,[2.2,2.2,.8,.8]);x.fill();rr(x,'#1a1014',1.5,-8.6,3.6,1.1,.3);oval(x,m?'#ff3b1c':'#ffb21c',2.3,-8.05,.36+Math.sin(now*6)*.05);oval(x,m?'#ff3b1c':'#ffb21c',3.7,-8.05,.36+Math.sin(now*6)*.05);x.strokeStyle='#3a424b';x.lineWidth=.18;x.beginPath();for(let i=0;i<4;i++){x.moveTo(2.1+i*.7,-7);x.lineTo(2.1+i*.7,-6)}x.stroke();rr(x,'#e0a21f',1.6,-9.1,4.9,.35,.1);
  x.save();x.translate(1.4,-4+Math.sin(now*3)*.12);for(const[a,b]of[[-2.6,0],[-1.9,-1.9],[-1.9,1.9]])fillP(x,'#eef2f6',[[a*.6,b*.8-.6],[a-1.1,b],[a*.6,b*.8+.6]]);oval(x,'#5a3508',0,0,2.45,2.9);oval(x,grad(x,-2.6,2.6,'#ff6a5a','#9c1c26'),0,0,2.05,2.5);oval(x,'#e0a21f',0,0,.8,.95);oval(x,'#fff3b0',-.2,-.25,.25);x.restore()},
 ice(x,now,m,cast){
  const fur=(a,b,r,q,c)=>{x.fillStyle=c;x.beginPath();for(let i=0;i<=30;i++){const t=i/30*TAU,z=1+(i%2?.1:-.03);x[i?'lineTo':'moveTo'](a+Math.cos(t)*r*z,b+Math.sin(t)*q*z)}x.fill()};
  for(const a of[3,6])fur(a,-1,1.5,1.1,'#bcd8e8');fur(4.6,-4.6,3.6,4,grad(x,-9,0,'#ffffff','#a9cfe4'));oval(x,'#dff1fa',4,-3.6,2,2.2);
  x.save();x.translate(7,-6.4);x.rotate(-cast*1.6);fur(1,1.2,1.1,2.1,'#cfe6f2');x.restore();x.save();x.translate(2.2,-6);x.rotate(.7+cast*1.3+Math.sin(now*3)*.12);fur(-.4,1.5,1.05,2.2,'#eaf6fc');for(let i=-1;i<2;i++)fillP(x,'#3d6f8c',[[-.7+i*.5,3.3],[-.3+i*.5,3.3],[-.55+i*.55,4.3]]);x.restore();
  for(const d of[-1,1])fillP(x,'#6d5a48',[[3.6+d*1.7,-9.2],[3.6+d*2.9,-11],[3.6+d*2.5,-8.6]]);fur(3.6,-8.2,2.4,2.1,'#ffffff');oval(x,'#6fb6da',3.1,-7.9,1.75,1.45);eye(x,2.4,-8.4,.52,1+m,'#1c5fa8');eye(x,3.8,-8.4,.52,1+m,'#1c5fa8');oval(x,'#163a55',2.9,-7.1,.95,.42+cast*.35);for(const a of[2.3,3.4])fillP(x,'#fff',[[a-.2,-7.4],[a+.25,-7.4],[a,-6.7]])},
 fire(x,now,m,cast){
  x.fillStyle='#8f1a10';x.beginPath();x.moveTo(6,-6);x.lineTo(8.4,-11-Math.sin(now*4)*.6);x.lineTo(9.6,-8);x.lineTo(12,-9.4);x.lineTo(11,-4);x.fill();
  x.fillStyle=grad(x,-9,0,'#ff5a34','#a3180e');x.beginPath();x.moveTo(4,0);x.bezierCurveTo(2.6,-3,4.6,-5,3.4,-7);x.lineTo(6.6,-8.4);x.bezierCurveTo(8.6,-6,13,-5,13,0);x.fill();
  x.fillStyle='#ffc86a';x.beginPath();x.moveTo(4.6,0);x.bezierCurveTo(3.4,-3,5.2,-5,4.2,-6.6);x.lineTo(5.2,-6.6);x.bezierCurveTo(6.4,-4,6,-2,7,0);x.fill();for(let i=0;i<4;i++)fillP(x,'#ffb23a',[[6.7+i*.9,-8.2+i*1.3],[8.1+i*.9,-8.5+i*1.3],[7.4+i*.9,-6.9+i*1.3]]);
  x.save();x.translate(4.6,-7.8);x.rotate(-cast*.25+Math.sin(now*2)*.04);const o=.25+Math.abs(Math.sin(now*3))*.2+cast*.9;
  if(cast>.3)for(const[c,z]of[['#ff7a1c',1],['#ffe07a',.55]]){x.fillStyle=c;x.beginPath();x.moveTo(-3,.8);x.quadraticCurveTo(-5.4*z,-.4+Math.sin(now*20)*.3,-6.5*z,1.2);x.quadraticCurveTo(-5*z,2.4,-3,1.6);x.fill()}
  x.save();x.rotate(-o*.35);fillP(x,'#a3180e',[[.4,.4],[-3.6,1.2],[-3.2,1.9],[.4,2]]);for(let i=0;i<4;i++)fillP(x,'#fff',[[-3+i*.7,1.25],[-2.6+i*.7,1.2],[-2.8+i*.7,.6]]);x.restore();
  for(const[a,b]of[[.6,-1.6],[1.5,-1]])fillP(x,'#ffe9b8',[[a,b],[a+2.1,b-2],[a+1.1,b+.6]]);x.fillStyle=grad(x,-2.2,1.2,'#ff6a3c','#c9220a');x.beginPath();x.moveTo(1.9,.8);x.bezierCurveTo(2.4,-2.4,-.4,-2.8,-1.4,-1.2);x.quadraticCurveTo(-3.6,-1.4,-4,.2);x.quadraticCurveTo(-3.9,1,-3,.9);x.closePath();x.fill();for(let i=0;i<4;i++)fillP(x,'#fff',[[-3.4+i*.8,.8],[-2.9+i*.8,.8],[-3.15+i*.8,1.55]]);eye(x,-.5,-.95,.6,1.2+m,'#ff9a1c');oval(x,'#5a0c06',-3.4,-.35,.24,.16);x.restore()},
 slime(x,now,m,cast){
  x.save();x.scale(1.5,1.42+cast*.12);x.fillStyle=grad(x,-6.8,0,'#d2f75a','#6cbd20','#2f7010');x.beginPath();x.moveTo(-.8,0);x.bezierCurveTo(-1.4,-4.4,.4,-6.7,2.9,-6.7);x.bezierCurveTo(5.4,-6.7,7.2,-4,7,0);for(let i=0;i<8;i++)x.quadraticCurveTo(6.5-i,-.5+Math.sin(now*4+i)*.2,6-i*.97,0);x.fill();
  oval(x,'#f2ffc4cc',4.9,-5.2,.8,.4,.5);for(const[a,b,r]of[[5.6,-2.2,.45],[4.8,-.9,.3],[.6,-1,.3]])oval(x,'#c8f24e99',a,b,r);eye(x,1,-4.4,.78,1+m);eye(x,2.9,-4.4,.78,1+m);oval(x,'#3b0f22',1.8,-2.1,1.7,.75+cast*.6);oval(x,'#e8506a',2.1,-1.7+cast*.2,1,.38);for(const a of[.7,1.6,2.5])fillP(x,'#fff',[[a-.25,-2.72-cast*.4],[a+.3,-2.72-cast*.4],[a,-1.95-cast*.3]]);
  x.translate(2.9,-6.5);x.rotate(.08+Math.sin(now*3)*.05);crownHat(x);x.restore()},
 ghost(x,now,m,cast){
  x.save();x.translate(4,-5.6+Math.sin(now*2)*.5);x.fillStyle='#3a1a6b';x.beginPath();x.moveTo(1,-3.6);x.bezierCurveTo(6,-3,6.5,2,7+Math.sin(now*3)*.5,5);x.lineTo(1,4);x.fill();x.fillStyle='#c4121f';x.beginPath();x.moveTo(1.4,-2.9);x.bezierCurveTo(4.6,-2,5,2,5.4+Math.sin(now*3)*.5,4.4);x.lineTo(2,4);x.fill();
  x.restore();ghost(x,3.6,-5,1.75,now,'#ffffff',m?'#c98aff':'#a78be6');x.save();x.translate(3.6,-5+Math.sin(now*2.2+3.6)*.25);
  for(const a of[-1.7,.5]){oval(x,'#1c0f38',a,-1.3,.72,.95);oval(x,m?'#ff4a6a':'#c98aff',a-.12,-1.2,.3+cast*.2)}x.strokeStyle='#2b1c4a';x.lineWidth=.42;x.lineCap='round';x.beginPath();x.moveTo(-.6,.35);x.quadraticCurveTo(-2,.1,-2.7,-.7);x.moveTo(-.6,.35);x.quadraticCurveTo(.9,.1,1.7,-.7);x.stroke();
  oval(x,'#1b1026',.1,-4.55,2.4,.42);rr(x,'#1b1026',-1.35,-6.7,2.9,2.2,.25);rr(x,'#c4121f',-1.35,-5.3,2.9,.55,0);if(cast>0)for(let i=0;i<5;i++){const q=now*5+i*TAU/5;star(x,'#e3c4ff',-2.8+Math.cos(q)*1.3*cast,.8+Math.sin(q)*1.3*cast,.42)}x.restore()}};
// b: {hp,max,hurt,cast,mad}
function bossDraw(x,w,now,b,frozen){
  if(frozen)now=0;const k=theme.threat;x.save();x.beginPath();x.rect(13,16.5,23,13.6);x.clip();
  oval(x,'#0006',w+2.6,29.9,5,.5);x.translate(w-1.7+(b.hurt>0?Math.sin(b.hurt*70)*.35+.5:0),30-Math.abs(Math.sin(now*2.6))*.18);
  const z=b.hurt>0?1-b.hurt*.25:1;x.scale(.94*(2-z),.94*z);BOSSART[k](x,now,b.mad,b.cast);x.restore();
  if(b.hurt>.12){x.save();x.globalCompositeOperation='lighter';x.globalAlpha=b.hurt*1.6;const G=x.createRadialGradient(w+2,24.5,0,w+2,24.5,6);G.addColorStop(0,'#fff');G.addColorStop(1,'#ffffff00');x.fillStyle=G;x.fillRect(w-4,19,12,11);x.restore()}
  if(frozen){x.fillStyle='#9fe3ff66';x.fillRect(Math.max(13,w-3),19,W-w+3,11)}}
