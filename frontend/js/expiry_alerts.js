checkLogin();

function esc(str) {
  const div = document.createElement("div");
  div.appendChild(document.createTextNode(str ?? ""));
  return div.innerHTML;
}

apiCall("../backend/get_expiry_alerts.php?user_id=" + getUserId())
  .then((data) => {
    if (data.status === "error") {
      console.error("Expiry alerts error:", data.message);
      return;
    }

    const expiryBox = document.getElementById("expiryAlerts");

    if (data.expiring_items.length === 0) {
      expiryBox.innerHTML = `
<div class="empty-box">

    <div class="empty-icon">:)</div>

    <h3>No Expiry Alerts</h3>

    <p>
        Great! None of your items are expiring soon.
    </p>

</div>
`;
    } else {
      data.expiring_items.forEach((item) => {
        const card = document.createElement("div");
        card.className = "mini-card expiry-mini";
        card.innerHTML = `
<div class="alert-header">

    <h3>${esc(item.item_name)}</h3>

    <span class="expiry-badge">
        ${esc(item.days_left)} day(s)
    </span>

</div>

<p><strong>Category:</strong> ${esc(item.category)}</p>

<p><strong>Expiry Date:</strong> ${esc(item.expiry_date)}</p>
`;
        expiryBox.appendChild(card);
      });
    }
  })
  .catch((error) => {
    console.error("Failed to load expiry alerts:", error);
  });
