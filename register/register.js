document.getElementById("formContainer").addEventListener("submit", (e) => {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    // ---------- validation ----------
    if (name === "" || mobile === "" || email === "" || password === "") {
        error.textContent = "Please fill in all the fields.";
        return;
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
        error.textContent = "Enter a valid 10 digit mobile number.";
        return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
        error.textContent = "Enter a valid email address.";
        return;
    }
    if (password.length < 6) {
        error.textContent = "Password must be at least 6 characters.";
        return;
    }

    // ---------- save user ----------
    let userData = {
        userName: name,
        userEmail: email,
        userPassword: password,
        userMobile: mobile
    };

    localStorage.setItem("userData", JSON.stringify(userData));
    window.location.href = "../login/login.html";
});
