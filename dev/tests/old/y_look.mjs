const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){ await H.sleep(1200); const go=n=>H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:${n}});1`);
 const clear=`s.queue=[];s.waymos=[];s.enemies.forEach(e=>e.remove=true);s.waveIdx=99;s.locked=false;`;
 await go(5); await H.sleep(4200);
 for(const [i,x] of [0,700,1300,2400,3400,4400].entries()){ await H.ev(`(()=>{const s=${S};${clear}s.camX=${x};s.player.x=${x}+400;return 1})()`); await H.sleep(350); await H.shot('y_n'+i); }
 for(const [n,d] of [[3,-1],[4,1],[5,1]]){ await go(n); await H.sleep(2500); await H.ev(`(()=>{const s=${S};${clear}s.camX=1000;s.player.x=1450;s.player.y=430;s.player.hp=100;s.spawnWaymo(${d});return 1})()`); await H.sleep(200); if(n===3)await H.shot('y_warn'); 
  for(let i=0;i<80;i++){ const x=await H.ev(`(()=>{const h=${S}.hazards.find(h=>h.waymo);return h&&h.go?h.x-${S}.camX:-999})()`); if(x>250&&x<700)break; await H.sleep(15);} await H.shot('y_car'+n); await H.sleep(700); console.log('stage',n+1,'hp after standing in its lane',await H.ev(S+'.player.hp')); }
 const c=[]; for(let i=0;i<40;i++){ c.push(await H.ev(`(()=>{const s=${S};s.init({stage:3});s.cfg=STAGES[3];const [a,b]=s.cfg.extraZombies;return Phaser.Math.Between(a,b)})()`)); } console.log('range check',[...new Set(c)].sort().join()); 
 const z=[]; for(let i=0;i<6;i++){ await go(3); await H.sleep(700); z.push(await H.ev(S+'.zAdd.reduce((a,b)=>a+(b||0),0)')); } console.log('extra zombies over 6 visits',z.join()); }
