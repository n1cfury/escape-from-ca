const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){ await H.sleep(1200); await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:5});1`); await H.sleep(4200); await H.shot('y_s0');
 await H.ev(`(()=>{const s=${S};s.queue=[];s.waymos=[];s.spawnWaymo(1);s.player.y=500;return 1})()`); await H.sleep(700);
 for(let k=0;k<4;k++){await H.shot('y_w'+k);await H.sleep(330);} for(let i=0;i<4;i++){await H.shot('y_c'+i);await H.sleep(120);} }
