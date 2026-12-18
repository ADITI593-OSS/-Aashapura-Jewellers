from rest_framework import generics, permissions, status
from rest_framework.response import Response
from .models import Review
from .serializers import ReviewSerializer
from products.models import Product
from orders.models import OrderItem

class ProductReviewsView(generics.ListCreateAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        product_id = self.kwargs['product_id']
        return Review.objects.filter(product_id=product_id, is_approved=True)

    def perform_create(self, serializer):
        product_id = self.kwargs['product_id']
        product = Product.objects.get(id=product_id)
        user = self.request.user if self.request.user.is_authenticated else None

        # Check if verified purchase
        is_verified = False
        if user:
            is_verified = OrderItem.objects.filter(
                order__user=user,
                product=product,
                order__payment_status='COMPLETED'
            ).exists()

        author = self.request.data.get('author_name')
        if not author:
            if user:
                author = f"{user.first_name} {user.last_name}".strip() or user.username
            else:
                author = 'Jewellery Enthusiast'

        serializer.save(
            product=product,
            user=user,
            author_name=author,
            is_verified_purchase=is_verified
        )

class AdminReviewListView(generics.ListAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if not self.request.user.is_admin_user:
            return Review.objects.none()
        return Review.objects.all().order_by('-created_at')
