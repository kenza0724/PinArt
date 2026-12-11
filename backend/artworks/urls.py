from django.urls import path

from .views import ArtworkDetailView, ArtworkListCreateView

urlpatterns = [
    path('', ArtworkListCreateView.as_view(), name='artwork-list'),
    path('<int:pk>/', ArtworkDetailView.as_view(), name='artwork-detail')
]