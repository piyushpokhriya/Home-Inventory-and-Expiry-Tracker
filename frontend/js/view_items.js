checkLogin();

let allItems = [];

function esc(str) {
    const div = document.createElement("div");
    div.appendChild(document.createTextNode(str ?? ""));
    return div.innerHTML;
}

function loadItems() {
    apiCall("../backend/get_items.php?user_id=" + getUserId())
    .then(items => {
        if (!Array.isArray(items)) {
            document.getElementById("itemsTable").innerHTML =
                `<tr><td colspan="9">Failed to load items.</td></tr>`;
            return;
        }
        allItems = items;
        renderItems(items);
    });
}

function renderItems(items) {
    const table = document.getElementById("itemsTable");
    table.innerHTML = "";

    if (items.length === 0) {
        table.innerHTML = `<tr><td colspan="9">No items found</td></tr>`;
        return;
    }

    items.forEach(item => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${esc(item.id)}</td>
            <td>${esc(item.item_name)}</td>
            <td>${esc(item.category)}</td>
            <td>${esc(item.quantity)}</td>
            <td>${esc(item.unit)}</td>
            <td>${esc(item.purchase_date)}</td>
            <td>${esc(item.expiry_date)}</td>
            <td>${esc(item.item_type)}</td>
            <td>
                <button class="btn-edit">Edit</button>
                <button class="btn-delete">Delete</button>
            </td>
        `;
        tr.querySelector(".btn-edit").addEventListener("click", () => editItem(item.id));
        tr.querySelector(".btn-delete").addEventListener("click", () => deleteItem(item.id));
        table.appendChild(tr);
    });
}

function filterItems() {
    const searchValue  = document.getElementById("searchInput").value.toLowerCase();
    const categoryValue = document.getElementById("categoryFilter").value;
    const typeValue    = document.getElementById("typeFilter").value;

    const filtered = allItems.filter(item => {
        const matchesSearch   = item.item_name.toLowerCase().includes(searchValue);
        const matchesCategory = categoryValue === "" || item.category === categoryValue;
        const matchesType     = typeValue === "" || item.item_type === typeValue;
        return matchesSearch && matchesCategory && matchesType;
    });

    renderItems(filtered);
}

document.getElementById("searchInput").addEventListener("keyup", filterItems);
document.getElementById("categoryFilter").addEventListener("change", filterItems);
document.getElementById("typeFilter").addEventListener("change", filterItems);

function editItem(id) {
    window.location.href = "edit_item.html?id=" + id;
}

function deleteItem(id) {
    if (!confirm("Are you sure you want to delete this item?")) return;

    const formData = new FormData();
    formData.append("id", id);
    formData.append("user_id", getUserId());

    apiCall("../backend/delete_item.php", {
        method: "POST",
        body: formData
    })
    .then(data => {
        alert(data.message);
        loadItems();
    });
}

loadItems();
