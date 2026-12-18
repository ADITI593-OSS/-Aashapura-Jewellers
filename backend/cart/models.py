from django.db import models
from django.conf import settings
from products.models import Product
from gold_rates.models import GoldRate

class Cart(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, null=True, blank=True, related_name='carts')
    session_key = models.CharField(max_length=100, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Cart #{self.id} ({self.user.email if self.user else self.session_key})"

    @property
    def total_items(self):
        return sum(item.quantity for item in self.items.all())

    @property
    def subtotal(self):
        return sum(item.total_price for item in self.items.all())


class CartItem(models.Model):
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    selected_purity = models.CharField(max_length=10, default='22K')
    size = models.CharField(max_length=50, default='Standard')
    quantity = models.PositiveIntegerField(default=1)
    custom_engraving = models.CharField(max_length=100, blank=True, null=True)
    added_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.quantity}x {self.product.name} ({self.selected_purity})"

    @property
    def unit_price(self):
        # Calculate dynamic price for selected purity
        try:
            gr = GoldRate.objects.filter(purity=self.selected_purity, is_active=True).first()
            rate = gr.rate_per_gram if gr else None
        except Exception:
            rate = None
        orig_purity = self.product.gold_purity
        self.product.gold_purity = self.selected_purity
        breakdown = self.product.get_pricing_breakdown(gold_rate_override=rate)
        self.product.gold_purity = orig_purity
        return breakdown['total_price']

    @property
    def total_price(self):
        return round(self.unit_price * self.quantity, 2)
