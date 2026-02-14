import { API_URL } from "./api.js";
import { getToken, requireAuth } from "./auth.js";

requireAuth(); 

async function loadBookings() {
    try {
        const response = await fetch(`${API_URL}/my-bookings/`, {
            headers: {
                "Authorization": `Bearer ${getToken()}`,
                "Content-Type": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error(`Ошибка при получении бронирований: ${response.status}`);
        }

        const data = await response.json();
        const list = document.getElementById("list");
        list.innerHTML = ""; 

        if (data.length === 0) {
            list.innerHTML = "<p>У вас пока нет бронирований</p>";
            return;
        }

        data.forEach(b => {
            const roomName = b.room?.name || b.room;

            list.innerHTML += `
                <div class="card">
                    <strong>Room:</strong> ${roomName}<br>
                    <strong>Date:</strong> ${b.date}<br>
                    <strong>Time:</strong> ${b.time}
                </div>
            `;
        });

    } catch (error) {
        console.error("Booking fetch error:", error);
        alert("Ошибка при загрузке бронирований");
    }
}

loadBookings();
