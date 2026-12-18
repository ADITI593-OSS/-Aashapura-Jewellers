import json
import time
import urllib.parse
import urllib.request

HEADERS = {"User-Agent": "AashapuraJewellersCatalog/1.0"}


def search_openverse(q, limit=10):
    url = "https://api.openverse.org/v1/images/?" + urllib.parse.urlencode(
        {"q": q, "category": "photograph", "page_size": limit}
    )
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            return [
                {
                    "title": r.get("title", ""),
                    "url": r.get("url", ""),
                    "w": r.get("width"),
                    "h": r.get("height"),
                }
                for r in data.get("results", [])
            ]
    except Exception as e:
        return [{"err": str(e)}]


queries = [
    "gold earrings jewelry",
    "mangalsutra",
    "gold signet ring",
    "gold bracelet men",
    "gold bar bullion",
    "gold choker necklace",
    "rudraksha mala",
    "gold pendant",
    "indian gold necklace",
    "gold coin",
]

out = {}
for q in queries:
    out[q] = search_openverse(q, 8)
    print(f"{q}: {len(out[q])} results (first={out[q][0].get('err') or out[q][0].get('title', '')[:40]})")
    time.sleep(3.5)

with open("scratch/openverse_more.json", "w", encoding="utf-8") as f:
    json.dump(out, f, indent=2)
