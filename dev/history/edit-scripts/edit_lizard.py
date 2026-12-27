p='../../../escape-from-ca.html'
s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
import re
# ---- data
r("""signs:[ {x:1500,y:102,f:0.12,text:"HOLLY-WOULDN'T",color:'#f4efe0',size:30,nobg:true},
            // landmarks""","""signs:[ // landmarks (the HOLLY-WON'T sign is part of the la_far texture)""")
for boss,pk in (('showrunner','sugar'),('vc','appidea')):
    a="boss:'%s', enemies:["%boss
    r(a,"boss:'%s', pickup:'%s', enemies:["%(boss,pk))
for boss,mul,side,line in (('zonie','0.6','right',"I'M ESCAPING CA TOO! PARKING COST MORE THAN THE HOTEL!"),('showrunner','0.6','left',"I'M ESCAPING CA TOO! WE SHOOT EVERYTHING IN GEORGIA NOW!"),
                  ('vc','0.6','right',"I'M ESCAPING CA TOO! IT'S AN EXIT STRATEGY!"),('supervisor','0.5','left',"I'M ESCAPING CA TOO! EVEN I COULDN'T GET AN APPOINTMENT!")):
    s,n=re.subn(r"(boss:'%s', hpMul:%s, enemies:\[\],(?: moves:\[[^\]]*\],)?) quote:'(?:[^'\\]|\\.)*',"%(boss,mul), lambda m:m.group(1)+' from:\'%s\', line:"%s",'%(side,line), s); assert n==1,boss
r("quote/quips/moves replace the boss's usual ones; from:'left' + talk = ambush.","quips/moves replace the boss's usual ones; from = side he walks in from;\n  // line = what he says walking in (no title card); talk = STORY scene first.")
r("moves:['taxbills','audit','fullstop','taxbills'], quips:","moves:['taxbills','audit','fullstop','taxbills'], lizardAt:0.5, lizardMoves:['tongue','tail','taxbills','tongue','audit','tail'], quips:")
r("moves:['podium','teleprompter','teleprompter'], quote:","moves:['podium','teleprompter','teleprompter'], summon:{type:'winemom', line:'FRENCH LAUNDRY, ASSEMBLE!', max:3}, quote:")
r("const GOV_PHASE_MOVES = { 2:['tongue','tail','tongue','pivot'], 3:['bubbles','tongue','tail','bubbles'] };",
"""// Rail station fight: he stays human. 2 = wine moms arrive, 3 = the viaduct collapses. (The lizard comes out at the border: taxman.lizardAt)
const GOV_PHASE_MOVES = { 2:['summon','podium','teleprompter','pivot'], 3:['bubbles','teleprompter','summon','pivot','bubbles'] };
// Falls in once when the boss drops to "at" of his health; touching it gives back "heal" of his full health. Hank can smash it first.
const BOSS_PICKUP = { at:0.5, heal:0.5, hits:3, rush:1.7,
  sugar:   {tex:'i_sugar', label:'BOOGER SUGAR', want:'MY BOOGER SUGAR!!', got:"I'VE GOT NINE SEASONS OF IDEAS!!", bits:[0xffffff,0xe8f0ff,0xd0d8e8]},
  appidea: {tex:'i_appidea', label:'NEW APP IDEA', want:'NEW APP IDEA!!', got:"IT'S UBER, BUT FOR WALKING!!", bits:[0x40c0ff,0xffe14a,0x202028]} };""")
# ---- textures
r("  tex(sc,'i_receipt'","""  tex(sc,'i_sugar',22,13,(g,R)=>{ for (let y=0;y<12;y++){ const w=Math.max(2,Math.round(y*1.7)); R(11-Math.ceil(w/2),y,w,1,0xffffff); R(11+Math.floor(w/2)-Math.ceil(w/4),y,Math.ceil(w/4),1,0xc8d0e0); } R(0,12,22,1,0xe8eef8); R(8,7,1,1,0xd8e0ee); R(6,10,2,1,0xd8e0ee); });
  tex(sc,'i_appidea',12,20,(g,R)=>{ R(1,0,10,20,0x18181e); R(0,1,12,18,0x18181e); R(1,2,10,15,0x2a7ae0); R(1,2,10,2,0x9ad0ff); g.fillStyle(0xffe14a,1); g.fillCircle(6,8,3); R(5,11,2,2,0xffffff); [2,5,8].forEach((x,i)=>R(x,14,2,2,[0xff5a5a,0x50e080,0xffffff][i])); R(5,18,2,1,0x8a8a94); });
  tex(sc,'i_receipt'""")
# ---- hillside sign
r("""      g.fillStyle(0xffd23a,1); g.fillTriangle(x-3,y+2,x+3,y+2,x,y-6);
    }
  });
  tex(sc,'la_mid'""","""      g.fillStyle(0xffd23a,1); g.fillTriangle(x-3,y+2,x+3,y+2,x,y-6);
    }
    // the hill with the big white letters: brushy slope, wobbly baseline, scaffold legs
    const hill=(c,d)=>{ g.fillStyle(c,1); g.fillPoints([[222,120],[232,62],[244,42],[256,27],[272,17],[290,11],[308,7],[326,10],[346,17],[362,28],[376,44],[388,64],[398,120]].map(([x,y])=>({x,y:y+d})),true); };
    hill(0x7a4020,0); hill(0x5c2e18,3);
    for (let i=0;i<90;i++){ const x=246+sr()*130, y=20+Math.abs(x-308)*0.35+sr()*60; R(x,y,2+sr()*4,1+sr()*2,sr()<0.5?0x44200f:0x7a4422); }
    const GL={H:[7,[0,0,2,10],[5,0,2,10],[2,4,3,2]],O:[7,[0,1,2,8],[5,1,2,8],[1,0,5,2],[1,8,5,2]],L:[6,[0,0,2,10],[0,8,6,2]],Y:[6,[0,0,2,4],[4,0,2,4],[1,3,4,2],[2,4,2,6]],'-':[4,[0,4,4,2]],
      W:[10,[0,0,2,9],[8,0,2,9],[4,3,2,6],[1,8,4,2],[5,8,4,2]],N:[7,[0,0,2,10],[5,0,2,10],[2,2,1,3],[3,4,1,3],[4,6,1,3]],"'":[2,[0,0,2,4]],T:[8,[0,0,8,2],[3,0,2,10]]};
    let lx=263; [..."HOLLY-WON'T"].forEach((ch,i)=>{ const [w,...rs]=GL[ch], ly=26+[2,0,1,0,1,0,1,0,1,0,2][i];
      if (!"-'".includes(ch)){ R(lx+1,ly+10,1,4,0x2a140c); R(lx+w-2,ly+10,1,4,0x2a140c); }
      rs.forEach(([x,y,a,b])=>R(lx+x+1,ly+y+1,a,b,0x2a140c)); rs.forEach(([x,y,a,b])=>R(lx+x,ly+y,a,b,0xfff8e8)); lx+=w+2; });
  });
  tex(sc,'la_mid'""")
# ---- specials
r("e.phase>=2?'SSSSPRINT!'","e.ck==='lizard'?'SSSSPRINT!'")
r("s.say(e,'AUDIT!!','#ffd84a')","s.say(e,e.ck==='lizard'?'AUDITSSSS!!':'AUDIT!!','#ffd84a')")
r("summon: { can:(s)=>s.aliveCount()<4,","summon: { can:(s,e)=>s.aliveCount()<(e.def.summon.max||4),")
r("s.spawnEnemy(e.def.summon.type,-1); s.spawnEnemy(e.def.summon.type,1); AudioFX.select(); }","s.summonPair(e); }")
r("s.podium && s.podium.visible && e.phase===1,","!!s.podium,")
# ---- stage scene
r("    this.buildBackground();\n    this.buildWorld();\n","    this.buildBackground();\n    this.buildWorld();\n    this.tongueG=this.add.graphics();\n")
r("    this.tongueG=this.add.graphics();\n    this.cracks","    this.cracks")
r("    this.updateItems();\n    this.stageLogic(dt,dms);","    this.updateItems();\n    if (!this.enemies.some(e=>e.state==='special'&&e.sp==='tongue')) this.tongueG.clear();\n    this.stageLogic(dt,dms);")
r("    if (!(gv.state==='special' && gv.sp==='tongue')) this.tongueG.clear();\n","")
r("""this.startCut(this.pendingCut); return; }
""","""this.startCut(this.pendingCut); return; }
    const bs=this.bossEnt;
    if (bs && bs.alive){
      const pk=this.locked && waves[this.waveIdx].pickup;
      if (pk && !bs.gotDrop && bs.hp<=bs.maxHp*BOSS_PICKUP.at){ bs.gotDrop=true; this.dropPickup(BOSS_PICKUP[pk],bs); }
      if (bs.def.lizardAt && bs.ck!=='lizard' && bs.hp<=bs.maxHp*bs.def.lizardAt && !['down','dead','getup','special'].includes(bs.state)){
        this.releaseGrab(); bs.state='special'; bs.sp='transform'; bs.t=0; bs.ph=0; bs.shield=true; bs.tellT=1600; bs.tellColor=0x80ff80;
        this.banner('',"HE'S SHEDDING THE SUIT!!",2000); AudioFX.roar(); }
    }
""")
r("""      if (w.talk){ this.pendingCut=w; return; }
""","""      if (w.talk){ this.pendingCut=w; return; }
      if (w.line){   // no title card: he just walks in, already fighting
        this.time.delayedCall(400,()=>{ const b=this.spawnBoss(w,w.from==='left'?-1:1); this.bossEnt=b; this.pendingBoss=false; this.say(b,w.line,'#fff'); Music.play(5); });
        return; }
""")
r("b.hp=b.maxHp=Math.round(b.def.hp*(w.hpMul||1)); return b;","b.hp=b.maxHp=Math.round(b.def.hp*(w.hpMul||1));\n    if (b.def.lizardAt) b.minHp=Math.floor(b.maxHp*b.def.lizardAt);   // can't be beaten before he changes\n    return b;")
r("for (const k of ['quote','quips','moves'])","for (const k of ['quips','moves'])")
r("""  // ---------- in-stage cutscene""","""  summonPair(e){   // the viaduct has no right-hand side to walk in from, so there both come from the left
    const t=e.def.summon.type;
    if (this.isBoss){ this.spawnEnemy(t,-1,{y:LANE_TOP+30}); this.spawnEnemy(t,-1,{x:-140,y:LANE_BOT-30}); }
    else { this.spawnEnemy(t,-1); this.spawnEnemy(t,1); }
    AudioFX.select();
  }
  dropPickup(P,b){
    const B=BOSS_PICKUP, x=clamp(b.x+(b.x<this.camX+W/2?1:-1)*320,this.camX+60,this.camX+W-60), y=rnd(LANE_TOP+25,LANE_BOT-25);
    const sh=this.add.image(x,y,'shadow').setAlpha(0.35).setScale(2).setDepth(6), im=this.add.image(x,-60,P.tex).setOrigin(0.5,1).setScale(3).setDepth(100+y);
    const lb=this.add.text(x,y-im.displayHeight-8,P.label,T(14,'#9ff7ff')).setOrigin(0.5,1).setDepth(2000).setVisible(false);
    const h={x,y,z:0,t:0,hp:B.hits,punchable:true,pickup:true,
      update:(dt,dms)=>{ h.t+=dms; const f=Math.min(1,h.t/900); im.y=-60+(y+60)*f*f;
        if (f<1) return;
        if (!h.down){ h.down=true; lb.setVisible(true); AudioFX.thud(); this.dust(x,y,6); this.say(b,P.want,'#ffd84a'); }
        if (b.alive && !['down','dead','getup'].includes(b.state) && Math.abs(b.x-x)<40 && Math.abs(b.y-y)<22){
          h.dead=true; b.hp=Math.min(b.maxHp,b.hp+b.maxHp*B.heal); b.flashT=200; this.splash(x,y-20,P.bits); AudioFX.roar();
          this.say(b,P.got,'#ffd84a'); this.popup(b.x,b.y-215,'+'+Math.round(B.heal*100)+'% HEALTH','#ff6060'); } },
      onPunch:()=>{ if (!h.down || h.dead) return; this.spark(x,y-20); AudioFX.hit(); this.splash(x,y-20,P.bits);
        if (--h.hp<=0){ h.dead=true; GAME.score+=1000; this.popup(x,y-60,'DENIED! +1000','#9fff9f'); } },
      cleanup:()=>{ sh.destroy(); im.destroy(); lb.destroy(); }};
    b.seek=h; this.hazards.push(h); return h;
  }
  shedSuit(e){
    e.ck='lizard'; e.pose=''; e.setPose('special'); e.scale=4.1; e.spr.setScale(4.1); this.cameras.main.flash(300,120,255,120);
    for (let i=0;i<14;i++){ const r=this.add.rectangle(e.x,e.y-120,rnd(6,14),rnd(6,14),pick([0x34447a,0xc81e1e,0xffffff])).setDepth(2400);
      this.tweens.add({targets:r,x:e.x+rnd(-200,200),y:e.y-rnd(-20,260),angle:rnd(-360,360),alpha:0,duration:900,onComplete:()=>r.destroy()}); }
    this.say(e,'"I WAS ALWAYS LIKE THIS."','#9f6');
  }
  transformUpdate(e,dt,dms){   // border stage: out of the suit
    e.setPose(e.ph===0?'hurt':'special'); e.shakeT=60;
    if (e.ph===0 && e.t>900){ e.ph=1; this.shedSuit(e); e.name='GOVERNOR SLICK: TRUE FORM'; }
    if (e.t>1700){ e.shield=false; e.minHp=undefined; e.moves=e.def.lizardMoves; e.speedMul=1.25; e.windMul=0.85; e.moveCd=600; this.endSpecial(e); }
  }
  // ---------- in-stage cutscene""")
r("    this.bossCard(b.def); Music.play(5); AudioFX.roar();\n  }\n  stageClear","    Music.play(5); AudioFX.roar();\n  }\n  stageClear")
r("b.waitMs=2300; b.t=0;","b.waitMs=700; b.t=0;")
r("""        let tx, ty;
        if (d.range""","""        let tx, ty; const seek=e.seek && !e.seek.dead && e.seek.down ? e.seek : null;   // boss runs for his pickup
        if (seek){ tx=seek.x; ty=seek.y; if (Math.abs(tx-e.x)>8) e.face=tx>e.x?1:-1; }
        else if (d.range""")
r("const sp=d.speed*(e.speedMul||1);","const sp=d.speed*(e.speedMul||1)*(seek?BOSS_PICKUP.rush:1);")
r("        e.walkAnim(dms,moving);\n        if (d.quips","        e.walkAnim(dms,moving); if (seek) break;\n        if (d.quips")
r("    if (this.isBoss) e.x=clamp(e.x,40,870);\n","    if (this.isBoss){ if (e.x>=40) e.entered=true; e.x=clamp(e.x,e.entered?40:-160,870); }\n")
# ---- boss scene
i=s.index("      if (e.nextPhase===2){\n"); j=s.index("      } else {\n        this.collapse=true",i)
s=s[:i]+"""      if (e.nextPhase===2){ this.say(e,e.def.summon.line,'#ffe14a'); this.summonPair(e);
"""+s[j:]
r("n===2?0x80ff80:0xff4040","n===2?0xffe14a:0xff4040")
r("n===2 ? \"HE'S SHEDDING THE SUIT!!\"","n===2 ? \"HE'S CALLING HIS DINNER PARTY!!\"")
r("AudioFX.roar(); this.cleared=true;\n","AudioFX.roar(); this.cleared=true;\n    for (const o of this.enemies) if (o!==e && o.alive){ o.hp=0; o.alive=false; this.knockDown(o,o.x>e.x?1:-1,1); o.state='dead'; GAME.score+=o.def.score; }\n")
open(p,'w',encoding='utf8').write(s)
