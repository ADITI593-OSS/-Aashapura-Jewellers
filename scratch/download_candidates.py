import os
import urllib.request

os.makedirs("scratch/candidates", exist_ok=True)
HEADERS = {"User-Agent": "AashapuraJewellersBot/1.0"}

candidates = {
    "bangle_raw1.jpg": "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA0L2JzMzE1LWltYWdlLmpwZw.jpg",
    "bangle_raw2.jpg": "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA0L2JzMzA1LWltYWdlLmpwZw.jpg",
    "bangle_raw3.jpg": "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA0L2JzMjExLWltYWdlLmpwZw.jpg",
    "bangle_flickr.jpg": "https://live.staticflickr.com/65535/51578201044_2ae726583a_b.jpg",
    "kada_creature.jpg": "https://live.staticflickr.com/65535/51569511006_5afd24374f_b.jpg",
    "kada_rams.jpg": "https://live.staticflickr.com/65535/54466812530_20fe328c6a_b.jpg",
    "bridal_kundan_bm.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/British_Museum_The_Islamic_world_Necklace_Kundan_India_21022019_7703.jpg/960px-British_Museum_The_Islamic_world_Necklace_Kundan_India_21022019_7703.jpg",
    "bridal_hansli.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Hansli_%28necklace%29%2C_India%2C_possibly_Bikaner%2C_Rajasthan%2C_Mughal_period%2C_18th_century%2C_gold%2C_diamonds%2C_pearls%2C_enamel_-_Royal_Ontario_Museum_-_DSC04553.JPG/960px-Hansli_%28necklace%29%2C_India%2C_possibly_Bikaner%2C_Rajasthan%2C_Mughal_period%2C_18th_century%2C_gold%2C_diamonds%2C_pearls%2C_enamel_-_Royal_Ontario_Museum_-_DSC04553.JPG",
    "bridal_khalili.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Khalili_Collection_Islamic_Art_jly_1261.3.jpg/960px-Khalili_Collection_Islamic_Art_jly_1261.3.jpg",
    "necklace_flickr1.jpg": "https://live.staticflickr.com/65535/51368826686_f0c1f1ef81_b.jpg",
    "necklace_flickr2.jpg": "https://live.staticflickr.com/65535/51368826371_0c15ae6be3_b.jpg",
    "coin_bullion_fl.jpg": "https://live.staticflickr.com/65535/51207199669_0cf562306f_b.jpg",
    "earring_commons1.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Silla_inspired_gilt_silver_earrings_naschenka_2026.jpg/960px-Silla_inspired_gilt_silver_earrings_naschenka_2026.jpg",
    "pendant_commons1.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/22k_gold_bee_granulation_pendant_by_Nelly_2018.jpg/960px-22k_gold_bee_granulation_pendant_by_Nelly_2018.jpg",
}

for fname, url in candidates.items():
    dest = os.path.join("scratch/candidates", fname)
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = resp.read()
            with open(dest, "wb") as f:
                f.write(data)
            print(f"OK {fname}: {len(data)} bytes")
    except Exception as e:
        print(f"FAIL {fname}: {e}")
