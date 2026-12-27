const S=`EFCA.scene.getScene('Stage')`, ST=+process.env.ST, W=+process.env.W;
export default async function(H){ await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:${ST}});1`); await H.sleep(1500);
 await H.ev(`(()=>{const s=${S};window.L={cars:[],hits:[],before:0};s.waymos=[];s.waveIdx=${W};s.camX=s.cfg.waves[${W}].at;s.player.x=s.camX+450;s.gt=0;const u=s.update;s.sys.events.on('update',(t,d)=>{s.gt+=d});
  const o=s.spawnWaymo;s.spawnWaymo=function(d,q){const b=s.bossEnt;if(b.hp>=b.maxHp/2)L.before++;L.cars.push([Math.round(performance.now()/100)/10,d,Math.round(q.y),b.hp/b.maxHp]);const n=L.cars.length;window.lane=q.y;
    if(n===2){b.state='special';b.sp='closed';b.t=0;b.ph=0;SPECIALS.closed.start(s,b);window.hold=1} else window.hold=n===1;return o.call(this,d,q)};
  const he=s.hitEnemy;s.hitEnemy=function(e,d,...a){const h0=e.hp,c=!!e.closed;he.call(this,e,d,...a);if(e.boss)L.hits.push([d,Math.round(h0-e.hp),e.state,!!e.sign])};
  setInterval(()=>{s.player.hp=100;const b=s.bossEnt;if(b&&b.alive&&window.hold&&s.hazards.some(h=>h.waymo)){b.y=lane;if(b.closed&&b.t>1500)b.t=1500}for(const e of s.enemies)if(!e.boss&&e.alive)s.hitEnemy(e,999,1,true,true)},30);return 1})()`);
 await H.sleep(6000); const pre=await H.ev('L.cars.length'); await H.ev(`(()=>{const b=${S}.bossEnt;b.hp=b.maxHp*0.45;window.t0=performance.now()/1000;return 1})()`);
 for(let i=0;i<40;i++){await H.sleep(100);if(await H.ev('L.cars.length'))break;} await H.sleep(1100); await H.shot('v_s'+ST+'a'); await H.sleep(900); await H.shot('v_s'+ST+'b'); await H.sleep(42000);
 console.log('SUP stage',ST+1,'cars before 50%',pre,await H.ev('JSON.stringify([t0,L])')); await H.ev(`(()=>{const s=${S},b=s.bossEnt;b.closed=false;s.hitEnemy(b,9999,1,true,true);return 1})()`); await H.sleep(2500); console.log(' after KO',await H.ev(`${S}.aliveCount()+' haz '+${S}.hazards.length`)); }
