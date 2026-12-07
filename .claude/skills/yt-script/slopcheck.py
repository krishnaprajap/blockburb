"""AI-slop ban list for narration scripts (hq/script-school/PROCESS.md).

usage: python3 slopcheck.py script.md [more files...]
       python3 slopcheck.py --text "one line"
Exit 1 if any banned pattern is found. Fix the line; never delete a pattern to get a pass.
Add a pattern whenever the owner cuts an AI-sounding phrase from a script.
"""
import re
import sys

# (pattern, why) - matched case-insensitively against each line
BANNED = [
    (r"you won'?t believe", "riddle/clickbait opener"),
    (r"\bin this video\b", "slow opener; start with the thing itself"),
    (r"before we (get started|begin|start)", "delay before the content"),
    (r"let'?s dive in|\bdive (in|into|deep)\b|\bdelve", "AI filler"),
    (r"in a world where", "trailer cliche"),
    (r"little did (i|we|he|she|they) know", "cliche foreshadowing; plant a clue instead"),
    (r"buckle up|strap in", "AI hype"),
    (r"game[- ]?chang", "AI hype"),
    (r"here'?s the (thing|kicker|catch|twist)|but here'?s", "AI pivot phrase"),
    (r"the (crazy|wild|best|scary|insane) part\b", "announces a twist instead of showing it"),
    (r"\bget this\b", "AI pivot phrase"),
    (r"\b(isn'?t|wasn'?t|not) (just|only)\b.{0,40}\b(it'?s|it was|but)\b", "'not just X, it's Y' pattern"),
    (r"\b(unleash|unlock|embark|tapestry|testament to|realm|palpable|seamless|elevate|resonate|cutting[- ]edge|ever[- ]evolving)", "AI vocabulary"),
    (r"\b(moreover|furthermore|additionally|nevertheless)\b", "written, not spoken"),
    (r"\bsuddenly\b", "tells instead of shows; cut to the thing"),
    (r"(chill|shiver)s? (ran|went|runs|goes) down|down my spine", "cliche"),
    (r"everything changed|(would|will) never be the same", "cliche"),
    (r"\bstay tuned\b|what happens next will", "AI tease"),
    (r"\bsmash (that|the)\b|\blike and subscribe\b", "CTA (banned in video)"),
]

RX = [(re.compile(p, re.I), why) for p, why in BANNED]


def check(lines, name):
    hits = 0
    for n, line in enumerate(lines, 1):
        for rx, why in RX:
            m = rx.search(line)
            if m:
                hits += 1
                print(f"{name}:{n}: \"{m.group(0)}\" - {why}\n    {line.strip()[:120]}")
    return hits


def main(argv):
    if not argv:
        print(__doc__)
        return 2
    if argv[0] == "--text":
        total = check([" ".join(argv[1:])], "text")
    else:
        total = 0
        for path in argv:
            with open(path, encoding="utf-8") as f:
                total += check(f.read().splitlines(), path)
    print(f"SLOP: {total} hit(s)" if total else "SLOP: clean")
    return 1 if total else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
