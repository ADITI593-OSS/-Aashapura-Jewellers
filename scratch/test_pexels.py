import urllib.request
import re

headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}

def get_pexels(query):
    url = f"https://www.pexels.com/search/{urllib.request.quote(query)}/"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req) as resp:
            html = resp.read().decode('utf-8', errors='ignore')
            # Look for srcset or data-src or images.pexels.com
            matches = re.findall(r'https://images\.pexels\.com/photos/(\d+)/[a-zA-Z0-9_-]+\.jpeg', html)
            unique_ids = list(dict.fromkeys(matches))
            return [f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=800" for pid in unique_ids]
    except Exception as e:
        print("Pexels error:", e)
        return []

for q in ['gold ring', 'gold earrings', 'gold necklace', 'gold bangles', 'gold coin bullion', 'indian bridal jewelry']:
    res = get_pexels(q)
    print(f"{q}: {len(res)} photos")
    if res:
        print("  Example:", res[0])
