import json
import time
import urllib.parse
import urllib.request

HEADERS = {"User-Agent": "AashapuraJewellersBot/1.0 (https://aashapura.local)"}


def fetch_json(url):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


def commons_category(cat, limit=15):
    try:
        params = {
            "action": "query",
            "generator": "categorymembers",
            "gcmtitle": f"Category:{cat}",
            "gcmtype": "file",
            "gcmlimit": limit,
            "prop": "imageinfo",
            "iiprop": "url|mime|size",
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
    except Exception as e:
        return [("ERR", str(e))]


def commons_search(q, limit=10):
    try:
        params = {
            "action": "query",
            "generator": "search",
            "gsrsearch": q,
            "gsrnamespace": 6,
            "gsrlimit": limit,
            "prop": "imageinfo",
            "iiprop": "url|mime|size",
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
    except Exception as e:
        return [("ERR", str(e))]


cats = [
    "Mangalsutra",
    "Gold_bars",
    "Gold_chains",
    "Gold_bangles",
    "Jewellery_of_India",
    "Gold_pendants",
    "Signet_rings",
]
searches = [
    "Mangalsutra",
    "gold bar bullion",
    "gold chain",
    "gold pendant",
    "rudraksha",
    "gold choker",
    "kasu mala",
    "gold drop earrings",
    "gold signet ring",
    "gold bracelet",
]

out = {"categories": {}, "searches": {}}
for c in cats:
    out["categories"][c] = commons_category(c, 10)
    print(f"Cat {c}: {len(out['categories'][c])}")
    time.sleep(0.3)

for s in searches:
    out["searches"][s] = commons_search(s, 8)
    print(f"Search '{s}': {len(out['searches'][s])}")
    time.sleep(0.3)

with open("scratch/commons_candidates.json", "w", encoding="utf-8") as f:
    json.dump(out, f, indent=2)
