from django.db import models

class Currency(models.Model):
    code = models.CharField(max_length=5, unique=True)
    name = models.CharField(max_length=50)
    symbol = models.CharField(max_length=10)
    rate_against_inr = models.DecimalField(max_digits=12, decimal_places=6, default=1.0)
    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = 'Currencies'

    def __str__(self):
        return f"{self.code} ({self.symbol}) - 1 INR = {self.rate_against_inr}"
