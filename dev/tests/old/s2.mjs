const ST = `(()=>{const s=EFCA.scene.getScene('Stage'); if(!s||!s.player) return 'nostage'; return JSON.stringify({camX:s.camX|0, p:[s.player.x|0,s.player.y|0,s.player.state,s.player.hp|0], wave:s.waveIdx, locked:s.locked, q:s.queue.length,
  en:s.enemies.map(e=>[e.type,e.x|0,e.y|0,e.state,e.hp|0,e.spr.visible,e.spr.alpha,e.spr.texture.key,e.spr.depth|0])})})()`;
export default async function (H) {
  await H.sleep(500);
  await H.ev(`EFCA.scene.getScene('Title').scene.start('Stage',{stage:0}); 1`);
  await H.sleep(1500);
  console.log(await H.ev(ST));
  await H.down('ArrowRight'); await H.sleep(1500); await H.up('ArrowRight');
  console.log(await H.ev(ST));
  await H.sleep(2500);
  console.log(await H.ev(ST));
  await H.shot('10');
}
