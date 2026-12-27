const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Map',{stage:0});1`); await H.sleep(2100); await H.shot('sd_map');
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:0});1`); await H.sleep(4500);
 for(const [i,x] of [0,1000,2000,3440].entries()){ await H.ev(`(()=>{const s=${S};s.queue=[];s.enemies.forEach(e=>e.remove=true);s.waveIdx=99;s.locked=false;s.camX=${x};s.player.x=${x}+400;return 1})()`); await H.sleep(300); await H.shot('sd_bg'+i); }
 await H.ev(`(()=>{const s=${S},c=s.camX;SPECIALS.idle_t={can:()=>false,update(s,e){e.setPose(e.fp)}};
  [['tourist',120,'idle'],['sunburn',220,'idle'],['shutterbug',320,'idle'],['zonie',520,'idle'],['zonie',680,'windup'],['zonie',860,'punch2']].forEach(([t,x,fp],i)=>{const e=s.spawnEnemy(t,1,{x:c+x,y:440+(i%2)*20});e.entered=true;e.state='special';e.sp='idle_t';e.fp=fp;e.face=1;
   if(i<3)s.say(e,ENEMIES[t].quips[i?1:0],'#fff')});s.player.x=c+30;return 1})()`); await H.sleep(250); await H.shot('sd_cast');
}
