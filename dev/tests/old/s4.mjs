// Scripted run through a stage: walk right, chip enemies via the game's own hitEnemy so waves/boss/clear flow is exercised.
const STAGE = +(process.env.STAGE || 0);
const ST = `(()=>{const g=EFCA; const act=g.scene.getScenes(true).map(s=>s.scene.key); const s=g.scene.getScene('Stage');
 if(!act.includes('Stage')) return JSON.stringify({act});
 return JSON.stringify({act, camX:s.camX|0, p:[s.player.x|0,s.player.y|0,s.player.state,s.player.hp|0], score:GAME.score, wave:s.waveIdx, locked:s.locked, q:s.queue.length, cleared:s.cleared,
  en:s.enemies.map(e=>[e.type,e.x|0,e.state,e.sp||'',e.hp|0])})})()`;
const KILL = `(()=>{const s=EFCA.scene.getScene('Stage'); for(const e of s.enemies){ if(e.alive && e.entered && !(e.state==='special'&&e.sp==='wait')) { s.hitEnemy(e, e.boss?40:999, -s.player.face||1, true, true); break; } } return 1; })()`;
export default async function (H) {
  await H.sleep(500);
  await H.ev(`EFCA.scene.getScene('Title').scene.start('Stage',{stage:${STAGE}}); 1`);
  await H.sleep(1200);
  let shots = 0, lastWave = -1;
  for (let t = 0; t < 400; t++) {
    const s = JSON.parse(await H.ev(ST));
    if (!s.act.includes('Stage')) { console.log('left stage ->', s.act.join(',')); await H.sleep(800); await H.shot(`s${STAGE}_after`); break; }
    if (s.wave !== lastWave) { lastWave = s.wave; console.log(JSON.stringify(s)); }
    await H.ev(`EFCA.scene.getScene('Stage').player.hp=100; 1`);
    if (!s.locked) { await H.down('ArrowRight'); await H.sleep(250); await H.up('ArrowRight'); }
    else { await H.ev(KILL); await H.tap('j', 40); await H.sleep(250); }
    if (s.en.some(e => ['vc','showrunner','supervisor'].includes(e[0])) && shots < 3 && t % 6 === 0) { await H.shot(`s${STAGE}_boss${shots++}`); }
    if (s.cleared && shots < 4) { await H.shot(`s${STAGE}_clear`); shots = 4; }
  }
  console.log(await H.ev(ST));
}
