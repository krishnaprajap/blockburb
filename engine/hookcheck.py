#!/usr/bin/env python3
"""hookcheck.py <episode> [--final]: the GO VIRAL first-seconds rules (CLAUDE.md) as numbers.
Prints one line per problem ("hook ...", "end ...", "captions ...") and a last line "N problems"; "note: ..." lines are info only.
  - voice from frame 0: first word starts < 0.15 s and work/voice48.wav is already loud in the first 0.2 s
  - the first sentence states the strange thing as a plain fact: not a question, not "If ..." (v1.04 / v1.02 flopped)
  - TOWN anchor rule (owner, 10 Dec 2026): TOWN episodes from ep06 open with "In this town," (episode.json "opener" sets one for any episode)
  - first sentence done by ~2 s (<= 2.2 s), no dead air (> 0.8 s silence in the first 3 s, > 1.5 s anywhere)
  - the HOOK TEST (owner, 10 Dec 2026; replaces the hookscore 65 floor: hookscore gave the 42 viral hits a median 39, none reached 65):
    from TOWN ep07 / EU v1.05 (episode.json "hooktest" overrides): no question in the first 5 s (41 of the 42 hits ask none), except a short "See that ___?" pointer at something on screen
    (owner, 11 Dec 2026: 28 of the 37 goopie.yt reels use one)
    and the voice runs 3.4+ words/s = 200-220 words in 55-59 s (the short viral hits speak 3.8; ours were 2.9).
    Older episodes (already in production) keep the hookscore 65 floor they were written to.
  - a sound hit in the first 0.5 s (work/sfx.wav; before the stems exist: the S(..., frame) calls in audio_vXXX.py)
  - ends on the last line: the voice is not cut off and the tail after it (end card) is <= 1.3 s
  - MUSIC SHORTS (episode.json "format": "music", owner 11 Dec 2026, TOWN-TEST 1: one spoken line, then a dance to a track): only the
    story rules are swapped (the 50-59.5 s story length, the 3.4 words/s pace, "end on the last line"); instead the music carries the
    video: it plays from the end of the first sentence with no silence > 0.8 s and runs to the last frame (tail <= 0.6 s, one beat).
    Every other rule above still applies (voice from frame 0, the first sentence by 2.2 s, the opener, the hook test's "?" rule, ...).
  - LONG FORMAT (episode.json "format": "long", owner 20 Dec 2026: TOWN's default after Ep24 = 78.5% stayed, 8.7K in 21 h; town/FORMAT-LONG.md):
    100-140 s (Ep24 2:07), 3.6+ words/s (Ep24 3.8 = 485 words). A song may play over 60 s (Ep24's numbers was not blocked), but the gate
    prints the reminder every time: upload Private first and read YouTube's copyright Checks (a claimed Short over 1 min is blocked).
    Every other rule above still applies (the first sentence by 2.2 s included).
  - LOOP FORMAT (episode.json "format": "loop", owner 20 Dec 2026, CHANNEL_ANALYSIS: the 17-26 s loops averaged 5.6K views, the 50-60 s stories 1.9K;
    town/FORMAT-LOOP.md): 15-30 s, a hard cut on the payoff (<= 0.6 s after the last word: v1.03's 1 s end card sat between the punchline and
    the replay), 2.8+ words/s when narrated (v1.03: 75 words in 25 s). "music": true = a music-led loop: the MUSIC SHORT rules instead of the pace
    + tail rules. Measured 20 Dec 2026: the hits' last frame does NOT match frame 0 (pixel diff 65 / 97), so no picture-match rule: the loop is the cut.
  - captions: work/captions.ass exists, starts at frame 0 and covers every spoken word
  - the owner's notes on the voice: checks.txt lines  nosay "<regex>"  # note
  - no call to action in the video: the voice or any text in story.js asking to subscribe / like / comment / follow ("cta ...")
The hook text at frame 0 (3-6 words), motion in the first 0.5 s and the end card on screen <= 1 s are measured by clipcheck.mjs.
--final (render gate): the SFX stem must exist."""
import json, os, re, subprocess, sys, wave
import numpy as np

ep = os.path.abspath(next((a for a in sys.argv[1:] if not a.startswith("--")), "."))
final = "--final" in sys.argv
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P, N = [], []
rd = lambda f: open(os.path.join(ep, f), encoding="utf-8").read() if os.path.exists(os.path.join(ep, f)) else None

def wav(f):
    p = os.path.join(ep, f)
    if not os.path.exists(p): return None, 0
    with wave.open(p) as w:
        sr, ch, n, sw = w.getframerate(), w.getnchannels(), w.getnframes(), w.getsampwidth()
        r = np.frombuffer(w.readframes(n), dtype=np.uint8)
        if sw == 3: r = r.reshape(-1, 3); x = ((r[:, 0].astype(np.int32) | (r[:, 1].astype(np.int32) << 8) | (r[:, 2].astype(np.int32) << 16)) << 8 >> 8).astype(np.float64)  # 24-bit PCM
        else: x = r.view({1: np.int8, 2: np.int16, 4: np.int32}[sw]).astype(np.float64)
    x = x.reshape(-1, ch).mean(1) / (2 ** (8 * sw - 1))
    return x, sr

db = lambda v: 20 * np.log10(max(v, 1e-9))
epj = json.loads(rd("episode.json") or "{}")
secs = epj.get("seconds") or (epj.get("frames", 0) / 30) or None
W = json.loads(rd("work/words.json") or "[]")
# 🔴 length (owner, 6 Dec 2026): under 60 s, the 6 songs are copyrighted (claimed Shorts over 1 min are blocked). style 2 episodes: 55-59.5 s, one story.
# An OWNER WAIVER for one episode (episode.json "waiver": {"by": "owner", "date", "note" = the owner's words, "maxlen", "first_by"}; TOWN ep24, 18 Dec 2026:
# "I want this exact style script. Skip all the rules for this one and break every rule" = a goopie-style 2:07 video) lifts only the numbers it names.
# Over 59.5 s the copyright guard gets STRICTER: none of the owner's 6 songs may be in the audio script at all.
WV = epj.get("waiver") if isinstance(epj.get("waiver"), dict) and epj["waiver"].get("by") == "owner" and epj["waiver"].get("note") else {}
LONG = epj.get("format") == "long"   # TOWN's long format (owner, 20 Dec 2026; see the top)
LOOP = epj.get("format") == "loop"   # the loop format (owner, 20 Dec 2026; see the top)
MAXLEN = 140.0 if LONG else 30.0 if LOOP else float(WV.get("maxlen", 59.5))
if secs and LOOP and not 15 <= secs <= 30: P.append(f"length {secs:.1f} s: a loop runs 15-30 s (town/FORMAT-LOOP.md; the hits: 17 s, 19 s, 26 s)")
elif secs and secs > MAXLEN: P.append(f"length {secs:.1f} s: max {MAXLEN:g} s (the songs are copyrighted; claimed Shorts over 1 min get blocked)")
if secs and secs > 59.5 and secs <= MAXLEN:
    _ok = str(WV.get("songs_ok") or "").strip() or ("the long format (owner, 20 Dec 2026)" if LONG else "")   # the owner's choice of a song over 60 s (Ep24, 19 Dec 2026)
    N.append(f"note: long format: {secs:.1f} s" if LONG else f"note: owner waiver ({WV.get('date', '?')}): {secs:.1f} s allowed" + ("" if _ok else ", no copyrighted song may play"))
    _aud = rd(epj.get("audio", "")) or ""
    _songs = [t for t in ("numbers", "fallen_down", "7_weeks_3_days", "hey_kids", "comfort_chain", "school_rooftop") if re.search(r"\b" + t + r"\b", _aud)]
    if not _aud: P.append(f"length {secs:.1f} s: the audio script {epj.get('audio')} is missing (over 59.5 s it must be checked for the copyrighted songs)")
    elif (_songs or re.search(r"\bbed\(|music\.py|engine/music", _aud)) and _ok: N.append(f"note: OWNER CHOSE a copyrighted song over 60 s ({', '.join(_songs) or 'bed()'}: \"{_ok}\"): YouTube blocks a claimed Short over 1 min worldwide: post.md says upload Private first and read the copyright Checks; tell the owner every time")
    elif _songs or re.search(r"\bbed\(|music\.py|engine/music", _aud): P.append(f"length {secs:.1f} s with the owner's copyrighted music ({', '.join(_songs) or 'bed()'}): over 59.5 s no song may play")
MUSIC = epj.get("format") == "music" or (LOOP and epj.get("music") is True)   # a music short (or a music-led loop) (see the top): the story-length rules don't apply, the music rule below does
_caps = rd("work/captions.ass") or ""   # 🔴 (Ep23, 17 Dec 2026: the PC's video check went RED on a caption 0.12 s past the end; the gate never looked)
_ends = [int(h) * 3600 + int(m) * 60 + float(x) for h, m, x in re.findall(r"^Dialogue: [^,]*,[^,]*,(\d+):(\d+):([\d.]+),", _caps, re.M)]
if secs and _ends and max(_ends) > secs + 0.05: P.append(f"captions run past the end ({max(_ends):.2f} s > {secs:.2f} s): clamp the last caption (fix_words.py / phrases.json duration) to the video length")
if secs and LONG and secs < 100: P.append(f"length {secs:.1f} s: the long format runs 100-140 s (owner, 20 Dec 2026; Ep24 2:07)")
if secs and epj.get("style", 1) >= 2 and secs < 50 and not MUSIC and not LONG and not LOOP: P.append(f"length {secs:.1f} s: style 2 episodes run 55-59.5 s (owner, 6 Dec 2026: one full story)")

if not W: P.append("hook no work/words.json (run voice.py on the voice first)")
else:
    if W[0]["s"] > 0.15: P.append(f"hook voice starts late: first word '{W[0]['w']}' at {W[0]['s']:.2f} s (must be frame 0, < 0.15 s)")
    end1 = next((w["e"] for w in W if re.search(r"[.!?…]+[\"')]*$", w["w"])), W[-1]["e"])
    if end1 > float(WV.get("first_by", 2.2)): P.append(f"hook first sentence ends at {end1:.2f} s (must be done by ~2 s)")
    elif end1 > 2.2: N.append(f"note: owner waiver ({WV.get('date', '?')}): first sentence ends at {end1:.2f} s")
    # v1.04 "You laughed?" (1.4K views) and v1.02 "If your Grandpa..." (21.7%) flopped; v1.01 / v1.03 opened with a plain fact (hq/MISTAKES.md F2)
    first = []
    for w in W:
        first.append(w["w"])
        if re.search(r"[.!?…]+[\"')]*$", w["w"]): break
    first = " ".join(first); kind = "question" if re.search(r"\?[\"')]*$", first) else "condition" if re.match(r"(?i)if\b", first) else None
    if kind: P.append(f'hook first sentence is a {kind}: "{first}": open with the strange thing as a plain fact a stranger gets with zero context')
    # 🔴 TOWN anchor rule (owner, 10 Dec 2026): every TOWN video opens with "In this town," (the series name = the brand; town/README.md).
    # Ep01-05 came before the rule. episode.json "opener" sets an opener for any episode (the selftest plants one).
    tm = re.search(r"[/\\]town[/\\]episodes[/\\]ep(\d+)", ep)
    opener = epj.get("opener") or ("In this town" if tm and int(tm.group(1)) >= 6 else None)
    if opener:
        norm = lambda t: re.findall(r"[a-z0-9']+", t.lower())
        want, said = norm(opener), norm(" ".join(w["w"] for w in W[:12]))
        if said[:len(want)] != want:
            P.append(f'hook opener: the voice must open with "{opener}," (TOWN anchor rule, owner 10 Dec 2026), it opens with "{" ".join(said[:len(want) + 2])}"')
    for a, b in zip(W, W[1:]):
        g = b["s"] - a["e"]
        # music format (owner-approved TOWN-TEST 3 design: lines 4+5 sit in the song's own gaps): after the first 3 s the SONG fills the gap; the music-silence rule below guards it
        if (a["e"] < 3 and g > 0.8) or (g > 1.5 and not (epj.get("format") == "music" and a["e"] >= 3)): P.append(f"hook dead air {g:.2f} s after '{a['w']}' at {a['e']:.2f} s")
    # 🔴 HOOK TEST (owner, 10 Dec 2026, hq/script-school/outliers.md "WHAT THE 42 HITS SAY"): the hits open with the rule + its consequence
    # as plain facts and ask no question in the first 5 s; they speak 3.8 words/s. hookscore rewarded "?" and riddles (median 39 for the hits).
    # From TOWN ep07 / EU v1.05 (episode.json "hooktest" overrides); episodes already in production keep the hookscore floor they were written to.
    em = re.search(r"[/\\]eu[/\\]episodes[/\\]v1\.(\d+)", ep)
    new = epj["hooktest"] if "hooktest" in epj else bool(LOOP or LONG or (tm and int(tm.group(1)) >= 7) or (em and int(em.group(1)) >= 5))
    hook = " ".join(w["w"] for w in W if w["s"] < 5.0)
    if new:
        # every "?" in the first 5 s is a problem, except a short "See that guy?" pointer (owner, 11 Dec 2026; the selftest plants both)
        for i, q in enumerate(W):
            if q["s"] >= 5.0: break
            if "?" not in q["w"]: continue
            j = i
            while j > 0 and not re.search(r"[.!?…]+[\"')]*$", W[j - 1]["w"]): j -= 1
            sent = [x["w"] for x in W[j:i + 1]]
            if re.match(r"(?i)[\"']?see\b", sent[0]) and len(sent) <= 6:
                N.append(f'note: pointer "{" ".join(sent)}" at {W[j]["s"]:.1f} s (a "See that ___?" pointer is allowed, owner 11 Dec 2026)'); continue
            P.append(f'hook question in the first 5 s ("{q["w"]}" at {q["s"]:.1f} s): 41 of the 42 viral hits ask none. State the rule + its consequence as plain facts (only a short "See that ___?" pointer is allowed)')
        if secs:
            wps = len(W) / secs
            if MUSIC: N.append(f"note: music short, {len(W)} words (no pace rule)")
            # episode.json "pace" = a per-episode minimum the owner OK'd in chat (FLAT-01, 16 Dec 2026: a slow love story); default 3.4
            elif wps < float(epj.get("pace", 3.6 if LONG else 2.8 if LOOP else 3.4)): P.append(f"pace {wps:.1f} words/s ({len(W)} words in {secs:.1f} s): " + ("write 430-500 words for 1:55-2:10 (Ep24: 485 words, 3.8 words/s)" if LONG else "write 50-90 words for 17-26 s (v1.03: 75 words in 25 s)" if LOOP else "write 200-220 words for 55-59 s (the short viral hits speak 3.8 words/s)"))
            else: N.append(f"note: pace {wps:.1f} words/s ({len(W)} words)")
    else:
        hs = os.path.join(root, ".claude/skills/yt-script/hookscore.py")
        if os.path.exists(hs):
            out = subprocess.run([sys.executable, hs, "--hook", hook], capture_output=True, text=True).stdout
            m = re.search(r"VERDICT\s+(\d+)\s+(\w+)", out)
            if m and int(m.group(1)) < 65: P.append(f"hook scores {m.group(1)} {m.group(2)} on hookscore.py (needs 65+): \"{hook}\"")
            elif m: N.append(f"note: hook {m.group(1)} {m.group(2)}: \"{hook}\"")
    if secs:
        if W[-1]["e"] > secs - 0.1: P.append(f"end voice cut off: last word ends at {W[-1]['e']:.2f} s, video is {secs:.2f} s")
        elif LOOP and not MUSIC and secs - W[-1]["e"] > 0.6: P.append(f"end {secs - W[-1]['e']:.2f} s after the last word: a loop hard-cuts on the payoff (0.6 s max, no end card; v1.03's 1 s card sat between the punchline and the replay)")
        elif not MUSIC and not LOOP and secs - W[-1]["e"] > 1.3: P.append(f"end {secs - W[-1]['e']:.2f} s after the last word (end card 1 s max: end on the twist)")

# music short: the track carries the video from the end of the first sentence to the last frame (no silent holes, no silent tail)
if MUSIC and secs and W:
    m, srm = wav("work/music.wav")
    if m is None: (P if final else N).append(("music " if final else "note: music not checked yet: ") + "no work/music.wav (the audio script makes it)")
    else:
        hop = srm // 20; k = len(m) // hop; e = 10 * np.log10((m[: k * hop].reshape(k, hop) ** 2).mean(1) + 1e-20)   # 50 ms blocks
        on = e > e.max() - 40; t0 = next((w["e"] for w in W if re.search(r"[.!?…]+[\"')]*$", w["w"])), W[-1]["e"])
        idx = np.where(on)[0]; last = (idx[-1] + 1) * 0.05 if len(idx) else 0.0
        if secs - last > 0.6: P.append(f"music stops {secs - last:.1f} s before the end (a music short ends on its last hit: <= 0.6 s of tail)")
        a, gap, run = int(t0 / 0.05) + 10, 0.0, 0   # from 0.5 s after the first sentence
        for i in range(a, min(k, int(last / 0.05))):   # holes before the last hit (the tail is the rule above)
            run = 0 if on[i] else run + 1; gap = max(gap, run * 0.05)
        if gap > 0.8: P.append(f"music silent for {gap:.1f} s after the first sentence (dead air: max 0.8 s)")

# the owner's notes on the voice (checks.txt: nosay "<regex>"  # note): a line the owner removed must never come back
for l in (rd("checks.txt") or "").splitlines():
    m = re.match(r'\s*nosay\s+"([^"]+)"\s*(?:#\s*(.*))?$', l)
    if m and W:
        hit = re.search(m.group(1), " ".join(w["w"] for w in W), re.I)
        if hit: P.append(f'NOTE the voice says "{hit.group(0)}" (owner note: {m.group(2) or "checks.txt"})')

# no call to action in the video (owner, 5 Dec 2026, hq/research-2026-12-05-shorts-algorithm.md): spammy CTAs cost YouTube's trust and
# rewarding likes/subs breaks its fake-engagement rules. The one question goes in the pinned comment, never in the video.
CTA = re.compile(r"\b(subscribe|like (?:and|&) (?:subscribe|share|comment)|(?:hit|smash|tap) (?:the|that) like(?: button)?|(?:drop|leave) (?:a|us a) like|"
                 r"like this video|comment (?:below|down|for|if)|follow (?:for more|for part|us for)|turn on (?:the |post )?notifications?|"
                 r"(?:hit|tap|click|smash) the (?:notification )?bell|link in (?:the |my )?bio|share this (?:video|short) with)\b", re.I)
if W and (hit := CTA.search(" ".join(w["w"] for w in W))):
    P.append(f'cta the voice says "{hit.group(0)}": no call to action in the video (the question goes in the pinned comment)')
for s in re.findall(r'"([^"\n]*)"|\'([^\'\n]*)\'|`([^`]*)`', rd("story.js") or ""):
    if (hit := CTA.search(t := "".join(s))):
        P.append(f'cta on-screen text "{t[:40]}" says "{hit.group(0)}": no call to action in the video'); break

v, sr = wav("work/voice48.wav")
if v is not None and len(v):
    a = db(np.sqrt(np.mean(v[: int(0.2 * sr)] ** 2))); pk = db(np.sqrt(np.mean(v[: int(min(len(v), 5 * sr))] ** 2)))
    if a < pk - 18: P.append(f"hook voice is quiet in the first 0.2 s ({a:.0f} dBFS vs {pk:.0f} dBFS average): voice must start at frame 0")
s, sr2 = wav("work/sfx.wav")
if s is not None and len(s):
    p0, pa = np.abs(s[: int(0.5 * sr2)]).max(initial=0), np.abs(s).max(initial=0)
    if pa == 0 or p0 < 0.25 * pa or db(p0) < -30: P.append(f"hook no sound hit in the first 0.5 s (peak {db(p0):.0f} dBFS, loudest SFX {db(pa):.0f} dBFS)")
else:
    au = next((f for f in sorted(os.listdir(ep)) if re.match(r"audio_v.*\.py$", f)), None)
    hits = [float(m) for m in re.findall(r"\bS\((?:[^()]|\([^()]*(?:\([^()]*\)[^()]*)*\))*?,\s*(\d+(?:\.\d+)?)\s*[,)]", rd(au) or "")] if au else []
    if hits and min(hits) < 15: N.append(f"note: sound hit planned at frame {min(hits):g} ({au}); stems not made yet")
    elif final or au: P.append(f"hook no sound hit in the first 0.5 s ({'no SFX before frame 15 in ' + au if au else 'no work/sfx.wav'})")
    else: N.append("note: sound hit not checked yet (no audio_vXXX.py / work/sfx.wav)")

ass = rd("work/captions.ass")
if W and not ass: P.append("captions missing: no work/captions.ass (voice.py makes it)")
elif W and ass:
    ts = lambda t: (lambda h, m, x: int(h) * 3600 + int(m) * 60 + float(x))(*t.strip().split(":"))
    ev = [(ts(l.split(",")[1]), ts(l.split(",")[2])) for l in ass.splitlines() if l.startswith("Dialogue:")]
    if not ev or min(e[0] for e in ev) > 0.1: P.append(f"captions start late ({min(e[0] for e in ev) if ev else '-'} s): must be on screen from frame 0")
    miss = [w["w"] for w in W if not any(a <= (w["s"] + w["e"]) / 2 <= b for a, b in ev)]
    if miss: P.append(f"captions {len(miss)} spoken words never captioned: {' '.join(miss[:8])}")

for n in N: print(n)
for p in P: print(p)
print(f"{len(P)} problems")
