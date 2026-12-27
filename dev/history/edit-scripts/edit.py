p='../../../escape-from-ca.html'; s=open(p,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
# --- input: latch fast taps, Return key
r("""    this.pressed = {}; for (const n in cur) this.pressed[n] = cur[n] && !this.prev[n];
""","""    // JustDown also catches taps that begin and end between two frames
    const jd = {}; for (const n in k) jd[n] = Phaser.Input.Keyboard.JustDown(k[n]);
    const tapped = { left:jd.LEFT||jd.A, right:jd.RIGHT||jd.D, up:jd.UP||jd.W, down:jd.DOWN||jd.S, j:jd.J||jd.Z, k:jd.K||jd.X||jd.SPACE,
      l:jd.L||jd.C, start:jd.ENTER||jd.SPACE, pause:jd.P||jd.ESC, mute:jd.M };
    this.pressed = { enter: jd.ENTER }; for (const n in cur) this.pressed[n] = (cur[n] && !this.prev[n]) || tapped[n];
""")
# --- reused scenes: reset one-shot flags
r("    this.ctl = new Controls(this); new TouchPad(this, true);\n    const g = this.add.graphics();\n    const cols=[0x12062a",
  "    this.started = false;   // scene objects are reused, so one-shot flags must be reset on every visit\n    this.ctl = new Controls(this); new TouchPad(this, true);\n    const g = this.add.graphics();\n    const cols=[0x12062a")
r("init(d){ this.to = d.stage ?? 0; }","init(d){ this.to = d.stage ?? 0; this.gone = false; this.ready = false; }")
r("    this.ready=false; this.cameras.main.fadeIn(400);\n    Music.stop();","    this.input.on('pointerdown', ()=>this.go());\n    this.cameras.main.fadeIn(400);\n    Music.stop();")
r("if (this.ready && (this.ctl.pressed.start||this.ctl.pressed.j)) this.go();","if (this.ctl.pressed.start || (this.ready && this.ctl.pressed.j)) this.go();")
r("this.from=d.from||'Stage'; this.stage=d.stage||0; }","this.from=d.from||'Stage'; this.stage=d.stage||0; this.done=false; }")
r("""  update(){ this.ctl.update(); if (!this.done && (this.ctl.pressed.start||this.ctl.pressed.j)){ this.done=true; AudioFX.coin(); GAME.lives=START_LIVES; GAME.continues++; GAME.score=0;
    this.scene.start(this.from,{stage:this.stage}); } }""","""  update(){ this.ctl.update(); if (this.ctl.pressed.start||this.ctl.pressed.j) this.cont(); }
  cont(){ if (this.done) return; this.done=true; AudioFX.coin(); GAME.lives=START_LIVES; GAME.continues++; GAME.score=0;
    this.scene.start(this.from,{stage:this.stage}); }""")
r("    AudioFX.die();\n    this.timer=","    AudioFX.die(); this.input.on('pointerdown', ()=>this.cont());\n    this.timer=")
r("  constructor(){ super('Victory'); }\n  create(){\n","  constructor(){ super('Victory'); }\n  create(){\n    this.canExit=false; this.input.on('pointerdown', ()=>{ if (this.canExit) this.scene.start('Title'); });\n")
r("'PRESS START',T(34","'PRESS RETURN TO START',T(34"); r("'PRESS START',T(18","'PRESS RETURN',T(18"); r("'PRESS START',T(24","'PRESS RETURN',T(24")
r("'PRESS START  (CONTINUE FEE","'PRESS RETURN  (CONTINUE FEE")
r("(ENTER TO CONFIRM)","(RETURN TO CONFIRM)")
r("P PAUSE   M MUTE","RETURN/P PAUSE   M MUTE"); r("'P TO RESUME","'RETURN OR P TO RESUME")
r("    if (this.ctl.pressed.pause) this.togglePause();","    // short grace period so the Return that started the stage can't also pause it\n    if (this.ctl.pressed.pause || (this.ctl.pressed.enter && (this.paused || time-this.bornAt>700))) this.togglePause();")
r("    this.time.paused=false; this.cameras.main.scrollX=0;","    this.time.paused=false; this.cameras.main.scrollX=0; this.bornAt=this.game.loop.time;\n    this.waymoDone=false; this.waymoT=0;")
# --- scooter friendly fire
r("special:'charge', chargeLine:'DISRUPT!',","special:'charge', chargeLine:'DISRUPT!', allyDmg:12,")
r("e.ph=1; e.t=0; e.hit=false; AudioFX.dash(); } }","e.ph=1; e.t=0; e.hit=false; e.ran=new Set(); AudioFX.dash(); } }")
r("        if (e.t>900) s.endSpecial(e); } } },\n  ringlight","""        if (e.def.allyDmg) for (const o of s.enemies)   // scooters run over their own side too
          if (o!==e && o.entered && !e.ran.has(o) && s.canRunOver(o) && Math.abs(o.x-e.x)<40 && Math.abs(o.y-e.y)<20){ e.ran.add(o); s.hitEnemy(o,e.def.allyDmg,e.face,true,true,true); }
        if (e.t>900) s.endSpecial(e); } } },
  ringlight""")
r("  hitEnemy(e,dmg,dir,kd,heavy){","  canRunOver(e){ return e.alive && e.inv<=0 && !['down','dead'].includes(e.state) && !(e.state==='special' && e.sp==='wait'); }\n  // env = damage not dealt by the player (scooter, Waymo): no per-hit points, KOs still score\n  hitEnemy(e,dmg,dir,kd,heavy,env=false){")
r("GAME.score+=dmg*10; this.showEnemyBar(e);","if (!env) GAME.score+=dmg*10; this.showEnemyBar(e);")
# --- Waymo
r("// Enemy roster\n","""// One Waymo per level, for stages with a "waymo" entry. wave = wave index it arrives in, delay = ms into that wave,
// dir = 1 drives right, -1 drives left.
const WAYMO = { speed:10, dmg:25, enemyDmg:40, warnMs:1500 };

// Enemy roster
""")
r("key:'sf', name:'SAN FRANCISCO', length:4400,","key:'sf', name:'SAN FRANCISCO', length:4400, waymo:{wave:2, delay:5000, dir:-1},")
r("key:'la', name:'LOS ANGELES', length:4600,","key:'la', name:'LOS ANGELES', length:4600, waymo:{wave:2, delay:5000, dir:1},")
r("  // items\n  tex(sc,'i_toast'","""  tex(sc,'waymo',60,27,(g,R)=>{ R(1,12,58,10,0xf4f6f8); R(10,5,36,8,0xf4f6f8); g.fillStyle(0xf4f6f8,1); g.fillTriangle(46,5,46,12,53,12); g.fillTriangle(10,5,10,12,5,12);
    R(13,7,13,5,0x23303c); R(28,7,16,5,0x23303c); R(1,20,58,2,0xb8c0c8); R(27,12,1,8,0xc8d0d6);
    R(25,3,12,2,0x30363c); R(28,0,6,3,0x1c2126); R(29,1,4,1,0x40c8f0); R(53,10,4,3,0x30363c); R(2,10,3,3,0x30363c);
    R(57,14,3,3,0xfff2a0); R(0,14,2,3,0xff3030);
    [13,46].forEach(x=>{ g.fillStyle(0x15181b,1); g.fillCircle(x,22,5); g.fillStyle(0x9aa4ac,1); g.fillCircle(x,22,2); }); });
  // items
  tex(sc,'i_toast'""")
r("    if (this.cfg.finalBoss && this.waveIdx>=waves.length","""    const wm=this.cfg.waymo;
    if (wm && !this.waymoDone && !this.cleared && (this.waveIdx>wm.wave || (this.locked && this.waveIdx===wm.wave))){
      this.waymoT+=dms; if (this.waymoT>=wm.delay){ this.waymoDone=true; this.spawnWaymo(wm.dir); }
    }
    if (this.cfg.finalBoss && this.waveIdx>=waves.length""")
r("  groundWave(x,dir){","""  spawnWaymo(dir){
    const y=clamp(this.player.y,LANE_TOP+16,LANE_BOT-6);   // it picks the player's lane, then commits to it
    const warn=ui(this.add.rectangle(480,y-6,W,34,0xff3030,0.35).setDepth(6));
    const wt=ui(this.add.text(dir>0?20:W-20,y-60,dir>0?'WAYMO >>>':'<<< WAYMO',T(24,'#ff5050')).setOrigin(dir>0?0:1,0.5).setDepth(2600));
    const img=this.add.image(0,y,'waymo').setOrigin(0.5,1).setScale(4).setFlipX(dir<0).setDepth(100+y).setVisible(false);
    const lab=this.add.text(0,y-40,'WAYMO',T(15,'#1a8fb8',{stroke:'#f4f6f8',strokeThickness:2})).setOrigin(0.5).setDepth(100.5+y).setVisible(false);
    const sh=this.add.image(0,y,'shadow').setAlpha(0.35).setScale(10,2.5).setDepth(5).setVisible(false);
    const hit=new Set(); AudioFX.horn();
    const h={x:0,y,z:0,t:0,go:false,waymo:true,
      update:(dt,dms)=>{ h.t+=dms;
        if (!h.go){ const on=Math.floor(h.t/160)%2===0; warn.setVisible(on); wt.setVisible(on);
          if (h.t<WAYMO.warnMs) return;
          h.go=true; warn.setVisible(false); wt.setVisible(false); h.x = dir>0 ? this.camX-140 : this.camX+W+140; [img,lab,sh].forEach(o=>o.setVisible(true)); AudioFX.horn(); AudioFX.dash(); }
        h.x+=dir*WAYMO.speed*dt; img.setPosition(h.x,y-(Math.floor(h.t/80)%2)); lab.x=h.x-dir*4; sh.x=h.x;
        const near=o=>!hit.has(o) && Math.abs(o.x-h.x)<112 && Math.abs(o.y-y)<28;
        for (const e of this.enemies) if (near(e) && this.canRunOver(e)){ hit.add(e); this.hitEnemy(e,WAYMO.enemyDmg,dir,true,true,true); }
        for (const pr of this.props) if (pr.alive && near(pr)){ hit.add(pr); pr.hp=1; this.hitProp(pr); }
        const p=this.player; if (near(p) && p.z<45 && this.hitPlayer(null,WAYMO.dmg,{kd:true,dir})) hit.add(p);
        if (dir>0 ? h.x>this.camX+W+160 : h.x<this.camX-160) h.dead=true; },
      cleanup:()=>[warn,wt,img,lab,sh].forEach(o=>o.destroy())};
    this.hazards.push(h); return h;
  }
  groundWave(x,dir){""")
r("  rumble(){","  horn(){ [0,0.22].forEach(d=>{ this.tone(415,0.16,'square',0.14,null,d); this.tone(523,0.16,'square',0.14,null,d); }); },\n  rumble(){")
open(p,'w',encoding='utf-8').write(s)
