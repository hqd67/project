export function getToken() {
    return localStorage.getItem("access");
}

export function logout() {
    localStorage.removeItem("access");
    window.location.href = "index.html";
}

export function requireAuth() {
    if (!getToken()) {
        alert("Please login first");
        window.location.href = "login.html";
    }
}

export function renderAuthLinks() {
    const token = getToken();
    const container = document.getElementById("auth-links");

    if (!container) return;

    if (token) {
        container.innerHTML = `
            <a href="my-bookings.html">My Bookings</a>
            <a href="#" onclick="logout()">Logout</a>
        `;
    } else {
        container.innerHTML = `
            <a href="login.html">Login</a>
            <a href="register.html">Register</a>
        `;
    }
}
