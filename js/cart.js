// Cart page: quantity updates, coupon codes and totals.
function cartTotals() {
  const items = Store.getCart().map(i => {
    const p = productById(i.productId);
    return { ...i, product: p, lineTotal: p.price * i.qty };
  });
  const subtotal = items.reduce((s, i) => s + i.lineTotal, 0);

  let discount = 0;
  const coupon = Store.getCoupon();
  if (coupon && COUPONS[coupon]) {
    const c = COUPONS[coupon];
    discount = c.type === "percent" ? Math.round(subtotal * c.value / 100) : Math.min(c.value, subtotal);
  }
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;
  return { items, subtotal, discount, shipping, total: subtotal - discount + shipping };
}

function renderCart() {
  const root = document.getElementById("cartRoot");
  const { items, subtotal, discount, shipping, total } = cartTotals();

  if (!items.length) {
    root.innerHTML = `
      <div class="empty-state">
        <h3>Your cart is empty</h3>
        <p>Discover our bestsellers and find your signature look.</p>
        <a class="btn btn-primary" href="shop.html">Start Shopping</a>
      </div>`;
    return;
  }

  const rows = items.map(i => `
    <div class="cart-row">
      <img src="${i.product.shades.find(s => s.name === i.shade).img}" alt="${i.product.name}">
      <div>
        <strong>${i.product.name}</strong>
        <div style="color:var(--muted);font-size:.88rem">Shade: ${i.shade}</div>
        <div style="color:var(--plum);font-weight:600">${fmt(i.product.price)}</div>
        <div class="qty" style="margin:8px 0 0">
          <button data-dec="${i.productId}|${i.shade}">−</button>
          <span>${i.qty}</span>
          <button data-inc="${i.productId}|${i.shade}">+</button>
        </div>
      </div>
      <div class="cart-actions" style="text-align:right">
        <strong>${fmt(i.lineTotal)}</strong><br>
        <button class="remove" data-remove="${i.productId}|${i.shade}">Remove</button>
      </div>
    </div>`).join("");

  root.innerHTML = `
    <div class="cart-layout">
      <div>
        <h1 style="margin:32px 0 20px">Shopping Cart</h1>
        <div class="cart-table">${rows}</div>
      </div>
      <aside class="summary">
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>${fmt(subtotal)}</span></div>
        <div class="summary-row"><span>Discount</span><span>- ${fmt(discount)}</span></div>
        <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? "Free" : fmt(shipping)}</span></div>
        <div class="summary-row total"><span>Total</span><span>${fmt(total)}</span></div>
        <div class="coupon-row">
          <input type="text" id="couponInput" placeholder="Promo code (e.g. GLOW20)" value="${Store.getCoupon() || ""}">
          <button class="btn btn-outline btn-small" id="applyCoupon">Apply</button>
        </div>
        <div class="msg" id="couponMsg"></div>
        <a class="btn btn-primary" href="checkout.html" style="width:100%;margin-top:12px">Proceed to Checkout</a>
        <p style="font-size:.82rem;color:var(--muted);margin-top:10px">Free shipping on orders above ${fmt(FREE_SHIPPING_ABOVE)}.</p>
      </aside>
    </div>`;

  bindCartEvents();
}

function bindCartEvents() {
  const parse = (val) => { const [id, shade] = val.split("|"); return { id: Number(id), shade }; };

  document.querySelectorAll("[data-inc]").forEach(b => b.addEventListener("click", () => {
    const { id, shade } = parse(b.dataset.inc);
    const p = productById(id);
    const cur = Store.getCart().find(i => i.productId === id && i.shade === shade);
    const stock = Store.getShadeStock(p, p.shades.find(s => s.name === shade));
    if (cur.qty >= stock) { showToast("Maximum available stock reached"); return; }
    Store.updateQty(id, shade, cur.qty + 1);
    refresh();
  }));

  document.querySelectorAll("[data-dec]").forEach(b => b.addEventListener("click", () => {
    const { id, shade } = parse(b.dataset.dec);
    const cur = Store.getCart().find(i => i.productId === id && i.shade === shade);
    Store.updateQty(id, shade, cur.qty - 1);
    refresh();
  }));

  document.querySelectorAll("[data-remove]").forEach(b => b.addEventListener("click", () => {
    const { id, shade } = parse(b.dataset.remove);
    Store.removeFromCart(id, shade);
    refresh();
    showToast("Item removed");
  }));

  document.getElementById("applyCoupon").addEventListener("click", () => {
    const code = document.getElementById("couponInput").value.trim().toUpperCase();
    const msg = document.getElementById("couponMsg");
    if (COUPONS[code]) {
      Store.setCoupon(code);
      msg.className = "msg ok";
      msg.textContent = `Code applied: ${COUPONS[code].label}`;
      refresh();
    } else {
      Store.setCoupon(null);
      msg.className = "msg err";
      msg.textContent = "Invalid or expired code";
    }
  });
}

function refresh() {
  updateCartCount();
  renderCart();
}