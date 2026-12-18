from rest_framework import generics, permissions
from .models import Currency
from .serializers import CurrencySerializer

class CurrencyListView(generics.ListAPIView):
    queryset = Currency.objects.filter(is_active=True).order_by('code')
    serializer_class = CurrencySerializer
    permission_classes = [permissions.AllowAny]
