p='../../../escape-from-ca.html'
s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
# ===== Nevada balance
r("boss:'supervisor', hpMul:0.6","boss:'supervisor', hpMul:0.5")
r("moves:['shout','pivot'], quote","moves:['shout','pivot','lights'], quote")
r("  // ---- The Zonie ----\n","""  lights: { can:()=>true,   // three stage lights drop on marked spots, starting with Hank's
    start:(s,e)=>{ e.tellT=500; s.say(e,'LIGHTS!','#fff6a0'); },
    update:(s,e,dt,dms)=>{ const p=s.player; e.setPose(e.ph===0?'windup':'special');
      if (e.ph===0){ if (e.t>500){ e.ph=1; e.t=0; e.n=0; } }
      else { if (e.n<3 && e.t>=e.n*380){ s.dropLight(p.x+(e.n?rnd(-70,70):0),p.y+(e.n?rnd(-25,25):0)); e.n++; } if (e.t>1300) s.endSpecial(e); } } },
  // ---- lobbers (IPA Bro, Skid Row Steve, Wine Mom): hop and throw in a high arc, twice ----
  lob: { can:(s,e,adx,ady)=>adx>60&&adx<560&&ady<90&&Math.random()<0.04,
    start:(s,e)=>{ e.n=0; e.tellT=350; s.say(e,pick([].concat(e.def.throwLine)),'#fff'); },
    update:(s,e,dt,dms)=>{ const p=s.player, T=720; e.face=p.x>e.x?1:-1;
      const f=Math.min(1,e.t/T); e.z=Math.sin(f*Math.PI)*46; e.setPose(e.ph===0?'windup':'punch2');
      if (e.ph===0 && f>=0.5){ e.ph=1; s.spawnLob(e.def.proj,e); }
      if (e.t>=T){ e.z=0; e.t=0; e.ph=0; e.n++; if (e.n>=2) s.endSpecial(e); else e.tellT=300; } } },
  // ---- The Zonie ----
""")
r("  spawnWaymo(dir){\n","""  // high arc: always leaves the hand at LOB.angle degrees; speed is set so it lands where Hank is standing now
  spawnLob(type,src){
    const P=PROJ[type], p=this.player, a=LOB.angle*Math.PI/180, x0=src.x+src.face*20, y0=src.y, z0=src.z+LOB.z;
    const ty=clamp(p.y,LANE_TOP,LANE_BOT), d=Math.max(50,Math.abs(p.x-x0)), dir=p.x>=x0?1:-1, tx=x0+dir*d;
    const v=Math.sqrt(LOB.gravity*d*d/(2*Math.cos(a)**2*(z0+d*Math.tan(a)))), vx=v*Math.cos(a)*dir, frames=d/Math.abs(vx);
    const img=this.add.image(x0,y0-z0,P.tex).setScale(3), sh=this.add.image(x0,y0,'shadow').setAlpha(0.3).setDepth(5);
    const mark=this.add.ellipse(tx,ty,46,16).setStrokeStyle(2,0xff5050,0.8).setDepth(6);
    const h={x:x0,y:y0,z:z0,vx,vz:v*Math.sin(a),lob:true,punchable:true,
      update:(dt,dms)=>{ h.x+=h.vx*dt; h.y+=(ty-y0)/frames*dt; h.z+=h.vz*dt-0.5*LOB.gravity*dt*dt; h.vz-=LOB.gravity*dt; img.angle+=11*dt*dir;
        img.x=h.x; img.y=h.y-h.z; img.setDepth(100+h.y); sh.setPosition(h.x,h.y);
        if (Math.abs(p.x-h.x)<24 && Math.abs(p.y-h.y)<18 && h.z>p.z-5 && h.z<p.z+100 && this.hitPlayer(src,P.dmg,{dir})){ h.dead=true; this.splash(h.x,h.y-h.z,P.splash); return; }
        if (h.z<=0){ h.dead=true; this.splash(h.x,h.y,P.splash); } },
      onPunch:()=>{ this.spark(h.x,h.y-h.z); this.splash(h.x,h.y-h.z,P.splash); GAME.score+=50; this.popup(h.x,h.y-h.z-30,'+50','#fff'); h.dead=true; },
      cleanup:()=>{ img.destroy(); sh.destroy(); mark.destroy(); }};
    AudioFX.whoosh(); this.hazards.push(h); return h;
  }
  splash(x,y,colors){ AudioFX.clank();
    for (let i=0;i<9;i++){ const d=this.add.image(x,y,'px').setScale(rnd(2,4)).setTint(pick(colors)).setDepth(2000);
      this.tweens.add({targets:d,x:x+rnd(-42,42),y:y+rnd(-34,8),alpha:0,duration:380,onComplete:()=>d.destroy()}); } }
  dropLight(x,y){
    const p=this.player; x=clamp(x,this.camX+30,this.camX+W-30); y=clamp(y,LANE_TOP,LANE_BOT);
    const beam=this.add.ellipse(x,y,110,38,0xfff6a0,0.35).setDepth(6), im=this.add.image(x,-60,'p_light').setOrigin(0.5,1).setScale(3).setDepth(100+y);
    const h={t:0,update:(dt,dms)=>{ h.t+=dms; const f=Math.min(1,h.t/950); beam.setAlpha(0.25+0.5*f); im.y=-60+(y+60)*f*f*f;
        if (h.t>=950){ h.dead=true; AudioFX.breakProp(); this.cameras.main.shake(90,0.005); this.splash(x,y-8,[0xfff6a0,0xffffff,0x444444]);
          if (Math.abs(p.x-x)<50 && Math.abs(p.y-y)<24 && p.z<40) this.hitPlayer(null,10,{kd:true,dir:p.x>x?1:-1}); } },
      cleanup:()=>{ beam.destroy(); im.destroy(); }};
    this.hazards.push(h);
  }
  spawnWaymo(dir){
""")
r("const ITEMS = {","// Lobbed throws: launch angle in degrees, gravity per frame, height of the hand\nconst LOB = { angle:50, gravity:0.3, z:75 };\nconst ITEMS = {")
r("  taxbill:     {tex:'p_taxbill'","""  beer:        {tex:'p_beer', dmg:7, splash:[0x9a5a1a,0xf0c040,0xfff4d0]},
  can:         {tex:'p_can', dmg:7, splash:[0xc0c8d0,0xd03030,0x8a5a2a]},
  wine:        {tex:'p_wine', dmg:7, splash:[0x9a1840,0xd04070,0xe8f4ff]},
  taxbill:     {tex:'p_taxbill'""")
r("  extra:     {name:'EXTRA',","""  // lobbers keep their distance ("range") and throw in an arc
  ipabro:    {name:'IPA BRO', hp:36, speed:1.5, dmg:5, reach:48, windup:400, cd:1500, score:300, range:270, special:'lob', proj:'beer',
              throwLine:['WANNA TRY MY NEW MICROBREW?','WANNA TRY MY NEW MICROBREW?',"IT'S TRIPLE HOPPED!"], quips:['NOTES OF PINE AND REGRET','I DO MY OWN CANNING','YOU DRINK LAGER?!']},
  steve:     {name:'SKID ROW STEVE', hp:40, speed:1.4, dmg:6, reach:48, windup:400, cd:1500, score:300, range:250, special:'lob', proj:'can',
              throwLine:['SOUP\\'S ON!','KEEP THE CAN!','GET OFF MY LAWN! I WISH!'], quips:['I USED TO BE A SCREENWRITER!','THIS SIDEWALK IS $3,000 A MONTH!','I HAD A TWO-BEDROOM ONCE!']},
  winemom:   {name:'WINE MOM', hp:34, speed:1.5, dmg:5, reach:48, windup:400, cd:1500, score:300, range:270, special:'lob', proj:'wine',
              throwLine:['THIS IS FROM NAPA!','THIS IS FROM NAPA!',"IT'S A CRISP ROSE!"], quips:["IT'S FIVE O'CLOCK IN SONOMA!","MOMMY'S TALKING!",'I NEED TO SPEAK TO YOUR MANAGER!','THE KIDS ARE AT SOCCER!']},
  extra:     {name:'EXTRA',""")
# AI
r("        if (aggro && pAvail){ e.aggro=true;","        if (d.range && pAvail){ tx=clamp(p.x-e.face*d.range,this.camX+50,this.camX+W-50); ty=clamp(p.y+e.yoff*0.7,LANE_TOP,LANE_BOT); }\n        else if (aggro && pAvail){ e.aggro=true;")
r("        if (aggro && pAvail && e.cd<=0 && adx<d.reach+6","        if (aggro && !d.range && pAvail && e.cd<=0 && adx<d.reach+6")
r("    const dx=p.x-e.x, dy=p.y-e.y, adx=Math.abs(dx), ady=Math.abs(dy);\n    const pAvail","    if (d.range && e.z>0 && !['special','down','dead'].includes(e.state)) e.z=Math.max(0,e.z-6*dt);   // knocked out of a hop\n    const dx=p.x-e.x, dy=p.y-e.y, adx=Math.abs(dx), ady=Math.abs(dy);\n    const pAvail")
# waves
for a,b in [("['sunburn','tourist<','shutterbug','tourist']","['sunburn','tourist<','shutterbug','tourist','ipabro']"),
("['tourist','shutterbug<','sunburn','tourist','sunburn<']","['tourist','ipabro<','shutterbug<','sunburn','tourist','sunburn<']"),
("['shutterbug','sunburn<','tourist','tourist<','sunburn','shutterbug']","['ipabro','sunburn<','tourist','ipabro<','sunburn','shutterbug']"),
("['rager','gang','gang2<','influencer','gang']","['rager','gang','steve','gang2<','influencer','gang']"),
("['influencer','influencer<','rager','gang2','gang<','rager']","['influencer','steve<','rager','gang2','gang<','steve']"),
("['gang2','rager<','influencer','gang','gang2<','influencer','rager']","['gang2','rager<','steve','gang','gang2<','influencer','steve<']"),
("['goblin','goblin<','techbro','zombie','goblin']","['goblin','goblin<','winemom','techbro','zombie','goblin']"),
("['techbro','zombie<','techbro','goblin','zombie','goblin<']","['techbro','zombie<','winemom','goblin','zombie','winemom<']"),
("['zombie','zombie<','goblin','goblin','techbro<','zombie','techbro']","['zombie','zombie<','winemom','goblin','techbro<','zombie','winemom<']"),
("['lobbyist','clerk','lobbyist<','gang','clerk']","['lobbyist','clerk','winemom','lobbyist<','gang','clerk']"),
("['clerk','lobbyist<','gang2','clerk','lobbyist','clerk<']","['clerk','lobbyist<','winemom','gang2','lobbyist','winemom<']"),
("['lobbyist','lobbyist<','clerk','gang2','clerk<','lobbyist','zombie']","['lobbyist','winemom<','clerk','gang2','clerk<','winemom','zombie']")]: r(a,b)
# sprites
r("  extra:     {skin:0xb8b8b8,","""  ipabro:    {skin:0xf0c8a0, hair:0x7a3a1a, hairStyle:'short', shirt:0xb03828, pants:0x34405a, shoes:0x6a4020, beard:0x7a3a1a, beanie:0x3a6a5a, acc:['flannel','beard','beanie','glasses','bottle']},
  steve:     {skin:0xc89068, hair:0x9a9488, hairStyle:'long', shirt:0x5a6444, pants:0x4a4238, shoes:0x6a5a48, beard:0xa8a298, beanie:0xa04a28, acc:['torn','beard','beanie','can']},
  winemom:   {skin:0xf4d0b0, hair:0xe0b860, hairStyle:'long', shirt:0xe88aa8, vest:0xf4ead8, pants:0x2a2a34, shoes:0xf4f4f4, acc:['vest','sunglasses','wine']},
  extra:     {skin:0xb8b8b8,""")
r("  if (A.includes('moustache'))","  if (A.includes('beard')){ R(hx0+2,hy+6,7,4,s.beard); R(hx0+3,hy+10,5,2,s.beard); R(hx0+5,hy+7,3,1,0x5a2a20); }\n  if (A.includes('beanie')){ R(hx0-1,hy-3,10,4,s.beanie); R(hx0-1,hy,10,1,shade(s.beanie,0.7)); R(hx0+3,hy-4,3,1,shade(s.beanie,1.3)); }\n  if (A.includes('moustache'))")
r("  if (A.includes('bigcam')){","""  if (aF==='rest'||aF==='windup'){   // drink in the throwing hand
    const x=(aF==='rest'?21:9)+bx, y=(aF==='rest'?18:4)+by;
    if (A.includes('bottle')){ R(x+1,y-4,2,4,0x7a4414); R(x,y,4,7,0x9a5a1a); R(x,y+2,4,3,0xf0e0a0); R(x+1,y-5,2,1,0xf0c040); }
    if (A.includes('can')){ R(x,y,5,7,0xc0c8d0); R(x,y+2,5,3,0xd03030); }
    if (A.includes('wine')){ R(x,y-3,5,4,0xe8f4ff); R(x,y-1,5,3,0x9a1840); R(x+2,y+2,1,3,0xe8f4ff); R(x+1,y+5,3,1,0xe8f4ff); }
  }
  if (A.includes('bigcam')){""")
r("  tex(sc,'p_taxbill',11,13","""  tex(sc,'p_beer',6,17,(g,R)=>{ R(2,0,2,1,0xf0c040); R(2,1,2,5,0x7a4414); R(1,6,4,1,0x8a4e18); R(0,7,6,10,0x9a5a1a); R(0,9,6,5,0xf4e8b0); R(1,10,4,1,0x3a7a3a); R(1,12,4,1,0x3a7a3a); R(1,7,1,2,0xd09040); });
  tex(sc,'p_can',7,10,(g,R)=>{ R(0,0,7,10,0xb0b8c0); R(0,0,7,1,0xe8ecf0); R(0,2,7,6,0xd03030); R(1,4,5,2,0xffffff); R(0,9,7,1,0x808890); });
  tex(sc,'p_wine',9,15,(g,R)=>{ R(0,0,1,6,0xe8f4ff); R(8,0,1,6,0xe8f4ff); R(1,0,7,2,0xd8ecff,0.5); R(1,2,7,4,0x9a1840); R(1,2,7,1,0xd04070); R(1,6,7,1,0xe8f4ff); R(3,7,3,1,0xe8f4ff); R(4,8,1,5,0xe8f4ff); R(2,13,5,2,0xe8f4ff); });
  tex(sc,'p_light',18,20,(g,R)=>{ R(8,0,2,6,0x555555); R(3,5,12,10,0x2a2a2e); R(3,5,12,2,0x4a4a50); R(1,15,16,3,0x3a3a40); R(3,17,12,3,0xfff6a0); R(0,8,3,5,0x2a2a2e); R(15,8,3,5,0x2a2a2e); });
  tex(sc,'p_taxbill',11,13""")
# Waay-Mo
r("dir>0?'WAYMO >>>':'<<< WAYMO'","dir>0?'WAAY-MO >>>':'<<< WAAY-MO'"); r("y-40,'WAYMO',T(15,","y-40,'WAAY-MO',T(15,")
# ===== backgrounds
r("function genBackgrounds(sc){\n","""function burgerStand(g,R,x,base){   // Inne and Outie: white walls, red stripe, crossed palms, big yellow arrow (96 wide)
  const y=base-30; R(x,y,72,30,0xf8f4ec); R(x-3,y-5,78,6,0xc81e1e); R(x-3,y-5,78,1,0xff6a5a); R(x,y+22,72,2,0xc81e1e);
  R(x+5,y+6,30,13,0x7ac0d8); for (let i=1;i<4;i++) R(x+5+i*8,y+6,1,13,0xf8f4ec); R(x+40,y+6,9,24,0x5a90a8); R(x+44,y+6,1,24,0xf8f4ec); R(x+54,y+7,14,10,0x3a4a58); R(x+52,y+17,18,2,0xc81e1e); R(x+57,y+10,5,7,0xf0c8a0); R(x+57,y+8,5,2,0xffffff);
  [[x+10,1],[x+22,-1]].forEach(([px,d])=>{ for (let i=0;i<34;i++) R(Math.round(px+d*i*0.35),base-i,2,1,i%4?0x6a4a2a:0x553a20); const tx=px+d*12, ty=base-35; for (const q of [-1,-0.5,0.5,1]) for (let j=0;j<11;j++) R(Math.round(tx+q*j),Math.round(ty-(1-Math.abs(q))*j*0.6+j*j/18),2,2,0x2f8a3f); });
  R(x+84,base-54,3,54,0x8a8a8a); g.fillStyle(0xffd21a,1); g.fillPoints([[74,-50],[92,-50],[92,-56],[104,-45],[92,-34],[92,-40],[82,-40],[82,-26],[74,-26]].map(([a,b])=>({x:x+a,y:base+b})),true);
}
function genBackgrounds(sc){
""")
# SF signs
i=s.index("    signs:[ {x:520,y:186,f:0.4,text:'$4.2M"); j=s.index("    decor:",i)
s=s[:i]+"""    signs:[ {x:-220,y:186,f:0.4,text:'$4.2M\\n1BD / 0BA',bg:'#ffffff',color:'#c00000'},
            {x:480,y:206,f:0.4,text:'INNE AND OUTIE',bg:'#fff',color:'#c81e1e',size:15},
            {x:1130,y:190,f:0.4,text:'FOR LEASE\\n(FOREVER)',bg:'#ffd400',color:'#000'},
            {x:1730,y:284,f:0.4,text:'FERRY BUILDING\\nONE PEACH: $9',bg:'#1a3a4a',color:'#fff'},
            {x:2180,y:182,f:0.4,text:'AI-POWERED\\nLAUNDROMAT',bg:'#111',color:'#3f3'},
            {x:2500,y:192,f:0.4,text:'ARTISANAL\\nTOAST $18',bg:'#fff',color:'#333'},
            {x:2930,y:276,f:0.4,text:'DIM SUM:\\nMARKET RATE',bg:'#a01818',color:'#ffe14a'},
            {x:3370,y:186,f:0.4,text:"WE'RE HIRING\\n(UNPAID)",bg:'#3060ff',color:'#fff'},
            {x:3970,y:284,f:0.4,text:'CROOKED STREET\\n(SEE ALSO: CITY HALL)',bg:'#fff',color:'#333'},
            {x:4700,y:196,f:0.4,text:'OPEN-AIR\\nPHARMACY',bg:'#0a8a2a',color:'#fff'} ],
"""+s[j:]
i=s.index("  tex(sc,'sf_far',512"); j=s.index("  tex(sc,'sf_gnd'",i)
sf=s[i:j]
def rr(t,a,b):
    assert t.count(a)==1,(t.count(a),a); return t.replace(a,b)
sf=rr(sf,"'sf_far',512,120","'sf_far',768,120"); sf=rr(sf,"[[9,2,0],[5,5,1.3]],120)","[[9,3,0],[5,7,1.3]],120,768)")
sf=rr(sf,"    R(0,100,512,12,0xffffff,0.22);","""    // bay with the prison island
    R(512,98,130,22,0x7f95a8); g.fillStyle(0x74786c,1); g.fillPoints([{x:530,y:100},{x:542,y:88},{x:606,y:86},{x:622,y:100}],true);
    R(552,74,42,13,0xd8d0c0); for (let x=555;x<592;x+=5) [77,82].forEach(y=>R(x,y,2,3,0x5a6068)); R(552,73,42,2,0xb0a898); R(602,64,4,23,0xeae6dc); R(601,62,6,3,0x3a3a3a); R(536,82,9,8,0xc8c0b0);
    [[520,106],[632,109]].forEach(([x,y])=>{ g.fillStyle(0xffffff,1); g.fillTriangle(x,y,x,y-11,x+6,y); R(x-3,y+1,10,1,0x5a4a3a); });
    // hilltop: fluted lookout tower and the three-pronged antenna
    g.fillStyle(0x7d8d7e,1); g.fillPoints([{x:640,y:120},{x:662,y:84},{x:684,y:78},{x:712,y:70},{x:738,y:76},{x:768,y:120}],true);
    R(660,44,11,42,0xe8e2d4); [662,665,668].forEach(x=>R(x,48,1,38,0xc0b8a8)); R(659,41,13,5,0xf4eee0); [661,665,669].forEach(x=>R(x,42,2,3,0x6a7078));
    [[712,6],[720,2],[728,6]].forEach(([x,t],k)=>{ for (let y=t;y<74;y++) R(Math.round(x+(k-1)*Math.max(0,(y-40)*0.16)),y,2,1,Math.floor(y/9)%2?0xc8503a:0xf0ece4); }); [18,38,56].forEach(y=>R(711,y,20,2,0xc8503a));
    R(0,100,768,12,0xffffff,0.22);""")
k=sf.index("  tex(sc,'sf_mid'")
sf=sf[:k]+"""  tex(sc,'sf_mid',1024,110,(g,R)=>{   // Victorian rows broken up by landmarks (ground at y=96)
    R(0,26,1024,1,0x333333); R(0,31,1024,1,0x333333);
    const pal=[0xe8a0b4,0x9fd3c7,0xf2d16b,0xb7a6e0,0xf4a261,0x8ecae6,0xe9c46a,0xc9e4a8], hs=[66,72,62,70,68,64,74,66];
    [2,66,130,310,374,550,614,790].forEach((x,i)=>{
      const w=60, col=pal[i], h=hs[i], top=96-h;
      g.fillStyle(shade(col,0.72),1); g.fillTriangle(x-2,top,x+w+2,top,x+w/2,top-16);
      R(x+w/2-4,top-9,8,7,shade(col,1.15)); R(x+w/2-2,top-8,4,5,0x2c3e55);   // attic window
      R(x,top,w,h,col); R(x,top,w,2,0xffffff); for (let k=x+2;k<x+w-2;k+=5) R(k,top+2,2,2,0xffffff); R(x,top+h-1,w,1,shade(col,0.6));
      R(x+5,top+8,24,h-30,shade(col,1.12));
      [top+12, top+32].forEach(yy=>{ if (yy+12 < 72){ R(x+8,yy,6,12,0x2c3e55); R(x+17,yy,6,12,0x2c3e55); R(x+7,yy-1,18,1,0xffffff); R(x+7,yy+12,18,2,i%2?0xd05070:0x4a8a4a); } });
      R(x+36,top+12,14,14,0x2c3e55); R(x+35,top+11,16,1,0xffffff); R(x+42,top+12,1,14,0xffffff);
      R(x+38,70,10,26,shade(col,0.5)); R(x+37,69,12,1,0xffffff); R(x+45,82,1,2,0xffd040); R(x+34,92,18,4,0x8a8a8a); R(x+32,94,22,2,0xa0a0a0); R(x+4,90,24,6,0x3f7a46); [6,13,20].forEach(q=>R(x+q,89,3,2,0xf07090)); });
    burgerStand(g,R,200,96);
    // ferry building: long arcade and clock tower
    R(442,66,104,30,0xd8d2c4); R(442,64,104,3,0xb0a898); for (let x=446;x<544;x+=11){ R(x,76,7,20,0x4a5a68); g.fillStyle(0x4a5a68,1); g.fillCircle(x+3.5,76,3.5); }
    R(484,22,20,44,0xe8e2d4); R(484,22,3,44,0xc0b8a8); g.fillStyle(0xffffff,1); g.fillCircle(494,34,7); g.lineStyle(1,0x222222,1); g.strokeCircle(494,34,7); R(494,29,1,6,0x222222); R(494,34,4,1,0x222222); [46,55].forEach(y=>[488,496].forEach(x=>R(x,y,4,6,0x5a6a78)));
    R(486,15,16,7,0xe8e2d4); [488,493,498].forEach(x=>R(x,16,2,6,0x5a6a78)); R(489,9,10,6,0xd8d2c4); g.fillStyle(0x7a8a78,1); g.fillTriangle(488,9,500,9,494,1);
    // dragon gate: three green-tiled roofs, red pillars, lantern strings
    [686,712,750,776].forEach(x=>{ R(x,48,6,48,0xb02018); R(x,90,6,6,0x8a8478); });
    const roof=(x,y,w)=>{ g.fillStyle(0x2f7a56,1); g.fillPoints([{x:x-6,y:y+8},{x:x+5,y},{x:x+w-5,y},{x:x+w+6,y:y+8}],true); R(x,y-1,w,2,0xe0b030); g.fillTriangle(x-6,y+8,x-9,y+2,x,y+6); g.fillTriangle(x+w+6,y+8,x+w+9,y+2,x+w,y+6); };
    R(686,46,96,8,0xc8281c); R(712,34,44,12,0x1a4a7a); R(718,37,32,6,0xe0b030); roof(684,38,30); roof(752,38,30); roof(706,25,56);
    for (let i=0;i<8;i++){ const x=690+i*12, y=57+Math.round(Math.sin(i/7*Math.PI)*4); R(x-4,y-2,12,1,0x5a2a1a); g.fillStyle(0xf03828,1); g.fillEllipse(x+2,y+3,7,8); R(x+1,y+7,2,3,0xffd040); }
    // the crooked street: brick switchbacks through hedges
    g.fillStyle(0x4f8a4a,1); g.fillPoints([{x:858,y:96},{x:886,y:34},{x:992,y:34},{x:1020,y:96}],true);
    const zz=[]; for (let i=0;i<=6;i++) zz.push([i%2?978-i*0.5+i*2:900-i*3,38+i*9.4]);
    g.lineStyle(7,0x9a4a38,1); for (let i=0;i<6;i++) g.lineBetween(zz[i][0],zz[i][1],zz[i+1][0],zz[i+1][1]); g.lineStyle(1,0xc87a64,1); for (let i=0;i<6;i++) g.lineBetween(zz[i][0],zz[i][1]-2,zz[i+1][0],zz[i+1][1]-2);
    for (let i=0;i<70;i++){ const y=40+sr()*52, sp=(y-34)/62*26; R(Math.round(886-sp+sr()*(106+2*sp)),Math.round(y),2,2,[0xf070a0,0xffffff,0xb060d0,0x3a6a38][i%4]); }
    [[925,52,0xd03030],[950,71,0x3060c0]].forEach(([x,y,c])=>{ R(x,y,11,4,c); R(x+3,y-2,5,2,shade(c,0.7)); });
    [[884,20,0xf0e0c0],[918,16,0xd8b0a0],[954,20,0xb8c8d8]].forEach(([x,y,c])=>{ R(x,y,32,18,c); R(x-1,y-2,34,3,shade(c,0.7)); [4,13,22].forEach(q=>R(x+q,y+4,5,8,0x2c3e55)); });
    // cable car climbing past the houses
    R(330,72,62,17,0x7a2a1e); R(330,72,62,2,0xe0b050); R(328,60,66,4,0xe8dcc0); [330,341,352,368,379,390].forEach(x=>R(x,64,2,8,0xe0b050)); R(334,63,54,9,0x2c3e55,0.35); R(344,78,34,6,0xe0b050); R(348,80,26,2,0x7a2a1e); R(328,89,66,3,0x333333); [336,350,372,384].forEach(x=>{ g.fillStyle(0x222222,1); g.fillCircle(x,93,3); });
    [[336,65,0xf0c8a0,0x3a8ad0],[384,65,0xc68642,0xd0a030]].forEach(([x,y,a,b])=>{ R(x,y,4,4,a); R(x-1,y+4,6,7,b); });
    [192,540,680,852].forEach(x=>{ R(x,18,3,78,0x5a4632); R(x-8,22,19,2,0x5a4632); });
  });
"""
s=s[:i]+sf+s[j:]
# Sacramento signs
i=s.index("    signs:[ {x:700,y:176,f:0.4,text:'CANAL"); j=s.index("    decor:",i)
s=s[:i]+"""    signs:[ {x:-350,y:200,f:0.4,text:'CANAL\\n(DECORATIVE)',bg:'#2a5a9a',color:'#fff'},
            {x:430,y:236,f:0.4,text:'TOWER BRIDGE\\n(GOLD COST EXTRA)',bg:'#5a3a10',color:'#ffe08a'},
            {x:1235,y:164,f:0.4,text:'INNE AND OUTIE',bg:'#fff',color:'#c81e1e',size:15},
            {x:2080,y:152,f:0.4,text:'OLD SACRAMENTO\\nEST. 1849. PERMIT: 1911',bg:'#e8d8b0',color:'#4a2a10'},
            {x:2920,y:240,f:0.4,text:'WATER RIGHTS\\nDISPUTED SINCE 1902',bg:'#aa3333',color:'#fff'},
            {x:3530,y:166,f:0.4,text:'DMV  NOW SERVING: A-001\\nWAIT TIME: 6 HRS 40 MIN',bg:'#fff',color:'#000'},
            {x:4160,y:190,f:0.4,text:'RIVERBOAT\\n(RIVER SOLD SEPARATELY)',bg:'#1a3a6a',color:'#fff'},
            {x:4720,y:176,f:0.4,text:'ALMONDS: 1 GAL\\nOF WATER EACH',bg:'#7a5a2a',color:'#fff'} ],
"""+s[j:]
r("    periodicHill(g,0xb89f78,82,[[5,1,0],[3,4,0]],120);\n","""    // hazy Sierra, balloons and a small downtown around the capitol
    const pk=[]; for (let x=0;x<=512;x+=32) pk.push({x,y:x%64?72:50+sr()*10}); pk[16].y=pk[0].y; g.fillStyle(0xb8a890,1); g.fillPoints([{x:0,y:120},...pk,{x:512,y:120}],true); for (let i=0;i<pk.length;i+=2){ const q=pk[i]; g.fillStyle(0xf0e8d8,1); g.fillTriangle(q.x,q.y,q.x-8,q.y+6,q.x+8,q.y+6); }
    periodicHill(g,0xb89f78,82,[[5,1,0],[3,4,0]],120);
    [[196,14,34],[214,18,46],[236,12,28],[366,16,40],[386,20,54],[410,13,32],[426,18,24]].forEach(([x,w,h])=>{ R(x,96-h,w,h,0xb0a08a); R(x,96-h,2,h,0x988a74); for (let y=99-h;y<92;y+=4) for (let q=x+3;q<x+w-2;q+=4) if (sr()<0.7) R(q,y,2,2,0xdccdb0); }); g.fillStyle(0xb0a08a,1); g.fillTriangle(386,42,406,42,396,30);
    [[120,34,0xd05040],[470,24,0x4080b0]].forEach(([x,y,c])=>{ g.fillStyle(c,1); g.fillCircle(x,y,10); g.fillTriangle(x-8,y+6,x+8,y+6,x,y+17); R(x-1,y-10,3,20,0xf4e8c8); R(x-3,y+19,6,4,0x6a4a2a); });
""")
i=s.index("  tex(sc,'cv_mid',512"); j=s.index("  tex(sc,'cv_gnd'",i)
s=s[:i]+"""  tex(sc,'cv_mid',1024,110,(g,R)=>{   // landmarks behind the empty canal (their ground is y=74)
    [40,480,660].forEach(x=>{ R(x,10,3,86,0x5a4632); R(x-10,14,23,2,0x5a4632); });
    R(0,16,1024,1,0x3a3a3a); R(0,22,1024,1,0x3a3a3a);
    for (let i=0;i<9;i++){ const x=[8,22,58,76,100,646,772,1000,1014][i]; R(x+3,62,2,12,0x5a4030); g.fillStyle(i%2?0x5f7536:0x51692e,1); g.fillCircle(x+4,58,8); g.fillStyle(0x7a9048,1); g.fillCircle(x+2,55,3); }
    // golden lift bridge
    const gd=0xe0b030, g2=0xa87c18; [170,276].forEach(x=>{ R(x,6,16,74,gd); R(x,6,4,74,g2); R(x+6,14,5,50,0xc8a070); for (let y=20;y<62;y+=9) R(x+5,y,7,2,g2); R(x-2,4,20,3,gd); R(x+4,0,8,4,g2); }); R(186,12,90,4,gd); R(186,16,90,1,g2); for (let x=188;x<274;x+=8) R(x,17,1,38,g2);
    R(118,58,224,6,gd); R(118,63,224,2,g2); g.lineStyle(2,g2,1); for (let x=120;x<168;x+=12){ g.lineBetween(x,58,x+6,46); g.lineBetween(x+6,46,x+12,58); } for (let x=294;x<340;x+=12){ g.lineBetween(x,58,x+6,46); g.lineBetween(x+6,46,x+12,58); } R(120,45,50,2,gd); R(292,45,48,2,gd);
    [[200,0xc03030],[232,0xf0f0f0],[306,0x3060a0]].forEach(([x,c])=>{ R(x,54,13,4,c); R(x+3,51,7,3,shade(c,0.7)); });
    burgerStand(g,R,362,74);
    // old town: false-front wooden shops with a covered boardwalk
    [[494,46,0x9a5a34],[530,38,0xb89058],[564,50,0x7a6a4a],[602,42,0xa04a38]].forEach(([x,h,c],i)=>{ const w=[36,34,38,36][i]; R(x,74-h,w-1,h,c); for (let y=76-h;y<72;y+=4) R(x,y,w-1,1,shade(c,0.82)); R(x-1,72-h,w+1,4,shade(c,1.3)); if (i%2) R(x+8,68-h,w-17,5,shade(c,1.15)); [6,20].forEach(q=>{ R(x+q,82-h,7,10,0x2a3440); R(x+q-1,81-h,9,1,0xf0e4c8); }); R(x+4,60,9,12,0x3a2a1a); R(x+18,60,12,8,0xe8c878); });
    R(490,54,150,3,0x6a4426); for (let x=492;x<640;x+=18) R(x,57,2,17,0x6a4426); R(490,72,150,3,0x8a6a44); R(500,40,18,1,0x333333);
    // farm: water tower and red barn
    [682,702].forEach(x=>R(x,38,2,36,0x6a5a4a)); g.lineStyle(1,0x6a5a4a,1); g.lineBetween(683,40,703,72); g.lineBetween(703,40,683,72); R(676,14,34,24,0xd8dce0); R(676,14,8,24,0xb0b8c0); g.fillStyle(0xa8b0b8,1); g.fillTriangle(674,14,712,14,693,4); g.fillStyle(0x4a8a3a,1); g.fillCircle(693,25,6); R(692,29,2,5,0x5a4030);
    R(716,44,50,30,0xa83428); g.fillStyle(0x7a2018,1); g.fillPoints([{x:712,y:46},{x:722,y:32},{x:741,y:25},{x:760,y:32},{x:770,y:46}],true); R(732,54,18,20,0x7a2018); g.lineStyle(1,0xf4e8d8,1); g.strokeRect(732,54,18,20); g.lineBetween(732,54,750,74); g.lineBetween(750,54,732,74); R(737,35,8,7,0xf4e8d8);
    // DMV headquarters and a line out the door
    R(790,34,118,40,0xc8c0ac); R(786,30,126,6,0x9a927e); for (let y=40;y<58;y+=9) for (let x=796;x<902;x+=12) R(x,y,8,5,0x5a7080); R(842,60,16,14,0x2a3440); R(849,60,1,14,0xc8c0ac); R(838,57,24,3,0x2a4a8a); R(912,18,1,56,0x888888); R(913,18,12,8,0xf4f4f4); R(913,24,12,2,0xc03030);
    for (let i=0;i<13;i++){ const x=864+i*8, c=[0xc03030,0x3060c0,0x40a060,0xe0b020,0x8a4a9a][i%5]; R(x,59,4,4,[0xf0c8a0,0x8d5524,0xd4a27f][i%3]); R(x-1,63,6,6,c); R(x,69,4,5,0x3a3a44); }
    // the canal: dry, cracked, fenced
    R(0,74,1024,4,0xa48d5c); R(0,78,1024,18,0xbdb5a3); R(0,86,1024,10,0x9a9080);
    for (let i=0;i<80;i++) R(Math.floor(sr()*1010), 87+Math.floor(sr()*8), 4+Math.floor(sr()*8), 1, 0x7a7060);
    [[150,88],[540,90],[730,88]].forEach(([x,y])=>{ g.lineStyle(2,0x444444,1); g.strokeCircle(x,y,4); R(x+14,y-1,9,5,0xb0b0b0); R(x+14,y-3,1,3,0xb0b0b0); });   // tire, lost cart
    // paddle steamer stranded in it
    R(940,72,74,14,0xf4f0e4); g.fillStyle(0xf4f0e4,1); g.fillTriangle(1012,72,1023,72,1012,86); R(940,83,74,3,0xb02828); R(944,58,62,14,0xffffff); R(942,56,66,2,0xb02828); R(950,46,46,10,0xffffff); R(948,44,50,2,0xb02828); for (let x=948;x<1004;x+=7) R(x,62,4,6,0x4a6a80); for (let x=954;x<992;x+=7) R(x,48,4,5,0x4a6a80); [966,980].forEach(x=>{ R(x,28,4,16,0x222222); R(x-1,27,6,3,0xe0b030); });
    g.lineStyle(3,0xc03028,1); g.strokeCircle(936,78,12); g.lineStyle(2,0xc03028,1); for (let k=0;k<4;k++){ const a=k*Math.PI/4; g.lineBetween(936-Math.cos(a)*12,78-Math.sin(a)*12,936+Math.cos(a)*12,78+Math.sin(a)*12); }
    for (let x=0;x<924;x+=32) R(x,66,2,10,0x6a5a4a); R(0,68,924,1,0x666666); R(0,72,924,1,0x666666);
    for (let i=0;i<9;i++){ g.lineStyle(1,0x8a6a3a,1); g.strokeCircle(20+sr()*890, 76, 3+sr()*2); }
  });
"""+s[j:]
open(p,'w',encoding='utf8').write(s)
