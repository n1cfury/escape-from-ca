const ST = `(()=>{const act=EFCA.scene.getScenes(true).map(s=>s.scene.key); const s=EFCA.scene.getScene('Boss'); if(!act.includes('Boss')) return JSON.stringify({act});
 const g=s.gov; return JSON.stringify({act, p:[s.player.x|0,s.player.y|0,s.player.state,s.player.hp|0], gov: g?[g.ck,g.phase,g.state,g.sp||'',g.hp|0,g.x|0,g.y|0]:null, hz:s.hazards.length, collapse:s.collapse})})()`;
export default async function (H) {
  await H.sleep(400);
  await H.ev(`GAME.lives=3; EFCA.scene.getScene('Title').scene.start('Boss'); 1`);
  await H.sleep(5000);
  console.log(await H.ev(ST)); await H.shot('b0_intro');
  const seen = new Set(); let n = 0;
  for (let t = 0; t < 260; t++) {
    const s = JSON.parse(await H.ev(ST));
    if (!s.act.includes('Boss')) { console.log('left boss ->', s.act); await H.sleep(2500); await H.shot('v0'); await H.sleep(4500); await H.shot('v1'); await H.sleep(5000); await H.shot('v2'); break; }
    const key = s.gov && (s.gov[1] + ':' + s.gov[3]);
    if (s.gov && !seen.has(key)) { seen.add(key); console.log(t, JSON.stringify(s)); if (n < 12) await H.shot('b_' + (n++) + '_' + key.replace(':', '_')); }
    await H.ev(`(()=>{const s=EFCA.scene.getScene('Boss'); if(s.player.hp<40) s.player.hp=100; return 1})()`);
    // every ~2s chunk the governor's HP via the real hit path
    if (t % 8 === 7) await H.ev(`(()=>{const s=EFCA.scene.getScene('Boss'), g=s.gov; if(g && g.alive && g.state!=='special') s.hitEnemy(g,70,1,false,false); return 1})()`);
    await H.sleep(250);
  }
  console.log(await H.ev(ST));
}
