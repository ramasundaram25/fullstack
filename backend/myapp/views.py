from django.shortcuts import render
from .serializers import UserSerializer, LoginSerializer, ServiceSerializer, BookingSerializer, Logoutserializer, UserProfileSerializer
from rest_framework.response import Response
from rest_framework import generics
from rest_framework.views import APIView
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser
from .models import Service, Booking
from .permission import IsProviderOrReadOnly
from django_filters.rest_framework import DjangoFilterBackend
from .filters import ServiceFilter


class UserRegAPIView(APIView):
    permission_classes = [AllowAny]
    def post(self, request):
        serializer = UserSerializer(data = request.data)

        if serializer.is_valid():
            user= serializer.save()
            refresh = RefreshToken.for_user(user)
            return Response({"message":"Register Successful",
                             "user":{
                                    "id": user.id,
                                    "username": user.username,
                                    "email": user.email,
                                    },
                             "tokens":{"refresh":str(refresh), 
                                       "access":str(refresh.access_token)}},
                                        status=status.HTTP_201_CREATED)
        return Response (serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
class LoginAPIView(APIView):
    permission_classes = [AllowAny]
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        

        if serializer.is_valid():
            
            user = serializer.validated_data['user']
            refresh = RefreshToken.for_user(user)
            return Response(
                {"message":"Login successfull",
                             
                        "user":{"id":user.id,
                                    "username":user.username,
                                    "email":user.username},

                        "tokens":{"refresh":str(refresh),
                                      "access":str(refresh.access_token)}
                },status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
class UserProfileAPIView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        serializer = UserProfileSerializer(request.user)
        return Response(serializer.data)
    
class LogoutAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = Logoutserializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Logged out successfully"}, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
class ServicePostAPIView(APIView):
    permission_classes = [ IsProviderOrReadOnly]
    

    def post(self, request):
        
        serializer = ServiceSerializer(data=request.data, context = {"request":request})
        
        if serializer.is_valid():
            serializer.save(provider=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
class ServiceListView(generics.ListAPIView):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_class = ServiceFilter
    

class ServiceDetailAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get_object(self,pk,users):
        try:
            return Service.objects(pk=pk, provider=users)

        except Service.DoesNotExist:
            return None
        
    def get(self, request, pk):
        service = self.get_object(pk, request.user)
        if not service:
            return Response({"error":"Not found"}, status=status.HTTP_404_NOT_FOUND)
        serializer = ServiceSerializer(service)
        return Response(serializer.data)
            
    def put(self, request, pk):
        service = self.get_object(pk, request.user)
        if not service:
            return Response({"error":"Not found"}, status=status.HTTP_404_NOT_FOUND)
        serializer = ServiceSerializer(service)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    def delete(self, request, pk):
        service = self.get_object(pk, request.user)
        if not service:
            return Response({"error":"Not found"}, status=status.HTTP_404_NOT_FOUND)
        service.delete()
        return Response({"message": "Deleted successfully"}, status=status.HTTP_204_NO_CONTENT)
    
class BookingPostAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = BookingSerializer(data=request.data, context={"request":request})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data,status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
class BookingGetAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        bookings = Booking.objects.filter(user=request.user)
        serializer = BookingSerializer(bookings, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

class BookingDetailAPIView(APIView):
    permission_classes = [IsAuthenticated]
    def get_object(self, pk, user):
        try:
            return Booking.objects(pk=pk, user=user)
        except Booking.DoesNotExist:
            return None
        
    def get(self, request, pk):
        booking = self.get_object(pk,request.user)
        if not booking:
            return Response({"error":"Not found"}, status=status.HTTP_404_NOT_FOUND)
        serializer = BookingSerializer(booking)
        return Response(serializer.data, status=status.HTTP_200_OK)
    def patch(self,request,pk):
        booking = self.get_object(pk,request.user)
        if not booking:
            return Response({"error":"Not Found"}, status=status.HTTP_404_NOT_FOUND)
        serializer = BookingSerializer(booking, partial = True, context={"request":request})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    def delete(self, request, pk):
        booking = self.get_object(pk,request.user)
        if not booking:
            return Response({"error":"Not found"},status=status.HTTP_400_BAD_REQUEST)
        booking.delete()
        return Response({"message":"delete succesfully"}, status=status.HTTP_204_NO_CONTENT)
        
