// Product detail: shade swatches, quantity, stock and add to cart.
let currentProduct = null;
let currentShade = null;
let currentQty = 1;

function renderProduct() {
  const p = currentProduct;
  const shade = currentShade;
  const stock = Store.getShadeStock(p, shade);
  const outOfStock = stock <= 0;
  const lowStock = stock > 0 && stock <= 5;

  const stockText = outOfStock
    ? `<p class="stock-note low">Out of stock</p>`
    : lowStock
      ? `<p class="stock-note low">Only ${stock} left in this shade!</p>`
      : `<p class="stock-note">In stock (${stock} available)</p>`;

  const swatches = p.shades.map(s => `
    <span class="swatch ${s.name === shade.name ? "active" : ""}"
          style="background:${s.color}" title="${s.name}"
          data-shade="${s.name}"></span>`).join("");

  document.getElementById("detail").innerHTML = `
    <div class="detail-img"><img id="mainImg" src="${shade.img}" alt="${p.name} - ${shade.name}"></div>
    <div class="detail-info">
      <span class="product-brand">${p.brand}</span>
      <h1>${p.name}</h1>
      <span class="rating">${"★".repeat(Math.round(p.rating))} <small>${p.rating} (${p.reviews} reviews)</small></span>
      <div class="price">${fmt(p.price)} ${p.oldPrice > p.price ? `<s style="color:#a39a95;font-size:1rem">${fmt(p.oldPrice)}</s>` : ""}</div>
      <p>${p.description}</p>

      <div class="swatch-label">Shade: <strong id="shadeName">${shade.name}</strong></div>
      <div class="swatches">${swatches}</div>

      ${stockText}

      <div class="qty">
        <button id="minus" aria-label="Decrease">−</button>
        <span id="qtyVal">${currentQty}</span>
        <button id="plus" aria-label="Increase">+</button>
      </div>

      <div class="detail-actions">
        <button class="btn btn-primary" id="addBtn" ${outOfStock ? "disabled" : ""}>Add to Cart</button>
        <a class="btn btn-outline" href="cart.html">Buy Now</a>
        <button class="btn btn-outline" id="wishBtn">${Store.isWished(p.id) ? "♥ Wishlisted" : "♡ Wishlist"}</button>
      </div>
      <p style="margin-top:18px;font-size:.88rem;color:var(--muted)">Free delivery on orders above ${fmt(FREE_SHIPPING_ABOVE)} · Cash on Delivery available</p>
    </div>`;

  bindDetailEvents(stock);
}

function bindDetailEvents(stock) {
  document.querySelectorAll(".swatch").forEach(sw => {
    sw.addEventListener("click", () => {
      currentShade = currentProduct.shades.find(s => s.name === sw.dataset.shade);
      currentQty = 1;
      renderProduct();
    });
  });

  document.getElementById("minus").addEventListener("click", () => {
    if (currentQty > 1) { currentQty--; document.getElementById("qtyVal").textContent = currentQty; }
  });
  document.getElementById("plus").addEventListener("click", () => {
    if (currentQty < stock) { currentQty++; document.getElementById("qtyVal").textContent = currentQty; }
    else showToast("Maximum available stock reached");
  });

  document.getElementById("addBtn").addEventListener("click", () => {
    Store.addToCart(currentProduct.id, currentShade.name, currentQty);
    updateCartCount();
    showToast(`${currentQty} × ${currentProduct.name} added to cart`);
  });

  document.getElementById("wishBtn").addEventListener("click", (e) => {
    const added = Store.toggleWish(currentProduct.id);
    e.target.textContent = added ? "♥ Wishlisted" : "♡ Wishlist";
    showToast(added ? "Added to wishlist" : "Removed from wishlist");
  });

  // Swap the main image when a shade is picked (already rendered above)
  // Re-init slider for product page
  const ba = document.getElementById("productBA");
  if (ba && !ba.dataset.ready) { initBeforeAfter(ba); ba.dataset.ready = "1"; }
}

document.addEventListener("DOMContentLoaded", () => {
  const id = Number(new URLSearchParams(location.search).get("id")) || 1;
  currentProduct = productById(id);
  if (!currentProduct) {
    document.getElementById("detail").innerHTML = `<div class="empty-state"><h3>Product not found</h3><a class="btn btn-primary" href="shop.html">Back to shop</a></div>`;
    return;
  }
  currentShade = currentProduct.shades[0];
  renderProduct();
  document.getElementById("baSection").style.display = "block";
  document.title = currentProduct.name + " | LuxeGlow";
});