const A=`EFCA.scene.getScenes(true).map(s=>s.scene.key+(s.stageIdx??s.to??'')).join()`;
export default async function(H){
 await H.sleep(500); let last=''; const from=+(process.env.FROM||0), stop=process.env.STOP; if(from) await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Map',{stage:${from}});1`);
 await H.ev(`setInterval(()=>{const s=EFCA.scene.getScenes(true)[0];if(!s||!s.player)return;s.player.hp=100;s.hitstop=0;if(s.gov){const g=s.gov;if(g.alive&&canHit(g))s.hitEnemy(g,220,1,false,false);return}
   for(const e of s.enemies)if(e.alive&&e.entered&&canHit(e)){s.hitEnemy(e,999,1,true,true);}
   if(!s.locked&&!s.cleared&&s.player.state!=='dead')s.player.x+=45},50);window.canHit=e=>!(e.state==='special'&&e.sp==='wait')&&!e.shield;1`);
 const t0=Date.now();
 while(Date.now()-t0<75000){ const a=await H.ev(A); if(a!==last){console.log(((Date.now()-t0)/1000).toFixed(0)+'s',a);last=a;}
  if(stop&&a.startsWith(stop)){ break; }
  if(/Title|Map|Victory/.test(a)) await H.tap('Enter');
  
  await H.sleep(400);} }
