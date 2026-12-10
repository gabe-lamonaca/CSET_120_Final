(() => {
  "use strict";
  const container = document.getElementById("menu-container");
  if (!container) return;

  let baseMenu = null;
  function renderMenu(data) {
    container.replaceChildren();
    for (const category of data.categories || []) {
      const section = document.createElement("section");
      const heading = document.createElement("h2");
      heading.textContent = category.name;
      section.append(heading);
      for (const item of category.items || []) {
        const card = document.createElement("article");
        card.className = "card";
        if (item.image) {
          const image = document.createElement("img");
          image.src = item.image;
          image.alt = item.name || "";
          image.loading = "lazy";
          image.onerror = () => image.remove();
          card.append(image);
        }
        const details = document.createElement("div");
        details.className = "card-text";
        const name = document.createElement("h3");
        name.textContent = item.name + (item._temporary ? " (temporary)" : "");
        const description = document.createElement("p");
        description.textContent = item.description || "";
        const price = document.createElement("p");
        price.textContent = `$${Number(item.price).toFixed(2)}`;
        details.append(name, description, price);
        card.append(details);
        section.append(card);
      }
      container.append(section);
    }
  }

  function update() {
    if (baseMenu && window.TemporaryMenu) {
      renderMenu(window.TemporaryMenu.apply(baseMenu));
    }
  }

  async function start() {
    try {
      if (!window.MenuAPI || !window.MenuAPI.isConfigured()) {
        throw new Error("The live menu has not been connected yet.");
      }
      baseMenu = await window.MenuAPI.getMenu();
      update();
      if (typeof window.MenuAPI.subscribe === "function") {
        window.MenuAPI.subscribe(menu => { baseMenu = menu; update(); });
      }
      window.addEventListener("temporary-menu-updated", update);
      window.addEventListener("storage", event => {
        if (event.key === "mafia-temporary-menu-v1") update();
      });
    } catch (error) {
      console.error("Menu error:", error);
      container.textContent = "Our menu is temporarily unavailable. Please try again shortly.";
    }
  }
  start();
})();