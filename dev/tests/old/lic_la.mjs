const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:1});1`); await H.sleep(4500);
 for(const [i,x] of [0,750,1500,2250,3000,3640].entries()){ await H.ev(`(()=>{const s=${S};s.queue=[];s.waymos=[];s.enemies.forEach(e=>e.remove=true);s.waveIdx=99;s.locked=false;s.camX=${x};s.player.x=${x}+400;return 1})()`); await H.sleep(300); await H.shot('lic_la'+i); }
}
