// The Transplant: poses, greeting, 49 states and never California
const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){ await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:0});1`); await H.sleep(4000);
 await H.ev(`(()=>{const s=${S};s.waveIdx=99;s.locked=false;s.queue=[];s.waymos=[];s.enemies.forEach(e=>{e.alive=false;e.remove=true});window.L=[];const y=s.say;s.say=function(e,t,c){const n=s.children.length;y.call(this,e,t,c);L.push(s.children.list[s.children.length-1].text)};s.player.x=s.camX+300;s.player.hp=100;
  window.TP=[s.spawnEnemy('transplant',1,{y:400}),s.spawnEnemy('transplant',1,{x:s.camX+1090,y:470})];return 1})()`);
 await H.sleep(1500); await H.shot('transplant_hello'); await H.sleep(5500); await H.shot('transplant_fight'); console.log('said',await H.ev('JSON.stringify(L)'),'hp',await H.ev(S+'.player.hp'),'homes',await H.ev('TP.map(t=>t.home).join()'));
 console.log('states',await H.ev(`HOME_STATES.length+' unique '+new Set(HOME_STATES).size+' CA? '+HOME_STATES.includes('CALIFORNIA')`));
 await H.ev(`(()=>{const s=${S};s.scene.pause();s.add.rectangle(s.camX+480,270,960,540,0x506070).setDepth(9000);['idle','walk1','windup','punch2','hurt','crouch'].forEach((p,j)=>s.add.image(s.camX+90+j*155,260,'transplant_'+p).setOrigin(.5,1).setScale(4).setDepth(9001));['idle','land','crouch'].forEach((p,j)=>s.add.image(s.camX+150+j*250,520,'governor_'+p).setOrigin(.5,1).setScale(4.5).setDepth(9001).setFlipX(true));return 1})()`); await H.sleep(300); await H.shot('transplant_poses'); }
