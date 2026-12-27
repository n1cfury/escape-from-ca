const S=`EFCA.scene.getScene('Boss')`;
export default async function(H){ await H.sleep(1200); await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Boss');1`); await H.sleep(5000);
 await H.ev(`(()=>{const s=${S};window.L={sp:{},said:{},max:0,ck:{},cksum:0};const y=s.say;s.say=function(e,t,c){L.said[t]=(L.said[t]||0)+1;return y.call(this,e,t,c)};
 setInterval(()=>{if(!s.scene.isActive())return;s.player.hp=100;L.max=Math.max(L.max,s.aliveCount());for(const e of s.enemies){if(e.type==='governor'){L.ck[e.ck]=1;if(e.state==='special')L.sp[e.phase+e.sp]=1}else if(!e.log){e.log=1;(L.minx=L.minx||[]).push(e.type+Math.round(e.x))}}},30);return 1})()`);
 const hit=n=>H.ev(`${S}.hitEnemy(${S}.gov,${n},1,false,false);1`); await hit(230);
 for(let i=0;i<60&&!(await H.ev(S+'.enemies.length>1'));i++)await H.sleep(80); await H.sleep(700); await H.shot('z_moms'); await H.sleep(18000);
 console.log('phase',await H.ev(S+'.gov.phase')); for(let i=0;i<20&&(await H.ev(S+'.gov.phase'))<3;i++){await hit(400);await H.sleep(500);} await H.sleep(17000); await H.shot('z_p3');
 console.log(await H.ev('JSON.stringify(L)')); for(let i=0;i<10&&(await H.ev(S+'.gov.alive'));i++){await hit(9999);await H.sleep(200);} await H.sleep(1500); console.log('moms left alive',await H.ev(S+'.aliveCount()'));
 for(let i=0;i<30;i++){await H.sleep(300);if(!(await H.ev(S+'.scene.isActive()')))break;} console.log('->',await H.ev(`EFCA.scene.getScenes(true).map(s=>s.scene.key+(s.to??'')).join()`)); }
