checkLogin();

document.getElementById("addItemForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const item_name    = document.getElementById("item_name").value.trim();
    const category     = document.getElementById("category").value.trim();
    const quantity     = document.getElementById("quantity").value.trim();
    const unit         = document.getElementById("unit").value.trim();
    const purchase_date = document.getElementById("purchase_date").value.trim();

    if (!item_name || !category || !quantity || !unit || !purchase_date) {
        document.getElementById("message").innerText = "Please fill in all required fields.";
        return;
    }

    if (parseInt(quantity) <= 0) {
        document.getElementById("message").innerText = "Quantity must be greater than 0.";
        return;
    }

    const formData = new FormData();
    formData.append("user_id",       getUserId());
    formData.append("item_name",     item_name);
    formData.append("category",      category);
    formData.append("quantity",      quantity);
    formData.append("unit",          unit);
    formData.append("purchase_date", purchase_date);
    let expiryDate = document.getElementById("expiry_date").value;
    if (category === "Vegetable" || category === "Fruit") {
        const d = new Date(purchase_date);
        d.setDate(d.getDate() + 7);
        expiryDate = d.toISOString().split("T")[0];
    }
    formData.append("expiry_date", expiryDate);

    apiCall("../backend/add_item.php", {
        method: "POST",
        body: formData
    })
    .then(data => {
        document.getElementById("message").innerText = data.message;
        if (data.status === "success") {
            document.getElementById("addItemForm").reset();
        }
    });
});

const categorySelect = document.getElementById("category");
if(categorySelect){
categorySelect.addEventListener("change",()=>{
 const g=document.getElementById("expiryGroup");
 if(!g) return;
 g.style.display=(categorySelect.value==="Vegetable"||categorySelect.value==="Fruit")?"none":"block";
});
}
