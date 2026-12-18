from django.urls import path
from .views import (
    CreateOrderView, OrderDetailView, UserOrderListView,
    OrderTrackingView, OrderInvoiceDownloadView, AdminOrderListView, AdminUpdateOrderStatusView,
    AdminOverviewView
)

urlpatterns = [
    path('create/', CreateOrderView.as_view(), name='order-create'),
    path('my-orders/', UserOrderListView.as_view(), name='user-orders'),
    path('track/<str:order_number>/', OrderTrackingView.as_view(), name='order-track'),
    path('<str:order_number>/', OrderDetailView.as_view(), name='order-detail'),
    path('<str:order_number>/invoice/', OrderInvoiceDownloadView.as_view(), name='order-invoice-download'),
    path('admin/all/', AdminOrderListView.as_view(), name='admin-orders-all'),
    path('admin/overview/', AdminOverviewView.as_view(), name='admin-overview'),
    path('admin/<int:order_id>/update-status/', AdminUpdateOrderStatusView.as_view(), name='admin-order-update-status'),
]
