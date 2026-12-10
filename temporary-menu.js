/* Temporary menu changes shared by manager and customer pages.
   Changes are stored in this browser's localStorage, NOT in Supabase/database. */
(() => {
  "use strict";
  const STORAGE_KEY = "mafia-temporary-menu-v1";
  const EMPTY = { additions: [], removals: [] };

  function readChanges() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      return {
        additions: Array.isArray(parsed?.additions) ? parsed.additions : [],
        removals: Array.isArray(parsed?.removals) ? parsed.removals : []
      };
    } catch {
      return structuredClone(EMPTY);
    }
  }

  function writeChanges(changes) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(changes));
    window.dispatchEvent(new CustomEvent("temporary-menu-updated", { detail: changes }));
  }

  function itemKey(categoryName, item) {
    return `${String(categoryName).trim().toLowerCase()}::${String(item.name || "").trim().toLowerCase()}`;
  }

  function apply(baseMenu) {
    const changes = readChanges();
    const hidden = new Set(changes.removals);
    const result = {
      ...baseMenu,
      categories: (baseMenu.categories || []).map(category => ({
        ...category,
        items: (category.items || []).filter(item => !hidden.has(itemKey(category.name, item)))
      }))
    };

    for (const added of changes.additions) {
      let category = result.categories.find(c => c.name === added.category);
      if (!category) {
        category = { name: added.category, items: [] };
        result.categories.push(category);
      }
      category.items.push({ ...added.item, _temporary: true });
    }
    return result;
  }

  window.TemporaryMenu = {
    getChanges: readChanges,
    apply,
    add(category, item) {
      const changes = readChanges();
      const duplicate = changes.additions.some(entry =>
        entry.category === category && entry.item.name.toLowerCase() === item.name.toLowerCase()
      );
      if (duplicate) throw new Error("A temporary item with that name already exists in this category.");
      changes.additions.push({
        id: `temp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        category,
        item
      });
      writeChanges(changes);
    },
    remove(category, item) {
      const changes = readChanges();
      const key = itemKey(category, item);
      if (item._temporary) {
        changes.additions = changes.additions.filter(entry =>
          !(entry.category === category && entry.item.name.toLowerCase() === String(item.name).toLowerCase())
        );
      } else if (!changes.removals.includes(key)) {
        changes.removals.push(key);
      }
      writeChanges(changes);
    },
    restore(category, item) {
      const changes = readChanges();
      const key = itemKey(category, item);
      changes.removals = changes.removals.filter(value => value !== key);
      writeChanges(changes);
    },
    clear() { writeChanges(structuredClone(EMPTY)); },
    itemKey
  };
})();