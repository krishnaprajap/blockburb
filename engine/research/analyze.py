"""analyze.py - numbers from the viral transcripts (hq/script-school/viral/raw/, made by grab.py on the owner's PC).

Per video: words per second overall and in 0-5 s / 5-20 s / the middle / the last 10 s, when the first sentence ends,
the opener, questions in the first 5 s, sentence length, the longest silence in the first 20 s. Words Whisper is unsure
of (p < 0.3: often sung lyrics or noise) are left out. Our own voices can be measured the same way for comparison.
Then the picture, where grab.py wrote <id>.shots.json: shots, average/median shot, first cut, cuts in 0-3 s, how many
shots have a clear camera move, flashes, light (brightness, contrast, saturation, warm), first sound, first word.

  python3 engine/research/analyze.py                       # the table, short videos (<= 80 s) first
  python3 engine/research/analyze.py --dir local           # the owner's own video files (hq/script-school/viral/local)
  python3 engine/research/analyze.py --ours a.words.json:57.4 ...   # add our own (words.json from grab.transcribe : seconds)
  (our own renders' picture: python3 engine/research/grab.py --study <mp4> --out <dir> --no-transcript, then --dir <dir>)
"""
import json, statistics, sys
from pathlib import Path

VIRAL = Path(__file__).resolve().parents[2] / "hq" / "script-school" / "viral"
RAW = VIRAL / "raw"
if "--dir" in sys.argv:
    d = Path(sys.argv[sys.argv.index("--dir") + 1])
    RAW = d if d.is_absolute() or d.exists() else VIRAL / d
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
        vs = "-" if not v else f"{v/1e6:.1f}M" if v >= 1e6 else f"{v/1e3:.0f}K"
        f = lambda x: "  - " if x != x else f"{x:4.1f}"
        print(f"{vs:>7} {info['duration']:>4.0f} {m['words']:>5} {f(m['wps'])} {f(m['r0_5'])} {f(m['r5_20'])} {f(m['rmid'])} {f(m['rlast'])}"
              f" {m['first_end']:>7.1f} {m['q5']:>2} {m['sent_med']:>4.0f} {m['gap20']:>5.1f}  {m['first'][:95]}")
    med = lambda k: statistics.median(m[k] for _, m in rs if m[k] == m[k])
    print(f"{'median':>7} {statistics.median(i['duration'] for i, _ in rs):>4.0f} {med('words'):>5.0f} {med('wps'):4.1f} {med('r0_5'):4.1f}"
          f" {med('r5_20'):4.1f} {med('rmid'):4.1f} {med('rlast'):4.1f} {med('first_end'):>7.1f} {'':>2} {med('sent_med'):>4.0f} {med('gap20'):>5.1f}")


def picture():
    out = []
    for p in sorted(RAW.glob("*.shots.json")):
        sj = json.loads(p.read_text(encoding="utf-8"))
        vid = p.name[: -len(".shots.json")]
        info = json.loads((RAW / f"{vid}.info.json").read_text(encoding="utf-8")) if (RAW / f"{vid}.info.json").exists() else {}
        w = RAW / f"{vid}.words.json"
        words = [x for s in json.loads(w.read_text(encoding="utf-8")) for x in s["words"] if x["p"] >= 0.3 and x["w"]] if w.exists() else []
        out.append((info.get("view_count") or 0, sj, words[0]["s"] if words else None, info.get("title") or sj.get("title") or vid))
    if not out: return
    out.sort(key=lambda r: -r[0])
    print(f"\n== the picture ({len(out)}): cam% = shots with a clear zoom/pan; light 0-255; snd0/word0 = first sound/word (s)")
    print(f"{'views':>7} {'sec':>4} {'shots':>5} {'avg':>4} {'med':>4} {'cut1':>5} {'c0-3':>4} {'cam%':>4} {'flash':>5}"
          f" {'luma':>4} {'contr':>5} {'sat':>4} {'warm':>4} {'snd0':>4} {'word0':>5}  title")
    g = lambda x, w=4, f="{:.1f}": " " * (w - 1) + "-" if x is None else f.format(x).rjust(w)
    for v, sj, w0, title in out:
        st, au = sj["stats"], sj.get("audio") or {}
        vs = "-" if not v else f"{v/1e6:.1f}M" if v >= 1e6 else f"{v/1e3:.0f}K"
        cam = None if st["cam_moves"] is None else 100 * st["cam_moves"]
        print(f"{vs:>7} {sj['seconds']:>4.0f} {st['shots']:>5} {g(st['avg_len'])} {g(st['median_len'])} {g(st['first_cut'], 5)}"
              f" {st['cuts_0_3']:>4} {g(cam, 4, '{:.0f}')} {st['flashes']:>5} {g(st['luma'], 4, '{:.0f}')} {g(st['contrast'], 5, '{:.0f}')}"
              f" {g(st['sat'], 4, '{:.0f}')} {g(st['warm'], 4, '{:.0f}')} {g(au.get('first_sound'))} {g(w0, 5)}  {str(title)[:60]}")
    med = lambda f: statistics.median(x for x in map(f, out) if x is not None) if any(f(r) is not None for r in out) else None
    print(f"{'median':>7} {med(lambda r: r[1]['seconds']):>4.0f} {med(lambda r: r[1]['stats']['shots']):>5.0f}"
          f" {g(med(lambda r: r[1]['stats']['avg_len']))} {g(med(lambda r: r[1]['stats']['median_len']))}"
          f" {g(med(lambda r: r[1]['stats']['first_cut']), 5)} {med(lambda r: r[1]['stats']['cuts_0_3']):>4.0f}"
          f" {g(med(lambda r: None if r[1]['stats']['cam_moves'] is None else 100 * r[1]['stats']['cam_moves']), 4, '{:.0f}')}"
          f" {med(lambda r: r[1]['stats']['flashes']):>5.0f} {g(med(lambda r: r[1]['stats']['luma']), 4, '{:.0f}')}"
          f" {g(med(lambda r: r[1]['stats']['contrast']), 5, '{:.0f}')} {g(med(lambda r: r[1]['stats']['sat']), 4, '{:.0f}')}"
          f" {g(med(lambda r: r[1]['stats']['warm']), 4, '{:.0f}')} {g(med(lambda r: (r[1].get('audio') or {}).get('first_sound')))}"
          f" {g(med(lambda r: r[2]), 5)}")


def main():
    rs = sorted(rows(), key=lambda r: -(r[0].get("view_count") or 0))
    print(f"[{RAW}]")
    if rs:
        show(f"short (<= {SHORT} s): our real comparables", [r for r in rs if r[0]["duration"] <= SHORT])
        show("long (2-3 min): study hooks + payoffs, not pacing", [r for r in rs if r[0]["duration"] > SHORT])
    picture()
    if "--ours" in sys.argv:
        ours = []
        for arg in sys.argv[sys.argv.index("--ours") + 1:]:
            path, sec = arg.rsplit(":", 1)
            m = metrics(json.loads(Path(path).read_text(encoding="utf-8")), float(sec))
            ours.append(({"view_count": 0, "duration": float(sec), "id": Path(path).stem}, m))
        show("OURS (voice.wav through the same Whisper)", ours)


if __name__ == "__main__":
    main()
