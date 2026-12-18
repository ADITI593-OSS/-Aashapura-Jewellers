from django.urls import path
from .views import CurrencyListView

urlpatterns = [
    path('rates/', CurrencyListView.as_view(), name='currency-list'),
]
