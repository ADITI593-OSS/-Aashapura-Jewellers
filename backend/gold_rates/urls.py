from django.urls import path
from .views import CurrentGoldRatesView, GoldRateHistoryView, AdminUpdateGoldRateView, SyncLiveMarketRatesView

urlpatterns = [
    path('current/', CurrentGoldRatesView.as_view(), name='gold-rates-current'),
    path('history/', GoldRateHistoryView.as_view(), name='gold-rates-history'),
    path('update/', AdminUpdateGoldRateView.as_view(), name='admin-gold-rates-update'),
    path('sync-live-market/', SyncLiveMarketRatesView.as_view(), name='admin-sync-live-market'),
]
