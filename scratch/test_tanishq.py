import urllib.request
import re

url = 'https://www.tanishq.co.in/shop/necklaces?lang=en_IN'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'})
try:
    with urllib.request.urlopen(req) as resp:
        html = resp.read().decode('utf-8', errors='ignore')
        print('Tanishq HTML length:', len(html))
        imgs = re.findall(r'https://[^\s\"\'\<\>]+\.(?:jpg|jpeg|png|webp)', html)
        print('Found images:', len(imgs))
        for img in list(dict.fromkeys(imgs))[:20]:
            print(' ', img)
except Exception as e:
    print('Error:', e)
