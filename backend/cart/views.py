from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from django.shortcuts import get_object_or_404
from .models import Cart, CartItem
from products.models import Product
from .serializers import CartSerializer, CartItemSerializer

def get_or_create_cart(request):
    if request.user.is_authenticated:
        cart, _ = Cart.objects.get_or_create(user=request.user)
    else:
        session_key = request.session.session_key
        if not session_key:
            request.session.create()
            session_key = request.session.session_key
        cart, _ = Cart.objects.get_or_create(session_key=session_key)
    return cart

class CartView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        cart = get_or_create_cart(request)
        serializer = CartSerializer(cart)
        return Response(serializer.data)

class AddToCartView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        cart = get_or_create_cart(request)
        product_id = request.data.get('product_id')
        purity = request.data.get('selected_purity', '22K')
        size = request.data.get('size', 'Standard')
        quantity = int(request.data.get('quantity', 1))
        custom_engraving = request.data.get('custom_engraving', '')

        product = get_object_or_404(Product, id=product_id, is_active=True)

        item, created = CartItem.objects.get_or_create(
            cart=cart,
            product=product,
            selected_purity=purity,
            size=size,
            defaults={'quantity': quantity, 'custom_engraving': custom_engraving}
        )
        if not created:
            item.quantity += quantity
            if custom_engraving:
                item.custom_engraving = custom_engraving
            item.save()

        return Response(CartSerializer(cart).data, status=status.HTTP_200_OK)

class UpdateCartItemView(APIView):
    permission_classes = [permissions.AllowAny]

    def patch(self, request, item_id):
        cart = get_or_create_cart(request)
        item = get_object_or_404(CartItem, id=item_id, cart=cart)

        quantity = request.data.get('quantity')
        purity = request.data.get('selected_purity')
        size = request.data.get('size')

        if quantity is not None:
            q = int(quantity)
            if q <= 0:
                item.delete()
            else:
                item.quantity = q
                item.save()
        if purity:
            item.selected_purity = purity
            item.save()
        if size:
            item.size = size
            item.save()

        return Response(CartSerializer(cart).data)

class RemoveCartItemView(APIView):
    permission_classes = [permissions.AllowAny]

    def delete(self, request, item_id):
        cart = get_or_create_cart(request)
        item = get_object_or_404(CartItem, id=item_id, cart=cart)
        item.delete()
        return Response(CartSerializer(cart).data)

class ClearCartView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        cart = get_or_create_cart(request)
        cart.items.all().delete()
        return Response({'message': 'Cart cleared', 'cart': CartSerializer(cart).data})
