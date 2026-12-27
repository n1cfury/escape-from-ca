p='../../../escape-from-ca.html'
s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
# ===== stage data
r("];\nconst NV_POS = [509,240];","""
  // Boss gauntlet: every earlier boss, one at a time, then the Governor's tax ambush.
  // Per-wave options: hpMul scales health; quote/quips/moves replace the boss's usual ones; from:'left' + talk = ambush.
  { key:'nv', name:'NEVADA BORDER', length:4400, mapLabel:'BORDER', song:1, weather:'none', mapPos:[497,232], fund:true,
    goal:'LICENSE: SIGNED. HOUSE FUND: SAVED. NEVADA: ONE MILE.',
    tagline:'EVERYBODY IS LEAVING. NOBODY IS LETTING YOU MERGE.',
    heroLine:'"ONE MILE TO GO. WHY DO ALL THESE PEOPLE LOOK FAMILIAR?"',
    sky:[0x34509a,0x8a78b8,0xf0a884,0xffdc9c],
    signs:[ {x:-420,y:190,f:0.4,text:'LEAVING SO SOON?\\nEXIT FEE AHEAD',bg:'#1a5a3a',color:'#fff'},
            {x:430,y:176,f:0.4,text:'INSPECTION STATION\\nANY FRUIT, PLANTS OR HOPE?',bg:'#1a3a7a',color:'#fff'},
            {x:1480,y:172,f:0.4,text:'ONE-WAY TRUCK RENTALS\\nSOLD OUT UNTIL 2031',bg:'#fff',color:'#d05000'},
            {x:2430,y:168,f:0.4,text:'LAST CA GAS\\n$9.99 (CASH: $11)',bg:'#c01818',color:'#fff'},
            {x:3530,y:270,f:0.4,text:'BETTER ODDS THAN\\nTHE HOUSING MARKET',bg:'#2a0a3a',color:'#ffe14a'},
            {x:4200,y:262,f:1,text:'NEVADA\\n1/4 MILE  →',bg:'#1a5a3a',color:'#fff',size:20} ],
    decor:[{x:300,type:'car'},{x:760,type:'cone'},{x:1240,type:'car'},{x:1700,type:'cart'},{x:2200,type:'car'},{x:2750,type:'tumble'},{x:3150,type:'car'},{x:3700,type:'cone'},{x:4050,type:'barrier'}],
    props:[{x:620,y:410,type:'crate',drop:'burrito'},{x:1150,y:470,type:'barrel',drop:'coin'},{x:1500,y:400,type:'crate',drop:'taco'},
           {x:2050,y:470,type:'barrel',drop:'burrito'},{x:2350,y:410,type:'crate',drop:'lease'},{x:2850,y:480,type:'crate',drop:'taco'},
           {x:3380,y:430,type:'crate',drop:'caliburrito'},{x:4120,y:400,type:'barrel',drop:'burrito'}],
    waves:[ {at:260,  boss:'zonie', hpMul:0.6, enemies:[], quote:'"I\\'M ESCAPING CA TOO! VACATION\\'S OVER. PARKING COST MORE THAN THE HOTEL."',
             quips:["I'M ESCAPING TOO!",'I WAS IN LINE FIRST!',"ARIZONA'S THAT WAY!"]},
            {at:1000, boss:'showrunner', hpMul:0.6, enemies:[], moves:['shout','pivot'], quote:'"I\\'M ESCAPING CA TOO! WE SHOOT EVERYTHING IN GEORGIA NOW."',
             quips:["I'M ESCAPING TOO!",'THIS IS MY THIRD ACT!','I NEED THAT EXIT!']},
            {at:1800, boss:'vc', hpMul:0.6, enemies:[], moves:['termsheets','pivot'], quote:'"I\\'M ESCAPING CA TOO! IT\\'S NOT FLEEING. IT\\'S AN EXIT STRATEGY."',
             quips:["I'M ESCAPING TOO!",'THIS IS MY EXIT!',"I'M LONG NEVADA!"]},
            {at:2600, boss:'supervisor', hpMul:0.6, enemies:[], quote:'"I\\'M ESCAPING CA TOO! EVEN I COULDN\\'T GET AN APPOINTMENT."',
             quips:["I'M ESCAPING TOO!",'BACK OF THE LINE!','I QUIT AT 4:59!']},
            {at:3440, boss:'taxman', from:'left', talk:'nevada', enemies:[]} ] },
];
const NV_POS = [590,205];""") if "];\nconst NV_POS = [509,240];" in s else None
r("GAME = {stage:0, score:0,","GAME = {stage:0, cured:0, taxed:0, score:0,")
# narcan in the other zombie stages
r("{x:3800,y:470,type:'crate',drop:'caliburrito'}],\n    waves:[ {at:260,  enemies:['clerk'","{x:3800,y:470,type:'crate',drop:'caliburrito'},\n           {x:2200,y:470,type:'barrel',drop:'narcan'},{x:2680,y:440,type:'crate',drop:'narcan'}],\n    waves:[ {at:260,  enemies:['clerk'")
r("{x:3800,y:470,type:'crate',drop:'caliburrito'}],\n    waves:[ {at:260,  enemies:['consultant'","{x:3800,y:470,type:'crate',drop:'caliburrito'},\n           {x:900,y:470,type:'crate',drop:'narcan'},{x:1480,y:400,type:'barrel',drop:'narcan'},{x:2480,y:430,type:'crate',drop:'narcan'},{x:3000,y:450,type:'barrel',drop:'narcan'}],\n    waves:[ {at:260,  enemies:['consultant'")
# cured count carries between stages
r("this.narcan=0; this.cured=0;","this.narcan=0; this.cut=null; this.pendingCut=null;\n    this.hasZombies=this.cfg.waves.some(w=>w.enemies.some(n=>n.startsWith('zombie')));")
r("const nr=this.narcan>0||this.cured>0?'x'+this.narcan+(this.cured>0?'  SAVED '+this.cured%CURES","const saved=this.hasZombies&&GAME.cured>0, nr=this.narcan>0||saved?'x'+this.narcan+(saved?'  SAVED '+GAME.cured%CURES")
r("if (++this.cured%","if (++GAME.cured%")
r("GAME.score=0; GAME.lives=START_LIVES; GAME.stage=stage; GAME.continues=0;","GAME.score=0; GAME.lives=START_LIVES; GAME.stage=stage; GAME.continues=0; GAME.cured=0; GAME.taxed=0;")
r("GAME.continues++; GAME.score=0;","GAME.continues++; GAME.score=0; GAME.cured=0; GAME.taxed=0;")
# bosses
r("  governor:  {name:'GOVERNOR SLICK', char:'governor', hp:640,","""  taxman:    {name:'GOVERNOR SLICK: TAX COLLECTOR', char:'governor', hp:340, speed:1.7, dmg:9, reach:60, windup:400, cd:850, score:20000, scale:3.7, boss:true, retreat:0.2, tax:true,
              moves:['taxbills','audit','fullstop','taxbills'], quips:['PERIOD. FULL STOP.','PAY YOUR FAIR SHARE!',"IT'S NOT A TAX. IT'S A FEE!",'THERE IS ALSO A FEE ON THE TAX!'],
              quote:'"THE RICH SEND THEIR REGARDS. AND THEIR LAWYERS."'},
  governor:  {name:'GOVERNOR SLICK', char:'governor', hp:640,""")
r("const GOV_PHASE_MOVES","// Every hit from a boss with tax:true also takes this share of Hank's points (at least min, never below zero)\nconst TAX = { rate:0.12, min:1000 };\n// What the leftover points buy in the ending: first row Hank can afford\nconst HOUSES = [ [150000,'3 BED, 2 BATH AND AN ACTUAL YARD'], [90000,'A STARTER HOME. IT HAS A DOOR.'], [40000,'HALF A DUPLEX. THE GOOD HALF.'], [0,'A TENT. BUT A TAX-FREE TENT.'] ];\nconst GOV_PHASE_MOVES")
r("moves:['summon','shout','shout'],","pivotLine:'ACTION!', moves:['summon','shout','shout'],")
r("e.phase>=2?'SSSSPRINT!':'PIVOT!'","e.phase>=2?'SSSSPRINT!':e.def.pivotLine||'PIVOT!'")
r("  invoice:     {tex:'p_invoice',","  taxbill:     {tex:'p_taxbill', dmg:7, speed:6.5, z:68},\n  invoice:     {tex:'p_invoice',")
r("  tex(sc,'p_invoice',10,12","  tex(sc,'p_taxbill',11,13,(g,R)=>{ R(0,0,11,13,0xfff4d0); R(0,0,11,3,0xc01818); [5,7].forEach(y=>R(2,y,7,1,0x555555)); R(2,9,4,2,0x222222); R(7,9,2,3,0x2a8a2a); });\n  tex(sc,'p_invoice',10,12")
r("  pivot: { can:","""  // ---- Governor Slick, tax collector ----
  taxbills: { can:(s,e,adx)=>adx>120,
    start:(s,e)=>{ e.tellT=500; s.say(e,pick(['TAX THE RICH!','PAY YOUR FAIR SHARE!','SURCHARGE!']),'#fff'); },
    update:(s,e,dt,dms)=>{ const p=s.player;
      if (e.ph===0){ e.setPose('windup'); e.face=p.x>e.x?1:-1; if (e.t>500){ e.ph=1; e.t=0; [-40,0,40].forEach(o=>s.spawnProj('taxbill',e,clamp(e.y+o,LANE_TOP,LANE_BOT))); } }
      else { e.setPose('punch2'); if (e.t>320) s.endSpecial(e); } } },
  audit: { can:(s,e,adx,ady)=>adx>190&&ady<40,
    start:(s,e)=>{ e.tellT=500; s.say(e,'AUDIT!!','#ffd84a'); },
    update:(s,e,dt,dms)=>SPECIALS.charge.update(s,e,dt,dms) },
  fullstop: { can:(s,e,adx)=>adx<280,
    start:(s,e)=>{ e.tellT=600; s.say(e,'PERIOD. FULL STOP.','#ff5050'); },
    update:(s,e,dt,dms)=>SPECIALS.shout.update(s,e,dt,dms) },
  pivot: { can:""")
# damage -> tax
r("    this.spark(p.x-dir*8, p.y-p.z-90);\n    if (p.hp<=0){","    this.spark(p.x-dir*8, p.y-p.z-90);\n    if (this.bossEnt && this.bossEnt.alive && this.bossEnt.def.tax) this.collectTax(this.bossEnt);\n    if (p.hp<=0){")
r("  playerDied(){\n","""  collectTax(e){   // Hank's points are his house money
    const p=this.player, amt=Math.min(GAME.score,Math.max(TAX.min,Math.round(GAME.score*TAX.rate)));
    if (amt<=0){ this.popup(p.x,p.y-190,'BROKE! NOTHING LEFT TO TAX','#ff8080'); return; }
    GAME.score-=amt; GAME.taxed+=amt; this.popup(p.x,p.y-190,'TAXED! -$'+amt.toLocaleString('en-US'),'#ff6060'); AudioFX.coin();
    this.tScore.setColor('#ff5050'); this.time.delayedCall(450,()=>this.tScore.active&&this.tScore.setColor('#ffffff'));
    for (let i=0;i<7;i++){ const c=this.add.image(p.x+rnd(-15,15),p.y-80+rnd(-20,20),'i_coin').setScale(2).setDepth(2500);
      this.tweens.add({targets:c,x:e.x,y:e.y-90,duration:420,delay:i*45,ease:'Quad.in',onComplete:()=>c.destroy()}); }
  }
  playerDied(){
""")
r("const sc='SCORE '+String","const sc=(this.cfg.fund?'HOUSE FUND $':'SCORE ')+String")
# gauntlet flow
r("      if (w.boss){ this.stageClear(); } else { AudioFX.select(); }","      if (w.boss && this.waveIdx>=waves.length){ this.stageClear(); } else { AudioFX.select(); if (w.boss) this.time.delayedCall(1500,()=>{ if (!this.locked && !this.cleared) Music.play(this.cfg.song); }); }")
r("    if (w.boss){\n      this.pendingBoss=true; Music.stop();\n","    if (w.boss){\n      this.pendingBoss=true; this.bossDone=false; Music.stop();\n      if (w.talk){ this.pendingCut=w; return; }\n")
r("const b=this.spawnEnemy(w.boss,1,{y:430}); b.state","const b=this.spawnBoss(w,1); b.state")
r("this.bossCard(BOSSES[w.boss]); Music.play(5)","this.bossCard(b.def); Music.play(5)")
r("  stageClear(){\n","""  spawnBoss(w,side){   // boss with this wave's tweaks applied
    const b=this.spawnEnemy(w.boss,side,{y:430}), o={}; for (const k of ['quote','quips','moves']) if (w[k]) o[k]=w[k];
    b.def={...b.def,...o}; b.moves=b.def.moves; b.hp=b.maxHp=Math.round(b.def.hp*(w.hpMul||1)); return b;
  }
  // ---------- in-stage cutscene: a boss walks in, talks, then the fight starts ----------
  startCut(w){
    const p=this.player, b=this.spawnBoss(w,w.from==='left'?-1:1); this.pendingCut=null; this.clearHazards(); p.z=0; p.state='idle';
    const box=ui(this.add.rectangle(480,478,W-20,104,0x000000,0.88).setStrokeStyle(3,0xffe14a).setDepth(3200));
    const nm=ui(this.add.text(30,444,'',T(17,'#ffe14a',{align:'left'})).setOrigin(0,0.5).setDepth(3201));
    const tx=ui(this.add.text(30,460,'',T(20,'#ffffff',{align:'left',wordWrap:{width:890}})).setOrigin(0,0).setDepth(3201));
    const ft=ui(this.add.text(W-24,518,'RETURN: NEXT   K: SKIP',T(13,'#9ff7ff')).setOrigin(1,0.5).setDepth(3201));
    this.cut={b,left:w.from==='left',lines:STORY[w.talk].lines,li:-1,shown:0,full:'',wait:0,objs:[box,nm,tx,ft],nm,tx}; this.cut.objs.forEach(o=>o.setVisible(false));
    AudioFX.roar();
  }
  updateCut(dt,dms){
    const c=this.cut, b=c.b, p=this.player, pr=this.ctl.pressed;
    const bx=this.camX+(c.left?230:W-230), hx=this.camX+(c.left?560:W-560); let ready=true;
    const walk=(e,x,sp,face)=>{ if (Math.abs(e.x-x)>5){ e.face=Math.sign(x-e.x); e.x+=e.face*Math.min(Math.abs(x-e.x),sp*dt); e.walkAnim(dms,true); ready=false; } else { e.setPose('idle'); e.face=face; } };
    walk(b,bx,3,c.left?1:-1); walk(p,hx,3.4,c.left?-1:1); p.y+=clamp(430-p.y,-2*dt,2*dt); b.tick(dms); p.tick(dms); b.entered=true;
    if (c.li<0){ if (!ready) return; c.objs.forEach(o=>o.setVisible(true)); this.cutNext(); return; }
    if (pr.start||pr.j){ if (c.shown<c.full.length) c.shown=c.full.length; else { this.cutNext(); if (!this.cut) return; } }
    else if (pr.k){ this.endCut(); return; }
    if (c.shown<c.full.length){ const o=Math.floor(c.shown/3); c.shown=Math.min(c.full.length,c.shown+dms*0.045); if (Math.floor(c.shown/3)!==o) AudioFX.tone(c.who==='hero'?170:240,0.03,'square',0.05);
      (c.who==='hero'?p:b).setPose(Math.floor(c.shown/5)%2&&c.who!=='hero'?'windup':'idle'); }
    else { c.wait+=dms; if (c.wait>2800){ this.cutNext(); if (!this.cut) return; } }
    c.tx.setText(c.full.slice(0,Math.floor(c.shown)));
  }
  cutNext(){
    const c=this.cut; c.li++; if (c.li>=c.lines.length){ this.endCut(); return; }
    [c.who,c.full]=c.lines[c.li]; c.shown=0; c.wait=0; c.nm.setText(c.who==='hero'?'HANK':'GOVERNOR SLICK');
  }
  endCut(){
    const c=this.cut, b=c.b; c.objs.forEach(o=>o.destroy()); this.cut=null; this.pendingBoss=false; this.bossEnt=b;
    b.state='special'; b.sp='wait'; b.waitMs=2300; b.t=0; b.ph=0; this.player.inv=600;
    this.bossCard(b.def); Music.play(5); AudioFX.roar();
  }
  stageClear(){
""")
r("  stageLogic(dt,dms){\n    const waves=this.cfg.waves;\n","  stageLogic(dt,dms){\n    const waves=this.cfg.waves;\n    if (this.pendingCut && ['idle','walk'].includes(this.player.state)){ this.startCut(this.pendingCut); return; }\n")
r("const stage=this.stageIdx+1; if (this.cfg.outro)","const stage=this.stageIdx+1; if (stage>=STAGES.length) this.scene.start('Victory'); else if (this.cfg.outro)")
# final boss is no longer the last stage
r("init(){ this.stageIdx=STAGES.length-1;","init(){ this.stageIdx=STAGES.findIndex(s=>s.finalBoss);")
r("this.scene.start('Victory')); });\n  }\n}","this.scene.start('Map',{stage:this.stageIdx+1})); });\n  }\n}")
r("this.banner('FINAL STAGE','THE END","this.banner('GOVERNOR\\'S OFFICE','THE END")
r("208+i*39,o,T(24,'#fff')","200+i*34,o,T(22,'#fff')")
# story
r("\"HANK HAULER. I'M MOVING TO NEVADA. I NEED A DRIVER'S LICENSE FOR THE TRUCK.\"","\"HANK HAULER. EVERY POINT I EARN IS GOING INTO A HOUSE IN NEVADA. I JUST NEED A DRIVER'S LICENSE FOR THE TRUCK.\"")
r("    ['clerk','THEN HE SHOULD BE EASY TO FIND.'] ]},\n","""    ['clerk','THEN HE SHOULD BE EASY TO FIND.'] ]},
  nevada:{ lines:[   // plays inside the border stage
    ['gov','PERIOD. FULL STOP.'],
    ['hero','YOU AGAIN? YOU GOT RECALLED.'],
    ['gov','THE PAPERWORK TAKES FOUR YEARS. NOBODY LEAVES WITHOUT PAYING MY NEW TAX. IT IS A TAX ON "THE RICH."'],
    ['hero',"I'M NOT RICH."],
    ['gov','OF COURSE NOT. THE RICH HAVE LAWYERS. SO WE TAX THE CITIZENS INSTEAD.'],
    ['hero',"THAT MONEY IS FOR MY HOUSE!"],
    ['gov','WAS.'] ]},
""")
# ending
r("this.time.delayedCall(5000,()=>{ this.tweens.add({targets:[t,s,lic]","""const hs=this.add.text(480,515,'HOUSE FUND $'+GAME.score.toLocaleString('en-US')+' BUYS: '+HOUSES.find(h=>GAME.score>=h[0])[1],T(18,'#9fffb0')).setOrigin(0.5).setDepth(21);
      this.time.delayedCall(5500,()=>{ this.tweens.add({targets:[t,s,lic,hs]""")
r("'CONTINUES USED: '+GAME.continues,","'TAXES COLLECTED: $'+GAME.taxed.toLocaleString('en-US'),'HOUSE PURCHASED:',HOUSES.find(h=>GAME.score>=h[0])[1],'CONTINUES USED: '+GAME.continues,")
# art
r("}\n\n// ===================== ENTITY","""  // ---------- NEVADA BORDER ----------
  _seed = 71;
  tex(sc,'nv_far',768,120,(g,R)=>{   // snowy range, desert hills, casino glow on the Nevada side
    const pk=[]; for (let x=0;x<=768;x+=32) pk.push({x,y:x%64?58+sr()*10:28+sr()*20}); pk[pk.length-1].y=pk[0].y;
    g.fillStyle(0x6a5c96,1); g.fillPoints([{x:0,y:120},...pk,{x:768,y:120}],true);
    for (let i=0;i<pk.length;i+=2){ const q=pk[i]; g.fillStyle(0xf4e8f0,1); g.fillTriangle(q.x,q.y,q.x-9,q.y+11,q.x+9,q.y+11); g.fillTriangle(q.x-9,q.y+10,q.x-2,q.y+10,q.x-7,q.y+17); g.fillTriangle(q.x+1,q.y+10,q.x+9,q.y+10,q.x+5,q.y+18); }
    periodicHill(g,0xa8687c,86,[[6,3,0],[3,7,1]],120,768); periodicHill(g,0xc88a68,100,[[4,2,1],[2,9,0]],120,768);
    [[500,14,34],[518,20,52],[542,12,40],[558,24,30],[586,16,58],[606,22,38]].forEach(([x,w,h],i)=>{ R(x,102-h,w,h,0x4a3268); for (let yy=105-h;yy<100;yy+=4) for (let xx=x+2;xx<x+w-2;xx+=4) if (sr()<0.7) R(xx,yy,2,2,[0xffe14a,0xff70c0,0x60e0ff][i%3]); R(x,100-h,w,2,[0xff70c0,0xffe14a,0x60e0ff][i%3]); });
  });
  tex(sc,'nv_mid',1024,110,(g,R)=>{   // desert roadside (ground at y=96)
    R(0,80,1024,16,0xd0a070); for (let i=0;i<220;i++) R(Math.floor(sr()*1020),81+Math.floor(sr()*14),2,1,sr()<0.5?0xb88858:0xe4bc8c);
    const joshua=(x,k)=>{ R(x,96-34*k,4,34*k,0x6a4e34); [[-10,-30],[9,-38],[-3,-44],[14,-24]].forEach(([dx,dy])=>{ const ex=x+dx*k, ey=96+dy*k; g.lineStyle(3,0x6a4e34,1); g.lineBetween(x+2,96-22*k,ex,ey); for (let a=0;a<9;a++){ const t=a/9*Math.PI*2; g.lineStyle(2,a%2?0x4f7a3c:0x6a9a4c,1); g.lineBetween(ex,ey,ex+Math.cos(t)*7*k,ey+Math.sin(t)*7*k); } }); };
    const cactus=(x,h)=>{ R(x,96-h,6,h,0x3f7f46); R(x+1,96-h,1,h,0x64a868); R(x-7,96-h*0.6,7,4,0x3f7f46); R(x-7,96-h*0.85,4,h*0.28,0x3f7f46); R(x+6,96-h*0.45,7,4,0x3f7f46); R(x+10,96-h*0.72,4,h*0.3,0x3f7f46); };
    // agricultural inspection station: canopy, booths, barrier arms
    R(166,46,132,9,0xe8e4d8); R(166,46,132,2,0xffffff); R(166,53,132,3,0x2a5aa0); [172,212,252,288].forEach(x=>R(x,56,5,40,0xa8a498));
    [186,226,262].forEach(x=>{ R(x,70,16,26,0xd8d0bc); R(x+2,73,12,9,0x5a86a0); R(x,68,16,3,0x2a5aa0); for (let k=0;k<4;k++) R(x+16+k*4,84,4,2,k%2?0xffffff:0xd02020); });
    // bumper-to-bumper moving trucks
    for (let i=0;i<5;i++){ const x=318+i*50, c=[0xf08020,0xf4f0e8,0xf0b020,0xf4f0e8,0xf08020][i]; R(x,62,32,28,c); R(x,62,32,2,shade(c,1.15)); R(x,78,32,4,i%2?0xf08020:0xf4f0e8); R(x+32,72,12,18,shade(c,0.85)); R(x+36,74,7,7,0x8ac8e8); R(x+42,85,3,2,0xffee90); R(x,86,2,3,0xff3030); [x+6,x+34].forEach(q=>{ g.fillStyle(0x1a1a1a,1); g.fillCircle(q+2,91,5); g.fillStyle(0x9a9a9a,1); g.fillCircle(q+2,91,2); });
      if (i%2){ R(x+6,52,14,10,0x7a4a2a); R(x+22,56,6,6,0x3a6a9a); } else { R(x+4,57,22,5,0xd8c8e8); R(x+8,50,3,7,0x5a4030); } }
    // gas station
    R(588,44,84,9,0xc01818); R(588,44,84,2,0xff6a5a); [596,658].forEach(x=>R(x,53,5,43,0xd8d4cc)); [614,636].forEach(x=>{ R(x,72,11,24,0xe8e4dc); R(x+2,75,7,5,0x203040); R(x+2,83,7,2,0xc01818); });
    // border casino with a tower of neon
    R(752,58,150,38,0x5a2a6a); R(752,58,150,3,0xffe14a); for (let x=756;x<900;x+=8) R(x,63,4,3,x%16?0xff70c0:0x60e0ff); for (let x=760;x<896;x+=18) R(x,72,10,24,0x2a0a3a);
    R(770,26,60,32,0x6a3a7e); for (let y=30;y<56;y+=6) for (let x=774;x<826;x+=7) R(x,y,4,3,sr()<0.7?0xffe890:0x3a1a4a);
    R(868,8,24,88,0x3a1a4a); R(866,6,28,2,0xffe14a); [12,24,36,48].forEach((y,i)=>{ R(871,y,18,9,[0xff4080,0xffe14a,0x40d0ff,0x60e060][i]); R(874,y+3,12,3,0xffffff); }); g.fillStyle(0xffe14a,1); g.fillCircle(880,3,3);
    for (let x=752;x<902;x+=6) R(x,55,2,2,x%12?0xffffff:0xffc020);
    [[30,1],[104,0.8],[560,0.7],[715,0.9],[985,1]].forEach(q=>joshua(...q)); [[70,34],[140,26],[690,30],[935,36],[1010,24]].forEach(q=>cactus(...q));
  });
  tex(sc,'nv_gnd',256,120,(g,R)=>{
    R(0,0,256,24,0xd8aa78); for (let i=0;i<150;i++) R(Math.floor(sr()*255),Math.floor(sr()*22),2,1,sr()<0.5?0xc09060:0xecc898);
    R(0,24,256,3,0xf0f0e8); R(0,27,256,1,0x4a4640); R(0,28,256,92,0x4c4a4c);
    for (let i=0;i<360;i++) R(Math.floor(sr()*256),28+Math.floor(sr()*92),1,1,sr()<0.5?0x424042:0x5a585a);
    for (let x=0;x<256;x+=32) R(x+6,72,18,2,0xf0c830);
    for (let i=0;i<5;i++){ let x=Math.floor(sr()*220), y=36+Math.floor(sr()*70); for (let k=0;k<14;k++){ R(x,y,2,1,0x363436); x+=2; y+=sr()<0.5?1:-1; } }
  });
}

// ===================== ENTITY""")
open(p,'w',encoding='utf8').write(s)
s=open(p,encoding='utf8').read()
r("(this.ctl.pressed.enter && (this.paused || time-this.bornAt>700))","(this.ctl.pressed.enter && (this.paused || (!this.cut && time-this.bornAt>700)))")
r("    this.barT-=dms;\n    this.updatePlayer(dt,dms);","    if (this.cut){ this.updateCut(dt,dms); this.updateWeather(dt,time); this.player.render(); for (const e of this.enemies) e.render(); this.drawHUD(); return; }\n    this.barT-=dms;\n    this.updatePlayer(dt,dms);")
open(p,'w',encoding='utf8').write(s)
