from rest_framework import generics, status, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Q
from .models import Category, Collection, Product, ProductImage
from .serializers import CategorySerializer, CollectionSerializer, ProductListSerializer, ProductDetailSerializer

class CategoryListView(generics.ListCreateAPIView):
    queryset = Category.objects.all().order_by('name')
    serializer_class = CategorySerializer

    def get_permissions(self):
        if self.request.method == 'POST':
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]

class CollectionListView(generics.ListAPIView):
    queryset = Collection.objects.filter(is_active=True)
    serializer_class = CollectionSerializer
    permission_classes = [permissions.AllowAny]

class ProductListView(generics.ListAPIView):
    serializer_class = ProductListSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        qs = Product.objects.filter(is_active=True).select_related('category', 'collection')
        params = self.request.query_params

        # Category filter
        cat = params.get('category')
        if cat:
            qs = qs.filter(Q(category__slug=cat) | Q(category__name__iexact=cat))

        # Collection
        collection = params.get('collection')
        if collection:
            qs = qs.filter(collection__slug=collection)

        # Purity
        purity = params.get('purity')
        if purity:
            qs = qs.filter(gold_purity=purity)

        # Diamond filter
        diamond = params.get('is_diamond')
        if diamond is not None:
            if diamond.lower() in ['true', '1']:
                qs = qs.filter(is_diamond=True)
            elif diamond.lower() in ['false', '0']:
                qs = qs.filter(is_diamond=False)

        # Gender & Occasion & Style
        gender = params.get('gender')
        if gender:
            qs = qs.filter(gender__iexact=gender)

        occasion = params.get('occasion')
        if occasion:
            qs = qs.filter(occasion__iexact=occasion)

        style = params.get('style')
        if style:
            qs = qs.filter(style__iexact=style)

        # Featured, Trending, New
        if params.get('featured') == 'true':
            qs = qs.filter(is_featured=True)
        if params.get('trending') == 'true':
            qs = qs.filter(is_trending=True)
        if params.get('new_arrival') == 'true':
            qs = qs.filter(is_new_arrival=True)

        # Weight range
        min_weight = params.get('min_weight')
        max_weight = params.get('max_weight')
        if min_weight:
            try:
                qs = qs.filter(gold_weight__gte=float(min_weight))
            except ValueError:
                pass
        if max_weight:
            try:
                qs = qs.filter(gold_weight__lte=float(max_weight))
            except ValueError:
                pass

        # Search query
        q = params.get('search')
        if q:
            qs = qs.filter(
                Q(name__icontains=q) |
                Q(description__icontains=q) |
                Q(sku__icontains=q) |
                Q(category__name__icontains=q) |
                Q(style__icontains=q) |
                Q(occasion__icontains=q)
            )

        # Note: Dynamic price filtering & sorting is done in Python or database
        # Convert to list if price filtering or price sorting is requested
        min_price = params.get('min_price')
        max_price = params.get('max_price')
        sort_by = params.get('sort_by', 'newest')

        product_list = list(qs)

        # Filter by dynamic price
        if min_price:
            try:
                min_p = float(min_price)
                product_list = [p for p in product_list if p.current_price >= min_p]
            except ValueError:
                pass
        if max_price:
            try:
                max_p = float(max_price)
                product_list = [p for p in product_list if p.current_price <= max_p]
            except ValueError:
                pass

        # Sorting
        if sort_by == 'price_asc':
            product_list.sort(key=lambda x: x.current_price)
        elif sort_by == 'price_desc':
            product_list.sort(key=lambda x: x.current_price, reverse=True)
        elif sort_by == 'weight_asc':
            product_list.sort(key=lambda x: x.gold_weight)
        elif sort_by == 'weight_desc':
            product_list.sort(key=lambda x: x.gold_weight, reverse=True)
        elif sort_by == 'popular':
            product_list.sort(key=lambda x: x.views_count, reverse=True)
        # default is newest which queryset already has

        return product_list

class ProductDetailView(generics.RetrieveAPIView):
    queryset = Product.objects.filter(is_active=True)
    serializer_class = ProductDetailSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'id'

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        # Increment views count
        instance.views_count += 1
        instance.save(update_fields=['views_count'])
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

class AdminProductCreateView(generics.CreateAPIView):
    serializer_class = ProductDetailSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        if not self.request.user.is_admin_user:
            raise permissions.exceptions.PermissionDenied("Admin only action.")
        serializer.save()

class AdminProductDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductDetailSerializer
    permission_classes = [permissions.IsAuthenticated]
    lookup_field = 'id'

    def check_permissions(self, request):
        super().check_permissions(request)
        if not request.user.is_admin_user:
            self.permission_denied(request, message="Admin only action.")
