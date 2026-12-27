const sc=`EFCA.scene.getScenes(true).map(s=>s.scene.key+(s.to??'')).join()`, St=`EFCA.scene.getScene('Story')`;
export default async function(H){
 await H.tap('Enter');await H.sleep(700);await H.tap('Enter');await H.sleep(1500); console.log('after title:',await H.ev(sc));
 for(let i=0;i<7;i++){ await H.sleep(200); await H.tap('Enter',20); await H.sleep(150); if(i===1||i===6)await H.shot('lic_intro'+i); console.log(' line',await H.ev(St+'.li'),await H.ev(St+'.text.text')); await H.tap('Enter',20); }
 await H.sleep(1200); console.log('after intro:',await H.ev(sc)); await H.shot('lic_walk'); await H.sleep(2200); await H.shot('lic_map0');
 for(const n of [1,2,3,4]){ await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Map',{stage:${n}});1`); await H.sleep(3200); await H.shot('lic_map'+n);}
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:3});1`); await H.sleep(800); await H.ev(`EFCA.scene.getScene('Stage').stageClear();1`); await H.sleep(5600); console.log('after Sacramento:',await H.ev(sc),await H.ev(St+'.to')); await H.sleep(1500); await H.shot('lic_card');
 await H.tap('k'); await H.sleep(900); console.log('after skip:',await H.ev(sc));
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Victory');1`); await H.sleep(5200); await H.shot('lic_victory'); await H.sleep(6500); await H.shot('lic_credits');
 // autoplay + second visit
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Story',{id:'intro',stage:0});1`); await H.sleep(5500); console.log('auto-advance line',await H.ev(St+'.li')); await H.tap(' '); await H.sleep(200); console.log('space keeps scene:',await H.ev(sc));
}
