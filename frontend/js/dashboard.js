checkLogin();

function esc(str) {
    const div = document.createElement("div");
    div.appendChild(document.createTextNode(str ?? ""));
    return div.innerHTML;
}

async function loadDashboard() {
    const data = await apiCall("../backend/get_dashboard.php?user_id=" + getUserId());

    if (data.status === "error") {
        console.error("Dashboard error:", data.message);
        return;
    }

    document.getElementById("totalItems").innerText      = data.total_items;
    document.getElementById("expiringSoon").innerText    = data.expiring_soon;
    document.getElementById("expiredItems").innerText    = data.expired_items;
    document.getElementById("smartSuggestions").innerText = data.smart_suggestions;

    const expiryList = document.getElementById("expiryList");
    expiryList.innerHTML = "";

    if (data.expiry_items.length === 0) {
        expiryList.innerHTML = "<p class='empty-text'>No items expiring soon.</p>";
    } else {
        data.expiry_items.forEach(item => {
            const card = document.createElement("div");
            card.className = "mini-card expiry-mini";
            card.innerHTML = `
                <h3>${esc(item.item_name)}</h3>
                <p>Category: ${esc(item.category)}</p>
                <p>Expiry Date: ${esc(item.expiry_date)}</p>
                <p>Expires in ${esc(item.days_left)} day(s)</p>
            `;
            expiryList.appendChild(card);
        });
    }

    const recentItems = document.getElementById("recentItems");
    recentItems.innerHTML = "";

    if (data.recent_items.length === 0) {
        recentItems.innerHTML = "<p class='empty-text'>No recent items added.</p>";
    } else {
        data.recent_items.forEach(item => {
            const card = document.createElement("div");
            card.className = "mini-card";
            card.innerHTML = `
                <h3>${esc(item.item_name)}</h3>
                <p>Category: ${esc(item.category)}</p>
                <p>Quantity: ${esc(item.quantity)} ${esc(item.unit)}</p>
                <p>Type: ${esc(item.item_type)}</p>
            `;
            recentItems.appendChild(card);
        });
    }

    if (data.expiring_soon > 0) {
        const permissionGranted = await askNotificationPermission();
        if (permissionGranted) {
            showNotification("Expiry Reminder", data.expiring_soon + " item(s) are expiring soon.");
        }
    }
}

loadDashboard();
