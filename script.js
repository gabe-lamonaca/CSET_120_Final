    const restaurantMenu = "mafiaMenu";
    const catOrder = ["Starters", "Mains", "Desserts", "Drinks"];

    // Starter menu used the first time the page is opened
    const setMenu = [
        { id: "d1", name: "Garlic Bread", category: "Starters", price: 6.50, description: "Toasted ciabatta with garlic butter and parsley" },
        { id: "d2", name: "Fried Calamari", category: "Starters", price: 11.00, description: "Served with marinara and lemon" },
        { id: "d3", name: "Spaghetti & Meatballs", category: "Mains", price: 18.00, description: "Nonna's recipe, slow-cooked sugo" },
        { id: "d4", name: "Chicken Parmigiana", category: "Mains", price: 21.00, description: "Breaded cutlet, mozzarella, side of linguine" },
        { id: "d5", name: "Cannoli", category: "Desserts", price: 7.00, description: "Sweet ricotta, pistachio, chocolate chips" },
        { id: "d6", name: "Espresso", category: "Drinks", price: 3.50, description: "" }
    ];

    function loadMenu() {
        try {
            const saved = localStorage.getItem(restaurantMenu);
            if (saved) return JSON.parse(saved);
        } catch (e) {}
        return setMenu.slice();
    }

    function saveMenu() {
        try {
            localStorage.setItem(restaurantMenu, JSON.stringify(menu));
        } catch (e) {}
    }

    let menu = loadMenu();

    const favList = document.getElementById("favoriteList")
    const menuList = document.getElementById("menuList");
    const itemCount = document.getElementById("itemCount");
    const form = document.getElementById("addForm");
    const formMsg = document.getElementById("formMsg");

    function formatPrice(price) {
        return "$" + Number(price).toFixed(2);
    }

    function renderMenu() {
        menuList.innerHTML = "";
        itemCount.textContent = menu.length + (menu.length === 1 ? " item" : " items");

        if (menu.length === 0) {
            const empty = document.createElement("p");
            empty.className = "emptyMsg";
            empty.textContent = "The menu is empty. Add your first dish!";
            menuList.appendChild(empty);
            return;
        }

        // Show categories in a fixed order, then any others
        const categories = catOrder.concat(
            [new Set(menu.map(i => i.category))].filter(c => !catOrder.includes(c))
        );

        categories.forEach(category => {
            const items = menu.filter(i => i.category === category);
            if (items.length === 0) return;

            const title = document.createElement("h5");
            title.className = "categoryTitle";
            title.textContent = category;
            menuList.appendChild(title);

            items.forEach(item => {
                const row = document.createElement("div");
                row.className = "menuItem";

                const info = document.createElement("div");
                info.className = "itemInfo";

                const name = document.createElement("p");
                name.className = "itemName";
                name.textContent = item.name;
                info.appendChild(name);

                if (item.description) {
                    const desc = document.createElement("p");
                    desc.className = "itemDesc";
                    desc.textContent = item.description;
                    info.appendChild(desc);
                }

                const price = document.createElement("span");
                price.className = "itemPrice";
                price.textContent = formatPrice(item.price);

                const del = document.createElement("button");
                del.className = "deleteBtn";
                del.type = "button";
                del.title = "Delete " + item.name;
                del.innerHTML = '<ion-icon name="trash-outline"></ion-icon>';
                del.addEventListener("click", () => deleteItem(item.id, item.name));

                const favorite = document.createElement("button");
                favorite.className = "favoriteBtn";
                favorite.type = "button";
                favorite.title = "Favorite " + item.name;
                favorite.innerHTML = '<ion-icon name="star-outline"></ion-icon>';
                

                row.appendChild(info);
                row.appendChild(price);
                row.appendChild(del);
                row.appendChild(favorite);
                menuList.appendChild(row);
            });
        });
    }

    // function showMessage(text) {
    //     formMsg.textContent = text;
    //     clearTimeout(showMessage.timer);
    //     showMessage.timer = setTimeout(() => formMsg.textContent = "", 2500);
    // }

    function deleteItem(id, name) {
        if (!confirm('Remove "' + name + '" from the menu?')) return;
        menu = menu.filter(i => i.id !== id);
        saveMenu();
        renderMenu();
        // showMessage('"' + name + '" removed.');
    }

// const favButton = document.getElementsByClassName("favoriteBtn");
// const rowFav = document.getElementsByClassName("row")
// const favs = document.getElementById("favoriteList")

// favButton.addEventListener('click', () =>{
//     favs.appendChild(rowFav)
// })

    form.addEventListener("submit", e => {
        e.preventDefault();

        const name = document.getElementById("itemName").value.trim();
        const price = parseFloat(document.getElementById("itemPrice").value);
        const category = document.getElementById("itemCategory").value;
        const description = document.getElementById("itemDesc").value.trim();

        if (!name || isNaN(price) || price < 0) {
            showMessage("Please enter a name and a valid price.");
            return;
        }

        menu.push({
            id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
            name: name,
            category: category,
            price: price,
            description: description
        });

        saveMenu();
        renderMenu();
        form.reset();
        // showMessage('"' + name + '" added to ' + category + '.');
    });

    renderMenu();


