import os
import urllib.request

os.makedirs("scratch/candidates3", exist_ok=True)
HEADERS = {"User-Agent": "AashapuraJewellersBot/1.0"}

urls = {
    "mangal_u3.jpg": "https://images.unsplash.com/photo-1750492272603-43888a3fee4d?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "mangal_u4.jpg": "https://images.unsplash.com/photo-1747933508304-cf26fea81bad?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "mangal_u5.jpg": "https://images.unsplash.com/photo-1651160670627-2896ddf7822f?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "coin_u1.jpg": "https://images.unsplash.com/photo-1589180176337-503fed4bcfe0?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "coin_u2.jpg": "https://images.unsplash.com/photo-1624365168785-c65be9114821?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "choker_u1.jpg": "https://images.unsplash.com/photo-1758995115785-d13726ac93f0?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "choker_u2.jpg": "https://images.unsplash.com/photo-1758995115682-1452a1a9e35b?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "choker_u3.jpg": "https://images.unsplash.com/photo-1600862754152-80a263dd564f?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "pendant_u2.jpg": "https://images.unsplash.com/photo-1758995115560-59c10d6cc28f?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "pendant_u3.jpg": "https://images.unsplash.com/photo-1781901736554-1830ea15021a?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "pendant_u4.jpg": "https://images.unsplash.com/photo-1770722272568-d4f3428576ee?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "earring_u1.jpg": "https://images.unsplash.com/photo-1705326453273-1c35d7dad309?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "earring_u2.jpg": "https://images.unsplash.com/photo-1634390618228-2fe329fc7546?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "earring_u3.jpg": "https://images.unsplash.com/photo-1705326454933-9685fc6888e1?fm=jpg&q=80&w=800&auto=format&fit=crop",
}

for fname, url in urls.items():
    dest = os.path.join("scratch/candidates3", fname)
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = resp.read()
            with open(dest, "wb") as f:
                f.write(data)
            print(f"OK {fname}: {len(data)} bytes")
    except Exception as e:
        print(f"FAIL {fname}: {e}")
