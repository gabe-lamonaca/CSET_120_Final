(() => {
  "use strict";
  const container = document.getElementById("delete-menu");
  const status = document.getElementById("delete-status");
  if (!container || !window.TemporaryMenu) return;

  const say = message => { if (status) status.textContent = message; };

  function button(label, action, className = "secondary-button") {
    const el = document.createElement("button");
    el.type = "button";
    el.textContent = label;
    el.className = className;
    el.addEventListener("click", action);
    return el;
  }

  function render(menu) {
    container.replaceChildren();
    let count = 0;
    for (const category of menu.categories || []) {
      const section = document.createElement("section");
      const heading = document.createElement("h2");
      heading.textContent = category.name;
      section.append(heading);

      for (const item of category.items || []) {
        count++;
        const card = document.createElement("article");
        card.className = "card";
        const details = document.createElement("div");
        details.className = "card-text";
        const name = document.createElement("h3");
        name.textContent = item.name + (item._temporary ? " (temporary)" : "");
        const description = document.createElement("p");
        description.textContent = item.description || "";
        const price = document.createElement("p");
        price.textContent = `$${Number(item.price).toFixed(2)}`;
        const remove = button("Remove temporarily", () => {
          window.TemporaryMenu.remove(category.name, item);
          refresh();
          say(`"${item.name}" is temporarily hidden from the customer menu.`);
        });
        details.append(name, description, price, remove);
        card.append(details);
        section.append(card);
      }
      if (section.children.length > 1) container.append(section);
    }

    const changes = window.TemporaryMenu.getChanges();
    const tools = document.createElement("section");
    tools.className = "manager-toolbar";
    const title = document.createElement("h2");
    title.textContent = "Temporary changes";
    const explanation = document.createElement("p");
    explanation.textContent = `${changes.additions.length} temporary addition(s), ${changes.removals.length} temporary removal(s).`;
    const restore = button("Restore all original items and clear temporary additions", () => {
      if (!confirm("Clear every temporary change and show the original menu again?")) return;
      window.TemporaryMenu.clear();
      refresh();
      say("All temporary changes have been cleared.");
    });
    tools.append(title, explanation, restore);
    container.append(tools);

    if (!count) {
      const empty = document.createElement("p");
      empty.textContent = "No menu items are currently visible.";
      container.prepend(empty);
    }
  }

  let baseMenu = null;
  function refresh() {
    if (baseMenu) render(window.TemporaryMenu.apply(baseMenu));
  }

  async function load() {
    try {
      if (!window.MenuAPI) throw new Error("Menu connection scripts were not found.");
      baseMenu = await window.MenuAPI.getMenu();
      refresh();
      if (typeof window.MenuAPI.subscribe === "function") {
        window.MenuAPI.subscribe(menu => { baseMenu = menu; refresh(); });
      }
      window.addEventListener("temporary-menu-updated", refresh);
      window.addEventListener("storage", event => {
        if (event.key === "mafia-temporary-menu-v1") refresh();
      });
      say("Temporary menu editor ready. Changes do not publish to the database.");
    } catch (error) {
      say(error.message);
    }
  }
  load();
})();