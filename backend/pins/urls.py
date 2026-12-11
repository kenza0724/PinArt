from django.urls import path  

from .views import PinDeleteView, PinListCreateView

urlpatterns = [
    path("", PinListCreateView.as_view(), name="pin-list-create"),
    path(
        "<int:pk>/",
        PinDeleteView.as_view(),
        name="pin-delete",
    ),
]