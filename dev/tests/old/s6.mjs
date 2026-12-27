const S = `EFCA.scene.getScene('Stage')`;
const en = `JSON.stringify(${S}.enemies.map(e=>[e.type,e.x|0,e.y|0,e.state,e.hp|0]))`;
export default async function (H) {
  await H.sleep(400);
  await H.ev(`EFCA.scene.getScene('Title').scene.start('Stage',{stage:0}); 1`);
  await H.sleep(2600);
  // 1) combo on a stationary-ish zombie right in front
  await H.ev(`(()=>{const s=${S}; const e=s.spawnEnemy('zombie',1,{x:225,y:430}); e.cd=99999; e.entered=true; s.player.face=1; return 1})()`);
  await H.sleep(100);
  for (let i = 0; i < 3; i++) { await H.tap('j', 40); await H.sleep(150); }
  await H.sleep(250);
  console.log('after 3-hit combo:', await H.ev(en), 'score', await H.ev('GAME.score'));
  await H.shot('m1_combo');
  await H.sleep(1500);
  // 2) jump kick
  await H.ev(`(()=>{const s=${S}; for(const e of s.enemies){e.remove=true} return 1})()`); await H.sleep(100);
  await H.ev(`(()=>{const s=${S}; const e=s.spawnEnemy('gang',1,{x:250,y:430}); e.cd=99999; e.entered=true; s.player.face=1; return 1})()`);
  await H.tap('k', 40); await H.sleep(120); await H.tap('j', 40); await H.sleep(150); await H.shot('m2_jumpkick'); await H.sleep(400);
  console.log('after jump kick:', await H.ev(en));
  await H.sleep(1200);
  // 3) special (J+K together)
  await H.ev(`(()=>{const s=${S}; for(const e of s.enemies){e.remove=true} s.spawnEnemy('goblin',1,{x:260,y:440}).cd=9999; s.spawnEnemy('goblin',-1,{x:80,y:420}).cd=9999; return 1})()`); await H.sleep(150);
  console.log('hp before special', await H.ev(`${S}.player.hp`));
  await H.down('j'); await H.down('k'); await H.sleep(80); await H.up('j'); await H.up('k'); await H.sleep(120); await H.shot('m3_special'); await H.sleep(300);
  console.log('after special:', await H.ev(en), 'hp', await H.ev(`${S}.player.hp`));
  await H.sleep(1500);
  // 4) grab + mash
  await H.ev(`(()=>{const s=${S}; for(const e of s.enemies){e.remove=true} const e=s.spawnEnemy('zombie',1,{x:330,y:430}); e.entered=true; e.state='special'; e.sp='lunge'; e.ph=1; e.t=0; e.face=-1; return 1})()`);
  await H.sleep(500); console.log('grab state:', await H.ev(`${S}.player.state`)); await H.shot('m4_grab');
  for (let i = 0; i < 8; i++) { await H.tap('j', 30); await H.sleep(60); }
  await H.sleep(200); console.log('after mash:', await H.ev(`${S}.player.state`), await H.ev(en));
  // 5) pause
  await H.tap('p'); await H.sleep(300); console.log('paused', await H.ev(`${S}.paused`)); await H.shot('m5_pause'); await H.tap('p'); await H.sleep(200);
  // 6) item pickup
  await H.ev(`(()=>{const s=${S}; for(const e of s.enemies){e.remove=true} s.player.hp=40; s.spawnItem('burrito', s.player.x+60, s.player.y); return 1})()`);
  await H.sleep(600); await H.down('ArrowRight'); await H.sleep(400); await H.up('ArrowRight'); await H.sleep(200);
  console.log('hp after burrito', await H.ev(`${S}.player.hp`));
  // 7) game over + continue
  await H.ev(`(()=>{const s=${S}; GAME.lives=1; s.player.inv=0; s.hitPlayer(null,999,{}); return 1})()`);
  await H.sleep(3200); console.log('scenes', await H.ev(`EFCA.scene.getScenes(true).map(s=>s.scene.key).join()`)); await H.shot('m6_gameover');
  await H.tap('Enter'); await H.sleep(800); console.log('after continue', await H.ev(`EFCA.scene.getScenes(true).map(s=>s.scene.key).join()`), 'lives', await H.ev('GAME.lives'));
  // 8) stage select cheat on title
  await H.ev(`EFCA.scene.getScene('Stage').scene.start('Title'); 1`); await H.sleep(800);
  for (const k of ['ArrowUp','ArrowUp','ArrowDown','ArrowDown']) { await H.tap(k, 40); await H.sleep(80); }
  await H.sleep(300); await H.shot('m7_select');
}
