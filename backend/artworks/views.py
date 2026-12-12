from rest_framework import generics
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.permissions import IsAuthenticatedOrReadOnly

from .models import Artwork 
from .pagination import ArtworkPagination
from .serializers import ArtworkSerializer, ArtworkCreateSerializer

class ArtworkListCreateView(generics.ListCreateAPIView):
    queryset = Artwork.objects.select_related("owner").all()
    permission_classes = [IsAuthenticatedOrReadOnly]
    parser_classes = [MultiPartParser, FormParser]
    pagination_class = ArtworkPagination

    def get_serializer_class(self):
        if self.request.method == "POST":
            return ArtworkCreateSerializer

        return ArtworkSerializer  

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

class ArtworkDetailView(generics.RetrieveAPIView):
    queryset = Artwork.objects.select_related("owner").all()
    serializer_class = ArtworkSerializer
