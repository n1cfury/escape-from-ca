// Every stage: zombies in the waves = narcan props, each dose on a screen where a zombie appears, never two zombies in one SD/LA wave.
// Then: zombies the VC summons bring one dose each.
export default async function(H){
 console.log(await H.ev(`STAGES.map(s=>{const z=[],used=[];s.waves.forEach((w,i)=>w.enemies.forEach(e=>{if(e.startsWith('zombie'))z.push(i)}));
  const d=s.props.filter(p=>p.drop==='narcan').map(p=>p.x).sort((a,b)=>a-b);
  const left=[...d];const ok=z.every(i=>{const a=s.waves[i].at,k=left.findIndex(x=>x>a+20&&x<a+940);if(k<0)return false;left.splice(k,1);return true});
  return s.name+': zombies '+z.length+' (waves '+z.map(i=>i+1)+') doses '+d.length+' reachable '+ok}).join('\\n')`));
 const S=`EFCA.scene.getScene('Stage')`;
 for (const n of [2,5]){ await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:${n}});1`); await H.sleep(2500);
  console.log('VC summon, stage',n+1,await H.ev(`(()=>{const s=${S};s.waveIdx=99;s.camX=2000;s.enemies.forEach(e=>{e.alive=false;e.remove=true});const i=s.items.length,b=s.spawnEnemy('vc',1),m=s.enemies.length;s.summonPair(b);return s.enemies.slice(m).map(e=>e.type).join('+')+' doses '+s.items.slice(i).filter(q=>q.I.narcan).length})()`)); }
}
