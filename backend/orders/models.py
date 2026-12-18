import uuid
from django.db import models
from django.conf import settings
from decimal import Decimal
from products.models import Product

class Order(models.Model):
    STATUS_CHOICES = (
        ('PLACED', 'Order Placed'),
        ('PAYMENT_CONFIRMED', 'Payment Confirmed'),
        ('PROCESSING', 'Processing & Crafting'),
        ('PACKED', 'Quality Checked & Packed'),
        ('SHIPPED', 'Dispatched / In Transit'),
        ('OUT_FOR_DELIVERY', 'Out for Delivery'),
        ('DELIVERED', 'Delivered'),
        ('CANCELLED', 'Cancelled'),
    )
    PAYMENT_STATUS_CHOICES = (
        ('PENDING', 'Pending'),
        ('COMPLETED', 'Completed'),
        ('FAILED', 'Failed'),
        ('REFUNDED', 'Refunded'),
    )

    order_number = models.CharField(max_length=50, unique=True, editable=False)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name='orders')

    # Customer info
    customer_name = models.CharField(max_length=150)
    customer_email = models.EmailField()
    customer_phone = models.CharField(max_length=20)

    # Shipping address
    house_flat = models.CharField(max_length=255)
    street = models.CharField(max_length=255)
    landmark = models.CharField(max_length=255, blank=True, null=True)
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    country = models.CharField(max_length=100, default='India')
    pin_code = models.CharField(max_length=20)

    # Order financial summary
    subtotal = models.DecimalField(max_digits=12, decimal_places=2, default=Decimal('0.00'))
    coupon_code = models.CharField(max_length=50, blank=True, null=True)
    discount_amount = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal('0.00'))
    tax_amount = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal('0.00'))
    shipping_charges = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal('0.00'))
    total_amount = models.DecimalField(max_digits=12, decimal_places=2, default=Decimal('0.00'))

    # Status & payment
    order_status = models.CharField(max_length=30, choices=STATUS_CHOICES, default='PLACED')
    payment_status = models.CharField(max_length=30, choices=PAYMENT_STATUS_CHOICES, default='PENDING')
    payment_method = models.CharField(max_length=50, default='ONLINE_GATEWAY')
    transaction_id = models.CharField(max_length=100, blank=True, null=True)

    # Tracking & logistics
    tracking_number = models.CharField(max_length=100, blank=True, null=True)
    courier_partner = models.CharField(max_length=100, default='BlueDart Insured Jewellery Logistics')

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.order_number:
            self.order_number = f"AJ-{uuid.uuid4().hex[:8].upper()}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Order #{self.order_number} - ₹{self.total_amount} ({self.order_status})"


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.SET_NULL, null=True)
    product_name = models.CharField(max_length=255)
    product_sku = models.CharField(max_length=100)
    product_image = models.URLField(max_length=500, blank=True, null=True)

    # Frozen Price Snapshot at time of order
    gold_purity = models.CharField(max_length=10)
    gold_rate_snapshot = models.DecimalField(max_digits=10, decimal_places=2, help_text="Gold rate per gram at order time")
    gold_weight = models.DecimalField(max_digits=8, decimal_places=3)
    gold_value = models.DecimalField(max_digits=12, decimal_places=2)
    wastage_percentage = models.DecimalField(max_digits=5, decimal_places=2)
    wastage_amount = models.DecimalField(max_digits=10, decimal_places=2)
    making_charges = models.DecimalField(max_digits=10, decimal_places=2)
    diamond_charges = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal('0.00'))
    tax_percentage = models.DecimalField(max_digits=5, decimal_places=2, default=Decimal('3.00'))
    tax_amount = models.DecimalField(max_digits=10, decimal_places=2)
    unit_price = models.DecimalField(max_digits=12, decimal_places=2)

    quantity = models.PositiveIntegerField(default=1)
    total_price = models.DecimalField(max_digits=12, decimal_places=2)
    size = models.CharField(max_length=50, default='Standard')
    custom_engraving = models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):
        return f"{self.quantity}x {self.product_name} in {self.order.order_number}"


class OrderTrackingLog(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='tracking_logs')
    status = models.CharField(max_length=30)
    title = models.CharField(max_length=150)
    description = models.TextField(blank=True, null=True)
    location = models.CharField(max_length=150, default='Aashapura Vault & Logistics Hub')
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['timestamp']

    def __str__(self):
        return f"{self.order.order_number}: {self.title} ({self.timestamp.strftime('%Y-%m-%d %H:%M')})"
