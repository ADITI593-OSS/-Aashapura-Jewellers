from django.urls import path
from .views import ValidateCouponView, CouponListView, CouponDetailView

urlpatterns = [
    path('validate/', ValidateCouponView.as_view(), name='coupon-validate'),
    path('', CouponListView.as_view(), name='coupon-list'),
    path('<int:pk>/', CouponDetailView.as_view(), name='coupon-detail'),
]
