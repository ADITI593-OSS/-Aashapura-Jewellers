from rest_framework import serializers
from .models import Order, OrderItem, OrderTrackingLog

class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = '__all__'

class OrderTrackingLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderTrackingLog
        fields = '__all__'

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    tracking_logs = OrderTrackingLogSerializer(many=True, read_only=True)
    status_display = serializers.CharField(source='get_order_status_display', read_only=True)

    class Meta:
        model = Order
        fields = '__all__'
