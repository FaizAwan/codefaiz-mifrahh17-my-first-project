// Checkout: shipping form, payment method, order creation (simulated).
const PAY_METHODS = [
  { id: "COD", label: "Cash on Delivery", note: "Pay when your order arrives" },
  { id: "JazzCash", label: "JazzCash", note: "Pay via JazzCash mobile wallet" },
  { id: "EasyPaisa", label: "EasyPaisa", note: "Pay via EasyPaisa mobile wallet" },
  { id: "Bank", label: "Bank Transfer", note: "We will share account details on WhatsApp" },
  { id: "Card", label: "Debit / Credit Card", note: "Secure card payment" }
];

function renderCheckout() {
  const root = document.getElementById("checkoutRoot");
  const { items, subtotal, discount, shipping, total } = cartTotals();

  if (!items.length) {
    root.innerHTML = `<div class="empty-state"><h3>Your cart is empty</h3><a class="btn btn-primary" href="shop.html">Shop now</a></div>`;
    return;
  }

  const user = Store.getUser() || {};
  root.innerHTML = `
    <div class="cart-layout">
      <form class="form-card" id="checkoutForm" novalidate>
        <h1 style="margin:32px 0 20px;font-size:2rem">Checkout</h1>
        <h3>Shipping details</h3>
        <div class="form-grid">
          <div><label for="fName">Full name</label><input id="fName" name="name" type="text" value="${user.name || ""}" required></div>
          <div><label for="fPhone">Phone (WhatsApp)</label><input id="fPhone" name="phone" type="tel" placeholder="03XXXXXXXXX" required></div>
          <div class="full"><label for="fAddress">Address</label><textarea id="fAddress" name="address" rows="3" required></textarea></div>
          <div><label for="fCity">City</label><input id="fCity" name="city" type="text" required></div>
          <div><label for="fEmail">Email (optional)</label><input id="fEmail" name="email" type="email" value="${user.email || ""}"></div>
        </div>

        <h3 style="margin-top:28px">Payment method</h3>
        <div class="pay-options" id="payOptions">
          ${PAY_METHODS.map((m, i) => `
            <label class="pay-option ${i === 0 ? "checked" : ""}">
              <input type="radio" name="pay" value="${m.id}" ${i === 0 ? "checked" : ""}>
              <div><strong>${m.label}</strong><div style="font-size:.85rem;color:var(--muted)">${m.note}</div></div>
            </label>`).join("")}
        </div>

        <div class="msg err" id="formErr" style="margin-top:14px"></div>
        <button class="btn btn-primary" type="submit" style="width:100%;margin-top:18px">Place Order · ${fmt(total)}</button>
      </form>

      <aside class="summary">
        <h3>Your items</h3>
        ${items.map(i => `<div class="summary-row"><span>${i.product.name} × ${i.qty}</span><span>${fmt(i.lineTotal)}</span></div>`).join("")}
        <hr style="margin:14px 0;border:none;border-top:1px solid var(--border)">
        <div class="summary-row"><span>Subtotal</span><span>${fmt(subtotal)}</span></div>
        <div class="summary-row"><span>Discount</span><span>- ${fmt(discount)}</span></div>
        <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? "Free" : fmt(shipping)}</span></div>
        <div class="summary-row total"><span>Total</span><span>${fmt(total)}</span></div>
      </aside>
    </div>`;

  // Highlight the selected payment option
  document.querySelectorAll('input[name="pay"]').forEach(r => r.addEventListener("change", () => {
    document.querySelectorAll(".pay-option").forEach(o => o.classList.remove("checked"));
    r.closest(".pay-option").classList.add("checked");
  }));

  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    placeOrder(items, total);
  });
}

function placeOrder(items, total) {
  const form = document.getElementById("checkoutForm");
  const err = document.getElementById("formErr");
  const data = Object.fromEntries(new FormData(form).entries());

  if (!data.name || !data.address || !data.city) {
    err.textContent = "Please fill in name, address and city.";
    return;
  }
  if (!/^03\d{9}$/.test(data.phone || "")) {
    err.textContent = "Enter a valid Pakistani mobile number (03XXXXXXXXX).";
    return;
  }
  if (Store.getBlocked().includes(data.phone)) {
    err.textContent = "This number cannot place orders. Please contact support on WhatsApp.";
    return;
  }

  // Reduce stock for every line item
  items.forEach(i => Store.decrementStock(i.productId, i.shade, i.qty));

  const order = {
    id: "LG" + Date.now().toString().slice(-7),
    date: new Date().toISOString(),
    customer: data.name,
    phone: data.phone,
    address: data.address,
    city: data.city,
    payment: data.pay,
    coupon: Store.getCoupon(),
    total,
    status: "Pending",
    items: items.map(i => ({ name: i.product.name, shade: i.shade, qty: i.qty, price: i.product.price }))
  };
  Store.addOrder(order);
  Store.clearCart();
  Store.setCoupon(null);
  updateCartCount();

  document.getElementById("checkoutRoot").innerHTML = `
    <div class="empty-state">
      <h3>Thank you, ${order.customer}!</h3>
      <p>Your order <strong>${order.id}</strong> has been placed. Total: ${fmt(total)}.</p>
      <p>Track your order anytime from your account page.</p>
      <a class="btn btn-primary" href="account.html">Track my order</a>
    </div>`;
}