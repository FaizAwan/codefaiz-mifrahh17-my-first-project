// Home page: promo reels, bestsellers, bundles and reviews.
document.addEventListener("DOMContentLoaded", () => {
  // Shoppable reels
  const reelGrid = document.getElementById("reelGrid");
  if (reelGrid) {
    reelGrid.innerHTML = REELS.map(r => {
      const first = productById(r.productIds[0]);
      const media = r.src
        ? `<video src="${r.src}" muted loop playsinline autoplay></video>`
        : `<div class="reel-fallback">${r.title}</div>`;
      return `
      <div class="reel">
        ${media}
        <div class="reel-info">
          <p>${r.title}</p>
          <a class="btn btn-primary" href="shop.html?ids=${r.productIds.join(",")}">Buy Now · ${fmt(first.price)}</a>
        </div>
      </div>`;
    }).join("");
  }

  // Bestsellers: top 4 by rating
  const bestGrid = document.getElementById("bestGrid");
  if (bestGrid) {
    const top = [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 4);
    bestGrid.innerHTML = top.map(productCardHtml).join("");
  }

  // Bundles
  const bundleGrid = document.getElementById("bundleGrid");
  if (bundleGrid) {
    bundleGrid.innerHTML = BUNDLES.map(b => `
      <div class="bundle ${b.featured ? "featured" : ""}">
        ${b.featured ? '<span class="badge">Most Popular</span>' : ""}
        <h3>${b.name}</h3>
        <ul>${b.items.map(i => `<li>${i}</li>`).join("")}</ul>
        <div class="bprice">${fmt(b.price)}<s>${fmt(b.oldPrice)}</s></div>
        <button class="btn btn-plum" style="margin-top:14px;width:100%" data-bundle="${b.id}">Add Bundle to Cart</button>
      </div>`).join("");
  }

  // Reviews
  const reviewGrid = document.getElementById("reviewGrid");
  if (reviewGrid) {
    reviewGrid.innerHTML = REVIEWS.map(r => `
      <div class="review">
        <div class="who"><div class="avatar">${r.initial}</div><strong>${r.name}</strong></div>
        <span class="rating">★★★★★</span>
        <p>"${r.text}"</p>
      </div>`).join("");
  }

  // Before / after slider
  document.querySelectorAll(".ba-slider").forEach(initBeforeAfter);
});

// Bundle add-to-cart (adds every product in the bundle, first shade)
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-bundle]");
  if (!btn) return;
  const bundle = BUNDLES.find(b => b.id === btn.dataset.bundle);
  bundle.productIds.forEach(id => {
    const p = productById(id);
    if (Store.getShadeStock(p, p.shades[0]) > 0) Store.addToCart(id, p.shades[0].name, 1);
  });
  updateCartCount();
  showToast(bundle.name + " added to cart");
});