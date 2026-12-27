const sc=`EFCA.scene.getScenes(true).map(s=>s.scene.key+(s.to??'')).join()`;
export default async function(H){ await H.sleep(1200); await H.ev(`GAME.score=30000;GAME.taxed=5000;EFCA.scene.getScenes(true)[0].scene.start('Victory');1`); await H.sleep(5000); await H.shot('v_a'); await H.sleep(17000); await H.shot('v_b');
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Boss');1`); await H.sleep(3500); await H.ev(`EFCA.scene.getScene('Boss').bossDefeated(EFCA.scene.getScene('Boss').gov);1`); await H.sleep(9000); console.log('governor beaten ->',await H.ev(sc)); }
