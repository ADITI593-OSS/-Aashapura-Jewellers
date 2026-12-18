import os
import sys
import django

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BACKEND_DIR = os.path.join(BASE_DIR, "backend")
PUBLIC_PRODUCTS_DIR = os.path.join(BASE_DIR, "frontend", "public", "products")

sys.path.insert(0, BACKEND_DIR)
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "aashapura_backend.settings")
django.setup()

from products.models import Category, Product, ProductImage

PRODUCT_IMAGES = {
    1: "rajputana_bridal_choker.jpg",
    2: "devi_lakshmi_necklace.jpg",
    4: "mayura_gold_jhumkas.jpg",
    5: "aura_filigree_kada.jpg",
    7: "bahubali_mens_kada.jpg",
    9: "ganesha_coin_pendant.jpg",
    10: "royal_rope_chain.jpg",
    12: "navratna_rani_haar.jpg",
    14: "maharaja_signet_ring.jpg",
    15: "ghunghroo_anklets.jpg",
    17: "mayura_peacock_ring.jpg",
    18: "royal_filigree_band.jpg",
    19: "lakshmi_temple_ring.jpg",
    20: "navratna_gold_ring.jpg",
    21: "chandramukhi_chandbali.jpg",
    22: "swarna_kamal_studs.jpg",
    23: "ghunghroo_drop_earrings.jpg",
    24: "sui_dhaga_earrings.jpg",
    25: "chandra_haar_necklace.jpg",
    26: "swarna_gulbandh_choker.jpg",
    27: "rudraksha_moti_chain.jpg",
    28: "patla_gold_bangles.jpg",
    29: "gajraaj_antique_kada.jpg",
    30: "dailywear_sleek_bangles.jpg",
    31: "soubhagya_wati_mangalsutra.jpg",
    32: "mayur_tanmaniya_mangalsutra.jpg",
    33: "minimalist_gold_mangalsutra.jpg",
    34: "temple_long_mangalsutra.jpg",
    35: "ganesha_gold_coin.jpg",
    36: "mahalakshmi_gold_coin.jpg",
    37: "aashapura_bullion_coin.jpg",
    38: "om_bullion_coin.jpg",
    39: "pure_gold_ingot_bar.jpg",
    40: "padmavati_bridal_set.jpg",
    41: "kasu_mala_bridal_haram.jpg",
    42: "rajputi_aadh_choker.jpg",
}

CATEGORY_IMAGES = {
    "rings": "/products/mayura_peacock_ring.jpg",
    "earrings": "/products/mayura_gold_jhumkas.jpg",
    "necklaces": "/products/chandra_haar_necklace.jpg",
    "bangles": "/products/aura_filigree_kada.jpg",
    "mangalsutra": "/products/soubhagya_wati_mangalsutra.jpg",
    "coins": "/products/mahalakshmi_gold_coin.jpg",
    "bridal-jewellery": "/products/rajputana_bridal_choker.jpg",
    "mens-jewellery": "/products/maharaja_signet_ring.jpg",
    "chains": "/products/royal_rope_chain.jpg",
    "pendants": "/products/ganesha_coin_pendant.jpg",
    "bracelets": "/products/patla_gold_bangles.jpg",
}

# Validate all files exist and no duplicates are used
assert len(PRODUCT_IMAGES) == len(set(PRODUCT_IMAGES.values())), "Duplicate image filenames detected!"
for pid, fname in PRODUCT_IMAGES.items():
    fpath = os.path.join(PUBLIC_PRODUCTS_DIR, fname)
    assert os.path.isfile(fpath) and os.path.getsize(fpath) > 5000, f"Missing or empty image: {fpath}"

updated_products = 0
for pid, fname in PRODUCT_IMAGES.items():
    url = f"/products/{fname}"
    prod = Product.objects.get(id=pid)
    prod.primary_image = url
    prod.save(update_fields=["primary_image"])
    # Update existing gallery images for this product so gallery thumbnails match too
    ProductImage.objects.filter(product=prod).update(image_url=url)
    updated_products += 1

updated_cats = 0
for slug, url in CATEGORY_IMAGES.items():
    updated_cats += Category.objects.filter(slug=slug).update(image=url)

active_urls = list(
    Product.objects.filter(is_active=True).values_list("primary_image", flat=True)
)
print(f"Updated {updated_products} products and {updated_cats} categories.")
print(f"Active products: {len(active_urls)}, Unique image URLs: {len(set(active_urls))}")
assert len(active_urls) == len(set(active_urls)), "Some active products still share an image URL!"
