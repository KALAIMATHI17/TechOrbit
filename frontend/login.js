
const API_URL = "http://localhost:5000/api";

document.getElementById("loginForm").addEventListener("submit", async (event) => {
    event.preventDefault();

    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    message.textContent = "Logging in...";

    try {
        const response = await fetch(`${API_URL}/admin/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ password })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem("adminToken", data.token);
            message.textContent = "Login successful!";
            window.location.href = "dashboard.html";
        } else {
            message.textContent = data.message || "Invalid password";
        }

    } catch (error) {
        message.textContent = "Server connection failed!";
        console.error(error);
    }
});
