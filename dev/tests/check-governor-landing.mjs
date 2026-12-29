// The Governor's superhero landing: shots of the fall, the impact and the pose, then that the fight starts normally
const S=`EFCA.scene.getScene('Boss')`;
export default async function(H){ await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Boss');1`);
 for(let i=0;i<200;i++){await H.sleep(20);if(await H.ev(`${S}.gov&&${S}.gov.z<330`))break;} await H.shot('land_fall');
 for(let i=0;i<100;i++){await H.sleep(20);if(await H.ev(`${S}.gov.ph===1`))break;} await H.sleep(90); await H.shot('land_hit');
 await H.sleep(1000); await H.shot('land_pose'); const hp=await H.ev(S+'.gov.hp'); await H.ev(`${S}.hitEnemy(${S}.gov,50,1);1`); console.log('hit during pose: hp',hp,'->',await H.ev(S+'.gov.hp'),'at x',await H.ev(S+'.gov.x'),'podium x',await H.ev(S+'.podium.x'));
 for(let i=0;i<100;i++){await H.sleep(50);if(await H.ev(`${S}.gov.sp==='wait'`))break;} await H.sleep(600); await H.shot('land_card');
 await H.sleep(5000); console.log('fight: state',await H.ev(S+'.gov.state'),'shield',await H.ev(S+'.gov.shield'),'player hp',await H.ev(S+'.player.hp')); await H.ev(`${S}.hitEnemy(${S}.gov,50,1);1`); console.log('hit now: hp',await H.ev(S+'.gov.hp')); await H.shot('land_after'); }
