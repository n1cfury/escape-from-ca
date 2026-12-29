#!/bin/sh
# Runs all six stages and the rail-station Governor fight in headless Chrome (about 4.5 minutes), four at a time at most.
# Results go to dev/logs, screenshots to dev/screenshots.
cd "$(dirname "$0")" || exit 1
L=../logs; mkdir -p "$L"
for i in 0 1 2 3 4; do PORT=992$i STAGE=$i node drive.mjs ./run-stage.mjs > "$L/stage-$((i+1)).log" 2>&1 &
  [ $i = 3 ] && wait; done
PORT=9925 STAGE=5 node drive.mjs ./run-nevada.mjs > "$L/stage-6.log" 2>&1 &
PORT=9926 node drive.mjs ./check-governor-rail.mjs > "$L/governor-rail.log" 2>&1 &
wait
rmdir ../tmp 2>/dev/null
cat "$L"/stage-[1-6].log "$L/governor-rail.log" | grep -v "Phaser v3"
