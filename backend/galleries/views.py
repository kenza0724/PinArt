from rest_framework import generics
from rest_framework.permissions import IsAuthenticatedOrReadOnly

from .models import Gallery
from .permissions import IsOwnerOrReadOnly
from .serializers import GallerySerializer

from django.db.models import Count 


class GalleryListCreateView(generics.ListCreateAPIView):
    queryset = (
        Gallery.objects
        .select_related("owner")
        .annotate(artwork_count=Count("pins"))
    )
    serializer_class = GallerySerializer
    permission_classes = [
        IsAuthenticatedOrReadOnly,
        IsOwnerOrReadOnly,
    ]

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class GalleryDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = (
        Gallery.objects
        .select_related("owner")
        .annotate(artwork_count=Count("pins"))
    )
    serializer_class = GallerySerializer
    permission_classes = [
        IsAuthenticatedOrReadOnly,
        IsOwnerOrReadOnly,
    ]