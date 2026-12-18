import os
import urllib.request

os.makedirs("scratch/candidates2", exist_ok=True)
HEADERS = {"User-Agent": "AashapuraJewellersBot/1.0"}

urls = {
    "ingot_1.jpg": "https://images.unsplash.com/photo-1718752773168-a44aa1601ddd?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "ingot_2.jpg": "https://images.unsplash.com/photo-1610375461369-d613b564f4c4?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "signet_1.jpg": "https://images.unsplash.com/photo-1758362197676-228703a17e69?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "signet_2.jpg": "https://images.unsplash.com/photo-1638382874010-aa4e76fe267d?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "signet_3.jpg": "https://images.unsplash.com/photo-1708222169835-6329be77bee6?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "chain_1.jpg": "https://images.unsplash.com/photo-1625908733875-efa9c75c084d?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "chain_2.jpg": "https://images.unsplash.com/photo-1771734065116-61e16b353ded?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "chain_3.jpg": "https://images.unsplash.com/photo-1721807550979-6e662d370e92?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "bangle_u1.jpg": "https://images.unsplash.com/photo-1758995116383-f51775896add?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "bangle_u2.jpg": "https://images.unsplash.com/photo-1690175867343-2af70ea57537?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "bangle_u3.jpg": "https://images.unsplash.com/photo-1679156272446-30738eb5c4e7?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "mangal_u1.jpg": "https://images.unsplash.com/photo-1787520542687-e2647225dc8f?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "mangal_u2.jpg": "https://images.unsplash.com/photo-1758995115518-26f90aa61b97?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "pendant_u1.jpg": "https://images.unsplash.com/photo-1569397288884-4d43d6738fbd?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "rudraksha_u1.jpg": "https://images.unsplash.com/photo-1650809652935-2e5002ba40bf?fm=jpg&q=80&w=800&auto=format&fit=crop",
    "mangal_wm1.jpg": "https://upload.wikimedia.org/wikipedia/commons/7/71/Indian_Mangalsutra.jpg",
    "mangal_wm2.png": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Mangalsutra.png/960px-Mangalsutra.png",
}

for fname, url in urls.items():
    dest = os.path.join("scratch/candidates2", fname)
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = resp.read()
            with open(dest, "wb") as f:
                f.write(data)
            print(f"OK {fname}: {len(data)} bytes")
    except Exception as e:
        print(f"FAIL {fname}: {e}")
