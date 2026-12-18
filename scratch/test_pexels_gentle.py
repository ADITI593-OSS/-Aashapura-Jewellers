import urllib.request
import re
import time

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.5',
    'Referer': 'https://www.google.com/'
}

def get_pexels(query):
    url = f"https://www.pexels.com/search/{urllib.request.quote(query)}/"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req) as resp:
            html = resp.read().decode('utf-8', errors='ignore')
            matches = re.findall(r'https://images\.pexels\.com/photos/(\d+)/[a-zA-Z0-9_-]+\.jpeg', html)
            unique_ids = list(dict.fromkeys(matches))
            return [f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=800" for pid in unique_ids]
    except Exception as e:
        print(f"Error for '{query}':", e)
        return []

queries = ['gold ring jewelry', 'gold earrings jewelry', 'gold necklace jewelry', 'gold bangles', 'gold bullion coin', 'indian wedding jewelry']
all_photos = {}
for q in queries:
    res = get_pexels(q)
    all_photos[q] = res
    print(f"'{q}': {len(res)} photos found")
    if res:
        print("  e.g.:", res[0])
    time.sleep(2.5)

import json
with open('scratch/pexels_catalog.json', 'w') as f:
    json.dump(all_photos, f, indent=2)
