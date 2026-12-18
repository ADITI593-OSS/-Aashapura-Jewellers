from django.urls import path
from .views import (
    AIBudgetSearchView, AIGiftAdvisorView, AIChatAssistantView,
    AIVisualSearchView, AICustomJewelleryPriceView
)

urlpatterns = [
    path('budget-search/', AIBudgetSearchView.as_view(), name='ai-budget-search'),
    path('gift-advisor/', AIGiftAdvisorView.as_view(), name='ai-gift-advisor'),
    path('chat/', AIChatAssistantView.as_view(), name='ai-chat'),
    path('visual-search/', AIVisualSearchView.as_view(), name='ai-visual-search'),
    path('calculate-custom/', AICustomJewelleryPriceView.as_view(), name='ai-calculate-custom'),
]
