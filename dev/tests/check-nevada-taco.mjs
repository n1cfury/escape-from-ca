const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){ await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:5});1`); await H.sleep(1500);
 await H.ev(`(()=>{const s=${S};s.waymos=[];s.waveIdx=3;s.camX=2300;s.player.x=2850;s.player.y=410;s.player.hp=30;return 1})()`);
 const q=()=>H.ev(`(()=>{const s=${S};return JSON.stringify({x:s.player.x|0,cam:s.camX|0,locked:s.locked,hp:s.player.hp,crate:s.props.some(p=>p.x===3090&&p.alive),items:s.items.map(i=>i.I.label)})})()`);
 await H.down('ArrowRight'); for(let i=0;i<200;i++){await H.sleep(25);if(await H.ev(S+'.player.x>3040'))break;} await H.up('ArrowRight'); console.log('at crate',await q()); await H.shot('taco');
 for(let i=0;i<12&&JSON.parse(await q()).crate;i++){await H.tap('j',40);await H.sleep(250);} console.log('broken',await q()); await H.sleep(600);
 await H.down('ArrowRight'); for(let i=0;i<40;i++){await H.sleep(25);if(await H.ev(S+'.player.hp>30'))break;} await H.up('ArrowRight'); console.log('picked',await q()); await H.sleep(2500); console.log('boss',await H.ev(`${S}.bossEnt?.name`)); }
