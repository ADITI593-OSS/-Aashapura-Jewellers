from django.db import models
from decimal import Decimal
from gold_rates.models import GoldRate

class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=120, unique=True)
    description = models.TextField(blank=True, null=True)
    image = models.URLField(max_length=500, blank=True, null=True)
    icon = models.CharField(max_length=50, blank=True, null=True)

    class Meta:
        verbose_name_plural = 'Categories'
        ordering = ['name']

    def __str__(self):
        return self.name

class Collection(models.Model):
    name = models.CharField(max_length=150, unique=True)
    slug = models.SlugField(max_length=150, unique=True)
    description = models.TextField(blank=True, null=True)
    banner_image = models.URLField(max_length=500, blank=True, null=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name

class Product(models.Model):
    PURITY_CHOICES = (
        ('24K', '24K'),
        ('22K', '22K'),
        ('18K', '18K'),
        ('14K', '14K'),
    )
    GENDER_CHOICES = (
        ('Women', 'Women'),
        ('Men', 'Men'),
        ('Unisex', 'Unisex'),
        ('Kids', 'Kids'),
    )
    OCCASION_CHOICES = (
        ('Wedding', 'Wedding'),
        ('Bridal', 'Bridal'),
        ('Engagement', 'Engagement'),
        ('Festive', 'Festive'),
        ('Daily Wear', 'Daily Wear'),
        ('Party', 'Party'),
        ('Gift', 'Gift'),
    )
    STYLE_CHOICES = (
        ('Traditional', 'Traditional'),
        ('Modern', 'Modern'),
        ('Antique', 'Antique'),
        ('Temple', 'Temple'),
        ('Floral', 'Floral'),
        ('Minimalist', 'Minimalist'),
        ('Royal Heritage', 'Royal Heritage'),
    )

    name = models.CharField(max_length=255)
    sku = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=255, unique=True)
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='products')
    collection = models.ForeignKey(Collection, on_delete=models.SET_NULL, null=True, blank=True, related_name='products')
    description = models.TextField()

    # Gold Specs
    gold_purity = models.CharField(max_length=10, choices=PURITY_CHOICES, default='22K')
    gold_weight = models.DecimalField(max_digits=8, decimal_places=3, help_text="Weight in grams")
    wastage_percentage = models.DecimalField(max_digits=5, decimal_places=2, default=Decimal('3.50'))
    making_charges = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal('2500.00'))
    gst_percentage = models.DecimalField(max_digits=5, decimal_places=2, default=Decimal('3.00'))

    # Diamond Specs
    is_diamond = models.BooleanField(default=False)
    diamond_weight_carat = models.DecimalField(max_digits=6, decimal_places=2, default=Decimal('0.00'))
    diamond_count = models.PositiveIntegerField(default=0)
    diamond_cut = models.CharField(max_length=50, blank=True, null=True)
    diamond_color = models.CharField(max_length=50, blank=True, null=True)
    diamond_clarity = models.CharField(max_length=50, blank=True, null=True)
    diamond_price = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal('0.00'))
    diamond_certificate = models.CharField(max_length=100, blank=True, null=True)

    # Classification & Flags
    gender = models.CharField(max_length=20, choices=GENDER_CHOICES, default='Women')
    occasion = models.CharField(max_length=50, choices=OCCASION_CHOICES, default='Wedding')
    style = models.CharField(max_length=50, choices=STYLE_CHOICES, default='Traditional')

    # Media & Inventory
    primary_image = models.URLField(max_length=500)
    stock_quantity = models.PositiveIntegerField(default=5)
    is_active = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    is_trending = models.BooleanField(default=False)
    is_new_arrival = models.BooleanField(default=False)

    views_count = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} ({self.gold_purity}, {self.gold_weight}g)"

    def get_pricing_breakdown(self, gold_rate_override=None):
        rate_per_gram = gold_rate_override
        if rate_per_gram is None:
            try:
                gr = GoldRate.objects.filter(purity=self.gold_purity, is_active=True).first()
                rate_per_gram = gr.rate_per_gram if gr else Decimal('14135.00')
            except Exception:
                defaults = {'24K': Decimal('15420.00'), '22K': Decimal('14135.00'), '18K': Decimal('11565.00'), '14K': Decimal('8995.00')}
                rate_per_gram = defaults.get(self.gold_purity, Decimal('14135.00'))

        rate_dec = Decimal(str(rate_per_gram))
        weight_dec = Decimal(str(self.gold_weight))
        gold_value = weight_dec * rate_dec
        wastage_amt = gold_value * (Decimal(str(self.wastage_percentage)) / Decimal('100.0'))
        making_amt = Decimal(str(self.making_charges))
        diamond_amt = Decimal(str(self.diamond_price)) if self.is_diamond else Decimal('0.00')

        subtotal = gold_value + wastage_amt + making_amt + diamond_amt
        gst_amt = subtotal * (Decimal(str(self.gst_percentage)) / Decimal('100.0'))
        total_price = subtotal + gst_amt

        return {
            'purity': self.gold_purity,
            'rate_per_gram': float(rate_dec),
            'gold_weight': float(weight_dec),
            'gold_value': float(round(gold_value, 2)),
            'wastage_percentage': float(self.wastage_percentage),
            'wastage_amount': float(round(wastage_amt, 2)),
            'making_charges': float(round(making_amt, 2)),
            'diamond_charges': float(round(diamond_amt, 2)),
            'subtotal': float(round(subtotal, 2)),
            'gst_percentage': float(self.gst_percentage),
            'gst_amount': float(round(gst_amt, 2)),
            'total_price': float(round(total_price, 2)),
        }

    @property
    def current_price(self):
        return self.get_pricing_breakdown()['total_price']

    @property
    def is_in_stock(self):
        return self.stock_quantity > 0


class ProductImage(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='gallery_images')
    image_url = models.URLField(max_length=500)
    alt_text = models.CharField(max_length=255, blank=True, null=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"Image for {self.product.name}"
