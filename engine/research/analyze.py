"""analyze.py - numbers from the viral transcripts (hq/script-school/viral/raw/, made by grab.py on the owner's PC).

Per video: words per second overall and in 0-5 s / 5-20 s / the middle / the last 10 s, when the first sentence ends,
the opener, questions in the first 5 s, sentence length, the longest silence in the first 20 s. Words Whisper is unsure
of (p < 0.3: often sung lyrics or noise) are left out. Our own voices can be measured the same way for comparison.

  python3 engine/research/analyze.py                       # the table, short videos (<= 80 s) first
  python3 engine/research/analyze.py --ours a.words.json:57.4 ...   # add our own (words.json from grab.transcribe : seconds)
"""
import json, statistics, sys
from pathlib import Path

RAW = Path(__file__).resolve().parents[2] / "hq" / "script-school" / "viral" / "raw"
SHORT = 80


def metrics(segs, dur):
    words = [w for s in segs for w in s["words"] if w["p"] >= 0.3 and w["w"]]
    if not words: return None
    def rate(a, b): return sum(1 for w in words if a <= w["s"] < b) / (b - a) if b - a >= 3 else float("nan")
    sents, cur = [], []
    for w in words:
        cur.append(w)
        if w["w"][-1] in ".?!": sents.append(cur); cur = []
    if cur: sents.append(cur)
    first = sents[0]
    gaps = [b["s"] - a["e"] for a, b in zip(words, words[1:]) if b["s"] < 20]
    return {
        "words": len(words), "wps": len(words) / dur, "start": words[0]["s"],
        "r0_5": rate(0, 5), "r5_20": rate(5, min(20, dur)), "rmid": rate(20, dur - 10), "rlast": rate(max(dur - 10, 0), dur),
        "first_end": first[-1]["e"], "first_len": len(first), "first": " ".join(w["w"] for w in first),
        "q5": sum(w["w"].count("?") for w in words if w["s"] < 5),
        "sent_med": statistics.median(len(s) for s in sents), "gap20": max(gaps) if gaps else 0.0,
        "opener": " ".join(w["w"] for w in words[:3]).lower(),
    }


def rows():
    out = []
    for p in sorted(RAW.glob("*.info.json")):
        info = json.loads(p.read_text(encoding="utf-8"))
        w = RAW / f"{info['id']}.words.json"
        if not w.exists(): continue
        m = metrics(json.loads(w.read_text(encoding="utf-8")), float(info["duration"]))
        if m: out.append((info, m))
    return out


def show(label, rs):
    print(f"\n== {label} ({len(rs)})")
    print(f"{'views':>7} {'sec':>4} {'words':>5} {'w/s':>4} {'0-5':>4} {'5-20':>4} {'mid':>4} {'last':>4} {'1st.end':>7} {'?5':>2} {'sent':>4} {'gap20':>5}  first sentence")
    for info, m in rs:
        v = info.get("view_count") or 0
        vs = f"{v/1e6:.1f}M" if v >= 1e6 else f"{v/1e3:.0f}K"
        f = lambda x: "  - " if x != x else f"{x:4.1f}"
        print(f"{vs:>7} {info['duration']:>4.0f} {m['words']:>5} {f(m['wps'])} {f(m['r0_5'])} {f(m['r5_20'])} {f(m['rmid'])} {f(m['rlast'])}"
              f" {m['first_end']:>7.1f} {m['q5']:>2} {m['sent_med']:>4.0f} {m['gap20']:>5.1f}  {m['first'][:95]}")
    med = lambda k: statistics.median(m[k] for _, m in rs if m[k] == m[k])
    print(f"{'median':>7} {statistics.median(i['duration'] for i, _ in rs):>4.0f} {med('words'):>5.0f} {med('wps'):4.1f} {med('r0_5'):4.1f}"
          f" {med('r5_20'):4.1f} {med('rmid'):4.1f} {med('rlast'):4.1f} {med('first_end'):>7.1f} {'':>2} {med('sent_med'):>4.0f} {med('gap20'):>5.1f}")


def main():
    rs = sorted(rows(), key=lambda r: -(r[0].get("view_count") or 0))
    show(f"short (<= {SHORT} s): our real comparables", [r for r in rs if r[0]["duration"] <= SHORT])
    show("long (2-3 min): study hooks + payoffs, not pacing", [r for r in rs if r[0]["duration"] > SHORT])
    if "--ours" in sys.argv:
        ours = []
        for arg in sys.argv[sys.argv.index("--ours") + 1:]:
            path, sec = arg.rsplit(":", 1)
            m = metrics(json.loads(Path(path).read_text(encoding="utf-8")), float(sec))
            ours.append(({"view_count": 0, "duration": float(sec), "id": Path(path).stem}, m))
        show("OURS (voice.wav through the same Whisper)", ours)


if __name__ == "__main__":
    main()
