
'use strict';
const PHASER_MISSING = !window.Phaser;
if (PHASER_MISSING) window.Phaser = { Scene: class {} };   // lets the file parse so we can show a friendly message
/* =====================================================================
   ESCAPE FROM CA  —  a belt-scrolling beat 'em up
   Single file. Phaser 3 from cdnjs. All art is procedural, all sound is
   Web Audio. Every character, place name and quote here is fictional
   satire; Governor Slick is an original lizard-person, not a real person.
   ===================================================================== */

// ===================== TWEAKABLE DATA =====================
const W = 960, H = 540;
const LANE_TOP = 356, LANE_BOT = 515;   // the walkable street band (feet Y)
const MAX_ENEMIES = 6;                   // simultaneous enemies on screen
const SPECIAL_COST = 8;                  // HP spent per special move
const START_LIVES = 3;

// Stage data. Wave "at" = camera scroll X where the screen locks.
// Enemy strings: 'type' spawns from the right, 'type<' from the left.
const STAGES = [
  { key:'sd', goal:"SAN DIEGO DMV: NO APPOINTMENTS UNTIL 2031. START WALKING.",
    name:'SAN DIEGO', length:4400, mapLabel:'SAN DIEGO',
    waymos:[ {wave:2, delay:5000, dir:1} ],
    song:7, weather:'none', mapPos:[582,488],
    tagline:"AMERICA'S FINEST CITY. JUST ASK THE EIGHT MILLION PEOPLE VISITING IT.",
    heroLine:'"72 AND SUNNY, EVERY DAY. I CAN\'T TAKE IT ANYMORE."',
    sky:[0x2f8fe0,0x7cc4f0,0xffe9c0],
    signs:[ {x:-300,y:120,f:0.4,text:'HOTEL DEL\nMONEY-O',bg:'#fff',color:'#b03020'},
            {x:568,y:266,f:0.4,text:'SEA WHIRLED\nPARKING: $45',bg:'#0a4aa0',color:'#fff'},
            {x:2640,y:258,f:0.4,text:'USS MIDLIFE\nGIFT SHOP ON DECK',bg:'#38424c',color:'#fff'},
            {x:3560,y:112,f:0.4,text:'CASITA W/ VIEW\nOF OTHER CASITA $1.9M',bg:'#ffd400',color:'#000'} ],
    // three encampments
    decor:[{x:640,type:'tent'},{x:735,type:'tent2'},{x:810,type:'cart'},
           {x:1350,type:'cone'},
           {x:2080,type:'tent2'},{x:2175,type:'tent'},{x:2262,type:'tent2'},{x:2335,type:'cart'},
           {x:2900,type:'cone'},
           {x:3500,type:'cart'},{x:3585,type:'tent'},{x:3680,type:'tent2'}],
    props:[{x:560,y:410,type:'cooler',drop:'smoothie'},{x:1100,y:470,type:'trash',drop:'receipt'},{x:1500,y:400,type:'cooler',drop:'taco'},
           {x:1950,y:480,type:'meter',drop:'coin'},{x:2450,y:410,type:'trash',drop:'burrito'},{x:3000,y:470,type:'cooler',drop:'taco'},
           {x:3400,y:400,type:'newsbox',drop:'lease'},{x:4240,y:470,type:'cooler',drop:'caliburrito'},{x:2050,y:430,type:'trash',drop:'narcan'}],
    waves:[ {at:260,  enemies:['tourist','sunburn','tourist<']},
            {at:1000, enemies:['sunburn','tourist<','shutterbug','tourist','ipabro']},
            {at:1800, enemies:['tourist','ipabro<','shutterbug<','sunburn','tourist','sunburn<','zombie']},
            {at:2700, enemies:['ipabro','sunburn<','tourist','ipabro<','sunburn','zombie','shutterbug']},
            {at:3440, boss:'zonie', enemies:['tourist','sunburn<']} ] },

  { key:'la', goal:"LOS ANGELES DMV: CLOSED. ALSO ON FIRE. KEEP GOING NORTH.",
    name:'LOS ANGELES', length:4600, mapLabel:'LOS ANGELES',
    waymos:[ {wave:1, delay:5000, dir:1}, {wave:3, delay:5000, dir:1} ],
    song:2, weather:'ash', mapPos:[515,427],
    tagline:'CITY OF ANGELS. AND SMOKE. MOSTLY SMOKE.',
    heroLine:'"IN L.A. EVERYBODY\'S AN ACTOR. TIME FOR SOME BAD REVIEWS."',
    sky:[0x2a0806,0x8a2408,0xe0701c,0xf4b850],
    signs:[ // landmarks (the HOLLY-WON'T sign is part of the la_far texture)
            {x:480,y:284,f:0.4,text:"GRUMPMAN'S\nCHINESE THEATRE",bg:'#7a1010',color:'#ffd84a'},
            {x:1090,y:284,f:0.4,text:'CAPITAL GAINS\nRECORDS',bg:'#fff',color:'#222'},
            {x:1555,y:282,f:0.4,text:"RANDO'S DONUTS\n$11 EA.",bg:'#fff',color:'#c02020'},
            {x:2305,y:284,f:0.4,text:'SANTA MONEYCA PIER',bg:'#1050a0',color:'#ffe14a'},
            {x:3105,y:284,f:0.4,text:'LAX: ALL FLIGHTS\nDELAYED',bg:'#111',color:'#3ff'},
            {x:3755,y:284,f:0.4,text:'CONCERT HALL\n(NOT CRASHED. ART.)',bg:'#fff',color:'#333'},
            // billboards in the gaps
            {x:-70,y:180,f:0.4,text:'REBOOT 7:\nNOW STREAMING',bg:'#111',color:'#ff3'},
            {x:855,y:172,f:0.4,text:'AUDITIONS\n(UNPAID)',bg:'#fff',color:'#c0c'},
            {x:1865,y:182,f:0.4,text:'$9 OAT LATTE\nHAPPY HOUR: NEVER',bg:'#22aa77',color:'#fff'},
            {x:2730,y:172,f:0.4,text:'TRAFFIC:\nYES',bg:'#ffee00',color:'#000'},
            {x:3455,y:182,f:0.4,text:'MANIFEST YOUR\nPARKING SPOT',bg:'#6010ff',color:'#fff'} ],
    decor:[{x:300,type:'car'},{x:900,type:'cone'},{x:1420,type:'car'},{x:2000,type:'cart'},{x:2700,type:'car'},{x:3300,type:'cone'},{x:4000,type:'car'}],
    props:[{x:600,y:420,type:'crate',drop:'smoothie'},{x:1150,y:480,type:'cone',drop:'receipt'},{x:1700,y:390,type:'trash',drop:'burrito'},
           {x:2400,y:460,type:'crate',drop:'coin'},{x:3000,y:400,type:'trash',drop:'toast'},{x:3500,y:480,type:'crate',drop:'burrito'},
           {x:4200,y:420,type:'newsbox',drop:'lease'},
           {x:1400,y:430,type:'trash',drop:'taco'},{x:2700,y:410,type:'crate',drop:'taco'},{x:4440,y:470,type:'crate',drop:'caliburrito'},{x:1880,y:470,type:'trash',drop:'narcan'}],
    waves:[ {at:280,  enemies:['gang','influencer','gang<']},
            {at:1100, enemies:['rager','gang','steve','gang2<','influencer','gang','zombie']},
            {at:2000, enemies:['influencer','steve<','rager','gang2','gang<','zombie','steve']},
            {at:2900, enemies:['gang2','rager<','steve','gang','gang2<','influencer','steve<']},
            {at:3640, boss:'showrunner', pickup:'sugar', enemies:['gang','influencer<']} ] },

  { key:'sf', goal:"SAN FRANCISCO DMV: REPLACED BY AN APP. THE APP IS DOWN.",
    name:'SAN FRANCISCO', length:4400, mapLabel:'SAN FRANCISCO',
    waymos:[ {wave:1, delay:5000, dir:-1}, {wave:3, delay:5000, dir:-1}, {wave:4, delay:8000, dir:-1} ],   // the last one crashes the boss fight
    song:1, weather:'fog', mapPos:[332,242],
    tagline:"WHERE THE STREETS ARE PAVED WITH... LET'S NOT TALK ABOUT IT.",
    heroLine:'"I LEFT MY HEART IN SAN FRANCISCO. ALSO MY CATALYTIC CONVERTER."',
    sky:[0x6d7d92,0xa3b0bf,0xd2d7dc],
    signs:[ {x:-220,y:186,f:0.4,text:'$4.2M\n1BD / 0BA',bg:'#ffffff',color:'#c00000'},
            {x:480,y:206,f:0.4,text:'INNE AND OUTIE',bg:'#fff',color:'#c81e1e',size:15},
            {x:1130,y:190,f:0.4,text:'FOR LEASE\n(FOREVER)',bg:'#ffd400',color:'#000'},
            {x:1730,y:284,f:0.4,text:'FERRY BUILDING\nONE PEACH: $9',bg:'#1a3a4a',color:'#fff'},
            {x:2180,y:182,f:0.4,text:'AI-POWERED\nLAUNDROMAT',bg:'#111',color:'#3f3'},
            {x:2500,y:192,f:0.4,text:'ARTISANAL\nTOAST $18',bg:'#fff',color:'#333'},
            {x:2930,y:276,f:0.4,text:'DIM SUM:\nMARKET RATE',bg:'#a01818',color:'#ffe14a'},
            {x:3370,y:186,f:0.4,text:"WE'RE HIRING\n(UNPAID)",bg:'#3060ff',color:'#fff'},
            {x:3970,y:284,f:0.4,text:'CROOKED STREET\n(SEE ALSO: CITY HALL)',bg:'#fff',color:'#333'},
            {x:4700,y:196,f:0.4,text:'OPEN-AIR\nPHARMACY',bg:'#0a8a2a',color:'#fff'} ],
    decor:[{x:260,type:'tent'},{x:720,type:'cart'},{x:1250,type:'tent'},{x:1640,type:'cone'},{x:2060,type:'tent'},
           {x:2620,type:'cart'},{x:3160,type:'tent'},{x:3720,type:'cone'},{x:4120,type:'tent'}],
    props:[{x:560,y:400,type:'trash',drop:'toast'},{x:980,y:470,type:'newsbox',drop:'narcan'},{x:1520,y:384,type:'trash',drop:'smoothie'},
           {x:2150,y:490,type:'trash',drop:'narcan'},{x:2520,y:404,type:'trash',drop:'burrito'},{x:3300,y:462,type:'newsbox',drop:'toast'},
           {x:3880,y:420,type:'trash',drop:'lease'},
           {x:1240,y:440,type:'newsbox',drop:'taco'},{x:2960,y:400,type:'trash',drop:'taco'},{x:4240,y:470,type:'trash',drop:'caliburrito'},
           {x:740,y:450,type:'trash',drop:'narcan'},{x:1700,y:460,type:'newsbox',drop:'narcan'},{x:2820,y:480,type:'trash',drop:'narcan'},{x:3500,y:410,type:'newsbox',drop:'narcan'}],
    waves:[ {at:260,  enemies:['zombie','techbro','zombie<']},
            {at:1000, enemies:['goblin','goblin<','winemom','techbro','zombie','goblin']},
            {at:1800, enemies:['techbro','zombie<','winemom','goblin','zombie','winemom<']},
            {at:2700, enemies:['zombie','zombie<','winemom','goblin','techbro<','zombie','winemom<']},
            {at:3440, boss:'vc', pickup:'appidea', enemies:['techbro','goblin<']} ] },

  { key:'cv', goal:"DMV HEADQUARTERS. HANK'S APPOINTMENT WAS AT 9 AM.", outro:'license',
    name:'SACRAMENTO', mapLabel:'SACRAMENTO', length:4000, car:'uninsured', waymos:[ {wave:2, delay:5000, dir:-1} ], extraZombies:[1,4],   // that many more zombies, picked at random every visit
    song:3, weather:'dust', mapPos:[372,201],
    tagline:"80% OF THE WORLD'S ALMONDS. 100% OF ITS PAPERWORK.",
    heroLine:'"SACRAMENTO: WHERE GOOD IDEAS GO TO GET A 600-PAGE IMPACT REPORT."',
    sky:[0x8a7a5a,0xc8b080,0xe6d4a4],
    signs:[ {x:-350,y:200,f:0.4,text:'CANAL\n(DECORATIVE)',bg:'#2a5a9a',color:'#fff'},
            {x:430,y:236,f:0.4,text:'TOWER BRIDGE\n(GOLD COST EXTRA)',bg:'#5a3a10',color:'#ffe08a'},
            {x:1235,y:164,f:0.4,text:'INNE AND OUTIE',bg:'#fff',color:'#c81e1e',size:15},
            {x:2080,y:152,f:0.4,text:'OLD SACRAMENTO\nEST. 1849. PERMIT: 1911',bg:'#e8d8b0',color:'#4a2a10'},
            {x:2920,y:240,f:0.4,text:'WATER RIGHTS\nDISPUTED SINCE 1902',bg:'#aa3333',color:'#fff'},
            {x:3530,y:166,f:0.4,text:'DMV  NOW SERVING: A-001\nWAIT TIME: 6 HRS 40 MIN',bg:'#fff',color:'#000'},
            {x:4160,y:190,f:0.4,text:'RIVERBOAT\n(RIVER SOLD SEPARATELY)',bg:'#1a3a6a',color:'#fff'},
            {x:4720,y:176,f:0.4,text:'ALMONDS: 1 GAL\nOF WATER EACH',bg:'#7a5a2a',color:'#fff'} ],
    decor:[{x:400,type:'tumble'},{x:1000,type:'barrier'},{x:1700,type:'tumble'},{x:2400,type:'barrier'},{x:3000,type:'tumble'},{x:3600,type:'cone'}],
    props:[{x:560,y:410,type:'barrel',drop:'almonds'},{x:1200,y:470,type:'crate',drop:'receipt'},{x:1800,y:400,type:'barrel',drop:'burrito'},
           {x:2500,y:480,type:'crate',drop:'almonds'},{x:3200,y:420,type:'barrel',drop:'lease'},
           {x:1500,y:440,type:'crate',drop:'taco'},{x:2850,y:410,type:'barrel',drop:'taco'},{x:3800,y:470,type:'crate',drop:'caliburrito'},
           {x:2200,y:470,type:'barrel',drop:'narcan'},{x:2680,y:440,type:'crate',drop:'narcan'}],
    waves:[ {at:260,  enemies:['clerk','lobbyist','clerk<']},
            {at:1000, enemies:['lobbyist','clerk','winemom','lobbyist<','gang','clerk']},
            {at:1800, enemies:['clerk','lobbyist<','winemom','gang2','lobbyist','winemom<']},
            {at:2500, enemies:['lobbyist','winemom<','clerk','gang2','clerk<','winemom','zombie']},
            {at:3040, boss:'supervisor', enemies:['clerk','clerk<']} ] },

  { key:'hsr', goal:"THE LICENSE NEEDS ONE SIGNATURE: THE GOVERNOR'S.",
    name:'HIGH-SPEED RAIL', length:4000, mapLabel:'HSR "STATION"', car:'uninsured', waymos:[ {wave:2, delay:5000, dir:1} ], song:4, weather:'none', mapPos:[425,282], finalBoss:true,
    tagline:'$100 BILLION. ZERO TRAINS. ONE WAY OUT.',
    heroLine:'"THE TRAIN ISN\'T COMING. GOOD THING I WALK FAST."',
    sky:[0x2a1a4a,0x7a3a7a,0xe0607a,0xf4b07a],
    signs:[ {x:600,y:176,f:0.4,text:'PHASE 1 COMPLETE\n(2009–????)',bg:'#1a5a2a',color:'#fff'},
            {x:1300,y:182,f:0.4,text:'NEXT TRAIN:\nSOON™',bg:'#111',color:'#ff0'},
            {x:2000,y:176,f:0.4,text:'BUDGET: $33B $64B\n$100B $???',bg:'#fff',color:'#a00'},
            {x:2700,y:182,f:0.4,text:'PLATFORM 1\n(NO TRACKS)',bg:'#2244aa',color:'#fff'},
            {x:3400,y:176,f:0.4,text:'ENVIRONMENTAL REVIEW\nIN PROGRESS SINCE 2011',bg:'#ffd400',color:'#000'} ],
    decor:[{x:420,type:'barrier'},{x:980,type:'cone'},{x:1600,type:'barrier'},{x:2300,type:'cone'},{x:2900,type:'barrier'},{x:3600,type:'cone'}],
    props:[{x:620,y:420,type:'crate',drop:'smoothie'},{x:1300,y:470,type:'barrel',drop:'burrito'},{x:2000,y:400,type:'cone',drop:'coin'},
           {x:2650,y:480,type:'crate',drop:'toast'},{x:3300,y:420,type:'barrel',drop:'burrito'},
           {x:1650,y:440,type:'crate',drop:'taco'},{x:2300,y:470,type:'barrel',drop:'taco'},{x:3800,y:470,type:'crate',drop:'caliburrito'},
           {x:900,y:470,type:'crate',drop:'narcan'},{x:1480,y:400,type:'barrel',drop:'narcan'},{x:2480,y:430,type:'crate',drop:'narcan'},{x:3000,y:450,type:'barrel',drop:'narcan'}],
    waves:[ {at:260,  enemies:['consultant','lobbyist','consultant<']},
            {at:1000, enemies:['consultant','zombie','lobbyist<','clerk','consultant']},
            {at:1800, enemies:['techbro','influencer<','consultant','rager','gang2<','consultant']},
            {at:2600, enemies:['consultant','consultant<','lobbyist','gang2','clerk<','zombie','lobbyist']},
            {at:3040, enemies:['consultant','gang2','consultant<','lobbyist','rager<']} ] },

  // Everybody is leaving: one of each regular enemy, then every earlier boss, one at a time, then the Governor's tax ambush.
  // Per-wave options: hpMul scales health; quips/moves replace the boss's usual ones; from = side he walks in from;
  // line = what he says walking in (no title card); talk = STORY scene first.
  { key:'nv', name:'NEVADA BORDER', length:5360, mapLabel:'BORDER', car:'uninsured', waymos:[ {wave:0, delay:9000, dir:1} ], song:1, weather:'none', mapPos:[497,232], fund:true,
    goal:'LICENSE: SIGNED. HOUSE FUND: SAVED. NEVADA: ONE MILE.',
    tagline:'EVERYBODY IS LEAVING. NOBODY IS LETTING YOU MERGE.',
    heroLine:'"ONE MILE TO GO. WHY DO ALL THESE PEOPLE LOOK FAMILIAR?"',
    sky:[0x34509a,0x8a78b8,0xf0a884,0xffdc9c],
    signs:[{x:205,y:204,f:0.4,text:'REST AREA: CLOSED\nFOR YOUR COMFORT',bg:'#1a3a7a',color:'#fff'},
             {x:560,y:140,f:0.4,text:'LEAVING SO SOON?\nEXIT FEE AHEAD',bg:'#1a5a3a',color:'#fff'},
            {x:1390,y:176,f:0.4,text:'INSPECTION STATION\nANY FRUIT, PLANTS OR HOPE?',bg:'#1a3a7a',color:'#fff'},
            {x:2440,y:172,f:0.4,text:'ONE-WAY TRUCK RENTALS\nSOLD OUT UNTIL 2031',bg:'#fff',color:'#d05000'},
            {x:3390,y:168,f:0.4,text:'LAST CA GAS\n$9.99 (CASH: $11)',bg:'#c01818',color:'#fff'},
            {x:4490,y:270,f:0.4,text:'BETTER ODDS THAN\nTHE HOUSING MARKET',bg:'#2a0a3a',color:'#ffe14a'},
            {x:5160,y:262,f:1,text:'NEVADA\n1/4 MILE  →',bg:'#1a5a3a',color:'#fff',size:20} ],
    decor:[{x:420,type:'cone'},{x:640,type:'car'},{x:980,type:'barrier'},{x:1260,type:'car'},{x:1720,type:'cone'},{x:2200,type:'car'},{x:2660,type:'cart'},{x:3160,type:'car'},{x:3710,type:'tumble'},{x:4110,type:'car'},{x:4660,type:'cone'},{x:5010,type:'barrier'}],
    props:[{x:470,y:400,type:'barrel',drop:'narcan'},{x:760,y:470,type:'crate',drop:'taco'},{x:1060,y:410,type:'crate',drop:'burrito'},
           {x:1580,y:410,type:'crate',drop:'burrito'},{x:2110,y:470,type:'barrel',drop:'coin'},{x:2460,y:400,type:'crate',drop:'taco'},
           {x:3010,y:470,type:'barrel',drop:'burrito'},{x:2900,y:400,type:'barrel',drop:'narcan'},{x:3310,y:410,type:'crate',drop:'lease'},{x:3810,y:480,type:'crate',drop:'taco'},
           {x:4340,y:430,type:'crate',drop:'caliburrito'},{x:5080,y:400,type:'barrel',drop:'burrito'}],
    // first screen: one of every regular enemy (never more than 6 at once), then the bosses
    waves:[ {at:260,  enemies:['tourist','techbro','lobbyist','goblin','influencer','gang','clerk','sunburn','zombie','consultant','ipabro','rager','shutterbug','steve','gang2','winemom','extra']},
            {at:1220, boss:'zonie', hpMul:0.6, enemies:[], from:'right', line:"I'M ESCAPING CA TOO! PARKING COST MORE THAN THE HOTEL!",
             quips:["I'M ESCAPING TOO!",'I WAS IN LINE FIRST!',"ARIZONA'S THAT WAY!"]},
            {at:1960, boss:'showrunner', hpMul:0.6, pickup:'sugar', enemies:[], moves:['shout','pivot','lights','summon'], from:'left', line:"I'M ESCAPING CA TOO! WE SHOOT EVERYTHING IN GEORGIA NOW!",
             quips:["I'M ESCAPING TOO!",'THIS IS MY THIRD ACT!','I NEED THAT EXIT!']},
            {at:2760, boss:'vc', hpMul:0.6, pickup:'appidea', enemies:[], moves:['termsheets','pivot','summon'], from:'right', line:"I'M ESCAPING CA TOO! IT'S AN EXIT STRATEGY!",
             quips:["I'M ESCAPING TOO!",'THIS IS MY EXIT!',"I'M LONG NEVADA!"]},
            {at:3560, boss:'supervisor', hpMul:0.5, enemies:[], from:'left', line:"I'M ESCAPING CA TOO! EVEN I COULDN'T GET AN APPOINTMENT!",
             quips:["I'M ESCAPING TOO!",'BACK OF THE LINE!','I QUIT AT 4:59!']},
            {at:4400, boss:'taxman', from:'left', talk:'nevada', enemies:[]} ] },
];
const NV_POS = [590,205];

// Story scenes at the DMV counter: [speaker, line]. "intro" plays after the title, "license" after Sacramento
// (a stage's "outro" names the scene that follows it).
const STORY = {
  intro:{ clerk:'clerk', lines:[
    ['clerk','NEXT! ...NAME?'],
    ['hero',"HANK HAULER. EVERY POINT I EARN IS GOING INTO A HOUSE IN NEVADA. I JUST NEED A DRIVER'S LICENSE FOR THE TRUCK."],
    ['clerk','SAN DIEGO HAS NO APPOINTMENTS UNTIL 2031.'],
    ['clerk','SACRAMENTO HAS ONE TODAY. IT IS 500 MILES NORTH.'],
    ['hero',"SO I'LL DRIVE."],
    ['clerk',"NOT WITHOUT A LICENSE, YOU WON'T."],
    ['hero',"...THEN I'M WALKING."] ]},
  license:{ clerk:'supervisor', card:true, lines:[
    ['clerk','FINE! YOU PASSED! HERE IS YOUR LICENSE!'],
    ['hero','THIS ISN\'T SIGNED.'],
    ['clerk',"ONLY THE GOVERNOR CAN SIGN IT. HE'S AT THE HIGH-SPEED RAIL STATION."],
    ['hero','THERE IS NO HIGH-SPEED RAIL STATION.'],
    ['clerk','THEN HE SHOULD BE EASY TO FIND.'] ]},
  nevada:{ lines:[   // plays inside the border stage
    ['gov','PERIOD. FULL STOP.'],
    ['hero','YOU AGAIN? YOU GOT RECALLED.'],
    ['gov','THE PAPERWORK TAKES FOUR YEARS. NOBODY LEAVES WITHOUT PAYING MY NEW TAX. IT IS A TAX ON "THE RICH."'],
    ['hero',"I'M NOT RICH."],
    ['gov','OF COURSE NOT. THE RICH HAVE LAWYERS. SO WE TAX THE CITIZENS INSTEAD.'],
    ['hero',"THAT MONEY IS FOR MY HOUSE!"],
    ['gov','WAS.'] ]},
};

// Stages run in the order listed above. "waymos" schedules that stage's drive-throughs: wave = wave index it
// arrives in (0 = first, the boss wave is last), delay = ms into that wave,
// dir = 1 drives right, -1 drives left.
// A stage's "car" picks what drives through (default waymo); the rules are the same for both.
const CARS = {
  waymo:     {tex:'waymo', label:'WAAY-MO', color:'#1a8fb8', edge:'#f4f6f8'},
  uninsured: {tex:'uninsured', label:'UNINSURED DRIVER', color:'#ffffff', edge:'#3a1a10', smoke:true, hitLine:'I LEFT MY CARD AT HOME!'},
};
const WAYMO = { speed:10, dmg:25, enemyDmg:40, warnMs:1500 };

// Enemy roster
const ENEMIES = {
  tourist:   {name:'LOST TOURIST', hp:34, speed:1.3, dmg:5, reach:50, windup:440, cd:1300, score:200, swingLine:['WHICH WAY IS THE ZOO?!','WHICH WAY IS OLD TOWN?!','WHERE IS THE NEAREST TROLLEY STATION?!'],
              quips:['CAN YOU TELL ME HOW TO GET TO THE BEACH?','OH NO, 69 DEGREES IS TOO COLD!','HOW DO I GET TO OLD TOWN?','WHERE IS THE NEAREST TROLLEY STATION?','IS THIS LA?','WHERE DO WE SEE THE CELEBRITIES?','THE MAP SAYS WE ARE IN THE OCEAN']},
  sunburn:   {name:'SUNBURNED TOURIST', hp:44, speed:1.5, dmg:7, reach:52, windup:420, cd:1200, score:250,
              quips:["DON'T TOUCH MY SHOULDERS!",'I THOUGHT IT WAS CLOUDY!','OH NO, 69 DEGREES IS TOO COLD!','HOW DO I GET TO THE BEACH?','DOES THE TROLLEY GO TO OLD TOWN?','WHY IS THE OCEAN SO COLD?']},
  shutterbug:{name:'SHUTTERBUG', hp:30, speed:1.4, dmg:4, reach:46, windup:360, cd:1300, score:300, special:'ringlight', flashLine:'SAY CHEESE!',
              quips:['CAN YOU TAKE OUR PICTURE?','ONE MORE! I BLINKED!','CAN YOU TELL ME HOW TO GET TO THE BEACH?','IS THAT A REAL SEAL?','IS THIS OLD TOWN? IT LOOKS NEW!']},
  zombie:    {name:'FENTANYL ZOMBIE', hp:70, speed:0.75, dmg:8, reach:52, windup:600, cd:1500, score:300, special:'lunge', retreat:0.05,
              quips:['...BRAINS? NAH...','*SHAMBLES*','HNNNGGH']},
  techbro:   {name:'SCOOTER BRO', hp:36, speed:1.9, dmg:6, reach:50, windup:360, cd:1100, score:250, special:'charge', chargeLine:'DISRUPT!', allyDmg:12,
              quips:["I'M PRE-REVENUE",'WE\'RE DISRUPTING WALKING','LET\'S CIRCLE BACK']},
  goblin:    {name:'RENT GOBLIN', hp:24, speed:2.4, dmg:4, reach:38, windup:260, cd:700, score:200, scale:2.3, steal:300,
              quips:['$4,800/MO!','PLUS UTILITIES!','NO PETS!','DEPOSIT: YES']},
  gang:      {name:'CREW MEMBER', hp:46, speed:1.6, dmg:8, reach:54, windup:380, cd:1000, score:250, quips:['YOU LOST?','THIS OUR BLOCK']},
  gang2:     {name:'CREW ENFORCER', hp:64, speed:1.35, dmg:11, reach:58, windup:460, cd:1200, score:350, kd:true, quips:['...','*KNUCKLE CRACK*']},
  influencer:{name:'INFLUENCER', hp:34, speed:1.6, dmg:5, reach:46, windup:300, cd:1200, score:300, special:'ringlight',
              quips:["OMG HE'S SO MAD",'THIS IS CONTENT!','SMASH THAT LIKE']},
  rager:     {name:'ROAD RAGER', hp:56, speed:1.5, dmg:9, reach:54, windup:400, cd:1100, score:300, special:'charge', chargeLine:'HONK HONK!!', chargeDmg:12,
              quips:['MOVE IT!','THE 405 TOOK 3 HOURS!','LEARN TO MERGE!']},
  lobbyist:  {name:'LOBBYIST', hp:46, speed:1.4, dmg:7, reach:50, windup:380, cd:1100, score:300, swingLine:['QUID PRO QUO!'],
              quips:["LET'S DO LUNCH",'I REPRESENT INTERESTS']},
  clerk:     {name:'DMV CLERK', hp:42, speed:0.9, dmg:6, reach:50, windup:440, cd:1300, score:300, special:'throw', proj:'ticket', throwLine:'TAKE A NUMBER!',
              quips:['WRONG FORM.','NEXT! ...NOT YOU.','WE CLOSE AT 2']},
  consultant:{name:'RAIL CONSULTANT', hp:56, speed:1.4, dmg:8, reach:52, windup:400, cd:1100, score:350, swingLine:['BILLABLE!'],
              quips:['PHASE 2 STUDY!',"THAT'LL BE $40M",'SCOPE CREEP!']},
  // lobbers keep their distance ("range") and throw in an arc, never farther than LOB.reach
  ipabro:    {name:'IPA BRO', hp:36, speed:1.5, dmg:5, reach:48, windup:400, cd:1500, score:300, range:240, special:'lob', proj:'beer',
              throwLine:['WANNA TRY MY NEW MICROBREW?','WANNA TRY MY NEW MICROBREW?',"IT'S TRIPLE HOPPED!"], quips:['NOTES OF PINE AND REGRET','I DO MY OWN CANNING','YOU DRINK LAGER?!']},
  steve:     {name:'SKID ROW STEVE', hp:40, speed:1.4, dmg:6, reach:48, windup:400, cd:1500, score:300, range:240, special:'lob', proj:'empty',
              throwLine:['THIS ONE\'S EMPTY!','TOO MANY IPAS!','RECYCLE THIS!'], quips:['SOME BRO IN SAN DIEGO KEPT HANDING ME THESE!','TASTES LIKE A PINE TREE!','I USED TO BE A SCREENWRITER!','THIS SIDEWALK IS $3,000 A MONTH!','I HAD A TWO-BEDROOM ONCE!']},
  winemom:   {name:'WINE MOM', hp:34, speed:1.5, dmg:5, reach:48, windup:400, cd:1500, score:300, range:240, special:'lob', proj:'wine', looks:['winemom','winemomBlue','winemomPurple'],
              throwLine:['THIS IS FROM NAPA!','THIS IS FROM NAPA!',"IT'S A CRISP ROSE!"], quips:["IT'S FIVE O'CLOCK IN SONOMA!","MOMMY'S TALKING!",'I NEED TO SPEAK TO YOUR MANAGER!','THE KIDS ARE AT SOCCER!']},
  extra:     {name:'EXTRA', hp:16, speed:1.9, dmg:4, reach:46, windup:320, cd:900, score:100, quips:['RHUBARB RHUBARB','(MUMBLING)','IS THIS UNION?']},
};
// Bosses. "moves" are special attacks picked at random when off cooldown.
// "drivers": under that share of his health, a car comes through a random lane every so many ms; selfDmg is what it does to him.
const BOSSES = {
  zonie:     {name:'THE ZONIE', char:'zonie', hp:250, speed:1.5, dmg:9, reach:96, windup:460, cd:1000, score:4000, scale:3.6, boss:true, retreat:0.25,
              moves:['golfswing','teeoff','divot','golfswing','summon'], summon:{type:'ipabro', line:"WHERE'S THAT MICROBREW?!", max:3}, quips:["IT'S A DRY HEAT!",'WE COME EVERY SUMMER!',"IT'S 118 BACK IN PHOENIX!",'YOU CALL THIS PARKING?'],
              quote:'"I DROVE SIX HOURS FROM ARIZONA. I\'M PLAYING THROUGH."'},
  vc:        {name:'THE VC', char:'vc', hp:280, speed:1.6, dmg:10, reach:58, windup:420, cd:900, score:5000, scale:3.6, boss:true, retreat:0.25,
              moves:['termsheets','pivot','summon'], summon:{type:'zombie', line:'SERIES Z FUNDING!'}, quote:'"I\'D VALUE YOUR FACE AT ZERO. PRE-MONEY."'},
  showrunner:{name:'THE SHOWRUNNER', char:'showrunner', hp:300, speed:1.5, dmg:10, reach:58, windup:420, cd:950, score:6000, scale:3.6, boss:true,
              pivotLine:'ACTION!', moves:['summon','shout','shout'], summon:{type:'extra', line:'WE NEED EXTRAS!'}, quote:'"THIS FIGHT NEEDS A REBOOT. AND A REBOOT OF THE REBOOT."'},
  supervisor:{name:'THE DMV SUPERVISOR', char:'supervisor', hp:320, speed:1.2, dmg:12, reach:60, windup:480, cd:1000, score:7000, scale:3.7, boss:true,
              moves:['tickets','closed','stamp','stamp'], drivers:{below:0.5, every:13000, selfDmg:20, line:'NOW SERVING: UNINSURED DRIVER!'}, quote:'"YOU\'RE IN THE WRONG LINE. ALL LINES ARE THE WRONG LINE."'},
  taxman:    {name:'GOVERNOR SLICK: TAX COLLECTOR', char:'governor', hp:340, speed:1.7, dmg:9, reach:60, windup:400, cd:850, score:20000, scale:3.7, boss:true, retreat:0.2, tax:true,
              moves:['taxbills','audit','fullstop','taxbills'], lizardAt:0.5, lizardMoves:['tongue','tail','taxbills','tongue','audit','tail'], quips:['PERIOD. FULL STOP.','PAY YOUR FAIR SHARE!',"IT'S NOT A TAX. IT'S A FEE!",'THERE IS ALSO A FEE ON THE TAX!'],
              quote:'"THE RICH SEND THEIR REGARDS. AND THEIR LAWYERS."'},
  governor:  {name:'GOVERNOR SLICK', char:'governor', hp:640, speed:1.5, dmg:11, reach:60, windup:380, cd:850, score:50000, scale:3.7, boss:true, retreat:0.2,
              moves:['podium','teleprompter','teleprompter'], summon:{voters:3, line:'VOTERS, SHIELD ME FROM RECALL!', max:3}, quote:'"YOU WANT MY SIGNATURE? I SOLVED THE HOUSING CRISIS WITH IT. I SIGNED A COMMITTEE."'},
};
// Every hit from a boss with tax:true also takes this share of Hank's points (at least min, never below zero)
const TAX = { rate:0.12, min:1000 };
// What the leftover points buy in the ending: first row Hank can afford
const HOUSES = [ [150000,'3 BED, 2 BATH AND AN ACTUAL YARD'], [90000,'A STARTER HOME. IT HAS A DOOR.'], [40000,'HALF A DUPLEX. THE GOOD HALF.'], [0,'A TENT. BUT A TAX-FREE TENT.'] ];
// Rail station fight: he stays human. 2 = his voters arrive, 3 = the viaduct collapses. (The lizard comes out at the border: taxman.lizardAt)
const GOV_PHASE_MOVES = { 2:['summon','podium','teleprompter','pivot'], 3:['bubbles','teleprompter','summon','pivot','bubbles'] };
// Falls in once when the boss drops to "at" of his health; touching it gives back "heal" of his full health. Hank can smash it first.
const BOSS_PICKUP = { at:0.5, heal:0.5, hits:3, rush:1.7,
  sugar:   {tex:'i_sugar', label:'BOOGER SUGAR', want:'MY BOOGER SUGAR!!', got:"I'VE GOT NINE SEASONS OF IDEAS!!", bits:[0xffffff,0xe8f0ff,0xd0d8e8]},
  appidea: {tex:'i_appidea', label:'NEW APP IDEA', want:'NEW APP IDEA!!', got:"IT'S UBER, BUT FOR WALKING!!", bits:[0x40c0ff,0xffe14a,0x202028]} };

const PROJ = {
  golfball:    {tex:'p_golfball', dmg:7, speed:8, z:60},
  termsheet:   {tex:'p_termsheet', dmg:7, speed:6.5, z:70},
  ticket:      {tex:'p_ticket', dmg:3, speed:5.5, z:70, stun:1300},
  beer:        {tex:'p_beer', dmg:7, splash:[0x9a5a1a,0xf0c040,0xfff4d0]},
  empty:       {tex:'p_empty', dmg:7, splash:[0xc08040,0xe0b070,0xf4e8b0]},   // IPA Bro's bottles, after Steve is done with them
  wine:        {tex:'p_wine', dmg:7, splash:[0x9a1840,0xd04070,0xe8f4ff]},
  taxbill:     {tex:'p_taxbill', dmg:7, speed:6.5, z:68},
  teleprompter:{tex:'p_teleprompter', dmg:12, speed:7, z:60, kd:true, spin:true},
};
// Lobbed throws: launch angle in degrees, gravity per frame, height of the hand, longest throw (1/3 of the screen),
// and the damage to any non-boss enemy they hit on the way
const LOB = { angle:50, gravity:0.3, z:75, reach:320, allyDmg:12 };
const ITEMS = {
  toast:   {tex:'i_toast', heal:25, label:'$18 AVOCADO TOAST'},
  smoothie:{tex:'i_smoothie', heal:15, label:'$14 KALE SMOOTHIE'},
  burrito: {tex:'i_burrito', heal:50, label:'MISSION BURRITO!'},
  taco:    {tex:'i_taco', heal:50, label:'STREET TACO!'},
  caliburrito:{tex:'i_caliburrito', heal:Infinity, label:'CALIFORNIA BURRITO!!'},   // full heal
  almonds: {tex:'i_almonds', heal:20, label:'ALMONDS (1 GAL WATER EA.)'},
  narcan:  {tex:'i_narcan', narcan:true, label:'NARCAN'},   // carried until a zombie touches you; also works on the ground
  receipt: {tex:'i_receipt', score:1000, label:'GAS RECEIPT: $7.89/GAL'},
  coin:    {tex:'i_coin', score:2000, label:'CRYPTO (DOWN 40%)'},
  lease:   {tex:'i_lease', score:5000, label:'RENT-CONTROLLED LEASE!!'},
};
const NARCAN_HEAL = 10;   // HP you get for each zombie cured
const CURES_PER_LIFE = 3; // every this many cured zombies = one extra life
const PROPS = { trash:{tex:'pr_trash',hp:2}, newsbox:{tex:'pr_newsbox',hp:2}, meter:{tex:'pr_meter',hp:1},
                crate:{tex:'pr_crate',hp:2}, barrel:{tex:'pr_barrel',hp:2}, cone:{tex:'pr_cone',hp:1},
                cooler:{tex:'pr_cooler',hp:1} };
const DECOR = { tent:'d_tent', tent2:'d_tent2', cart:'d_cart', cone:'pr_cone', tumble:'d_tumble', barrier:'d_barrier', car:'d_car' };

// Player attack table: 3-hit combo
const ATK = [null,
  {pose:'punch1', dur:210, a0:45,  a1:120, dmg:5,  reach:70},
  {pose:'punch2', dur:240, a0:55,  a1:130, dmg:6,  reach:76},
  {pose:'kick',   dur:400, a0:100, a1:200, dmg:12, reach:90, kd:true, heavy:true}];
const JUMPKICK = {dmg:11, reach:84, kd:true, heavy:true, lane:26, ztol:95};

// Music: midi note arrays (0 = rest), drum strings k=kick s=snare h=hat x=kick+hat
const SONGS = [
  {bpm:116, bass:[45,0,45,0,48,0,45,0,43,0,43,0,47,0,43,0], lead:[69,0,0,72,0,0,74,0,72,0,0,69,0,67,0,0], drum:'k.h.s.h.k.k.s.h.'},
  {bpm:138, bass:[40,0,40,52,40,0,50,0,40,0,40,52,47,0,45,0], lead:[64,0,67,0,71,0,69,67,64,0,0,0,62,0,64,0], drum:'x.hsk.hsx.hsk.hs'},
  {bpm:150, bass:[33,33,45,33,36,36,48,36,31,31,43,31,35,35,47,35], lead:[69,0,72,74,0,76,0,74,72,0,69,0,67,0,69,0], drum:'x.hsx.hsx.hsx.ss'},
  {bpm:126, bass:[38,0,0,38,45,0,38,0,36,0,0,36,43,0,41,0], lead:[62,0,65,67,0,69,0,0,72,0,69,0,67,65,0,0], drum:'k..hs..hk.kh s.h'},
  {bpm:146, bass:[36,36,48,36,39,39,51,39,41,41,53,41,43,43,55,43], lead:[72,0,75,0,79,0,77,75,74,0,72,0,70,0,72,0], drum:'x.hsx.hsx.hsx.hs'},
  {bpm:162, bass:[42,42,54,42,42,54,45,47,42,42,54,42,50,49,47,45], lead:[78,0,0,81,0,0,83,0,81,0,78,0,76,0,73,0], drum:'xkhsxkhsxkhsxsss'},
  {bpm:120, bass:[48,0,55,0,53,0,55,0,48,0,55,0,57,0,55,0], lead:[72,76,79,84,0,79,0,0,77,81,84,0,83,0,84,0], drum:'k.h.s.h.k.h.s.hs'},
  {bpm:156, bass:[40,0,40,47,45,0,45,52,43,0,43,50,47,0,47,42], lead:[76,76,0,75,76,0,71,0,69,0,71,72,71,0,67,0], drum:'k.s.kks.k.s.kksh'},   // surf
];

// ===================== GLOBAL STATE =====================
const GAME = {stage:0, cured:0, taxed:0, score:0, lives:START_LIVES, hi:0, continues:0};
try { GAME.hi = +localStorage.getItem('efca_hi') || 0; } catch(e) {}
function saveHi(){ if (GAME.score > GAME.hi){ GAME.hi = GAME.score; try{ localStorage.setItem('efca_hi', GAME.hi); }catch(e){} } }

// ===================== HELPERS =====================
const clamp = (v,a,b) => v<a ? a : v>b ? b : v;
const rnd = (a,b) => a + Math.random()*(b-a);
const pick = a => a[Math.floor(Math.random()*a.length)];
const FONT = '"Courier New",Courier,monospace';
function T(size, color='#fff', extra={}) {
  return Object.assign({fontFamily:FONT, fontSize:size+'px', fontStyle:'bold', color, stroke:'#000',
    strokeThickness:Math.max(3, Math.round(size/5)), align:'center'}, extra);
}
function shade(c,f){ const r=Math.min(255,Math.round(((c>>16)&255)*f)), g=Math.min(255,Math.round(((c>>8)&255)*f)), b=Math.min(255,Math.round((c&255)*f)); return (r<<16)|(g<<8)|b; }
function lerpC(a,b,t){ const ar=a>>16&255,ag=a>>8&255,ab=a&255,br=b>>16&255,bg=b>>8&255,bb=b&255;
  return (Math.round(ar+(br-ar)*t)<<16)|(Math.round(ag+(bg-ag)*t)<<8)|Math.round(ab+(bb-ab)*t); }
let _seed = 1; const sr = () => { _seed = (_seed*16807) % 2147483647; return (_seed-1)/2147483646; };
function frontHit(a,t,rmin,rmax,lane=20,ztol=40){ const dx=(t.x-a.x)*a.face; return dx>=rmin && dx<=rmax && Math.abs(t.y-a.y)<=lane && Math.abs(t.z-a.z)<=ztol; }
function ui(o){ o.setScrollFactor(0); return o; }

// ===================== AUDIO (Web Audio) =====================
const AudioFX = {
  ctx:null, master:null, sfxG:null, musG:null, muted:false, nb:null,
  init(){
    if (this.ctx) return;
    try {
      const C = window.AudioContext || window.webkitAudioContext; this.ctx = new C();
      this.master = this.ctx.createGain(); this.master.gain.value = 0.6; this.master.connect(this.ctx.destination);
      this.sfxG = this.ctx.createGain(); this.sfxG.gain.value = 0.9; this.sfxG.connect(this.master);
      this.musG = this.ctx.createGain(); this.musG.gain.value = 0.2; this.musG.connect(this.master);
      const len = this.ctx.sampleRate*2; this.nb = this.ctx.createBuffer(1,len,this.ctx.sampleRate);
      const d = this.nb.getChannelData(0); for (let i=0;i<len;i++) d[i] = Math.random()*2-1;
    } catch(e){ this.ctx = null; }
  },
  resume(){ this.init(); if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); },
  toggleMute(){ this.muted = !this.muted; if (this.master) this.master.gain.value = this.muted ? 0 : 0.6; },
  tone(f,dur,type='square',vol=0.2,to=null,delay=0,dest=null,at=null){
    const c=this.ctx; if(!c) return; const t=at!==null?at:c.currentTime+delay;
    const o=c.createOscillator(), g=c.createGain(); o.type=type; o.frequency.setValueAtTime(f,t);
    if (to) o.frequency.exponentialRampToValueAtTime(Math.max(20,to), t+dur);
    g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.0008,t+dur);
    o.connect(g); g.connect(dest||this.sfxG); o.start(t); o.stop(t+dur+0.03);
  },
  noise(dur,vol=0.3,freq=1500,delay=0,type='lowpass',dest=null,at=null){
    const c=this.ctx; if(!c) return; const t=at!==null?at:c.currentTime+delay;
    const s=c.createBufferSource(); s.buffer=this.nb; const f=c.createBiquadFilter(); f.type=type; f.frequency.value=freq;
    const g=c.createGain(); g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur);
    s.connect(f); f.connect(g); g.connect(dest||this.sfxG); s.start(t, Math.random()*0.8); s.stop(t+dur+0.03);
  },
  swing(){ this.noise(0.07,0.12,4500,0,'highpass'); },
  hit(){ this.noise(0.12,0.5,2200); this.tone(240,0.09,'square',0.18,70); },
  heavy(){ this.noise(0.25,0.6,900); this.tone(150,0.25,'square',0.28,35); },
  thud(){ this.noise(0.1,0.35,700); this.tone(110,0.08,'triangle',0.2,60); },
  jump(){ this.tone(260,0.14,'square',0.1,620); },
  land(){ this.noise(0.06,0.22,500); },
  special(){ this.tone(180,0.5,'sawtooth',0.22,1400); this.noise(0.45,0.35,3000); this.tone(90,0.4,'square',0.2,40,0.05); },
  pickup(){ this.tone(660,0.07,'square',0.14); this.tone(990,0.14,'square',0.14,null,0.07); },
  breakProp(){ this.noise(0.25,0.45,1600); this.tone(400,0.12,'square',0.12,120); },
  stun(){ for(let i=0;i<4;i++) this.tone(1500-i*200,0.09,'triangle',0.12,null,i*0.08); },
  coin(){ this.tone(988,0.08,'square',0.15); this.tone(1319,0.35,'square',0.15,null,0.08); },
  select(){ this.tone(520,0.06,'square',0.12); },
  beep(){ this.tone(880,0.12,'square',0.15); },
  roar(){ this.tone(110,0.9,'sawtooth',0.3,38); this.noise(0.9,0.3,500); this.tone(70,0.9,'square',0.2,30,0.05); },
  explode(){ this.noise(0.6,0.65,700); this.tone(90,0.5,'sine',0.45,28); },
  groan(){ this.tone(140,0.5,'sawtooth',0.1,90); },
  dash(){ this.noise(0.3,0.2,2500,0,'bandpass'); this.tone(300,0.25,'square',0.08,900); },
  charge(){ this.tone(400,0.7,'triangle',0.1,2400); },
  flash(){ this.noise(0.15,0.4,6000,0,'highpass'); this.tone(2400,0.2,'sine',0.15,800); },
  tongue(){ this.tone(900,0.25,'sawtooth',0.12,200); this.noise(0.2,0.2,3000,0,'bandpass'); },
  whoosh(){ this.noise(0.35,0.35,1200,0,'bandpass'); },
  pop(){ this.tone(700,0.08,'square',0.15,1400); },
  clank(){ this.tone(1800,0.12,'square',0.1,1200); this.tone(2600,0.1,'square',0.06); },
  die(){ this.tone(400,0.9,'square',0.2,60); },
  horn(){ [0,0.22].forEach(d=>{ this.tone(415,0.16,'square',0.14,null,d); this.tone(523,0.16,'square',0.14,null,d); }); },
  rumble(){ this.noise(0.9,0.4,180); },
  fanfare(){ [72,76,79,84,79,84].forEach((m,i)=>this.tone(440*Math.pow(2,(m-69)/12), i===5?0.6:0.13,'square',0.13,null,i*0.13)); },
};
const Music = {
  timer:null, step:0, song:null, nextT:0, idx:-1,
  play(i){
    if (!AudioFX.ctx) return; if (this.idx===i && this.timer) return;
    this.stop(); this.idx=i; this.song=SONGS[i]; this.step=0; this.nextT=AudioFX.ctx.currentTime+0.08;
    this.timer = setInterval(()=>this.tick(), 25);
  },
  stop(){ if (this.timer) clearInterval(this.timer); this.timer=null; this.idx=-1; },
  duck(on){ if (AudioFX.musG) AudioFX.musG.gain.value = on ? 0.04 : 0.2; },
  tick(){
    const c=AudioFX.ctx, s=this.song; if(!c||!s) return; const sd=60/s.bpm/4;
    while (this.nextT < c.currentTime + 0.12){
      const i=this.step%16, t=this.nextT, M=AudioFX.musG, mf=m=>440*Math.pow(2,(m-69)/12);
      if (s.bass[i]) AudioFX.tone(mf(s.bass[i]), sd*0.9, 'square', 0.16, null, 0, M, t);
      const bar = Math.floor(this.step/16)%4;
      if (s.lead[i] && bar!==3) AudioFX.tone(mf(s.lead[i]+(bar===2?-2:0)), sd*1.6, 'triangle', 0.13, null, 0, M, t);
      const d = s.drum[i];
      if (d==='k'||d==='x'){ AudioFX.tone(150,0.12,'sine',0.5,40,0,M,t); }
      if (d==='s'){ AudioFX.noise(0.1,0.28,1800,0,'highpass',M,t); }
      if (d==='h'||d==='x'){ AudioFX.noise(0.03,0.1,7000,0,'highpass',M,t); }
      this.nextT += sd; this.step++;
    }
  }
};

// ===================== INPUT =====================
const TOUCH = {};
class Controls {
  constructor(sc){
    this.k = sc.input.keyboard.addKeys('UP,DOWN,LEFT,RIGHT,W,A,S,D,J,K,L,P,ENTER,SPACE,M,Z,X,C,ESC');
    this.prev = {}; this.cur = {}; this.pressed = {}; this.latch = {};
    // latch every key-down so a tap shorter than one frame still counts
    for (const n in this.k) this.k[n].on('down', ()=>{ this.latch[n]=true; });
  }
  update(){
    const k=this.k, t=TOUCH;
    const cur = {
      left: k.LEFT.isDown||k.A.isDown||!!t.left, right: k.RIGHT.isDown||k.D.isDown||!!t.right,
      up: k.UP.isDown||k.W.isDown||!!t.up, down: k.DOWN.isDown||k.S.isDown||!!t.down,
      j: k.J.isDown||k.Z.isDown||!!t.j, k: k.K.isDown||k.X.isDown||k.SPACE.isDown||!!t.k, l: k.L.isDown||k.C.isDown||!!t.l,
      start: k.ENTER.isDown||k.SPACE.isDown||!!t.start, pause: k.P.isDown||k.ESC.isDown||!!t.pause, mute: k.M.isDown,
    };
    const jd = this.latch; this.latch = {};
    const tapped = { left:jd.LEFT||jd.A, right:jd.RIGHT||jd.D, up:jd.UP||jd.W, down:jd.DOWN||jd.S, j:jd.J||jd.Z, k:jd.K||jd.X||jd.SPACE,
      l:jd.L||jd.C, start:jd.ENTER||jd.SPACE, pause:jd.P||jd.ESC, mute:jd.M };
    this.pressed = { enter: !!jd.ENTER }; for (const n in cur) this.pressed[n] = (cur[n] && !this.prev[n]) || !!tapped[n];
    this.prev = cur; this.cur = cur;
    if (this.pressed.mute) AudioFX.toggleMute();
  }
}
class TouchPad {
  constructor(sc, menu=false){
    this.on = sc.sys.game.device.input.touch; if (!this.on) return;
    sc.input.addPointer(3);
    const mk = (x,y,r,label,key) => {
      const c = sc.add.circle(x,y,r,0xffffff,0.14).setStrokeStyle(3,0xffffff,0.45).setScrollFactor(0).setDepth(4000).setInteractive();
      sc.add.text(x,y,label,T(r>36?24:18,'#fff')).setOrigin(0.5).setScrollFactor(0).setDepth(4001).setAlpha(0.8);
      const set = v => { TOUCH[key]=v; c.setFillStyle(0xffffff, v?0.42:0.14); };
      c.on('pointerdown',()=>{ AudioFX.resume(); set(1); }); c.on('pointerup',()=>set(0)); c.on('pointerout',()=>set(0));
    };
    if (menu){ mk(W-80,H-80,44,'START','start'); }
    else {
      mk(80,440,34,'◀','left'); mk(220,440,34,'▶','right'); mk(150,380,34,'▲','up'); mk(150,500,34,'▼','down');
      mk(800,470,42,'J','j'); mk(890,400,38,'K','k'); mk(810,380,30,'L','l'); mk(W-40,100,22,'II','pause');
    }
    sc.events.once('shutdown', ()=>{ for (const k in TOUCH) TOUCH[k]=0; });
  }
}

// ===================== PROCEDURAL ART =====================
const CHARS = {
  hero:      {skin:0xf0c08a, hair:0x3b2412, hairStyle:'short', shirt:0xf4f4f4, sleeveless:true, pants:0x2f5597, shoes:0x8a3a1a, band:0xe02828, acc:['headband']},
  zombie:    {skin:0x93a67f, hair:0x333333, hairStyle:'hood', shirt:0x4b4b57, pants:0x3d3a2c, shoes:0x2a2a2a, acc:['zombieArms','torn']},
  cured:     {skin:0xe8b48c, hair:0x4a3020, hairStyle:'short', shirt:0x4b4b57, pants:0x3d3a2c, shoes:0x2a2a2a, acc:['torn']},   // zombie after narcan
  techbro:   {skin:0xf2cba6, hair:0xd2a640, hairStyle:'short', shirt:0x9fc1e0, vest:0x2b2e3a, pants:0xc2b08c, shoes:0xf4f4f4, acc:['vest','airpods','scooter'], glide:true},
  goblin:    {skin:0x7cbf4a, hair:0x223311, hairStyle:'bald', shirt:0x8b5a2b, pants:0x5a3a1a, shoes:0x3a2a1a, acc:['ears','bignose']},
  gang:      {skin:0xc68642, hair:0x111111, hairStyle:'cap', capc:0x1d2b6b, shirt:0x7a2222, pants:0x262626, shoes:0xeeeeee, acc:['bandana','flannel']},
  gang2:     {skin:0x8d5524, hair:0x111111, hairStyle:'mohawk', shirt:0x222222, pants:0x3a3a5a, shoes:0x111111, acc:['chain']},
  influencer:{skin:0xf5d2b5, hair:0xf2e27a, hairStyle:'long', shirt:0xff6ec7, pants:0xf6f6f6, shoes:0xff6ec7, acc:['ringlight','sunglasses']},
  rager:     {skin:0xe3a077, hair:0x5a3a1a, hairStyle:'bald', shirt:0xd23b3b, pants:0x6b6b5b, shoes:0x333333, acc:['wheel']},
  lobbyist:  {skin:0xf0c8a0, hair:0x9a9a9a, hairStyle:'slick', shirt:0x2b2b3d, pants:0x2b2b3d, shoes:0x111111, tie:0xd4af37, acc:['suit','tie','briefcase']},
  clerk:     {skin:0xd4a27f, hair:0x6a4a2a, hairStyle:'bun', shirt:0x9aa58a, pants:0x50505a, shoes:0x3a3a3a, acc:['glasses','lanyard']},
  consultant:{skin:0xf0c090, hair:0x333333, hairStyle:'short', shirt:0x4a6a9a, pants:0x3a3a3a, shoes:0x5a3a1a, acc:['hivis','hardhat','clipboard']},
  tourist:   {skin:0xf0c8a0, hair:0x8a6a4a, hairStyle:'short', shirt:0x3fb8b0, pants:0xc8b080, shoes:0x7a5230, shorts:true, acc:['hawaiian','sunhat','camera','socks','map']},
  sunburn:   {skin:0xe8604a, hair:0xe8d080, hairStyle:'short', shirt:0xe8604a, sleeveless:true, pants:0x2a8ad0, shoes:0xf0d040, shorts:true, acc:['tube','sunglasses','nosezinc']},
  shutterbug:{skin:0xd8a478, hair:0x4a2a1a, hairStyle:'long', shirt:0xffd84a, pants:0xf4f4f4, shoes:0xd04a7a, shorts:true, acc:['hawaiian','sunhat','bigcam']},
  zonie:     {skin:0xc8724a, hair:0xe8e8e8, hairStyle:'cap', capc:0xffffff, shirt:0xe0401c, pants:0xe8dcc0, shoes:0xffffff, shorts:true, wide:true, acc:['hawaiian','sunglasses','moustache','belt','socks','club']},
  ipabro:    {skin:0xf0c8a0, hair:0x7a3a1a, hairStyle:'short', shirt:0xb03828, pants:0x34405a, shoes:0x6a4020, beard:0x7a3a1a, beanie:0x3a6a5a, acc:['flannel','beard','beanie','glasses','bottle']},
  steve:     {skin:0xc89068, hair:0x9a9488, hairStyle:'long', shirt:0x5a6444, pants:0x4a4238, shoes:0x6a5a48, beard:0xa8a298, beanie:0xa04a28, acc:['torn','beard','beanie','empty']},
  winemom:   {skin:0xf4d0b0, hair:0xffe030, hairStyle:'long', shirt:0xe88aa8, vest:0xf4ead8, pants:0x2a2a34, shoes:0xf4f4f4, acc:['vest','sunglasses','wine']},
  winemomBlue:  {skin:0xf4d0b0, hair:0x2f7cf0, hairStyle:'long', shirt:0xe88aa8, vest:0xf4ead8, pants:0x2a2a34, shoes:0xf4f4f4, acc:['vest','sunglasses','wine']},
  winemomPurple:{skin:0xf4d0b0, hair:0x9a3fd8, hairStyle:'long', shirt:0xe88aa8, vest:0xf4ead8, pants:0x2a2a34, shoes:0xf4f4f4, acc:['vest','sunglasses','wine']},
  extra:     {skin:0xb8b8b8, hair:0x707070, hairStyle:'short', shirt:0x909090, pants:0x6a6a6a, shoes:0x505050, acc:[]},
  vc:        {skin:0xf2cba6, hair:0x8a6a4a, hairStyle:'short', shirt:0xf0f0f0, vest:0x1d3557, pants:0x3a3a3a, shoes:0x8a5a2a, acc:['vest','sunglasses','airpods']},
  showrunner:{skin:0xe0b090, hair:0x222222, hairStyle:'short', shirt:0x151515, pants:0x151515, shoes:0x6a3a1a, beret:0x8b0a2a, acc:['beret','scarf','megaphone']},
  supervisor:{skin:0xc08860, hair:0x5a5a5a, hairStyle:'short', shirt:0x6d7a5a, pants:0x3a3a44, shoes:0x222222, acc:['glasses','lanyard','visor']},
  governor:  {skin:0xd9d4a0, hair:0x262626, hairStyle:'slick', shirt:0x34447a, pants:0x34447a, shoes:0x111111, tie:0xc81e1e, acc:['suit','tie','shine','slitEye']},
  lizard:    {skin:0x4f9e3c, hair:0x2f6e24, hairStyle:'crest', shirt:0x4f9e3c, sleeveless:true, belly:0xcfd67a, pants:0x34447a, shoes:0x3a6a2a, acc:['tail','slitEye','scales','belly','torn']},
};
const POSES = ['idle','walk1','walk2','punch1','punch2','kick','jump','jkick','hurt','windup','grab','special','crouch'];

function drawFigure(g, s, pose){
  const O = s.wide ? 24 : 8, A = s.acc || [];   // wide = extra canvas either side for long weapons
  const R = (x,y,w,h,c) => { g.fillStyle(c,1); g.fillRect(x+O,y,w,h); };
  let bx=0, by=0, hx=0, legs='stand', aF='rest', aB='rest', eyesClosed=false;
  switch(pose){
    case 'walk1': legs='walk1'; break;
    case 'walk2': legs='walk2'; break;
    case 'punch1': aF='jab'; aB='guard'; bx=1; break;
    case 'punch2': aF='punch'; aB='back'; bx=2; legs='lunge'; break;
    case 'kick': legs='kick'; aF='guard'; bx=-1; break;
    case 'jump': legs='tuck'; aF='up'; aB='up'; break;
    case 'jkick': legs='flykick'; aF='guard'; aB='back'; bx=-1; break;
    case 'hurt': hx=-2; bx=-2; aF='flail'; aB='flail'; eyesClosed=true; break;
    case 'windup': aF='windup'; bx=-2; hx=-1; legs='wide'; break;
    case 'grab': aF='grab'; aB='grab'; bx=1; legs='wide'; break;
    case 'special': aF='spread'; aB='spread'; legs='wide'; break;
    case 'crouch': legs='crouch'; by=7; aF='guard'; break;
  }
  if (A.includes('zombieArms') && (pose==='idle'||pose==='walk1'||pose==='walk2')){ aF='grab'; aB='grab'; }
  if (s.glide && ['walk1','walk2','wide','lunge'].includes(legs)) legs='stand';
  const skin=s.skin, sk2=shade(skin,0.78), shirt=s.shirt, sh2=shade(shirt,0.72), pants=s.pants, p2=shade(pants,0.72), shoe=s.shoes;
  const slv=s.sleeveless?skin:shirt, slv2=s.sleeveless?sk2:sh2;
  function arm(kind, back){
    const c1=back?slv2:slv, c2=back?sk2:skin, sx=(back?10:19)+bx, sy=14+by;
    switch(kind){
      case 'rest': R(sx,sy,3,6,c1); R(sx,sy+6,3,6,c2); break;
      case 'guard': R(sx,sy,3,4,c1); R(sx+2,sy-3,3,6,c2); break;
      case 'jab': R(sx+1,sy+1,5,3,c1); R(sx+6,sy+1,4,3,c2); R(sx+9,sy,3,5,c2); break;
      case 'punch': R(sx+1,sy+1,6,3,c1); R(sx+7,sy+1,5,3,c2); R(sx+11,sy,4,5,c2); break;
      case 'back': R(sx-5,sy+1,6,3,c1); R(sx-8,sy,4,5,c2); break;
      case 'up': R(sx,sy-4,3,5,c1); R(sx,sy-8,3,4,c2); break;
      case 'flail': R(sx-2,sy-5,3,6,c1); R(sx-4,sy-8,3,4,c2); break;
      case 'windup': R(sx-6,sy-2,7,3,c1); R(sx-9,sy-4,4,5,c2); break;
      case 'grab': R(sx+1,sy+2,6,3,c1); R(sx+7,sy+2,6,3,c2); break;
      case 'spread': if (back){ R(sx-9,sy-2,10,3,c1); R(sx-12,sy-4,4,5,c2); } else { R(sx+1,sy-2,10,3,c1); R(sx+11,sy-4,4,5,c2); } break;
    }
  }
  if (A.includes('scooter')){ R(3,44,36,2,0xa0a8b0); R(4,45,5,3,0x151515); R(33,45,5,3,0x151515); R(35,22,2,23,0xa0a8b0); R(32,21,8,2,0x333333); }
  if (A.includes('tail')){ const tc=shade(skin,0.8); R(1,29,12,5,tc); R(-2,32,5,4,tc); R(3,30,8,1,shade(skin,1.15)); }
  arm(aB, true);
  const leg = (x,y,h,c) => { R(x,y,4,h,c); if (s.shorts && h>8){ R(x,y+8,4,h-8,c===p2?sk2:skin); if (A.includes('socks')) R(x,y+h-4,4,4,0xf4f4f4); } R(x,y+h,6,3,shoe); };
  switch(legs){
    case 'stand': leg(11,27,18,p2); leg(17,27,18,pants); break;
    case 'walk1': leg(8,27,18,p2); leg(20,27,18,pants); break;
    case 'walk2': leg(13,27,18,p2); leg(16,27,15,pants); break;
    case 'lunge': leg(8,27,18,p2); leg(21,27,18,pants); break;
    case 'wide': leg(8,27,18,p2); leg(20,27,18,pants); break;
    case 'kick': leg(10,27,18,p2); R(18,25,13,5,pants); R(30,22,4,8,shoe); break;
    case 'tuck': leg(11,27,9,p2); R(17,27,4,5,pants); R(17,31,7,4,pants); R(23,31,3,7,shoe); break;
    case 'flykick': leg(10,27,8,p2); R(18,27,12,5,pants); R(29,25,5,8,shoe); break;
    case 'crouch': R(10,34,5,11,p2); R(9,45,6,3,shoe); R(17,34,7,5,pants); R(20,38,4,7,pants); R(19,45,6,3,shoe); break;
  }
  const tx=11+bx, ty=13+by;
  R(tx,ty,10,14,shirt); R(tx,ty,2,14,sh2);
  if (s.sleeveless && !A.includes('belly')) R(tx+3,ty,5,2,skin);
  R(tx,ty+13,10,1,shade(pants,0.55));
  if (A.includes('vest')){ R(tx,ty,10,13,s.vest); R(tx+7,ty,2,13,shirt); R(tx,ty,2,13,shade(s.vest,0.7)); }
  if (A.includes('flannel')){ for (let i=0;i<5;i++) R(tx,ty+i*3,10,1,shade(shirt,0.6)); R(tx+7,ty,2,13,0x222222); }
  if (A.includes('suit')){ R(tx+6,ty,3,6,0xf4f4f4); R(tx+5,ty,1,7,shade(shirt,0.6)); }
  if (A.includes('tie')) R(tx+7,ty+1,2,10,s.tie);
  if (A.includes('shine')) R(tx+3,ty+2,1,9,shade(shirt,1.6));
  if (A.includes('hivis')){ R(tx,ty,10,13,0xff8a00); R(tx,ty+5,10,1,0xeeeeee); R(tx,ty+9,10,1,0xeeeeee); }
  if (A.includes('lanyard')){ R(tx+6,ty,1,7,0x2a4ad0); R(tx+5,ty+7,3,4,0xffffff); }
  if (A.includes('scarf')){ R(tx+1,ty-1,9,3,0xc03030); R(tx+2,ty+2,2,5,0xc03030); }
  if (A.includes('chain')){ R(tx+3,ty+3,6,1,0xf0d040); R(tx+5,ty+4,2,2,0xf0d040); }
  if (A.includes('hawaiian')){ [[1,1,0xfff06a],[6,3,0xffffff],[2,5,0xffffff],[5,8,0xfff06a],[1,10,0x6ae08a],[8,10,0xffffff],[8,0,0x6ae08a]].forEach(([x,y,c])=>R(tx+x,ty+y,2,2,c)); }
  if (A.includes('belt')){ R(tx,ty+12,10,2,0x5a3418); R(tx+6,ty+12,3,2,0xd4af37); }
  if (A.includes('camera')){ R(tx+3,ty,1,6,0x222222); R(tx+8,ty,1,6,0x222222); R(tx+3,ty+6,7,4,0x222222); R(tx+7,ty+7,2,2,0x9ad0ff); }
  if (A.includes('tube')){ R(tx-3,ty+9,16,5,0xffd23a); for (let i=0;i<4;i++) R(tx-2+i*4,ty+9,2,5,0xff6a9a); R(tx+13,ty+4,3,6,0xffd23a); R(tx+15,ty+5,3,2,0xff8a20); R(tx+14,ty+5,1,1,0x111111); }
  if (A.includes('torn')){ R(tx+3,ty+6,2,2,sh2); R(tx+6,ty+10,2,1,sh2); }
  if (A.includes('belly')) R(tx+5,ty+2,5,10,s.belly);
  if (A.includes('scales')){ const c=shade(skin,0.7); R(tx+2,ty+3,1,1,c); R(tx+3,ty+7,1,1,c); R(tx+2,ty+11,1,1,c); }
  R(14+bx+Math.round(hx/2),12+by,4,2,sk2);
  const hx0=12+bx+hx, hy=3+by;
  R(hx0,hy,8,9,skin); R(hx0,hy+8,8,1,sk2); R(hx0+2,hy+4,2,3,sk2);
  if (eyesClosed) R(hx0+5,hy+5,3,1,0x111111);
  else if (A.includes('slitEye')){ R(hx0+5,hy+4,2,2,0xffd21a); R(hx0+6,hy+4,1,2,0x111111); }
  else { R(hx0+5,hy+4,2,2,0xffffff); R(hx0+6,hy+4,1,2,0x111111); }
  R(hx0+5,hy+7,3,1,shade(skin,0.55));
  if (A.includes('bignose')) R(hx0+8,hy+4,2,3,sk2);
  const hair=s.hair;
  switch(s.hairStyle){
    case 'short': R(hx0,hy-1,8,3,hair); R(hx0,hy-1,3,6,hair); break;
    case 'long': R(hx0,hy-1,8,3,hair); R(hx0-1,hy-1,4,13,hair); break;
    case 'bald': R(hx0+3,hy,2,1,shade(skin,1.25)); break;
    case 'mohawk': R(hx0+2,hy-4,4,4,hair); R(hx0,hy,2,4,shade(hair,1.3)); break;
    case 'bun': R(hx0,hy-1,8,3,hair); R(hx0,hy-1,3,5,hair); R(hx0-2,hy-3,4,4,hair); break;
    case 'cap': R(hx0,hy-1,8,3,s.capc); R(hx0+7,hy+1,4,1,s.capc); R(hx0,hy+2,2,3,hair); break;
    case 'hood': R(hx0-1,hy-2,10,3,shirt); R(hx0-1,hy-2,3,13,shirt); R(hx0,hy-1,2,10,sh2); break;
    case 'slick': R(hx0,hy-3,9,4,hair); R(hx0,hy-3,3,8,hair); R(hx0+3,hy-3,4,1,0xffffff); break;
    case 'crest': for (let i=0;i<4;i++) R(hx0+i*2,hy-2-(i%2),2,2+(i%2),hair); R(hx0+7,hy+4,4,4,skin); R(hx0+10,hy+5,1,1,0x111111); break;
  }
  if (A.includes('headband')){ R(hx0,hy+1,8,2,s.band); R(hx0-3,hy+2,3,1,s.band); R(hx0-5,hy+3,2,1,s.band); }
  if (A.includes('sunglasses')) R(hx0+4,hy+3,5,2,0x111111);
  if (A.includes('glasses')){ R(hx0+4,hy+3,5,1,0x111111); R(hx0+4,hy+3,1,3,0x111111); }
  if (A.includes('airpods')) R(hx0+2,hy+6,1,2,0xffffff);
  if (A.includes('bandana')) R(hx0+2,hy+5,7,4,0xb02020);
  if (A.includes('ears')){ R(hx0+1,hy-3,2,6,skin); R(hx0,hy-4,1,2,skin); }
  if (A.includes('hardhat')){ R(hx0-1,hy-2,10,3,0xffd000); R(hx0+7,hy,3,1,0xffd000); }
  if (A.includes('beret')){ R(hx0-1,hy-2,10,3,s.beret); R(hx0-2,hy-1,2,2,s.beret); R(hx0+3,hy-3,1,1,s.beret); }
  if (A.includes('visor')) R(hx0,hy,11,2,0x3a9a3a);
  if (A.includes('sunhat')){ R(hx0-3,hy,14,2,0xe8d090); R(hx0,hy-3,8,3,0xe8d090); R(hx0,hy-1,8,1,0xc04040); }
  if (A.includes('nosezinc')) R(hx0+7,hy+5,2,2,0xffffff);
  if (A.includes('beard')){ R(hx0+2,hy+6,7,4,s.beard); R(hx0+3,hy+10,5,2,s.beard); R(hx0+5,hy+7,3,1,0x5a2a20); }
  if (A.includes('beanie')){ R(hx0-1,hy-3,10,4,s.beanie); R(hx0-1,hy,10,1,shade(s.beanie,0.7)); R(hx0+3,hy-4,3,1,shade(s.beanie,1.3)); }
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
  if (aF==='rest'||aF==='windup'){   // drink in the throwing hand
    const x=(aF==='rest'?21:9)+bx, y=(aF==='rest'?18:4)+by;
    if (A.includes('bottle')){ R(x+1,y-4,2,4,0x7a4414); R(x,y,4,7,0x9a5a1a); R(x,y+2,4,3,0xf0e0a0); R(x+1,y-5,2,1,0xf0c040); }
    if (A.includes('empty')){ R(x+1,y-4,2,4,0xb87838); R(x,y,4,7,0xc89050); R(x,y+2,4,3,0xe8dcb0); R(x+1,y,1,2,0xf0d8a8); }
    if (A.includes('wine')){ R(x,y-3,5,4,0xe8f4ff); R(x,y-1,5,3,0x9a1840); R(x+2,y+2,1,3,0xe8f4ff); R(x+1,y+5,3,1,0xe8f4ff); }
  }
  if (A.includes('bigcam')){ const cx=aF==='rest'?22:26; R(cx+bx,17+by,8,6,0x222222); R(cx+8+bx,18+by,3,4,0x555555); R(cx+1+bx,15+by,3,2,0xffffff); }
  if (A.includes('ringlight')){ g.fillStyle(0xfff2a8,1); g.fillCircle(30+O,8,6); g.fillStyle(0xfffff0,1); g.fillCircle(30+O,8,3); R(29,14,2,11,0x555555); }
  if (['rest','windup','jab','punch'].includes(aF)){   // things they hit you with
    const sw=aF==='jab'||aF==='punch', x=(sw?31:aF==='rest'?20:5)+bx, y=(sw?11:aF==='rest'?20:1)+by;
    if (A.includes('map')){ R(x,y,10,8,0xf6ecc8); R(x+3,y,1,8,0xc8b888); R(x+6,y,1,8,0xc8b888); R(x,y+5,3,3,0x5ab0e0); R(x+4,y+1,2,3,0x8ac860); R(x+7,y+3,2,1,0xd04030); }
    if (A.includes('clipboard')){ R(x,y,8,10,0x7a5230); R(x+1,y+1,6,8,0xfff27a); R(x+2,y-1,4,2,0xb0b8c0); R(x+2,y+3,4,1,0x666666); R(x+2,y+5,4,1,0x666666); }
    if (A.includes('briefcase') && aF!=='rest'){ R(x,y+1,11,8,0x6a4020); R(x+3,y-1,5,2,0x333333); R(x,y+4,11,1,0x4a2a10); R(x+5,y+3,2,2,0xd4af37); }
  }
  if (A.includes('briefcase') && aB==='rest' && aF==='rest'){ R(6+bx,25+by,8,6,0x6a4020); R(8+bx,24+by,4,1,0x333333); }
  if (A.includes('wheel') && aF==='rest'){ g.fillStyle(0x222222,1); g.fillCircle(24+bx+O,24+by,5); g.fillStyle(shirt,1); g.fillCircle(24+bx+O,24+by,3); R(23+bx,23+by,3,2,0x222222); }
  if (A.includes('megaphone') && aF==='rest'){ R(21+bx,20+by,5,4,0xeeeeee); R(26+bx,18+by,3,8,0xd02020); }
}

function tex(sc,key,w,h,fn){
  const g = sc.make.graphics({x:0,y:0,add:false});
  const R = (x,y,ww,hh,c,a=1) => { g.fillStyle(c,a); g.fillRect(x,y,ww,hh); };
  fn(g,R); g.generateTexture(key,w,h); g.destroy();
}
function genChars(sc){
  for (const ck in CHARS) for (const p of POSES){
    const g = sc.make.graphics({x:0,y:0,add:false}); drawFigure(g,CHARS[ck],p); g.generateTexture(ck+'_'+p,CHARS[ck].wide?80:48,48); g.destroy();
  }
}
function genMisc(sc){
  tex(sc,'shadow',24,8,(g)=>{ g.fillStyle(0x000000,1); g.fillEllipse(12,4,24,8); });
  tex(sc,'px',2,2,(g,R)=>R(0,0,2,2,0xffffff));
  tex(sc,'spark',11,11,(g,R)=>{ R(5,0,1,11,0xfff6a0); R(0,5,11,1,0xfff6a0); R(4,3,3,5,0xffffff); R(3,4,5,3,0xffffff); R(2,2,1,1,0xffd040); R(8,8,1,1,0xffd040); R(8,2,1,1,0xffd040); R(2,8,1,1,0xffd040); });
  tex(sc,'star',5,5,(g,R)=>{ R(2,0,1,5,0xffee44); R(0,2,5,1,0xffee44); R(1,1,3,3,0xffee44); });
  // props
  tex(sc,'pr_trash',14,18,(g,R)=>{ R(1,4,12,14,0x5f6a70); [3,6,9].forEach(x=>R(x,6,1,11,0x4a5358)); R(0,2,14,3,0x4a5358); R(2,0,3,2,0xd0c060); R(7,0,4,2,0xe05050); R(10,1,3,1,0xffffff); R(5,1,2,1,0x40a040); });
  tex(sc,'pr_newsbox',12,18,(g,R)=>{ R(0,2,12,12,0x2050c0); R(2,4,8,5,0xd0e0f0); R(3,5,6,1,0x333333); R(3,7,4,1,0x333333); R(1,14,2,4,0x333333); R(9,14,2,4,0x333333); R(0,0,12,2,0x1a3a90); R(4,10,4,2,0xdddddd); });
  tex(sc,'pr_meter',6,20,(g,R)=>{ R(2,8,2,12,0x666666); R(0,0,6,8,0x8a8a8a); R(1,2,4,3,0xeeeeee); R(1,5,2,1,0xdd0000); });
  tex(sc,'pr_crate',14,12,(g,R)=>{ R(0,0,14,12,0x8a5a2a); R(0,0,14,1,0xa87a4a); R(0,5,14,1,0x6a4018); R(0,11,14,1,0x5a3010); R(1,1,1,10,0x6a4018); R(12,1,1,10,0x6a4018); });
  tex(sc,'pr_barrel',12,16,(g,R)=>{ R(1,0,10,16,0x2a6a3a); R(0,2,12,12,0x2a6a3a); R(0,3,12,1,0x1a4a2a); R(0,12,12,1,0x1a4a2a); R(3,6,6,3,0xe0e0e0); R(2,1,2,14,0x3a8a4a); });
  tex(sc,'pr_cone',8,10,(g,R)=>{ g.fillStyle(0xff7a10,1); g.fillTriangle(4,0,0,9,8,9); R(1,5,6,1,0xffffff); R(0,9,8,1,0x333333); });
  tex(sc,'d_tent',32,18,(g,R)=>{ g.fillStyle(0x2f5f9f,1); g.fillTriangle(0,18,16,0,32,18); g.fillStyle(0x1a3a6a,1); g.fillTriangle(10,18,16,7,22,18); R(14,0,2,3,0x888888); R(3,15,8,3,0x7a6a2a); R(24,16,6,2,0xc04040); });
  tex(sc,'d_tent2',30,17,(g,R)=>{ g.fillStyle(0xd07a2a,1); g.fillEllipse(15,14,30,26); R(0,14,30,3,0xa85a1a); g.fillStyle(0x6a3410,1); g.fillTriangle(9,17,15,5,20,17); R(22,13,6,4,0x3a5a8a); R(3,5,9,2,0x3a7ac0); });
  tex(sc,'pr_cooler',16,12,(g,R)=>{ R(0,3,16,9,0xd03030); R(0,0,16,4,0xf4f4f4); R(0,3,16,1,0xc8c8c8); R(6,6,4,2,0xffffff); R(0,11,16,1,0x901818); });
  tex(sc,'d_cart',20,16,(g,R)=>{ for (let x=1;x<18;x+=3) R(x,2,1,9,0x9aa0a8); for (let y=2;y<11;y+=3) R(1,y,17,1,0x9aa0a8); R(0,0,3,1,0x9aa0a8); R(2,11,16,1,0x9aa0a8); R(3,13,2,2,0x222222); R(15,13,2,2,0x222222); R(5,3,6,5,0x6a4a2a); R(11,4,5,4,0x3a6a8a); });
  tex(sc,'d_tumble',12,10,(g)=>{ g.lineStyle(1,0x8a6a3a,1); g.strokeCircle(6,5,4.5); g.strokeCircle(5,5,2.5); g.lineBetween(1,5,11,5); g.lineBetween(6,0,6,10); });
  tex(sc,'d_barrier',24,10,(g,R)=>{ g.fillStyle(0xd0ccc4,1); g.fillPoints([{x:3,y:0},{x:21,y:0},{x:24,y:10},{x:0,y:10}],true); R(2,3,20,1,0xa8a49c); R(4,0,2,10,0xff6a00); R(12,0,2,10,0xff6a00); });
  tex(sc,'d_car',34,14,(g,R)=>{ R(0,5,34,6,0x3a7ac0); R(7,0,18,6,0x3a7ac0); R(9,1,6,4,0x9ad0ff); R(17,1,6,4,0x9ad0ff); R(3,10,6,4,0x111111); R(25,10,6,4,0x111111); R(32,6,2,2,0xffee88); R(0,6,2,2,0xff3333); });
  tex(sc,'uninsured',60,27,(g,R)=>{ const B=0x9a7a4a; R(1,12,58,10,B); R(12,4,30,9,B); g.fillStyle(B,1); g.fillTriangle(42,4,42,12,51,12); g.fillTriangle(12,4,12,12,6,12);
    R(14,6,11,6,0x4a5a64); R(28,6,12,6,0x4a5a64); g.fillStyle(0x4a5a64,1); g.fillTriangle(41,6,41,12,48,12); R(15,8,9,1,0xc8c8c8); R(18,6,1,6,0xc8c8c8);   // taped window
    R(27,12,14,10,0x5a7a9a); R(27,12,1,10,0x3a2a1a); R(41,12,1,10,0x3a2a1a); R(37,15,3,1,0x222222);   // door off another car
    [[3,18,6,3],[20,19,5,3],[46,13,5,2],[8,13,3,2],[52,18,4,3]].forEach(q=>R(...q,0x8a3a1a)); R(44,16,4,3,0x6a5230);
    R(56,13,3,3,0xfff0a0); R(1,13,2,3,0xd02020); R(0,20,8,2,0x777777); R(53,21,7,2,0x777777); R(-1,23,4,1,0x555555);
    [[14,0x9a9a9a],[47,0x2a2a2a]].forEach(([x,c])=>{ g.fillStyle(0x151515,1); g.fillCircle(x,21,6); g.fillStyle(c,1); g.fillCircle(x,21,3); }); });
  tex(sc,'waymo',60,27,(g,R)=>{ R(1,12,58,10,0xf4f6f8); R(10,5,36,8,0xf4f6f8); g.fillStyle(0xf4f6f8,1); g.fillTriangle(46,5,46,12,53,12); g.fillTriangle(10,5,10,12,5,12);
    R(13,7,13,5,0x23303c); R(28,7,16,5,0x23303c); R(1,20,58,2,0xb8c0c8); R(27,12,1,8,0xc8d0d6);
    R(25,3,12,2,0x30363c); R(28,0,6,3,0x1c2126); R(29,1,4,1,0x40c8f0); R(53,10,4,3,0x30363c); R(2,10,3,3,0x30363c);
    R(57,14,3,3,0xfff2a0); R(0,14,2,3,0xff3030);
    [13,46].forEach(x=>{ g.fillStyle(0x15181b,1); g.fillCircle(x,22,5); g.fillStyle(0x9aa4ac,1); g.fillCircle(x,22,2); }); });
  // items
  tex(sc,'i_toast',12,8,(g,R)=>{ R(0,2,12,6,0xd9a05b); R(0,2,12,1,0xb07a3a); R(1,1,10,3,0x7cb342); R(3,2,2,1,0x4a7a22); R(7,1,2,1,0x9ccc65); });
  tex(sc,'i_smoothie',8,12,(g,R)=>{ R(1,2,6,10,0x8bc34a); R(1,2,6,1,0xffffff); R(0,1,8,2,0xffffff); R(5,0,1,3,0xff4081); R(2,6,4,2,0x558b2f); });
  tex(sc,'i_burrito',14,7,(g,R)=>{ R(0,1,14,6,0xf5deb3); R(0,1,2,6,0xe0c090); R(9,0,5,7,0xc8c8c8); R(10,1,1,5,0xffffff); });
  tex(sc,'i_taco',16,10,(g,R)=>{ R(3,1,10,2,0x5fae3a); R(2,2,2,1,0x7cc850); R(5,0,2,2,0xe03a2a); R(10,0,2,2,0xe03a2a); R(8,1,1,1,0xffffff); R(3,3,10,1,0x7a4020);
    R(4,3,8,1,0xf2c14e); R(2,4,12,2,0xf2c14e); R(1,6,14,3,0xf2c14e); R(1,9,14,1,0xc98a2a); R(4,6,1,1,0xc98a2a); R(8,5,1,1,0xc98a2a); R(11,7,1,1,0xc98a2a); });
  tex(sc,'i_caliburrito',22,11,(g,R)=>{ R(1,2,14,8,0xf5deb3); R(0,3,1,6,0xe0c090); R(1,9,14,1,0xd0a870); R(4,4,2,1,0xc89058); R(9,6,2,1,0xc89058); R(0,2,7,8,0xc8c8c8); R(1,3,2,6,0xffffff); R(5,4,1,5,0x9a9a9a);
    R(15,2,3,8,0x7a4020); R(15,3,2,2,0x6fbf3a); R(15,7,2,2,0xffa020); R(16,1,4,1,0xffd84a); R(17,3,5,1,0xffd84a); R(17,5,4,1,0xffe88a); R(17,7,5,1,0xffd84a); R(16,9,4,1,0xffe88a); });
  tex(sc,'i_almonds',10,8,(g)=>{ g.fillStyle(0x9a6a3a,1); [[3,5],[6,5],[4,3],[7,3],[2,6],[8,6]].forEach(([x,y])=>g.fillEllipse(x,y,4,3)); });
  tex(sc,'i_narcan',12,13,(g,R)=>{ R(5,0,2,5,0xf4f4f4); R(4,0,4,1,0xd0d4d8); R(2,5,8,3,0xf4f4f4); R(1,7,10,1,0xd0d4d8); R(3,8,6,5,0xff5a9a); R(5,8,2,5,0xffffff); R(4,10,4,1,0xffffff); });
  tex(sc,'i_sugar',22,13,(g,R)=>{ for (let y=0;y<12;y++){ const w=Math.max(2,Math.round(y*1.7)); R(11-Math.ceil(w/2),y,w,1,0xffffff); R(11+Math.floor(w/2)-Math.ceil(w/4),y,Math.ceil(w/4),1,0xc8d0e0); } R(0,12,22,1,0xe8eef8); R(8,7,1,1,0xd8e0ee); R(6,10,2,1,0xd8e0ee); });
  tex(sc,'i_appidea',12,20,(g,R)=>{ R(1,0,10,20,0x18181e); R(0,1,12,18,0x18181e); R(1,2,10,15,0x2a7ae0); R(1,2,10,2,0x9ad0ff); g.fillStyle(0xffe14a,1); g.fillCircle(6,8,3); R(5,11,2,2,0xffffff); [2,5,8].forEach((x,i)=>R(x,14,2,2,[0xff5a5a,0x50e080,0xffffff][i])); R(5,18,2,1,0x8a8a94); });
  tex(sc,'i_receipt',8,11,(g,R)=>{ R(0,0,8,11,0xf8f8f0); [2,4,6,8].forEach(y=>R(1,y,6,1,0x888888)); R(4,8,3,1,0xcc0000); });
  tex(sc,'i_coin',8,8,(g,R)=>{ g.fillStyle(0xf7c331,1); g.fillCircle(4,4,4); R(3,2,2,4,0xb8860b); R(2,2,1,1,0xffe680); });
  tex(sc,'i_lease',10,12,(g,R)=>{ R(0,0,10,12,0xfffbe8); [2,4,6].forEach(y=>R(1,y,8,1,0x777777)); g.fillStyle(0xd4af37,1); g.fillCircle(6,9,2.5); R(5,11,1,1,0xc00000); });
  // projectiles
  tex(sc,'p_golfball',6,6,(g,R)=>{ g.fillStyle(0xffffff,1); g.fillCircle(3,3,3); R(2,2,1,1,0xb8c0c8); R(4,3,1,1,0xb8c0c8); });
  tex(sc,'p_termsheet',10,12,(g,R)=>{ R(0,0,10,12,0xffffff); R(0,0,10,2,0x2a5aa0); [4,6,8].forEach(y=>R(1,y,8,1,0x444444)); R(6,9,3,2,0x2a8a2a); });
  tex(sc,'p_ticket',10,6,(g,R)=>{ R(0,0,10,6,0xffffff); R(0,0,3,6,0xdd2222); R(4,2,5,1,0x222222); R(4,4,3,1,0x222222); });
  tex(sc,'p_beer',6,17,(g,R)=>{ R(2,0,2,1,0xf0c040); R(2,1,2,5,0x7a4414); R(1,6,4,1,0x8a4e18); R(0,7,6,10,0x9a5a1a); R(0,9,6,5,0xf4e8b0); R(1,10,4,1,0x3a7a3a); R(1,12,4,1,0x3a7a3a); R(1,7,1,2,0xd09040); });
  tex(sc,'p_empty',6,16,(g,R)=>{ R(2,0,2,6,0xb87838); R(2,0,2,1,0xe0b070); R(1,5,4,1,0xb87838); R(0,6,6,10,0xc89050); R(1,7,4,8,0xdcae74); R(0,8,6,5,0xe8dcb0); R(1,9,4,1,0x3a7a3a); R(1,11,2,1,0x3a7a3a); R(4,11,2,2,0xc89050); });
  tex(sc,'p_wine',9,15,(g,R)=>{ R(0,0,1,6,0xe8f4ff); R(8,0,1,6,0xe8f4ff); R(1,0,7,2,0xd8ecff,0.5); R(1,2,7,4,0x9a1840); R(1,2,7,1,0xd04070); R(1,6,7,1,0xe8f4ff); R(3,7,3,1,0xe8f4ff); R(4,8,1,5,0xe8f4ff); R(2,13,5,2,0xe8f4ff); });
  tex(sc,'p_light',18,20,(g,R)=>{ R(8,0,2,6,0x555555); R(3,5,12,10,0x2a2a2e); R(3,5,12,2,0x4a4a50); R(1,15,16,3,0x3a3a40); R(3,17,12,3,0xfff6a0); R(0,8,3,5,0x2a2a2e); R(15,8,3,5,0x2a2a2e); });
  tex(sc,'p_taxbill',11,13,(g,R)=>{ R(0,0,11,13,0xfff4d0); R(0,0,11,3,0xc01818); [5,7].forEach(y=>R(2,y,7,1,0x555555)); R(2,9,4,2,0x222222); R(7,9,2,3,0x2a8a2a); });
  tex(sc,'p_teleprompter',14,12,(g,R)=>{ R(6,7,2,5,0x333333); R(3,11,8,1,0x333333); R(0,0,14,8,0x1a1a2a); R(1,1,12,6,0x5a8ac0); R(2,2,8,1,0xffffff); R(2,4,10,1,0xffffff); });
  tex(sc,'p_bubble',24,24,(g)=>{ g.fillStyle(0x50e050,0.55); g.fillCircle(12,12,11); g.lineStyle(2,0xc0ffc0,1); g.strokeCircle(12,12,11); g.fillStyle(0xffffff,0.8); g.fillCircle(8,7,3); });
  tex(sc,'p_chunk',14,10,(g,R)=>{ R(1,1,12,8,0x9a948a); R(0,3,14,5,0x8a8478); R(2,2,4,2,0xb8b2a8); R(12,0,1,4,0x8a4a2a); R(3,8,1,2,0x8a4a2a); });
  tex(sc,'podium',22,26,(g,R)=>{ R(0,0,22,3,0x5a3418); R(2,3,18,23,0x7a4a2a); R(4,6,14,14,0x1a2a6a); g.fillStyle(0xd4af37,1); g.fillCircle(11,13,5); g.fillStyle(0x1a2a6a,1); g.fillCircle(11,13,3); R(10,12,2,2,0xd4af37); R(9,0,1,0,0); R(14,-1,1,1,0); });
  // overlays
  _seed = 7;
  tex(sc,'fog',512,80,(g)=>{ for (let i=0;i<46;i++){ g.fillStyle(0xffffff,0.07); g.fillEllipse(30+sr()*452, 20+sr()*40, 60+sr()*90, 14+sr()*18); } });
  tex(sc,'dustov',256,135,(g,R)=>{ for (let i=0;i<120;i++) R(Math.floor(sr()*240), Math.floor(sr()*135), 4+Math.floor(sr()*14), 1, 0xf0d8a0, 0.6); });
}
function periodicHill(g,color,base,amps,h,w=512){
  const f = x => { let y=base; amps.forEach(([a,k,ph])=>{ y += a*Math.sin((x/w)*Math.PI*2*k+ph); }); return y; };
  const pts=[{x:0,y:h}]; for (let x=0;x<=w;x+=4) pts.push({x, y:f(x)}); pts.push({x:w,y:h});
  g.fillStyle(color,1); g.fillPoints(pts,true); return f;
}
function palm(g,R,x,base,h){
  let tx=x, ty=base-h;
  for (let i=0;i<h;i++){ const ox=Math.round(Math.sin(i/h*1.6)*6); R(x+ox,base-i,3,1,i%4?0x6a4a2a:0x553a20); if(i===h-1){ tx=x+ox+1; } }
  for (const d of [-1,-0.6,-0.25,0.25,0.6,1]) for (let j=0;j<17;j++){
    R(Math.round(tx+d*j), Math.round(ty-(1-Math.abs(d))*j*0.6+(j*j)/40), 2, 2, 0x2f7a2f);
  }
}
function burgerStand(g,R,x,base){   // Inne and Outie: white walls, red stripe, crossed palms, big yellow arrow (96 wide)
  const y=base-30; R(x,y,72,30,0xf8f4ec); R(x-3,y-5,78,6,0xc81e1e); R(x-3,y-5,78,1,0xff6a5a); R(x,y+22,72,2,0xc81e1e);
  R(x+5,y+6,30,13,0x7ac0d8); for (let i=1;i<4;i++) R(x+5+i*8,y+6,1,13,0xf8f4ec); R(x+40,y+6,9,24,0x5a90a8); R(x+44,y+6,1,24,0xf8f4ec); R(x+54,y+7,14,10,0x3a4a58); R(x+52,y+17,18,2,0xc81e1e); R(x+57,y+10,5,7,0xf0c8a0); R(x+57,y+8,5,2,0xffffff);
  [[x+10,1],[x+22,-1]].forEach(([px,d])=>{ for (let i=0;i<34;i++) R(Math.round(px+d*i*0.35),base-i,2,1,i%4?0x6a4a2a:0x553a20); const tx=px+d*12, ty=base-35; for (const q of [-1,-0.5,0.5,1]) for (let j=0;j<11;j++) R(Math.round(tx+q*j),Math.round(ty-(1-Math.abs(q))*j*0.6+j*j/18),2,2,0x2f8a3f); });
  R(x+84,base-54,3,54,0x8a8a8a); g.fillStyle(0xffd21a,1); g.fillPoints([[74,-50],[92,-50],[92,-56],[104,-45],[92,-34],[92,-40],[82,-40],[82,-26],[74,-26]].map(([a,b])=>({x:x+a,y:base+b})),true);
}
function genBackgrounds(sc){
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
    g.fillStyle(0x2a7ab0,1); g.fillCircle(470,56,17); R(452,56,36,4,0xe6d2a4); for (let i=0;i<5;i++){ g.fillStyle(0xf0c840,1); g.fillTriangle(456+i*7,55,460+i*7,55,470,41); } R(469,34,2,6,0xd4af37);
    R(384,58,112,38,0xe6d2a4); R(384,58,112,2,0xc4a870); for (let x=390;x<490;x+=14){ R(x,72,8,24,0x7a5a3a); g.fillStyle(0x7a5a3a,1); g.fillCircle(x+4,72,4); }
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
  // ---------- SAN FRANCISCO ----------
  _seed = 11;
  tex(sc,'sf_far',768,120,(g,R)=>{
    periodicHill(g,0x8a97a8,92,[[9,3,0],[5,7,1.3]],120,768);
    const bc=0xb8452f, bd=0x8f3322;
    const cab = x => x<110 ? 40+(110-x)/70*52 : x<=230 ? 40+38*(1-Math.pow((x-170)/60,2)) : 40+(x-230)/70*52;
    for (let x=44;x<298;x+=5){ const y=Math.round(cab(x)); if (y<92) R(x,y,1,92-y,bd); }
    for (let x=40;x<=300;x++) R(x,Math.round(cab(x)),1,2,bc);
    R(30,92,280,3,bc); R(108,38,5,82,bc); R(228,38,5,82,bc);
    [50,66,82].forEach(y=>{ R(106,y,9,2,bc); R(226,y,9,2,bc); });
    [[332,40,18],[352,30,14],[368,52,16],[386,26,14],[404,38,18],[452,46,16],[470,32,12],[484,56,20]].forEach(([x,h,w])=>{
      R(x,120-h,w,h,0x9aa3b0); for (let yy=120-h+3;yy<118;yy+=4) for (let xx=x+2;xx<x+w-2;xx+=4) if (sr()<0.6) R(xx,yy,2,2,0xd8dde4);
    });
    g.fillStyle(0xdfe3e8,1); g.fillTriangle(424,120,446,120,435,22); R(434,12,2,12,0xdfe3e8);
    // bay with the prison island
    R(512,98,130,22,0x7f95a8); g.fillStyle(0x74786c,1); g.fillPoints([{x:530,y:100},{x:542,y:88},{x:606,y:86},{x:622,y:100}],true);
    R(552,74,42,13,0xd8d0c0); for (let x=555;x<592;x+=5) [77,82].forEach(y=>R(x,y,2,3,0x5a6068)); R(552,73,42,2,0xb0a898); R(602,64,4,23,0xeae6dc); R(601,62,6,3,0x3a3a3a); R(536,82,9,8,0xc8c0b0);
    [[520,106],[632,109]].forEach(([x,y])=>{ g.fillStyle(0xffffff,1); g.fillTriangle(x,y,x,y-11,x+6,y); R(x-3,y+1,10,1,0x5a4a3a); });
    // hilltop: fluted lookout tower and the three-pronged antenna
    g.fillStyle(0x7d8d7e,1); g.fillPoints([{x:445,y:120},{x:467,y:84},{x:489,y:78},{x:517,y:70},{x:543,y:76},{x:573,y:120}],true);
    R(465,44,11,42,0xe8e2d4); [467,470,473].forEach(x=>R(x,48,1,38,0xc0b8a8)); R(464,41,13,5,0xf4eee0); [466,470,474].forEach(x=>R(x,42,2,3,0x6a7078));
    [[517,6],[525,2],[533,6]].forEach(([x,t],k)=>{ for (let y=t;y<74;y++) R(Math.round(x+(k-1)*Math.max(0,(y-40)*0.16)),y,2,1,Math.floor(y/9)%2?0xc8503a:0xf0ece4); }); [18,38,56].forEach(y=>R(516,y,20,2,0xc8503a));
    R(0,100,768,12,0xffffff,0.22);
  });
  tex(sc,'sf_mid',1024,110,(g,R)=>{   // Victorian rows broken up by landmarks (ground at y=96)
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
  tex(sc,'sf_gnd',256,120,(g,R)=>{
    R(0,0,256,24,0x9d9b96); for (let x=0;x<256;x+=32) R(x,0,1,24,0x85837e); R(0,12,256,1,0x8c8a85);
    R(0,24,256,3,0xc0bdb6); R(0,27,256,1,0x555555); R(0,28,256,92,0x47474e);
    for (let i=0;i<380;i++) R(Math.floor(sr()*256), 28+Math.floor(sr()*92), 1, 1, sr()<0.5?0x3d3d44:0x55555d);
    for (let x=0;x<256;x+=32) R(x+6,72,16,2,0xcfcfcf);
    for (let i=0;i<30;i++) R(Math.floor(sr()*250), 2+Math.floor(sr()*20), 2, 1, pick([0xd0c060,0xe05050,0xffffff,0x40a040,0x8a6a3a]));
    g.fillStyle(0x6a6a72,1); g.fillEllipse(120,102,24,6); g.fillStyle(0x3e3e46,1); g.fillEllipse(120,102,18,4); R(112,102,16,1,0x6a6a72);
  });
  // ---------- LOS ANGELES ----------
  _seed = 23;
  tex(sc,'la_far',768,120,(g,R)=>{   // burning hills, downtown, the observatory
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
  tex(sc,'la_gnd',256,120,(g,R)=>{
    R(0,0,256,24,0xb3a38c); for (let x=0;x<256;x+=32) R(x,0,1,24,0x9a8a74);
    R(0,24,256,3,0xb83232); R(0,27,256,1,0x5a2020); R(0,28,256,92,0x35302e);
    for (let i=0;i<380;i++) R(Math.floor(sr()*256), 28+Math.floor(sr()*92), 1, 1, sr()<0.5?0x2a2624:0x423c38);
    for (let x=140;x<200;x+=10) R(x,32,5,84,0xd6d2c6);
    for (let x=0;x<256;x+=32) if (x<130 || x>210) R(x+6,72,16,2,0xe0c030);
    for (let x=16;x<256;x+=64){ R(x-9,5,18,14,0x4a4044); const st=[]; for (let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, d=k%2?3:7; st.push({x:x+Math.cos(a)*d*1.1,y:12.5+Math.sin(a)*d*0.9}); } g.fillStyle(0xf08a9a,1); g.fillPoints(st,true); }   // walk of fame
    for (let i=0;i<20;i++) R(Math.floor(sr()*250), 2+Math.floor(sr()*20), 2, 1, 0x6a6a6a);
  });
  // ---------- CENTRAL VALLEY ----------
  _seed = 37;
  tex(sc,'cv_far',512,120,(g,R)=>{
    // hazy Sierra, balloons and a small downtown around the capitol
    const pk=[]; for (let x=0;x<=512;x+=32) pk.push({x,y:x%64?72:50+sr()*10}); pk[16].y=pk[0].y; g.fillStyle(0xb8a890,1); g.fillPoints([{x:0,y:120},...pk,{x:512,y:120}],true); for (let i=0;i<pk.length;i+=2){ const q=pk[i]; g.fillStyle(0xf0e8d8,1); g.fillTriangle(q.x,q.y,q.x-8,q.y+6,q.x+8,q.y+6); }
    periodicHill(g,0xb89f78,82,[[5,1,0],[3,4,0]],120);
    [[196,14,34],[214,18,46],[236,12,28],[366,16,40],[386,20,54],[410,13,32],[426,18,24]].forEach(([x,w,h])=>{ R(x,96-h,w,h,0xb0a08a); R(x,96-h,2,h,0x988a74); for (let y=99-h;y<92;y+=4) for (let q=x+3;q<x+w-2;q+=4) if (sr()<0.7) R(q,y,2,2,0xdccdb0); }); g.fillStyle(0xb0a08a,1); g.fillTriangle(386,42,406,42,396,30);
    [[120,34,0xd05040],[470,24,0x4080b0]].forEach(([x,y,c])=>{ g.fillStyle(c,1); g.fillCircle(x,y,10); g.fillTriangle(x-8,y+6,x+8,y+6,x,y+17); R(x-1,y-10,3,20,0xf4e8c8); R(x-3,y+19,6,4,0x6a4a2a); });
    const cx=300; R(cx-40,72,80,22,0xe9e4d6); for (let i=0;i<9;i++) R(cx-36+i*9,76,3,18,0xcfc8b8); R(cx-44,70,88,3,0xd8d2c2);
    R(cx-16,56,32,16,0xe9e4d6); g.fillStyle(0xf0ece0,1); g.fillCircle(cx,56,15); R(cx-16,56,32,2,0xcfc8b8); R(cx-3,36,6,8,0xe9e4d6); R(cx-1,30,2,6,0xd4af37);
    [[92,4,16,0x6b7f3f],[102,5,16,0x5f7536],[114,7,32,0x51692e]].forEach(([y,r,step,c])=>{ for (let x=0;x<512;x+=step){ R(x+step/2,y+r-2,1,5,0x5a4030); g.fillStyle(c,1); g.fillCircle(x+step/2,y,r); } });
  });
  tex(sc,'cv_mid',1024,110,(g,R)=>{   // landmarks behind the empty canal (their ground is y=74)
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
  tex(sc,'cv_gnd',256,120,(g,R)=>{
    R(0,0,256,24,0xa8975a); for (let i=0;i<120;i++) R(Math.floor(sr()*255), Math.floor(sr()*22), 1, 2, sr()<0.5?0x8a7a40:0xc0b070);
    R(0,24,256,3,0x8a7a50); R(0,27,256,93,0xb7976a);
    R(0,50,256,2,0xa08558); R(0,96,256,2,0xa08558);
    for (let i=0;i<300;i++) R(Math.floor(sr()*256), 28+Math.floor(sr()*92), 1, 1, sr()<0.5?0xa88a5c:0xc4a478);
    for (let i=0;i<14;i++){ let x=Math.floor(sr()*230), y=34+Math.floor(sr()*80); for (let k=0;k<8;k++){ R(x,y,2,1,0x8a6a40); x+=2; y+= sr()<0.5?1:-1; } }
  });
  // ---------- HIGH-SPEED RAIL ----------
  _seed = 53;
  tex(sc,'hsr_far',512,120,(g,R)=>{
    periodicHill(g,0x6a4278,70,[[14,2,0],[6,5,1]],120);
    [[0,150],[190,330],[380,470]].forEach(([a,b])=>{ R(a,58,b-a,4,0xb08aa8); for (let x=a+6;x<b;x+=24) R(x,62,3,40,0x9a7a96); });
    periodicHill(g,0x8a5288,96,[[6,3,2],[3,7,0]],120);
  });
  tex(sc,'hsr_mid',512,110,(g,R)=>{
    [40,168,424].forEach(x=>{ R(x,24,26,72,0xaaa298); R(x,24,5,72,0x8a8478); for (let i=0;i<6;i++) R(x+2+i*4,10+(i%2)*3,1,14,0x8a4a2a); });
    R(300,0,4,96,0xe0a020); for (let y=4;y<96;y+=8) R(300,y,4,1,0x9a6a10);
    R(250,6,130,3,0xe0a020); R(372,9,6,8,0x555555); R(352,9,1,34,0x333333); R(349,43,7,3,0x333333);
  });
  tex(sc,'hsr_gnd',256,120,(g,R)=>{
    R(0,0,256,20,0xc9c3b8); R(0,0,256,3,0xe0dbd2); R(0,17,256,3,0x9a948a);
    for (let x=10;x<256;x+=32){ R(x,3,1,6,0x8a4a2a); R(x+3,4,1,5,0x8a4a2a); }
    R(0,20,256,100,0xb3aca0);
    for (let i=0;i<300;i++) R(Math.floor(sr()*256), 20+Math.floor(sr()*100), 1, 1, sr()<0.5?0xa39c90:0xc3bcb0);
    for (let x=0;x<256;x+=64) R(x,20,2,100,0x8f897e);
    for (let x=0;x<120;x+=12) R(x,56,5,42,0x7a5a40);
    R(0,60,256,3,0x6e6258); R(0,90,256,3,0x6e6258);
  });
  // ---------- NEVADA BORDER ----------
  _seed = 71;
  tex(sc,'nv_far',768,120,(g,R)=>{   // snowy range, desert hills, casino glow on the Nevada side
    const pk=[]; for (let x=0;x<=768;x+=32) pk.push({x,y:x%64?58+sr()*10:28+sr()*20}); pk[pk.length-1].y=pk[0].y;
    g.fillStyle(0x6a5c96,1); g.fillPoints([{x:0,y:120},...pk,{x:768,y:120}],true);
    for (let i=0;i<pk.length;i+=2){ const q=pk[i]; g.fillStyle(0xf4e8f0,1); g.fillTriangle(q.x,q.y,q.x-9,q.y+11,q.x+9,q.y+11); g.fillTriangle(q.x-9,q.y+10,q.x-2,q.y+10,q.x-7,q.y+17); g.fillTriangle(q.x+1,q.y+10,q.x+9,q.y+10,q.x+5,q.y+18); }
    periodicHill(g,0xa8687c,86,[[6,3,0],[3,7,1]],120,768); periodicHill(g,0xc88a68,100,[[4,2,1],[2,9,0]],120,768);
    [[500,14,34],[518,20,52],[542,12,40],[558,24,30],[586,16,58],[606,22,38]].forEach(([x,w,h],i)=>{ R(x,102-h,w,h,0x4a3268); for (let yy=105-h;yy<100;yy+=4) for (let xx=x+2;xx<x+w-2;xx+=4) if (sr()<0.7) R(xx,yy,2,2,[0xffe14a,0xff70c0,0x60e0ff][i%3]); R(x,100-h,w,2,[0xff70c0,0xffe14a,0x60e0ff][i%3]); });
  });
  tex(sc,'nv_mid',1216,110,(g,R)=>{   // desert roadside (ground at y=96)
    R(0,80,1216,16,0xd0a070); for (let i=0;i<260;i++) R(Math.floor(sr()*1212),81+Math.floor(sr()*14),2,1,sr()<0.5?0xb88858:0xe4bc8c);
    const joshua=(x,k)=>{ R(x,96-34*k,4,34*k,0x6a4e34); [[-10,-30],[9,-38],[-3,-44],[14,-24]].forEach(([dx,dy])=>{ const ex=x+dx*k, ey=96+dy*k; g.lineStyle(3,0x6a4e34,1); g.lineBetween(x+2,96-22*k,ex,ey); for (let a=0;a<9;a++){ const t=a/9*Math.PI*2; g.lineStyle(2,a%2?0x4f7a3c:0x6a9a4c,1); g.lineBetween(ex,ey,ex+Math.cos(t)*7*k,ey+Math.sin(t)*7*k); } }); };
    const cactus=(x,h)=>{ R(x,96-h,6,h,0x3f7f46); R(x+1,96-h,1,h,0x64a868); R(x-7,96-h*0.6,7,4,0x3f7f46); R(x-7,96-h*0.85,4,h*0.28,0x3f7f46); R(x+6,96-h*0.45,7,4,0x3f7f46); R(x+10,96-h*0.72,4,h*0.3,0x3f7f46); };
    // first screen: a taped-off rest area with a picnic shelter
    R(152,62,58,34,0xc8b090); R(148,58,66,5,0x7a4a2a); R(148,58,66,1,0xa87048); [160,190].forEach((x,i)=>{ R(x,72,12,24,i?0x8a4a5a:0x4a5a8a); R(x+4,76,4,4,0xffffff); }); R(177,72,8,10,0x4a3a2a);
    for (let k=0;k<15;k++) R(152+k*4,85-(k%2),4,3,k%2?0x1a1a1a:0xffd400);
    R(100,68,36,3,0x7a4a2a); [103,130].forEach(x=>R(x,71,3,25,0x5a3a20)); R(108,85,20,2,0xa87a4a); R(112,87,2,9,0x7a5a3a); R(122,87,2,9,0x7a5a3a);
    joshua(24,0.8); cactus(62,30);
    g.save(); g.translateCanvas(192,0);   // everything below sits one screen further along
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
    g.restore();
  });
  tex(sc,'nv_gnd',256,120,(g,R)=>{
    R(0,0,256,24,0xd8aa78); for (let i=0;i<150;i++) R(Math.floor(sr()*255),Math.floor(sr()*22),2,1,sr()<0.5?0xc09060:0xecc898);
    R(0,24,256,3,0xf0f0e8); R(0,27,256,1,0x4a4640); R(0,28,256,92,0x4c4a4c);
    for (let i=0;i<360;i++) R(Math.floor(sr()*256),28+Math.floor(sr()*92),1,1,sr()<0.5?0x424042:0x5a585a);
    for (let x=0;x<256;x+=32) R(x+6,72,18,2,0xf0c830);
    for (let i=0;i<5;i++){ let x=Math.floor(sr()*220), y=36+Math.floor(sr()*70); for (let k=0;k<14;k++){ R(x,y,2,1,0x363436); x+=2; y+=sr()<0.5?1:-1; } }
  });
}

// ===================== ENTITY =====================
class Ent {
  constructor(sc, ck, x, y, scale){
    this.sc=sc; this.ck=ck; this.x=x; this.y=y; this.z=0; this.vx=0; this.vz=0; this.face=1;
    this.state='idle'; this.t=0; this.inv=0; this.flashT=0; this.tellT=0; this.shakeT=0; this.scale=scale; this.pose='';
    this.hitSet=new Set(); this.walkT=0; this.alive=true; this.hp=100; this.maxHp=100;
    this.shadow = sc.add.image(x,y,'shadow').setAlpha(0.35).setDepth(5);
    this.spr = sc.add.sprite(x,y,ck+'_idle').setOrigin(0.5,1).setScale(scale);
    this.setPose('idle');
  }
  setPose(p){ if (this.pose!==p){ this.pose=p; this.spr.setTexture(this.ck+'_'+p); } }
  walkAnim(dms, moving){ if (moving){ this.walkT+=dms; this.setPose(Math.floor(this.walkT/140)%2 ? 'walk1' : 'walk2'); } else this.setPose('idle'); }
  render(){
    const s=this.spr, lying=(this.state==='down'||this.state==='dead');
    if (lying){ s.setOrigin(0.5,0.5); s.angle = (this.z>2 ? -50 : -90)*this.face; s.x=this.x; s.y=this.y-this.z-6*this.scale; }
    else { s.setOrigin(0.5,1); s.angle=0; s.x=this.x+(this.shakeT>0?(Math.random()*6-3):0); s.y=this.y-this.z; }
    s.setFlipX(this.face<0); s.setDepth(100+this.y);
    this.shadow.x=this.x; this.shadow.y=this.y; const k=Math.max(0.45,1-this.z/260)*this.scale*0.8; this.shadow.setScale(k,k);
    if (this.flashT>0) s.setTintFill(0xffffff);
    else if (this.tellT>0 && Math.floor(this.tellT/60)%2) s.setTint(this.tellColor||0xffff40);
    else s.clearTint();
    s.alpha = (this.inv>0 && !lying && this.state!=='special' && Math.floor(this.inv/70)%2) ? 0.35 : (this.fade ?? 1);
  }
  tick(dms){ this.flashT-=dms; this.inv-=dms; this.tellT-=dms; this.shakeT-=dms; }
  destroy(){ this.spr.destroy(); this.shadow.destroy(); if (this.sign) this.sign.destroy(); }
}

// ===================== SPECIAL MOVES (enemy + boss) =====================
const SPECIALS = {
  wait: { can:()=>false, update:(s,e,dt,dms)=>{
      const tx = s.isBoss ? e.x : s.camX+W-170;
      if (e.x>tx+4){ e.x-=2.2*dt; e.face=-1; e.walkAnim(dms,true); } else { e.setPose('idle'); e.face = s.player.x>e.x?1:-1; }
      if (e.t>(e.waitMs||2000)) s.endSpecial(e); } },
  lunge: { can:(s,e,adx,ady)=>adx>70&&adx<200&&ady<16&&Math.random()<0.03,
    start:(s,e)=>{ s.say(e,'GRRAAHH','#a6ff7a'); e.tellT=550; AudioFX.groan(); },
    update:(s,e,dt,dms)=>{ const p=s.player;
      if (e.ph===0){ e.setPose('grab'); if (e.t>550){ e.ph=1; e.t=0; } }
      else if (e.ph===1){ e.setPose('grab'); e.x+=e.face*7*dt;
        if (Math.abs(p.x-e.x)<42 && Math.abs(p.y-e.y)<18 && p.z<20 && ['idle','walk','attack','hurt','land'].includes(p.state) && p.inv<=0){ s.grabPlayer(e); e.ph=2; e.t=0; }
        else if (e.t>380) s.endSpecial(e); }
      else { e.setPose('grab'); if (p.state!=='grabbed'||p.grabber!==e){ s.endSpecial(e); return; }
        e.x=p.x-e.face*34; e.y=p.y+1; e.tick2=(e.tick2||0)+dms; if (e.tick2>650){ e.tick2=0; s.chip(3); }
        if (e.t>3000){ s.releaseGrab(); s.endSpecial(e); } } } },
  charge: { can:(s,e,adx,ady)=>adx>210&&adx<700&&ady<26&&Math.random()<0.02,
    start:(s,e)=>{ s.say(e,e.def.chargeLine||'DISRUPT!','#ffd84a'); e.tellT=500; },
    update:(s,e,dt,dms)=>{ const p=s.player;
      if (e.ph===0){ e.setPose('windup'); e.face=p.x>e.x?1:-1; if (e.t>500){ e.ph=1; e.t=0; e.hit=false; e.ran=new Set(); AudioFX.dash(); } }
      else { e.setPose(e.def.glide||CHARS[e.ck].glide?'idle':'punch2'); e.x+=e.face*9*dt;
        if (!e.hit && Math.abs(p.x-e.x)<40 && Math.abs(p.y-e.y)<20 && p.z<25){ e.hit=true; s.hitPlayer(e,e.def.chargeDmg||10,{kd:true,dir:e.face}); }
        if (e.def.allyDmg) for (const o of s.enemies)   // scooters run over their own side too
          if (o!==e && o.entered && !e.ran.has(o) && s.canRunOver(o) && Math.abs(o.x-e.x)<40 && Math.abs(o.y-e.y)<20){ e.ran.add(o); s.hitEnemy(o,e.def.allyDmg,e.face,true,true,true); }
        if (e.t>900) s.endSpecial(e); } } },
  ringlight: { can:(s,e,adx,ady)=>adx>90&&adx<360&&ady<34&&Math.random()<0.025,
    start:(s,e)=>{ e.tellT=750; e.tellColor=0xffffff; AudioFX.charge(); s.say(e,e.def.flashLine||'LIKE & SUBSCRIBE!','#ff9ee6'); },
    update:(s,e,dt,dms)=>{ const p=s.player; e.setPose('idle');
      if (e.ph===0){ e.face=p.x>e.x?1:-1; if (e.t>750){ e.ph=1; e.t=0; s.ringFlash(e); } }
      else if (e.t>350) s.endSpecial(e); } },
  throw: { can:(s,e,adx,ady)=>adx>150&&adx<520&&ady<24&&Math.random()<0.02,
    start:(s,e)=>{ e.tellT=420; if (e.def.throwLine) s.say(e,pick([].concat(e.def.throwLine)),'#fff'); },
    update:(s,e,dt,dms)=>{ const p=s.player;
      if (e.ph===0){ e.setPose('windup'); e.face=p.x>e.x?1:-1; if (e.t>420){ e.ph=1; e.t=0; s.spawnProj(e.def.proj,e,e.y); } }
      else { e.setPose('punch2'); if (e.t>250) s.endSpecial(e); } } },
  termsheets: { can:(s,e,adx)=>adx>120,
    start:(s,e)=>{ e.tellT=500; s.say(e,pick(['SIGN HERE!','TERM SHEET!','2X LIQ PREF!']),'#fff'); },
    update:(s,e,dt,dms)=>{ const p=s.player;
      if (e.ph===0){ e.setPose('windup'); e.face=p.x>e.x?1:-1; if (e.t>500){ e.ph=1; e.t=0; [-42,0,42].forEach(o=>s.spawnProj('termsheet',e,clamp(e.y+o,LANE_TOP,LANE_BOT))); } }
      else { e.setPose('punch2'); if (e.t>320) s.endSpecial(e); } } },
  // ---- Governor Slick, tax collector ----
  taxbills: { can:(s,e,adx)=>adx>120,
    start:(s,e)=>{ e.tellT=500; s.say(e,pick(['TAX THE RICH!','PAY YOUR FAIR SHARE!','SURCHARGE!']),'#fff'); },
    update:(s,e,dt,dms)=>{ const p=s.player;
      if (e.ph===0){ e.setPose('windup'); e.face=p.x>e.x?1:-1; if (e.t>500){ e.ph=1; e.t=0; [-40,0,40].forEach(o=>s.spawnProj('taxbill',e,clamp(e.y+o,LANE_TOP,LANE_BOT))); } }
      else { e.setPose('punch2'); if (e.t>320) s.endSpecial(e); } } },
  audit: { can:(s,e,adx,ady)=>adx>190&&ady<40,
    start:(s,e)=>{ e.tellT=500; s.say(e,e.ck==='lizard'?'AUDITSSSS!!':'AUDIT!!','#ffd84a'); },
    update:(s,e,dt,dms)=>SPECIALS.charge.update(s,e,dt,dms) },
  fullstop: { can:(s,e,adx)=>adx<280,
    start:(s,e)=>{ e.tellT=600; s.say(e,'PERIOD. FULL STOP.','#ff5050'); },
    update:(s,e,dt,dms)=>SPECIALS.shout.update(s,e,dt,dms) },
  pivot: { can:(s,e,adx,ady)=>adx>190&&ady<40,
    start:(s,e)=>{ s.say(e,e.ck==='lizard'?'SSSSPRINT!':e.def.pivotLine||'PIVOT!','#ffd84a'); e.tellT=500; },
    update:(s,e,dt,dms)=>SPECIALS.charge.update(s,e,dt,dms) },
  summon: { can:(s,e)=>s.aliveCount()<(e.def.summon.max||4),
    start:(s,e)=>{ e.tellT=500; s.say(e,e.def.summon.line,'#fff'); },
    update:(s,e,dt,dms)=>{ e.setPose(e.ph===0?'windup':'special');
      if (e.ph===0 && e.t>500){ e.ph=1; e.t=0; s.summonPair(e); }
      else if (e.ph===1 && e.t>400) s.endSpecial(e); } },
  shout: { can:(s,e,adx)=>adx<280,
    start:(s,e)=>{ e.tellT=600; s.say(e,'CUT!!!','#ff5050'); },
    update:(s,e,dt,dms)=>{ if (e.ph===0){ e.setPose('windup'); if (e.t>600){ e.ph=1; e.t=0; s.shockRing(e.x,e.y); } } else { e.setPose('punch2'); if (e.t>400) s.endSpecial(e); } } },
  lights: { can:()=>true,   // three stage lights drop on marked spots, starting with Hank's
    start:(s,e)=>{ e.tellT=500; s.say(e,'LIGHTS!','#fff6a0'); },
    update:(s,e,dt,dms)=>{ const p=s.player; e.setPose(e.ph===0?'windup':'special');
      if (e.ph===0){ if (e.t>500){ e.ph=1; e.t=0; e.n=0; } }
      else { if (e.n<3 && e.t>=e.n*380){ s.dropLight(p.x+(e.n?rnd(-70,70):0),p.y+(e.n?rnd(-25,25):0)); e.n++; } if (e.t>1300) s.endSpecial(e); } } },
  // ---- lobbers (IPA Bro, Skid Row Steve, Wine Mom): hop and throw in a high arc, twice ----
  lob: { can:(s,e,adx,ady)=>adx>60&&adx<=LOB.reach&&ady<90&&Math.random()<0.04,
    start:(s,e)=>{ e.n=0; e.tellT=350; s.say(e,pick([].concat(e.def.throwLine)),'#fff'); },
    update:(s,e,dt,dms)=>{ const p=s.player, T=720; e.face=p.x>e.x?1:-1;
      const f=Math.min(1,e.t/T); e.z=Math.sin(f*Math.PI)*46; e.setPose(e.ph===0?'windup':'punch2');
      if (e.ph===0 && f>=0.5){ e.ph=1; s.spawnLob(e.def.proj,e); }
      if (e.t>=T){ e.z=0; e.t=0; e.ph=0; e.n++; if (e.n>=2) s.endSpecial(e); else e.tellT=300; } } },
  // ---- The Zonie ----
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
  tickets: { can:(s,e,adx)=>adx>120,
    start:(s,e)=>{ e.tellT=450; s.say(e,'TAKE A NUMBER!','#fff'); },
    update:(s,e,dt,dms)=>{ const p=s.player;
      if (e.ph===0){ e.setPose('windup'); e.face=p.x>e.x?1:-1; if (e.t>450){ e.ph=1; e.t=0; e.n=0; } }
      else { e.setPose('punch2'); if (e.n<3 && e.t>e.n*260){ s.spawnProj('ticket',e,clamp(p.y+(e.n-1)*24,LANE_TOP,LANE_BOT)); e.n++; } if (e.t>850) s.endSpecial(e); } } },
  closed: { can:(s,e)=>e.hp<e.maxHp*0.8 && Math.random()<0.4,
    start:(s,e)=>{ e.closed=true; AudioFX.clank(); e.sign=s.add.text(e.x,e.y-190,'WINDOW\nCLOSED',T(18,'#fff',{backgroundColor:'#b01010',padding:{x:6,y:4}})).setOrigin(0.5).setDepth(2000); },
    update:(s,e,dt,dms)=>{ e.setPose('idle'); if (e.sign){ e.sign.x=e.x; e.sign.y=e.y-190; } e.hp=Math.min(e.maxHp,e.hp+0.06*dt);
      if (e.t>2300){ e.closed=false; if (e.sign){ e.sign.destroy(); e.sign=null; } s.say(e,'NEXT!','#fff'); s.endSpecial(e); } } },
  stamp: { can:(s,e,adx,ady)=>adx<140&&ady<22,
    start:(s,e)=>{ e.tellT=650; e.tellColor=0xff3030; },
    update:(s,e,dt,dms)=>{ const p=s.player;
      if (e.ph===0){ e.setPose('windup'); e.face=p.x>e.x?1:-1; if (e.t>650){ e.ph=1; e.t=0; AudioFX.heavy(); s.cameras.main.shake(150,0.008);
          if (frontHit(e,p,-10,110,26,40) && s.hitPlayer(e,16,{kd:true})){ const st=s.add.text(p.x,p.y-120,'DENIED',T(48,'#ff2020',{stroke:'#fff'})).setOrigin(0.5).setAngle(-14).setDepth(3000); s.tweens.add({targets:st,alpha:0,duration:900,delay:500,onComplete:()=>st.destroy()}); } } }
      else { e.setPose('punch2'); if (e.t>350) s.endSpecial(e); } } },
  // ---- Governor Slick ----
  podium: { can:(s,e)=>!!s.podium,
    start:(s,e)=>{},
    update:(s,e,dt,dms)=>{ const P=s.podium;
      if (e.ph===0){ const mx=P.x-e.x, my=(P.y-6)-e.y; if (Math.abs(mx)>4) e.x+=Math.sign(mx)*Math.min(Math.abs(mx),3*dt); if (Math.abs(my)>3) e.y+=Math.sign(my)*Math.min(Math.abs(my),2*dt);
        e.walkAnim(dms,true); e.face=s.player.x>e.x?1:-1;
        if ((Math.abs(mx)<=4&&Math.abs(my)<=3)||e.t>1600){ e.ph=1; e.t=0; e.tellT=550; s.say(e,pick(['ORDER! ORDER!','NO QUESTIONS!','PRESS CONFERENCE OVER!']),'#ffd84a'); } }
      else if (e.ph===1){ e.setPose('windup'); if (e.t>550){ e.ph=2; e.t=0; s.groundWave(e.x-30,-1); s.groundWave(e.x+30,1); s.cameras.main.shake(220,0.01); AudioFX.heavy(); } }
      else { e.setPose('punch2'); if (e.t>500) s.endSpecial(e); } } },
  teleprompter: { can:(s,e,adx)=>adx>120,
    start:(s,e)=>{ e.tellT=450; s.say(e,pick(['NEXT QUESTION!',"THAT'S A FEDERAL ISSUE!",'PER MY PRESS RELEASE...','I\'LL ALLOW IT.']),'#fff'); },
    update:(s,e,dt,dms)=>{ const p=s.player;
      if (e.ph===0){ e.setPose('windup'); e.face=p.x>e.x?1:-1; if (e.t>450){ e.ph=1; e.t=0; s.spawnProj('teleprompter',e,p.y); } }
      else { e.setPose('punch2'); if (e.t>300) s.endSpecial(e); } } },
  tongue: { can:(s,e,adx,ady)=>adx>50&&adx<330&&ady<22,
    start:(s,e)=>{ e.tellT=480; e.tellColor=0xff60a0; s.say(e,'SSSSS...','#9f6'); },
    update:(s,e,dt,dms)=>{ const p=s.player, g=s.tongueG;
      if (e.ph===0){ e.setPose('windup'); if (e.t>480){ e.ph=1; e.t=0; e.hit=false; AudioFX.tongue(); } }
      else { e.setPose('grab');
        const L = e.t<120 ? e.t/120*330 : e.t<260 ? 330 : Math.max(0, 330*(1-(e.t-260)/160));
        const mx=e.x+e.face*4*e.scale, my=e.y-e.z-37*e.scale;
        g.clear(); g.setDepth(101+e.y); g.fillStyle(0xd02050,1); g.fillRect(e.face>0?mx:mx-L, my-4, L, 8); g.fillStyle(0xff6090,1); g.fillCircle(mx+e.face*L, my, 9);
        if (!e.hit && L>40 && frontHit(e,p,0,L+12,22,60)){ e.hit=true; s.hitPlayer(e,13,{kd:true}); }
        if (e.t>420){ g.clear(); s.endSpecial(e); } } } },
  tail: { can:(s,e,adx,ady)=>adx<170&&ady<46,
    start:(s,e)=>{ e.tellT=450; e.tellColor=0x80ff80; s.say(e,'TAIL WHIP!','#9f6'); },
    update:(s,e,dt,dms)=>{ const p=s.player;
      if (e.ph===0){ e.setPose('windup'); if (e.t>450){ e.ph=1; e.t=0; e.hit=false; s.swoosh(e.x,e.y,175); AudioFX.whoosh(); } }
      else { e.setPose('special'); e.face=(Math.floor(e.t/90)%2)?1:-1;
        if (!e.hit && e.t>60 && Math.abs(p.x-e.x)<175 && Math.abs(p.y-e.y)<48 && p.z<16){ e.hit=true; s.hitPlayer(e,14,{kd:true,dir:p.x>e.x?1:-1}); }
        if (e.t>380){ e.face=p.x>e.x?1:-1; s.endSpecial(e); } } } },
  bubbles: { can:(s)=>s.hazards.filter(h=>h.bubble).length<3,
    start:(s,e)=>{ e.tellT=500; s.say(e,'BUDGET OVERRUN!','#ffd84a'); },
    update:(s,e,dt,dms)=>{ e.setPose('special');
      if (e.ph===0 && e.t>500){ e.ph=1; e.t=0; for (let i=0;i<3;i++) s.spawnBubble(e.x+e.face*40, clamp(e.y+(i-1)*50,LANE_TOP,LANE_BOT), i); }
      else if (e.ph===1 && e.t>400) s.endSpecial(e); } },
  transform: { can:()=>false, update:(s,e,dt,dms)=>s.transformUpdate(e,dt,dms) },
};

// ===================== BOOT =====================
class BootScene extends Phaser.Scene {
  constructor(){ super('Boot'); }
  create(){
    genChars(this); genMisc(this); genBackgrounds(this);
    this.scene.start('Title');
  }
}

// ===================== TITLE =====================
class TitleScene extends Phaser.Scene {
  constructor(){ super('Title'); }
  create(){
    this.started = false;   // scene objects are reused, so one-shot flags must be reset on every visit
    this.ctl = new Controls(this); new TouchPad(this, true);
    const g = this.add.graphics();
    const cols=[0x12062a,0x3a0a4a,0x8a1a5a,0xe8503a,0xf8b040];
    for (let i=0;i<31;i++){ const t=i/30*(cols.length-1), a=Math.floor(t); g.fillStyle(lerpC(cols[a],cols[Math.min(a+1,cols.length-1)],t-a),1); g.fillRect(0,i*10,W,10); }
    for (let y=170;y<300;y+=6){ const dy=y-300, hw=Math.sqrt(Math.max(0,130*130-dy*dy)); const gap=Math.max(0,(y-220)/14);
      g.fillStyle(lerpC(0xffe060,0xff3080,(y-170)/130),1); g.fillRect(480-hw,y,hw*2,6-gap); }
    g.fillStyle(0x2a0a3a,1); g.fillPoints([{x:0,y:300},{x:0,y:250},{x:120,y:210},{x:220,y:260},{x:330,y:230},{x:420,y:300}],true);
    g.fillPoints([{x:960,y:300},{x:960,y:240},{x:860,y:205},{x:760,y:255},{x:640,y:236},{x:560,y:300}],true);
    g.fillStyle(0x140622,1); g.fillRect(0,300,W,240);
    g.lineStyle(2,0xff2aa0,0.6); for (let i=0;i<12;i++){ const y=300+Math.pow(i/11,2)*240; g.lineBetween(0,y,W,y); }
    for (let i=-12;i<=12;i++) g.lineBetween(480+i*20,300,480+i*120,540);
    const pg = this.add.graphics(); const R=(x,y,w,h,c)=>{ pg.fillStyle(c,1); pg.fillRect(x,y,w,h); };
    pg.setScale(2); palm(pg,(x,y,w,h)=>R(x,y,w,h,0x0a0212),40,150,95); palm(pg,(x,y,w,h)=>R(x,y,w,h,0x0a0212),430,150,85);
    this.hero = this.add.sprite(210,505,'hero_idle').setOrigin(0.5,1).setScale(5);
    this.gov = this.add.sprite(760,505,'lizard_idle').setOrigin(0.5,1).setScale(5).setFlipX(true).setTint(0x3a2050);
    this.tweens.add({targets:this.hero,y:500,duration:500,yoyo:true,repeat:-1});
    this.t1 = this.add.text(480,70,'ESCAPE',T(78,'#ffe14a',{stroke:'#c01818',strokeThickness:12})).setOrigin(0.5);
    this.t2 = this.add.text(480,150,'FROM CA',T(96,'#ffffff',{stroke:'#1848c0',strokeThickness:14})).setOrigin(0.5);
    this.tweens.add({targets:[this.t1,this.t2],scale:1.04,duration:380,yoyo:true,repeat:-1,ease:'Sine.inOut'});
    this.add.text(480,218,"A FIGHTING GAME FOR THE PRICE OF ONE MONTH'S RENT",T(16,'#ffd0f0')).setOrigin(0.5);
    this.press = this.add.text(480,300,'PRESS RETURN TO START',T(34,'#ffffff')).setOrigin(0.5);
    this.time.addEvent({delay:450,loop:true,callback:()=>this.press.setVisible(!this.press.visible)});
    this.attract = this.add.text(480,360,'',T(18,'#9ff7ff',{wordWrap:{width:560}})).setOrigin(0.5);
    this.lines = ['THE YEAR IS 2026.','A STUDIO APARTMENT COSTS $4,800 A MONTH.','GAS IS $7.89. THE TRAIN IS "COMING SOON."',
      'ONE MAN HAS HAD ENOUGH.','HE HAS A RENTAL TRUCK. AND NO LICENSE TO DRIVE IT.','THE LAST DMV APPOINTMENT IS IN SACRAMENTO.','HE IS GOING NORTH. ON FOOT.','THEN HE IS GOING TO NEVADA.','NOBODY... AND NO LIZARD... WILL STOP HIM.',
      'HI-SCORE: '+String(GAME.hi).padStart(7,'0')];
    this.li=0; this.attract.setText(this.lines[0]);
    this.time.addEvent({delay:2300,loop:true,callback:()=>{ this.li=(this.li+1)%this.lines.length; this.attract.setText(this.lines[this.li]); }});
    this.add.text(480,424,'ARROWS/WASD MOVE   J PUNCH   K JUMP   L or J+K SPECIAL   RETURN/P PAUSE   M MUTE',T(13,'#ffffff')).setOrigin(0.5);
    this.coinTxt = this.add.text(20,515,'CREDITS 0',T(16,'#ffe14a',{align:'left'})).setOrigin(0,0.5);
    this.add.text(940,515,'INSERT COIN',T(16,'#ffe14a')).setOrigin(1,0.5);
    this.add.text(480,515,'© 1991 UNLICENSED ARCADE CO. NOT ENDORSED BY ANY GOVERNMENT, LIZARD OR OTHERWISE.',T(10,'#c8a0ff')).setOrigin(0.5);
    this.gag = null; this.seq=[]; this.select=null;
    const wake = () => { AudioFX.resume(); if (AudioFX.ctx && !Music.timer) Music.play(0); };
    this.input.keyboard.on('keydown', ev => {
      wake();
      const k = ev.key; const c = (k==='ArrowUp'||k==='w'||k==='W') ? 'U' : (k==='ArrowDown'||k==='s'||k==='S') ? 'D' : 'X';
      this.seq.push(c); this.seq = this.seq.slice(-4);
      if (!this.select && this.seq.join('')==='UUDD'){ this.openSelect(); }
    });
    this.input.on('pointerdown', () => { wake(); if (!this.select) this.startPressed(); });
    this.cameras.main.fadeIn(500);
  }
  openSelect(){
    AudioFX.coin(); this.seq=[];
    if (this.gag){ this.gag.forEach(o=>o.destroy()); this.gag=null; this.time.removeAllEvents(); }
    const bg = this.add.rectangle(480,300,520,330,0x000000,0.88).setStrokeStyle(4,0xffe14a).setDepth(50);
    const hd = this.add.text(480,160,'~ STAGE SELECT ~',T(28,'#ffe14a')).setOrigin(0.5).setDepth(51);
    const opts = [...STAGES.map(s=>s.name),'GOVERNOR SLICK'].map((n,i)=>(i+1)+'  '+n);
    this.selNew=true;   // swallow the Down press that finished the cheat code
    this.selIdx=0; this.selItems = opts.map((o,i)=>this.add.text(480,200+i*34,o,T(22,'#fff')).setOrigin(0.5).setDepth(51));
    const ft = this.add.text(480,440,'CHEATER. (RETURN TO CONFIRM)',T(14,'#ff80c0')).setOrigin(0.5).setDepth(51);
    this.select=[bg,hd,ft,...this.selItems];
    this.ctl.update();   // swallow the ↓ that completed the code so the cursor starts on stage 1
  }
  startPressed(){
    if (this.gag){ this.begin(0); return; }
    AudioFX.resume();
    this.press.setVisible(false);
    const box = this.add.rectangle(480,300,820,170,0x000000,0.85).setStrokeStyle(3,0xffe14a).setDepth(40);
    const tx = this.add.text(480,300,'INSERT COIN',T(28,'#ffe14a',{wordWrap:{width:780}})).setOrigin(0.5).setDepth(41);
    this.gag=[box,tx];
    const steps = [
      [500,  ()=>{ AudioFX.coin(); tx.setText('COIN ACCEPTED: $0.25'); this.coinTxt.setText('CREDITS 1'); }],
      [1300, ()=>{ AudioFX.select(); tx.setText('STATE TAX: -$0.03\nARCADE IMPACT FEE: -$0.04\nCOIN-OP ENVIRONMENTAL REVIEW: -$0.17'); tx.setFontSize(20); }],
      [2600, ()=>{ AudioFX.select(); tx.setText('CREDITS: 0.01'); tx.setFontSize(28); this.coinTxt.setText('CREDITS 0.01'); }],
      [3300, ()=>{ tx.setText('...CLOSE ENOUGH. GOOD LUCK.'); }],
      [4200, ()=>this.begin(0)],
    ];
    steps.forEach(([d,fn])=>this.time.delayedCall(d,fn));
  }
  begin(stage){
    if (this.started) return; this.started=true;
    GAME.score=0; GAME.lives=START_LIVES; GAME.stage=stage; GAME.continues=0; GAME.cured=0; GAME.taxed=0;
    Music.stop(); AudioFX.fanfare();
    this.cameras.main.fadeOut(400);
    this.cameras.main.once('camerafadeoutcomplete', ()=>{ if (stage===STAGES.length) this.scene.start('Boss'); else if (stage===0) this.scene.start('Story',{id:'intro',stage}); else this.scene.start('Map',{stage}); });
  }
  update(){
    this.ctl.update(); const p=this.ctl.pressed;
    if (this.select){
      if (this.selNew){ this.selNew=false; return; }
      if (p.up||p.down){ const n=this.selItems.length; this.selIdx=(this.selIdx+(p.down?1:n-1))%n; AudioFX.select(); }
      this.selItems.forEach((t,i)=>t.setColor(i===this.selIdx?'#ffe14a':'#ffffff').setScale(i===this.selIdx?1.12:1));
      if (p.start||p.j) this.begin(this.selIdx);
      return;
    }
    if (p.start||p.j) this.startPressed();
  }
}

// ===================== STORY (the DMV counter) =====================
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
    sign(710,64,'DEPARTMENT OF MAYBE VEHICLES','#1a3a7a','#ffffff',17); sign(300,70,'NOW SERVING: A-001\nYOUR NUMBER: Z-9999','#111111','#ff4040',20); sign(130,170,'WAIT TIME: YES','#ffffff','#000000',16); sign(395,170,'NO SMILING','#ffd400','#000000',16);
    this.who={ clerk:this.add.sprite(710,320,this.def.clerk+'_idle').setOrigin(0.5,1).setScale(4).setFlipX(true), hero:this.add.sprite(430,390,'hero_idle').setOrigin(0.5,1).setScale(4) };
    const f=this.add.graphics(); f.fillStyle(0x8a5a34,1); f.fillRect(540,270,340,120); f.fillStyle(0xb07a48,1); f.fillRect(530,258,360,16); f.fillStyle(0x6a4426,1); for (let x=560;x<870;x+=80) f.fillRect(x,290,60,84);
    if (this.def.card) licenseCard(this,215,284,false).setAngle(-4);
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
    if (this.ctl.pressed.start||this.ctl.pressed.j) this.advance();   // Space counts as Start here, not as K
    else if (this.ctl.pressed.k||this.ctl.pressed.pause){ this.go(); return; }
    if (this.gone) return;
    if (this.shown<this.full.length){ const o=Math.floor(this.shown); this.shown=Math.min(this.full.length,this.shown+delta*0.045); if (Math.floor(this.shown/3)!==Math.floor(o/3)) AudioFX.tone(this.speaker==='hero'?170:320,0.03,'square',0.05); }
    else { this.wait+=delta; if (this.wait>2600) this.next(); }
    const str=this.full.slice(0,Math.floor(this.shown)); if (this.text.text!==str) this.text.setText(str);
    const talk=this.shown<this.full.length && Math.floor(time/140)%2;
    this.who.hero.y=390-(this.speaker==='hero'&&talk?4:0); this.who.clerk.y=320-(this.speaker==='clerk'&&talk?4:0);
  }
}

// ===================== MAP =====================
const CA_POLY = [[253,30],[438,30],[438,180],[676,380],[684,415],[671,495],[566,505],[561,495],[544,460],[508,435],[491,430],[416,407],[412,375],[372,330],[354,300],[350,283],[328,240],[306,230],[275,185],[244,110],[257,80]];
const NV_POLY = [[438,30],[700,30],[700,350],[676,380],[438,180]];
class MapScene extends Phaser.Scene {
  constructor(){ super('Map'); }
  init(d){ this.to = d.stage ?? 0; this.gone = false; this.ready = false; }
  create(){
    this.ctl = new Controls(this); new TouchPad(this, true);
    const g = this.add.graphics();
    g.fillStyle(0x0b2a5a,1); g.fillRect(0,0,W,H);
    g.lineStyle(1,0x1a4a8a,0.6); for (let x=0;x<W;x+=40) g.lineBetween(x,0,x,H); for (let y=0;y<H;y+=40) g.lineBetween(0,y,W,y);
    const P = a => a.map(([x,y])=>({x,y}));
    g.fillStyle(0x9a8868,1); g.fillPoints(P(NV_POLY),true);
    g.fillStyle(0x7a7a5a,1); g.fillRect(438,0,262,30); g.fillRect(253,0,185,30); g.fillRect(700,0,260,540); g.fillRect(566,505,140,40);
    g.fillStyle(0xe0b860,1); g.fillPoints(P(CA_POLY),true);
    g.lineStyle(3,0x3a2a10,1); g.strokePoints(P(CA_POLY),true);
    g.lineStyle(3,0xffffff,0.9); for (let i=0;i<12;i++){ const t0=i/12, t1=(i+0.5)/12; g.lineBetween(438+(676-438)*t0,180+200*t0,438+(676-438)*t1,180+200*t1); }
    this.add.text(590,120,'NEVADA',T(28,'#fff6c0')).setOrigin(0.5);
    this.add.text(590,152,'(FREEDOM?)',T(14,'#fff6c0')).setOrigin(0.5);
    this.add.text(330,450,'PACIFIC\nOCEAN',T(16,'#6aa0ff')).setOrigin(0.5);
    this.add.text(480,24,'THE ROUTE',T(26,'#ffe14a')).setOrigin(0.5);
    STAGES.forEach((s,i)=>{ const [x,y]=s.mapPos; g.fillStyle(i<this.to?0x777777:0xd02020,1); g.fillCircle(x,y,7); g.lineStyle(2,0x000000,1); g.strokeCircle(x,y,7);
      if (i<this.to){ g.lineStyle(3,0x222222,1); g.lineBetween(x-6,y-6,x+6,y+6); g.lineBetween(x+6,y-6,x-6,y+6); }
      this.add.text(x+12,y-8,s.mapLabel,T(13,'#ffffff',{align:'left'})).setOrigin(0,0.5); });
    const star = this.add.star(NV_POS[0],NV_POS[1],5,6,14,0xffe14a).setStrokeStyle(2,0x000000);
    this.tweens.add({targets:star,scale:1.4,duration:400,yoyo:true,repeat:-1});
    // completed route
    const dots = this.add.graphics();
    const dotted = (a,b,frac,col) => { const len=Math.hypot(b[0]-a[0],b[1]-a[1]); const n=Math.floor(len*frac/12);
      dots.fillStyle(col,1); for (let i=0;i<=n;i++){ const t=i*12/len; dots.fillCircle(a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, 3); } };
    for (let i=1;i<this.to;i++) dotted(STAGES[i-1].mapPos, STAGES[i].mapPos, 1, 0x8a2a2a);
    this.live = this.add.graphics();
    const from = this.to>0 ? STAGES[this.to-1].mapPos : [650,465], to = STAGES[this.to].mapPos;
    this.walker = this.add.image(from[0],from[1],'hero_walk1').setOrigin(0.5,1);   // no license, no truck
    this.add.text(20,520,'ROUTE PLANNED BY THE STATE. EST. COMPLETION: 2087.',T(12,'#9fc0ff',{align:'left'})).setOrigin(0,0.5);
    this.tweens.addCounter({from:0,to:1,duration:1800,ease:'Sine.inOut',
      onUpdate:tw=>{ const f=tw.getValue(); this.live.clear(); const a=from,b=to,len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.floor(len*f/12);
        this.live.fillStyle(0xff3030,1); for (let i=0;i<=n;i++){ const t=i*12/len; this.live.fillCircle(a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, 3); }
        this.walker.setPosition(a[0]+(b[0]-a[0])*f, a[1]+(b[1]-a[1])*f+4).setTexture(Math.floor(f*14)%2?'hero_walk1':'hero_walk2').setFlipX(b[0]<a[0]); if (Math.random()<0.15) AudioFX.tone(300,0.03,'square',0.05); },
      onComplete:()=>this.showCard()});
    this.input.on('pointerdown', ()=>this.go());
    this.cameras.main.fadeIn(400);
    Music.stop();
  }
  showCard(){
    const s=STAGES[this.to];
    const o=this.to<=1?-290:0;   // southern stages: card goes up top so it doesn't cover them
    this.add.rectangle(480,434+o,W,164,0x000000,0.78).setStrokeStyle(3,0xffe14a);
    const a=this.add.text(480,380+o,'STAGE '+(this.to+1)+':  '+s.name,T(34,'#ffe14a')).setOrigin(0.5);
    const b=this.add.text(480,424+o,s.tagline,T(18,'#ffffff',{wordWrap:{width:880}})).setOrigin(0.5);
    const d=this.add.text(480,458+o,s.goal,T(17,'#9fffb0',{wordWrap:{width:900}})).setOrigin(0.5);
    const c=this.add.text(480,493+o,'PRESS RETURN',T(18,'#9ff7ff')).setOrigin(0.5);
    [a,b,d].forEach((o,i)=>{ o.setScale(3).setAlpha(0); this.tweens.add({targets:o,scale:1,alpha:1,duration:300,delay:i*250,ease:'Back.out'}); });
    this.time.addEvent({delay:400,loop:true,callback:()=>c.setVisible(!c.visible)});
    AudioFX.heavy(); this.ready=true;
    this.time.delayedCall(6000,()=>this.go());
  }
  go(){ if (this.gone) return; this.gone=true; this.cameras.main.fadeOut(400); this.cameras.main.once('camerafadeoutcomplete',()=>this.scene.start('Stage',{stage:this.to})); }
  update(){ this.ctl.update(); if (this.ctl.pressed.start || (this.ready && this.ctl.pressed.j)) this.go(); }
}

// ===================== STAGE (data-driven) =====================
class StageScene extends Phaser.Scene {
  constructor(key){ super(key || 'Stage'); }
  init(data){ this.stageIdx = data.stage ?? GAME.stage; this.isBoss=false; }
  create(){
    this.cfg = STAGES[this.stageIdx]; GAME.stage = this.stageIdx;
    this.camX=0; this.enemies=[]; this.props=[]; this.items=[]; this.hazards=[]; this.weather=[];
    // scene instances are reused between stages: reset everything that a previous run may have left behind
    this.fog=null; this.dustOv=null; this.pendingBoss=false; this.transitioning=false; this.bossDone=false; this.lockX=0;
    this.time.paused=false; this.cameras.main.scrollX=0; this.bornAt=this.game.loop.time;
    this.narcan=0; this.cut=null; this.pendingCut=null;
    this.hasZombies=this.cfg.waves.some(w=>w.enemies.some(n=>n.startsWith('zombie')));
    this.zAdd=[]; if (this.cfg.extraZombies){ const [a,b]=this.cfg.extraZombies, last=this.cfg.waves.length-1;   // spread over the waves before the boss
      for (let n=Phaser.Math.Between(a,b);n>0;n--){ const w=Phaser.Math.Between(0,last-1); this.zAdd[w]=(this.zAdd[w]||0)+1; } }
    this.waymos=(this.cfg.waymos||[]).map(w=>({...w,t:0,done:false}));
    this.hitstop=0; this.paused=false; this.locked=false; this.waveIdx=0; this.queue=[]; this.spawnT=0;
    this.cleared=false; this.bossEnt=null; this.barEnt=null; this.barT=0; this.goAllowed=false; this.extraN=0; this.lastQuip=0;
    this.length = this.isBoss ? W : this.cfg.length;
    this.buildBackground();
    this.buildWorld();
    this.tongueG=this.add.graphics();
    const p = this.player = new Ent(this,'hero',160,430,3);
    p.hp=p.maxHp=100; p.lastHit=-9999; p.lastStep=0; p.isPlayer=true;
    this.stars = [0,1,2].map(()=>this.add.image(0,0,'star').setScale(3).setDepth(2500).setVisible(false));
    this.mashText = this.add.text(0,0,'MASH J!',T(18,'#ffe14a')).setOrigin(0.5).setDepth(2600).setVisible(false);
    this.ctl = new Controls(this); this.touch = new TouchPad(this);
    this.buildHUD();
    this.cameras.main.fadeIn(400);
    this.startIntro();
  }
  // ---------- world building ----------
  buildBackground(){
    const cfg=this.cfg, key=cfg.key;
    const sky=this.add.graphics().setScrollFactor(0).setDepth(-100); const cols=cfg.sky;
    for (let i=0;i<22;i++){ const t=i/21*(cols.length-1), a=Math.floor(t); sky.fillStyle(lerpC(cols[a],cols[Math.min(a+1,cols.length-1)],t-a),1); sky.fillRect(0,i*16,W,16); }
    if (key==='sd'){ sky.fillStyle(0xfff4b0,0.35); sky.fillCircle(790,120,54); sky.fillStyle(0xfff8d0,1); sky.fillCircle(790,120,36); }
    if (key==='la'){ sky.fillStyle(0xffd070,0.75); sky.fillCircle(720,130,46); }
    if (key==='hsr'){ for (let y=150;y<300;y+=6){ const dy=y-260, hw=Math.sqrt(Math.max(0,90*90-dy*dy)); sky.fillStyle(lerpC(0xffe080,0xff5070,(y-150)/150),1); sky.fillRect(240-hw,y,hw*2,Math.max(1,6-Math.max(0,(y-220)/10))); } }
    this.bgFar = this.add.tileSprite(0,60,W/2,120,key+'_far').setOrigin(0).setScale(2).setScrollFactor(0).setDepth(-90);
    this.bgMid = this.add.tileSprite(0,110,W/2,110,key+'_mid').setOrigin(0).setScale(2).setScrollFactor(0).setDepth(-60);
    this.bgGnd = this.add.tileSprite(0,300,W/2,120,key+'_gnd').setOrigin(0).setScale(2).setScrollFactor(0).setDepth(0);
    if (key==='la'){ const glow=this.add.rectangle(480,240,W,140,0xff5010,0.18).setScrollFactor(0).setDepth(-85);
      this.tweens.add({targets:glow,alpha:0.35,duration:700,yoyo:true,repeat:-1}); }
    for (const s of cfg.signs){
      const st = s.nobg ? T(s.size||14, s.color) : {fontFamily:FONT,fontSize:(s.size||14)+'px',fontStyle:'bold',color:s.color,backgroundColor:s.bg,padding:{x:6,y:4},align:'center'};
      this.add.text(480+(s.x-480)*s.f, s.y, s.text, st).setOrigin(0.5).setScrollFactor(s.f).setDepth(s.f<0.2?-80:-50);
    }
    const wth = cfg.weather;
    if (wth==='fog'){ this.fog=this.add.tileSprite(0,150,W/2,80,'fog').setOrigin(0).setScale(2).setScrollFactor(0).setDepth(-45).setAlpha(0.9); }
    if (wth==='ash'){ for (let i=0;i<70;i++){ const ember=i%4===0; const o=this.add.rectangle(rnd(0,W),rnd(0,H),ember?3:4,ember?3:3,ember?0xff8a20:0x8a8a8a).setScrollFactor(0).setDepth(950).setAlpha(ember?0.9:0.7);
      this.weather.push({o,vx:rnd(-0.6,0.3),vy:ember?-rnd(0.6,1.4):rnd(0.6,1.5),ember}); } }
    if (wth==='dust'){ this.dustOv=this.add.tileSprite(0,0,W/2,H/2,'dustov').setOrigin(0).setScale(2).setScrollFactor(0).setDepth(940).setAlpha(0.35);
      this.dustHaze=this.add.rectangle(480,270,W,H,0xd8b878,0.1).setScrollFactor(0).setDepth(939); this.tweens.add({targets:this.dustHaze,alpha:0.22,duration:2200,yoyo:true,repeat:-1}); }
  }
  buildWorld(){
    for (const d of this.cfg.decor){ this.add.image(d.x, d.y||346, DECOR[d.type]).setOrigin(0.5,1).setScale(3).setDepth(100+(d.y||346)); }
    for (const d of this.cfg.props) this.addProp(d);
  }
  startIntro(){
    Music.play(this.cfg.song);
    this.banner('STAGE '+(this.stageIdx+1), this.cfg.name, 2200);
    const hl = ui(this.add.text(480,470,this.cfg.heroLine,T(16,'#ffffff',{wordWrap:{width:860}})).setOrigin(0.5).setDepth(3100));
    this.tweens.add({targets:hl,alpha:0,delay:3200,duration:600,onComplete:()=>hl.destroy()});
    this.time.delayedCall(2400,()=>{ this.goAllowed=true; });
  }
  addProp(d){
    const P=PROPS[d.type]; const img=this.add.image(d.x,d.y,P.tex).setOrigin(0.5,1).setScale(3).setDepth(100+d.y);
    this.props.push({x:d.x,y:d.y,z:0,hp:P.hp,img,drop:d.drop,alive:true});
  }
  // ---------- HUD ----------
  buildHUD(){
    this.hud = ui(this.add.graphics().setDepth(1000));
    this.tName = ui(this.add.text(20,14,'HANK',T(18,'#ffe14a',{align:'left'})).setDepth(1001));
    this.tLives = ui(this.add.text(270,40,'',T(18,'#ffffff',{align:'left'})).setDepth(1001));
    this.tScore = ui(this.add.text(110,14,'',T(18,'#ffffff',{align:'left'})).setDepth(1001));
    this.tEnemy = ui(this.add.text(W-320,14,'',T(16,'#ff9090',{align:'left'})).setDepth(1001));
    this.narIcon = ui(this.add.image(24,86,'i_narcan').setOrigin(0.5).setScale(2).setDepth(1001).setVisible(false));
    this.tNar = ui(this.add.text(42,86,'',T(16,'#ff9ac4',{align:'left'})).setOrigin(0,0.5).setDepth(1001));
    this.goText = ui(this.add.text(W-60,220,'GO\n→',T(44,'#ffe14a')).setOrigin(0.5).setDepth(1001).setVisible(false));
    this.time.addEvent({delay:300,loop:true,callback:()=>{ this.goBlink=!this.goBlink; }});
    const pb = ui(this.add.rectangle(480,270,W,H,0x000000,0.65).setDepth(5000));
    const pt = ui(this.add.text(480,220,'PAUSED',T(56,'#ffe14a')).setOrigin(0.5).setDepth(5001));
    const ps = ui(this.add.text(480,310,'RETURN OR P TO RESUME\n\nJ PUNCH (x3 COMBO)   K JUMP   K+J JUMP KICK\nL or J+K SPECIAL (COSTS HEALTH)\nTURN YOUR BACK ON RING LIGHTS. MASH J WHEN GRABBED.',T(16,'#ffffff')).setOrigin(0.5).setDepth(5001));
    this.pauseUI=[pb,pt,ps]; this.pauseUI.forEach(o=>o.setVisible(false));
  }
  drawHUD(){
    const g=this.hud, p=this.player; g.clear();
    const bar=(x,y,w,h,f,col)=>{ g.fillStyle(0x000000,1); g.fillRect(x-2,y-2,w+4,h+4); g.fillStyle(0x7a1010,1); g.fillRect(x,y,w,h);
      g.fillStyle(col,1); g.fillRect(x,y,Math.max(0,w*f),h); g.fillStyle(0xffffff,0.35); g.fillRect(x,y,Math.max(0,w*f),3); };
    g.fillStyle(0x000000,0.5); g.fillRect(8,8,330,62);
    bar(20,42,240,14,p.hp/p.maxHp,0xffd200);
    const sc=(this.cfg.fund?'HOUSE FUND $':'SCORE ')+String(GAME.score).padStart(7,'0'); if (this.tScore.text!==sc) this.tScore.setText(sc);
    const saved=this.hasZombies&&GAME.cured>0, nr=this.narcan>0||saved?'x'+this.narcan+(saved?'  SAVED '+GAME.cured%CURES_PER_LIFE+'/'+CURES_PER_LIFE:''):''; if (this.tNar.text!==nr){ this.tNar.setText(nr); this.narIcon.setVisible(nr!==''); }
    const lv='x'+Math.max(0,GAME.lives); if (this.tLives.text!==lv) this.tLives.setText(lv);
    let e = (this.bossEnt && this.bossEnt.hp>0) ? this.bossEnt : (this.barT>0 ? this.barEnt : null);
    if (e){ g.fillStyle(0x000000,0.5); g.fillRect(W-332,8,324,54); bar(W-320,38,300,e.boss?16:12,e.hp/e.maxHp,e.boss?0xff2a6a:0xff6030);
      const nm=e.name||e.def.name; if (this.tEnemy.text!==nm) this.tEnemy.setText(nm); this.tEnemy.setVisible(true); }
    else this.tEnemy.setVisible(false);
    const goOn = this.goAllowed && !this.locked && !this.cleared && !this.isBoss && this.camX < this.maxScroll()-4;
    this.goText.setVisible(goOn && this.goBlink);
  }
  showEnemyBar(e){ this.barEnt=e; this.barT=2500; }
  togglePause(){
    this.paused=!this.paused; this.pauseUI.forEach(o=>o.setVisible(this.paused));
    if (this.paused){ this.tweens.pauseAll(); this.time.paused=true; Music.duck(true); }
    else { this.tweens.resumeAll(); this.time.paused=false; Music.duck(false); }
    AudioFX.select();
  }
  // ---------- main loop ----------
  update(time, delta){
    this.ctl.update();
    // short grace period so the Return that started the stage can't also pause it
    if (this.ctl.pressed.pause || (this.ctl.pressed.enter && (this.paused || (!this.cut && time-this.bornAt>700)))) this.togglePause();
    if (this.paused) return;
    const dms = Math.min(delta, 50), dt = dms/16.667;
    if (this.hitstop>0){ this.hitstop-=dms; for (const e of this.enemies) if (e.shakeT>0) e.render(); this.player.render(); return; }
    if (this.cut){ this.updateCut(dt,dms); this.updateWeather(dt,time); this.player.render(); for (const e of this.enemies) e.render(); this.drawHUD(); return; }
    this.barT-=dms;
    this.updatePlayer(dt,dms);
    this.updateNarcan();   // before the AI, so a cured zombie never lands the hit
    for (const e of this.enemies){ e.tick(dms); this.updateEnemy(e,dt,dms); }
    for (const e of this.enemies) if (e.remove){ if (this.barEnt===e) this.barEnt=null; if (this.bossEnt===e) this.bossEnt=null; e.destroy(); }
    this.enemies = this.enemies.filter(e=>!e.remove);
    for (const h of this.hazards) if (!h.dead) h.update(dt,dms);
    this.hazards = this.hazards.filter(h=>{ if (h.dead){ h.cleanup && h.cleanup(); return false; } return true; });
    this.updateItems();
    if (!this.enemies.some(e=>e.state==='special'&&e.sp==='tongue')) this.tongueG.clear();
    this.stageLogic(dt,dms);
    this.updateCamera(dt);
    this.updateWeather(dt,time);
    this.player.render(); for (const e of this.enemies) e.render();
    this.drawHUD();
  }
  maxScroll(){ if (this.isBoss) return 0; if (this.locked) return this.lockX; return this.length-W; }
  updateCamera(dt){
    if (this.isBoss) return;
    const target = clamp(this.player.x-400, 0, this.maxScroll());
    if (target>this.camX) this.camX = Math.min(target, this.camX + Math.max(1,(target-this.camX)*0.18)*dt);
    this.camX = Math.min(this.camX, this.maxScroll());
    this.cameras.main.scrollX = Math.round(this.camX);
    this.bgFar.tilePositionX = this.camX*0.12/2; this.bgMid.tilePositionX = this.camX*0.4/2; this.bgGnd.tilePositionX = this.camX/2;
  }
  updateWeather(dt,time){
    if (this.fog) this.fog.tilePositionX = this.camX*0.25/2 + time*0.006;
    if (this.dustOv){ this.dustOv.tilePositionX += 4*dt; this.dustOv.tilePositionY = Math.sin(time/700)*6; }
    for (const w of this.weather){ w.o.x += (w.vx - (w.ember?0:0.3))*dt + Math.sin((time/600)+w.o.y)*0.3; w.o.y += w.vy*dt;
      if (w.o.y>H+5){ w.o.y=-5; w.o.x=rnd(0,W);} if (w.o.y<-5){ w.o.y=H+5; w.o.x=rnd(0,W);} if (w.o.x<-5) w.o.x=W+5; if (w.o.x>W+5) w.o.x=-5; }
  }
  // ---------- waves / stage flow ----------
  stageLogic(dt,dms){
    const waves=this.cfg.waves;
    if (this.pendingCut && ['idle','walk'].includes(this.player.state)){ this.startCut(this.pendingCut); return; }
    const bs=this.bossEnt;
    if (bs && bs.alive){
      const pk=this.locked && waves[this.waveIdx].pickup;
      if (pk && !bs.gotDrop && bs.hp<=bs.maxHp*BOSS_PICKUP.at){ bs.gotDrop=true; this.dropPickup(BOSS_PICKUP[pk],bs); }
      if (bs.def.lizardAt && bs.ck!=='lizard' && bs.hp<=bs.maxHp*bs.def.lizardAt && !['down','dead','getup','special'].includes(bs.state)){
        this.releaseGrab(); bs.state='special'; bs.sp='transform'; bs.t=0; bs.ph=0; bs.shield=true; bs.tellT=1600; bs.tellColor=0x80ff80;
        this.banner('',"HE'S SHEDDING THE SUIT!!",700); AudioFX.roar(); }
    }
    if (!this.locked && !this.cleared && this.waveIdx<waves.length && this.camX >= waves[this.waveIdx].at-2){
      this.camX = waves[this.waveIdx].at; this.lockX = this.camX; this.locked=true; this.startWave(waves[this.waveIdx]);
    }
    this.spawnT-=dms;
    if (this.queue.length && this.spawnT<=0 && this.aliveCount()<MAX_ENEMIES){
      const q=this.queue.shift(); this.spawnEnemy(q.type,q.side); this.spawnT=550;
    }
    if (this.locked && !this.queue.length && !this.pendingBoss && this.aliveCount()===0){
      const w=waves[this.waveIdx]; this.locked=false; this.waveIdx++;
      if (w.boss && this.waveIdx>=waves.length){ this.stageClear(); } else { AudioFX.select(); if (w.boss) this.time.delayedCall(1500,()=>{ if (!this.locked && !this.cleared) Music.play(this.cfg.song); }); }
    }
    if (!this.cleared && !this.isBoss) for (const wm of this.waymos){
      if (wm.done || !(this.waveIdx>wm.wave || (this.locked && this.waveIdx===wm.wave))) continue;
      wm.t+=dms; if (wm.t>=wm.delay && !this.hazards.some(h=>h.waymo)){ wm.done=true; this.spawnWaymo(wm.dir); }
    }
    if (this.cfg.finalBoss && this.waveIdx>=waves.length && !this.transitioning && this.player.x > this.length-150){
      this.transitioning=true; Music.stop(); this.cameras.main.fadeOut(700);
      this.cameras.main.once('camerafadeoutcomplete',()=>this.scene.start('Boss'));
    }
  }
  startWave(w){
    w.enemies.forEach((s,i)=>{ const left=s.endsWith('<'); this.queue.push({type:left?s.slice(0,-1):s, side:left?-1:(i%3===2?-1:1)}); });
    for (let n=this.zAdd[this.waveIdx]||0;n>0;n--) this.queue.splice(Phaser.Math.Between(1,this.queue.length),0,{type:'zombie',side:Math.random()<0.5?-1:1});
    this.spawnT=200;
    if (w.boss){
      this.pendingBoss=true; this.bossDone=false; Music.stop();
      if (w.talk){ this.pendingCut=w; return; }
      if (w.line){   // no title card: he just walks in, already fighting
        this.time.delayedCall(400,()=>{ const b=this.spawnBoss(w,w.from==='left'?-1:1); this.bossEnt=b; this.pendingBoss=false; this.say(b,w.line,'#fff'); Music.play(5); });
        return; }
      this.time.delayedCall(900,()=>{
        const b=this.spawnBoss(w,1); b.state='special'; b.sp='wait'; b.waitMs=2600; b.t=0; b.ph=0;
        this.bossEnt=b; this.pendingBoss=false; this.bossCard(b.def); Music.play(5); AudioFX.roar();
      });
    }
  }
  spawnBoss(w,side){   // boss with this wave's tweaks applied
    const b=this.spawnEnemy(w.boss,side,{y:430}), o={}; for (const k of ['quips','moves']) if (w[k]) o[k]=w[k];
    b.def={...b.def,...o}; b.moves=b.def.moves; b.hp=b.maxHp=Math.round(b.def.hp*(w.hpMul||1));
    if (b.def.lizardAt) b.minHp=Math.floor(b.maxHp*b.def.lizardAt);   // can't be beaten before he changes
    return b;
  }
  summonPair(e){   // the viaduct has no right-hand side to walk in from, so there both come from the left
    const t=e.def.summon.type, n=e.def.summon.voters;
    if (n){   // any regular enemies, all different, at most one of them a thrower
      const c=[]; for (const k of Phaser.Utils.Array.Shuffle(Object.keys(ENEMIES))) if (c.length<n && !(ENEMIES[k].proj && c.some(o=>ENEMIES[o].proj))) c.push(k);
      c.forEach((k,i)=>this.spawnEnemy(k,-1,{x:-50-i*50,y:LANE_TOP+25+i*(LANE_BOT-LANE_TOP-50)/(n-1)}));
      if (c.includes('zombie')) this.spawnItem('narcan',rnd(150,700),rnd(LANE_TOP+25,LANE_BOT-25));
      AudioFX.select(); return;
    }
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
        if (h.t>1500 && b.alive && !['down','dead','getup'].includes(b.state) && Math.abs(b.x-x)<40 && Math.abs(b.y-y)<22){
          h.dead=true; b.hp=Math.min(b.maxHp,b.hp+b.maxHp*B.heal); b.flashT=200; this.splash(x,y-20,P.bits); AudioFX.roar();
          this.say(b,P.got,'#ffd84a'); b.cd=1300; b.moveCd=1800; this.popup(b.x,b.y-95,'+'+Math.round(B.heal*100)+'% HEALTH','#ff6060'); } },
      onPunch:()=>{ if (!h.down || h.dead) return; this.spark(x,y-20); AudioFX.hit(); this.splash(x,y-20,P.bits);
        if (--h.hp<=0){ h.dead=true; GAME.score+=1000; this.popup(x,y-60,'DENIED! +1000','#9fff9f'); } },
      cleanup:()=>{ sh.destroy(); im.destroy(); lb.destroy(); }};
    b.seek=h; b.moveCd=Math.max(b.moveCd,1500); this.hazards.push(h); return h;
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
    const c=this.cut, b=c.b; c.objs.forEach(o=>o.destroy()); this.cut=null; this.pendingBoss=false; this.bossEnt=b; this.bornAt=this.game.loop.time;   // a leftover Return tap must not pause
    b.state='special'; b.sp='wait'; b.waitMs=700; b.t=0; b.ph=0; this.player.inv=600;
    Music.play(5); AudioFX.roar();
  }
  stageClear(){
    this.cleared=true; Music.stop(); AudioFX.fanfare();
    const p=this.player; const bonus=Math.round(p.hp)*100; GAME.score+=bonus;
    this.banner('STAGE CLEAR!','VITALITY BONUS  '+bonus,3200);
    this.time.delayedCall(800,()=>{ if (['idle','walk','land'].includes(p.state)){ p.state='win'; p.t=0; } });
    this.time.delayedCall(4200,()=>{ this.cameras.main.fadeOut(500); this.cameras.main.once('camerafadeoutcomplete',()=>{ const stage=this.stageIdx+1; if (stage>=STAGES.length) this.scene.start('Victory'); else if (this.cfg.outro) this.scene.start('Story',{id:this.cfg.outro,stage}); else this.scene.start('Map',{stage}); }); });
  }
  // ---------- player ----------
  updatePlayer(dt,dms){
    const p=this.player, c=this.ctl.cur, pr=this.ctl.pressed;
    p.tick(dms); p.t+=dms;
    const wantSpecial = pr.l || (pr.j && c.k) || (pr.k && c.j);
    if (wantSpecial && ['idle','walk','attack','jump','land'].includes(p.state) && !this.cleared) this.doSpecial();
    switch(p.state){
      case 'idle': case 'walk': {
        const mx=(c.right?1:0)-(c.left?1:0), my=(c.down?1:0)-(c.up?1:0);
        p.x+=mx*3.4*dt; p.y+=my*2.3*dt; if (mx) p.face=mx;
        p.state=(mx||my)?'walk':'idle'; p.walkAnim(dms, mx||my);
        if (pr.j){ const step=(this.time.now-p.lastHit<400 && p.lastStep<3)?p.lastStep+1:1; this.startAttack(step); }
        else if (pr.k){ p.state='jump'; p.t=0; p.vz=11.5; p.vx=mx*3.6; p.jk=false; p.hitSet.clear(); AudioFX.jump(); }
        break; }
      case 'attack': {
        const a=ATK[p.step];
        if (pr.j && p.t>a.a0*0.5) p.queue=true;
        if (p.t>=a.a0 && p.t<=a.a1) this.playerHitCheck(a);
        if (p.t>=a.dur){ if (p.queue && p.step<3) this.startAttack(p.step+1); else p.state='idle'; }
        break; }
      case 'jump': {
        p.z+=p.vz*dt; p.vz-=0.6*dt; p.x+=p.vx*dt; if (c.up) p.y-=1.2*dt; if (c.down) p.y+=1.2*dt;
        if (pr.j && !p.jk){ p.jk=true; p.hitSet.clear(); AudioFX.swing(); }
        p.setPose(p.jk?'jkick':'jump'); if (p.jk) this.playerHitCheck(JUMPKICK);
        if (p.z<=0){ p.z=0; p.state='land'; p.t=0; AudioFX.land(); }
        break; }
      case 'land': p.setPose('crouch'); if (p.t>90) p.state='idle'; break;
      case 'special': {
        p.setPose('special'); p.face = (Math.floor(p.t/70)%2)?1:-1; if (p.z>0) p.z=Math.max(0,p.z-5*dt);
        if (!p.spDone && p.t>60){ p.spDone=true;
          for (const e of this.enemies){ if (!e.alive||e.state==='down'||e.state==='dead') continue;
            if (Math.abs(e.x-p.x)<145 && Math.abs(e.y-p.y)<60) this.hitEnemy(e,14,e.x>=p.x?1:-1,true,true); }
          for (const h of this.hazards) if (h.punchable && Math.abs(h.x-p.x)<160 && Math.abs(h.y-p.y)<70) h.onPunch();
          for (const pr2 of this.props) if (pr2.alive && Math.abs(pr2.x-p.x)<140 && Math.abs(pr2.y-p.y)<60) { pr2.hp=1; this.hitProp(pr2); }
        }
        if (p.t>480){ p.state='idle'; p.z=0; p.face=p.lastFace||1; }
        break; }
      case 'hurt': p.setPose('hurt'); p.x+=p.vx*dt; p.vx*=0.85; if (p.t>320) p.state='idle'; break;
      case 'stunned': p.setPose('hurt'); if (p.t>p.stunDur) p.state='idle'; break;
      case 'grabbed': p.setPose('hurt');
        if (pr.j||pr.k||pr.left||pr.right||pr.l){ p.mash++; p.shakeT=90; }
        if (p.mash>=7) this.breakGrab(); break;
      case 'down': case 'dead':
        this.fallPhysics(p,dt); p.setPose('hurt');
        if (p.landed){ if (p.state==='dead'){ if (p.t>1500 && !p.handled){ p.handled=true; this.playerDied(); } } else if (p.t>650){ p.state='getup'; p.t=0; } }
        break;
      case 'getup': p.setPose('crouch'); if (p.t>300){ p.state='idle'; p.inv=900; } break;
      case 'respawn': p.setPose('jump'); p.z+=p.vz*dt; p.vz-=0.6*dt;
        if (p.z<=0){ p.z=0; p.state='idle'; p.inv=2200; AudioFX.heavy(); this.cameras.main.shake(200,0.01); this.dust(p.x,p.y,10);
          for (const e of this.enemies) if (e.alive && !e.boss && Math.abs(e.x-p.x)<260 && e.state!=='down') this.knockDown(e,e.x>p.x?1:-1,1); }
        break;
      case 'win': p.setPose(Math.floor(p.t/300)%2?'special':'idle'); break;
    }
    if (p.state!=='special') p.lastFace=p.face;
    const minX = this.isBoss ? 30 : this.camX+24, maxX = this.isBoss ? 850 : this.camX+W-24;
    p.x=clamp(p.x,minX,maxX); p.y=clamp(p.y,LANE_TOP,LANE_BOT);
    // stun stars + mash prompt
    const stun = p.state==='stunned';
    this.stars.forEach((s,i)=>{ s.setVisible(stun); if (stun){ const a=this.time.now/150+i*2.1; s.x=p.x+Math.cos(a)*26; s.y=p.y-p.z-150+Math.sin(a)*7; } });
    this.mashText.setVisible(p.state==='grabbed' && Math.floor(this.time.now/150)%2===0); this.mashText.setPosition(p.x,p.y-175);
  }
  startAttack(step){
    const p=this.player; p.state='attack'; p.step=step; p.t=0; p.queue=false; p.hitSet.clear(); p.setPose(ATK[step].pose); p.lastStep=step; AudioFX.swing();
  }
  playerHitCheck(a){
    const p=this.player;
    for (const e of this.enemies){
      if (!e.alive || p.hitSet.has(e) || e.state==='down' || e.state==='dead' || e.inv>0) continue;
      if (frontHit(p,e,-12,a.reach,a.lane||22,a.ztol||45)){ p.hitSet.add(e); this.hitEnemy(e,a.dmg,p.face,!!a.kd,!!a.heavy); p.lastHit=this.time.now; }
    }
    for (const pr of this.props){ if (pr.alive && !p.hitSet.has(pr) && frontHit(p,pr,-12,a.reach,26,100)){ p.hitSet.add(pr); this.hitProp(pr); } }
    for (const h of this.hazards){ if (h.punchable && !h.dead && !p.hitSet.has(h) && frontHit(p,h,-12,a.reach+10,26,120)){ p.hitSet.add(h); h.onPunch(); } }
  }
  doSpecial(){
    const p=this.player; p.state='special'; p.t=0; p.spDone=false; p.inv=520;
    p.hp=Math.max(1,p.hp-SPECIAL_COST); AudioFX.special(); this.cameras.main.flash(120,255,255,255);
    const ring=this.add.circle(p.x,p.y-60,20,0xffffff,0).setStrokeStyle(6,0xfff6a0,1).setDepth(2400);
    this.tweens.add({targets:ring,scaleX:7,scaleY:3.5,alpha:0,duration:380,onComplete:()=>ring.destroy()});
    if (p.state==='grabbed') this.releaseGrab();
  }
  grabPlayer(e){ const p=this.player; this.releaseGrab(); p.state='grabbed'; p.grabber=e; p.mash=0; p.t=0; p.face=-e.face; e.grabbing=true; AudioFX.groan(); }
  releaseGrab(){ const p=this.player; if (p.grabber){ p.grabber.grabbing=false; p.grabber=null; } if (p.state==='grabbed'){ p.state='idle'; p.t=0; } }
  breakGrab(){ const p=this.player, g=p.grabber; this.releaseGrab(); p.inv=400; if (g && g.alive){ this.hitEnemy(g,6,g.x>p.x?1:-1,true,true); this.say(p,'GET OFF ME!','#fff'); } }
  chip(dmg){ const p=this.player; p.hp-=dmg; p.flashT=60; AudioFX.hit(); if (p.hp<=0){ p.hp=0; const g=p.grabber; this.releaseGrab(); this.knockDown(p,g&&g.x<p.x?1:-1,1.2); p.state='dead'; AudioFX.die(); } }
  hitPlayer(src,dmg,opts={}){
    const p=this.player;
    if (p.inv>0 || ['down','dead','respawn','special','getup','win'].includes(p.state) || this.cleared) return false;
    if (p.state==='grabbed' && src!==p.grabber) this.releaseGrab();
    if (p.state==='grabbed') this.releaseGrab();
    const dir = opts.dir ?? (src ? (Math.sign(p.x-src.x)||1) : 1);
    p.hp-=dmg; p.flashT=80; this.hitstop=Math.max(this.hitstop,70); AudioFX.hit(); this.cameras.main.shake(100,0.005);
    this.spark(p.x-dir*8, p.y-p.z-90);
    if (this.bossEnt && this.bossEnt.alive && this.bossEnt.def.tax) this.collectTax(this.bossEnt);
    if (p.hp<=0){ p.hp=0; p.face=-dir; this.knockDown(p,dir,1.3); p.state='dead'; AudioFX.die(); }
    else if (opts.kd){ p.face=-dir; this.knockDown(p,dir,1); }
    else if (opts.stun){ p.state='stunned'; p.t=0; p.stunDur=opts.stun; AudioFX.stun(); }
    else { p.state='hurt'; p.t=0; p.vx=dir*2.5; }
    return true;
  }
  collectTax(e){   // Hank's points are his house money
    const p=this.player, amt=Math.min(GAME.score,Math.max(TAX.min,Math.round(GAME.score*TAX.rate)));
    if (amt<=0){ this.popup(p.x,p.y-190,'BROKE! NOTHING LEFT TO TAX','#ff8080'); return; }
    GAME.score-=amt; GAME.taxed+=amt; this.popup(p.x,p.y-190,'TAXED! -$'+amt.toLocaleString('en-US'),'#ff6060'); AudioFX.coin();
    this.tScore.setColor('#ff5050'); this.time.delayedCall(450,()=>this.tScore.active&&this.tScore.setColor('#ffffff'));
    for (let i=0;i<7;i++){ const c=this.add.image(p.x+rnd(-15,15),p.y-80+rnd(-20,20),'i_coin').setScale(2).setDepth(2500);
      this.tweens.add({targets:c,x:e.x,y:e.y-90,duration:420,delay:i*45,ease:'Quad.in',onComplete:()=>c.destroy()}); }
  }
  playerDied(){
    GAME.lives--;
    if (GAME.lives<=0){ Music.stop(); this.cameras.main.fadeOut(800);
      this.cameras.main.once('camerafadeoutcomplete',()=>this.scene.start('GameOver',{from:this.scene.key,stage:this.stageIdx})); return; }
    const p=this.player; p.hp=p.maxHp; p.state='respawn'; p.z=420; p.vz=0; p.t=0; p.handled=false; p.landed=false;
    p.x = this.isBoss ? 200 : this.camX+260; this.banner('',pick(['"I\'M NOT DONE. I STILL HAVE A DEPOSIT TO GET BACK."','"NOT TODAY. I HAVE AN APPOINTMENT."']),1800);
  }
  // ---------- physics helpers ----------
  knockDown(e,dir,pow=1){
    e.state='down'; e.t=0; e.landed=false; e.bounced=false; e.vz=6*pow; e.vx=dir*4*pow; e.z=Math.max(e.z,1); e.tellT=0;
    if (e.grabbing) this.releaseGrab();
    this.openWindow(e);
  }
  openWindow(e){ if (e.closed){ e.closed=false; if (e.sign){ e.sign.destroy(); e.sign=null; } } }
  fallPhysics(e,dt){
    if (e.landed) return;
    e.z+=e.vz*dt; e.vz-=0.55*dt; e.x+=e.vx*dt;
    if (this.isBoss) e.x=clamp(e.x,20,880);
    if (e.z<=0 && e.vz<0){ e.z=0;
      if (!e.bounced){ e.bounced=true; e.vz=3; e.vx*=0.5; AudioFX.land(); this.cameras.main.shake(70,0.004); this.dust(e.x,e.y,5); }
      else { e.landed=true; e.t=0; e.vx=0; } }
  }
  // ---------- enemies ----------
  aliveCount(){ let n=0; for (const e of this.enemies) if (e.alive) n++; return n; }
  aggressors(){ let n=0; for (const e of this.enemies) if (e.alive && (e.aggro||e.state==='windup'||e.state==='attack'||e.state==='special')) n++; return n; }
  spawnEnemy(type,side,opts={}){
    const d=ENEMIES[type]||BOSSES[type]; const ch=d.looks?pick(d.looks):d.char||type;
    const x = opts.x ?? (side<0 ? this.camX-60 : this.camX+W+60);
    const y = opts.y ?? rnd(LANE_TOP+10,LANE_BOT-10);
    const e = new Ent(this,ch,x,y,d.scale||3);
    e.def=d; e.type=type; e.hp=e.maxHp=d.hp; e.state='approach'; e.cd=rnd(500,1500); e.face=side<0?1:-1;
    e.slot=this.enemies.length%3; e.yoff=rnd(-70,70); e.ay=rnd(-5,5); e.boss=!!d.boss; e.moveCd=1500; e.moves=d.moves; e.name=d.name;
    if (type==='extra') e.name='EXTRA #'+(++this.extraN);
    this.enemies.push(e); return e;
  }
  endSpecial(e){ e.state='recover'; e.t=0; e.tellT=0; e.tellColor=null; e.vx=0; }
  trySpecial(e,adx,ady){
    const list=e.moves||(e.def.special?[e.def.special]:null); if (!list) return false;
    if (e.boss && e.moveCd>0) return false;
    const name=pick(list), S=SPECIALS[name];
    if (S && S.can(this,e,adx,ady)){ e.state='special'; e.sp=name; e.t=0; e.ph=0; e.aggro=true; S.start && S.start(this,e); if (e.boss) e.moveCd=rnd(1700,3000)*(e.phase===3?0.7:1); return true; }
    return false;
  }
  updateEnemy(e,dt,dms){
    const p=this.player, d=e.def; e.t+=dms; e.cd-=dms; e.moveCd-=dms;
    if (d.drivers && e.alive){ const D=d.drivers; e.carT=(e.carT??0)-dms;
      if (e.hp<e.maxHp*D.below && e.carT<=0 && !this.hazards.some(h=>h.waymo)){ e.carT=D.every; this.say(e,D.line,'#ffd84a');
        this.spawnWaymo(Math.random()<0.5?-1:1,{car:'uninsured',y:rnd(LANE_TOP+16,LANE_BOT-6),bossDmg:D.selfDmg}); } }
    if (e.state==='cured'){   // says thanks, then runs off screen; no longer a target
      if (e.t>450){ e.x+=e.face*5.5*dt; e.walkAnim(dms*1.6,true); }
      if (e.x<this.camX-80 || e.x>this.camX+W+80) e.remove=true;
      return; }
    if (d.range && e.z>0 && !['special','down','dead'].includes(e.state)) e.z=Math.max(0,e.z-6*dt);   // knocked out of a hop
    const dx=p.x-e.x, dy=p.y-e.y, adx=Math.abs(dx), ady=Math.abs(dy);
    const pAvail = !['dead','respawn','down','win'].includes(p.state) && !this.cleared;
    switch(e.state){
      case 'approach': {
        if (adx>8) e.face=dx>0?1:-1;
        const aggro = e.aggro || this.aggressors() < (e.boss?3:2);
        let tx, ty; const seek=e.seek && !e.seek.dead && e.seek.down ? e.seek : null;   // boss runs for his pickup
        if (seek){ tx=seek.x; ty=seek.y; if (Math.abs(tx-e.x)>8) e.face=tx>e.x?1:-1; }
        else if (d.range && pAvail){ tx=clamp(p.x-e.face*d.range,this.camX+50,this.camX+W-50); ty=clamp(p.y+e.yoff*0.7,LANE_TOP,LANE_BOT); }
        else if (aggro && pAvail){ e.aggro=true; tx=p.x-e.face*(d.reach-10); ty=p.y+e.ay; }
        else { tx=p.x-e.face*(170+e.slot*40); ty=clamp(p.y+e.yoff,LANE_TOP,LANE_BOT); if (!pAvail) e.aggro=false;
          if (!this.isBoss) tx=clamp(tx,this.camX+60,this.camX+W-60); }
        const sp=d.speed*(e.speedMul||1)*(seek?BOSS_PICKUP.rush:1); const mx=tx-e.x, my=ty-e.y; let moving=false;
        if (Math.abs(mx)>4){ e.x+=Math.sign(mx)*Math.min(Math.abs(mx),sp*dt); moving=true; }
        if (Math.abs(my)>3){ e.y+=Math.sign(my)*Math.min(Math.abs(my),sp*0.7*dt); moving=true; }
        e.walkAnim(dms,moving); if (seek) break;
        if (d.quips && Math.random()<0.0015*dt && this.time.now-this.lastQuip>2600){ this.lastQuip=this.time.now; this.say(e,pick(d.quips),'#ffffff'); }
        if (pAvail && e.cd<=0 && this.trySpecial(e,adx,ady)) break;
        if (aggro && !d.range && pAvail && e.cd<=0 && adx<d.reach+6 && adx>d.reach-40 && ady<12 && p.z<40){ e.state='windup'; e.t=0; e.tellT=d.windup*(e.windMul||1); e.tellColor=null; if (d.swingLine && Math.random()<0.4) this.say(e,pick(d.swingLine),'#fff'); }
        break; }
      case 'windup': e.setPose('windup'); if (e.t>=d.windup*(e.windMul||1)){ e.state='attack'; e.t=0; e.hit=false; e.tellT=0; AudioFX.swing(); } break;
      case 'attack': e.setPose('punch2');
        if (!e.hit && e.t>40){ e.hit=true; if (frontHit(e,p,-10,d.reach+18,18,35) && this.hitPlayer(e,d.dmg,{kd:d.kd})) this.onEnemyHit(e); }
        if (e.t>240){ e.state='recover'; e.t=0; } break;
      case 'recover': e.setPose('idle');
        if (e.t>300){ e.cd=d.cd*rnd(0.7,1.3); e.aggro=false; if (Math.random()<(d.retreat??0.3)){ e.state='retreat'; e.t=0; } else e.state='approach'; } break;
      case 'retreat': e.face=dx>0?1:-1; e.x-=e.face*d.speed*0.8*dt; e.walkAnim(dms,true); if (e.t>650) e.state='approach'; break;
      case 'hurt': e.setPose('hurt'); e.x+=e.vx*dt; e.vx*=0.85; if (e.t>300){ e.state='approach'; e.cd=Math.max(e.cd,300); } break;
      case 'down': case 'dead':
        this.fallPhysics(e,dt); e.setPose('hurt');
        if (e.landed){ if (e.state==='dead'){ if (e.t>500) e.fade=(Math.floor(e.t/60)%2)?0.2:1; if (e.t>1100 && !e.boss) e.remove=true; }
          else if (e.t>(e.boss?500:750)){ e.state='getup'; e.t=0; } }
        break;
      case 'getup': e.setPose('crouch'); if (e.t>300){ e.state='approach'; e.inv=450; e.cd=Math.max(e.cd,400); } break;
      case 'special': SPECIALS[e.sp].update(this,e,dt,dms); break;
    }
    e.y=clamp(e.y,LANE_TOP,LANE_BOT);
    if (this.isBoss){ if (e.x>=40) e.entered=true; e.x=clamp(e.x,e.entered?40:-160,870); }
    else {
      if (!e.entered && e.x>this.camX+30 && e.x<this.camX+W-30) e.entered=true;
      e.x = e.entered ? clamp(e.x,this.camX+20,this.camX+W-20) : clamp(e.x,this.camX-160,this.camX+W+160);
    }
  }
  onEnemyHit(e){
    if (e.def.steal){ const s=Math.min(GAME.score,e.def.steal); GAME.score-=s; this.say(e,'RENT DUE! -'+s,'#ffe14a'); AudioFX.coin(); }
  }
  canRunOver(e){ return e.alive && e.inv<=0 && !['down','dead'].includes(e.state) && !(e.state==='special' && e.sp==='wait'); }
  // env = damage not dealt by the player (scooter, Waymo): no per-hit points, KOs still score
  hitEnemy(e,dmg,dir,kd,heavy,env=false){
    if (e.closed || e.shield){ this.spark(e.x-dir*10,e.y-100); AudioFX.clank(); this.say(e,e.closed?'*WINDOW CLOSED*':'*NO EFFECT*','#aaa'); return; }
    e.hp-=dmg; if (e.minHp!==undefined) e.hp=Math.max(e.hp,e.minHp);
    e.flashT=70; e.shakeT=heavy?120:70; this.hitstop=Math.max(this.hitstop,heavy?110:60);
    this.spark(e.x-dir*12, e.y-e.z-(e.scale*30)); AudioFX[heavy?'heavy':'hit']();
    if (heavy) this.cameras.main.shake(120,0.006);
    if (!env) GAME.score+=dmg*10; this.showEnemyBar(e);
    if (e.grabbing) this.releaseGrab();
    if (e.hp<=0){ e.hp=0; e.alive=false; this.knockDown(e,dir,1.3); e.state='dead'; GAME.score+=e.def.score; this.popup(e.x,e.y-170,'+'+e.def.score,'#ffe14a');
      if (e.boss) this.bossDefeated(e); return; }
    if (kd){ this.knockDown(e,dir,e.boss?0.7:1); return; }
    if (e.boss && (e.state==='special'||e.state==='windup'||e.state==='attack')) return; // super armor
    if (e.state==='special' && e.sp==='wait') return;
    e.state='hurt'; e.t=0; e.vx=dir*2.2; e.tellT=0;
  }
  bossDefeated(e){
    if (this.bossDone) return; this.bossDone=true; Music.stop();
    this.hitstop=600; this.cameras.main.flash(400,255,255,255); this.cameras.main.shake(600,0.012); AudioFX.roar();
    for (const o of this.enemies) if (o!==e && o.alive){ o.hp=0; o.alive=false; this.knockDown(o,o.x>e.x?1:-1,1); o.state='dead'; GAME.score+=o.def.score; }
    this.clearHazards(); this.releaseGrab();
    this.time.delayedCall(300,()=>{ this.explosion(e.x,e.y-80,1.2); });
    this.time.delayedCall(1800,()=>{ e.remove=true; });
  }
  clearHazards(){ for (const h of this.hazards){ h.cleanup && h.cleanup(); } this.hazards=[]; }
  // ---------- props / items ----------
  hitProp(pr){
    pr.hp--; pr.img.setTintFill(0xffffff); this.time.delayedCall(70,()=>pr.img.active&&pr.img.clearTint()); AudioFX.thud();
    this.tweens.add({targets:pr.img,x:pr.x+6,duration:40,yoyo:true,repeat:1,onComplete:()=>{ if (pr.img.active) pr.img.x=pr.x; }});
    if (pr.hp<=0){ pr.alive=false; AudioFX.breakProp(); this.debris(pr.x,pr.y-25); pr.img.destroy(); GAME.score+=100; if (pr.drop) this.spawnItem(pr.drop,pr.x,pr.y); }
  }
  spawnItem(type,x,y){
    const I=ITEMS[type]; const img=this.add.image(x,y,I.tex).setOrigin(0.5,1).setScale(3).setDepth(100+y-2);
    this.tweens.add({targets:img,y:y-40,duration:220,yoyo:true,ease:'Quad.out'});
    this.items.push({x,y,img,I,born:this.time.now});
  }
  // narcan: a zombie that touches a dose on the ground, or touches Hank while he carries one, is cured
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
    if (++GAME.cured%CURES_PER_LIFE===0){ GAME.lives++; AudioFX.coin(); this.banner('EXTRA LIFE!',CURES_PER_LIFE+' ZOMBIES SAVED',1500); }
  }
  updateItems(){
    const p=this.player;
    for (const it of this.items){
      if (this.time.now-it.born<450) continue;
      if (Math.abs(p.x-it.x)<36 && Math.abs(p.y-it.y)<22 && p.z<20 && ['idle','walk','attack','land'].includes(p.state)){
        it.got=true; it.img.destroy(); AudioFX.pickup();
        if (it.I.heal){ p.hp=Math.min(p.maxHp,p.hp+it.I.heal); this.popup(it.x,it.y-80,it.I.label+(it.I.heal===Infinity?'  FULL HP!':'  +'+it.I.heal+' HP'),'#9fff9f'); }
        if (it.I.narcan){ this.narcan++; this.popup(it.x,it.y-80,'NARCAN! LET A ZOMBIE TOUCH YOU','#ff9ac4'); }
        if (it.I.score){ GAME.score+=it.I.score; this.popup(it.x,it.y-80,it.I.label+'  +'+it.I.score,'#ffe14a'); }
      }
    }
    this.items=this.items.filter(i=>!i.got);
  }
  // ---------- hazards ----------
  spawnProj(type,src,y){
    const P=PROJ[type]; const x0=src.x+src.face*34;
    const img=this.add.image(x0,y-P.z,P.tex).setScale(3);
    const sh=this.add.image(x0,y,'shadow').setAlpha(0.3).setScale(1.2,1.2).setDepth(5);
    const h={x:x0,y,z:P.z,vx:src.face*P.speed,punchable:true,life:0,
      update:(dt,dms)=>{ h.x+=h.vx*dt; h.life+=dms; if (P.spin) img.angle+=14*dt*Math.sign(h.vx); img.x=h.x; img.y=h.y-h.z; img.setDepth(100+h.y); sh.x=h.x;
        const p=this.player;
        if (Math.abs(p.x-h.x)<26 && Math.abs(p.y-h.y)<18 && p.z<h.z-12){ if (this.hitPlayer(src,P.dmg,{kd:P.kd,stun:P.stun,dir:Math.sign(h.vx)})) { h.dead=true; return; } }
        const cx=this.isBoss?0:this.camX; if (h.x<cx-80||h.x>cx+W+80||h.life>5000) h.dead=true; },
      onPunch:()=>{ this.spark(h.x,h.y-h.z); AudioFX.pop(); GAME.score+=50; this.popup(h.x,h.y-h.z-30,'+50','#fff'); h.dead=true; },
      cleanup:()=>{ img.destroy(); sh.destroy(); }};
    this.hazards.push(h); return h;
  }
  // high arc: always leaves the hand at LOB.angle degrees; speed is set so it lands where Hank is standing now
  spawnLob(type,src){
    const P=PROJ[type], p=this.player, a=LOB.angle*Math.PI/180, x0=src.x+src.face*20, y0=src.y, z0=src.z+LOB.z;
    const ty=clamp(p.y,LANE_TOP,LANE_BOT), d=clamp(Math.abs(p.x-x0),50,LOB.reach-20), dir=p.x>=x0?1:-1, tx=x0+dir*d;
    const v=Math.sqrt(LOB.gravity*d*d/(2*Math.cos(a)**2*(z0+d*Math.tan(a)))), vx=v*Math.cos(a)*dir, frames=d/Math.abs(vx);
    const img=this.add.image(x0,y0-z0,P.tex).setScale(3), sh=this.add.image(x0,y0,'shadow').setAlpha(0.3).setDepth(5);
    const mark=this.add.ellipse(tx,ty,46,16).setStrokeStyle(2,0xff5050,0.8).setDepth(6);
    const h={x:x0,y:y0,z:z0,vx,vz:v*Math.sin(a),lob:true,punchable:true,
      update:(dt,dms)=>{ h.x+=h.vx*dt; h.y+=(ty-y0)/frames*dt; h.z+=h.vz*dt-0.5*LOB.gravity*dt*dt; h.vz-=LOB.gravity*dt; img.angle+=11*dt*dir;
        img.x=h.x; img.y=h.y-h.z; img.setDepth(100+h.y); sh.setPosition(h.x,h.y);
        if (Math.abs(p.x-h.x)<24 && Math.abs(p.y-h.y)<18 && h.z>p.z-5 && h.z<p.z+100 && this.hitPlayer(src,P.dmg,{dir})){ h.dead=true; this.splash(h.x,h.y-h.z,P.splash); return; }
        for (const o of this.enemies) if (o!==src && !o.boss && o.entered && this.canRunOver(o) && Math.abs(o.x-h.x)<24 && Math.abs(o.y-h.y)<18 && h.z>o.z-5 && h.z<o.z+o.scale*33){
          h.dead=true; this.splash(h.x,h.y-h.z,P.splash); this.hitEnemy(o,LOB.allyDmg,dir,true,true,true); return; }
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
  spawnWaymo(dir,o={}){
    const C=CARS[o.car||this.cfg.car||'waymo'];
    const y=clamp(o.y??this.player.y,LANE_TOP+16,LANE_BOT-6);   // it picks the player's lane (unless told which), then commits to it
    const warn=ui(this.add.rectangle(480,y-6,W,34,0xff3030,0.35).setDepth(6));
    const wt=ui(this.add.text(dir>0?20:W-20,y-60,dir>0?C.label+' >>>':'<<< '+C.label,T(24,'#ff5050')).setOrigin(dir>0?0:1,0.5).setDepth(2600));
    const img=this.add.image(0,y,C.tex).setOrigin(0.5,1).setScale(4).setFlipX(dir<0).setDepth(100+y).setVisible(false);
    const lab=this.add.text(0,y-40,C.label,T(15,C.color,{stroke:C.edge,strokeThickness:C.smoke?4:2})).setOrigin(0.5).setDepth(100.5+y).setVisible(false);
    const sh=this.add.image(0,y,'shadow').setAlpha(0.35).setScale(10,2.5).setDepth(5).setVisible(false);
    const hit=new Set(); AudioFX.horn();
    const h={x:0,y,z:0,t:0,go:false,waymo:true,
      update:(dt,dms)=>{ h.t+=dms;
        if (!h.go){ const on=Math.floor(h.t/160)%2===0; warn.setVisible(on); wt.setVisible(on);
          if (h.t<WAYMO.warnMs) return;
          h.go=true; warn.setVisible(false); wt.setVisible(false); h.x = dir>0 ? this.camX-140 : this.camX+W+140; [img,lab,sh].forEach(o=>o.setVisible(true)); AudioFX.horn(); AudioFX.dash(); }
        h.x+=dir*WAYMO.speed*dt; img.setPosition(h.x,y-(Math.floor(h.t/80)%2)); lab.x=h.x-dir*4; sh.x=h.x;
        if (C.smoke && (h.puff=(h.puff||0)+dms)>70){ h.puff=0; this.dust(h.x-dir*125,y-8,2); }
        const near=o=>!hit.has(o) && Math.abs(o.x-h.x)<112 && Math.abs(o.y-y)<28;
        for (const e of this.enemies) if (near(e) && this.canRunOver(e)){ hit.add(e); if (e.closed && o.bossDmg) this.openWindow(e);   // straight through his closed window
          this.hitEnemy(e,e.boss&&o.bossDmg||WAYMO.enemyDmg,dir,true,true,true); }
        for (const pr of this.props) if (pr.alive && near(pr)){ hit.add(pr); pr.hp=1; this.hitProp(pr); }
        const p=this.player; if (near(p) && p.z<45 && this.hitPlayer(null,WAYMO.dmg,{kd:true,dir})){ hit.add(p); if (C.hitLine) this.popup(clamp(h.x,this.camX+120,this.camX+W-120),y-150,C.hitLine,'#ffd84a'); }
        if (dir>0 ? h.x>this.camX+W+160 : h.x<this.camX-160) h.dead=true; },
      cleanup:()=>[warn,wt,img,lab,sh].forEach(o=>o.destroy())};
    this.hazards.push(h); return h;
  }
  groundWave(x,dir){
    const g=this.add.graphics().setDepth(100+LANE_BOT+5);
    const h={x,y:0,hit:false,
      update:(dt)=>{ h.x+=dir*7*dt; g.clear(); g.fillStyle(0xd8c8a8,0.75);
        for (let y=LANE_TOP-10;y<LANE_BOT+10;y+=14){ const r=8+Math.random()*10; g.fillCircle(h.x+Math.random()*10-5,y,r); }
        g.fillStyle(0xffffff,0.5); g.fillRect(h.x-3,LANE_TOP-20,6,LANE_BOT-LANE_TOP+30);
        const p=this.player; if (!h.hit && Math.abs(p.x-h.x)<20 && p.z<16){ if (this.hitPlayer(null,10,{kd:true,dir})) h.hit=true; }
        if (h.x<this.camX-40||h.x>this.camX+W+40) h.dead=true; },
      cleanup:()=>g.destroy()};
    this.hazards.push(h);
  }
  shockRing(x,y){
    const g=this.add.graphics().setDepth(100+y); AudioFX.heavy(); this.cameras.main.shake(200,0.008);
    const h={r:20,hit:false,update:(dt)=>{ h.r+=9*dt; g.clear(); g.lineStyle(8,0xffe14a,Math.max(0,1-h.r/300)); g.strokeEllipse(x,y,h.r*2,h.r*0.7);
        const p=this.player, dd=Math.hypot(p.x-x,(p.y-y)*2.8);
        if (!h.hit && Math.abs(dd-h.r)<24 && p.z<14){ if (this.hitPlayer(null,9,{kd:true,dir:p.x>x?1:-1})) h.hit=true; }
        if (h.r>300) h.dead=true; }, cleanup:()=>g.destroy()};
    this.hazards.push(h);
  }
  ringFlash(e){
    const p=this.player, rx=e.x+e.face*18, ry=e.y-120;
    AudioFX.flash(); this.cameras.main.flash(90,255,255,240);
    const g=this.add.graphics().setDepth(2300); g.fillStyle(0xffffe0,0.65); g.fillTriangle(rx,ry,rx+e.face*440,ry-110,rx+e.face*440,ry+170);
    g.fillStyle(0xffffff,1); g.fillCircle(rx,ry,16);
    this.tweens.add({targets:g,alpha:0,duration:380,onComplete:()=>g.destroy()});
    const dx=(p.x-e.x)*e.face;
    if (dx>0 && dx<440 && Math.abs(p.y-e.y)<50 && p.z<50 && p.inv<=0){
      if (p.face===e.face && !['down','dead'].includes(p.state)) this.say(p,'NOT LOOKING!','#9ff7ff');
      else this.hitPlayer(e,3,{stun:1300});
    }
  }
  swoosh(x,y,r){
    const g=this.add.graphics().setDepth(100+y+1); g.lineStyle(10,0xb0ff90,0.8); g.strokeEllipse(x,y-40,r*2,r*0.7);
    this.tweens.add({targets:g,alpha:0,scaleX:1.1,duration:350,onComplete:()=>g.destroy()});
  }
  spawnBubble(x,y,i){
    const img=this.add.image(x,y-70,'p_bubble').setScale(3);
    const lab=this.add.text(x,y-70,pick(['+$8B','+$14B','+$33B','+$64B','+$1T']),T(14,'#ffffff')).setOrigin(0.5);
    const sh=this.add.image(x,y,'shadow').setAlpha(0.3).setScale(2,2).setDepth(5);
    const h={x,y,z:70,bubble:true,punchable:true,life:0,max:4300+i*500,
      update:(dt,dms)=>{ const p=this.player; h.life+=dms; const sp=1.1+i*0.2;
        h.x+=Math.sign(p.x-h.x)*Math.min(Math.abs(p.x-h.x),sp*dt); h.y+=Math.sign(p.y-h.y)*Math.min(Math.abs(p.y-h.y),sp*0.6*dt); h.y=clamp(h.y,LANE_TOP,LANE_BOT);
        h.z=70+Math.sin(h.life/200)*10; const sc=3+Math.sin(h.life/90)*0.15*(h.life>h.max-1200?3:1);
        img.setScale(sc).setPosition(h.x,h.y-h.z).setDepth(100+h.y); lab.setPosition(h.x,h.y-h.z).setDepth(101+h.y); sh.setPosition(h.x,h.y);
        if (h.life>h.max-1200) img.setTint(Math.floor(h.life/80)%2?0xff4040:0xffffff);
        if (h.life>h.max || (Math.abs(p.x-h.x)<36 && Math.abs(p.y-h.y)<22 && p.z<90 && p.inv<=0)) h.explode(); },
      explode:()=>{ if (h.dead) return; h.dead=true; this.explosion(h.x,h.y-h.z,1); const p=this.player;
        if (Math.abs(p.x-h.x)<95 && Math.abs(p.y-h.y)<45 && p.z<60) this.hitPlayer(null,10,{kd:true,dir:p.x>h.x?1:-1}); },
      onPunch:()=>{ if (h.dead) return; h.dead=true; AudioFX.pop(); this.spark(h.x,h.y-h.z); GAME.score+=500; this.popup(h.x,h.y-h.z-30,'VETOED! +500','#9fff9f'); },
      cleanup:()=>{ img.destroy(); lab.destroy(); sh.destroy(); }};
    this.hazards.push(h);
  }
  // ---------- FX ----------
  spark(x,y){ const s=this.add.image(x,y,'spark').setScale(3).setDepth(2500).setAngle(rnd(0,90));
    this.tweens.add({targets:s,scale:5,alpha:0,duration:170,onComplete:()=>s.destroy()}); }
  dust(x,y,n){ for (let i=0;i<n;i++){ const d=this.add.image(x+rnd(-20,20),y-4,'px').setScale(rnd(2,4)).setTint(0xc8b898).setDepth(100+y+1);
    this.tweens.add({targets:d,x:d.x+rnd(-40,40),y:d.y-rnd(5,25),alpha:0,duration:rnd(300,500),onComplete:()=>d.destroy()}); } }
  debris(x,y){ for (let i=0;i<8;i++){ const d=this.add.image(x,y,'px').setScale(rnd(2,5)).setTint(pick([0x5f6a70,0x8a5a2a,0xdddddd,0xff7a10])).setDepth(2000);
    this.tweens.add({targets:d,x:x+rnd(-70,70),y:y+rnd(-60,30),angle:rnd(-180,180),alpha:0,duration:rnd(400,700),onComplete:()=>d.destroy()}); } }
  explosion(x,y,size=1){
    AudioFX.explode(); this.cameras.main.shake(200,0.01*size);
    for (let i=0;i<6;i++){ const c=this.add.circle(x+rnd(-20,20)*size,y+rnd(-20,20)*size,rnd(14,26)*size,pick([0xffe14a,0xff8a20,0xff4020,0xffffff])).setDepth(2400);
      this.tweens.add({targets:c,scale:2.4,alpha:0,duration:rnd(300,550),delay:i*40,onComplete:()=>c.destroy()}); }
    this.debris(x,y);
  }
  say(e,text,color){ const t=this.add.text(e.x,e.y-e.z-e.scale*48-8,text,T(15,color,{wordWrap:{width:250}})).setOrigin(0.5,1).setDepth(3000);
    const m=t.width/2+6; t.x=clamp(t.x,this.camX+m,this.camX+W-m);
    this.tweens.add({targets:t,y:t.y-30,alpha:0,delay:Math.max(650,text.length*50),duration:450,onComplete:()=>t.destroy()}); }
  popup(x,y,text,color){ const t=this.add.text(x,y,text,T(16,color)).setOrigin(0.5).setDepth(3000);
    this.tweens.add({targets:t,y:y-50,alpha:0,delay:500,duration:600,onComplete:()=>t.destroy()}); }
  banner(title,sub,dur){
    const objs=[];
    if (title){ const a=ui(this.add.text(480,200,title,T(54,'#ffe14a',{stroke:'#c01818',strokeThickness:10})).setOrigin(0.5).setDepth(3100)); a.setScale(3).setAlpha(0);
      this.tweens.add({targets:a,scale:1,alpha:1,duration:260,ease:'Back.out'}); objs.push(a); }
    if (sub){ const b=ui(this.add.text(480,title?262:230,sub,T(title?30:20,'#ffffff',{wordWrap:{width:860}})).setOrigin(0.5).setDepth(3100)); b.setAlpha(0);
      this.tweens.add({targets:b,alpha:1,duration:300,delay:200}); objs.push(b); }
    this.time.delayedCall(dur,()=>objs.forEach(o=>this.tweens.add({targets:o,alpha:0,duration:300,onComplete:()=>o.destroy()})));
  }
  bossCard(d){
    const band=ui(this.add.rectangle(480,250,W,150,0x000000,0.78).setDepth(3090));
    const n=ui(this.add.text(1300,222,d.name,T(52,'#ff3a6a',{stroke:'#ffffff',strokeThickness:6})).setOrigin(0.5).setDepth(3100));
    const q=ui(this.add.text(-400,285,d.quote,T(18,'#ffffff',{wordWrap:{width:880}})).setOrigin(0.5).setDepth(3100));
    this.tweens.add({targets:n,x:480,duration:350,ease:'Back.out'}); this.tweens.add({targets:q,x:480,duration:350,delay:150,ease:'Back.out'});
    this.time.delayedCall(2500,()=>{ [band,n,q].forEach(o=>this.tweens.add({targets:o,alpha:0,duration:300,onComplete:()=>o.destroy()})); });
  }
}

// ===================== BOSS (final: Governor Slick on the unfinished viaduct) =====================
class BossScene extends StageScene {
  constructor(){ super('Boss'); }
  init(){ this.stageIdx=STAGES.findIndex(s=>s.finalBoss); this.isBoss=true; this.bossDone=false; this.collapse=false; this.gov=null; this.transitioning=false; }
  buildWorld(){
    // the viaduct ends in mid-air on the right
    const g=this.add.graphics().setDepth(1);
    const pts=[{x:880,y:300},{x:960,y:300},{x:960,y:540},{x:905,y:540},{x:890,y:500},{x:900,y:460},{x:878,y:420},{x:892,y:380},{x:872,y:340}];
    for (let i=0;i<12;i++){ g.fillStyle(lerpC(0xf4b07a,0x6a2a5a,i/11),1); g.fillRect(860,300+i*20,100,20); }
    g.fillStyle(0x2a1a3a,1); g.fillRect(860,500,100,40);
    g.fillStyle(0xb3aca0,1); g.fillPoints([{x:860,y:300},...pts.slice(8).reverse(),{x:872,y:340},{x:892,y:380},{x:878,y:420},{x:900,y:460},{x:890,y:500},{x:905,y:540},{x:860,y:540}],true);
    g.lineStyle(2,0x8a4a2a,1); for (let y=320;y<530;y+=18) g.lineBetween(880+Math.random()*12,y,915+Math.random()*25,y-6+Math.random()*12);
    this.add.text(800,300,'END OF\nPHASE 1',{fontFamily:FONT,fontSize:'14px',fontStyle:'bold',color:'#000',backgroundColor:'#ffd400',padding:{x:6,y:4},align:'center'}).setOrigin(0.5,1).setDepth(400);
    this.add.text(170,300,'TRAIN ARRIVING:\nPLATFORM ???',{fontFamily:FONT,fontSize:'13px',fontStyle:'bold',color:'#ff0',backgroundColor:'#111',padding:{x:6,y:4},align:'center'}).setOrigin(0.5,1).setDepth(400);
    this.podium=this.add.image(700,426,'podium').setOrigin(0.5,1).setScale(3).setDepth(100+426);
    this.cracks=this.add.graphics().setDepth(2);
  }
  startIntro(){
    Music.stop();
    this.banner('GOVERNOR\'S OFFICE','THE END OF THE LINE (LITERALLY)',2000);
    this.time.delayedCall(1700,()=>{
      const gv=this.gov=this.spawnEnemy('governor',1,{x:700,y:420});
      gv.phase=1; gv.minHp=gv.maxHp*0.66-1; gv.state='special'; gv.sp='wait'; gv.waitMs=2700; gv.t=0; gv.face=-1;
      this.bossEnt=gv; this.bossCard(BOSSES.governor); Music.play(5); AudioFX.roar();
    });
  }
  stageLogic(dt,dms){
    const gv=this.gov; if (!gv) return;
    if (gv.alive && !['down','dead','getup','special'].includes(gv.state)){
      if (gv.phase===1 && gv.hp<=gv.maxHp*0.66) this.startTransform(gv,2);
      else if (gv.phase===2 && gv.hp<=gv.maxHp*0.33) this.startTransform(gv,3);
    }
    if (this.collapse && gv.alive){
      this.debrisT-=dms; if (this.debrisT<=0){ this.debrisT=rnd(800,1400); this.spawnDebris(); }
      this.quakeT-=dms; if (this.quakeT<=0){ this.quakeT=rnd(1800,3000); this.cameras.main.shake(400,0.006); AudioFX.rumble();
        this.cracks.lineStyle(2,0x5a544a,1); let x=rnd(60,840), y=rnd(LANE_TOP,LANE_BOT); for (let k=0;k<6;k++){ const nx=x+rnd(-30,30), ny=y+rnd(-14,14); this.cracks.lineBetween(x,y,nx,ny); x=nx; y=ny; } }
    }
  }
  startTransform(gv,n){
    this.releaseGrab(); this.tongueG.clear();
    gv.state='special'; gv.sp='transform'; gv.t=0; gv.ph=0; gv.nextPhase=n; gv.shield=true; gv.tellT=1600; gv.tellColor=n===2?0xffe14a:0xff4040;
    this.banner('', n===2 ? '"'+gv.def.summon.line+'"' : 'THE VIADUCT IS COLLAPSING!!', 2000); AudioFX.roar();
  }
  transformUpdate(e,dt,dms){
    e.setPose(e.ph===0?'hurt':'special'); e.shakeT=60;
    if (e.ph===0 && e.t>900){ e.ph=1;
      if (e.nextPhase===2){ this.summonPair(e);   // the banner is his line
      } else {
        this.collapse=true; this.debrisT=500; this.quakeT=0; this.cameras.main.shake(900,0.012); AudioFX.rumble();
        this.say(e,'"I\'LL JUST RAISE THE BUDGET!"','#ffe14a');
      }
    }
    if (e.t>1700){
      e.phase=e.nextPhase; e.shield=false; e.moves=GOV_PHASE_MOVES[e.phase];
      e.minHp = e.phase===2 ? e.maxHp*0.33-1 : undefined; e.speedMul = e.phase===2?1.25:1.4; e.windMul = e.phase===2?0.85:0.75; e.moveCd=600;
      this.endSpecial(e);
    }
  }
  spawnDebris(){
    const p=this.player; const x=clamp(p.x+rnd(-170,170),40,840), y=clamp(p.y+rnd(-50,50),LANE_TOP,LANE_BOT);
    const sh=this.add.image(x,y,'shadow').setDepth(6).setAlpha(0.5).setScale(1);
    const ch=this.add.image(x,-60,'p_chunk').setScale(3.5).setDepth(100+y).setAngle(rnd(0,360));
    const h={t:0,update:(dt,dms)=>{ h.t+=dms; const f=Math.min(1,h.t/1000); sh.setScale(1+f*2.6,1+f*2.6); ch.y=-60+(y-10+60)*f*f; ch.angle+=5*dt;
        if (h.t>=1000){ h.dead=true; this.explosion(x,y-10,0.7); this.dust(x,y,8);
          if (Math.abs(p.x-x)<50 && Math.abs(p.y-y)<26 && p.z<30) this.hitPlayer(null,10,{kd:true,dir:p.x>x?1:-1}); } },
      cleanup:()=>{ sh.destroy(); ch.destroy(); }};
    this.hazards.push(h);
  }
  bossDefeated(e){
    if (this.bossDone) return; this.bossDone=true; this.collapse=false; Music.stop(); this.clearHazards(); this.tongueG.clear(); this.releaseGrab();
    this.hitstop=900; this.cameras.main.flash(600,255,255,255); AudioFX.roar(); this.cleared=true;
    for (const o of this.enemies) if (o!==e && o.alive){ o.hp=0; o.alive=false; this.knockDown(o,o.x>e.x?1:-1,1); o.state='dead'; GAME.score+=o.def.score; }
    for (let i=0;i<7;i++) this.time.delayedCall(400+i*260,()=>this.explosion(e.x+rnd(-60,60),e.y-rnd(20,160),1.1));
    this.time.delayedCall(2400,()=>{ this.banner('GOVERNOR SLICK','HAS BEEN RECALLED. LICENSE: SIGNED.',3000); AudioFX.fanfare(); const p=this.player; if (!['down','dead'].includes(p.state)){ p.state='win'; p.t=0; } });
    this.time.delayedCall(6000,()=>{ this.cameras.main.fadeOut(800); this.cameras.main.once('camerafadeoutcomplete',()=>this.scene.start('Map',{stage:this.stageIdx+1})); });
  }
}

// ===================== GAME OVER =====================
class GameOverScene extends Phaser.Scene {
  constructor(){ super('GameOver'); }
  init(d){ this.from=d.from||'Stage'; this.stage=d.stage||0; this.done=false; }
  create(){
    this.ctl=new Controls(this); new TouchPad(this,true); saveHi();
    this.add.rectangle(480,270,W,H,0x100000);
    this.add.text(480,120,'GAME OVER',T(72,'#ff3030',{stroke:'#ffffff',strokeThickness:6})).setOrigin(0.5);
    this.add.text(480,190,pick(['THE RENT WON.','YOU HAVE BEEN PRICED OUT.','YOUR PERMIT WAS DENIED.','PLEASE TAKE A NUMBER.']),T(22,'#ffffff')).setOrigin(0.5);
    this.add.text(480,260,'CONTINUE?',T(36,'#ffe14a')).setOrigin(0.5);
    this.n=9; this.num=this.add.text(480,340,'9',T(90,'#ffffff')).setOrigin(0.5);
    this.add.text(480,430,'PRESS RETURN  (CONTINUE FEE: $0.25 + TAX)',T(16,'#9ff7ff')).setOrigin(0.5);
    this.add.text(480,470,'SCORE '+String(GAME.score).padStart(7,'0')+'     HI '+String(GAME.hi).padStart(7,'0'),T(16,'#ffffff')).setOrigin(0.5);
    AudioFX.die(); this.input.on('pointerdown', ()=>this.cont());
    this.timer=this.time.addEvent({delay:1000,repeat:9,callback:()=>{ this.n--; if (this.n>=0){ this.num.setText(String(this.n)); AudioFX.beep(); this.num.setScale(1.5); this.tweens.add({targets:this.num,scale:1,duration:200}); }
      if (this.n<0 && !this.done){ this.done=true; this.num.setText(''); this.add.text(480,340,'EVICTED.',T(60,'#ff3030')).setOrigin(0.5);
        this.time.delayedCall(2500,()=>this.scene.start('Title')); } }});
  }
  update(){ this.ctl.update(); if (this.ctl.pressed.start||this.ctl.pressed.j) this.cont(); }
  cont(){ if (this.done) return; this.done=true; AudioFX.coin(); GAME.lives=START_LIVES; GAME.continues++; GAME.score=0; GAME.cured=0; GAME.taxed=0;
    this.scene.start(this.from,{stage:this.stage}); }
}

// ===================== VICTORY =====================
class VictoryScene extends Phaser.Scene {
  constructor(){ super('Victory'); }
  create(){
    this.canExit=false; this.input.on('pointerdown', ()=>{ if (this.canExit) this.scene.start('Title'); });
    this.ctl=new Controls(this); new TouchPad(this,true); saveHi();
    const g=this.add.graphics(); const cols=[0x2a3a8a,0x8a6ab0,0xf0a070,0xffd890];
    for (let i=0;i<20;i++){ const t=i/19*(cols.length-1), a=Math.floor(t); g.fillStyle(lerpC(cols[a],cols[Math.min(a+1,cols.length-1)],t-a),1); g.fillRect(0,i*16,W,16); }
    g.fillStyle(0x8a5a6a,1); g.fillPoints([{x:0,y:320},{x:0,y:250},{x:160,y:200},{x:300,y:260},{x:470,y:190},{x:640,y:250},{x:800,y:210},{x:960,y:250},{x:960,y:320}],true);
    g.fillStyle(0xc8a070,1); g.fillRect(0,300,W,240); g.fillStyle(0x3a3a40,1); g.fillRect(0,400,W,110); g.fillStyle(0xffd040,1); for (let x=0;x<W;x+=60) g.fillRect(x,452,34,5);
    g.fillStyle(0xffffff,1); g.fillRect(600,300,6,240); // state line
    this.add.text(560,520,'CA',T(16,'#000',{stroke:'#fff'})).setOrigin(0.5); this.add.text(650,520,'NV',T(16,'#000',{stroke:'#fff'})).setOrigin(0.5);
    // the sign
    this.sign=this.add.container(760,300);
    const sg=this.add.graphics(); sg.fillStyle(0x5a3a1a,1); sg.fillRect(-90,0,10,110); sg.fillRect(80,0,10,110);
    sg.fillStyle(0x1a5a3a,1); sg.fillRect(-130,-110,260,120); sg.lineStyle(4,0xffffff,1); sg.strokeRect(-124,-104,248,108);
    this.sign.add(sg); this.sign.add(this.add.text(0,-70,'WELCOME TO',T(20,'#fff',{strokeThickness:0})).setOrigin(0.5)); this.sign.add(this.add.text(0,-36,'NEVADA',T(42,'#ffe14a',{strokeThickness:0})).setOrigin(0.5));
    this.sign.add(this.add.text(0,-8,'NO STATE INCOME TAX',T(12,'#fff',{strokeThickness:0})).setOrigin(0.5));
    this.hero=this.add.sprite(-40,470,'hero_walk1').setOrigin(0.5,1).setScale(4); this.hx=-40; this.hz=0; this.ph='run'; this.wt=0;
    this.shadow=this.add.image(0,470,'shadow').setScale(3).setAlpha(0.35);
    Music.play(6); this.cameras.main.fadeIn(600);
    this.add.text(480,40,'THE NEVADA BORDER',T(28,'#ffffff')).setOrigin(0.5);
  }
  update(time,delta){
    this.ctl.update(); const dt=Math.min(delta,50)/16.667;
    if (this.ph==='run'){ this.hx+=4*dt; this.wt+=delta; this.hero.setTexture(Math.floor(this.wt/130)%2?'hero_walk1':'hero_walk2'); if (this.hx>480){ this.ph='jump'; this.vz=12; AudioFX.jump(); this.hero.setTexture('hero_jkick'); } }
    else if (this.ph==='jump'){ this.hx+=5*dt; this.hz+=this.vz*dt; this.vz-=0.5*dt;
      if (this.hx>=630){ this.ph='freeze'; this.freeze(); } }
    else if (this.ph==='credits' && (this.ctl.pressed.start||this.ctl.pressed.j) && this.canExit){ this.scene.start('Title'); }
    this.hero.x=this.hx; this.hero.y=470-this.hz; this.shadow.x=this.hx;
  }
  freeze(){
    AudioFX.heavy(); Music.stop(); this.cameras.main.flash(250,255,255,255);
    this.tweens.add({targets:this.sign,angle:6,duration:60,yoyo:true,repeat:3});
    this.hero.setTexture('hero_special');
    const ov=this.add.rectangle(480,270,W,H,0xffe0a0,0.0).setDepth(10); this.tweens.add({targets:ov,fillAlpha:0.28,duration:400});
    this.hero.setTint(0xffe0b0);
    this.time.delayedCall(500,()=>{ const t=this.add.text(480,150,'YOU ESCAPED CALIFORNIA!',T(42,'#ffe14a',{stroke:'#c01818',strokeThickness:10})).setOrigin(0.5).setDepth(20).setScale(3).setAlpha(0);
      this.tweens.add({targets:t,scale:1,alpha:1,duration:300,ease:'Back.out'}); AudioFX.fanfare();
      const s=this.add.text(480,205,'"NEVADA. NO OCEAN. NO TRAFFIC. NO TRAIN EITHER, BUT AT LEAST NOBODY PROMISED ONE."',T(15,'#ffffff',{wordWrap:{width:820}})).setOrigin(0.5).setDepth(20);
      const lic=licenseCard(this,230,370,true).setDepth(20).setAngle(-5).setScale(0); this.tweens.add({targets:lic,scale:1.1,duration:350,delay:300,ease:'Back.out'});
      const hs=this.add.text(480,488,'HOUSE FUND $'+GAME.score.toLocaleString('en-US')+' BUYS: '+HOUSES.find(h=>GAME.score>=h[0])[1],T(18,'#9fffb0')).setOrigin(0.5).setDepth(21);
      this.time.delayedCall(5500,()=>{ this.tweens.add({targets:[t,s,lic,hs],alpha:0,duration:500}); this.credits(); }); });
  }
  credits(){
    this.ph='credits'; Music.play(6);
    const dim=this.add.rectangle(480,270,W,H,0x000000,0.55).setDepth(30);
    const lines=['ESCAPE FROM CA','','~ STARRING ~','HANK HAULER ......... HIMSELF (LICENSED)','GOVERNOR SLICK ...... A LIZARD (ALLEGEDLY)','THE ZONIE .......... BACK IN PHOENIX BY MONDAY','THE VC ............. HIS OWN VALUATION',
      'THE SHOWRUNNER ...... THREE REBOOTS','THE DMV SUPERVISOR .. ON BREAK','RENT GOBLINS ........ YOUR LANDLORD','EXTRAS #1-#9000 ..... NON-UNION','',
      'CATERING ............ $18 AVOCADO TOAST','TRANSPORTATION ...... NOT THE TRAIN','LOCATION PERMITS .... PENDING SINCE 2011','',
      'NO TRAINS WERE HARMED IN THE MAKING OF THIS GAME.','NONE WERE BUILT.','','ALL CHARACTERS ARE FICTIONAL.','ANY RESEMBLANCE TO REAL LIZARDS IS COINCIDENTAL.','',
      'FINAL SCORE: '+String(GAME.score).padStart(7,'0'),'HI-SCORE: '+String(GAME.hi).padStart(7,'0'),'TAXES COLLECTED: $'+GAME.taxed.toLocaleString('en-US'),'HOUSE PURCHASED:',HOUSES.find(h=>GAME.score>=h[0])[1],'CONTINUES USED: '+GAME.continues,'','THANKS FOR PLAYING!','','SEE YOU IN... BOISE?'];
    const txt=this.add.text(480,H+20,lines.join('\n'),T(20,'#ffffff',{lineSpacing:10})).setOrigin(0.5,0).setDepth(40);
    this.tweens.add({targets:txt,y:-txt.height+180,duration:26000,ease:'Linear',onComplete:()=>{
      const ps=this.add.text(480,470,'PRESS RETURN',T(24,'#ffe14a')).setOrigin(0.5).setDepth(41); this.time.addEvent({delay:400,loop:true,callback:()=>ps.setVisible(!ps.visible)}); }});
    this.time.delayedCall(3000,()=>{ this.canExit=true; });
  }
}

// ===================== BOOT THE GAME =====================
if (PHASER_MISSING){
  document.getElementById('game').innerHTML='<div id="nophaser">ESCAPE FROM CA needs an internet connection the first time to load Phaser from cdnjs.<br>Connect and reload.</div>';
} else {
  window.EFCA = new Phaser.Game({
    type: Phaser.AUTO, parent:'game', width:W, height:H, backgroundColor:'#000000', pixelArt:true,
    scale:{ mode:Phaser.Scale.FIT, autoCenter:Phaser.Scale.CENTER_BOTH },
    input:{ activePointers:4 }, fps:{ target:60 },
    scene:[BootScene, TitleScene, StoryScene, MapScene, StageScene, BossScene, GameOverScene, VictoryScene],
  });
}
