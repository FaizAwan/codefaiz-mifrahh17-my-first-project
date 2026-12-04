// Shop page: filtering, sorting and rendering the product grid.
const state = { cats: [], skins: [], brands: [], maxPrice: 7000, sort: "featured", ids: null };

function buildCheckboxes(containerId, values, key) {
  const el = document.getElementById(containerId);
  el.innerHTML = values.map(v => `
    <label><input type="checkbox" data-key="${key}" value="${v}"> ${v}</label>
  `).join("");
}

function applyFilters() {
  let list = PRODUCTS.filter(p => {
    if (state.ids && !state.ids.includes(p.id)) return false;
    if (state.cats.length && !state.cats.includes(p.category)) return false;
    if (state.skins.length && !(state.skins.includes(p.skin) || p.skin === "All")) return false;
    if (state.brands.length && !state.brands.includes(p.brand)) return false;
    if (p.price > state.maxPrice) return false;
    return true;
  });

  switch (state.sort) {
    case "low": list.sort((a, b) => a.price - b.price); break;
    case "high": list.sort((a, b) => b.price - a.price); break;
    case "rating": list.sort((a, b) => b.rating - a.rating); break;
  }

  const grid = document.getElementById("productGrid");
  grid.innerHTML = list.length
    ? list.map(productCardHtml).join("")
    : `<div class="empty"><h3>No products match your filters</h3><p>Try clearing some filters.</p></div>`;
  document.getElementById("resultCount").textContent = `${list.length} products`;
}

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(location.search);
  if (params.get("cat")) {
    state.cats = [params.get("cat")];
    document.getElementById("pageTitle").textContent = params.get("cat");
  }
  if (params.get("ids")) {
    state.ids = params.get("ids").split(",").map(Number);
    document.getElementById("pageTitle").textContent = "Shop the Look";
  }

  buildCheckboxes("catFilters", [...new Set(PRODUCTS.map(p => p.category))], "cats");
  buildCheckboxes("skinFilters", ["Oily", "Dry", "Combination"], "skins");
  buildCheckboxes("brandFilters", [...new Set(PRODUCTS.map(p => p.brand))], "brands");

  // Pre-tick category from URL
  document.querySelectorAll('input[data-key="cats"]').forEach(cb => {
    if (state.cats.includes(cb.value)) cb.checked = true;
  });

  document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener("change", () => {
      const key = cb.dataset.key;
      const values = [...document.querySelectorAll(`input[data-key="${key}"]:checked`)].map(i => i.value);
      state[key] = values;
      applyFilters();
    });
  });

  const price = document.getElementById("priceRange");
  const priceVal = document.getElementById("priceVal");
  const updatePrice = () => {
    state.maxPrice = Number(price.value);
    priceVal.textContent = fmt(state.maxPrice);
    applyFilters();
  };
  price.addEventListener("input", updatePrice);
  updatePrice();

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    applyFilters();
  });

  document.getElementById("clearFilters").addEventListener("click", () => {
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    state.cats = []; state.skins = []; state.brands = []; state.ids = null;
    price.value = 7000; updatePrice();
  });

  applyFilters();
});