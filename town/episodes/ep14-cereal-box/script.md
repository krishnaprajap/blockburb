# TOWN Ep14 · "In This Town, We Live in a Cereal Box"
Locked script: `town/world-stories/w3-cereal-box.md` (tests, scores, uniqueness search). Voice: the owner makes it in ElevenLabs (Adam, speed 1.15), then `python3 engine/voice.py`.
**Hand-over:** hook test 3/3 · quality 97 · uniqueness 95 · 2-sec 9/9 (planned; the stills prove it) · 206 words.
Song: **numbers** (stops for "Free surprise inside.", back in for the lift into the light).

## DESIGNED FOR 80-90% STAYED TO WATCH (rule 15) - MEASURED by the gate: frame 0 luma 177 / near-black 0.8% / colourfulness 106
- Bright frame 0: golden flakes + warm kitchen light pouring from the open top; everything in toy primary colours. Gate target: luma 130+, near-black 8% or less, colourfulness 70+ (`"bright0": true`, `frame0check.py`).
- ONE character close + centred: Hex (face + hair as always, new bright clothes: primary-yellow hoodie over a white tee printed HEX), eyes wide, looking up at the giant (light-blue-sleeved) hand pushing down through the flakes behind his shoulder, big in the upper middle (below the top UI bar).
- The premise fills the pixels behind him: flake dunes, the giant hand pushing down through them, the backward words (EDISNI ESIRPRUS EERF) printed on the wall in the open but off-centre (the clue).
- No hook-text box: the burned-in line-1 caption ("In this town, we live in a cereal box. It's almost empty.") carries the words.
- Sound at 0.0 s: cereal rattle + crunchy pour + low rumble. The camera moves from frame 0 (push toward the hand); by 1.5 s the box tips and a flake avalanche pours past.
- Checks: `star hex 0`; nothing covers his face; the hand never hides him.

## Voice script
In this town, we live in a cereal box. It's almost empty.
My house is at the very bottom.
Every morning, the sky tips, and a mountain of flakes pours out. We call it breakfast.
See that guy on top? Best view in town. He's breakfast tomorrow.
My name is Hex. Grandma lives under a raisin. Nobody eats the raisins.
Our sky has giant words on it, backwards: "Edisni esirprus eerf."
Nobody can read it. The mayor says it's a warning.
Mom carries a little mirror everywhere. "For emergencies."
And every morning, a hand digs a little deeper, looking for something.
Seven bowls left. Then three. Then one.
The mayor's plan: hide. The whole town dug into the last flakes.
On the last morning, I borrowed Mom's mirror and held it up to the sky.
"Free surprise inside."
The hand wasn't looking for breakfast. It was looking for us.
We're the surprise.
So I climbed the last flake and waved.
The hand stopped, and lifted our whole town into the light.
A kid looked at us for a long time. Then he yelled, "Dad! There's a town in my cereal!"
Now we live on his desk.
His dad says we're a choking hazard.

## Allowed contacts / poses
- The backward letters on the box wall are the story's clue, not a mirrored label by mistake (allow.txt).
- The hand, the kid and his dad are giants (scaled up) over the table: allow.txt lines added at staging.
- Hex climbs the last flake and waves (feet on the flake, intended).
