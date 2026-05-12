from django.urls import path
from .views import (UserRegAPIView, LoginAPIView, 
                    ServiceListView, ServiceDetailAPIView, ServicePostAPIView,
                    BookingGetAPIView, BookingPostAPIView, BookingDetailAPIView,
                    LogoutAPIView, UserProfileAPIView) 

urlpatterns = [
    path("auth/register/", UserRegAPIView.as_view(), name="user_register"),
    path("auth/login/", LoginAPIView.as_view(), name="user_login"),
    path("profile/", UserProfileAPIView.as_view(), name="user_profile"),
    path("auth/logout/", LogoutAPIView.as_view(), name = "user_logout"),
    path("services/create/", ServicePostAPIView.as_view(), name= "services"),
    path("services/",ServiceListView.as_view(), name="services"),
    path("services/<int:pk>/",ServiceDetailAPIView.as_view(), name="service"),
    path("bookings/create/", BookingPostAPIView.as_view(), name="booking_service"),
    path("bookings/", BookingGetAPIView.as_view(), name="booking_list"),
    path("bookings/<int:pk>/", BookingDetailAPIView.as_view(), name="booking_details"),
]