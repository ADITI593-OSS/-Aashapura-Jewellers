import json
import urllib.parse
import urllib.request

HEADERS = {"User-Agent": "AashapuraJewellersCatalog/1.0"}


def fetch_json(url):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


def search_openverse(q, limit=10):
    try:
        url = (
            "https://api.openverse.org/v1/images/?"
            + urllib.parse.urlencode({"q": q, "page_size": limit})
        )
        data = fetch_json(url)
        return [
            (r.get("title", ""), r.get("url", ""), r.get("thumbnail", ""))
            for r in data.get("results", [])
        ]
    except Exception as e:
        return [("ERR", str(e), "")]


def search_vam(q, limit=10):
    try:
        url = (
            "https://api.vam.ac.uk/v2/objects/search?"
            + urllib.parse.urlencode(
                {"q": q, "images_exist": 1, "page_size": limit}
            )
        )
        data = fetch_json(url)
        out = []
        for rec in data.get("records", []):
            img_id = rec.get("_primaryImageId")
            if img_id:
                img_url = f"https://framemark.vam.ac.uk/collections/{img_id}/full/800,/0/default.jpg"
                out.append((rec.get("_primaryTitle") or rec.get("objectType", ""), img_url))
        return out
    except Exception as e:
        return [("ERR", str(e))]


def search_met(q, limit=10):
    try:
        url = (
            "https://collectionapi.metmuseum.org/public/collection/v1/search?"
            + urllib.parse.urlencode({"q": q, "hasImages": "true"})
        )
        data = fetch_json(url)
        ids = (data.get("objectIDs") or [])[:limit]
        out = []
        for oid in ids:
            obj = fetch_json(
                f"https://collectionapi.metmuseum.org/public/collection/v1/objects/{oid}"
            )
            img = obj.get("primaryImageSmall") or obj.get("primaryImage")
            if img:
                out.append((obj.get("title", ""), img))
        return out
    except Exception as e:
        return [("ERR", str(e))]


print("=== Openverse: gold bangles ===")
for x in search_openverse("gold bangles indian", 5):
    print(" ", x)

print("=== V&A: indian gold jewelry ===")
for x in search_vam("gold bangle bracelet necklace indian", 6):
    print(" ", x)

print("=== Met: gold jewelry ===")
for x in search_met("indian gold necklace", 5):
    print(" ", x)
