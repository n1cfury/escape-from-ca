const S=`EFCA.scene.getScene('Stage')`, go=(k,d)=>`EFCA.scene.getScenes(true)[0].scene.start('${k}',${d});1`, sc=`EFCA.scene.getScenes(true).map(s=>s.scene.key+(s.to??'')).join()`;
export default async function(H){ await H.sleep(1200); await H.ev(`GAME.score=100000;GAME.lives=3;1`);
 await H.ev(go('Stage','{stage:5}')); await H.sleep(3000);
 await H.ev(`(()=>{const s=${S};s.waveIdx=4;s.camX=3430;s.player.x=3860;return 1})()`); await H.sleep(900); await H.shot('tx0'); console.log('gov x rel (left entry)',await H.ev(`${S}.cut&&Math.round(${S}.cut.b.x-${S}.camX)`));
 for(let i=0;i<30&&!(await H.ev(S+'.cut&&'+S+'.cut.li>=0'));i++)await H.sleep(100);
 for(let i=0;i<7;i++){ await H.tap('Enter',20); await H.sleep(200); console.log(' ',await H.ev(`${S}.cut.who+': '+${S}.cut.tx.text+' paused='+${S}.paused`)); if(i===0||i===4)await H.shot('tx'+(i?2:1)); await H.tap('Enter',20); await H.sleep(120); }
 console.log('cut over',await H.ev(S+'.cut===null'),'boss',await H.ev(S+'.bossEnt.name')); await H.sleep(700); await H.shot('tx3'); await H.sleep(1800);
 const hit=(l,x)=>H.ev(`(()=>{const s=${S},p=s.player,b=s.bossEnt;s.clearHazards();p.state='idle';p.z=0;p.inv=0;p.hp=100;p.x=s.camX+500;p.y=b.y=430;b.x=p.x+${x};b.face=-1;const f=GAME.score;${l};window.F=f;return 1})()`);
 const res=async n=>console.log(n,'hp',await H.ev(S+'.player.hp'),'fund',await H.ev('F'),'->',await H.ev('GAME.score'));
 await hit(`s.spawnProj('taxbill',b,430);b.state='special';b.sp='wait';b.t=0;b.waitMs=3000`,200); await H.sleep(650); await H.shot('tx4'); await res('tax bill');
 await hit(`b.state='special';b.sp='audit';b.ph=0;b.t=0`,250); await H.sleep(1100); await res('audit dash');
 await hit(`b.state='special';b.sp='fullstop';b.ph=0;b.t=0;SPECIALS.fullstop.start(s,b)`,140); await H.sleep(1300); await res('full stop');
 await hit(`b.state='windup';b.t=9999`,55); await H.sleep(400); await res('punch');
 await hit(`GAME.score=400;s.hitPlayer(b,5)`,100); await H.sleep(200); await res('fund 400'); await hit(`s.hitPlayer(b,5)`,100); await H.sleep(200); await res('fund 0');
 // live fight + end
 await H.ev(`GAME.score=60000;window.I=setInterval(()=>{const s=${S};if(s.scene.isActive()&&s.player.hp<40)s.player.hp=100},50);1`); await H.sleep(9000); console.log('9s live: fund 60000 ->',await H.ev('GAME.score'),'taxed',await H.ev('GAME.taxed'));
 await H.ev(`${S}.hitEnemy(${S}.bossEnt,9999,1,true,true);1`); for(let i=0;i<30;i++){await H.sleep(400);if(!(await H.ev(sc)).startsWith('Stage'))break;} console.log('beat him ->',await H.ev(sc));
}
