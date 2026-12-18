import os
import sys
import django
from decimal import Decimal
from datetime import timedelta
from django.utils import timezone

# Setup Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'aashapura_backend.settings')
django.setup()

from users.models import User, Address
from gold_rates.models import GoldRate, GoldRateHistory
from currency.models import Currency
from products.models import Category, Collection, Product, ProductImage
from coupons.models import Coupon
from reviews.models import Review

def run_seed():
    print("[*] Starting Aashapura Jewellers Database Seeder...")

    # 1. Users
    admin_user, _ = User.objects.get_or_create(
        email='admin@aashapura.com',
        defaults={
            'username': 'admin',
            'first_name': 'Aashapura',
            'last_name': 'Admin',
            'role': 'ADMIN',
            'is_staff': True,
            'is_superuser': True,
            'phone': '+91 98765 43210',
            'city': 'Mumbai'
        }
    )
    admin_user.set_password('Admin@123')
    admin_user.role = 'ADMIN'
    admin_user.is_staff = True
    admin_user.is_superuser = True
    admin_user.save()
    print("[+] Created/Updated Admin User: admin@aashapura.com / Admin@123")

    customer_user, _ = User.objects.get_or_create(
        email='priya.sharma@example.com',
        defaults={
            'username': 'priyasharma',
            'first_name': 'Priya',
            'last_name': 'Sharma',
            'role': 'CUSTOMER',
            'phone': '+91 98200 12345',
            'city': 'Mumbai'
        }
    )
    customer_user.set_password('Customer@123')
    customer_user.save()

    Address.objects.get_or_create(
        user=customer_user,
        full_name='Priya Sharma',
        defaults={
            'phone': '+91 98200 12345',
            'house_flat': 'Flat 402, Sea Green Heights',
            'street': 'Worli Sea Face Road',
            'landmark': 'Opposite Coast Guard HQ',
            'city': 'Mumbai',
            'state': 'Maharashtra',
            'country': 'India',
            'pin_code': '400018',
            'is_default': True
        }
    )
    print("[+] Created Customer: priya.sharma@example.com / Customer@123")

    # 2. Currencies
    currencies_data = [
        ('INR', 'Indian Rupee', '₹', Decimal('1.000000')),
        ('USD', 'US Dollar', '$', Decimal('0.011900')),
        ('EUR', 'Euro', '€', Decimal('0.010900')),
        ('GBP', 'British Pound', '£', Decimal('0.009350')),
        ('AED', 'UAE Dirham', 'د.إ', Decimal('0.043700')),
        ('AUD', 'Australian Dollar', 'A$', Decimal('0.018100')),
        ('CAD', 'Canadian Dollar', 'C$', Decimal('0.016300')),
        ('JPY', 'Japanese Yen', '¥', Decimal('1.820000')),
    ]
    for code, name, sym, rate in currencies_data:
        Currency.objects.update_or_create(
            code=code,
            defaults={'name': name, 'symbol': sym, 'rate_against_inr': rate, 'is_active': True}
        )
    print(f"[+] Seeded {len(currencies_data)} world currencies")

    # 3. Gold Rates & History
    rates_data = [
        ('24K', Decimal('7250.00'), Decimal('7210.00')),
        ('22K', Decimal('6650.00'), Decimal('6610.00')),
        ('18K', Decimal('5440.00'), Decimal('5410.00')),
        ('14K', Decimal('4230.00'), Decimal('4200.00')),
    ]
    for purity, current_rate, prev_rate in rates_data:
        diff = current_rate - prev_rate
        pct = round((diff / prev_rate) * Decimal('100.00'), 2)
        gr, _ = GoldRate.objects.update_or_create(
            purity=purity,
            defaults={
                'rate_per_gram': current_rate,
                'previous_rate': prev_rate,
                'change_amount': diff,
                'change_percentage': pct,
                'is_active': True
            }
        )

    # Seed 7 days of historical rates for charts
    base_date = timezone.now() - timedelta(days=7)
    histories = [
        ('24K', [7120, 7150, 7140, 7180, 7200, 7210, 7250]),
        ('22K', [6520, 6550, 6540, 6580, 6600, 6610, 6650]),
        ('18K', [5330, 5360, 5350, 5380, 5400, 5410, 5440]),
    ]
    GoldRateHistory.objects.all().delete()
    for purity, vals in histories:
        for idx, val in enumerate(vals):
            rec_time = base_date + timedelta(days=idx, hours=10)
            GoldRateHistory.objects.create(
                purity=purity,
                rate_per_gram=Decimal(str(val)),
                recorded_at=rec_time
            )
    print("[+] Seeded Live Gold Rates (24K, 22K, 18K) & historical records")

    # 4. Categories
    categories = [
        ('Bridal Jewellery', 'bridal-jewellery', 'Grand wedding and bridal ceremonial heirlooms in pure gold.', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80', 'Crown'),
        ('Necklaces', 'necklaces', 'Royal chokers, temple necklaces, and everyday gold chains.', 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80', 'Gem'),
        ('Rings', 'rings', 'Hallmarked gold bands, solitaires, cocktail, and diamond rings.', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80', 'CircleDot'),
        ('Earrings', 'earrings', 'Traditional jhumkas, drop earrings, chandbalis, and diamond studs.', 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80', 'Sparkles'),
        ('Bangles', 'bangles', 'Intricate filigree kadas, temple bangles, and sleek modern churis.', 'https://images.unsplash.com/photo-1611591475870-077553f191b7?auto=format&fit=crop&w=600&q=80', 'Disc'),
        ('Mangalsutra', 'mangalsutra', 'Sacred auspicious 22K gold and black-bead handcrafted pendants.', 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80', 'Heart'),
        ('Bracelets', 'bracelets', 'Artisanal flexible gold links, charm bracelets, and diamond cuffs.', 'https://images.unsplash.com/photo-1611591475870-077553f191b7?auto=format&fit=crop&w=600&q=80', 'Watch'),
        ('Chains', 'chains', 'Pure 22K rope chains, Figaro, box chains, and traditional cords.', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80', 'Link'),
        ('Pendants', 'pendants', 'Devotional temple deities, floral motifs, and diamond solitaires.', 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=600&q=80', 'Shield'),
        ("Men's Jewellery", 'mens-jewellery', 'Heavy gold kadas, lion crest rings, and masculine rope chains.', 'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?auto=format&fit=crop&w=600&q=80', 'User'),
        ('Diamond Jewellery', 'diamond-jewellery', 'Certified natural IGI diamonds set in 18K hallmarked gold.', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80', 'Diamond'),
    ]

    cat_map = {}
    for name, slug, desc, img, icon in categories:
        cat_obj, _ = Category.objects.update_or_create(
            slug=slug,
            defaults={'name': name, 'description': desc, 'image': img, 'icon': icon}
        )
        cat_map[slug] = cat_obj
    print(f"[+] Seeded {len(categories)} categories")

    # 5. Collections
    col_royal, _ = Collection.objects.update_or_create(
        slug='royal-heritage',
        defaults={'name': 'Royal Heritage Collection', 'description': 'Antique handcrafted heirloom gold inspired by Rajasthani and Gujarati royalty.'}
    )
    col_bridal, _ = Collection.objects.update_or_create(
        slug='bridal-bliss',
        defaults={'name': 'Bridal Bliss 2026', 'description': 'The ultimate bridal wedding trousseau ornaments.'}
    )
    col_festive, _ = Collection.objects.update_or_create(
        slug='festive-utsav',
        defaults={'name': 'Diwali Utsav Gold', 'description': 'Auspicious festive ornaments crafted for prosperity and timeless beauty.'}
    )
    col_minimal, _ = Collection.objects.update_or_create(
        slug='modern-minimal',
        defaults={'name': 'Everyday Luxury & Minimalist', 'description': 'Lightweight modern gold jewellery for office and day-to-day elegance.'}
    )

    # 6. Products Catalog (16+ luxury items with accurate real weights, purities, making charges)
    products_seed = [
        {
            'name': 'Rajputana Royal Kundan & 22K Gold Bridal Choker',
            'sku': 'AJ-BRD-001',
            'slug': 'rajputana-royal-kundan-gold-bridal-choker',
            'category': cat_map['bridal-jewellery'],
            'collection': col_bridal,
            'description': 'An opulent 22K hallmarked choker necklace adorned with uncut polki, handcrafted meenakari work on reverse, and emerald drop beads. Perfect centerpiece for royal Indian weddings.',
            'gold_purity': '22K',
            'gold_weight': Decimal('48.500'),
            'wastage_percentage': Decimal('3.50'),
            'making_charges': Decimal('14500.00'),
            'gst_percentage': Decimal('3.00'),
            'is_diamond': False,
            'gender': 'Women',
            'occasion': 'Bridal',
            'style': 'Royal Heritage',
            'primary_image': 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80',
            'stock_quantity': 3,
            'is_featured': True,
            'is_trending': True,
            'is_new_arrival': True,
        },
        {
            'name': 'Devi Lakshmi Temple Antique 22K Gold Necklace Set',
            'sku': 'AJ-NCK-002',
            'slug': 'devi-lakshmi-temple-antique-gold-necklace-set',
            'category': cat_map['necklaces'],
            'collection': col_royal,
            'description': 'Traditional temple craftsmanship depicting Goddess Lakshmi seated on a lotus flanked by divine peacocks. Comes with matching jhumka earrings in authentic antique matte gold finish.',
            'gold_purity': '22K',
            'gold_weight': Decimal('36.200'),
            'wastage_percentage': Decimal('3.80'),
            'making_charges': Decimal('11200.00'),
            'gst_percentage': Decimal('3.00'),
            'is_diamond': False,
            'gender': 'Women',
            'occasion': 'Wedding',
            'style': 'Temple',
            'primary_image': 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
            'stock_quantity': 4,
            'is_featured': True,
            'is_trending': False,
            'is_new_arrival': False,
        },
        {
            'name': 'Eternal Bloom Solitaire Diamond & 18K Gold Ring',
            'sku': 'AJ-RNG-003',
            'slug': 'eternal-bloom-solitaire-diamond-gold-ring',
            'category': cat_map['rings'],
            'collection': col_minimal,
            'description': 'A breathtaking 0.50 Carat Round Brilliant Cut diamond of VVS1 clarity and E-F color set in a graceful 18K yellow gold prong band with micro-pave diamond halo.',
            'gold_purity': '18K',
            'gold_weight': Decimal('4.800'),
            'wastage_percentage': Decimal('3.00'),
            'making_charges': Decimal('3800.00'),
            'gst_percentage': Decimal('3.00'),
            'is_diamond': True,
            'diamond_weight_carat': Decimal('0.50'),
            'diamond_count': 17,
            'diamond_cut': 'Round Brilliant',
            'diamond_color': 'E-F',
            'diamond_clarity': 'VVS1',
            'diamond_price': Decimal('35000.00'),
            'diamond_certificate': 'IGI Certified - IGI9876251',
            'gender': 'Women',
            'occasion': 'Engagement',
            'style': 'Modern',
            'primary_image': 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
            'stock_quantity': 8,
            'is_featured': True,
            'is_trending': True,
            'is_new_arrival': True,
        },
        {
            'name': 'Mayura Heritage 22K Gold Handcrafted Jhumkas',
            'sku': 'AJ-EAR-004',
            'slug': 'mayura-heritage-22k-gold-handcrafted-jhumkas',
            'category': cat_map['earrings'],
            'collection': col_festive,
            'description': 'Exquisite dome-shaped jhumkas suspended with dancing gold pearls and handcrafted peacock stud tops. Hallmarked 916 gold with screw back closure.',
            'gold_purity': '22K',
            'gold_weight': Decimal('14.500'),
            'wastage_percentage': Decimal('3.50'),
            'making_charges': Decimal('4500.00'),
            'gst_percentage': Decimal('3.00'),
            'is_diamond': False,
            'gender': 'Women',
            'occasion': 'Festive',
            'style': 'Traditional',
            'primary_image': 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
            'stock_quantity': 6,
            'is_featured': True,
            'is_trending': True,
            'is_new_arrival': False,
        },
        {
            'name': 'Aura Royal Filigree 22K Gold Kada (Pair)',
            'sku': 'AJ-BNG-005',
            'slug': 'aura-royal-filigree-22k-gold-kada-pair',
            'category': cat_map['bangles'],
            'collection': col_royal,
            'description': 'A magnificent pair of 22K openable screw kadas featuring fine floral jaali filigree work and polished scalloped edges. Heavy yet comfortable for festive celebrations.',
            'gold_purity': '22K',
            'gold_weight': Decimal('32.000'),
            'wastage_percentage': Decimal('3.60'),
            'making_charges': Decimal('9800.00'),
            'gst_percentage': Decimal('3.00'),
            'is_diamond': False,
            'gender': 'Women',
            'occasion': 'Wedding',
            'style': 'Traditional',
            'primary_image': 'https://images.unsplash.com/photo-1611591475870-077553f191b7?auto=format&fit=crop&w=800&q=80',
            'stock_quantity': 2, # Low stock alert test
            'is_featured': True,
            'is_trending': False,
            'is_new_arrival': False,
        },
        {
            'name': 'Pavitra Vows 22K Gold Diamond Mangalsutra',
            'sku': 'AJ-MNG-006',
            'slug': 'pavitra-vows-22k-gold-diamond-mangalsutra',
            'category': cat_map['mangalsutra'],
            'collection': col_bridal,
            'description': 'A sacred union symbol blending modern aesthetics with sacred black onyx beads and a sparkling diamond floral infinity centerpiece in 22K hallmark gold.',
            'gold_purity': '22K',
            'gold_weight': Decimal('11.200'),
            'wastage_percentage': Decimal('3.20'),
            'making_charges': Decimal('3500.00'),
            'gst_percentage': Decimal('3.00'),
            'is_diamond': True,
            'diamond_weight_carat': Decimal('0.30'),
            'diamond_count': 12,
            'diamond_cut': 'Round',
            'diamond_color': 'G-H',
            'diamond_clarity': 'VS1',
            'diamond_price': Decimal('19500.00'),
            'diamond_certificate': 'SGL Certified - SGL44891',
            'gender': 'Women',
            'occasion': 'Wedding',
            'style': 'Modern',
            'primary_image': 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
            'stock_quantity': 5,
            'is_featured': False,
            'is_trending': True,
            'is_new_arrival': True,
        },
        {
            'name': 'Bahubali Heavy Royal Men\'s 22K Gold Kada',
            'sku': 'AJ-MEN-007',
            'slug': 'bahubali-heavy-royal-mens-gold-kada',
            'category': cat_map['mens-jewellery'],
            'collection': col_royal,
            'description': 'A robust solid 22K hallmarked Punjabi style Kada with embossed lion head insignias and mirror-polished rim. Masculine, commanding, and pure investment gold.',
            'gold_purity': '22K',
            'gold_weight': Decimal('42.000'),
            'wastage_percentage': Decimal('3.00'),
            'making_charges': Decimal('11000.00'),
            'gst_percentage': Decimal('3.00'),
            'is_diamond': False,
            'gender': 'Men',
            'occasion': 'Daily Wear',
            'style': 'Royal Heritage',
            'primary_image': 'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?auto=format&fit=crop&w=800&q=80',
            'stock_quantity': 4,
            'is_featured': True,
            'is_trending': True,
            'is_new_arrival': False,
        },
        {
            'name': 'Gleam Tennis 18K Gold Natural Diamond Bracelet',
            'sku': 'AJ-BRC-008',
            'slug': 'gleam-tennis-18k-gold-natural-diamond-bracelet',
            'category': cat_map['diamond-jewellery'],
            'collection': col_minimal,
            'description': 'A classic continuous row of 48 brilliant cut natural diamonds prong-set in flexible 18K yellow gold links with double safety clasp. Unmatched luxury statement.',
            'gold_purity': '18K',
            'gold_weight': Decimal('12.500'),
            'wastage_percentage': Decimal('3.00'),
            'making_charges': Decimal('6500.00'),
            'gst_percentage': Decimal('3.00'),
            'is_diamond': True,
            'diamond_weight_carat': Decimal('2.00'),
            'diamond_count': 48,
            'diamond_cut': 'Round Brilliant',
            'diamond_color': 'F-G',
            'diamond_clarity': 'VVS2',
            'diamond_price': Decimal('120000.00'),
            'diamond_certificate': 'IGI Certified - IGI109281',
            'gender': 'Women',
            'occasion': 'Party',
            'style': 'Minimalist',
            'primary_image': 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
            'stock_quantity': 3,
            'is_featured': True,
            'is_trending': True,
            'is_new_arrival': True,
        },
        {
            'name': 'Shri Ganesha Divine 24K Pure Gold Coin Pendant',
            'sku': 'AJ-PND-009',
            'slug': 'shri-ganesha-divine-24k-gold-coin-pendant',
            'category': cat_map['pendants'],
            'collection': col_festive,
            'description': 'Auspicous 24K (99.9% pure) gold coin pendant featuring embossed Lord Ganesha seated on a lotus with 22K decorative border loop. Ideal for Dhanteras and Diwali gifting.',
            'gold_purity': '24K',
            'gold_weight': Decimal('8.000'),
            'wastage_percentage': Decimal('2.00'),
            'making_charges': Decimal('1800.00'),
            'gst_percentage': Decimal('3.00'),
            'is_diamond': False,
            'gender': 'Unisex',
            'occasion': 'Festive',
            'style': 'Temple',
            'primary_image': 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=800&q=80',
            'stock_quantity': 15,
            'is_featured': False,
            'is_trending': True,
            'is_new_arrival': True,
        },
        {
            'name': 'Royal Rope 22K Solid Gold Chain (22 Inch)',
            'sku': 'AJ-CHN-010',
            'slug': 'royal-rope-22k-solid-gold-chain-22-inch',
            'category': cat_map['chains'],
            'collection': col_minimal,
            'description': 'Precision spiral-cut rope chain crafted in pure 22K hallmarked yellow gold. Smooth comfortable wear with reinforced lobster claw safety clasp.',
            'gold_purity': '22K',
            'gold_weight': Decimal('16.800'),
            'wastage_percentage': Decimal('3.20'),
            'making_charges': Decimal('4200.00'),
            'gst_percentage': Decimal('3.00'),
            'is_diamond': False,
            'gender': 'Unisex',
            'occasion': 'Daily Wear',
            'style': 'Classic',
            'primary_image': 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80',
            'stock_quantity': 7,
            'is_featured': False,
            'is_trending': False,
            'is_new_arrival': False,
        },
        {
            'name': 'Padma Floral Diamond Stud Earrings',
            'sku': 'AJ-EAR-011',
            'slug': 'padma-floral-diamond-stud-earrings',
            'category': cat_map['earrings'],
            'collection': col_minimal,
            'description': 'Subtle daily wear floral studs featuring 14 sparkling round brilliant cut diamonds set in 18K yellow gold flower petals with secure screw backs.',
            'gold_purity': '18K',
            'gold_weight': Decimal('3.200'),
            'wastage_percentage': Decimal('3.00'),
            'making_charges': Decimal('2200.00'),
            'gst_percentage': Decimal('3.00'),
            'is_diamond': True,
            'diamond_weight_carat': Decimal('0.28'),
            'diamond_count': 14,
            'diamond_cut': 'Round',
            'diamond_color': 'G-H',
            'diamond_clarity': 'SI1',
            'diamond_price': Decimal('18000.00'),
            'diamond_certificate': 'IGI Certified - IGI772019',
            'gender': 'Women',
            'occasion': 'Daily Wear',
            'style': 'Floral',
            'primary_image': 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
            'stock_quantity': 10,
            'is_featured': False,
            'is_trending': True,
            'is_new_arrival': True,
        },
        {
            'name': 'Navratna Royal Heritage Rani Haar Set',
            'sku': 'AJ-BRD-012',
            'slug': 'navratna-royal-heritage-rani-haar-set',
            'category': cat_map['bridal-jewellery'],
            'collection': col_royal,
            'description': 'A grand 3-tier long Rani Haar featuring nine sacred planetary gemstones (Navratna) encrusted in 22K antique gold medallion pendants with matching statement earrings.',
            'gold_purity': '22K',
            'gold_weight': Decimal('54.000'),
            'wastage_percentage': Decimal('4.00'),
            'making_charges': Decimal('18500.00'),
            'gst_percentage': Decimal('3.00'),
            'is_diamond': False,
            'gender': 'Women',
            'occasion': 'Bridal',
            'style': 'Royal Heritage',
            'primary_image': 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
            'stock_quantity': 2,
            'is_featured': True,
            'is_trending': True,
            'is_new_arrival': False,
        },
        {
            'name': 'Solitaire Glow Diamond Nose Pin in 18K Gold',
            'sku': 'AJ-NOS-013',
            'slug': 'solitaire-glow-diamond-nose-pin-18k-gold',
            'category': cat_map['rings'], # accessory
            'collection': col_minimal,
            'description': 'A radiant 0.08 Carat round natural diamond set in a minimalist 18K gold prong setting with secure screw/wire post.',
            'gold_purity': '18K',
            'gold_weight': Decimal('0.650'),
            'wastage_percentage': Decimal('2.00'),
            'making_charges': Decimal('950.00'),
            'gst_percentage': Decimal('3.00'),
            'is_diamond': True,
            'diamond_weight_carat': Decimal('0.08'),
            'diamond_count': 1,
            'diamond_cut': 'Round',
            'diamond_color': 'F-G',
            'diamond_clarity': 'VVS',
            'diamond_price': Decimal('5500.00'),
            'diamond_certificate': 'SGL Certified',
            'gender': 'Women',
            'occasion': 'Daily Wear',
            'style': 'Minimalist',
            'primary_image': 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
            'stock_quantity': 20,
            'is_featured': False,
            'is_trending': False,
            'is_new_arrival': True,
        },
        {
            'name': 'Maharaja Crest 22K Gold Signet Ring for Men',
            'sku': 'AJ-MEN-014',
            'slug': 'maharaja-crest-22k-gold-signet-ring-men',
            'category': cat_map['mens-jewellery'],
            'collection': col_royal,
            'description': 'Substantial gentleman\'s signet ring with engraved royal sunburst crest and dual satin-brushed and high-polish gold facets in pure 22K gold.',
            'gold_purity': '22K',
            'gold_weight': Decimal('10.500'),
            'wastage_percentage': Decimal('3.20'),
            'making_charges': Decimal('3200.00'),
            'gst_percentage': Decimal('3.00'),
            'is_diamond': False,
            'gender': 'Men',
            'occasion': 'Daily Wear',
            'style': 'Royal Heritage',
            'primary_image': 'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?auto=format&fit=crop&w=800&q=80',
            'stock_quantity': 5,
            'is_featured': False,
            'is_trending': False,
            'is_new_arrival': False,
        },
        {
            'name': 'Ghunghroo Heritage 22K Gold Anklets (Payal Pair)',
            'sku': 'AJ-ANK-015',
            'slug': 'ghunghroo-heritage-22k-gold-anklets-pair',
            'category': cat_map['bangles'], # Anklet
            'collection': col_festive,
            'description': 'Melodious 22K hallmark gold payal pair decorated with dangling miniature sound bells and floral chain links. A traditional treasure for brides and festival dances.',
            'gold_purity': '22K',
            'gold_weight': Decimal('24.000'),
            'wastage_percentage': Decimal('3.50'),
            'making_charges': Decimal('6800.00'),
            'gst_percentage': Decimal('3.00'),
            'is_diamond': False,
            'gender': 'Women',
            'occasion': 'Wedding',
            'style': 'Traditional',
            'primary_image': 'https://images.unsplash.com/photo-1611591475870-077553f191b7?auto=format&fit=crop&w=800&q=80',
            'stock_quantity': 3,
            'is_featured': False,
            'is_trending': True,
            'is_new_arrival': False,
        },
        {
            'name': 'Starlight Solitaire 18K Gold Diamond Pendant & Chain',
            'sku': 'AJ-PND-016',
            'slug': 'starlight-solitaire-18k-gold-diamond-pendant-chain',
            'category': cat_map['diamond-jewellery'],
            'collection': col_minimal,
            'description': 'A sparkling 0.40 Carat solitaire diamond suspended gracefully within an 18K gold teardrop cage with complimentary 18-inch gold box chain.',
            'gold_purity': '18K',
            'gold_weight': Decimal('5.200'),
            'wastage_percentage': Decimal('3.00'),
            'making_charges': Decimal('3000.00'),
            'gst_percentage': Decimal('3.00'),
            'is_diamond': True,
            'diamond_weight_carat': Decimal('0.40'),
            'diamond_count': 1,
            'diamond_cut': 'Round Brilliant',
            'diamond_color': 'E-F',
            'diamond_clarity': 'VVS2',
            'diamond_price': Decimal('28000.00'),
            'diamond_certificate': 'IGI Certified - IGI559281',
            'gender': 'Women',
            'occasion': 'Gift',
            'style': 'Minimalist',
            'primary_image': 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=800&q=80',
            'stock_quantity': 6,
            'is_featured': True,
            'is_trending': True,
            'is_new_arrival': True,
        }
    ]

    for p_info in products_seed:
        prod, _ = Product.objects.update_or_create(
            sku=p_info['sku'],
            defaults=p_info
        )
        # Add gallery image
        ProductImage.objects.get_or_create(
            product=prod,
            image_url=prod.primary_image,
            defaults={'alt_text': prod.name, 'order': 1}
        )
    print(f"[+] Seeded {len(products_seed)} master gold & diamond jewellery products with dynamic pricing")

    # 7. Coupons
    coupons = [
        ('DIWALI10', 'PERCENT', Decimal('10.00'), Decimal('25000.00'), Decimal('15000.00'), 'Festive discount of 10% on orders above ₹25,000'),
        ('WELCOME500', 'FLAT', Decimal('500.00'), Decimal('10000.00'), None, 'Welcome bonus of flat ₹500 off on your first purchase'),
        ('AKSHAY15', 'PERCENT', Decimal('15.00'), Decimal('50000.00'), Decimal('25000.00'), 'Akshaya Tritiya special: 15% discount on making charges and jewellery'),
        ('GOLD2026', 'FLAT', Decimal('2026.00'), Decimal('40000.00'), None, 'Celebration discount: Flat ₹2,026 off on fine gold above ₹40,000'),
    ]
    for code, dtype, val, min_amt, max_amt, desc in coupons:
        Coupon.objects.update_or_create(
            code=code,
            defaults={
                'discount_type': dtype,
                'discount_value': val,
                'min_order_amount': min_amt,
                'max_discount_amount': max_amt,
                'valid_until': timezone.now() + timedelta(days=180),
                'is_active': True,
                'description': desc
            }
        )
    print(f"[+] Seeded {len(coupons)} discount coupons (DIWALI10, WELCOME500, AKSHAY15, GOLD2026)")

    # 8. Customer Reviews
    sample_prod = Product.objects.filter(sku='AJ-BRD-001').first()
    if sample_prod:
        Review.objects.get_or_create(
            product=sample_prod,
            author_name='Ananya Singhania',
            defaults={
                'user': customer_user,
                'rating': 5,
                'title': 'Breathtaking bridal masterpiece! Pure royal craftsmanship',
                'comment': 'I wore this Rajputana choker for my wedding reception. The craftsmanship, gold weight, and finish were beyond perfection. Everyone inquired about Aashapura Jewellers!',
                'is_verified_purchase': True,
                'is_approved': True
            }
        )
        Review.objects.get_or_create(
            product=sample_prod,
            author_name='Meera Patel',
            defaults={
                'rating': 5,
                'title': '100% genuine hallmarked purity and transparent pricing',
                'comment': 'The transparent breakdown of gold rate, making charges, and GST gave my family complete peace of mind. Truly trustworthy jewellers.',
                'is_verified_purchase': True,
                'is_approved': True
            }
        )

    print("\n[SUCCESS] Database successfully seeded for Aashapura Jewellers! Ready to launch.")

if __name__ == '__main__':
    run_seed()
