const S=`EFCA.scene.getScene('Stage')`;
const reset=(hp,extra)=>`(()=>{const s=${S},p=s.player;s.waveIdx=99;s.locked=false;s.queue=[];s.waymos=[];s.clearHazards();s.enemies.forEach(e=>{e.alive=false;e.remove=true});s.items.forEach(i=>i.img.destroy());s.items=[];s.narcan=0;s.camX=1000;p.state='idle';p.z=0;p.inv=0;p.hp=${hp};p.x=1400;p.y=430;${extra};return 1})()`;
const Z=`const z=(x,o)=>{const e=s.spawnEnemy('zombie',1,{x,y:430});e.entered=true;e.cd=9e9;Object.assign(e,o||{});return e}`;
const st=`[Z.state,Z.alive,'hp='+${S}.player.hp,'narcan='+${S}.narcan].join(' ')`;
export default async function(H){
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:2});1`); await H.sleep(4200);
 console.log('SF narcan props',await H.ev(`${S}.props.filter(p=>p.drop==='narcan').length`));
 // A: break a real prop with J, pick the dose up by walking, let a zombie walk in
 await H.ev(reset(50,`p.x=2098;s.camX=1700;p.y=488;p.face=1`)); for(let i=0;i<5;i++){await H.tap('j');await H.sleep(330);} await H.sleep(300);
 console.log('dropped',await H.ev(`${S}.items.filter(i=>i.I.narcan).length`)); await H.down('ArrowRight'); await H.sleep(700); await H.up('ArrowRight'); console.log('carried',await H.ev(S+'.narcan')); 
 await H.ev(`(()=>{const s=${S};${Z};s.player.hp=50;window.Z=z(s.player.x+170);Z.y=s.player.y;Z.aggro=true;return 1})()`); await H.sleep(300); await H.shot('nar_carry');
 for(let i=0;i<80;i++){await H.sleep(50);if(await H.ev(`Z.state==='cured'`))break;} await H.sleep(200); await H.shot('nar_thanks'); console.log('touch while carrying:',await H.ev(st)); await H.sleep(900); await H.shot('nar_run'); await H.sleep(2200); console.log(' gone',await H.ev(`!${S}.enemies.includes(Z)`),'hp still',await H.ev(S+'.player.hp'));
 // B: ground dose
 await H.ev(reset(95,`${Z};p.x=1150;s.spawnItem('narcan',1500,430);window.Z=z(1560);Z.aggro=true`)); for(let i=0;i<60;i++){await H.sleep(50);if(await H.ev(`Z.state==='cured'`))break;} console.log('ground, 95hp (cap 100):',await H.ev(st),'items',await H.ev(S+'.items.length'));
 // C: lunge/attack while carrying; D: no narcan -> normal; E: other enemy types unaffected
 await H.ev(reset(50,`${Z};s.narcan=1;window.Z=z(1520,{state:'special',sp:'lunge',ph:1,t:0,face:-1})`)); await H.sleep(500); console.log('lunging:',await H.ev(st),'player',await H.ev(S+'.player.state'));
 await H.ev(reset(50,`${Z};window.Z=z(1445)`)); await H.sleep(300); console.log('no narcan:',await H.ev(st));
 await H.ev(reset(50,`${Z};s.narcan=1;window.Z=s.spawnEnemy('goblin',1,{x:1440,y:430});Z.entered=true;Z.cd=9e9`)); await H.sleep(300); console.log('goblin:',await H.ev(st));
 // F: two zombies, one dose
 await H.ev(reset(50,`${Z};s.narcan=1;z(1440);z(1360);window.Z=s.enemies[s.enemies.length-1]`)); await H.sleep(200); console.log('two zombies one dose, cured:',await H.ev(`${S}.enemies.filter(e=>e.state==='cured').length`));
}
