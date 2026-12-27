// Plays with key presses only. Page code below only READS state and logs damage; it changes nothing.
const N=process.env.RUN, S=`EFCA.scene.getScene('Stage')`;
const READ=`(()=>{const a=EFCA.scene.getScenes(true)[0],k=a.scene.key;if(k!=='Stage')return {k};const s=a,p=s.player,al=s.enemies.filter(e=>e.alive),b=al.find(e=>e.boss)||al.sort((m,n)=>Math.hypot(m.x-p.x,(m.y-p.y)*2)-Math.hypot(n.x-p.x,(n.y-p.y)*2))[0];
 return {k,wave:s.waveIdx,locked:s.locked,cleared:s.cleared,cut:!!s.cut,lives:GAME.lives,score:GAME.score,taxed:GAME.taxed,cam:s.camX,
 p:{x:p.x,y:p.y,z:p.z,hp:p.hp,st:p.state,f:p.face},b:b&&{type:b.type,x:b.x,y:b.y,hp:b.hp,max:b.maxHp,st:b.state,sp:b.sp,ph:b.ph,t:b.t,closed:!!b.closed,inv:b.inv},
 hz:s.hazards.filter(h=>!h.dead).map(h=>({x:h.x,y:h.y,vx:h.vx,r:h.r,pun:!!h.punchable})),
 items:s.items.map(i=>({x:i.x,y:i.y,heal:i.I.heal===Infinity?999:i.I.heal||0})),props:s.props.filter(q=>q.alive).map(q=>({x:q.x,y:q.y}))}})()`;
export default async function(H){
 await H.sleep(1500); for(const k of ['ArrowUp','ArrowUp','ArrowDown','ArrowDown']){await H.tap(k,50);await H.sleep(120);} await H.sleep(400);
 for(let i=0;i<5;i++){await H.tap('ArrowDown',50);await H.sleep(150);} await H.tap('Enter'); await H.sleep(1200); await H.tap('Enter'); await H.sleep(1500);
 const held=new Set(), hold=async(...ks)=>{for(const k of [...held])if(!ks.includes(k)){held.delete(k);await H.up(k);}for(const k of ks)if(!held.has(k)){held.add(k);await H.down(k);}};
 let lastJ=0,lastK=0,cur='',t0=Date.now(),bt=0,bhp=0,prevHp=100,lost=0,shots={},last=null,lives=3; const log=[];
 const J=async()=>{if(Date.now()-lastJ>130){lastJ=Date.now();await H.tap('j',25);}}, K=async()=>{if(Date.now()-lastK>450){lastK=Date.now();await H.tap('k',25);}};
 while(Date.now()-t0<400000){
  const g=await H.ev(READ); if(!g||typeof g==='string'){await H.sleep(50);continue;}
  if(g.k!=='Stage'){ if(g.k==='Map'||g.k==='Story'){await H.tap('Enter');await H.sleep(500);continue;} last=last||{}; last.end=g.k; break; }
  last=g; const {p,b}=g;
  if(p.hp<prevHp)lost+=prevHp-p.hp; prevHp=p.hp; if(g.lives<lives){lives=g.lives;log.push('  lost a life to '+cur);}
  if((b?(g.wave===0?'crowd':b.type):cur==='crowd'&&g.wave===0&&g.locked?'crowd':'')!==cur){ if(cur)log.push(' '+cur+': '+((Date.now()-bt)/1000|0)+'s, damage taken '+lost+', lives '+g.lives+', fund '+g.score+(g.taxed?', taxed '+g.taxed:'')); cur=b?(g.wave===0?'crowd':b.type):''; bt=Date.now(); lost=0; }
  if(g.cut){await hold(); if(!shots.cut){shots.cut=1;await H.sleep(2200);} await H.tap('Enter',25); await H.sleep(500); continue;}
  if(g.cleared){await hold();await H.sleep(200);continue;}
  if(b&&b.hp<b.max*0.6&&!shots[b.type]){shots[b.type]=1;await H.shot('play'+N+'_'+b.type);}
  const go=(x,y,tol=10)=>{const k=[];if(Math.abs(x-p.x)>tol)k.push(x>p.x?'ArrowRight':'ArrowLeft');if(Math.abs(y-p.y)>7)k.push(y>p.y?'ArrowDown':'ArrowUp');return hold(...k);};
  // incoming danger
  const wave=g.hz.find(h=>h.y===0&&Math.abs(h.x-p.x)<105), ring=g.hz.find(h=>h.r!==undefined);
  const proj=g.hz.find(h=>h.pun&&h.vx&&Math.abs(h.y-p.y)<20&&(p.x-h.x)*h.vx>0&&Math.abs(h.x-p.x)<150);
  if(wave&&p.z===0){await K();continue;}
  if(ring&&b&&p.z===0){const d=Math.hypot(p.x-b.x,(p.y-b.y)*2.8);if(d-ring.r<95&&d-ring.r>-20){await K();continue;}}
  if(proj){await hold(proj.x>p.x?'ArrowRight':'ArrowLeft');if(Math.abs(proj.x-p.x)<115)await J();continue;}
  const food=g.items.filter(i=>i.heal?p.hp<75:!b).sort((q,r)=>Math.abs(q.x-p.x)-Math.abs(r.x-p.x))[0];
  if(food&&Math.abs(food.x-p.x)<450){await go(food.x,food.y);await H.sleep(20);continue;}
  if(b&&!(b.st==='special'&&b.sp==='wait')){
   const dx=b.x-p.x,adx=Math.abs(dx),side=dx>0?-1:1;
   const danger=(b.st==='windup')||(b.st==='attack')||(b.st==='special'&&['golfswing','stamp'].includes(b.sp)&&b.ph===0), dash=b.st==='special'&&['audit','pivot'].includes(b.sp);
   if(dash||danger){await hold(p.y>435?'ArrowUp':'ArrowDown');await H.sleep(20);continue;}
   if(['down','dead','getup'].includes(b.st)||b.closed||b.inv>0){await go(b.x+side*100,b.y);await H.sleep(20);continue;}
   if(p.hp<35&&!food){const q=g.props.filter(q=>q.x>g.cam+30&&q.x<g.cam+930)[0];if(q){if(Math.abs(q.x-p.x)>60||Math.abs(q.y-p.y)>14)await go(q.x-50,q.y);else{await hold(q.x>p.x?'ArrowRight':'ArrowLeft');await J();}await H.sleep(20);continue;}}
   if(adx>66||Math.abs(b.y-p.y)>13){await go(b.x+side*56,b.y);}
   else if((dx>0)!==(p.f>0)){await hold(dx>0?'ArrowRight':'ArrowLeft');}
   else{await hold();await J();}
  } else if(!b){
   const q=g.props.filter(q=>q.x>g.cam+30&&q.x<p.x+300)[0];
   if(q){if(Math.abs(q.x-p.x)>60||Math.abs(q.y-p.y)>14)await go(q.x-50,q.y);else{await hold(q.x>p.x?'ArrowRight':'ArrowLeft');await J();}}
   else await go(p.x+300,430);
  } else await go(b.x-140,b.y);
  await H.sleep(18);
 }
 await hold(); if(cur&&last.end!=='Victory')log.push(' '+cur+': unfinished or lost, damage '+lost);
 console.log('GAME',N,'->',last?.end||'timed out',((Date.now()-t0)/1000|0)+'s'+'\n'+log.join('\n')+'\n final fund '+await H.ev('GAME.score')+' taxed '+await H.ev('GAME.taxed')+' lives '+await H.ev('GAME.lives')); await H.sleep(4500); await H.shot('play'+N+'_end');
}
