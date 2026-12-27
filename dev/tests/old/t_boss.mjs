const A=`EFCA.scene.getScenes(true).map(s=>s.scene.key).join()`;
export default async function(H){
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Boss');1`); let last='';const t0=Date.now();
 await H.ev(`setInterval(()=>{const s=EFCA.scene.getScene('Boss'),g=s&&s.gov;if(!s.scene.isActive()||!g)return;s.player.hp=100;if(g.alive&&!g.shield&&!(g.state==='special'))s.hitEnemy(g,220,1,false,false)},MS);1`.replace('MS',process.env.MS));
 while(Date.now()-t0<60000){const a=await H.ev(A+`+' '+(()=>{const s=EFCA.scene.getScene('Boss'),g=s.gov;return g?[g.phase,g.state,g.sp,g.hp|0].join():''})()`);
  const k=a.replace(/,\w*,/,',');if(a!==last&&(!last||a.split(',')[0]!==last.split(',')[0]||Date.now()-t0>30000)){console.log(((Date.now()-t0)/1000).toFixed(0)+'s',a);}last=a;
  if(a.startsWith('Victory')){await H.sleep(12000);await H.tap('Enter');await H.sleep(1500);console.log('Return on credits ->',await H.ev(A));await H.tap('Enter');await H.sleep(400);await H.tap('Enter');await H.sleep(1200);console.log('new game ->',await H.ev(A));break;}
  await H.sleep(300);} }
