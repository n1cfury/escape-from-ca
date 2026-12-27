const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){
 await H.sleep(500); await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:0});1`); await H.sleep(1500);
 await H.ev(`(()=>{const s=${S};SPECIALS.idle_t={can:()=>false,update(){}};s.player.x=100;s.player.y=500;const f=(t,x,y)=>{const e=s.spawnEnemy(t,1,{x,y});e.entered=true;e.state='special';e.sp='idle_t';return e};
  window.Z=f('zombie',500,400);window.Z2=f('zombie',500,470);window.B=f('techbro',750,400);B.sp='charge';B.ph=1;B.t=0;B.face=-1;B.hit=false;B.ran=new Set();return 1})()`);
 await H.sleep(450); await H.shot('scooter'); await H.sleep(700);
 console.log('scooter: in path',await H.ev('Z.hp+"/70"'),'other lane',await H.ev('Z2.hp+"/70"'),'score',await H.ev('GAME.score'));
 await H.ev(`${S}.enemies.forEach(e=>e.remove=true);1`);
 for(const [it,hp] of [['taco',20],['caliburrito',5]]){ await H.ev(`(()=>{const s=${S},p=s.player;p.state='idle';p.hp=${hp};s.spawnItem('${it}',p.x,p.y);return 1})()`); await H.sleep(900); console.log(it,hp,'->',await H.ev(S+'.player.hp')); }
 await H.tap('Enter'); await H.sleep(200); console.log('Return pauses',await H.ev(S+'.paused')); await H.tap('Enter'); await H.sleep(200); console.log('Return resumes',await H.ev('!'+S+'.paused'));
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Title');1`); await H.sleep(1200); await H.shot('title_new');
 await H.ev(`(()=>{const f=t=>window.dispatchEvent(new KeyboardEvent(t,{key:'Enter',code:'Enter',keyCode:13}));f('keydown');f('keyup');return 1})()`); await H.sleep(300); console.log('instant Return tap registers',await H.ev(`!!EFCA.scene.getScene('Title').gag`));
}
