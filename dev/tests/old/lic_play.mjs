const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:2});1`); await H.sleep(4000);
 await H.ev(`(()=>{const s=${S},p=s.player;s.waveIdx=99;s.locked=false;s.queue=[];s.waymos=[];s.enemies.forEach(e=>{e.alive=false;e.remove=true});s.camX=1000;p.x=1400;p.y=430;p.hp=50;s.narcan=7;return 1})()`);
 for(let i=1;i<=7;i++){ await H.ev(`(()=>{const s=${S};const e=s.spawnEnemy('zombie',1,{x:s.player.x+40,y:430});e.entered=true;e.cd=9e9;return 1})()`); await H.sleep(350); if(i===2||i===3)await H.shot('lic_life'+i); console.log('cured',i,'lives',await H.ev('GAME.lives'),'hud',await H.ev(S+'.tLives.text+" | "+'+S+'.tNar.text'),'hp',await H.ev(S+'.player.hp')); }
 // VC + showrunner summon with live AI
 for(const [st,b] of [[2,'vc'],[1,'showrunner']]){
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:${st}});1`); await H.sleep(1000);
 await H.ev(`(()=>{const s=${S},p=s.player;s.waveIdx=99;s.camX=3440;p.x=3800;p.y=430;s.waymos=[];window.L={say:[],n:0,max:0};const y=s.say;s.say=function(e,t,c){if(e.boss)L.say.push(t);return y.call(this,e,t,c)};const o=s.spawnEnemy;s.spawnEnemy=function(t,...a){if(t!=='${b}')L.n++;L.t=t;return o.call(this,t,...a)};
  const e=s.spawnEnemy('${b}',1,{x:4100,y:430});s.bossEnt=e;clearInterval(window.I);window.I=setInterval(()=>{p.hp=100;L.max=Math.max(L.max,s.aliveCount())},50);return 1})()`);
 let shot=false; for(let i=0;i<60;i++){await H.sleep(300);if(!shot&&await H.ev('L.n>0')){shot=true;await H.sleep(700);await H.shot('lic_sum_'+b);}}
 console.log(b,await H.ev('JSON.stringify(L)')); await H.ev(`delete ${S}.say;delete ${S}.spawnEnemy;1`); }
}
