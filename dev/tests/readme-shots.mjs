// Takes the README pictures: the title screen, and a fight from a random stage (STAGE=0..5 to choose)
const S=`EFCA.scene.getScene('Stage')`, N=+(process.env.STAGE??Math.floor(Math.random()*6));
export default async function(H){ await H.sleep(1500);
 // the prompt blinks, so wait until it shows
 for(let i=0;i<200;i++){ if(await H.ev(`EFCA.scene.getScene('Title').children.list.some(o=>/^PRESS/.test(o.text||'')&&o.visible&&o.alpha>0.9)`)) break; await H.sleep(20); } await H.shot('readme_title');
 if(process.env.TITLE) return;
 await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:${N}});1`);
 for(let i=0;i<100&&!(await H.ev(`EFCA.scene.isActive('Stage')`));i++) await H.sleep(100);
 await H.sleep(2500); await H.ev(`(()=>{const s=${S};s.camX=s.cfg.waves[1].at-300;s.waveIdx=1;s.player.x=s.camX+350;return 1})()`);
 await H.down('ArrowRight'); for(let i=0;i<60&&!(await H.ev(S+'.locked'));i++) await H.sleep(50); await H.sleep(250); await H.up('ArrowRight');
 for(let i=0;i<8;i++){ await H.sleep(900); await H.tap('j'); await H.sleep(90); await H.shot('readme_fight'+i); }
 console.log('stage',N+1,await H.ev(`STAGES[${N}].name`)); }
