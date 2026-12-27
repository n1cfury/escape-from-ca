const S=`EFCA.scene.getScene('Stage')`;
export default async function(H){
 await H.sleep(500);
 for(const st of [0,1]){
  await H.ev(`EFCA.scene.getScenes(true)[0].scene.start('Stage',{stage:${st}});1`); await H.sleep(1200);
  // jump to the Waymo wave; count spawns, park bystanders (AI frozen) in its lane
  await H.ev(`(()=>{const s=${S};window.N=0;delete s.spawnWaymo;const o=s.spawnWaymo;s.spawnWaymo=function(d){N++;window.D=d;return o.call(this,d)};
   s.waveIdx=2;const at=s.cfg.waves[2].at;s.camX=at;s.player.x=at+480;s.player.y=430;s.player.inv=0;return 1})()`);
  await H.sleep(300);
  await H.ev(`(()=>{const s=${S};s.queue=[];s.enemies.forEach(e=>e.remove=true);
   window.G=[[300,430],[700,440],[600,LANE_BOT]].map(([x,y])=>{const e=s.spawnEnemy('zombie',1,{x:s.camX+x,y});e.entered=true;e.state='special';e.sp='idle_t';return e});SPECIALS.idle_t={can:()=>false,update(){}};
   s.addProp({x:s.camX+820,y:425,type:'trash',drop:'taco'});window.P=s.props[s.props.length-1];s.waymoT=4600;return 1})()`);
  await H.sleep(900); await H.shot('w'+st+'_warn');
  let shot=0; for(let i=0;i<30&&!shot;i++){ await H.sleep(60); const x=await H.ev(`(()=>{const s=${S},h=s.hazards.find(h=>h.waymo);return h&&h.go?h.x-s.camX:null})()`); if(x!=null&&x>150&&x<800){await H.shot('w'+st+'_drive');shot=1;} }
  await H.sleep(3500);
  console.log('stage',st+1,'spawns/dir',await H.ev('N+"/"+D'),'zombies(in,in,out of lane)',await H.ev('G.map(e=>e.hp).join()'),'player',await H.ev(S+'.player.hp'),'prop broken',await H.ev('!P.alive'),'gone',await H.ev(`!${S}.hazards.some(h=>h.waymo)`));
  await H.sleep(6000); console.log(' still once:',await H.ev('N'));
 }}
