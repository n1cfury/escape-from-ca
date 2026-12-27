import re
p='../../../escape-from-ca.html'; s=open(p,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)

# ---------- stage data: split, edit, reorder ----------
a=s.index("  { key:'sf'"); b=s.index("  { key:'la'"); c=s.index("  { key:'cv'"); d=s.index("  { key:'hsr'")
sf,la,cv=s[a:b],s[b:c],s[c:d]
def q(t,x,y):
    assert t.count(x)==1,x; return t.replace(x,y)
sf=q(sf,"waymo:{wave:2, delay:5000, dir:-1},","mapLabel:'SAN FRANCISCO',\n    waymos:[ {wave:1, delay:5000, dir:-1}, {wave:3, delay:5000, dir:-1}, {wave:4, delay:8000, dir:-1} ],   // the last one crashes the boss fight\n   ")
la=q(la,"waymo:{wave:2, delay:5000, dir:1},","mapLabel:'LOS ANGELES',\n    waymos:[ {wave:1, delay:5000, dir:1}, {wave:3, delay:5000, dir:1} ],\n   ")
cv=q(cv,"name:'CENTRAL VALLEY',","name:'SACRAMENTO', mapLabel:'SACRAMENTO',")
sd=r'''  { key:'sd', name:'SAN DIEGO', length:4400, mapLabel:'SAN DIEGO',
    waymos:[ {wave:2, delay:5000, dir:1} ],
    song:7, weather:'none', mapPos:[582,488],
    tagline:"AMERICA'S FINEST CITY. JUST ASK THE EIGHT MILLION PEOPLE VISITING IT.",
    heroLine:'"72 AND SUNNY, EVERY DAY. I CAN\'T TAKE IT ANYMORE."',
    sky:[0x2f8fe0,0x7cc4f0,0xffe9c0],
    signs:[ {x:-300,y:120,f:0.4,text:'HOTEL DEL\nMONEY-O',bg:'#fff',color:'#b03020'},
            {x:568,y:146,f:0.4,text:'SEA WHIRLED\nPARKING: $45',bg:'#0a4aa0',color:'#fff'},
            {x:2620,y:182,f:0.4,text:'USS MIDLIFE\nGIFT SHOP ON DECK',bg:'#38424c',color:'#fff'},
            {x:3560,y:112,f:0.4,text:'CASITA W/ VIEW\nOF OTHER CASITA $1.9M',bg:'#ffd400',color:'#000'} ],
    // three encampments
    decor:[{x:640,type:'tent'},{x:735,type:'tent2'},{x:810,type:'cart'},
           {x:1350,type:'cone'},
           {x:2080,type:'tent2'},{x:2175,type:'tent'},{x:2262,type:'tent2'},{x:2335,type:'cart'},
           {x:2900,type:'cone'},
           {x:3500,type:'cart'},{x:3585,type:'tent'},{x:3680,type:'tent2'}],
    props:[{x:560,y:410,type:'cooler',drop:'smoothie'},{x:1100,y:470,type:'trash',drop:'receipt'},{x:1500,y:400,type:'cooler',drop:'taco'},
           {x:1950,y:480,type:'meter',drop:'coin'},{x:2450,y:410,type:'trash',drop:'burrito'},{x:3000,y:470,type:'cooler',drop:'taco'},
           {x:3400,y:400,type:'newsbox',drop:'lease'},{x:4240,y:470,type:'cooler',drop:'caliburrito'}],
    waves:[ {at:260,  enemies:['tourist','sunburn','tourist<']},
            {at:1000, enemies:['sunburn','tourist<','shutterbug','tourist']},
            {at:1800, enemies:['tourist','shutterbug<','sunburn','tourist','sunburn<']},
            {at:2700, enemies:['shutterbug','sunburn<','tourist','tourist<','sunburn','shutterbug']},
            {at:3440, boss:'zonie', enemies:['tourist','sunburn<']} ] },

'''
s=s[:a]+sd+la+sf+cv+s[d:]
r("name:'HIGH-SPEED RAIL', length:4000,","name:'HIGH-SPEED RAIL', length:4000, mapLabel:'HSR \"STATION\"',")
r('''// One Waymo per level, for stages with a "waymo" entry. wave = wave index it arrives in, delay = ms into that wave,
''','''// Stages run in the order listed above. "waymos" schedules that stage's drive-throughs: wave = wave index it
// arrives in (0 = first, the boss wave is last), delay = ms into that wave,
''')
# ---------- roster ----------
r("const ENEMIES = {\n",'''const ENEMIES = {
  tourist:   {name:'LOST TOURIST', hp:34, speed:1.3, dmg:5, reach:50, windup:440, cd:1300, score:200, special:'throw', proj:'map', throwLine:'WHICH WAY IS THE ZOO?!',
              quips:['CAN YOU TELL ME HOW TO GET TO THE BEACH?','OH NO, 69 DEGREES IS TOO COLD!','IS THIS LA?','WHERE DO WE SEE THE CELEBRITIES?','THE MAP SAYS WE ARE IN THE OCEAN']},
  sunburn:   {name:'SUNBURNED TOURIST', hp:44, speed:1.5, dmg:7, reach:52, windup:420, cd:1200, score:250,
              quips:["DON'T TOUCH MY SHOULDERS!",'I THOUGHT IT WAS CLOUDY!','OH NO, 69 DEGREES IS TOO COLD!','HOW DO I GET TO THE BEACH?','WHY IS THE OCEAN SO COLD?']},
  shutterbug:{name:'SHUTTERBUG', hp:30, speed:1.4, dmg:4, reach:46, windup:360, cd:1300, score:300, special:'ringlight', flashLine:'SAY CHEESE!',
              quips:['CAN YOU TAKE OUR PICTURE?','ONE MORE! I BLINKED!','CAN YOU TELL ME HOW TO GET TO THE BEACH?','IS THAT A REAL SEAL?']},
''')
r("const BOSSES = {\n",'''const BOSSES = {
  zonie:     {name:'THE ZONIE', char:'zonie', hp:250, speed:1.5, dmg:9, reach:96, windup:460, cd:1000, score:4000, scale:3.6, boss:true, retreat:0.25,
              moves:['golfswing','teeoff','divot','golfswing'], quips:["IT'S A DRY HEAT!",'WE COME EVERY SUMMER!',"IT'S 118 BACK IN PHOENIX!",'YOU CALL THIS PARKING?'],
              quote:'"I DROVE SIX HOURS FROM ARIZONA. I\\'M PLAYING THROUGH."'},
''')
r("const PROJ = {\n","const PROJ = {\n  map:         {tex:'p_map', dmg:4, speed:5, z:65, spin:true},\n  golfball:    {tex:'p_golfball', dmg:7, speed:8, z:60},\n")
r("cone:{tex:'pr_cone',hp:1} };","cone:{tex:'pr_cone',hp:1},\n                cooler:{tex:'pr_cooler',hp:1} };")
r("const DECOR = { tent:'d_tent',","const DECOR = { tent:'d_tent', tent2:'d_tent2',")
r("lead:[72,76,79,84,0,79,0,0,77,81,84,0,83,0,84,0], drum:'k.h.s.h.k.h.s.hs'},\n","lead:[72,76,79,84,0,79,0,0,77,81,84,0,83,0,84,0], drum:'k.h.s.h.k.h.s.hs'},\n  {bpm:156, bass:[40,0,40,47,45,0,45,52,43,0,43,50,47,0,47,42], lead:[76,76,0,75,76,0,71,0,69,0,71,72,71,0,67,0], drum:'k.s.kks.k.s.kksh'},   // surf\n")
# ---------- characters ----------
r("  extra:     {skin:0xb8b8b8,",'''  tourist:   {skin:0xf0c8a0, hair:0x8a6a4a, hairStyle:'short', shirt:0x3fb8b0, pants:0xc8b080, shoes:0x7a5230, shorts:true, acc:['hawaiian','sunhat','camera','socks']},
  sunburn:   {skin:0xe8604a, hair:0xe8d080, hairStyle:'short', shirt:0xe8604a, sleeveless:true, pants:0x2a8ad0, shoes:0xf0d040, shorts:true, acc:['tube','sunglasses','nosezinc']},
  shutterbug:{skin:0xd8a478, hair:0x4a2a1a, hairStyle:'long', shirt:0xffd84a, pants:0xf4f4f4, shoes:0xd04a7a, shorts:true, acc:['hawaiian','sunhat','bigcam']},
  zonie:     {skin:0xc8724a, hair:0xe8e8e8, hairStyle:'cap', capc:0xffffff, shirt:0xe0401c, pants:0xe8dcc0, shoes:0xffffff, shorts:true, wide:true, acc:['hawaiian','sunglasses','moustache','belt','socks','club']},
  extra:     {skin:0xb8b8b8,''')
r("  const O = 8, A = s.acc || [];","  const O = s.wide ? 24 : 8, A = s.acc || [];   // wide = extra canvas either side for long weapons")
r("g.generateTexture(ck+'_'+p,48,48);","g.generateTexture(ck+'_'+p,CHARS[ck].wide?80:48,48);")
r("  const leg = (x,y,h,c) => { R(x,y,4,h,c); R(x,y+h,6,3,shoe); };","  const leg = (x,y,h,c) => { R(x,y,4,h,c); if (s.shorts && h>8){ R(x,y+8,4,h-8,c===p2?sk2:skin); if (A.includes('socks')) R(x,y+h-4,4,4,0xf4f4f4); } R(x,y+h,6,3,shoe); };")
r("  if (A.includes('torn')){",'''  if (A.includes('hawaiian')){ [[1,1,0xfff06a],[6,3,0xffffff],[2,5,0xffffff],[5,8,0xfff06a],[1,10,0x6ae08a],[8,10,0xffffff],[8,0,0x6ae08a]].forEach(([x,y,c])=>R(tx+x,ty+y,2,2,c)); }
  if (A.includes('belt')){ R(tx,ty+12,10,2,0x5a3418); R(tx+6,ty+12,3,2,0xd4af37); }
  if (A.includes('camera')){ R(tx+3,ty,1,6,0x222222); R(tx+8,ty,1,6,0x222222); R(tx+3,ty+6,7,4,0x222222); R(tx+7,ty+7,2,2,0x9ad0ff); }
  if (A.includes('tube')){ R(tx-3,ty+9,16,5,0xffd23a); for (let i=0;i<4;i++) R(tx-2+i*4,ty+9,2,5,0xff6a9a); R(tx+13,ty+4,3,6,0xffd23a); R(tx+15,ty+5,3,2,0xff8a20); R(tx+14,ty+5,1,1,0x111111); }
  if (A.includes('torn')){''')
r("  if (A.includes('visor')) R(hx0,hy,11,2,0x3a9a3a);\n  arm(aF, false);\n",'''  if (A.includes('visor')) R(hx0,hy,11,2,0x3a9a3a);
  if (A.includes('sunhat')){ R(hx0-3,hy,14,2,0xe8d090); R(hx0,hy-3,8,3,0xe8d090); R(hx0,hy-1,8,1,0xc04040); }
  if (A.includes('nosezinc')) R(hx0+7,hy+5,2,2,0xffffff);
  if (A.includes('moustache')) R(hx0+4,hy+6,5,2,0xe8e8e8);
  if (A.includes('club')){   // golf club follows the front hand
    const st=0xd8e0e8, hd=0x707a84, line=(x,y,dx,dy,n)=>{ for (let i=0;i<n;i++) R(Math.round(x+dx*i),Math.round(y+dy*i),1,1+Math.ceil(Math.abs(dy)),st); return [Math.round(x+dx*n),Math.round(y+dy*n)]; };
    const sx=19+bx, sy=14+by; let e;
    switch(aF){
      case 'rest':   e=line(sx+2,sy+9,0.28,1,20); R(e[0]-1,e[1]-1,6,3,hd); break;
      case 'windup': e=line(sx-8,sy-4,-0.9,-0.4,18); R(e[0]-2,e[1]-3,3,6,hd); break;
      case 'jab': case 'punch': e=line(sx+13,sy+2,1,0.12,17); R(e[0]-1,e[1]-1,3,6,hd); break;
      case 'spread': e=line(sx+13,sy-3,0.8,-0.5,14); R(e[0]-1,e[1]-3,5,3,hd); break;
      case 'grab': case 'guard': e=line(sx+8,sy,0.6,-0.7,16); R(e[0]-1,e[1]-1,5,3,hd); break;
    }
  }
  arm(aF, false);
  if (A.includes('bigcam')){ const cx=aF==='rest'?22:26; R(cx+bx,17+by,8,6,0x222222); R(cx+8+bx,18+by,3,4,0x555555); R(cx+1+bx,15+by,3,2,0xffffff); }
''')
# ---------- textures ----------
r("  tex(sc,'d_cart',20,16,","""  tex(sc,'d_tent2',30,17,(g,R)=>{ g.fillStyle(0xd07a2a,1); g.fillEllipse(15,14,30,26); R(0,14,30,3,0xa85a1a); g.fillStyle(0x6a3410,1); g.fillTriangle(9,17,15,5,20,17); R(22,13,6,4,0x3a5a8a); R(3,5,9,2,0x3a7ac0); });
  tex(sc,'pr_cooler',16,12,(g,R)=>{ R(0,3,16,9,0xd03030); R(0,0,16,4,0xf4f4f4); R(0,3,16,1,0xc8c8c8); R(6,6,4,2,0xffffff); R(0,11,16,1,0x901818); });
  tex(sc,'d_cart',20,16,""")
r("  tex(sc,'p_termsheet'","""  tex(sc,'p_map',14,11,(g,R)=>{ R(0,0,14,11,0xf6ecc8); R(4,0,1,11,0xc8b888); R(9,0,1,11,0xc8b888); R(0,6,4,5,0x5ab0e0); R(5,2,4,3,0x8ac860); R(10,4,3,1,0xd04030); R(11,3,1,3,0xd04030); });
  tex(sc,'p_golfball',6,6,(g,R)=>{ g.fillStyle(0xffffff,1); g.fillCircle(3,3,3); R(2,2,1,1,0xb8c0c8); R(4,3,1,1,0xb8c0c8); });
  tex(sc,'p_termsheet'""")
# ---------- background ----------
r("function genBackgrounds(sc){\n",r'''function genBackgrounds(sc){
  // ---------- SAN DIEGO ----------
  _seed = 5;
  tex(sc,'sd_far',768,120,(g,R)=>{   // bay, downtown skyline, blue curved bridge
    periodicHill(g,0x9ab8c8,88,[[5,2,0],[3,5,1]],120,768);
    const win=(x,y,w,h,c,p=0.6)=>{ for (let yy=y+3;yy<y+h-2;yy+=4) for (let xx=x+2;xx<x+w-2;xx+=4) if (sr()<p) R(xx,yy,2,2,c); };
    const bld=(x,w,h,c)=>{ R(x,98-h,w,h,c); R(x,98-h,2,h,shade(c,0.8)); win(x,98-h,w,h,shade(c,1.35)); };
    [[40,20,30,0x7f93a6],[62,16,44,0x8a9db0],[96,22,38,0x74889c],[138,14,50,0x8fa3b4],[214,20,46,0x7b8fa4],[238,16,34,0x90a4b6],[292,22,42,0x7f93a6],[318,18,28,0x8a9db0],[338,24,20,0x74889c]].forEach(b=>bld(...b));
    // One America-ish tower: pointed "screwdriver" top
    bld(116,20,62,0x9fb2c0); g.fillStyle(0x6f8496,1); g.fillTriangle(116,36,136,36,126,16); R(125,10,2,8,0x6f8496);
    // Emerald-ish plaza: cluster of green-capped hex towers
    [[156,54],[166,62],[176,68],[186,60],[196,52]].forEach(([x,h])=>{ R(x,98-h,9,h,0xb8c8c4); win(x,98-h,9,h,0x5f8f84,0.8); g.fillStyle(0x28b070,1); g.fillTriangle(x,98-h,x+9,98-h,x+9,98-h-7); });
    // twin bayfront hotels with slab tops
    [[258,56],[274,48]].forEach(([x,h])=>{ bld(x,14,h,0xd8d0c0); R(x-1,98-h-3,16,3,0x4a8a7a); });
    // water
    R(0,97,768,23,0x2f86b8); for (let i=0;i<150;i++) R(Math.floor(sr()*760),99+Math.floor(sr()*20),3+Math.floor(sr()*6),1,sr()<0.5?0x5ab0d8:0x226a98);
    // Coronado-style bridge
    const br=x=>x<470?92-(x-390)*0.36:x<640?63.2-9*Math.sin((x-470)/170*Math.PI):63.2+(x-640)*0.36;
    for (let x=400;x<725;x+=22){ const y=Math.round(br(x)); if (y<98) R(x,y,3,100-y,0x5f8fc0); }
    for (let x=390;x<730;x++){ const y=Math.round(br(x)); R(x,y,1,3,0x3f78b8); R(x,y-1,1,1,0x9fc4e8); }
    // sailboats
    [[372,106,1],[448,110,1.3],[560,107,1],[690,111,1.4],[60,108,1.1]].forEach(([x,y,k])=>{ g.fillStyle(0xffffff,1); g.fillTriangle(x,y,x,y-14*k,x+8*k,y); g.fillTriangle(x-1,y,x-1,y-10*k,x-6*k,y); R(x-6*k,y+1,14*k,2,0x8a4a2a); });
  });
  tex(sc,'sd_mid',1024,110,(g,R)=>{   // landmarks along the street (ground at y=96)
    R(0,78,1024,18,0x5a9a4a); for (let i=0;i<160;i++) R(Math.floor(sr()*1020),79+Math.floor(sr()*16),2,1,sr()<0.5?0x4a863c:0x6cb05a);
    // Victorian beach hotel: white walls, red roofs, big round turret
    R(4,52,120,44,0xf6f2e8); g.fillStyle(0xb8402c,1); g.fillPoints([{x:0,y:52},{x:12,y:38},{x:116,y:38},{x:128,y:52}],true);
    for (let x=10;x<118;x+=10) [57,70,83].forEach(y=>{ R(x,y,5,8,0x5a7a90); R(x-1,y-1,7,1,0xffffff); }); R(4,67,120,1,0xd8d0c0); R(4,80,120,1,0xd8d0c0);
    [34,60].forEach(x=>{ R(x,40,12,10,0xf6f2e8); R(x+4,42,4,6,0x5a7a90); g.fillStyle(0x983020,1); g.fillTriangle(x-3,40,x+15,40,x+6,30); });
    R(92,38,34,58,0xfffaf0); for (let x=95;x<124;x+=7) [44,57,70,83].forEach(y=>R(x,y,4,8,0x5a7a90));
    g.fillStyle(0xb8402c,1); g.fillTriangle(86,38,132,38,109,8); R(108,2,1,8,0x666666); R(109,2,7,4,0xd03030);
    // marine park: grandstand, tank, leaping orca
    g.fillStyle(0xd8dce0,1); g.fillTriangle(176,64,176,96,150,96); for (let i=0;i<6;i++) R(152+i*4,92-i*5,24-i*4,1,0x7a8894);
    R(176,64,136,32,0x2a8ac8); R(176,64,136,3,0x9fe0ff); R(176,90,136,6,0xe8eef2); for (let x=176;x<=312;x+=34) R(x,62,2,34,0xe8eef2);
    for (let i=0;i<26;i++) R(180+Math.floor(sr()*126),69+Math.floor(sr()*18),4,1,0x5ab4e4);
    const oc=(t)=>[206+t*78, 60-Math.sin(t*Math.PI)*34];   // body follows a leaping arc
    for (let i=0;i<=30;i++){ const t=0.12+i/30*0.7, [x,y]=oc(t), rr=2+7*Math.sin(Math.min(1,i/30*1.02)*Math.PI*0.92+0.12); g.fillStyle(0x14181c,1); g.fillCircle(x,y,Math.max(1.5,rr)); }
    for (let i=8;i<=27;i++){ const [x,y]=oc(0.12+i/30*0.7); R(Math.round(x)-2,Math.round(y)+3,3,3,0xf8f8f8); }
    { const [hx,hy]=oc(0.76); R(Math.round(hx)-3,Math.round(hy)-4,4,2,0xffffff); const [fx,fy]=oc(0.45); g.fillStyle(0x14181c,1); g.fillTriangle(fx-6,fy-6,fx+4,fy-6,fx-5,fy-18); const [tx,ty]=oc(0.12); g.fillTriangle(tx,ty,tx-10,ty-2,tx-5,ty+7); g.fillTriangle(tx,ty,tx-3,ty-9,tx-10,ty-5); }
    for (let i=0;i<20;i++) R(203+Math.floor(sr()*16),52+Math.floor(sr()*12),2,2,0xd8f4ff);
    // Spanish-revival tower + tiled dome (the big park)
    R(384,58,112,38,0xe6d2a4); R(384,58,112,2,0xc4a870); for (let x=390;x<490;x+=14){ R(x,72,8,24,0x7a5a3a); g.fillStyle(0x7a5a3a,1); g.fillCircle(x+4,72,4); }
    g.fillStyle(0x2a7ab0,1); g.fillCircle(470,56,17); R(452,56,36,4,0xe6d2a4); for (let i=0;i<5;i++){ g.fillStyle(0xf0c840,1); g.fillTriangle(456+i*7,55,460+i*7,55,470,41); } R(469,34,2,6,0xd4af37);
    R(410,24,24,72,0xefdcb0); R(410,24,3,72,0xc8ae78); [30,46].forEach(y=>{ R(416,y,5,11,0x5a4630); R(425,y,5,11,0x5a4630); R(408,y+13,28,2,0xc4a870); }); R(414,12,16,12,0xefdcb0); R(419,14,6,9,0x5a4630);
    g.fillStyle(0x2a7ab0,1); g.fillCircle(422,11,7); R(420,5,2,4,0xf0c840); R(424,6,2,4,0xf0c840); R(421,0,2,5,0xd4af37); R(414,11,16,2,0xefdcb0);
    // museum aircraft carrier
    R(560,82,240,14,0x2f86b8); g.fillStyle(0x7a858f,1); g.fillPoints([{x:566,y:58},{x:800,y:58},{x:784,y:90},{x:584,y:90}],true); R(560,54,244,5,0x5f6a74); R(560,54,244,1,0xa8b2ba);
    for (let x=590;x<780;x+=12) R(x,66,5,3,0x4a545c); R(584,84,200,6,0x8a3a30);
    R(690,32,42,22,0x8a959e); R(698,22,26,10,0x7a858f); for (let x=694;x<728;x+=6) R(x,38,4,3,0x2a3a48); R(709,4,2,18,0x5f6a74); R(702,10,16,1,0x5f6a74); R(704,15,12,2,0x5f6a74); g.fillStyle(0xffffff,1); g.fillRect(700,44,16,8); R(703,45,3,6,0x3a4650); R(709,45,4,6,0x3a4650);
    [[590,0],[622,1],[654,0],[752,1]].forEach(([x])=>{ R(x,50,20,3,0xc8d0d6); g.fillStyle(0xc8d0d6,1); g.fillTriangle(x,50,x+6,50,x,43); g.fillTriangle(x+6,53,x+14,53,x+4,56); R(x+15,49,3,1,0x3a6a9a); });
    // old hilltop lighthouse
    g.fillStyle(0xa89060,1); g.fillPoints([{x:838,y:96},{x:866,y:78},{x:930,y:78},{x:960,y:96}],true);
    R(872,54,52,25,0xf4f0e6); g.fillStyle(0x7a5a48,1); g.fillTriangle(868,54,928,54,898,38); [878,890,908].forEach(x=>R(x,62,6,8,0x4a6070)); R(899,64,6,15,0x6a4a38);
    R(891,26,14,18,0xf4f0e6); R(888,24,20,2,0x3a3a3a); R(892,14,12,10,0xffe890); R(895,14,1,10,0x3a3a3a); R(900,14,1,10,0x3a3a3a); g.fillStyle(0x2f6a50,1); g.fillTriangle(889,14,907,14,898,5);
    [140,336,362,520,540,824,980,1006].forEach((px,i)=>palm(g,R,px,96,56+(i%3)*9));
  });
  tex(sc,'sd_gnd',256,120,(g,R)=>{   // sandy boardwalk, bike lane, road
    R(0,0,256,24,0xe2cd9c); for (let i=0;i<150;i++) R(Math.floor(sr()*255),Math.floor(sr()*22),1,1,sr()<0.5?0xcdb680:0xf2e2b8);
    R(0,18,256,6,0xc9c2b4); for (let x=0;x<256;x+=32) R(x,18,1,6,0xaaa294);
    R(0,24,256,3,0xd8d2c6); R(0,27,256,1,0x606068); R(0,28,256,92,0x5a5a62);
    for (let i=0;i<360;i++) R(Math.floor(sr()*256), 28+Math.floor(sr()*92), 1, 1, sr()<0.5?0x505058:0x686870);
    R(0,30,256,12,0x3f8a5a); R(0,42,256,1,0xe8e8e8); for (let x=20;x<256;x+=128){ R(x,34,10,1,0xe8e8e8); R(x+6,32,1,5,0xe8e8e8); R(x+8,33,1,3,0xe8e8e8); }
    for (let x=0;x<256;x+=32) R(x+6,78,16,2,0xf0c830);
    for (let i=0;i<24;i++) R(Math.floor(sr()*250),44+Math.floor(sr()*6),3,1,0xe2cd9c);
  });
''')
r("    if (key==='la'){ sky.fillStyle","    if (key==='sd'){ sky.fillStyle(0xfff4b0,0.35); sky.fillCircle(790,120,54); sky.fillStyle(0xfff8d0,1); sky.fillCircle(790,120,36); }\n    if (key==='la'){ sky.fillStyle")
# ---------- specials ----------
r("s.say(e,'LIKE & SUBSCRIBE!','#ff9ee6');","s.say(e,e.def.flashLine||'LIKE & SUBSCRIBE!','#ff9ee6');")
r("  tickets: { can:",'''  // ---- The Zonie ----
  golfswing: { can:(s,e,adx,ady)=>adx<170&&ady<26,   // big roundhouse with the driver
    start:(s,e)=>{ e.tellT=600; e.tellColor=0xff8030; s.say(e,pick(['FORE!!','PLAYING THROUGH!','MULLIGAN!']),'#ffd84a'); },
    update:(s,e,dt,dms)=>{ const p=s.player;
      if (e.ph===0){ e.setPose('windup'); e.face=p.x>e.x?1:-1; if (e.t>600){ e.ph=1; e.t=0; e.hit=false; AudioFX.whoosh(); s.swoosh(e.x+e.face*60,e.y,110); } }
      else { e.setPose('punch2'); if (e.t<140) e.x+=e.face*3*dt;
        if (!e.hit && e.t<180 && frontHit(e,p,-10,165,26,40) && s.hitPlayer(e,14,{kd:true})){ e.hit=true; AudioFX.clank(); }
        if (e.t>420) s.endSpecial(e); } } },
  teeoff: { can:(s,e,adx)=>adx>150,   // three golf balls, punchable
    start:(s,e)=>{ e.tellT=500; s.say(e,pick(['TEE TIME!',"IT'S A DRY HEAT!",'WATCH THE CART PATH!']),'#fff'); },
    update:(s,e,dt,dms)=>{ const p=s.player;
      if (e.ph===0){ e.setPose('windup'); e.face=p.x>e.x?1:-1; if (e.t>500){ e.ph=1; e.t=0; e.n=0; } }
      else { const k=e.t%360; e.setPose(k<200?'punch2':'windup'); if (e.n<3 && e.t>=e.n*360){ s.spawnProj('golfball',e,clamp(p.y,LANE_TOP,LANE_BOT)); AudioFX.clank(); e.n++; } if (e.t>1080) s.endSpecial(e); } } },
  divot: { can:(s,e,adx)=>adx<420,   // slams the club: ground waves, jump them
    start:(s,e)=>{ e.tellT=650; e.tellColor=0xffff60; s.say(e,'STAY OFF THE GREEN!','#ffd84a'); },
    update:(s,e,dt,dms)=>{ if (e.ph===0){ e.setPose('special'); if (e.t>650){ e.ph=1; e.t=0; s.groundWave(e.x-30,-1); s.groundWave(e.x+30,1); s.cameras.main.shake(220,0.01); AudioFX.heavy(); } }
      else { e.setPose('punch2'); if (e.t>500) s.endSpecial(e); } } },
  tickets: { can:''')
r("if (h.x<-40||h.x>W+40) h.dead=true; },\n      cleanup:()=>g.destroy()};","if (h.x<this.camX-40||h.x>this.camX+W+40) h.dead=true; },\n      cleanup:()=>g.destroy()};")
# speech: wrap long lines, keep on screen, linger long enough to read
r("  say(e,text,color){ const t=this.add.text(e.x,e.y-e.z-e.scale*48-16,text,T(15,color)).setOrigin(0.5).setDepth(3000);\n    this.tweens.add({targets:t,y:t.y-30,alpha:0,delay:650,",
"""  say(e,text,color){ const t=this.add.text(e.x,e.y-e.z-e.scale*48-8,text,T(15,color,{wordWrap:{width:250}})).setOrigin(0.5,1).setDepth(3000);
    const m=t.width/2+6; t.x=clamp(t.x,this.camX+m,this.camX+W-m);
    this.tweens.add({targets:t,y:t.y-30,alpha:0,delay:Math.max(650,text.length*50),""")
# ---------- Waymo schedule ----------
r("    this.waymoDone=false; this.waymoT=0;\n","    this.waymos=(this.cfg.waymos||[]).map(w=>({...w,t:0,done:false}));\n")
i=s.index("    const wm=this.cfg.waymo;\n"); j=s.index("    if (this.cfg.finalBoss && this.waveIdx>=waves.length",i)
s=s[:i]+'''    if (!this.cleared && !this.isBoss) for (const wm of this.waymos){
      if (wm.done || !(this.waveIdx>wm.wave || (this.locked && this.waveIdx===wm.wave))) continue;
      wm.t+=dms; if (wm.t>=wm.delay && !this.hazards.some(h=>h.waymo)){ wm.done=true; this.spawnWaymo(wm.dir); }
    }
'''+s[j:]
# ---------- order-independent stage plumbing ----------
r("    const opts = ['1  SAN FRANCISCO','2  LOS ANGELES','3  CENTRAL VALLEY','4  HIGH-SPEED RAIL','5  GOVERNOR SLICK'];","    const opts = [...STAGES.map(s=>s.name),'GOVERNOR SLICK'].map((n,i)=>(i+1)+'  '+n);")
r("480,220+i*44,o,T(24","480,208+i*39,o,T(24")
r("this.selIdx=(this.selIdx+(p.down?1:4))%5;","const n=this.selItems.length; this.selIdx=(this.selIdx+(p.down?1:n-1))%n;")
r("if (stage===4) this.scene.start('Boss')","if (stage===STAGES.length) this.scene.start('Boss')")
r("    const names=['SAN FRANCISCO','LOS ANGELES','SACRAMENTO','HSR \"STATION\"'];\n",""); r("y-8,names[i],","y-8,s.mapLabel,")
r(": [280,330], to = STAGES",": [470,515], to = STAGES")
r("init(){ this.stageIdx=3;","init(){ this.stageIdx=STAGES.length-1;")
r("'GOVERNOR SLICK ...... A LIZARD (ALLEGEDLY)','THE VC","'GOVERNOR SLICK ...... A LIZARD (ALLEGEDLY)','THE ZONIE .......... BACK IN PHOENIX BY MONDAY','THE VC")
open(p,'w',encoding='utf-8').write(s)
js=re.findall(r'<script>(.*?)</script>',s,re.S)[0]; open('../c.js','w').write(js)
