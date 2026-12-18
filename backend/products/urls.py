from django.urls import path
from .views import (
    CategoryListView, CollectionListView, ProductListView, ProductDetailView,
    AdminProductCreateView, AdminProductDetailView
)

urlpatterns = [
    path('', ProductListView.as_view(), name='product-list'),
    path('<int:id>/', ProductDetailView.as_view(), name='product-detail'),
    path('categories/', CategoryListView.as_view(), name='category-list'),
    path('collections/', CollectionListView.as_view(), name='collection-list'),
    path('admin/create/', AdminProductCreateView.as_view(), name='admin-product-create'),
    path('admin/<int:id>/', AdminProductDetailView.as_view(), name='admin-product-detail'),
]
