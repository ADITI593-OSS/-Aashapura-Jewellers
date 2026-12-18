from django.db import models
from decimal import Decimal

class GoldRate(models.Model):
    PURITY_CHOICES = (
        ('24K', '24 Karat (99.9% Pure)'),
        ('22K', '22 Karat (91.6% Hallmark)'),
        ('18K', '18 Karat (75.0% Fine Gold)'),
        ('14K', '14 Karat (58.5% Gold)'),
    )

    purity = models.CharField(max_length=10, choices=PURITY_CHOICES, unique=True)
    rate_per_gram = models.DecimalField(max_digits=10, decimal_places=2)
    previous_rate = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal('0.00'))
    change_amount = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal('0.00'))
    change_percentage = models.DecimalField(max_digits=5, decimal_places=2, default=Decimal('0.00'))
    updated_at = models.DateTimeField(auto_now=True)
    is_active = models.BooleanField(default=True)

    def save(self, *args, **kwargs):
        if self.pk:
            orig = GoldRate.objects.get(pk=self.pk)
            if orig.rate_per_gram != self.rate_per_gram:
                self.previous_rate = orig.rate_per_gram
                diff = self.rate_per_gram - orig.rate_per_gram
                self.change_amount = diff
                if orig.rate_per_gram > 0:
                    self.change_percentage = round((diff / orig.rate_per_gram) * Decimal('100.00'), 2)
                # Create history entry
                GoldRateHistory.objects.create(
                    purity=self.purity,
                    rate_per_gram=self.rate_per_gram
                )
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.purity} Gold: ₹{self.rate_per_gram}/g"


class GoldRateHistory(models.Model):
    purity = models.CharField(max_length=10)
    rate_per_gram = models.DecimalField(max_digits=10, decimal_places=2)
    recorded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-recorded_at']

    def __str__(self):
        return f"{self.purity} @ ₹{self.rate_per_gram} on {self.recorded_at.strftime('%Y-%m-%d %H:%M')}"
