from django.shortcuts import get_object_or_404
from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAuthenticated

from galleries.models import Gallery  

from .models import Pin  
from .permissions import IsPinOwner  
from .serializers import PinSerializer

class PinListCreateView(generics.ListCreateAPIView):
    serializer_class = PinSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            Pin.objects
            .select_related("user", "artwork", "gallery")
            .filter(user=self.request.user)
        )

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class PinDeleteView(generics.DestroyAPIView):
    queryset = Pin.objects.select_related(
        "user",
        "artwork",
        "gallery"
    )
    serializer_class = PinSerializer
    permission_classes = [
        IsAuthenticated,
        IsPinOwner,
    ]


class GalleryPinListView(generics.ListAPIView):
    serializer_class = PinSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        get_object_or_404(
            Gallery,
            id=self.kwargs["gallery_id"],
        )

        return (
            Pin.objects
            .select_related("user", "artwork", "gallery")
            .filter(gallery_id=self.kwargs["gallery_id"])
        )