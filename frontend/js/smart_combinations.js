checkLogin();

function esc(str) {
    const div = document.createElement("div");
    div.appendChild(document.createTextNode(str ?? ""));
    return div.innerHTML;
}

apiCall("../backend/get_combinations.php?user_id=" + getUserId())
.then(data => {
    const box = document.getElementById("combinationList");
    box.innerHTML = "";

    if (!Array.isArray(data) || data.length === 0) {
      box.innerHTML = `
<div class="empty-box">

    <div class="empty-icon"></div>

    <h2>No Suggestions Available</h2>

    <p>
        Add more inventory items to unlock
        smart combination recommendations.
    </p>

    <a href="add_item.html" class="add-item-btn">
        Add More Items
    </a>

</div>
`;
return;
       
    }

    data.forEach(combo => {
        const items = combo.required_items.split(",").map(i => i.trim());

        const card = document.createElement("div");
        card.className = "simple-combo-card";

        const ul = document.createElement("ul");
        items.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            ul.appendChild(li);
        });

        const header = document.createElement("div");
header.className = "combo-header";

const title = document.createElement("h2");
title.textContent = combo.combination_name;

const badge = document.createElement("span");
badge.className = "combo-badge";
badge.textContent = "Ready";

header.appendChild(title);
header.appendChild(badge);

const subtitle = document.createElement("p");
subtitle.className = "combo-subtitle";
subtitle.textContent = "Ingredients Available";

const status = document.createElement("p");
status.className = "combo-status";
status.innerHTML = "Ready to Prepare";

card.appendChild(header);
card.appendChild(subtitle);
card.appendChild(ul);
card.appendChild(status);
        box.appendChild(card);
    }); 
});
