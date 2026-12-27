import re
p='../../../escape-from-ca.html'
s=open(p,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
# --- melee conversions
r("special:'throw', proj:'map', throwLine:[","swingLine:[")
r("special:'throw', proj:'briefcase', throwLine:'QUID PRO QUO!'","swingLine:['QUID PRO QUO!']")
r("special:'throw', proj:'invoice', throwLine:'BILLABLE!'","swingLine:['BILLABLE!']")
for k in('map','briefcase','invoice'): s,n=re.subn(r"\n  "+k+r": +\{tex:'p_"+k+r"'[^\n]*","",s); assert n==1,k
for k in('map','briefcase','invoice'): s,n=re.subn(r"\n  tex\(sc,'p_"+k+r"'[^\n]*","",s); assert n==1,k
r("e.state='windup'; e.t=0; e.tellT=d.windup*(e.windMul||1); e.tellColor=null; }","e.state='windup'; e.t=0; e.tellT=d.windup*(e.windMul||1); e.tellColor=null; if (d.swingLine && Math.random()<0.4) this.say(e,pick(d.swingLine),'#fff'); }")
r("acc:['hawaiian','sunhat','camera','socks']}","acc:['hawaiian','sunhat','camera','socks','map']}")
r("acc:['hivis','hardhat']}","acc:['hivis','hardhat','clipboard']}")
r("  if (A.includes('briefcase') && aB==='rest')","""  if (['rest','windup','jab','punch'].includes(aF)){   // things they hit you with
    const sw=aF==='jab'||aF==='punch', x=(sw?31:aF==='rest'?20:5)+bx, y=(sw?11:aF==='rest'?20:1)+by;
    if (A.includes('map')){ R(x,y,10,8,0xf6ecc8); R(x+3,y,1,8,0xc8b888); R(x+6,y,1,8,0xc8b888); R(x,y+5,3,3,0x5ab0e0); R(x+4,y+1,2,3,0x8ac860); R(x+7,y+3,2,1,0xd04030); }
    if (A.includes('clipboard')){ R(x,y,8,10,0x7a5230); R(x+1,y+1,6,8,0xfff27a); R(x+2,y-1,4,2,0xb0b8c0); R(x+2,y+3,4,1,0x666666); R(x+2,y+5,4,1,0x666666); }
    if (A.includes('briefcase') && aF!=='rest'){ R(x,y+1,11,8,0x6a4020); R(x+3,y-1,5,2,0x333333); R(x,y+4,11,1,0x4a2a10); R(x+5,y+3,2,2,0xd4af37); }
  }
  if (A.includes('briefcase') && aB==='rest' && aF==='rest')""")
# --- lobbers
r("range:270, special:'lob'","range:240, special:'lob'",2); r("range:250, special:'lob'","range:240, special:'lob'")
r("  // lobbers keep their distance (\"range\") and throw in an arc","  // lobbers keep their distance (\"range\") and throw in an arc, never farther than LOB.reach")
r("// Lobbed throws: launch angle in degrees, gravity per frame, height of the hand\nconst LOB = { angle:50, gravity:0.3, z:75 };",
"// Lobbed throws: launch angle in degrees, gravity per frame, height of the hand, longest throw (1/3 of the screen),\n// and the damage to any non-boss enemy they hit on the way\nconst LOB = { angle:50, gravity:0.3, z:75, reach:320, allyDmg:12 };")
r("adx>60&&adx<560&&ady<90","adx>60&&adx<=LOB.reach&&ady<90")
r("d=Math.max(50,Math.abs(p.x-x0))","d=clamp(Math.abs(p.x-x0),50,LOB.reach-20)")
r("        if (h.z<=0){ h.dead=true; this.splash(h.x,h.y,P.splash); } },","""        for (const o of this.enemies) if (o!==src && !o.boss && o.entered && this.canRunOver(o) && Math.abs(o.x-h.x)<24 && Math.abs(o.y-h.y)<18 && h.z>o.z-5 && h.z<o.z+o.scale*33){
          h.dead=true; this.splash(h.x,h.y-h.z,P.splash); this.hitEnemy(o,LOB.allyDmg,dir,true,true,true); return; }
        if (h.z<=0){ h.dead=true; this.splash(h.x,h.y,P.splash); } },""")
# --- hair
r("special:'lob', proj:'wine',","special:'lob', proj:'wine', looks:['winemom','winemomBlue','winemomPurple'],")
m=re.search(r"\n  winemom:   \{skin:0xf4d0b0, hair:0xe0b860,([^\n]*)",s); rest=m.group(1)
s=s.replace(m.group(0),"\n  winemom:   {skin:0xf4d0b0, hair:0xffe030,"+rest+"\n  winemomBlue:  {skin:0xf4d0b0, hair:0x2f7cf0,"+rest+"\n  winemomPurple:{skin:0xf4d0b0, hair:0x9a3fd8,"+rest)
r("const ch=d.char||type;","const ch=d.looks?pick(d.looks):d.char||type;")
# --- voters
r("summon:{type:'winemom', line:'FRENCH LAUNDRY, ASSEMBLE!', max:3}","summon:{voters:3, line:'VOTERS, SHIELD ME FROM RECALL!', max:3}")
r("2 = wine moms arrive","2 = his voters arrive")
r("    const t=e.def.summon.type;\n","""    const t=e.def.summon.type, n=e.def.summon.voters;
    if (n){   // any regular enemies, all different, at most one of them a thrower
      const c=[]; for (const k of Phaser.Utils.Array.Shuffle(Object.keys(ENEMIES))) if (c.length<n && !(ENEMIES[k].proj && c.some(o=>ENEMIES[o].proj))) c.push(k);
      c.forEach((k,i)=>this.spawnEnemy(k,-1,{x:-50-i*50,y:LANE_TOP+25+i*(LANE_BOT-LANE_TOP-50)/(n-1)}));
      if (c.includes('zombie')) this.spawnItem('narcan',rnd(150,700),rnd(LANE_TOP+25,LANE_BOT-25));
      AudioFX.select(); return;
    }
""")
# --- supervisor's drivers
r("moves:['tickets','closed','stamp','stamp'], quote:'\"YOU\\'RE","moves:['tickets','closed','stamp','stamp'], drivers:{below:0.5, every:13000, selfDmg:20, line:'NOW SERVING: UNINSURED DRIVER!'}, quote:'\"YOU\\'RE")
r("// Bosses. \"moves\" are special attacks picked at random when off cooldown.","// Bosses. \"moves\" are special attacks picked at random when off cooldown.\n// \"drivers\": under that share of his health, a car comes through a random lane every so many ms; selfDmg is what it does to him.")
r("  updateEnemy(e,dt,dms){\n    const p=this.player, d=e.def; e.t+=dms; e.cd-=dms; e.moveCd-=dms;\n","""  updateEnemy(e,dt,dms){
    const p=this.player, d=e.def; e.t+=dms; e.cd-=dms; e.moveCd-=dms;
    if (d.drivers && e.alive){ const D=d.drivers; e.carT=(e.carT??800)-(e.hp<e.maxHp*D.below||e.carT<D.every?dms:0);
      if (e.hp<e.maxHp*D.below && e.carT<=0 && !this.hazards.some(h=>h.waymo)){ e.carT=D.every; this.say(e,D.line,'#ffd84a');
        this.spawnWaymo(Math.random()<0.5?-1:1,{car:'uninsured',y:rnd(LANE_TOP+16,LANE_BOT-6),bossDmg:D.selfDmg}); } }
""")
r("  spawnWaymo(dir){\n    const C=CARS[this.cfg.car||'waymo'];\n    const y=clamp(this.player.y,","  spawnWaymo(dir,o={}){\n    const C=CARS[o.car||this.cfg.car||'waymo'];\n    const y=clamp(o.y??this.player.y,")
r("// it picks the player's lane, then commits to it","// it picks the player's lane (unless told which), then commits to it")
r("hit.add(e); this.hitEnemy(e,WAYMO.enemyDmg,dir,true,true,true); }","hit.add(e); if (e.closed && o.bossDmg) this.openWindow(e);   // straight through his closed window\n          this.hitEnemy(e,e.boss&&o.bossDmg||WAYMO.enemyDmg,dir,true,true,true); }")
r("    if (e.closed){ e.closed=false; if (e.sign){ e.sign.destroy(); e.sign=null; } }\n  }","    this.openWindow(e);\n  }\n  openWindow(e){ if (e.closed){ e.closed=false; if (e.sign){ e.sign.destroy(); e.sign=null; } } }")
# simpler timer
r("e.carT=(e.carT??800)-(e.hp<e.maxHp*D.below||e.carT<D.every?dms:0);","e.carT=(e.carT??0)-dms;")
open(p,'w',encoding='utf-8').write(s)
