const S=`EFCA.scene.getScene('Stage')`, go=n=>`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:${n}});1`;
export default async function(H){ await H.sleep(1200); await H.ev(`GAME.lives=3;GAME.cured=0;1`);
 console.log('per stage zombies/narcan',await H.ev(`JSON.stringify(STAGES.map(s=>[s.key,s.waves.reduce((n,w)=>n+w.enemies.filter(e=>e.startsWith('zombie')).length,0),s.props.filter(p=>p.drop==='narcan').length]))`));
 for(const [st,n] of [[3,1],[4,2]]){ await H.ev(go(st)); await H.sleep(3500);
  await H.ev(`(()=>{const s=${S},p=s.player;s.waveIdx=99;s.locked=false;s.queue=[];s.enemies.forEach(e=>{e.alive=false;e.remove=true});const r=s.props.find(q=>q.drop==='narcan');s.camX=r.x-400;p.x=r.x-52;p.y=r.y;p.face=1;p.hp=50;return 1})()`);
  for(let i=0;i<4;i++){await H.tap('j');await H.sleep(330);} await H.sleep(300); await H.down('ArrowRight'); await H.sleep(600); await H.up('ArrowRight'); console.log('stage',st+1,'carried from prop',await H.ev(S+'.narcan'));
  for(let i=0;i<n;i++){ await H.ev(`(()=>{const s=${S};s.narcan=1;const e=s.spawnEnemy('zombie',1,{x:s.player.x+40,y:s.player.y});e.entered=true;e.cd=9e9;return 1})()`); await H.sleep(400); }
  console.log(' cured',await H.ev('GAME.cured'),'lives',await H.ev('GAME.lives'),'hp',await H.ev(S+'.player.hp')); if(st===4)await H.shot('nn'); }
}
