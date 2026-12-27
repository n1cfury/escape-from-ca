export default async function(H){
 for(const k of ['ArrowUp','ArrowUp','ArrowDown','ArrowDown']) await H.tap(k); await H.sleep(300); const I=`EFCA.scene.getScene('Title').selIdx`;
 console.log('opens on',await H.ev(I)); await H.tap('ArrowUp'); await H.sleep(150); console.log('up ->',await H.ev(I)); await H.shot('sd_select'); await H.tap('Enter'); await H.sleep(1500);
 console.log('Return ->',await H.ev(`EFCA.scene.getScenes(true).map(s=>s.scene.key).join()`));
 await H.sleep(500); await H.ev(`(()=>{const s=EFCA.scene.getScene('Boss');s.scene.start('GameOver',{from:'Boss',stage:s.stageIdx});return 1})()`); await H.sleep(1200); await H.tap('Enter'); await H.sleep(1000);
 console.log('continue from boss ->',await H.ev(`EFCA.scene.getScenes(true).map(s=>s.scene.key).join()`));
}
