// default admin credentials
const adminUsername = "admin";
const adminPassword = "admin123";

const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === adminUsername && password === adminPassword) {
        alert("Sign in successful!");
        window.location.href = "main.html";
    } else {
        alert("Wrong username or password. Please try again.");
    }
});
