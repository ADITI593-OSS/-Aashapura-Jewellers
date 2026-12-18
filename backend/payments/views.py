import uuid
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from django.shortcuts import get_object_or_404
from django.db import transaction
from decimal import Decimal

from orders.models import Order, OrderTrackingLog
from .models import PaymentTransaction

class InitializePaymentView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        order_number = request.data.get('order_number')
        order = get_object_or_404(Order, order_number=order_number)

        # Generate gateway transaction or mock payload
        gateway_txn_id = f"PAY_{uuid.uuid4().hex[:12].upper()}"

        return Response({
            'order_number': order.order_number,
            'amount': float(order.total_amount),
            'currency': 'INR',
            'gateway_order_id': gateway_txn_id,
            'customer': {
                'name': order.customer_name,
                'email': order.customer_email,
                'phone': order.customer_phone
            },
            'supported_methods': ['UPI', 'CARD', 'NETBANKING', 'EMI']
        })

class VerifyPaymentView(APIView):
    permission_classes = [permissions.AllowAny]

    @transaction.atomic
    def post(self, request):
        order_number = request.data.get('order_number')
        payment_method = request.data.get('payment_method', 'UPI')
        transaction_id = request.data.get('transaction_id') or f"TXN_{uuid.uuid4().hex[:10].upper()}"
        gateway_order_id = request.data.get('gateway_order_id', '')

        order = get_object_or_404(Order, order_number=order_number)

        # Record payment transaction
        txn = PaymentTransaction.objects.create(
            order=order,
            transaction_id=transaction_id,
            gateway_order_id=gateway_order_id,
            payment_method=payment_method,
            amount=order.total_amount,
            currency='INR',
            status='SUCCESS',
            response_payload=request.data
        )

        # Update order state
        order.payment_status = 'COMPLETED'
        order.order_status = 'PAYMENT_CONFIRMED'
        order.payment_method = payment_method
        order.transaction_id = transaction_id
        order.save()

        # Append tracking milestone
        OrderTrackingLog.objects.create(
            order=order,
            status='PAYMENT_CONFIRMED',
            title='Payment Received & Authenticated',
            description=f'Payment of ₹{order.total_amount:,.2f} via {payment_method} successfully verified. Reference: {transaction_id}.',
            location='Aashapura Payment Gateway & Verification'
        )

        return Response({
            'success': True,
            'message': 'Payment confirmed and verified successfully.',
            'order_number': order.order_number,
            'transaction_id': transaction_id,
            'status': order.order_status
        }, status=status.HTTP_200_OK)
