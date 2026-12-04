// Admin panel (demo): login, dashboard, orders, products & stock,
// banners, promo codes and blocked numbers. Data saved to localStorage.
const ADMIN = { email: "admin@luxeglow.pk", password: "admin123" };
let adminTab = "dashboard";

function initAdmin() {
  if (sessionStorage.getItem("lg_admin") === "1") renderAdmin();
  else renderLogin();
}

function renderLogin() {
  document.getElementById("adminRoot").innerHTML = `
    <div class="login-box form-card">
      <h2 style="margin-bottom:6px">Admin Login</h2>
      <p style="color:var(--muted);margin-bottom:18px">Store management panel</p>
      <form id="adminLogin">
        <input type="email" id="aEmail" placeholder="Email" required style="margin-bottom:12px">
        <input type="password" id="aPass" placeholder="Password" required style="margin-bottom:18px">
        <button class="btn btn-primary" style="width:100%">Login</button>
        <p style="font-size:.82rem;color:var(--muted);margin-top:12px">Demo: admin@luxeglow.pk / admin123</p>
        <div class="msg err" id="aErr"></div>
      </form>
    </div>`;
  document.getElementById("adminLogin").addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = document.getElementById("aEmail").value === ADMIN.email &&
               document.getElementById("aPass").value === ADMIN.password;
    if (ok) { sessionStorage.setItem("lg_admin", "1"); renderAdmin(); }
    else document.getElementById("aErr").textContent = "Invalid credentials";
  });
}

function renderAdmin() {
  document.getElementById("adminRoot").innerHTML = `
    <div class="admin-wrap" style="border-radius:var(--radius);overflow:hidden;border:1px solid var(--border)">
      <aside class="admin-side">
        <h3>LuxeGlow Admin</h3>
        <button data-tab="dashboard">📊 Dashboard</button>
        <button data-tab="orders">📦 Orders</button>
        <button data-tab="products">💄 Products & Stock</button>
        <button data-tab="content">🎬 Banners & Videos</button>
        <button data-tab="promos">🏷 Promo Codes</button>
        <button data-tab="customers">👥 Customers & Staff</button>
        <button id="adminLogout" style="margin-top:20px;color:#f5a7a7">⎋ Logout</button>
      </aside>
      <section class="admin-main" id="adminMain"></section>
    </div>`;

  document.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => {
    adminTab = b.dataset.tab; renderAdmin();
  }));
  document.getElementById("adminLogout").addEventListener("click", () => {
    sessionStorage.removeItem("lg_admin"); renderLogin();
  });
  document.querySelectorAll(".admin-side [data-tab]").forEach(b => {
    b.classList.toggle("active", b.dataset.tab === adminTab);
  });

  const main = document.getElementById("adminMain");
  const views = { dashboard: viewDashboard, orders: viewOrders, products: viewProducts,
                  content: viewContent, promos: viewPromos, customers: viewCustomers };
  views[adminTab](main);
}

function viewDashboard(main) {
  const orders = Store.getOrders();
  const today = new Date().toDateString();
  const todaySales = orders.filter(o => new Date(o.date).toDateString() === today)
                           .reduce((s, o) => s + o.total, 0);
  const totalSales = orders.reduce((s, o) => s + o.total, 0);

  const sold = {};
  orders.forEach(o => o.items.forEach(i => sold[i.name] = (sold[i.name] || 0) + i.qty));
  const top = Object.entries(sold).sort((a, b) => b[1] - a[1]).slice(0, 5);

  const lowStock = [];
  PRODUCTS.forEach(p => p.shades.forEach(s => {
    const q = Store.getShadeStock(p, s);
    if (q <= 5) lowStock.push({ name: p.name, shade: s.name, qty: q });
  }));

  main.innerHTML = `
    <h2 style="margin-bottom:20px">Dashboard</h2>
    <div class="stats">
      <div class="stat"><small>Today's sales</small><strong>${fmt(todaySales)}</strong></div>
      <div class="stat"><small>Total sales</small><strong>${fmt(totalSales)}</strong></div>
      <div class="stat"><small>Total orders</small><strong>${orders.length}</strong></div>
      <div class="stat"><small>Low-stock shades</small><strong>${lowStock.length}</strong></div>
    </div>
    <div class="grid" style="grid-template-columns:1fr 1fr;gap:20px">
      <div class="admin-form">
        <h3>Top-selling items</h3>
        ${top.length ? `<ul style="list-style:none">${top.map(([n, q]) => `<li style="padding:6px 0;border-bottom:1px solid var(--border)">${n} <strong style="float:right">${q} sold</strong></li>`).join("")}</ul>` : "<p style='color:var(--muted)'>No sales yet.</p>"}
      </div>
      <div class="admin-form">
        <h3>Low-stock alerts</h3>
        ${lowStock.length ? `<ul style="list-style:none">${lowStock.map(l => `<li style="padding:6px 0;border-bottom:1px solid var(--border)">${l.name} – ${l.shade} <span class="pill low" style="float:right">${l.qty} left</span></li>`).join("")}</ul>` : "<p style='color:var(--muted)'>All shades well stocked.</p>"}
      </div>
    </div>`;
}

function viewOrders(main) {
  const orders = Store.getOrders();
  const statuses = STEPS;
  main.innerHTML = `
    <h2 style="margin-bottom:20px">Orders</h2>
    ${orders.length ? `
    <table>
      <thead><tr><th>ID</th><th>Customer</th><th>City</th><th>Payment</th><th>Total</th><th>Status</th><th>Update</th></tr></thead>
      <tbody>
        ${orders.map(o => `
        <tr>
          <td>${o.id}</td>
          <td>${o.customer}<br><small style="color:var(--muted)">${o.phone}</small></td>
          <td>${o.city}</td>
          <td>${o.payment}</td>
          <td>${fmt(o.total)}</td>
          <td><span class="pill ${o.status.toLowerCase()}">${o.status}</span></td>
          <td>
            <select data-order="${o.id}">
              ${statuses.map(s => `<option ${s === o.status ? "selected" : ""}>${s}</option>`).join("")}
            </select>
            <div class="row-actions" style="margin-top:6px">
              <button class="btn btn-outline btn-small" data-print="${o.id}">Print slip</button>
              <button class="btn btn-danger btn-small" data-block="${o.phone}">Block number</button>
            </div>
          </td>
        </tr>`).join("")}
      </tbody>
    </table>` : "<p style='color:var(--muted)'>No orders yet. Place one from the storefront.</p>"}`;

  main.querySelectorAll("[data-order]").forEach(sel => sel.addEventListener("change", () => {
    Store.updateOrderStatus(sel.dataset.order, sel.value);
    showToast("Order status updated");
    renderAdmin();
  }));
  main.querySelectorAll("[data-print]").forEach(b => b.addEventListener("click", () => {
    const o = orders.find(x => x.id === b.dataset.print);
    printSlip(o);
  }));
  main.querySelectorAll("[data-block]").forEach(b => b.addEventListener("click", () => {
    const list = Store.getBlocked();
    if (!list.includes(b.dataset.block)) list.push(b.dataset.block);
    Store.setBlocked(list);
    showToast("Number blocked from ordering");
  }));
}

function printSlip(o) {
  const w = window.open("", "_blank", "width=600,height=700");
  if (!w) { showToast("Allow pop-ups to print the slip"); return; }
  w.document.write(`
    <html><head><title>Slip ${o.id}</title>
    <style>body{font-family:Arial;padding:24px}h2{color:#581C3E}table{width:100%;border-collapse:collapse}td{padding:6px;border-bottom:1px solid #ddd}</style>
    </head><body>
    <h2>LuxeGlow – Courier Slip</h2>
    <p><strong>Order:</strong> ${o.id}<br><strong>To:</strong> ${o.customer}, ${o.phone}<br>${o.address}, ${o.city}</p>
    <table>${o.items.map(i => `<tr><td>${i.name} (${i.shade})</td><td>× ${i.qty}</td></tr>`).join("")}</table>
    <p><strong>Payment:</strong> ${o.payment} &nbsp; <strong>Total:</strong> ${fmt(o.total)}</p>
    <script>window.print();<\/script>
    </body></html>`);
  w.document.close();
}

function viewProducts(main) {
  main.innerHTML = `
    <h2 style="margin-bottom:20px">Products & Stock</h2>
    <table>
      <thead><tr><th>Product</th><th>Shade</th><th>Price</th><th>Stock</th><th>Adjust</th></tr></thead>
      <tbody>
        ${PRODUCTS.flatMap(p => p.shades.map(s => {
          const qty = Store.getShadeStock(p, s);
          return `<tr>
            <td>${p.name}</td>
            <td><span class="swatch" style="display:inline-block;background:${s.color};vertical-align:middle"></span> ${s.name}</td>
            <td>${fmt(p.price)}</td>
            <td><span class="pill ${qty <= 5 ? "low" : "delivered"}">${qty}</span></td>
            <td class="row-actions">
              <input type="number" min="0" value="${qty}" data-stock="${p.id}|${s.name}" style="width:90px;padding:6px">
              <button class="btn btn-outline btn-small" data-save="${p.id}|${s.name}">Save</button>
            </td>
          </tr>`;
        })).join("")}
      </tbody>
    </table>`;

  main.querySelectorAll("[data-save]").forEach(b => b.addEventListener("click", () => {
    const [id, shade] = b.dataset.save.split("|");
    const input = main.querySelector(`[data-stock="${b.dataset.save}"]`);
    Store.setShadeStock(Number(id), shade, Math.max(0, Number(input.value)));
    showToast("Stock updated");
    renderAdmin();
  }));
}

function viewContent(main) {
  main.innerHTML = `
    <h2 style="margin-bottom:20px">Banners & Videos</h2>
    <div class="admin-form">
      <h3>Homepage promo banner</h3>
      <div class="admin-toolbar">
        <input type="text" id="bannerText" value="${Store.getBanner()}" style="flex:1;min-width:280px">
        <button class="btn btn-primary btn-small" id="saveBanner">Save banner</button>
      </div>
    </div>
    <div class="admin-form">
      <h3>Videos & reels (embed links)</h3>
      <p style="color:var(--muted);font-size:.9rem;margin-bottom:12px">
        Videos are defined in <code>js/data.js</code>. Paste a Cloudinary / S3 / hosted MP4 URL into the <em>src</em> field there to make it play; leave empty to show a styled placeholder.
      </p>
      <table>
        <thead><tr><th>Title</th><th>Type</th><th>Products linked</th></tr></thead>
        <tbody>
          ${[...REELS.map(r => ({ t: r.title, type: "Shoppable reel", ids: r.productIds })),
             ...VIDEOS.map(v => ({ t: v.title, type: "Tutorial / review", ids: v.productIds }))]
            .map(v => `<tr><td>${v.t}</td><td>${v.type}</td><td>${v.ids.map(id => productById(id).name).join(", ")}</td></tr>`).join("")}
        </tbody>
      </table>
    </div>`;

  document.getElementById("saveBanner").addEventListener("click", () => {
    Store.setBanner(document.getElementById("bannerText").value);
    showToast("Banner updated");
  });
}

function viewPromos(main) {
  const codes = Object.entries(COUPONS);
  main.innerHTML = `
    <h2 style="margin-bottom:20px">Promo Codes</h2>
    <table>
      <thead><tr><th>Code</th><th>Discount</th></tr></thead>
      <tbody>
        ${codes.map(([code, c]) => `<tr><td><strong>${code}</strong></td><td>${c.label}</td></tr>`).join("")}
      </tbody>
    </table>
    <div class="admin-form" style="margin-top:24px">
      <h3>Create influencer code (demo)</h3>
      <p style="color:var(--muted);font-size:.9rem">Add new entries to <code>COUPONS</code> in <code>js/data.js</code>, e.g. <code>SARA15: { type: "percent", value: 15, label: "15% off" }</code>.</p>
    </div>`;
}

function viewCustomers(main) {
  const blocked = Store.getBlocked();
  const phones = [...new Set(Store.getOrders().map(o => o.phone))];
  main.innerHTML = `
    <h2 style="margin-bottom:20px">Customers & Staff</h2>
    <div class="admin-form">
      <h3>Customer phone numbers</h3>
      ${phones.length ? `<table><thead><tr><th>Phone</th><th>Status</th><th>Action</th></tr></thead><tbody>
        ${phones.map(p => `<tr><td>${p}</td>
          <td>${blocked.includes(p) ? '<span class="pill low">Blocked</span>' : '<span class="pill delivered">Active</span>'}</td>
          <td><button class="btn ${blocked.includes(p) ? "btn-outline" : "btn-danger"} btn-small" data-toggle="${p}">${blocked.includes(p) ? "Unblock" : "Block"}</button></td>
        </tr>`).join("")}
      </tbody></table>` : "<p style='color:var(--muted)'>No customers yet.</p>"}
    </div>
    <div class="admin-form">
      <h3>Staff roles</h3>
      <table>
        <thead><tr><th>Name</th><th>Role</th><th>Access</th></tr></thead>
        <tbody>
          <tr><td>Store Owner</td><td>Super Admin</td><td>Full access</td></tr>
          <tr><td>Order Manager</td><td>Content & Order Manager</td><td>Orders, videos, banners</td></tr>
        </tbody>
      </table>
      <p style="color:var(--muted);font-size:.85rem;margin-top:10px">Role-based logins are simulated here. A real build would store staff accounts in the database.</p>
    </div>`;

  main.querySelectorAll("[data-toggle]").forEach(b => b.addEventListener("click", () => {
    let list = Store.getBlocked();
    list = list.includes(b.dataset.toggle)
      ? list.filter(x => x !== b.dataset.toggle)
      : [...list, b.dataset.toggle];
    Store.setBlocked(list);
    showToast("Customer status updated");
    renderAdmin();
  }));
}