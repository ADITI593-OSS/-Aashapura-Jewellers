from django.db import models
from orders.models import Order

class PaymentTransaction(models.Model):
    STATUS_CHOICES = (
        ('PENDING', 'Pending'),
        ('SUCCESS', 'Success'),
        ('FAILED', 'Failed'),
        ('REFUNDED', 'Refunded'),
    )

    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='payments')
    transaction_id = models.CharField(max_length=120, unique=True)
    gateway_order_id = models.CharField(max_length=120, blank=True, null=True)
    payment_method = models.CharField(max_length=50) # UPI, CARD, NETBANKING, EMI
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    currency = models.CharField(max_length=10, default='INR')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    gateway_signature = models.CharField(max_length=255, blank=True, null=True)
    response_payload = models.JSONField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Payment #{self.transaction_id} for Order {self.order.order_number}: ₹{self.amount} ({self.status})"
