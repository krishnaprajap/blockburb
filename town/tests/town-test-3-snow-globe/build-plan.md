# TEST 3 build plan (13 Dec 2026, Sonnet chat) - one world, one scale
Voice DONE (`fit_voice.py` -> voice.wav 21.7 s, lines 1-3 as spoken 0-5.2 s, "Merry Christmas, Santa." 17.47-18.36 s, "Worth it." 21.22-21.61 s; words.json patched from energy: Whisper starts these 2 lines ~0.25 s early).
Song: track starts 1.48 s (video 0), beat 0.49636 s (14.891 f), singing 6.08 s, last hit 21.84 s (f655.2), END ~670.

## ONE WORLD (no miniature copy): the globe is built at TOWN scale at x = GX (-31000), everything outside is giant
- Globe = `snow_globe.glb` x30 (glass R 51.7, centre y 28.9 above the snow, foot below), deer + snow disc + 4000 particles REMOVED, glass made clear.
  Snow top = y 0 (ground of our town). Inside: round kit-built street (PR.house x6 in a ring r~28, lamp posts, string lights, a tree, snowbank,
  our own snow Points). Real characters, real scale (Hex 5.3). Inside shots = cameras inside the dome.
- Outside = Santa's room built giant around the globe (floor -84 under the snow level, round table, fireplace key, tree, window, shelf of globes, 2 reindeer, ceiling).
  Santa = `santa.glb` x~130, leaning over the table, arms IK'd to the globe's sides (mittens). Outside shots = wide cameras ~300 away.
- Shake = the ROOM group moves/rotates around the fixed globe (camera in the globe frame): no transform of the people. Santa is rigid with the globe
  except in shot 9 (he bounces in the room). People fly on keyed arcs inside; the outside swooshes behind the glass.
- Gate: all my meshes tagged nd world/hide like TEST 1; star: `santa` (head mesh userData.name) 0, `prop:globe` 0, hex 30.
