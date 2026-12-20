#!/usr/bin/env python3
"""Free YouTube premise check (no API key, no vidIQ credits): reads YouTube's own search page, lists Shorts + videos.
Usage: python3 engine/research/ytcheck.py "in this town piggy bank" "in this town <noun>" ...
Tested 20 Dec 2026: finds every same-premise hit the vidIQ search found for the piggy bank (F5: a web search finds none of them)."""
import json, re, sys, time, urllib.parse, subprocess
def search(q):
    url = "https://www.youtube.com/results?search_query=" + urllib.parse.quote_plus(q)
    m = None
    for attempt in range(3):  # YouTube sometimes serves a page without the data: retry
        html = subprocess.run(["curl","-s","--max-time","25","-H","Accept-Language: en-US",url],capture_output=True,text=True).stdout
        m = re.search(r"var ytInitialData = (\{.*?\});</script>", html)
        if m: break
        time.sleep(3)
    if not m:
        return [("ERROR", "YouTube sent no results page (3 tries): run this query again later; NOT a clean result", "", "", "")]
    data = json.loads(m.group(1))
    out = []
    def walk(o):
        if isinstance(o, dict):
            if "videoRenderer" in o:
                v = o["videoRenderer"]
                t = "".join(r["text"] for r in v.get("title",{}).get("runs",[]))
                views = v.get("viewCountText",{}).get("simpleText","")
                out.append(("video", t, views, v.get("ownerText",{}).get("runs",[{}])[0].get("text",""), v.get("publishedTimeText",{}).get("simpleText","")))
            elif "shortsLockupViewModel" in o:
                s = o["shortsLockupViewModel"]
                om = s.get("overlayMetadata",{})
                out.append(("short", om.get("primaryText",{}).get("content",""), om.get("secondaryText",{}).get("content",""), "", ""))
            for v in o.values(): walk(v)
        elif isinstance(o, list):
            for v in o: walk(v)
    walk(data)
    return out
for q in sys.argv[1:]:
    print("=== " + q)
    for k,t,v,c,p in search(q):
        print(f"  [{k}] {t} | {v} {('| '+c) if c else ''} {('| '+p) if p else ''}")
