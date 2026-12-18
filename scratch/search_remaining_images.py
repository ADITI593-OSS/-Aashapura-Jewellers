import json
import os
import urllib.parse
import urllib.request

HEADERS = {"User-Agent": "AashapuraJewellersBot/1.0 (https://aashapura.local)"}


def fetch_json(url):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


def search_openverse(q, limit=12):
    try:
        url = "https://api.openverse.org/v1/images/?" + urllib.parse.urlencode(
            {"q": q, "category": "photograph", "page_size": limit}
        )
        data = fetch_json(url)
        out = []
        for r in data.get("results", []):
            out.append({
                "title": r.get("title", ""),
                "url": r.get("url", ""),
                "thumb": r.get("thumbnail", ""),
                "w": r.get("width"),
                "h": r.get("height"),
            })
        return out
    except Exception as e:
        return [{"err": str(e)}]


def search_commons(q, limit=10):
    try:
        params = {
            "action": "query",
            "generator": "search",
            "gsrsearch": f"{q} filetype:bitmap",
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
            mime = ii.get("mime", "")
            if mime in ("image/jpeg", "image/png", "image/webp"):
                out.append({
                    "title": p.get("title", ""),
                    "url": ii.get("thumburl") or ii.get("url"),
                })
        return out
    except Exception as e:
        return [{"err": str(e)}]


queries = {
    "bangles": ["gold bangle bracelet", "indian gold bangles"],
    "bridal": ["indian gold bridal necklace", "kundan gold necklace", "kasu mala gold"],
    "chains": ["gold chain necklace", "gold rope chain"],
    "coins": ["gold bullion bar 999", "gold coin bullion"],
    "earrings": ["gold drop earrings", "gold dangle earrings"],
    "mangalsutra": ["mangalsutra gold", "gold black beads necklace"],
    "mens_kada": ["mens gold bracelet bangle", "gold signet ring"],
    "necklaces": ["gold choker necklace", "rudraksha gold chain"],
    "pendant": ["gold pendant necklace", "ganesha gold pendant"],
}

results = {}
for cat, qs in queries.items():
    results[cat] = {"openverse": {}, "commons": {}}
    for q in qs:
        results[cat]["openverse"][q] = search_openverse(q, 8)
        results[cat]["commons"][q] = search_commons(q, 6)

with open("scratch/image_candidates.json", "w", encoding="utf-8") as f:
    json.dump(results, f, indent=2)

for cat, data in results.items():
    ov_count = sum(len(v) for v in data["openverse"].values())
    cm_count = sum(len(v) for v in data["commons"].values())
    print(f"{cat}: openverse={ov_count}, commons={cm_count}")
