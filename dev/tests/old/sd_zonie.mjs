const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){
 // stage select by real keys: six entries, last = governor, wraps
 for(const k of ['ArrowUp','ArrowUp','ArrowDown','ArrowDown']) await H.tap(k); await H.sleep(300); await H.shot('sd_select');
 console.log('select',await H.ev(`EFCA.scene.getScene('Title').selItems.map(t=>t.text).join(' | ')`),'idx',await H.ev(`EFCA.scene.getScene('Title').selIdx`));
 await H.tap('ArrowUp'); await H.sleep(150); console.log('up wraps to',await H.ev(`EFCA.scene.getScene('Title').selIdx`)); await H.tap('Enter'); await H.sleep(1200); console.log('6 ->',await H.ev(`EFCA.scene.getScenes(true).map(s=>s.scene.key).join()`));
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Map',{stage:0});1`); await H.sleep(2500); await H.shot('sd_map');
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:0});1`); await H.sleep(1500);
 for(const [mv,d,jump] of [['golfswing',120],['teeoff',330],['divot',250],['divot',250,1]]){
  await H.ev(`(()=>{const s=${S},p=s.player;s.waveIdx=99;s.locked=false;s.queue=[];s.enemies.forEach(e=>e.remove=true);s.clearHazards();s.camX=3440;p.state='idle';p.inv=0;p.hp=100;p.z=0;p.x=3700;p.y=430;p.face=1;
   const e=s.spawnEnemy('zonie',1,{x:3700+${d},y:430});e.entered=true;e.face=-1;e.moves=[];e.cd=1e9;e.state='special';e.sp='${mv}';e.t=0;e.ph=0;SPECIALS['${mv}'].start(s,e);window.Z=e;return 1})()`);
  if(jump){ await H.sleep(760+300); await H.down('k'); await H.sleep(60); await H.up('k'); await H.sleep(900);} else { await H.sleep(mv==='golfswing'?680:850); await H.shot('zonie_'+mv); await H.sleep(1400);} 
  console.log(mv,jump?'(jumped)':'','player hp',await H.ev(S+'.player.hp'),'zonie state',await H.ev('Z.state'));
 }}
