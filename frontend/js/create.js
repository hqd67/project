import { API_URL } from "./api.js";
import { getToken, requireAuth } from "./auth.js";

requireAuth();

const form = document.getElementById("form");
const room = document.getElementById("room");
const date = document.getElementById("date");
const time = document.getElementById("time");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!room.value || !date.value || !time.value) {
        alert("Пожалуйста, заполните все поля!");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/bookings/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${getToken()}`
            },
            body: JSON.stringify({
                room: room.value,
                date: date.value,
                time: time.value
            })
        });

        if (response.ok) {
            alert("Бронирование успешно создано!");
            window.location.href = "my-bookings.html";
        } else {
            const errorData = await response.json();
            alert(errorData.detail || "Ошибка при создании бронирования");
        }

    } catch (error) {
        console.error("Booking error:", error);
        alert("Ошибка соединения с сервером");
    }
});
