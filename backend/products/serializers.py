from rest_framework import serializers
from .models import Category, Collection, Product, ProductImage

class CategorySerializer(serializers.ModelSerializer):
    product_count = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'image', 'icon', 'product_count']

    def get_product_count(self, obj):
        return obj.products.filter(is_active=True).count()

class CollectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Collection
        fields = '__all__'

class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ['id', 'image_url', 'alt_text', 'order']

class ProductListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)
    pricing = serializers.SerializerMethodField()
    current_price = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'sku', 'slug', 'category', 'category_name', 'category_slug',
            'gold_purity', 'gold_weight', 'is_diamond', 'diamond_weight_carat',
            'primary_image', 'stock_quantity', 'is_in_stock', 'gender', 'occasion', 'style',
            'is_featured', 'is_trending', 'is_new_arrival', 'pricing', 'current_price'
        ]

    def get_pricing(self, obj):
        return obj.get_pricing_breakdown()

    def get_current_price(self, obj):
        return obj.current_price

class ProductDetailSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)
    collection_name = serializers.CharField(source='collection.name', read_only=True)
    gallery_images = ProductImageSerializer(many=True, read_only=True)
    pricing = serializers.SerializerMethodField()
    current_price = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = '__all__'

    def get_pricing(self, obj):
        # check if context has requested a purity override
        request = self.context.get('request')
        purity_override = request.query_params.get('preview_purity') if request else None
        if purity_override and purity_override in ['24K', '22K', '18K', '14K']:
            from gold_rates.models import GoldRate
            gr = GoldRate.objects.filter(purity=purity_override, is_active=True).first()
            if gr:
                orig_purity = obj.gold_purity
                obj.gold_purity = purity_override
                breakdown = obj.get_pricing_breakdown(gold_rate_override=gr.rate_per_gram)
                obj.gold_purity = orig_purity
                return breakdown

        return obj.get_pricing_breakdown()

    def get_current_price(self, obj):
        return self.get_pricing(obj)['total_price']
