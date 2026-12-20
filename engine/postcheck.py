#!/usr/bin/env python3
"""postcheck.py <episode dir>: the POST PACK lint (owner, 20 Dec 2026, CHANNEL_ANALYSIS change 5 + 6; hq/MISTAKES.md J).
Reads the episode's post.md and prints one line per problem ("post ...") and a last line "N problems"; "note: ..." lines are info only.
Only the PUBLIC text is checked: the YouTube **Title:** line, the **Pinned comment** line(s) and every ``` block (description, tags, Instagram caption).
The notes around them (e.g. "the twist stays in the video") are for us and may name the twist.
  - title: present, 60 characters or less, no "#" in it (the Santa Short's title was cut off by its hashtags: "...Every Christmas #roblox #robloxstory #christmas a")
    the LONG format (episode.json "format": "long"): the title starts with "In This Town" (one public series name). A loop's title is free
    (the top hit "A 17-Foot Monster Out-Danced My Dad" has none): the footer carries the name there.
  - YouTube description: 1-3 hashtags, and the standard footer line (FOOTER below) in it
  - every hashtag anywhere in the public text is spelled right: on the list in engine/hashtags.txt, or the same letters appear as words in the
    title/description itself (#ketchup next to "ketchup bottle"). The dance Short went out with #cristmas: this catches it.
  - the pinned comment = the ONE ask: a question with a one-tap CHOICE ("Ketchup or mayo?", "Yes or no?", "🍅 or 🥚?"), 100 characters or less.
    Comments ran ~1 per 1,000 views with "did you spot it?" questions; a choice anyone can answer in one word is the fix (rule 6: still ONE ask).
  - no "Part 2" / "part 1 of 3" / "next part" anywhere (CLAUDE.md rule 9: one complete story; You Laugh, You Lose promised Parts 2-3 that never came)
  - no subscribe / like / follow ask anywhere in the public text (CLAUDE.md rule 6: never reward or require subscribing)
  - the owner's notes: checks.txt lines  nopost "<regex>"  # note  (twist words that must never appear in the post pack, e.g. nopost "fry|plate|mayo")
--selftest is engine/selftest/run.sh's job (fixtures engine/selftest/post + post-clean)."""
import json, os, re, sys

FOOTER = "In This Town: blocky animated stories from Blockburb, where every town has one strange rule."
ep = os.path.abspath(next((a for a in sys.argv[1:] if not a.startswith("--")), "."))
E = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(ep, f), encoding="utf-8").read() if os.path.exists(os.path.join(ep, f)) else None
P, N = [], []
md = rd("post.md")
if md is None:
    print("note: no post.md yet (write the post pack, then run: python3 engine/postcheck.py <episode>)"); print("0 problems"); sys.exit(0)
try: epj = json.loads(rd("episode.json") or "{}")
except Exception: epj = {}

title = next(iter(re.findall(r"^\*\*Title:\*\*\s*(.+?)\s*$", md, re.M)), None)
pinned = re.findall(r"^\*\*Pinned comment[^*\n]*\*\*\s*(.+?)\s*$", md, re.M)
blocks = re.findall(r"```[^\n]*\n(.*?)```", md, re.S)
m = re.search(r"\*\*Description:\*\*\s*\n```[^\n]*\n(.*?)```", md, re.S)
desc = m.group(1) if m else None
public = "\n".join([title or ""] + pinned + blocks)

# title
if not title: P.append('post no YouTube title: post.md needs a line "**Title:** ..."')
else:
    if len(title) > 60: P.append(f'post title is {len(title)} characters (60 max, the feed cuts it): "{title}"')
    if "#" in title: P.append(f'post title has a hashtag in it (hashtags go in the description; the Santa title was cut off by them): "{title}"')
    if epj.get("format") == "long" and not title.lower().startswith("in this town"): P.append(f'post a LONG title starts with "In This Town" (town/FORMAT-LONG.md, one public series name): "{title}"')

# description: 1-3 hashtags + the footer
tag = re.compile(r"(?<![\w&/])#([A-Za-z][A-Za-z0-9_]*)")
if desc is None: P.append('post no YouTube description: post.md needs "**Description:**" followed by a ``` block')
else:
    n = len(tag.findall(desc))
    if not 1 <= n <= 3: P.append(f"post YouTube description has {n} hashtags (1-3)")
    if FOOTER not in desc: P.append(f'post YouTube description is missing the standard footer line: "{FOOTER}"')

# every hashtag spelled right: on the list, or its letters appear as words in the title / description
ok = set()
hp = os.path.join(E, "hashtags.txt")
if os.path.exists(hp):
    ok = {l.strip().lstrip("#").lower() for l in open(hp, encoding="utf-8") if l.strip() and not l.lstrip().startswith("//")}
plain = re.sub(r"[^a-z0-9]", "", tag.sub(" ", (title or "") + " " + (desc or "")).lower())
seen = set()
for t in tag.findall(public):
    tl = t.lower()
    if tl in seen: continue
    seen.add(tl)
    if tl not in ok and tl not in plain: P.append(f"post hashtag #{t} is not on engine/hashtags.txt and its word is not in the title/description: a typo? (the dance Short went out with #cristmas)")

# the pinned comment = ONE ask, a one-tap choice
if not pinned: P.append('post no pinned comment: post.md needs a line "**Pinned comment (the ONE ask):** ..."')
else:
    pc = pinned[0]
    if "?" not in pc: P.append(f'post pinned comment is not a question: "{pc}"')
    if not re.search(r"(?i)\bor\b|\bvs\.?\b|\s/\s", pc): P.append(f'post pinned comment is not a one-tap choice ("Ketchup or mayo?", "Yes or no?"): "{pc}"')
    if len(pc) > 100: P.append(f"post pinned comment is {len(pc)} characters (100 max: one quick question)")

# no parts, no subscribe/like/follow ask
if (h := re.search(r"(?i)\bpart\s*(?:\d+|one|two|three)\b|\b\d\s+of\s+\d\s+parts?\b|\bin \d parts\b|\bnext part\b", public)):
    P.append(f'post says "{h.group(0)}": one complete story per video, no parts (CLAUDE.md rule 9)')
CTA = re.compile(r"(?i)\b(subscribe|subscribed|subscribing|smash (?:that|the) like|(?:hit|tap|drop|leave) (?:a |the |that )?like|like (?:and|&) (?:subscribe|share|comment)|follow (?:for|us|me)|turn on (?:the |post )?notifications?|(?:hit|tap|click) the bell)\b")
if (h := CTA.search(public)): P.append(f'post asks "{h.group(0)}": no subscribe / like / follow ask in the post pack (CLAUDE.md rule 6: the ONE ask is the pinned question)')

# the owner's notes: twist words that must never appear in the post pack
for l in (rd("checks.txt") or "").splitlines():
    m = re.match(r'\s*nopost\s+"([^"]+)"\s*(?:#\s*(.*))?$', l)
    if m and (h := re.search(m.group(1), public, re.I)):
        P.append(f'post NOTE the post pack says "{h.group(0)}" (owner note: {m.group(2) or "checks.txt"})')

if title: N.append(f'note: title {len(title)} characters: "{title}"')
for n in N: print(n)
for p in P: print(p)
print(f"{len(P)} problems")
