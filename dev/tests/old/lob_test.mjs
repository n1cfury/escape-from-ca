const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){ await H.sleep(1200);
 for(const [st,t] of [[0,'ipabro'],[1,'steve'],[2,'winemom']]){
  await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:${st}});1`); await H.sleep(3500);
  const set=(o)=>H.ev(`(()=>{const s=${S},p=s.player;s.waveIdx=99;s.locked=false;s.queue=[];s.waymos=[];s.clearHazards();s.enemies.forEach(e=>{e.alive=false;e.remove=true});s.props.forEach(q=>{q.alive=false;q.img.destroy()});s.props=[];s.camX=1000;p.state='idle';p.x=1300;p.y=430;p.z=0;p.hp=100;p.inv=0;const e=window.E=s.spawnEnemy('${t}',1,{x:1600,y:440});e.entered=true;e.state='special';e.sp='lob';e.t=0;e.ph=0;SPECIALS.lob.start(s,e);window.G=[];${o||''};return 1})()`);
  await set(`const o=s.spawnLob;s.spawnLob=function(...a){const h=o.apply(this,a);G.push(Math.round(Math.atan2(h.vz,Math.abs(h.vx))*180/Math.PI));return h}`);
  await H.sleep(620); await H.shot('lob_'+t); await H.sleep(1900); console.log(t,'angles',await H.ev('JSON.stringify(G)'),'standing still hp',await H.ev(S+'.player.hp'),'z after',await H.ev('E.z'),await H.ev('E.state'));
  await set(); await H.sleep(600); await H.down('ArrowLeft'); await H.sleep(1600); await H.up('ArrowLeft'); console.log('  walking away hp',await H.ev(S+'.player.hp'));
  await set(`p.face=1`); await H.sleep(300); for(let i=0;i<14;i++){await H.tap('j',20);await H.sleep(110);} console.log('  punching hp',await H.ev(S+'.player.hp'),'score',await H.ev('GAME.score'));
  await set(`e.t=300;p.x=1550`); await H.ev(`${S}.hitEnemy(E,5,1,false,false);1`); await H.sleep(450); console.log('  hit mid-hop: z',await H.ev('E.z'),await H.ev('E.state'));
  await set(`e.cd=0;e.state='approach'`); await H.sleep(5000); console.log('  AI distance',await H.ev(`Math.round(Math.abs(E.x-${S}.player.x))`)); await H.ev(`delete ${S}.spawnLob;1`); }
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:5});1`); await H.sleep(3200);
 await H.ev(`(()=>{const s=${S},p=s.player;s.clearHazards();s.enemies.forEach(e=>{e.alive=false;e.remove=true});s.pendingBoss=false;s.bossEnt=null;s.waveIdx=99;s.camX=1000;p.x=1300;p.hp=100;p.inv=0;const w=s.cfg.waves[1],b=s.spawnBoss(w,1);b.x=1650;b.entered=true;s.bossEnt=b;b.state='special';b.sp='lights';b.t=0;b.ph=0;SPECIALS.lights.start(s,b);window.B=b;return 1})()`);
 await H.sleep(1250); await H.shot('lob_lights'); await H.sleep(1500); console.log('lights: hp',await H.ev(S+'.player.hp'),'moves',await H.ev('B.moves.join()'),'supervisor mul',await H.ev('STAGES[5].waves[3].hpMul'));
}
