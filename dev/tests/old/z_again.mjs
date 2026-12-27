const S=`EFCA.scene.getScene('Boss')`;
export default async function(H){ await H.sleep(1200); await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Boss');1`); await H.sleep(5000);
 await H.ev(`(()=>{const s=${S};window.L={said:0,moms:0,max:0};const y=s.say;s.say=function(e,t,c){if(t.startsWith('FRENCH'))L.said++;return y.call(this,e,t,c)};s.hitEnemy(s.gov,230,1,false,false);
 setInterval(()=>{s.player.hp=100;L.max=Math.max(L.max,s.aliveCount());for(const e of s.enemies)if(e.type==='winemom'&&e.alive){if(!e.b){e.b=performance.now();L.moms++}else if(performance.now()-e.b>2500)s.hitEnemy(e,999,1,true,true)}},50);return 1})()`);
 await H.sleep(35000); console.log(await H.ev('JSON.stringify(L)'),'phase',await H.ev(S+'.gov.phase')); }
