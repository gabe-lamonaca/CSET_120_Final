(() => {
  "use strict";
  const form = document.getElementById("add-item-form");
  const status = document.getElementById("manager-status");
  if (!form || !window.TemporaryMenu) return;

  const say = (message, error = false) => {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle("is-error", error);
  };

  form.addEventListener("submit", event => {
    event.preventDefault();
    const category = document.getElementById("item-category").value;
    const name = document.getElementById("item-name").value.trim();
    const price = Number(document.getElementById("item-price").value);
    const description = document.getElementById("item-description").value.trim();
    const image = document.getElementById("item-image").value.trim();

    if (!category || !name || !description || !Number.isFinite(price) || price < 0) {
      say("Please enter a category, name, valid price, and description.", true);
      return;
    }

    try {
      window.TemporaryMenu.add(category, {
        name, price: Number(price.toFixed(2)), description, ...(image ? { image } : {})
      });
      form.reset();
      say(`"${name}" was added temporarily. It appears on the customer menu in this browser only.`);
    } catch (error) {
      say(error.message, true);
    }
  });
})();