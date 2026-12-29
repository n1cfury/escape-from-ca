// The guide's example enemy, move, item and stage in a copy of the game. First: node make-guide-game.mjs
const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:0});1`); for(let i=0;i<100&&!(await H.ev(`EFCA.scene.isActive('Stage')`));i++) await H.sleep(100); await H.sleep(700);
 await H.ev(`(()=>{const s=${S};window.G={sp:{},seen:{},said:{},rings:0};const y=s.say;s.say=function(e,t,c){G.said[t]=1;return y.call(this,e,t,c)};const r=s.shockRing;s.shockRing=function(...a){G.rings++;return r.apply(this,a)};
  setInterval(()=>{if(!s.scene.isActive()||s.hitstop>0)return;s.player.hp=Math.max(s.player.hp,60);const now=performance.now();for(const e of s.enemies)if(e.alive&&e.entered&&!(e.state==='special'&&e.sp==='wait')){G.seen[e.type]=1;if(e.state==='special')G.sp[e.type+':'+e.sp]=1;e.b0=e.b0||now;if(now-e.b0>12000)s.hitEnemy(e,9999,1,true,true)}
   if(!s.locked&&!s.cleared&&s.player.state!=='down')s.player.x+=20},50);return 1})()`);
 console.log('stage',await H.ev(S+'.cfg.name')); await H.sleep(6000); await H.shot('guide_stage');
 await H.ev(`(()=>{const s=${S};s.player.hp=60;s.spawnItem('horchata',s.player.x,s.player.y);return 1})()`); await H.sleep(700); console.log('hp after horchata (60 + 30, less any hits)',await H.ev(S+'.player.hp'));
 let a=''; for(let i=0;i<150;i++){a=await H.ev(`EFCA.scene.getScenes(true).map(s=>s.scene.key+(s.to??'')).join()`); if(!a.startsWith('Stage'))break; await H.sleep(400);}
 console.log('ended ->',a,await H.ev('JSON.stringify(G)')); await H.sleep(2500); await H.shot('guide_map'); }
