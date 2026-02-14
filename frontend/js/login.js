import { API_URL } from "./api.js";

const form = document.getElementById("form");
const username = document.getElementById("username");
const password = document.getElementById("password");

form.addEventListener("submit", async e => {
    e.preventDefault();

    const response = await fetch(`${API_URL}/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: username.value,
            password: password.value
        })
    });

    const data = await response.json();

    if (response.ok) {
        localStorage.setItem("token", data.access);
        window.location.href = "index.html";
    } else {
        alert("Invalid credentials");
    }
});