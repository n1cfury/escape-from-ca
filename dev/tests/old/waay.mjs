const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){ await H.sleep(1200); await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:2});1`); await H.sleep(4000);
 await H.ev(`(()=>{const s=${S};s.queue=[];s.waymos=[];s.enemies.forEach(e=>e.remove=true);s.waveIdx=99;s.locked=false;s.camX=2400;s.player.x=2700;s.player.y=380;s.spawnWaymo(-1);s.player.y=500;return 1})()`); await H.sleep(300); await H.shot('wy0'); await H.sleep(1800); await H.shot('wy1'); }
