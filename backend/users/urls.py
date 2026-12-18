from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    RegisterView, LoginView, ProfileView,
    AddressListCreateView, AddressDetailView, CustomerListView
)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='user-register'),
    path('login/', LoginView.as_view(), name='user-login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token-refresh'),
    path('profile/', ProfileView.as_view(), name='user-profile'),
    path('addresses/', AddressListCreateView.as_view(), name='user-addresses'),
    path('addresses/<int:pk>/', AddressDetailView.as_view(), name='user-address-detail'),
    path('customers/', CustomerListView.as_view(), name='admin-customer-list'),
]
