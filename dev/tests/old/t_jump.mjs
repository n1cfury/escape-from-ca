const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:1});1`); await H.sleep(4500);
 await H.ev(`(()=>{const s=${S};s.queue=[];s.enemies.forEach(e=>e.remove=true);s.waveIdx=99;s.player.x=s.camX+480;s.player.hp=100;s.spawnWaymo(1);return 1})()`);
 for(let i=0;i<8;i++){await H.sleep(90); if(await H.ev(`${S}.children.list.some(o=>o.text==='WAYMO >>>'&&o.visible)`)){await H.shot('la_warn');break;}}
 await H.ev(`(()=>{const s=${S};const iv=setInterval(()=>{const h=s.hazards.find(h=>h.waymo);if(!h){clearInterval(iv);return}if(h.go&&s.player.x-h.x<230){clearInterval(iv);const f=t=>window.dispatchEvent(new KeyboardEvent(t,{key:'k',code:'KeyK',keyCode:75}));f('keydown');setTimeout(()=>f('keyup'),60);window.J=1}},8);return 1})()`);
 for(let i=0;i<60;i++){await H.sleep(40); if(await H.ev(`(()=>{const h=${S}.hazards.find(h=>h.waymo);return !!h&&h.go&&Math.abs(h.x-${S}.player.x)<90})()`)){await H.shot('la_jump');break;}}
 await H.sleep(2500); console.log('jumped',await H.ev('window.J'),'hp after',await H.ev(S+'.player.hp'));
}
