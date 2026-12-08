// If already logged in, go straight to home
if (localStorage.getItem("loggedIn") === "true") {
    window.location.href = "../home/index.html";
}

document.getElementById("formContainer").addEventListener("submit", (e) => {
    e.preventDefault();

    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    // userData is saved by the register page.
    // It is null if nobody has registered yet (this used to crash the old code).
    let user = JSON.parse(localStorage.getItem("userData"));

    if (!user) {
        error.textContent = "No account found. Please register first.";
        return;
    }

    if (user.userEmail === email && user.userPassword === password) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "../home/index.html";
    } else {
        error.textContent = "Invalid email or password.";
    }
});
