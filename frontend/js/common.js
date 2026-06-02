async function apiCall(url, options = {}) {
    try {
        const response = await fetch(url, options);
        return await response.json();
    } catch (err) {
        console.error("API call failed:", err);
        return { status: "error", message: "Server error. Please try again." };
    }
}

function getUserId() {
    return localStorage.getItem("user_id");
}

function checkLogin() {
    if (!getUserId()) {
        window.location.href = "login.html";
    }
}

function logout() {
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_name");
    window.location.href = "login.html";
}


function loadNavbar() {

    const navbar = document.getElementById("navbar");

    if (!navbar) return;

    navbar.innerHTML = `

<div class="navbar">

    <div class="logo">
        Home Inventory and Expiry Tracker
    </div>

    <div class="nav-links">

        <a href="dashboard.html">Dashboard</a>

        <a href="add_item.html">Add Item</a>

        <a href="view_items.html">Inventory</a>

        <a href="expiry_alerts.html">Alerts</a>

        <a href="smart_combinations.html">Suggestions</a>

        <a class="logout-link" href="#" onclick="logout()">
    Logout
</a>

    </div>

</div>

`;
}

document.addEventListener("DOMContentLoaded", loadNavbar);
