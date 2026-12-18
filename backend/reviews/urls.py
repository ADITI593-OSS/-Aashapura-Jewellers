from django.urls import path
from .views import ProductReviewsView, AdminReviewListView

urlpatterns = [
    path('product/<int:product_id>/', ProductReviewsView.as_view(), name='product-reviews'),
    path('admin/all/', AdminReviewListView.as_view(), name='admin-reviews-all'),
]
