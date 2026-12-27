import re
p='../../../escape-from-ca.html'; s=open(p,encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
r("{x:980,y:470,type:'newsbox',drop:'receipt'},{x:1520,y:384","{x:980,y:470,type:'newsbox',drop:'narcan'},{x:1520,y:384")
r("{x:2150,y:490,type:'meter',drop:'coin'},{x:2520,y:404","{x:2150,y:490,type:'trash',drop:'narcan'},{x:2520,y:404")
r("{x:4240,y:470,type:'trash',drop:'caliburrito'}],\n    waves:[ {at:260,  enemies:['zombie'","{x:4240,y:470,type:'trash',drop:'caliburrito'},\n           {x:740,y:450,type:'trash',drop:'narcan'},{x:1700,y:460,type:'newsbox',drop:'narcan'},{x:2820,y:480,type:'trash',drop:'narcan'},{x:3500,y:410,type:'newsbox',drop:'narcan'}],\n    waves:[ {at:260,  enemies:['zombie'")
r("  receipt: {tex:'i_receipt',","  narcan:  {tex:'i_narcan', narcan:true, label:'NARCAN'},   // carried until a zombie touches you; also works on the ground\n  receipt: {tex:'i_receipt',")
r("const PROPS = {","const NARCAN_HEAL = 10;   // HP you get for each zombie cured\nconst PROPS = {")
r("  tex(sc,'i_receipt'","  tex(sc,'i_narcan',12,13,(g,R)=>{ R(5,0,2,5,0xf4f4f4); R(4,0,4,1,0xd0d4d8); R(2,5,8,3,0xf4f4f4); R(1,7,10,1,0xd0d4d8); R(3,8,6,5,0xff5a9a); R(5,8,2,5,0xffffff); R(4,10,4,1,0xffffff); });\n  tex(sc,'i_receipt'")
r("  techbro:   {skin:","  cured:     {skin:0xe8b48c, hair:0x4a3020, hairStyle:'short', shirt:0x4b4b57, pants:0x3d3a2c, shoes:0x2a2a2a, acc:['torn']},   // zombie after narcan\n  techbro:   {skin:")
r("    this.waymos=(this.cfg.waymos","    this.narcan=0;\n    this.waymos=(this.cfg.waymos")
r("  updateItems(){\n    const p=this.player;\n","""  // narcan: a zombie that touches a dose on the ground, or touches Hank while he carries one, is cured
  updateNarcan(){
    const p=this.player;
    for (const e of this.enemies){
      if (e.type!=='zombie' || !e.alive || !e.entered || ['down','dead','getup'].includes(e.state)) continue;
      const it=this.items.find(i=>i.I.narcan && !i.got && this.time.now-i.born>=450 && Math.abs(e.x-i.x)<36 && Math.abs(e.y-i.y)<22);
      if (it){ it.got=true; it.img.destroy(); this.cureZombie(e); continue; }
      if (this.narcan>0 && !['dead','down','respawn'].includes(p.state) && p.z<40 && Math.abs(e.x-p.x)<60 && Math.abs(e.y-p.y)<20){ this.narcan--; this.cureZombie(e); }
    }
  }
  cureZombie(e){
    const p=this.player;
    if (p.grabber===e) this.releaseGrab();
    e.alive=false; e.aggro=false; e.state='cured'; e.t=0; e.tellT=0; e.flashT=120; e.ck='cured'; e.pose=''; e.setPose('idle');
    e.face = e.x>=p.x ? 1 : -1;   // safety is away from the fight
    this.say(e,'THANKS BRO','#9fffb0'); AudioFX.fanfare(); GAME.score+=e.def.score;
    if (this.barEnt===e) this.barT=0;
    if (p.state!=='dead' && p.state!=='respawn'){ p.hp=Math.min(p.maxHp,p.hp+NARCAN_HEAL); this.popup(p.x,p.y-190,'+'+NARCAN_HEAL+' HP','#9fff9f'); }
  }
  updateItems(){
    const p=this.player;
""")
r("        if (it.I.score){ GAME.score+=it.I.score;","        if (it.I.narcan){ this.narcan++; this.popup(it.x,it.y-80,'NARCAN! LET A ZOMBIE TOUCH YOU','#ff9ac4'); }\n        if (it.I.score){ GAME.score+=it.I.score;")
r("    for (const e of this.enemies){ e.tick(dms); this.updateEnemy(e,dt,dms); }","    this.updateNarcan();   // before the AI, so a cured zombie never lands the hit\n    for (const e of this.enemies){ e.tick(dms); this.updateEnemy(e,dt,dms); }")
r("    const dx=p.x-e.x, dy=p.y-e.y, adx=Math.abs(dx), ady=Math.abs(dy);\n    const pAvail","""    if (e.state==='cured'){   // says thanks, then runs off screen; no longer a target
      if (e.t>450){ e.x+=e.face*5.5*dt; e.walkAnim(dms*1.6,true); }
      if (e.x<this.camX-80 || e.x>this.camX+W+80) e.remove=true;
      return; }
    const dx=p.x-e.x, dy=p.y-e.y, adx=Math.abs(dx), ady=Math.abs(dy);\n    const pAvail""")
# HUD counter
r("    this.goText = ui(","    this.narIcon = ui(this.add.image(24,86,'i_narcan').setOrigin(0.5).setScale(2).setDepth(1001).setVisible(false));\n    this.tNar = ui(this.add.text(42,86,'',T(16,'#ff9ac4',{align:'left'})).setOrigin(0,0.5).setDepth(1001));\n    this.goText = ui(")
r("    const lv='x'+Math.max(0,GAME.lives);","    const nr=this.narcan>0?'x'+this.narcan:''; if (this.tNar.text!==nr){ this.tNar.setText(nr); this.narIcon.setVisible(this.narcan>0); }\n    const lv='x'+Math.max(0,GAME.lives);")
open(p,'w',encoding='utf-8').write(s)
open('../c.js','w').write(re.findall(r'<script>(.*?)</script>',s,re.S)[0])
