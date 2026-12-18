import os
import re

img_urls = set()
for root, dirs, files in os.walk('.'):
    if any(x in root for x in ['node_modules', '.git', '.system_generated', 'dist']):
        continue
    for f in files:
        if f.endswith(('.js', '.jsx', '.py', '.json', '.html')):
            path = os.path.join(root, f)
            try:
                with open(path, 'r', encoding='utf-8') as fp:
                    content = fp.read()
                    matches = re.findall(r'https://images\.(?:unsplash|pexels)\.com/[^\s\'\"\`]+', content)
                    for m in matches:
                        img_urls.add(m)
            except Exception:
                pass

print(f"Total image URLs found in project: {len(img_urls)}")
for u in sorted(img_urls):
    print(u)
