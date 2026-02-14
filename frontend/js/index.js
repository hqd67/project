import { API_URL } from "./api.js";

const roomsDiv = document.getElementById("rooms");

fetch(`${API_URL}/rooms/`)
    .then(res => res.json())
    .then(data => {
        data.forEach(room => {
            roomsDiv.innerHTML += `
                <div class="card">
                    <h4>${room.name}</h4>
                    <p>Capacity: ${room.capacity}</p>
                </div>
            `;
        });
    });
