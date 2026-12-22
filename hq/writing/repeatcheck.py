#!/usr/bin/env python3
"""repeatcheck.py: is this story one we have already told?   (hq/writing/GUIDE.md step 3 + step 6)

  python3 hq/writing/repeatcheck.py draft.md [more.md]   compare each draft with every card in LEDGER.md
  python3 hq/writing/repeatcheck.py --recent 10          what the newest 10 scripts keep doing (tags + devices)
  python3 hq/writing/repeatcheck.py --verify             is LEDGER.md true to the repo? (sources, openings, missing scripts, tags)
  python3 hq/writing/repeatcheck.py --calibrate          known repeats and known non-repeats: does the check still tell them apart?

A draft file = the 7 card lines (premise: opening: conflict: structure: roles: twist: ending:, tags as in LEDGER.md) + a "## Script" heading with the
narration under it. A premise alone also works: leave out what you don't have yet.

It compares seven things separately, never as one score: premise, opening, conflict, structure (the ORDER of the beats), roles, twist, ending.
Then it reads the narration itself, without the tags: story moves it can hear in the words (everyone out of supplies, one short, a chase, "we live inside..."),
shared phrases, and stock devices (a weekday list, "in the very first shot", "since 1996"...).

It NEVER decides. It points at the cards to read. LIMITS (printed on every run, because they matter):
"""
LIMITS = """LIMITS of this check
  - Conflict, structure, twist and ending are compared through tags a writer chose. A wrong or flattering tag hides a repeat. The second look at the
    words themselves catches some of that, not all: it knows about a dozen worn-out story moves and only the ways of saying them it was taught.
    Tested 22 Dec 2026 on three made-up copies of our own stories: 3 of 3 caught with honest tags, 1 of 3 with deliberately wrong ones. Tag honestly.
  - Same tags do not prove a repeat, and different tags do not prove originality. Read the cards it names before deciding.
  - It cannot tell whether a story is good, funny or surprising, and it knows only our own scripts, not other channels.
  - Phrase matching finds copied wording only. Shared phrases under about 5 are normal."""
import collections, json, math, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); LEDGER = os.path.join(os.path.dirname(os.path.abspath(__file__)), "LEDGER.md")
FIELDS = ["premise", "opening", "conflict", "structure", "roles", "twist", "ending"]
STOP = set("a an and are as at be been but by can for from get gets had has have he her him his i if in into is it its me my never no not of on one only or our out over she so that the their them then there they this to too up us was we were what when who will with you your town whole every everyone nobody".split())
NUM = [("three hundred", "300"), ("ten thousand", "10000"), ("four thousand", "4000"), ("forty", "40"), ("sixty", "60"), ("eleven", "11"), ("nineteen ninety six", "1996")]
# stock devices, found in the narration itself: they work even when the tags don't admit them
DEVICES = [("opens 'In this/my town'", r"^in (this|my) town"), ("weekday list", r"\bmonday\b.*\b(tuesday|wednesday|thursday|friday)\b"), ("'See that ...?' pointer", r"\bsee that\b"), ("'My name is Hex'", r"my name is hex"),
           ("the mayor", r"\bmayor\b"), ("300 / three hundred", r"\b300\b"), ("'since 1996' style date gag", r"\bsince (19|20)\d\d\b"), ("someone is in jail", r"\bin jail\b"), ("everybody turns to the hero", r"\b(everybody|everyone|the whole town) (looked at|stared at|turned (to|around))\b"),
           ("the town chases the hero", r"\b(ran after me|chased me)\b"), ("the pet or friend nods", r"\bnodded\b"), ("'in the very first shot'", r"\bvery first (shot|second)\b"), ("'We're not a town'", r"\bwe're not a town\b"),
           ("a giant or a hand from the sky", r"\b(giant|hand as big|hand came|out of the clouds|the sky giggles)\b"), ("Steve the tomato", r"\bsteve\b"), ("'He's not talking to me'", r"\bnot talking to me\b")]
# story moves heard in the words themselves: a second opinion that does not trust the card's tags (rough on purpose; add a pattern when one is missed)
MOVES = [("all-in", r"\b(ran|run|running) (out|dry)\b|\b(whole|entire) \w+ \w+ at once\b|\bfor (3|three|4|four) (days|nights)\b|\beverybody (dug|squashed|worked|helped)\b"),
         ("one-short", r"\b(one|1|a|a single|single) \w+ (short|left|missing|from the (top|rim|end))\b|\b(except|but) one\b|\bone \w+ was left\b|\bthe (last|only) (\w+ ){1,2}(left|in town)\b|\bwasn't an? \w+ left\b"),
         ("eyes-on-hero", r"\b(everybody|everyone|every (head|eye|face)|all eyes|the whole \w+|they all|all of them) (then )?(looked at|stared at|turned (to|around|and)|swung|pointed at)\b"),
         ("chase", r"\b(i|we) (ran|bolted|sprinted|fled)\b|\b(ran|came \w+|thundering|running) (after|behind)\b|\bchased (me|us|him|her)\b"),
         ("sacrifice", r"\bnodded\b|\bwink(ed)?\b|\b(rolled|jumped|stepped|dived|dove) (in|off|into)\b|\bi sat down\b|\bhe squeezed\b|\b(held|hold) (my|his|her|your|their) breath\b"),
         ("world-reveal", r"\bwe('re| are) (not a|a side|luggage|in the back|inside|on somebody|the surprise)\b|\bwe live (on|in|inside|under) (a|an|the|somebody)\b|\bour (town|village|world|street|country) (is|was|sits)\b|\bit wasn't a (mountain|tower|hill|town|moon|sky)\b|\b(enormous|giant|as big as the (sky|town|world))\b"),
         ("frame0-callback", r"\bvery first (shot|second|frame)\b|\bbehind me the whole time\b"), ("weekdays", r"\bmonday\b.*\b(tuesday|wednesday|thursday|friday)\b"),
         ("secret-protector", r"\bso (i|we) (could|can|wouldn't|would)\b|\b(he|she|it|mom|dad|they) (was|had been|'d been) (warning|guarding|protecting|holding|saving|keeping|waiting for)\b|\bnever (forgot|left) me\b"),
         ("gentle-monster", r"\b(started|was) crying\b|\bjust (missed|lonely|wanted)\b|\bit was a baby\b|\bbest friends\b")]
norm = lambda t: re.sub(r"\s+", " ", re.sub(r"[^a-z0-9' ]+", " ", t.lower().replace("’", "'").replace("-", " "))).strip()
def nums(t):
    t = norm(t)
    for a, b in NUM: t = t.replace(a, b)
    return t
stem = lambda w: re.sub(r"(ing|ed|es|s|'s)$", "", w) if len(w) > 4 else w
words = lambda t: [stem(w) for w in norm(t).split() if w not in STOP and len(w) > 1]
tags = lambda v: [x.strip() for m in re.findall(r"\[([^\]]+)\]", v or "") for x in m.split(",")]
beats = lambda v: [b.strip() for b in re.split(r">", v or "") if b.strip()]
roles = lambda v: {re.sub(r"^narrator=", "narrator:", r.strip().lower()) for r in (v or "").split(",") if r.strip()}

def parse(text):
    """card lines -> dict (the first of each field wins)"""
    c = {}
    for l in text.splitlines():
        m = re.match(r"^\**(status|source|" + "|".join(FIELDS) + r")\**:\s*(.+?)\s*$", l, re.I)
        if m: c.setdefault(m.group(1).lower(), m.group(2))
    return c
def ledger():
    s = open(LEDGER, encoding="utf-8").read(); out = collections.OrderedDict()
    for b in re.split(r"(?m)^### ", s.split("## Cards", 1)[1])[1:]:
        i, _, rest = b.partition("\n"); out[i.strip()] = parse(rest)
    voc = {k: {re.sub(r"\s*\(.*?\)", "", x).strip() for x in v.split(",")} for k, v in re.findall(r"(?m)^- (conflict|beats|twist|ending): (.+)$", s)}
    return out, voc
def narration(card):
    """the script text behind a card: the recorded words when they exist, else the text in the source file from the opening on"""
    p = os.path.join(ROOT, card.get("source", "")); w = os.path.join(os.path.dirname(p), "work/words.json")
    if os.path.basename(p) == "script.md" and os.path.exists(w):
        try: return " ".join(x["w"] for x in json.load(open(w)))
        except Exception: pass
    if not os.path.exists(p): return ""
    raw = open(p, encoding="utf-8").read(); best = ""
    for m in finds(raw, card.get("opening", "")):      # the line can also stand in a title or a note: the longest text after it is the script
        out = []
        for l in raw[m.start():].splitlines():
            if out and re.match(r"^\s*(#|\*\*|```|---|- |Callbacks:|\(Read)", l): break
            cells = [c.strip() for c in l.strip().strip("|").split("|")] if "|" in l else [l]
            out.append(re.sub(r"\[[^\]]*\]", " ", cells[0] if len(cells) == 1 else next((c for c in cells if len(c.split()) > 2), "")))
        t = " ".join(out); best = t if len(t) > len(best) else best
    return best
def finds(raw, opening):
    """where the opening line stands in a file (punctuation and case don't matter)"""
    w = re.findall(r"[\w']+", opening.replace("’", "'"))
    return list(re.finditer(r"[^\w]{1,8}".join(re.escape(x) for x in w), raw.replace("’", "'"), re.I)) if w else []
def find(raw, opening): m = finds(raw, opening); return m[0].start() if m else -1
def lcs(a, b):
    t = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i, x in enumerate(a):
        for j, y in enumerate(b): t[i + 1][j + 1] = t[i][j] + 1 if x == y else max(t[i][j + 1], t[i + 1][j])
    return t[-1][-1]
def grams(t, n=4): w = nums(t).split(); return {" ".join(w[i:i + n]) for i in range(len(w) - n + 1)}

def compare(d, dtext, L, skip=()):
    """-> one row per ledger card: what matches, field by field (evidence, not a score)"""
    df = collections.Counter(w for c in L.values() for w in set(words(" ".join(c.get(f, "") for f in ("premise", "conflict", "twist", "ending"))))); n = len(L)
    vec = lambda t: {w: math.log((n + 1) / (df[w] + 0.5)) for w in set(words(re.sub(r"\[[^\]]*\]", "", t)))}
    def cos(a, b):
        a, b = vec(a), vec(b); s = sum(a[w] * b[w] for w in a.keys() & b.keys()); q = math.sqrt(sum(x * x for x in a.values()) * sum(x * x for x in b.values())); return s / q if q else 0.0
    rows = []
    for i, c in L.items():
        if i in skip: continue
        hit = {}
        p = cos(d.get("premise", ""), c.get("premise", ""));
        if p >= 0.3: hit["premise"] = f"{p:.0%} shared key words"
        a, b = norm(d.get("opening", "")).split(), norm(c.get("opening", "")).split()
        if a[:3] and a[:3] == b[:3]: hit["opening"] = f'same start "{" ".join(a[:3])}"'
        for f in ("conflict", "twist", "ending"):
            same = (set(tags(d.get(f))) & set(tags(c.get(f)))) - {"none"}; w = cos(d.get(f, ""), c.get(f, ""))
            if same or w >= 0.35: hit[f] = " + ".join(([f"same kind [{', '.join(sorted(same))}]"] if same else []) + ([f"{w:.0%} shared key words"] if w >= 0.35 else []))
        x, y = beats(d.get("structure")), beats(c.get("structure"))
        if x and y:
            k = lcs(x, y); r = k / max(len(x), len(y))
            if r >= 0.6: hit["structure"] = f"{k} of {max(len(x), len(y))} beats in the same order"
        ra, rb = roles(d.get("roles")), roles(c.get("roles"))
        if ra and rb and len(ra & rb) / len(ra | rb) >= 0.6: hit["roles"] = "same cast: " + ", ".join(sorted(ra & rb))
        sh = sorted(grams(dtext) & grams(narration(c)), key=len, reverse=True) if dtext else []
        rows.append((i, hit, sh))
    return rows
MECH = ("conflict", "structure", "twist", "ending")
def level(hit, sh):
    m = [f for f in MECH if f in hit]
    if ("structure" in hit and "twist" in hit and len(m) >= 3) or len(sh) >= 12: return 2      # the same storytelling
    if len(m) >= 3 or ("twist" in hit and ("premise" in hit or "ending" in hit or "structure" in hit)) or ("premise" in hit and m) or len(sh) >= 6: return 1
    return 0
def devices(t): t = nums(t); return [n for n, r in DEVICES if re.search(r, t, re.S)]

def moves(raw):
    t = nums(raw); out = {n for n, r in MOVES if re.search(r, t, re.S)}
    if re.search(r"\b(another|a second|a new|the next|again|so now there's)\b", " ".join(t.split()[-30:])): out.add("new-cycle")          # the story starts over in its last lines
    if re.search(r"(?:\b(?:the|no|not|her|his) [\w' ]{1,28}[.!] ){2,}", raw.lower().replace("’", "'")): out.add("clue-recap")               # "The puns. The faces. The stairs."
    return out
def report(path, L, texts, voc):
    raw = open(path, encoding="utf-8").read(); d = parse(raw); s = re.split(r"(?m)^#+ .*script.*$", raw, maxsplit=1, flags=re.I); text = re.split(r"(?m)^#", s[1])[0] if len(s) > 1 else ""
    print(f"\n=== {path}"); miss = [f for f in FIELDS if f not in d]
    if miss: print("  not compared (missing in the draft): " + ", ".join(miss))
    if not text.strip(): print('  no "## Script" text: phrases and devices not checked')
    for f, k in (("conflict", "conflict"), ("twist", "twist"), ("ending", "ending")):
        for t in tags(d.get(f)):
            if t not in voc[k]: print(f"  tag [{t}] is not in the {k} list of LEDGER.md: a real new kind, or a new name for an old one?")
    for b in beats(d.get("structure")):
        if b not in voc["beats"]: print(f"  beat [{b}] is not in the beats list of LEDGER.md")
    if text and d.get("opening") and find(text, d["opening"]) < 0: print("  the card's opening is not in the script text")
    for f in ("premise", "conflict", "twist", "ending"):
        if text.strip() and f in d and "none" not in tags(d[f]) and not set(words(re.sub(r"\[[^\]]*\]", "", d[f]))) & set(words(text)):
            print(f"  THE CARD'S {f.upper()} LINE NAMES NOTHING THAT IS IN THE SCRIPT: too vague to compare. Say what happens, and to whom")
    rows = compare(d, text, L); order = sorted(rows, key=lambda r: (-level(r[1], r[2]), -sum(f in r[1] for f in MECH), -len(r[1]), -len(r[2])))
    for lv, title in ((2, "READ THESE FIRST: the storytelling looks the same"), (1, "ALSO READ: several parts match")):
        sel = [r for r in order if level(r[1], r[2]) == lv][:5]
        if sel: print("  " + title)
        for i, hit, sh in sel:
            print(f"    {i}"); [print(f"       {f}: {v}") for f, v in hit.items()]
            if sh: print(f"       wording: {len(sh)} shared four-word phrases, e.g. " + "; ".join(f'"{x}"' for x in sh[:3]))
    if not any(level(r[1], r[2]) for r in rows): print("  no close match in the ledger. Nearest: " + ", ".join(f"{i} ({', '.join(h) or 'wording'})" for i, h, s2 in order[:3] if h or s2))
    mv = moves(text) if text else set(); near = sorted(((len(mv & moves(texts[i])), i) for i in L), reverse=True)
    if near and near[0][0] >= 4:
        print("  THE WORDS THEMSELVES MOVE LIKE AN OLD STORY (found without using the tags)")
        for n, i in [x for x in near if x[0] >= 4][:4]: print(f"    {i}: {', '.join(sorted(mv & moves(texts[i])))}")
    said = set(beats(d.get("structure"))) | set(tags(d.get("twist"))) | set(tags(d.get("ending"))); alias = {"world-reveal": {"world-inside-bigger"}, "gentle-monster": {"misjudged-stranger"}}
    left = [m for m in sorted(mv) if m not in said and not (alias.get(m, set()) & said)]
    if d.get("structure") and len(left) >= 2: print("  heard in the text but not named on the card: " + ", ".join(left) + ". Real? Then fix the card. Only a manner of speaking? Then ignore it")
    recent = list(L)[:10]
    for f, get in (("twist", tags), ("ending", tags), ("conflict", tags)):
        for t in get(d.get(f)):
            n = sum(t in tags(L[i].get(f)) for i in recent)
            if n >= 3 and t != "none": print(f"  WORN OUT LATELY: {f} [{t}] in {n} of our newest 10 scripts")
    for v in devices(text): 
        n = sum(v in devices(texts[i]) for i in L)
        if n >= 3: print(f"  STOCK DEVICE: {v} (in {n} of {len(L)} scripts)")

def verify(L, voc):
    bad = []; src = {c.get("source") for c in L.values()}
    for i, c in L.items():
        for f in FIELDS + ["status", "source"]:
            if f not in c: bad.append(f"{i}: no {f}")
        p = os.path.join(ROOT, c.get("source", ""))
        if not os.path.exists(p): bad.append(f"{i}: source {c.get('source')} does not exist"); continue
        if find(open(p, encoding="utf-8").read(), c.get("opening", "")) < 0: bad.append(f"{i}: the opening is not in {c['source']}")
        for f in ("conflict", "twist", "ending"):
            for t in tags(c.get(f)) or ["(no tag)"]:
                if t not in voc[f]: bad.append(f"{i}: {f} tag [{t}] is not in the list")
        for b in beats(c.get("structure")):
            if b not in voc["beats"]: bad.append(f"{i}: beat [{b}] is not in the list")
    import glob
    twins = {"eu/episodes/v1.01-shadow-check/script.md"}   # the same script as v1.01-town
    for g in ("eu/episodes/*/script.md", "town/episodes/*/script.md", "town/tests/*/script.md", "lab/tests/*/script.md"):
        for p in glob.glob(os.path.join(ROOT, g)):
            r = os.path.relpath(p, ROOT).replace("\\", "/")
            if r not in src and r not in twins: bad.append(f"no card for {r}")
    ids = re.findall(r"(?m)^\| ([\w.\-]+) \| ", open(LEDGER, encoding="utf-8").read().split("## Cards")[0])
    bad += [f"results row {x} has no card" for x in ids if x != "id" and x not in L]
    empty = [i for i, c in L.items() if len(narration(c).split()) < 8]
    if empty: bad.append("narration could not be read for: " + ", ".join(empty))
    print(f"{len(L)} cards, {len(set(src))} source files"); [print("  PROBLEM", b) for b in bad]; print("LEDGER " + ("HAS PROBLEMS" if bad else "OK: every source exists, every opening is in its file, no episode script is missing")); return 1 if bad else 0

def calibrate(L):
    # pairs judged by hand in the 22 Dec 2026 audit. "same" = the owner or the audit called it a repeat; "different" = clearly another story
    same = [("ep26-fries-for-a-giant", "ep24-ketchup-bottle"), ("ep25-graveyard-toothbrushes", "ep24-ketchup-bottle"), ("ep28-shaken-soda", "ep24-ketchup-bottle"), ("ep29-lollipop-mountain", "ep24-ketchup-bottle"), ("ep27-toast-for-a-giant", "ep26-fries-for-a-giant"),
            ("ep04-room-404", "ep03-my-twin-stopped"), ("ep30-monster-waves", "test2-santas-son"), ("lab-2-bucket-list", "lab-4-give-sleep-away"), ("ep06-dads-snore", "ep03-my-twin-stopped")]
    diff = [("ep24-ketchup-bottle", "ep06-dads-snore"), ("ep22-dad-six-seven", "ep14-cereal-box"), ("lab-track-four", "ep24-ketchup-bottle"), ("v1.03-rained-dads", "ep23-this-is-fine"), ("eu-option-falling", "ep07-dad-works-party"),
            ("genre-07-stolen-hour", "v1.01-shadow"), ("test1-phonk", "ep05-moms-battery"), ("ep10-worst-dad", "genre-06-umbrella"), ("meme-03-penguins", "ep28-shaken-soda")]
    ok = 0
    for want, pairs in ((True, same), (False, diff)):
        for a, b in pairs:
            i, hit, sh = compare(L[a], narration(L[a]), {b: L[b], **{k: v for k, v in L.items() if k not in (a, b)}})[0]; lv = level(hit, sh); good = (lv > 0) == want; ok += good
            print(f"  {'ok  ' if good else 'MISS'} {a} vs {b}: {'flagged' if lv else 'not flagged'} ({', '.join(hit) or 'nothing'}; {len(sh)} phrases)")
    print(f"{ok} of {len(same) + len(diff)} known pairs judged right. Not a blind test: the pairs were picked by hand and the rules were set with them in view (22 Dec 2026). A MISS is a real limit, not something to hide"); return 0

if __name__ == "__main__":
    a = sys.argv[1:]
    if not a: print(__doc__); print(LIMITS); sys.exit(2)
    L, voc = ledger()
    if a[0] == "--verify": sys.exit(verify(L, voc))
    if a[0] == "--calibrate": calibrate(L); print("\n" + LIMITS); sys.exit(0)
    texts = {i: narration(c) for i, c in L.items()}
    if a[0] == "--recent":
        n = int(a[1]) if len(a) > 1 else 10; R = list(L)[:n]; print("newest", n, "scripts:", ", ".join(R))
        for f, get in (("conflict", tags), ("twist", tags), ("ending", tags)): print(f"  {f}: " + ", ".join(f"{t} x{k}" for t, k in collections.Counter(t for i in R for t in get(L[i].get(f))).most_common()))
        print("  devices: " + ", ".join(f"{t} x{k}" for t, k in collections.Counter(t for i in R for t in devices(texts[i])).most_common() if k > 1)); print("\n" + LIMITS); sys.exit(0)
    for p in a: report(p, L, texts, voc)
    print("\n" + LIMITS)
