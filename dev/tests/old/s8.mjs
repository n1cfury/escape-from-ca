export default async function (H) {
  await H.sleep(800);
  for (const k of ['ArrowUp','ArrowUp','ArrowDown','ArrowDown']) { await H.tap(k, 40); await H.sleep(80); }
  await H.sleep(300);
  console.log('selIdx', await H.ev(`EFCA.scene.getScene('Title').selIdx`));
  await H.tap('ArrowDown'); await H.sleep(150); await H.tap('ArrowDown'); await H.sleep(150); await H.tap('Enter'); await H.sleep(1500);
  console.log('scene', await H.ev(`EFCA.scene.getScenes(true).map(s=>s.scene.key).join()`), 'stage', await H.ev('GAME.stage'));
  // let the attract/title + a stage run 10s at normal input to catch stray exceptions
  await H.ev(`EFCA.scene.getScene('Map').scene.start('Stage',{stage:1}); 1`); await H.sleep(1000);
  await H.down('ArrowRight'); await H.sleep(3000); await H.up('ArrowRight');
  for (let i=0;i<30;i++){ await H.tap(i%5===4?'k':'j',40); await H.sleep(120); }
  await H.shot('final_la');
}
