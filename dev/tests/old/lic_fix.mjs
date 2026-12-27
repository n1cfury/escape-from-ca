const S=`EFCA.scene.getScene('Stage')`, go=(k,d)=>`EFCA.scene.getScenes(true)[0].scene.start('${k}',${d});1`, sc=`EFCA.scene.getScenes(true).map(s=>s.scene.key+(s.to??'')).join()`;
export default async function(H){
 await H.ev(go('Story',`{id:'intro',stage:0}`)); await H.sleep(700); for(let i=0;i<14;i++){await H.tap('Enter',20);await H.sleep(90);} await H.sleep(900); console.log('intro ->',await H.ev(sc)); await H.sleep(900); await H.shot('fx0');
 await H.ev(go('Story',`{id:'license',stage:4}`)); await H.sleep(1500); await H.shot('fx1');
 await H.ev(go('Stage','{stage:1}')); await H.sleep(4500); await H.ev(`(()=>{const s=${S};s.queue=[];s.enemies.forEach(e=>e.remove=true);s.waveIdx=99;s.locked=false;return 1})()`); await H.sleep(300); await H.shot('fx2');
 await H.ev(go('Stage','{stage:2}')); await H.sleep(1000); await H.ev(`(()=>{const s=${S},p=s.player;s.waveIdx=99;s.camX=3440;p.x=3800;p.y=430;s.waymos=[];const e=s.spawnEnemy('vc',1,{x:4100,y:430});s.bossEnt=e;e.entered=true;e.state='special';e.sp='summon';e.t=0;e.ph=0;SPECIALS.summon.start(s,e);setInterval(()=>p.hp=100,50);return 1})()`); await H.sleep(4200); await H.shot('fx3');
}
