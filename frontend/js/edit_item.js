checkLogin();

const params = new URLSearchParams(window.location.search);
const itemId = params.get("id");

if (!itemId) {
    document.getElementById("message").innerText = "No item ID provided.";
} else {
    apiCall(
        "../backend/get_single_item.php?id=" + itemId + "&user_id=" + getUserId()
    )
    .then(item => {
        if (!item || item.status === "error") {
            document.getElementById("message").innerText = "Item not found.";
            return;
        }

        document.getElementById("item_id").value   = item.id;
        document.getElementById("item_name").value = item.item_name;
        document.getElementById("category").value  = item.category;
        document.getElementById("quantity").value  = item.quantity;
    });
}

document.getElementById("editItemForm")
.addEventListener("submit", function(e) {
    e.preventDefault();

    const item_name = document.getElementById("item_name").value.trim();
    const category  = document.getElementById("category").value.trim();
    const quantity  = document.getElementById("quantity").value.trim();

    if (!item_name || !category || !quantity) {
        document.getElementById("message").innerText = "All fields are required.";
        return;
    }

    const formData = new FormData();
    formData.append("id",        document.getElementById("item_id").value);
    formData.append("user_id",   getUserId());
    formData.append("item_name", item_name);
    formData.append("category",  category);
    formData.append("quantity",  quantity);

    apiCall("../backend/update_item.php", {
        method: "POST",
        body: formData
    })
    .then(data => {
        document.getElementById("message").innerText = data.message;

        if (data.status === "success") {
            setTimeout(() => {
                window.location.href = "view_items.html";
            }, 1000);
        }
    });
});
