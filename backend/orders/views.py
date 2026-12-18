from rest_framework.views import APIView
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from django.http import HttpResponse
from django.db import transaction
from decimal import Decimal

from .models import Order, OrderItem, OrderTrackingLog
from .serializers import OrderSerializer
from .invoice_generator import generate_invoice_pdf
from products.models import Product
from gold_rates.models import GoldRate
from coupons.models import Coupon
from cart.models import Cart

class CreateOrderView(APIView):
    permission_classes = [permissions.AllowAny]

    @transaction.atomic
    def post(self, request):
        data = request.data

        # Customer details
        customer_name = data.get('customer_name')
        customer_email = data.get('customer_email')
        customer_phone = data.get('customer_phone')

        # Shipping details
        house_flat = data.get('house_flat', '')
        street = data.get('street', '')
        landmark = data.get('landmark', '')
        city = data.get('city', '')
        state = data.get('state', '')
        country = data.get('country', 'India')
        pin_code = data.get('pin_code', '')

        if not customer_name or not customer_email or not customer_phone or not city or not pin_code:
            return Response({'error': 'Name, email, phone, city, and PIN code are required.'}, status=status.HTTP_400_BAD_REQUEST)

        # Retrieve items either from payload or from user/session cart
        items_data = data.get('items', [])
        cart_id = data.get('cart_id')

        cart_to_clear = None
        if not items_data and cart_id:
            try:
                cart_to_clear = Cart.objects.get(id=cart_id)
                for ci in cart_to_clear.items.all():
                    items_data.append({
                        'product_id': ci.product.id,
                        'selected_purity': ci.selected_purity,
                        'quantity': ci.quantity,
                        'size': ci.size,
                        'custom_engraving': ci.custom_engraving
                    })
            except Cart.DoesNotExist:
                pass

        if not items_data:
            return Response({'error': 'No items specified for this order.'}, status=status.HTTP_400_BAD_REQUEST)

        # Create Order
        user = request.user if request.user.is_authenticated else None
        order = Order.objects.create(
            user=user,
            customer_name=customer_name,
            customer_email=customer_email,
            customer_phone=customer_phone,
            house_flat=house_flat,
            street=street,
            landmark=landmark,
            city=city,
            state=state,
            country=country,
            pin_code=pin_code,
            payment_method=data.get('payment_method', 'ONLINE_GATEWAY'),
            order_status='PLACED',
            payment_status='PENDING'
        )

        subtotal = Decimal('0.00')
        tax_total = Decimal('0.00')

        # Process each item and freeze price snapshot
        for item_info in items_data:
            product = get_object_or_404(Product, id=item_info['product_id'], is_active=True)
            purity = item_info.get('selected_purity', product.gold_purity)
            quantity = int(item_info.get('quantity', 1))
            size = item_info.get('size', 'Standard')
            engraving = item_info.get('custom_engraving', '')

            # Get current active gold rate for snapshot
            default_fallbacks = {'24K': Decimal('15420.00'), '22K': Decimal('14135.00'), '18K': Decimal('11565.00'), '14K': Decimal('8995.00')}
            rate_snapshot = gr.rate_per_gram if gr else default_fallbacks.get(purity, Decimal('14135.00'))

            # Calculate item breakdown
            rate_dec = Decimal(str(rate_snapshot))
            weight_dec = Decimal(str(product.gold_weight))
            gold_val = weight_dec * rate_dec
            wastage_pct = Decimal(str(product.wastage_percentage))
            wastage_amt = gold_val * (wastage_pct / Decimal('100.0'))
            making_amt = Decimal(str(product.making_charges))
            diamond_amt = Decimal(str(product.diamond_price)) if product.is_diamond else Decimal('0.00')

            item_subtotal_per_unit = gold_val + wastage_amt + making_amt + diamond_amt
            tax_pct = Decimal(str(product.gst_percentage))
            tax_per_unit = item_subtotal_per_unit * (tax_pct / Decimal('100.0'))
            unit_price = item_subtotal_per_unit + tax_per_unit
            line_total = round(unit_price * quantity, 2)

            subtotal += round(item_subtotal_per_unit * quantity, 2)
            tax_total += round(tax_per_unit * quantity, 2)

            # Deduct stock if available
            if product.stock_quantity >= quantity:
                product.stock_quantity -= quantity
                product.save(update_fields=['stock_quantity'])

            OrderItem.objects.create(
                order=order,
                product=product,
                product_name=product.name,
                product_sku=product.sku,
                product_image=product.primary_image,
                gold_purity=purity,
                gold_rate_snapshot=rate_dec,
                gold_weight=weight_dec,
                gold_value=round(gold_val, 2),
                wastage_percentage=wastage_pct,
                wastage_amount=round(wastage_amt, 2),
                making_charges=round(making_amt, 2),
                diamond_charges=round(diamond_amt, 2),
                tax_percentage=tax_pct,
                tax_amount=round(tax_per_unit * quantity, 2),
                unit_price=round(unit_price, 2),
                quantity=quantity,
                total_price=line_total,
                size=size,
                custom_engraving=engraving
            )

        # Coupon Discount logic
        discount_amount = Decimal('0.00')
        coupon_code = data.get('coupon_code', '').strip().upper()
        if coupon_code:
            try:
                coupon = Coupon.objects.get(code=coupon_code)
                is_valid, _ = coupon.is_valid(subtotal + tax_total)
                if is_valid:
                    discount_amount = coupon.calculate_discount(subtotal + tax_total)
                    coupon.times_used += 1
                    coupon.save(update_fields=['times_used'])
                    order.coupon_code = coupon_code
            except Coupon.DoesNotExist:
                pass

        total_amount = max(Decimal('0.00'), (subtotal + tax_total) - discount_amount)

        order.subtotal = subtotal
        order.tax_amount = tax_total
        order.discount_amount = discount_amount
        order.total_amount = total_amount
        order.save()

        # Create tracking initial log
        OrderTrackingLog.objects.create(
            order=order,
            status='PLACED',
            title='Order Placed Successfully',
            description='Your gold jewellery order has been received and verified by Aashapura Jewellers.',
            location='Zaveri Bazaar Central Vault, Mumbai'
        )

        # Clear cart if applicable
        if cart_to_clear:
            cart_to_clear.items.all().delete()

        serializer = OrderSerializer(order)
        return Response({
            'message': 'Order placed successfully',
            'order': serializer.data
        }, status=status.HTTP_201_CREATED)


class OrderDetailView(generics.RetrieveAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'order_number'

class UserOrderListView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).order_by('-created_at')

class OrderTrackingView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request, order_number):
        order = get_object_or_404(Order, order_number=order_number)
        return Response(OrderSerializer(order).data)

class OrderInvoiceDownloadView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request, order_number):
        order = get_object_or_404(Order, order_number=order_number)
        pdf_buffer = generate_invoice_pdf(order)

        response = HttpResponse(pdf_buffer.getvalue(), content_type='application/pdf')
        response['Content-Disposition'] = f'attachment; filename="Invoice_{order.order_number}.pdf"'
        return response

class AdminOrderListView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if not self.request.user.is_admin_user:
            return Order.objects.none()
        qs = Order.objects.all().order_by('-created_at')
        stat = self.request.query_params.get('status')
        if stat:
            qs = qs.filter(order_status=stat)
        return qs

class AdminUpdateOrderStatusView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, order_id):
        if not request.user.is_admin_user:
            return Response({'error': 'Admin authorization required.'}, status=status.HTTP_403_FORBIDDEN)

        order = get_object_or_404(Order, id=order_id)
        new_status = request.data.get('order_status')
        new_payment_status = request.data.get('payment_status')
        tracking_number = request.data.get('tracking_number')
        courier_partner = request.data.get('courier_partner')
        note = request.data.get('note', '')

        if new_status:
            order.order_status = new_status
        if new_payment_status:
            order.payment_status = new_payment_status
        if tracking_number:
            order.tracking_number = tracking_number
        if courier_partner:
            order.courier_partner = courier_partner
        order.save()

        # Auto-create tracking log
        titles = {
            'PAYMENT_CONFIRMED': 'Payment Verified & Confirmed',
            'PROCESSING': 'Handcrafted & Hallmarked at Vault',
            'PACKED': 'Tamper-Evident Luxury Packaging Completed',
            'SHIPPED': f'Dispatched via {order.courier_partner}',
            'OUT_FOR_DELIVERY': 'Out for Delivery with Armed Escort Logistics',
            'DELIVERED': 'Successfully Delivered to Customer',
            'CANCELLED': 'Order Cancelled'
        }
        title = titles.get(new_status, f"Status updated to {new_status}")
        OrderTrackingLog.objects.create(
            order=order,
            status=new_status or order.order_status,
            title=title,
            description=note or f"Order status is now {order.get_order_status_display()}.",
            location='Central Vault & Dispatch, Mumbai'
        )

        return Response({
            'message': 'Order updated successfully',
            'order': OrderSerializer(order).data
        })


class AdminOverviewView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if not request.user.is_admin_user:
            return Response({'error': 'Admin authorization required.'}, status=status.HTTP_403_FORBIDDEN)

        from users.models import User
        from django.db.models import Sum, Count

        total_products = Product.objects.filter(is_active=True).count()
        total_customers = User.objects.filter(role='CUSTOMER').count()
        total_orders = Order.objects.count()

        completed_sales = Order.objects.filter(payment_status='COMPLETED').aggregate(total=Sum('total_amount'))['total'] or 0.0
        pending_orders = Order.objects.filter(order_status__in=['PLACED', 'PAYMENT_CONFIRMED', 'PROCESSING']).count()
        low_stock_products = Product.objects.filter(is_active=True, stock_quantity__lte=2).count()

        # Recent orders
        recent_orders = OrderSerializer(Order.objects.all().order_by('-created_at')[:5], many=True).data

        # Gold rates current
        rates = {r.purity: float(r.rate_per_gram) for r in GoldRate.objects.filter(is_active=True)}

        # Low stock items list
        low_stock_items = list(Product.objects.filter(is_active=True, stock_quantity__lte=3).values('id', 'name', 'sku', 'stock_quantity', 'gold_purity'))

        return Response({
            'total_products': total_products,
            'total_customers': total_customers,
            'total_orders': total_orders,
            'total_sales': float(completed_sales),
            'pending_orders': pending_orders,
            'low_stock_count': low_stock_products,
            'low_stock_items': low_stock_items,
            'gold_rates': rates,
            'recent_orders': recent_orders
        })

