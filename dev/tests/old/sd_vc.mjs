const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){
 for(const [st,b] of [[2,'vc'],[0,'zonie']]){
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:${st}});1`); await H.sleep(1200);
 await H.ev(`(()=>{const s=${S},p=s.player;s.waveIdx=99;s.camX=3440;p.x=3700;p.y=430;p.inv=0;SPECIALS.idle_t={can:()=>false,update(s,e){e.setPose('idle')}};const e=s.spawnEnemy('${b}',1,{x:4000,y:430});e.entered=true;e.state='special';e.sp='idle_t';window.Z=e;s.bossEnt=e;s.spawnWaymo(s.waymos[0].dir);return 1})()`);
 await H.sleep(1900); await H.shot('waymo_'+b); await H.sleep(2200); console.log(b,'hp',await H.ev('Z.hp+"/"+Z.maxHp'),'player',await H.ev(S+'.player.hp')); }
}
