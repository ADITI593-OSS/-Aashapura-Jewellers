from rest_framework import serializers
from .models import GoldRate, GoldRateHistory

class GoldRateSerializer(serializers.ModelSerializer):
    class Meta:
        model = GoldRate
        fields = '__all__'

class GoldRateHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = GoldRateHistory
        fields = '__all__'
