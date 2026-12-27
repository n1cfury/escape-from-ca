import re
p='../../../escape-from-ca.html'
s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
# --- Zonie + tourists
r("moves:['golfswing','teeoff','divot','golfswing'],","moves:['golfswing','teeoff','divot','golfswing','summon'], summon:{type:'ipabro', line:\"WHERE'S THAT MICROBREW?!\", max:3},")
r("throwLine:'WHICH WAY IS THE ZOO?!',","throwLine:['WHICH WAY IS THE ZOO?!','WHICH WAY IS OLD TOWN?!','WHERE IS THE NEAREST TROLLEY STATION?!'],")
r("'IS THIS LA?','WHERE DO WE","'HOW DO I GET TO OLD TOWN?','WHERE IS THE NEAREST TROLLEY STATION?','IS THIS LA?','WHERE DO WE")
r("'HOW DO I GET TO THE BEACH?','WHY IS","'HOW DO I GET TO THE BEACH?','DOES THE TROLLEY GO TO OLD TOWN?','WHY IS")
r("'IS THAT A REAL SEAL?']","'IS THAT A REAL SEAL?','IS THIS OLD TOWN? IT LOOKS NEW!']")
r("if (e.def.throwLine) s.say(e,e.def.throwLine,'#fff');","if (e.def.throwLine) s.say(e,pick([].concat(e.def.throwLine)),'#fff');")
# --- zombies
r("'shutterbug<','sunburn','tourist','sunburn<']}","'shutterbug<','sunburn','tourist','sunburn<','zombie']}")
r("'ipabro<','sunburn','shutterbug']}","'ipabro<','sunburn','zombie','shutterbug']}")
r("{x:4240,y:470,type:'cooler',drop:'caliburrito'}]","{x:4240,y:470,type:'cooler',drop:'caliburrito'},{x:2050,y:430,type:'trash',drop:'narcan'}]")
r("'steve','gang2<','influencer','gang']}","'steve','gang2<','influencer','gang','zombie']}")
r("'gang2','gang<','steve']}","'gang2','gang<','zombie','steve']}")
r("{x:4440,y:470,type:'crate',drop:'caliburrito'}]","{x:4440,y:470,type:'crate',drop:'caliburrito'},{x:1880,y:470,type:'trash',drop:'narcan'}]")
i=s.index("{x:-350,y:200,f:0.4,text:'CANAL"); i=s.rindex("  { key:",0,i); j=s.index("song:",i)
s=s[:j]+"car:'uninsured', waymos:[ {wave:2, delay:5000, dir:-1} ], extraZombies:[1,4],   // that many more zombies, picked at random every visit\n    "+s[j:]
r("mapLabel:'HSR \"STATION\"', song:4,","mapLabel:'HSR \"STATION\"', car:'uninsured', waymos:[ {wave:2, delay:5000, dir:1} ], song:4,")
r("    this.waymos=(this.cfg.waymos||[])","""    this.zAdd=[]; if (this.cfg.extraZombies){ const [a,b]=this.cfg.extraZombies, last=this.cfg.waves.length-1;   // spread over the waves before the boss
      for (let n=Phaser.Math.Between(a,b);n>0;n--){ const w=Phaser.Math.Between(0,last-1); this.zAdd[w]=(this.zAdd[w]||0)+1; } }
    this.waymos=(this.cfg.waymos||[])""")
r("    this.spawnT=200;\n    if (w.boss){","    for (let n=this.zAdd[this.waveIdx]||0;n>0;n--) this.queue.splice(Phaser.Math.Between(1,this.queue.length),0,{type:'zombie',side:Math.random()<0.5?-1:1});\n    this.spawnT=200;\n    if (w.boss){")
# --- cars
r("const WAYMO = {","""// A stage's "car" picks what drives through (default waymo); the rules are the same for both.
const CARS = {
  waymo:     {tex:'waymo', label:'WAAY-MO', color:'#1a8fb8', edge:'#f4f6f8'},
  uninsured: {tex:'uninsured', label:'UNINSURED DRIVER', color:'#ffffff', edge:'#3a1a10', smoke:true, hitLine:'I LEFT MY CARD AT HOME!'},
};
const WAYMO = {""")
r("  tex(sc,'waymo',60,27","""  tex(sc,'uninsured',60,27,(g,R)=>{ const B=0x9a7a4a; R(1,12,58,10,B); R(12,4,30,9,B); g.fillStyle(B,1); g.fillTriangle(42,4,42,12,51,12); g.fillTriangle(12,4,12,12,6,12);
    R(14,6,11,6,0x4a5a64); R(28,6,12,6,0x4a5a64); g.fillStyle(0x4a5a64,1); g.fillTriangle(41,6,41,12,48,12); R(15,8,9,1,0xc8c8c8); R(18,6,1,6,0xc8c8c8);   // taped window
    R(27,12,14,10,0x5a7a9a); R(27,12,1,10,0x3a2a1a); R(41,12,1,10,0x3a2a1a); R(37,15,3,1,0x222222);   // door off another car
    [[3,18,6,3],[20,19,5,3],[46,13,5,2],[8,13,3,2],[52,18,4,3]].forEach(q=>R(...q,0x8a3a1a)); R(44,16,4,3,0x6a5230);
    R(56,13,3,3,0xfff0a0); R(1,13,2,3,0xd02020); R(0,20,8,2,0x777777); R(53,21,7,2,0x777777); R(-1,23,4,1,0x555555);
    [[14,0x9a9a9a],[47,0x2a2a2a]].forEach(([x,c])=>{ g.fillStyle(0x151515,1); g.fillCircle(x,21,6); g.fillStyle(c,1); g.fillCircle(x,21,3); }); });
  tex(sc,'waymo',60,27""")
r("spawnWaymo(dir){\n","spawnWaymo(dir){\n    const C=CARS[this.cfg.car||'waymo'];\n")
r("dir>0?'WAAY-MO >>>':'<<< WAAY-MO'","dir>0?C.label+' >>>':'<<< '+C.label")
r("this.add.image(0,y,'waymo')","this.add.image(0,y,C.tex)")
r("this.add.text(0,y-40,'WAAY-MO',T(15,'#1a8fb8',{stroke:'#f4f6f8',strokeThickness:2}))","this.add.text(0,y-40,C.label,T(15,C.color,{stroke:C.edge,strokeThickness:C.smoke?4:2}))")
r("lab.x=h.x-dir*4; sh.x=h.x;","lab.x=h.x-dir*4; sh.x=h.x;\n        if (C.smoke && (h.puff=(h.puff||0)+dms)>70){ h.puff=0; this.dust(h.x-dir*125,y-8,2); }")
r("this.hitPlayer(null,WAYMO.dmg,{kd:true,dir})) hit.add(p);","this.hitPlayer(null,WAYMO.dmg,{kd:true,dir})){ hit.add(p); if (C.hitLine) this.popup(clamp(h.x,this.camX+120,this.camX+W-120),y-150,C.hitLine,'#ffd84a'); }")
# --- Nevada: one more screen in front
i=s.index("  { key:'nv',"); j=s.index("\n];\nconst NV_POS",i); b=s[i:j]
head,rest=b.split("    signs:[",1)
rest=re.sub(r"\{x:(-?\d+)",lambda m:"{x:%d"%(int(m[1])+960),rest)
rest=re.sub(r"\{at:(\d+)",lambda m:"{at:%d"%(int(m[1])+960),rest)
assert "length:4400" in head
head=head.replace("length:4400","length:5360").replace("song:1,","car:'uninsured', waymos:[ {wave:0, delay:9000, dir:1} ], song:1,")
rest="{x:205,y:176,f:0.4,text:'REST AREA: CLOSED\\nFOR YOUR COMFORT',bg:'#1a3a7a',color:'#fff'},\n            "+rest
rest=rest.replace("decor:[","decor:[{x:420,type:'cone'},{x:640,type:'car'},{x:980,type:'barrier'},",1)
rest=rest.replace("props:[","props:[{x:470,y:400,type:'barrel',drop:'narcan'},{x:760,y:470,type:'crate',drop:'taco'},{x:1060,y:410,type:'crate',drop:'burrito'},\n           ",1)
a="    waves:[ {at:1220,  boss:'zonie'"; assert a in rest
rest=rest.replace(a,"""    // first screen: one of every regular enemy (never more than 6 at once), then the bosses
    waves:[ {at:260,  enemies:['tourist','techbro','lobbyist','goblin','influencer','gang','clerk','sunburn','zombie','consultant','ipabro','rager','shutterbug','steve','gang2','winemom','extra']},
            {at:1220, boss:'zonie'""")
s=s[:i]+head+"    signs:["+rest+s[j:]
r("// Boss gauntlet: every earlier boss,","// Everybody is leaving: one of each regular enemy, then every earlier boss,")
r("tex(sc,'nv_mid',1024,110,(g,R)=>{   // desert roadside (ground at y=96)\n    R(0,80,1024,16,0xd0a070); for (let i=0;i<220;i++) R(Math.floor(sr()*1020)","tex(sc,'nv_mid',1216,110,(g,R)=>{   // desert roadside (ground at y=96)\n    R(0,80,1216,16,0xd0a070); for (let i=0;i<260;i++) R(Math.floor(sr()*1212)")
r("    // agricultural inspection station:","""    // first screen: a taped-off rest area with a picnic shelter
    R(152,62,58,34,0xc8b090); R(148,58,66,5,0x7a4a2a); R(148,58,66,1,0xa87048); [160,190].forEach((x,i)=>{ R(x,72,12,24,i?0x8a4a5a:0x4a5a8a); R(x+4,76,4,4,0xffffff); }); R(177,72,8,10,0x4a3a2a);
    for (let k=0;k<15;k++) R(152+k*4,85-(k%2),4,3,k%2?0x1a1a1a:0xffd400);
    R(100,68,36,3,0x7a4a2a); [103,130].forEach(x=>R(x,71,3,25,0x5a3a20)); R(108,85,20,2,0xa87a4a); R(112,87,2,9,0x7a5a3a); R(122,87,2,9,0x7a5a3a);
    joshua(24,0.8); cactus(62,30);
    g.save(); g.translateCanvas(192,0);   // everything below sits one screen further along
    // agricultural inspection station:""")
r("[935,36],[1010,24]].forEach(q=>cactus(...q));\n","[935,36],[1010,24]].forEach(q=>cactus(...q));\n    g.restore();\n")
open(p,'w',encoding='utf8').write(s)
