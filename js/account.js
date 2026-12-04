// Account page: login/register (simulated), orders with tracking, wishlist.
const STEPS = ["Pending", "Confirmed", "Packed", "Shipped", "Delivered"];
let activeTab = "orders";

function renderAccount() {
  const root = document.getElementById("accountRoot");
  const user = Store.getUser();

  if (!user) {
    root.innerHTML = `
      <div class="login-box form-card">
        <h2 style="margin-bottom:6px">Welcome to LuxeGlow</h2>
        <p style="color:var(--muted);margin-bottom:18px">Sign in to track orders and manage your wishlist.</p>
        <form id="loginForm">
          <label style="font-size:.88rem;font-weight:500">Name</label>
          <input type="text" id="lName" placeholder="Your name" style="margin:6px 0 12px">
          <label style="font-size:.88rem;font-weight:500">Email</label>
          <input type="email" id="lEmail" placeholder="you@example.com" required style="margin:6px 0 12px">
          <label style="font-size:.88rem;font-weight:500">Password</label>
          <input type="password" id="lPass" placeholder="••••••" required style="margin:6px 0 18px">
          <button class="btn btn-primary" type="submit" style="width:100%">Sign In</button>
          <p style="font-size:.8rem;color:var(--muted);margin-top:12px">Demo login: any email and password works.</p>
        </form>
      </div>`;
    document.getElementById("loginForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("lEmail").value.trim();
      const name = document.getElementById("lName").value.trim() || email.split("@")[0];
      Store.setUser({ name, email });
      showToast("Welcome, " + name);
      renderAccount();
    });
    return;
  }

  const hash = location.hash.replace("#", "");
  if (hash === "wishlist") activeTab = "wishlist";

  root.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:24px">
      <div>
        <h1 style="font-size:2rem">Hello, ${user.name}</h1>
        <p style="color:var(--muted)">${user.email}</p>
      </div>
      <button class="btn btn-outline btn-small" id="logoutBtn">Sign out</button>
    </div>
    <div class="tabs">
      <button class="tab-btn ${activeTab === "orders" ? "active" : ""}" data-tab="orders">My Orders</button>
      <button class="tab-btn ${activeTab === "wishlist" ? "active" : ""}" data-tab="wishlist">Wishlist</button>
    </div>
    <div id="tabBody"></div>`;

  document.getElementById("logoutBtn").addEventListener("click", () => {
    Store.logout();
    renderAccount();
  });
  document.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => {
    activeTab = b.dataset.tab;
    renderAccount();
  }));

  activeTab === "orders" ? renderOrders() : renderWishlist();
}

function renderOrders() {
  const body = document.getElementById("tabBody");
  const orders = Store.getOrders();
  if (!orders.length) {
    body.innerHTML = `<div class="empty-state"><h3>No orders yet</h3><p>Your orders will appear here.</p><a class="btn btn-primary" href="shop.html">Shop now</a></div>`;
    return;
  }
  body.innerHTML = orders.map(o => {
    const idx = STEPS.indexOf(o.status);
    const pct = (idx / (STEPS.length - 1)) * 84;
    const steps = STEPS.map((s, i) => `
      <div class="step ${i <= idx ? "done" : ""}">
        <div class="dot">${i <= idx ? "✓" : i + 1}</div>${s}
      </div>`).join("");
    return `
    <div class="order-card">
      <div class="order-head">
        <div><strong>Order ${o.id}</strong><div style="color:var(--muted);font-size:.85rem">${new Date(o.date).toLocaleDateString("en-PK")}</div></div>
        <div><span class="pill ${o.status.toLowerCase()}">${o.status}</span> <strong style="margin-left:8px">${fmt(o.total)}</strong></div>
      </div>
      <div class="order-items">${o.items.map(i => `${i.name} (${i.shade}) × ${i.qty}`).join("<br>")}</div>
      <div style="font-size:.85rem;color:var(--muted)">Payment: ${o.payment} · Ship to: ${o.city}</div>
      <div class="tracker">
        <div class="fill" style="width:${pct}%"></div>
        ${steps}
      </div>
    </div>`;
  }).join("");
}

function renderWishlist() {
  const body = document.getElementById("tabBody");
  const ids = Store.getWish();
  if (!ids.length) {
    body.innerHTML = `<div class="empty-state"><h3>Your wishlist is empty</h3><p>Tap the heart on any product to save it.</p><a class="btn btn-primary" href="shop.html">Browse products</a></div>`;
    return;
  }
  body.innerHTML = `<div class="grid">${ids.map(id => productById(id)).filter(Boolean).map(productCardHtml).join("")}</div>`;
}