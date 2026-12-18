from django.db import models
from django.utils import timezone
from decimal import Decimal

class Coupon(models.Model):
    DISCOUNT_TYPES = (
        ('PERCENT', 'Percentage Discount'),
        ('FLAT', 'Flat Amount Discount'),
    )

    code = models.CharField(max_length=50, unique=True)
    discount_type = models.CharField(max_length=20, choices=DISCOUNT_TYPES, default='PERCENT')
    discount_value = models.DecimalField(max_digits=10, decimal_places=2)
    min_order_amount = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal('0.00'))
    max_discount_amount = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    valid_from = models.DateTimeField(default=timezone.now)
    valid_until = models.DateTimeField()
    usage_limit = models.PositiveIntegerField(default=1000)
    times_used = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    description = models.CharField(max_length=255, blank=True, null=True)

    def __str__(self):
        return f"{self.code} ({self.discount_value}{'%' if self.discount_type=='PERCENT' else ' ₹'})"

    def is_valid(self, amount):
        now = timezone.now()
        if not self.is_active:
            return False, "This coupon is not active."
        if now < self.valid_from or now > self.valid_until:
            return False, "This coupon has expired."
        if self.times_used >= self.usage_limit:
            return False, "Coupon usage limit reached."
        if Decimal(str(amount)) < self.min_order_amount:
            return False, f"Minimum order amount of ₹{self.min_order_amount} required."
        return True, "Coupon is valid."

    def calculate_discount(self, amount):
        amt_dec = Decimal(str(amount))
        if self.discount_type == 'PERCENT':
            disc = amt_dec * (self.discount_value / Decimal('100.0'))
            if self.max_discount_amount and disc > self.max_discount_amount:
                disc = self.max_discount_amount
        else:
            disc = min(self.discount_value, amt_dec)
        return round(disc, 2)
