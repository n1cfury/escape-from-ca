const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){ await H.sleep(1200); await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:5});1`); await H.sleep(700);
 await H.ev(`(()=>{const s=${S};window.L={order:[],max:0,sp:{},said:{},hp:{}};const y=s.say;s.say=function(e,t,c){L.said[t]=1;return y.call(this,e,t,c)};const h=s.hitPlayer;s.hitPlayer=function(...a){const q=h.apply(this,a);s.player.hp=Math.max(s.player.hp,60);return q};
  setInterval(()=>{if(!s.scene.isActive()||s.hitstop>0||s.cut)return;L.max=Math.max(L.max,s.aliveCount());const n=performance.now();for(const e of s.enemies)if(e.alive){if(!e.b0){e.b0=n;L.order.push(e.type+':'+e.maxHp)}if(e.state==='special')L.sp[e.sp]=1;if(n-e.b0>11000){e.closed=false;s.hitEnemy(e,9999,1,true,true)}}
  if(!s.locked&&!s.cleared&&!['dead','down','stunned'].includes(s.player.state))s.player.x+=26},50);return 1})()`);
 let a='',shot=0;const t0=Date.now();while(Date.now()-t0<110000){a=await H.ev(`EFCA.scene.getScenes(true).map(s=>s.scene.key).join()`);if(a!=='Stage')break;const n=await H.ev('L.order.length');if(n>shot&&n<5){shot=n;await H.sleep(900);await H.shot('gt'+n)}await H.sleep(300);}
 console.log('->',a,((Date.now()-t0)/1000|0)+'s',await H.ev('JSON.stringify(L)'));
}
