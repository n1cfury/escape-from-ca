const ST = (k='Stage')=>`(()=>{const s=EFCA.scene.getScene('${k}'); if(!s||!s.player) return 'nostage'; return JSON.stringify({camX:s.camX|0, p:[s.player.x|0,s.player.y|0,s.player.state,s.player.hp|0], score:GAME.score, wave:s.waveIdx, locked:s.locked, q:s.queue.length,
  en:s.enemies.map(e=>[e.type,e.x|0,e.y|0,e.state,e.sp||'',e.hp|0])})})()`;
export default async function (H) {
  await H.sleep(500);
  await H.ev(`EFCA.scene.getScene('Title').scene.start('Stage',{stage:+(new URLSearchParams(location.search).get('s')||0)}); 1`);
  await H.sleep(1200);
  await H.down('ArrowRight'); await H.sleep(2600); await H.up('ArrowRight');
  console.log(await H.ev(ST()));
  await H.sleep(1500); await H.shot('20_wave');
  console.log(await H.ev(ST()));
  // fight: face enemies, align and punch for ~12s
  for (let t = 0; t < 60; t++) {
    const s = JSON.parse(await H.ev(ST()));
    const tgt = s.en.filter(e => e[3] !== 'dead').sort((a, b) => Math.abs(a[1] - s.p[0]) - Math.abs(b[1] - s.p[0]))[0];
    if (tgt) {
      const dy = tgt[2] - s.p[1], dx = tgt[1] - s.p[0];
      if (Math.abs(dy) > 10) { const k = dy > 0 ? 'ArrowDown' : 'ArrowUp'; await H.down(k); await H.sleep(Math.min(250, Math.abs(dy) * 6)); await H.up(k); }
      if (Math.abs(dx) > 75) { const k = dx > 0 ? 'ArrowRight' : 'ArrowLeft'; await H.down(k); await H.sleep(120); await H.up(k); }
      else { const k = dx > 0 ? 'ArrowRight' : 'ArrowLeft'; await H.tap(k, 20); for (let i = 0; i < 3; i++) { await H.tap('j', 40); await H.sleep(110); } }
    } else await H.sleep(200);
    if (t === 8) await H.shot('21_fight');
    if (t === 20) await H.shot('22_fight');
  }
  console.log(await H.ev(ST()));
  await H.shot('23_after');
}
