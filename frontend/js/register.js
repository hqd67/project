import { API_URL } from "./api.js";

document.getElementById("form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const response = await fetch(`${API_URL}/register/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: username,
            email: email,
            password: password
        })
    });

    const data = await response.json();
    console.log(data);   

    if (response.ok) {
        alert("Registered successfully!");
        window.location.href = "login.html";
    } else {
        alert("Error: " + JSON.stringify(data));
    }
});
