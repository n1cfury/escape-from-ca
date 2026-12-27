export default async function (H) {
  await H.shot('01_title');
  console.log('scene', await H.ev("game=Phaser.GAMES?Phaser.GAMES[0]:null; JSON.stringify(Object.keys(window).includes('Phaser'))"));
  await H.tap('Enter');
  await H.sleep(800); await H.shot('02_gag');
  await H.tap('Enter'); // skip gag
  await H.sleep(2600); await H.shot('03_map');
  await H.sleep(1200); await H.tap('Enter');
  await H.sleep(1200); await H.shot('04_stage');
  // walk right
  await H.down('ArrowRight'); await H.sleep(1500); await H.up('ArrowRight');
  await H.sleep(1500); await H.shot('05_wave');
  for (let i = 0; i < 12; i++) { await H.tap('j', 50); await H.sleep(90); }
  await H.shot('06_combo');
  await H.tap('k'); await H.sleep(200); await H.tap('j'); await H.sleep(300); await H.shot('07_jk');
  await H.tap('l'); await H.sleep(120); await H.shot('08_special');
  await H.sleep(1500); await H.shot('09_later');
}
