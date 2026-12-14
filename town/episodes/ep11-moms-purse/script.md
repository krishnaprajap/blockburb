# TOWN Ep11 · "In This Town, We Live in a Mom's Purse"
Locked script: `town/world-stories/w2-moms-purse.md` (tests, scores, uniqueness search). Voice: the owner's 3 takes (fish.audio rant voice, joined, `--raw`).
**Hand-over:** hook test 3/3 · quality 97 · uniqueness 96 · 2-sec 9/9 · 211 words.

## DESIGNED FOR 80-90% STAYED TO WATCH (rule 15)
- Bright frame 0: daylight through the open zipper, mint + lipstick-red set; ONE character (Hex) close and centred, eyes wide, dressed bright (mint zip hoodie over a white tee printed HEX = his identity).
- The premise fills the frame behind him: a giant hand's fingers reach down at him, the dinosaur bandage (the clue) on the index finger.
- No hook-text box: the burned-in line-1 caption ("In this town, we live in a mom's purse, and the hand's coming.") carries the words.
- Sound at 0.0 s: zipper rip + the shower running + the town's rumble. The camera moves from frame 0.
- Hand = the owner's rigged hand model (Elena FF, CC BY-SA 4.0), skin lightened, sleeve + bandage added: `models/rigged_hand.glb`.

## Voice script
In this town, we live in a mom's purse. And the hand's coming.
Every morning at 7:40, it digs through Main Street and takes our money.
Our money is mints.
See that guy? He lived in a lipstick. Then she needed lipstick.
My name is Hex. Our library is 3,000 receipts. Nobody goes near the gum.
When her phone rings, the whole town shakes. Her mom calls a lot.
Everybody says it's her hand, looking for her keys.
But it never takes keys, only mints.
It only comes when the shower's running.
And every year, it gets a little bigger.
Last year, a house cost two mints. Now it's nine.
Last week, the mayor hid every mint in town under the gum.
Monday, 7:40. The shower started.
The hand dug through the whole town, found the gum, and stopped.
Then it went under.
So I grabbed a finger and climbed. Up the wrist, up the sleeve, out of the purse.
It wasn't her hand.
It was her kid's. Six years old, mint breath.
Moms' hands don't grow. Kids' hands do.
Then the shower stopped.
His mom looked at the gum on his fingers. "Are those my mints?"
He's grounded for a month.
A house costs one mint again.

(One change from the locked text, punctuation only: "purse, and the hand's coming" -> "purse. And the hand's coming." so the first sentence ends at 1.6 s (gate: by 2.2 s). The owner's takes are unchanged.)

## Music
comfort_chain (warm lo-fi): silent until the zipper + shower open, a light bed under the clues, stops dead on "It wasn't her hand.", back in on "Then the shower stopped."

## Build notes
Purse interior at x=-21000 (mint quilted walls, cream lining, zipper sky, lipstick towers, matchbox houses, tissue-pack HOTEL, receipts LIBRARY, gum, mints, key ring). Kid hand = rigged glb (skinned natively, mixer `Open/Close`).
Credits for post.md: rigged hand by Elena FF (Sketchfab, CC BY-SA 4.0).

## Allowed contacts (allow.txt)
- The kid (x21) and Mom (x21) are giants leaning over the zipper gap to look down into the purse (f1334-1639): "scaled up" + "hovering" are the story.
- The hand (the owner's rigged model) is checked through invisible proxy boxes on its finger + palm bones, like every prop. Hex climbs it on the surface (raycast feet), no allowance needed.

## Credits (post.md)
Hand model: "Rigged hand" by Elena FF (Sketchfab, CC BY-SA 4.0): credited in the description.
