const S=`EFCA.scene.getScene('Stage')`, go=(k,d)=>`EFCA.scene.getScenes(true)[0].scene.start('${k}',${d});1`, sc=`EFCA.scene.getScenes(true).map(s=>s.scene.key+(s.to??'')).join()`;
export default async function(H){ await H.sleep(1200);
 await H.ev(go('Map','{stage:5}')); await H.sleep(1700); await H.shot('nv0'); await H.sleep(1700); await H.shot('nv1');
 await H.ev(go('Stage','{stage:5}')); await H.sleep(4000);
 for(const [i,x] of [0,1000,2000,3440].entries()){ await H.ev(`(()=>{const s=${S};s.waveIdx=99;s.locked=false;s.pendingBoss=false;s.enemies.forEach(e=>e.remove=true);s.bossEnt=null;s.camX=${x};s.player.x=${x}+400;return 1})()`); await H.sleep(300); await H.shot('nv'+(i+2)); }
 await H.ev(`GAME.score=123456;1`); await H.ev(go('Victory','{}')); await H.sleep(5000); await H.shot('nv6');
 await H.ev(go('Title','{}')); await H.sleep(800); await H.ev(`EFCA.scene.getScene('Title').openSelect();1`); await H.sleep(300); await H.shot('nv7');
 for(let i=0;i<6;i++){await H.tap('ArrowDown');await H.sleep(120);} await H.tap('Enter'); await H.sleep(1200); console.log('select 7 ->',await H.ev(sc));
}
