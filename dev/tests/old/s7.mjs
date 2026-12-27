const S = `EFCA.scene.getScene('Stage')`;
export default async function (H) {
  await H.sleep(400);
  await H.ev(`EFCA.scene.getScene('Title').scene.start('Stage',{stage:0}); 1`);
  await H.sleep(2600);
  await H.ev(`(()=>{const s=${S}; const e=s.spawnEnemy('zombie',1,{x:225,y:430}); e.cd=99999; e.entered=true; s.player.face=1;
    window.TR=[]; const t0=performance.now(); s.events.on('update',()=>{ const p=s.player,e=s.enemies[0]; TR.push([Math.round(performance.now()-t0),p.state,p.step,Math.round(p.t),e&&e.state,e&&Math.round(e.hp),e&&Math.round(e.x)]); }); return 1})()`);
  await H.ev(`(()=>{const f=(type,t)=>setTimeout(()=>window.dispatchEvent(new KeyboardEvent(type,{key:'j',code:'KeyJ',keyCode:74,which:74,bubbles:true})),t); [0,170,340].forEach(t=>{f('keydown',t);f('keyup',t+45);}); return 1})()`);
  await H.sleep(1300);
  const tr = JSON.parse(await H.ev('JSON.stringify(TR)'));
  let last = ''; for (const r of tr) { const k = r.slice(1, 3).concat(r.slice(4)).join(','); if (k !== last) { console.log(r.join(' ')); last = k; } }
}
