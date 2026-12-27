const S=`EFCA.scene.getScene('Stage')`, ST=+process.env.STAGE;
export default async function(H){ await H.sleep(1200); await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:${ST}});1`); await H.sleep(4200);
 for(const [i,x] of [0,800,1600,2400,ST===3?3040:3440].entries()){ await H.ev(`(()=>{const s=${S};s.queue=[];s.waymos=[];s.enemies.forEach(e=>e.remove=true);s.waveIdx=99;s.locked=false;s.camX=${x};s.player.x=${x}+400;return 1})()`); await H.sleep(300); await H.shot('bg'+ST+'_'+i); }
 await H.ev(`(()=>{const s=${S};s.spawnWaymo(1);return 1})()`); await H.sleep(1200); await H.shot('bg'+ST+'_5'); }
