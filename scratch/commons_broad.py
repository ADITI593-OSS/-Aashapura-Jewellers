import json
import os
import urllib.parse
import urllib.request

os.makedirs("scratch/candidates", exist_ok=True)
HEADERS = {"User-Agent": "AashapuraJewellersBot/1.0 (https://aashapura.local)"}


def fetch_json(url):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


def commons_search(q, limit=8):
    params = {
        "action": "query",
        "generator": "search",
        "gsrsearch": q,
        "gsrnamespace": 6,
        "gsrlimit": limit,
        "prop": "imageinfo",
        "iiprop": "url|mime",
        "iiurlwidth": 800,
        "format": "json",
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    data = fetch_json(url)
    pages = data.get("query", {}).get("pages", {})
    out = []
    for pid, p in pages.items():
        ii = p.get("imageinfo", [{}])[0]
        if ii.get("mime") in ("image/jpeg", "image/png", "image/webp"):
            out.append((p.get("title"), ii.get("thumburl") or ii.get("url")))
    return out


for q in ["Gold bar", "Gold ingot", "Rudraksha", "Mangalsutra", "Bangle gold", "Necklace India gold", "Signet ring gold"]:
    res = commons_search(q, 5)
    print(f"=== {q} ({len(res)}) ===")
    for t, u in res:
        print(f"  {t[:55]} -> {u}")
