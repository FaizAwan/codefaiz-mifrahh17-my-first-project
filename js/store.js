// Simple localStorage-backed store: cart, wishlist, orders, admin edits.
const Store = (() => {
  const KEYS = {
    cart: "luxeglow_cart",
    wish: "luxeglow_wish",
    orders: "luxeglow_orders",
    stock: "luxeglow_stock",
    coupon: "luxeglow_coupon",
    user: "luxeglow_user",
    banner: "luxeglow_banner",
    blocked: "luxeglow_blocked"
  };

  const read = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

  // ----- Cart: [{ productId, shade, qty }]
  const getCart = () => read(KEYS.cart, []);
  const saveCart = (cart) => write(KEYS.cart, cart);
  const addToCart = (productId, shade, qty = 1) => {
    const cart = getCart();
    const found = cart.find(i => i.productId === productId && i.shade === shade);
    if (found) found.qty += qty;
    else cart.push({ productId, shade, qty });
    saveCart(cart);
  };
  const updateQty = (productId, shade, qty) => {
    const cart = getCart().map(i =>
      (i.productId === productId && i.shade === shade) ? { ...i, qty } : i
    ).filter(i => i.qty > 0);
    saveCart(cart);
  };
  const removeFromCart = (productId, shade) => {
    saveCart(getCart().filter(i => !(i.productId === productId && i.shade === shade)));
  };
  const clearCart = () => saveCart([]);
  const cartCount = () => getCart().reduce((sum, i) => sum + i.qty, 0);

  // ----- Wishlist: array of productIds
  const getWish = () => read(KEYS.wish, []);
  const toggleWish = (productId) => {
    const wish = getWish();
    const idx = wish.indexOf(productId);
    if (idx >= 0) wish.splice(idx, 1);
    else wish.push(productId);
    write(KEYS.wish, wish);
    return idx < 0;
  };
  const isWished = (productId) => getWish().includes(productId);

  // ----- Stock overrides (admin): { "productId-shadeName": qty }
  const getStockMap = () => read(KEYS.stock, {});
  const getShadeStock = (product, shade) => {
    const map = getStockMap();
    const key = product.id + "-" + shade.name;
    return key in map ? map[key] : shade.stock;
  };
  const setShadeStock = (productId, shadeName, qty) => {
    const map = getStockMap();
    map[productId + "-" + shadeName] = qty;
    write(KEYS.stock, map);
  };
  const decrementStock = (productId, shadeName, qty) => {
    const product = PRODUCTS.find(p => p.id === productId);
    const shade = product.shades.find(s => s.name === shadeName);
    const current = getShadeStock(product, shade);
    setShadeStock(productId, shadeName, Math.max(0, current - qty));
  };

  // ----- Orders
  const getOrders = () => read(KEYS.orders, []);
  const saveOrders = (orders) => write(KEYS.orders, orders);
  const addOrder = (order) => {
    const orders = getOrders();
    orders.unshift(order);
    saveOrders(orders);
  };
  const updateOrderStatus = (id, status) => {
    const orders = getOrders().map(o => o.id === id ? { ...o, status } : o);
    saveOrders(orders);
  };

  // ----- Coupon, user, banner, blocked phones
  const getCoupon = () => read(KEYS.coupon, null);
  const setCoupon = (c) => write(KEYS.coupon, c);
  const getUser = () => read(KEYS.user, null);
  const setUser = (u) => write(KEYS.user, u);
  const logout = () => localStorage.removeItem(KEYS.user);
  const getBanner = () => read(KEYS.banner, "Eid Sale: Up to 20% off with code GLOW20");
  const setBanner = (text) => write(KEYS.banner, text);
  const getBlocked = () => read(KEYS.blocked, []);
  const setBlocked = (list) => write(KEYS.blocked, list);

  return {
    getCart, addToCart, updateQty, removeFromCart, clearCart, cartCount,
    getWish, toggleWish, isWished,
    getShadeStock, setShadeStock, decrementStock,
    getOrders, addOrder, updateOrderStatus,
    getCoupon, setCoupon, getUser, setUser, logout,
    getBanner, setBanner, getBlocked, setBlocked
  };
})();