from rest_framework import serializers
from .models import Room, Booking

class RoomSerializer(serializers.ModelSerializer):
    class Meta:
        model = Room
        fields = "__all__"

class BookingSerializer(serializers.ModelSerializer):
    user = serializers.HiddenField(default=serializers.CurrentUserDefault())

    class Meta:
        model = Booking
        fields = ["user", "room", "date", "time"]

    def validate(self, data):
        room = data["room"]
        date = data["date"]
        time = data["time"]

        if Booking.objects.filter(room=room, date=date, time=time).exists():
            raise serializers.ValidationError("Это время уже забронировано")

        return data
