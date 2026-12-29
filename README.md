# ESCAPE FROM CA

![Title screen: Escape From CA, with Hank on the left and a shadowy lizard on the right](images/title-screen.png)

![Hank fighting tourists, an IPA Bro and a Transplant in San Diego](images/san-diego-fight.png)

**To play or share:** `escape-from-ca.html` is the whole game. Send that one file and double-click it to play. It loads Phaser from a CDN, so it needs an internet connection.

Controls: arrows/WASD move, J punch, K jump, L special, P or Return pause. Up Up Down Down on the title screen opens stage select.

Stages, enemies, bosses and items are plain data objects at the top of the file.

**Want to make your own version?** Fork it and read [dev/MODDING.md](dev/MODDING.md). It explains how the code is organized, with examples for adding enemies, moves, items and stages.

## dev/ (not needed to play)

| Folder | What's in it |
|---|---|
| `tests/` | Scripts that drive the game in headless Chrome. Needs Node 22+ and Google Chrome on a Mac. |
| `tests/old/` | Earlier test scripts. Some expect older stage layouts. |
| `screenshots/` | Pictures the tests took |
| `logs/` | Test results |
| `history/backups/` | The game as it was before each big change |
| `history/edit-scripts/` | One-time scripts that made those changes. Already applied: don't run them again. |
| `tmp/` | Chrome's temporary profile while a test runs, deleted afterwards |

Run every stage: `dev/tests/run-all.sh`

Run one test: `cd dev/tests && node drive.mjs ./check-narcan.mjs`

| Test | Checks | Settings |
|---|---|---|
| `run-stage.mjs` | One full stage | `STAGE=0` to `4` |
| `run-nevada.mjs` | The full Nevada stage | `STAGE=5` |
| `play-nevada.mjs` | Plays Nevada with key presses only (4-6 min) | `RUN=1` |
| `check-throwers.mjs` | Bottle range and friendly fire | |
| `check-governor-rail.mjs` | The Governor's voters and the rail fight | |
| `check-supervisor-cars.mjs` | The Supervisor's uninsured drivers | `ST=3 W=4` or `ST=5 W=4` |
| `check-boss-pickups.mjs` | Booger sugar / new app idea | `STAGE=1` or `2` |
| `check-nevada-helpers.mjs` | Showrunner and VC helpers in Nevada | `W=2` or `3` |
| `check-zombie-narcan-ratio.mjs` | One narcan per zombie in every stage | |
| `check-transplant.mjs` | The Transplant's lines, states and poses | |
| `check-governor-landing.mjs` | The Governor's superhero landing | |
| `check-modding-guide.mjs` | The examples in `MODDING.md` work | `GAME=dev/tmp/guide.html` (made by `make-guide-game.mjs`) |
| `readme-shots.mjs` | Takes new README pictures (saved in `screenshots/`; the ones above are in `images/`) | `STAGE=0` to `5` |
| `check-nevada-taco.mjs`, `check-narcan.mjs`, `check-zonie-summon.mjs`, `check-characters.mjs` | What the name says | |

Tests running at the same time each need their own `PORT`, for example `PORT=9801`.

## License

[MIT](LICENSE)
