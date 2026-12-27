const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){ await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:1});1`); await H.sleep(1500);
 await H.ev(`(()=>{const s=${S};window.L={throws:0,maxLand:0,maxSee:0,ally:{},boss:0,pl:0};s.waymos=[];s.cfg={...s.cfg,waves:[{at:99999,enemies:[]}]};s.player.x=s.camX+300;s.player.y=430;
  const o=s.spawnLob;s.spawnLob=function(t,e){const h=o.call(this,t,e),x0=e.x;L.throws++;L.maxSee=Math.max(L.maxSee,Math.abs(s.player.x-x0));const c=h.cleanup;h.cleanup=()=>{L.maxLand=Math.max(L.maxLand,Math.abs(h.x-x0));c()};return h};
  const he=s.hitEnemy;s.hitEnemy=function(e,d,...a){const h0=e.hp;he.call(this,e,d,...a);if(e.boss)L.boss++;const k=e.type+' '+(h0-e.hp)+' '+e.state;L.ally[k]=(L.ally[k]||0)+1};
  const hp=s.hitPlayer;s.hitPlayer=function(e,d,...a){const r=hp.call(this,e,d,...a);if(r&&e&&e.def.proj)L.pl++;s.player.hp=100;return r};
  s.spawnEnemy('ipabro',1,{x:s.camX+560,y:430});s.spawnEnemy('steve',1,{x:s.camX+600,y:440});s.spawnEnemy('winemom',1,{x:s.camX+640,y:420});s.spawnEnemy('gang2',-1,{x:s.camX+240,y:430});s.spawnEnemy('sunburn',1,{x:s.camX+350,y:430});const z=s.spawnEnemy('zonie',-1,{x:s.camX+330,y:430});z.def={...z.def,moves:[],speed:0};z.moves=null;
  setInterval(()=>{for(const e of s.enemies)if(!e.boss&&e.alive&&e.hp<15)e.hp=e.maxHp;for(const e of s.enemies)if(e.boss){e.x=s.player.x+30;e.y=s.player.y;e.cd=9999}},40);return 1})()`);
 await H.sleep(9000); await H.shot('v_lob'); await H.sleep(21000); console.log('LOB',await H.ev('JSON.stringify(L)')); }
