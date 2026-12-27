p='../../../escape-from-ca.html'
s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
# ---- lives + VC zombies
r("const NARCAN_HEAL = 10;   // HP you get for each zombie cured\n","const NARCAN_HEAL = 10;   // HP you get for each zombie cured\nconst CURES_PER_LIFE = 3; // every this many cured zombies = one extra life\n")
r("moves:['termsheets','pivot','termsheets'], quote:'\"I\\'D VALUE","moves:['termsheets','pivot','summon'], summon:{type:'zombie', line:'SERIES Z FUNDING!'}, quote:'\"I\\'D VALUE")
r("moves:['summon','shout','shout'], quote:","moves:['summon','shout','shout'], summon:{type:'extra', line:'WE NEED EXTRAS!'}, quote:")
r("s.say(e,'WE NEED EXTRAS!','#fff'); }","s.say(e,e.def.summon.line,'#fff'); }")
r("s.spawnEnemy('extra',-1); s.spawnEnemy('extra',1);","s.spawnEnemy(e.def.summon.type,-1); s.spawnEnemy(e.def.summon.type,1);")
r("    this.narcan=0;\n","    this.narcan=0; this.cured=0;\n")
r("const nr=this.narcan>0?'x'+this.narcan:''; if (this.tNar.text!==nr){ this.tNar.setText(nr); this.narIcon.setVisible(this.narcan>0); }",
  "const nr=this.narcan>0||this.cured>0?'x'+this.narcan+(this.cured>0?'  SAVED '+this.cured%CURES_PER_LIFE+'/'+CURES_PER_LIFE:''):''; if (this.tNar.text!==nr){ this.tNar.setText(nr); this.narIcon.setVisible(nr!==''); }")
r("'+'+NARCAN_HEAL+' HP','#9fff9f'); }\n  }","'+'+NARCAN_HEAL+' HP','#9fff9f'); }\n    if (++this.cured%CURES_PER_LIFE===0){ GAME.lives++; AudioFX.coin(); this.banner('EXTRA LIFE!',CURES_PER_LIFE+' ZOMBIES SAVED',1500); }\n  }")
# ---- story data
goals={'sd':'SAN DIEGO DMV: NO APPOINTMENTS UNTIL 2031. START WALKING.',
'la':'LOS ANGELES DMV: CLOSED. ALSO ON FIRE. KEEP GOING NORTH.',
'sf':'SAN FRANCISCO DMV: REPLACED BY AN APP. THE APP IS DOWN.',
'cv':"DMV HEADQUARTERS. HANK'S APPOINTMENT WAS AT 9 AM.",
'hsr':"THE LICENSE NEEDS ONE SIGNATURE: THE GOVERNOR'S."}
import json
for k,g in goals.items():
    r("  { key:'%s', "%k,"  { key:'%s', goal:%s,%s\n    "%(k,json.dumps(g)," outro:'license'," if k=='cv' else ''))
r("const NV_POS = [509,240];\n","""const NV_POS = [509,240];

// Story scenes at the DMV counter: [speaker, line]. "intro" plays after the title, "license" after Sacramento
// (a stage's "outro" names the scene that follows it).
const STORY = {
  intro:{ clerk:'clerk', lines:[
    ['clerk','NEXT! ...NAME?'],
    ['hero',"HANK HAULER. I'M MOVING TO NEVADA. I NEED A DRIVER'S LICENSE FOR THE TRUCK."],
    ['clerk','SAN DIEGO HAS NO APPOINTMENTS UNTIL 2031.'],
    ['clerk','SACRAMENTO HAS ONE TODAY. IT IS 500 MILES NORTH.'],
    ['hero',"SO I'LL DRIVE."],
    ['clerk',"NOT WITHOUT A LICENSE, YOU WON'T."],
    ['hero',"...THEN I'M WALKING."] ]},
  license:{ clerk:'supervisor', card:true, lines:[
    ['clerk','FINE! YOU PASSED! HERE IS YOUR LICENSE!'],
    ['hero','THIS ISN\\'T SIGNED.'],
    ['clerk',"ONLY THE GOVERNOR CAN SIGN IT. HE'S AT THE HIGH-SPEED RAIL STATION."],
    ['hero','THERE IS NO HIGH-SPEED RAIL STATION.'],
    ['clerk','THEN HE SHOULD BE EASY TO FIND.'] ]},
};
""")
r("""'"I SOLVED THE HOUSING CRISIS. I FORMED A COMMITTEE."'""","""'"YOU WANT MY SIGNATURE? I SOLVED THE HOUSING CRISIS WITH IT. I SIGNED A COMMITTEE."'""")
r("'HE HAS A RENTAL TRUCK. AND A BAD ATTITUDE.','HE IS GOING TO NEVADA.',","'HE HAS A RENTAL TRUCK. AND NO LICENSE TO DRIVE IT.','THE LAST DMV APPOINTMENT IS IN SACRAMENTO.','HE IS GOING NORTH. ON FOOT.','THEN HE IS GOING TO NEVADA.',")
r("else this.scene.start('Map',{stage}); });","else if (stage===0) this.scene.start('Story',{id:'intro',stage}); else this.scene.start('Map',{stage}); });")
r("()=>this.scene.start('Map',{stage:this.stageIdx+1})); });","()=>{ const stage=this.stageIdx+1; if (this.cfg.outro) this.scene.start('Story',{id:this.cfg.outro,stage}); else this.scene.start('Map',{stage}); }); });")
r("""this.banner('','"I\\'M NOT DONE. I STILL HAVE A DEPOSIT TO GET BACK."',1800);""","""this.banner('',pick(['"I\\'M NOT DONE. I STILL HAVE A DEPOSIT TO GET BACK."','"NOT TODAY. I HAVE AN APPOINTMENT."']),1800);""")
r("'HAS BEEN RECALLED.',3000)","'HAS BEEN RECALLED. LICENSE: SIGNED.',3000)")
# map
r("this.truck = this.add.text(from[0],from[1],'🚚',{fontSize:'26px'}).setOrigin(0.5);","this.walker = this.add.image(from[0],from[1],'hero_walk1').setOrigin(0.5,1);   // no license, no truck")
r("this.truck.setPosition(a[0]+(b[0]-a[0])*f, a[1]+(b[1]-a[1])*f-12);","this.walker.setPosition(a[0]+(b[0]-a[0])*f, a[1]+(b[1]-a[1])*f+4).setTexture(Math.floor(f*14)%2?'hero_walk1':'hero_walk2').setFlipX(b[0]<a[0]);")
r("this.add.rectangle(480,430+o,W,150,","this.add.rectangle(480,434+o,W,164,")
r("const b=this.add.text(480,432+o,s.tagline","const b=this.add.text(480,424+o,s.tagline")
r("    const c=this.add.text(480,480+o,'PRESS RETURN'","    const d=this.add.text(480,458+o,s.goal,T(17,'#9fffb0',{wordWrap:{width:900}})).setOrigin(0.5);\n    const c=this.add.text(480,493+o,'PRESS RETURN'")
r("[a,b].forEach((o,i)","[a,b,d].forEach((o,i)")
r("// ===================== MAP =====================\n","""// ===================== STORY (the DMV counter) =====================
function licenseCard(sc,x,y,signed){
  const c=sc.add.container(x,y), g=sc.add.graphics(); c.add(g);
  g.fillStyle(0x000000,0.4); g.fillRect(-146,-84,300,180); g.fillStyle(0xf4ecd0,1); g.fillRect(-150,-90,300,180); g.fillStyle(0x2050a0,1); g.fillRect(-150,-90,300,30);
  g.lineStyle(3,0x102040,1); g.strokeRect(-150,-90,300,180); g.fillStyle(0x9fc8e8,1); g.fillRect(-138,-50,84,96);
  c.add(sc.add.image(-96,46,'hero_idle').setOrigin(0.5,1).setScale(2));
  const t=(tx,ty,str,size,col)=>c.add(sc.add.text(tx,ty,str,{fontFamily:FONT,fontSize:size+'px',fontStyle:'bold',color:col}).setOrigin(0,0.5));
  t(-140,-75,'CALIFORNIA DRIVER LICENSE',17,'#ffffff');
  t(-42,-42,'HAULER, HANK',17,'#b01818'); t(-42,-20,'HAIR: SOME',14,'#222222'); t(-42,-2,'MOOD: DONE',14,'#222222'); t(-42,16,'EXPIRES: TUESDAY',14,'#222222'); t(-42,34,'NOT VALID IN NEVADA',14,'#222222');
  t(-138,68,'GOV:',14,'#222222'); g.lineStyle(2,0x222222,1); g.lineBetween(-96,78,136,78);
  if (signed) c.add(sc.add.text(20,64,'Slick  (under duress)',{fontFamily:'"Brush Script MT",cursive',fontSize:'22px',color:'#1030a0'}).setOrigin(0.5));
  else c.add(sc.add.text(20,64,'NOT SIGNED',T(18,'#ff4040')).setOrigin(0.5));
  return c;
}
class StoryScene extends Phaser.Scene {
  constructor(){ super('Story'); }
  init(d){ this.def=STORY[d.id]; this.to=d.stage??0; this.gone=false; this.li=-1; this.full=''; this.shown=0; this.wait=0; }
  create(){
    this.ctl=new Controls(this); new TouchPad(this,true);
    const g=this.add.graphics(), R=(x,y,w,h,c)=>{ g.fillStyle(c,1); g.fillRect(x,y,w,h); };
    R(0,0,W,H,0x9fb0a4); R(0,250,W,60,0x7f9488); for (let x=0;x<W;x+=80) R(x,0,2,310,0x93a498);
    for (let x=60;x<W;x+=240){ R(x,0,130,12,0xf8fff0); R(x-3,12,136,3,0x6f7f76); }
    for (let y=310;y<400;y+=30) for (let x=0;x<W;x+=30) R(x,y,30,30,(x+y)/30%2<1?0xc8c4b4:0xb4b0a0);
    // service window, queue ropes, plastic chairs
    R(560,90,300,190,0x5a6a62); R(570,100,280,180,0xd8e4dc);
    [40,110,180].forEach(x=>{ R(x,262,48,7,0xd07030); R(x,222,7,44,0xd07030); R(x+4,269,4,42,0x444444); R(x+40,269,4,42,0x444444); });
    const sign=(x,y,str,bg,col,size)=>this.add.text(x,y,str,{fontFamily:FONT,fontSize:size+'px',fontStyle:'bold',color:col,backgroundColor:bg,padding:{x:10,y:6},align:'center'}).setOrigin(0.5);
    sign(710,64,'DEPARTMENT OF MAYBE VEHICLES','#1a3a7a','#ffffff',17); sign(300,70,'NOW SERVING: A-001\\nYOUR NUMBER: Z-9999','#111111','#ff4040',20); sign(130,170,'WAIT TIME: YES','#ffffff','#000000',16); sign(395,170,'NO SMILING','#ffd400','#000000',16);
    this.who={ clerk:this.add.sprite(710,320,this.def.clerk+'_idle').setOrigin(0.5,1).setScale(4).setFlipX(true), hero:this.add.sprite(430,390,'hero_idle').setOrigin(0.5,1).setScale(4) };
    const f=this.add.graphics(); f.fillStyle(0x8a5a34,1); f.fillRect(540,270,340,120); f.fillStyle(0xb07a48,1); f.fillRect(530,258,360,16); f.fillStyle(0x6a4426,1); for (let x=560;x<870;x+=80) f.fillRect(x,290,60,84);
    if (this.def.card) licenseCard(this,215,300,false).setAngle(-4);
    this.add.rectangle(480,470,W,140,0x000000,0.88).setStrokeStyle(3,0xffe14a);
    this.name=this.add.text(40,420,'',T(18,'#ffe14a',{align:'left'})).setOrigin(0,0.5);
    this.text=this.add.text(40,438,'',T(22,'#ffffff',{align:'left',wordWrap:{width:880}})).setOrigin(0,0);
    this.add.text(W-20,526,'RETURN: NEXT   K: SKIP',T(14,'#9ff7ff')).setOrigin(1,0.5);
    this.input.on('pointerdown',()=>this.advance());
    this.cameras.main.fadeIn(400); this.next();
  }
  next(){
    this.li++; if (this.li>=this.def.lines.length){ this.go(); return; }
    const [w,str]=this.def.lines[this.li]; this.speaker=w; this.full=str; this.shown=0; this.wait=0;
    this.name.setText(w==='hero'?'HANK':ENEMIES[this.def.clerk]?.name||BOSSES[this.def.clerk].name); this.text.setText('');
  }
  advance(){ if (this.gone) return; if (this.shown<this.full.length) this.shown=this.full.length; else this.next(); }
  go(){ if (this.gone) return; this.gone=true; this.cameras.main.fadeOut(400); this.cameras.main.once('camerafadeoutcomplete',()=>this.scene.start('Map',{stage:this.to})); }
  update(time,delta){
    this.ctl.update(); if (this.gone) return;
    if (this.ctl.pressed.k){ this.go(); return; }
    if (this.ctl.pressed.start||this.ctl.pressed.j) this.advance();
    if (this.gone) return;
    if (this.shown<this.full.length){ const o=Math.floor(this.shown); this.shown=Math.min(this.full.length,this.shown+delta*0.045); if (Math.floor(this.shown/3)!==Math.floor(o/3)) AudioFX.tone(this.speaker==='hero'?170:320,0.03,'square',0.05); }
    else { this.wait+=delta; if (this.wait>2600) this.next(); }
    const str=this.full.slice(0,Math.floor(this.shown)); if (this.text.text!==str) this.text.setText(str);
    const talk=this.shown<this.full.length && Math.floor(time/140)%2;
    this.who.hero.y=390-(this.speaker==='hero'&&talk?4:0); this.who.clerk.y=320-(this.speaker==='clerk'&&talk?4:0);
  }
}

// ===================== MAP =====================
""")
r("[BootScene, TitleScene, MapScene,","[BootScene, TitleScene, StoryScene, MapScene,")
# victory
r("      this.time.delayedCall(3500,()=>{ this.tweens.add({targets:[t,s],alpha","      const lic=licenseCard(this,230,370,true).setDepth(20).setAngle(-5).setScale(0); this.tweens.add({targets:lic,scale:1.1,duration:350,delay:300,ease:'Back.out'});\n      this.time.delayedCall(5000,()=>{ this.tweens.add({targets:[t,s,lic],alpha")
r("'HANK HAULER ......... HIMSELF',","'HANK HAULER ......... HIMSELF (LICENSED)',")
# ---- LA
i=s.index("    signs:[ {x:1500,y:128,f:0.12"); j=s.index("    decor:",i)
s=s[:i]+"""    signs:[ {x:1500,y:128,f:0.12,text:"HOLLY-WOULDN'T",color:'#f4efe0',size:30,nobg:true},
            // landmarks
            {x:480,y:284,f:0.4,text:"GRUMPMAN'S\\nCHINESE THEATRE",bg:'#7a1010',color:'#ffd84a'},
            {x:1090,y:284,f:0.4,text:'CAPITAL GAINS\\nRECORDS',bg:'#fff',color:'#222'},
            {x:1555,y:282,f:0.4,text:"RANDO'S DONUTS\\n$11 EA.",bg:'#fff',color:'#c02020'},
            {x:2305,y:284,f:0.4,text:'SANTA MONEYCA PIER',bg:'#1050a0',color:'#ffe14a'},
            {x:3105,y:284,f:0.4,text:'LAX: ALL FLIGHTS\\nDELAYED',bg:'#111',color:'#3ff'},
            {x:3755,y:284,f:0.4,text:'CONCERT HALL\\n(NOT CRASHED. ART.)',bg:'#fff',color:'#333'},
            // billboards in the gaps
            {x:-70,y:180,f:0.4,text:'REBOOT 7:\\nNOW STREAMING',bg:'#111',color:'#ff3'},
            {x:855,y:172,f:0.4,text:'AUDITIONS\\n(UNPAID)',bg:'#fff',color:'#c0c'},
            {x:1865,y:182,f:0.4,text:'$9 OAT LATTE\\nHAPPY HOUR: NEVER',bg:'#22aa77',color:'#fff'},
            {x:2730,y:172,f:0.4,text:'TRAFFIC:\\nYES',bg:'#ffee00',color:'#000'},
            {x:3455,y:182,f:0.4,text:'MANIFEST YOUR\\nPARKING SPOT',bg:'#6010ff',color:'#fff'} ],
"""+s[j:]
i=s.index("  tex(sc,'la_far',512"); j=s.index("  tex(sc,'la_gnd'",i)
s=s[:i]+"""  tex(sc,'la_far',768,120,(g,R)=>{   // burning hills, downtown, the observatory
    const lit=(x,y,w,h)=>{ for (let yy=y+3;yy<y+h-2;yy+=5) for (let xx=x+2;xx<x+w-2;xx+=4) if (sr()<0.4) R(xx,yy,2,2,sr()<0.5?0xffa040:0xffd070); };
    const bld=(x,w,h,c=0x2a1210)=>{ R(x,120-h,w,h,c); lit(x,120-h,w,h); };
    for (let i=0;i<30;i++) bld(sr()*750,10+sr()*18,20+sr()*46);
    // downtown: stepped city hall with a pyramid cap, round crown tower, glass slabs
    [[112,16,84],[130,18,96],[200,20,92],[222,14,80]].forEach(b=>bld(...b,0x34181a));
    bld(150,26,76,0x5a3a30); bld(156,14,98,0x6a463a); R(154,24,18,3,0x7a5648); g.fillStyle(0x7a5648,1); g.fillTriangle(156,22,170,22,163,8); R(162,4,2,5,0x7a5648);
    bld(178,20,102,0x40242a); R(180,14,16,5,0x40242a); for (let x=179;x<198;x+=3) R(x,11,2,6,0xffc070);
    // twin wedge towers on the west side
    [[600,30],[628,36]].forEach(([x,y])=>{ g.fillStyle(0x3a2028,1); g.fillPoints([{x,y:y+6},{x:x+20,y},{x:x+20,y:120},{x,y:120}],true); for (let k=x+3;k<x+19;k+=4) R(k,y+9,1,111-y,0x7a4030); });
    const ridge=(x0,x1,top,c)=>{ g.fillStyle(c,1); g.fillPoints([{x:x0,y:120},{x:x0+(x1-x0)*0.3,y:top+12},{x:x0+(x1-x0)*0.38,y:top},{x:x0+(x1-x0)*0.64,y:top},{x:x0+(x1-x0)*0.74,y:top+14},{x:x1,y:120}],true); };
    ridge(350,560,38,0x3a1610);
    // observatory: long white hall, big copper dome, two small ones
    R(430,28,56,10,0xe8d0b0); for (let x=434;x<484;x+=6) R(x,31,2,5,0x6a4030); R(428,27,60,2,0xfff0d0); R(450,20,16,18,0xe8d0b0);
    const dome=(x,y,rad)=>{ g.fillStyle(0x8a6a4a,1); g.slice(x,y,rad,Math.PI,0,false); g.fillPath(); R(x-1,y-rad,2,rad,0x4a2a20); };
    dome(458,20,10); dome(434,27,6); dome(482,27,6);
    const f=periodicHill(g,0x4a1c14,74,[[12,3,0.5],[6,10,0]],120,768);
    for (let i=0;i<20;i++){
      const x=12+i*37+sr()*10, y=f(x);
      g.fillStyle(0x2a1a18,0.4); for (let k=0;k<5;k++) g.fillCircle(x+k*4, y-18-k*9, 5+k*1.5);
      g.fillStyle(0xff6a10,1); g.fillTriangle(x-7,y+2,x+7,y+2,x,y-12-sr()*10);
      g.fillStyle(0xffd23a,1); g.fillTriangle(x-3,y+2,x+3,y+2,x,y-6);
    }
  });
  tex(sc,'la_mid',1024,110,(g,R)=>{   // jammed freeway with landmarks in front of it (ground at y=96)
    R(0,28,1024,2,0xa89c90); R(0,30,1024,9,0x8d8278); R(0,39,1024,3,0x5e544c);
    for (let x=20;x<1024;x+=128){ R(x,42,12,56,0x7a7068); R(x,42,2,56,0x5e544c); }
    for (let x=4;x<1010;x+=22){ const c=pick([0xc03030,0x3060c0,0xe0e0e0,0x202020,0xe0b020,0x30a060]); R(x,22,16,6,c); R(x+3,19,9,3,shade(c,0.7)); R(x+4,20,3,2,0x9ad0ff); R(x+2,28,3,2,0x111111); R(x+11,28,3,2,0x111111); R(x,24,2,1,0xff3030); }
    const tri=(c,...q)=>{ g.fillStyle(c,1); g.fillTriangle(...q); };
    // movie palace: walls, red columns, sweeping bronze roof
    R(192,48,96,48,0xc8a878); R(192,48,96,2,0xe8cc98); for (let x=196;x<286;x+=12) if (x<218||x>256) R(x,56,5,14,0x8a6a48);
    R(216,30,48,66,0xb02820); R(224,44,32,52,0x4a1010); R(218,34,6,62,0xe04030); R(256,34,6,62,0xe04030); R(232,50,16,20,0xd8a030); R(236,54,8,12,0x8a1a10);
    g.fillStyle(0x3a7a5a,1); g.fillPoints([{x:204,y:32},{x:222,y:20},{x:230,y:6},{x:250,y:6},{x:258,y:20},{x:276,y:32},{x:270,y:35},{x:210,y:35}],true); R(228,4,24,3,0xd8a030); R(208,33,64,2,0xd8a030); tri(0xd8a030,204,32,210,34,200,26); tri(0xd8a030,276,32,270,34,280,26);
    [[196,40],[278,40]].forEach(([x,y])=>{ R(x,y,8,8,0xb02820); tri(0x3a7a5a,x-3,y,x+11,y,x+4,y-8); });
    // round record-stack tower with a needle
    R(340,18,44,78,0xe8e0d0); for (let y=18;y<92;y+=6){ R(337,y,50,2,0xfffaf0); R(337,y+2,50,1,0x9a9080); R(341,y+3,42,3,0x4a4448); } R(376,18,8,78,0x000000,0.15); R(350,12,24,6,0xe8e0d0); tri(0xd0c8b8,360,12,364,12,362,-6); R(361,0,2,2,0xff3030);
    // donut stand with a colossal donut on the roof
    R(424,74,64,22,0xf4efe4); R(420,70,72,5,0xc83030); R(430,79,24,11,0x9ad0e0); R(464,79,10,17,0x5a4a40);
    R(448,64,3,8,0x555555); R(462,64,3,8,0x555555);
    g.lineStyle(15,0xa86a30,1); g.strokeCircle(456,40,20); g.lineStyle(10,0xc88848,1); g.strokeCircle(456,39,20); g.lineStyle(2,0xe0a868,1); g.strokeCircle(456,38,22);
    // pier: water, pilings, ferris wheel, coaster
    R(536,84,136,12,0x2a5a8a); for (let i=0;i<34;i++) R(537+Math.floor(sr()*130),85+Math.floor(sr()*10),4,1,sr()<0.5?0x5a90c0:0xd08040);
    R(536,76,136,4,0x9a7a50); for (let x=540;x<670;x+=12) R(x,80,3,14,0x5a4028);
    g.lineStyle(2,0xf0f0f0,1); g.lineBetween(574,42,560,76); g.lineBetween(574,42,588,76);
    g.lineStyle(1,0xffe080,1); for (let i=0;i<6;i++){ const a=i*Math.PI/6, c=Math.cos(a)*31, d=Math.sin(a)*31; g.lineBetween(574-c,42-d,574+c,42+d); }
    g.lineStyle(3,0xe04040,1); g.strokeCircle(574,42,31); g.lineStyle(1,0xffe080,1); g.strokeCircle(574,42,22); R(572,40,4,4,0xffffff);
    for (let i=0;i<12;i++){ const a=i*Math.PI/6; R(Math.round(574+Math.cos(a)*31)-2,Math.round(42+Math.sin(a)*31),5,5,[0xffe14a,0x40c0ff,0xff70b0,0x60e060][i%4]); }
    const co=x=>58-14*Math.sin((x-612)/56*Math.PI*3+0.6); for (let x=612;x<668;x+=7) R(x,Math.round(co(x)),1,76-Math.round(co(x)),0xd8d8d8); for (let x=610;x<670;x++) R(x,Math.round(co(x)),1,3,0xffc020);
    // space-age airport restaurant: saucer slung under crossed arches
    g.lineStyle(7,0xf0ece4,1); g.beginPath(); g.arc(765,98,54,Math.PI,0,false); g.strokePath();
    g.lineStyle(5,0xd0c8bc,1); g.beginPath(); g.arc(765,130,92,Math.PI*1.13,Math.PI*1.87,false); g.strokePath();
    R(759,56,12,40,0xb8b0a4); g.fillStyle(0xf8f4ec,1); g.fillEllipse(765,62,64,14); R(737,56,56,5,0x40c8e0); for (let x=741;x<792;x+=7) R(x,56,1,5,0xf8f4ec); g.fillStyle(0xd8d0c4,1); g.fillEllipse(765,54,54,7);
    // crumpled-steel concert hall
    [[[850,96],[846,52],[872,30],[880,96]],[[868,96],[874,40],[902,18],[900,96]],[[892,96],[896,36],[930,46],[920,96]],[[912,96],[918,56],[944,28],[940,96]]].forEach((q,i)=>{
      g.fillStyle([0xa8acb4,0xd0d4da,0xb4b8c0,0xdce0e6][i],1); g.fillPoints(q.map(([x,y])=>({x,y})),true);
      g.lineStyle(1,0x7a7e88,1); for (let k=1;k<4;k++) g.lineBetween(q[1][0]+(q[2][0]-q[1][0])*k/4,q[1][1]+(q[2][1]-q[1][1])*k/4,q[0][0]+(q[3][0]-q[0][0])*k/4,96);
      g.lineStyle(2,0xffb070,0.8); g.lineBetween(q[1][0],q[1][1],q[2][0],q[2][1]); });
    R(884,80,18,16,0x3a4048);
    // folk-art mosaic spires
    [[974,4,13],[992,22,10],[1008,40,8]].forEach(([x,top,hw])=>{ g.lineStyle(1,0xc89868,1); g.lineBetween(x-hw,96,x,top); g.lineBetween(x+hw,96,x,top); g.lineBetween(x-hw/2,96,x,top); g.lineBetween(x+hw/2,96,x,top);
      for (let y=top+8;y<96;y+=7){ const w=hw*(y-top)/(96-top); R(Math.round(x-w),y,Math.max(2,Math.round(w*2)),1,0xe0b080); R(x,y-3,2,2,[0x40b0d0,0xe05050,0x60c060][Math.floor(y/7)%3]); } });
    [70,150,316,402,510,690,828,954].forEach((px,i)=>palm(g,R,px,96,64+(i%3)*7));
  });
"""+s[j:]
r("    for (let i=0;i<20;i++) R(Math.floor(sr()*250), 2+Math.floor(sr()*20), 2, 1, 0x6a6a6a);","""    for (let x=16;x<256;x+=64){ R(x-9,5,18,14,0x4a4044); const st=[]; for (let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, d=k%2?3:7; st.push({x:x+Math.cos(a)*d*1.1,y:12.5+Math.sin(a)*d*0.9}); } g.fillStyle(0xf08a9a,1); g.fillPoints(st,true); }   // walk of fame
    for (let i=0;i<20;i++) R(Math.floor(sr()*250), 2+Math.floor(sr()*20), 2, 1, 0x6a6a6a);""")
open(p,'w',encoding='utf8').write(s)
