#!/bin/bash
set -e; V="$(cd "$(dirname "$0")" && pwd)"; S="$V/src"
cat "$S/a0_cues.js" "$S/a1_art.js" "$S/a2_people.js" "$S/b_core.js" $(ls "$S"/a3_*.js "$S"/a9_*.js 2>/dev/null) "$S/d1_world.js" "$S/d2_rooms.js" "$S"/e*_scenes.js > "$V/main.js"
echo 'buildAll(); window.render=render; window.__ready=true; render(0);' >> "$V/main.js"
cp "$S/defs.html" "$V/scenes.html"
echo '<div class="card hudc" id="HUD" style="opacity:0"><div class="hudl">ПОСЛЕ «ДА»</div><div class="num hudn" id="HUD-n">день 1</div></div>' > "$V/hud.html"
python3 "${VIDEOCREATION:-$HOME/.claude/skills/videocreation}/scripts/build_page.py" "$V" --title "Сделка. Финал"
