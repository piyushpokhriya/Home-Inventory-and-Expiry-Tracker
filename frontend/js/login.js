document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email    = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) {
        document.getElementById("message").innerText = "Email and password are required.";
        return;
    }

    const formData = new FormData();
    formData.append("email",    email);
    formData.append("password", password);

    apiCall("../backend/login.php", {
        method: "POST",
        body: formData
    })
    .then(data => {
        document.getElementById("message").innerText = data.message;

        if (data.status === "success") {
            localStorage.setItem("user_id",   data.user_id);
            localStorage.setItem("user_name", data.name);
            window.location.href = "dashboard.html";
        }
    });
});
