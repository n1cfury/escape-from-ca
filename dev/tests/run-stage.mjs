// real waves + live AI. Each enemy lives >=6s, boss >=14s; logs Waymos, speech, enemy count, next screen
const S=`EFCA.scene.getScene('Stage')`, N=+process.env.STAGE;
export default async function(H){await H.sleep(1500);
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:${N}});1`);
 for(let i=0;i<100&&!(await H.ev(`EFCA.scene.isActive('Stage')`));i++) await H.sleep(100);   // a busy computer loads slowly
 await H.sleep(700);
 await H.ev(`(()=>{const s=${S};window.L={w:[],say:{},max:0,sp:{},boss:0,types:{},z:0};
  const o=s.spawnWaymo;s.spawnWaymo=function(d){const r={wave:s.waveIdx,dir:d,boss:!!(s.bossEnt&&s.bossEnt.alive),hp0:s.bossEnt&&s.bossEnt.hp};L.w.push(r);return o.call(this,d)};
  const y=s.say;s.say=function(e,t,c){if(e!==s.player)L.say[t]=(L.say[t]||0)+1;return y.call(this,e,t,c)};
  const h=s.hitPlayer;s.hitPlayer=function(...a){const q=h.apply(this,a);s.player.hp=Math.max(s.player.hp,60);return q};
  setInterval(()=>{if(!s.scene.isActive()||s.stageIdx!==${N}||s.hitstop>0)return;L.max=Math.max(L.max,s.aliveCount());const now=performance.now();
   for(const e of s.enemies)if(e.alive&&e.entered&&!(e.state==='special'&&e.sp==='wait')){e.b0=e.b0||now;if(!L.types[e.type+'_'+0])0;L.types[e.type]=1;if(!e.zc){e.zc=1;if(e.type==='zombie')L.z++}if(e.state==='special')L.sp[e.sp]=1;if(e.boss)L.boss=1;
     const life=e.boss?14000:6000;if(now-e.b0>life){e.closed=false;e.minHp=undefined;s.hitEnemy(e,9999,1,true,true)}}
   if(!s.locked&&!s.cleared&&!['dead','down','stun','grabbed'].includes(s.player.state))s.player.x+=26},50);return 1})()`);
 const t0=Date.now(); let a=''; while(Date.now()-t0<140000){ a=await H.ev(`EFCA.scene.getScenes(true).map(s=>s.scene.key+(s.to??'')).join()`); if(!a.startsWith('Stage'))break; await H.sleep(400);}
 console.log('STAGE',N+1,await H.ev(`STAGES[${N}].name`),'->',a,((Date.now()-t0)/1000|0)+'s','maxEnemies',await H.ev('L.max'));
 console.log(' zombies',await H.ev('L.z'),'narcan props',await H.ev(`STAGES[${N}].props.filter(p=>p.drop==='narcan').length`),'car',await H.ev(`STAGES[${N}].car||'waymo'`)); console.log(' waymos',await H.ev('JSON.stringify(L.w)')); console.log(' types',await H.ev('Object.keys(L.types).join()'),'| specials',await H.ev('Object.keys(L.sp).join()'));
 if(N<1) console.log(' said',await H.ev('JSON.stringify(L.say)'));
}
