# Making your own version

This guide is for anyone who forks ESCAPE FROM CA. You're welcome to change anything: the [MIT license](../LICENSE) only asks you to keep the license notice.

The whole game is one file, `escape-from-ca.html`. There is no build step and nothing to install. Edit the file, save, and reload it in a browser.

- [Quick start](#quick-start)
- [How the file is organized](#how-the-file-is-organized)
- [How the game flows](#how-the-game-flows)
- [Coordinates](#coordinates)
- [Recipes](#recipes): [tuning](#change-the-difficulty), [enemy](#add-an-enemy), [special move](#add-a-special-move), [item](#add-an-item), [stage](#add-a-stage), [boss](#add-a-boss), [music and sound](#music-and-sound)
- [Rules that are easy to break](#rules-that-are-easy-to-break)
- [Testing](#testing)
- [Before you share your version](#before-you-share-your-version)

## Quick start

1. Open `escape-from-ca.html` in a text editor and in a browser. You need an internet connection, because Phaser 3.80.1 loads from a CDN.
2. Search for `const START_LIVES = 3` and change the 3 to a 9. Save and reload. You have nine lives.
3. To jump to any stage, press Up Up Down Down on the title screen. Or open the browser's developer console and run:

```text
EFCA.scene.getScenes(true)[0].scene.start('Stage', {stage: 2})
```

Stages count from 0, so that is the third one. Use `start('Boss')` for the rail station fight. If something breaks, the error shows up in the same console.

## How the file is organized

From top to bottom. Each part starts with a `// =====` heading, so search for the name.

| Heading | What's there |
|---|---|
| `TWEAKABLE DATA` | Nearly everything you'd want to change, as plain objects. Start here. |
| `GLOBAL STATE` | `GAME`: score, lives, cured zombies, continues |
| `HELPERS` | `clamp`, `rnd` (random number), `pick` (random list entry), `T` (text style), `frontHit` (attack range check) |
| `AUDIO` | `AudioFX` sound effects and the `Music` player |
| `INPUT` | Keyboard and touch controls |
| `PROCEDURAL ART` | `CHARS` (what each character looks like), `drawFigure`, `genMisc` (items, props), `genBackgrounds` |
| `ENTITY` | `Ent`, used for Hank and every enemy |
| `SPECIAL MOVES` | `SPECIALS`, one entry per special attack |
| `BOOT`, `TITLE`, `STORY`, `MAP`, `STAGE`, `BOSS`, `GAME OVER`, `VICTORY` | The Phaser scenes |

The data objects:

| Object | Controls |
|---|---|
| `STAGES` | Stage order, colors, signs, props and enemy waves |
| `STORY` | Dialogue scenes |
| `ENEMIES`, `BOSSES` | Health, speed, damage, moves and lines |
| `CARS`, `WAYMO` | The drive-through cars and their damage |
| `PROJ`, `LOB` | Thrown things: straight throws and arcs |
| `ITEMS`, `PROPS`, `DECOR` | Pickups, breakable objects, scenery |
| `ATK`, `JUMPKICK` | Hank's attacks |
| `BOSS_PICKUP`, `TAX`, `HOUSES`, `GOV_PHASE_MOVES` | Boss extras and the ending |
| `SONGS` | Music |

## How the game flows

Title → Story (`intro`) → Map → Stage → Map → Stage … → Victory

- Stages run in the order they appear in `STAGES`. After the last one comes Victory.
- `outro:'license'` on a stage plays that `STORY` scene when it ends.
- `finalBoss:true` on a stage sends the player to the separate `BossScene` (the rail station), then on to the next stage. Only one stage should have it.
- `StageScene` runs every normal stage from its data. `BossScene` extends it.

In a stage, the camera scrolls until it reaches a wave's `at` position. The screen locks, the enemies walk in, and it unlocks when they're all beaten.

## Coordinates

- The screen is 960 × 540.
- `x` runs along the street, `y` is depth within the walkable band (356 at the back, 515 at the front), and `z` is height above the ground.
- Characters with a larger `y` are drawn in front.
- `dt` is time in 60ths of a second (about 1 per frame). `dms` is milliseconds. Multiply movement by `dt` so the game runs at the same speed on every computer.

## Recipes

The examples below work as written. `dev/tests/check-modding-guide.mjs` pastes them into a copy of the game and runs it.

### Change the difficulty

| To change | Edit |
|---|---|
| Lives, crowd size, cost of the special | `START_LIVES`, `MAX_ENEMIES`, `SPECIAL_COST` |
| One enemy or boss | `hp`, `speed`, `dmg` and `cd` in `ENEMIES` or `BOSSES` |
| A boss in one stage only | `hpMul` on that wave (0.6 = 60% health) |
| Food | `heal` in `ITEMS`, and where it drops in a stage's `props` |

### Add an enemy

An enemy needs two entries with the same key: how it behaves, and how it looks.

```js
// add to ENEMIES
  enforcer:  {name:'PARKING ENFORCER', hp:40, speed:1.5, dmg:7, reach:52, windup:400, cd:1200, score:300, special:'stomp',
              swingLine:['TWO-HOUR ZONE!'], quips:['STREET SWEEPING!','THAT IS A RED CURB!']},
```

```js
// add to CHARS
  enforcer:  {skin:0xd8a478, hair:0x3a2a1a, hairStyle:'bun', shirt:0x3a5a8a, pants:0x22283a, shoes:0x111111, acc:['hivis','clipboard']},
```

Then put `'enforcer'` in a wave. (`stomp` is the special move from the next recipe. Leave `special` out for a plain puncher.)

| Field | Meaning |
|---|---|
| `hp`, `dmg`, `score` | Health, damage per hit, points for beating it |
| `speed` | Walking speed. Hank's enemies range from 0.75 (zombie) to 2.4 (goblin). |
| `reach` | How far its punch goes |
| `windup` | Warning time before a punch, in milliseconds. Shorter is harder. |
| `cd` | Rest between attacks, in milliseconds |
| `kd:true` | Its punch knocks Hank down |
| `retreat` | Chance of backing off after an attack (default 0.3) |
| `special` | A move from `SPECIALS`: `lunge`, `charge`, `ringlight`, `throw` or `lob` |
| `proj` | What it throws, from `PROJ`. Needed for `throw` and `lob`. |
| `throwLine` | What it says when throwing. Needed for `lob`. |
| `range` | Keeps this distance and never punches. Used by the bottle throwers. |
| `quips`, `swingLine`, `hello` | Lines said while walking, while punching, and on arrival |
| `scale` | Size (default 3) |
| `char` or `looks` | Use another `CHARS` entry, or pick from a list at random |

In `CHARS`, colors are `0xRRGGBB`. `hairStyle` can be `short`, `long`, `bald`, `mohawk`, `bun`, `cap`, `hood` or `slick`. `acc` is a list of accessories: search `drawFigure` for `A.includes(` to see them all, or to add your own. Every pose is drawn for you.

Every key in `ENEMIES` can also be called in as one of the Governor's "voters" at the rail station.

### Add a special move

```js
// add to SPECIALS
  stomp: { can:(s,e,adx,ady)=>adx<200 && ady<40 && Math.random()<0.02,
    start:(s,e)=>{ e.tellT=600; s.say(e,'CITATION!','#ffd84a'); },
    update:(s,e,dt,dms)=>{
      if (e.ph===0){ e.setPose('windup'); if (e.t>600){ e.ph=1; e.t=0; s.shockRing(e.x,e.y); } }
      else { e.setPose('punch2'); if (e.t>400) s.endSpecial(e); } } },
```

- `s` is the stage and `e` is the enemy. `adx` and `ady` are the distances to Hank.
- `can` decides whether the move may start. Regular enemies ask on every frame while they're ready to attack, so they need a small random chance. Bosses have their own timer.
- `start` runs once. `e.tellT` makes the enemy flash as a warning. Always give the player one.
- `update` runs every frame. `e.ph` is the step you're on and `e.t` is the time spent in it: reset `e.t` when you change step.
- Always finish with `s.endSpecial(e)`, or the enemy freezes.

Ready-made pieces: `s.shockRing(x,y)` and `s.groundWave(x,dir)` (jump over them), `s.spawnProj(type,e,y)`, `s.hitPlayer(e,dmg,{kd,stun})`, `s.dust`, `s.explosion`, `s.say`, `s.banner`.

### Add an item

```js
// add to ITEMS
  horchata: {tex:'i_smoothie', heal:30, label:'HORCHATA!'},
```

Use `heal` for health or `score` for points. This one borrows the smoothie's picture. To draw your own, copy a `tex(sc,'i_...')` line in `genMisc`. Then drop it from a prop: `{x:900,y:420,type:'crate',drop:'horchata'}`.

### Add a stage

```js
// add to STAGES
  { key:'sf', name:'OAKLAND', length:2400, mapLabel:'OAKLAND', mapPos:[350,250],
    goal:'OAKLAND DMV: MOVED TO LAS VEGAS.',
    tagline:'THE TEAMS LEFT. HANK CAN RELATE.',
    heroLine:'"EVEN THE BASEBALL TEAM GOT OUT."',
    song:1, weather:'fog', sky:[0x6d7d92,0xa3b0bf,0xd2d7dc],
    signs:[ {x:600,y:190,f:0.4,text:'FOR LEASE:\nONE STADIUM',bg:'#ffffff',color:'#0a6a3a'} ],
    decor:[ {x:700,type:'tent'},{x:1500,type:'cone'} ],
    props:[ {x:560,y:410,type:'trash',drop:'horchata'},{x:900,y:470,type:'crate',drop:'narcan'},{x:1700,y:430,type:'newsbox',drop:'taco'} ],
    waymos:[ {wave:0, delay:5000, dir:1} ],
    waves:[ {at:260,  enemies:['enforcer','techbro<','zombie']},
            {at:1440, boss:'vc', hpMul:0.5, enemies:['enforcer']} ] },
```

| Field | Meaning |
|---|---|
| `key` | Which background to use: `sd`, `la`, `sf`, `cv`, `hsr` or `nv`. Stages can share one. |
| `length` | Stage width. A wave's `at` can be at most `length - 960`. |
| `mapPos` | Position of the dot on the map |
| `song` | Position in `SONGS`, counting from 0 |
| `weather` | `none`, `fog`, `ash` or `dust` |
| `signs` | `f` is how fast a sign scrolls: 0.4 moves with the buildings, 1 with the street |
| `waves[].enemies` | `'gang'` walks in from the right or left automatically. `'gang<'` always comes from the left. |
| `waves[].boss` | A key from `BOSSES` |
| `car`, `waymos` | Which car drives through, during which wave (from 0), after how many milliseconds, and which way (1 = right, -1 = left) |

The last wave should have a boss, because beating that boss is what ends the stage. The one exception is a `finalBoss` stage.

A boss wave can also take: `hpMul`, `moves` and `quips` (replace his usual ones), `pickup` (`'sugar'` or `'appidea'`), `line` with `from:'left'` or `'right'` (he walks in talking, with no title card), and `talk` (plays a `STORY` scene first).

For a new background, draw three textures in `genBackgrounds` and use your own `key`: `key_far` (120 tall), `key_mid` (110 tall) and `key_gnd` (120 tall). They repeat sideways and are shown at double size.

### Add a boss

Add an entry to `BOSSES`. It takes the same fields as an enemy, plus:

| Field | Meaning |
|---|---|
| `boss:true` | Required |
| `char` | His `CHARS` entry |
| `moves` | List of `SPECIALS` picked at random. List a move twice to make it more likely. |
| `quote` | The line on his title card |
| `summon` | For the `summon` move: `{type:'extra', line:'WE NEED EXTRAS!', max:4}` |

A few moves only work in certain places. `podium` needs the rail station, and `landing`, `wait` and `transform` are used by the game itself.

### Music and sound

Each song in `SONGS` is 16 steps that loop. `bass` and `lead` are MIDI note numbers (60 is middle C, 0 is silence), and `drum` has one character per step. Sound effects are the small functions in `AudioFX`, built from `tone` and `noise`.

## Rules that are easy to break

- **One narcan per zombie.** Put a `narcan` prop on the same screen as each `zombie`. `check-zombie-narcan-ratio.mjs` checks this.
- **Reset things in `create`.** Phaser reuses scene objects, so anything you store on `this` is still there the next time the stage starts. Set it back in `StageScene.create`.
- **Clean up hazards.** Anything in `this.hazards` needs an `update`, and a `cleanup` that destroys its pictures. Set `h.dead = true` to remove it.
- **Pin menus to the screen.** Wrap on-screen text in `ui(...)`, or it scrolls away with the street.
- **Keep it one file.** The game has no image or sound files. If you add some, players can't just double-click a single file any more.

## Testing

The tests drive the real game in headless Chrome. They need Node 22 or newer and Google Chrome. The path to Chrome in `tests/drive.mjs` is the Mac one, so change it on Windows or Linux.

```bash
dev/tests/run-all.sh
```

That plays every stage in about 4.5 minutes, with a script doing the fighting. It shows that nothing crashes or gets stuck, not that the difficulty feels right, so play it yourself too. The [README](../README.md) lists the smaller checks. Some count on the original stage order and will need updating if you change it.

To write your own check, copy a short one such as `check-transplant.mjs`. It gets `H`, with `H.ev(code)` to run code in the game, `H.tap(key)` to press a key, and `H.shot(name)` to save a screenshot.

`dev/history` holds old versions and one-time scripts. You can delete it.

## Before you share your version

- Keep the `LICENSE` file. You can add your own copyright line under the first one.
- If you only send people the HTML file, add a comment at the top with the copyright line and the license text.
- Change the title in the `<title>` tag, `TitleScene` and the credits, so players can tell it's your version.
- Change `efca_hi` (two places) if you host it on the same site as the original. That's the name the high score is saved under.
- Check your files and commits for anything personal, such as folder paths and your email address.
- To put it online, any static host works, including GitHub Pages.
