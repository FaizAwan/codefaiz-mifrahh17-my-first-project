// Shared header, footer, WhatsApp button and toast. Injected on every page.
const fmt = (n) => "Rs. " + Number(n).toLocaleString("en-PK");

function renderLayout(activePage) {
  const links = [
    ["index.html", "Home"],
    ["shop.html", "Shop"],
    ["videos.html", "Videos"],
    ["account.html", "Account"]
  ];
  const navHtml = links.map(([href, label]) =>
    `<a href="${href}" class="${activePage === href ? "active" : ""}">${label}</a>`
  ).join("");

  const header = `
  <div class="promo-banner" id="promoBanner"></div>
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="logo">Luxe<span>Glow</span></a>
      <button class="menu-toggle" id="menuToggle" aria-label="Toggle menu">☰</button>
      <nav class="nav" id="mainNav">${navHtml}</nav>
      <div class="nav-icons">
        <a href="account.html#wishlist" title="Wishlist">♡</a>
        <a href="cart.html" title="Cart">🛍 <span class="cart-count" id="cartCount">0</span></a>
      </div>
    </div>
  </header>`;

  const footer = `
  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <h4>LuxeGlow</h4>
        <p>Luxury beauty and cosmetics, curated for every shade of you.</p>
      </div>
      <div>
        <h4>Shop</h4>
        <a href="shop.html">Lips</a><a href="shop.html">Face</a><a href="shop.html">Eyes</a><a href="shop.html">Skincare</a>
      </div>
      <div>
        <h4>Help</h4>
        <a href="account.html">Order tracking</a><a href="cart.html">Checkout</a><a href="#">Returns</a>
      </div>
      <div>
        <h4>Contact</h4>
        <p>WhatsApp: +92 300 1234567</p>
        <p>Mon – Sat, 10am – 8pm</p>
      </div>
    </div>
    <div class="container footer-bottom">© ${new Date().getFullYear()} LuxeGlow. All rights reserved.</div>
  </footer>
  <a class="wa-float" href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener" title="Chat on WhatsApp">💬</a>
  <div class="toast" id="toast"></div>`;

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);

  document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("open");
  });
  updateCartCount();
  const banner = document.getElementById("promoBanner");
  banner.innerHTML = Store.getBanner();
}

function updateCartCount() {
  const el = document.getElementById("cartCount");
  if (el) el.textContent = Store.cartCount();
}

function showToast(message) {
  const t = document.getElementById("toast");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove("show"), 2200);
}

function productById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function productCardHtml(p) {
  const wished = Store.isWished(p.id);
  const stars = "★".repeat(Math.round(p.rating)) + "☆".repeat(5 - Math.round(p.rating));
  const firstShade = p.shades[0];
  return `
  <article class="product-card">
    <div class="product-img">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
      <button class="wish-btn ${wished ? "active" : ""}" data-wish="${p.id}" aria-label="Add to wishlist">${wished ? "♥" : "♡"}</button>
      <a href="product.html?id=${p.id}"><img src="${firstShade.img}" alt="${p.name}" loading="lazy"></a>
    </div>
    <div class="product-body">
      <span class="product-brand">${p.brand}</span>
      <a href="product.html?id=${p.id}" class="product-name">${p.name}</a>
      <span class="rating">${stars} <small>(${p.reviews})</small></span>
      <span class="product-price">${fmt(p.price)}${p.oldPrice > p.price ? `<s>${fmt(p.oldPrice)}</s>` : ""}</span>
      <button class="btn btn-primary" data-add="${p.id}">Add to Cart</button>
    </div>
  </article>`;
}

// Global handlers for wishlist and add-to-cart buttons on any product card.
document.addEventListener("click", (e) => {
  const wishBtn = e.target.closest("[data-wish]");
  if (wishBtn) {
    const id = Number(wishBtn.dataset.wish);
    const added = Store.toggleWish(id);
    wishBtn.classList.toggle("active", added);
    wishBtn.textContent = added ? "♥" : "♡";
    showToast(added ? "Added to wishlist" : "Removed from wishlist");
  }
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) {
    const p = productById(Number(addBtn.dataset.add));
    const shade = p.shades[0].name;
    if (Store.getShadeStock(p, p.shades[0]) <= 0) {
      showToast("Sorry, this shade is out of stock");
      return;
    }
    Store.addToCart(p.id, shade, 1);
    updateCartCount();
    showToast("Added to cart");
  }
});