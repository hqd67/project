from django.urls import path
from .views import rooms_list, create_booking, my_bookings

urlpatterns = [
    path("rooms/", rooms_list),
    path("bookings/", create_booking),
    path("my-bookings/", my_bookings),     
]
