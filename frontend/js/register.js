document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name     = document.getElementById("name").value.trim();
    const email    = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!name || !email || !password) {
        document.getElementById("message").innerText = "All fields are required.";
        return;
    }

    if (password.length < 6) {
        document.getElementById("message").innerText = "Password must be at least 6 characters.";
        return;
    }

    const formData = new FormData();
    formData.append("name",     name);
    formData.append("email",    email);
    formData.append("password", password);

    apiCall("../backend/register.php", {
        method: "POST",
        body: formData
    })
    .then(data => {
        document.getElementById("message").innerText = data.message;

        if (data.status === "success") {
            window.location.href = "login.html";
        }
    });
});
