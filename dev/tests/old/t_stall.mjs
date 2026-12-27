export default async function(H){
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Boss');1`);
 const st=`(()=>{const s=EFCA.scene.getScene('Boss'),g=s.gov;return g?[g.phase,g.state,g.sp,g.hp|0,'hitstop='+(s.hitstop|0)].join():''})()`;
 await H.ev(`window.IV=setInterval(()=>{const s=EFCA.scene.getScene('Boss'),g=s&&s.gov;if(!s.scene.isActive()||!g)return;s.player.hp=100;if(g.alive&&!g.shield&&!(g.state==='special'))s.hitEnemy(g,220,1,false,false)},50);1`);
 await H.sleep(12000); console.log('50ms hits  12s',await H.ev(st)); await H.sleep(3000); console.log('50ms hits  15s',await H.ev(st));
 await H.ev(`clearInterval(IV);setInterval(()=>{EFCA.scene.getScene('Boss').player.hp=100},50);1`);
 for(let i=0;i<4;i++){await H.sleep(2000);console.log('hits stopped',await H.ev(st));}
}
