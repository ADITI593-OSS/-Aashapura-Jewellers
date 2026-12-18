import urllib.request
import urllib.parse
import re
import json

headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}

def search_ddg_unsplash(query):
    encoded = urllib.parse.quote(f'site:unsplash.com/photos {query}')
    url = f'https://html.duckduckgo.com/html/?q={encoded}'
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req) as resp:
            html = resp.read().decode('utf-8', errors='ignore')
            # Extract unsplash photo links: e.g. unsplash.com/photos/xyz or photo-123
            links = re.findall(r'unsplash\.com/photos/([a-zA-Z0-9_-]+)', html)
            return list(dict.fromkeys(links))
    except Exception as e:
        print("DDG error:", e)
        return []

queries = [
    'gold ring jewellery',
    'gold jhumka earrings',
    'gold necklace indian jewellery',
    'gold bangles kadas',
    'gold mangalsutra',
    'pure gold coin bullion bar'
]

for q in queries:
    res = search_ddg_unsplash(q)
    print(f"Results for '{q}': {len(res)}")
    for r in res[:5]:
        print(f"  https://unsplash.com/photos/{r}")
