/* =========================================================
   COURTSIDE — Client State & Safe Storage
   ========================================================= */
(function () {
  "use strict";

  const CS = (window.CS = window.CS || {});

  const KEYS = {
    cart: "cs_v2_cart",
    wish: "cs_v2_wish",
    saleEnd: "cs_v2_sale_end",
  };

  function readJSON(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore quota / privacy mode errors */
    }
  }

  const state = {
    cart: [],
    wish: new Set(),
    saleShown: 8,
    filters: {
      category: "all",
      gender: "all",
      sort: "newest",
    },
  };

  // Hydrate defensively so deleted product IDs never crash the UI
  const savedCart = readJSON(KEYS.cart, []);
  if (Array.isArray(savedCart)) {
    state.cart = savedCart.filter(
      (item) =>
        item &&
        typeof item.id === "number" &&
        typeof item.size === "string" &&
        item.qty > 0 &&
        CS.findProduct(item.id)
    );
  }

  const savedWish = readJSON(KEYS.wish, []);
  if (Array.isArray(savedWish)) {
    savedWish.forEach((id) => {
      if (CS.findProduct(id)) state.wish.add(id);
    });
  }

  CS.state = state;

  CS.saveCart = function () {
    writeJSON(KEYS.cart, state.cart);
  };

  CS.saveWish = function () {
    writeJSON(KEYS.wish, [...state.wish]);
  };

  CS.getSaleEndTime = function () {
    let end = Number(readJSON(KEYS.saleEnd, 0));
    if (!end || end <= Date.now()) {
      end = Date.now() + STORE.saleEndsInHours * 3600 * 1000;
      writeJSON(KEYS.saleEnd, end);
    }
    return end;
  };

  CS.addToCart = function (productId, size, qty = 1) {
    const product = CS.findProduct(productId);
    if (!product) return false;
    const existing = state.cart.find((i) => i.id === productId && i.size === size);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ id: productId, size, qty });
    }
    CS.saveCart();
    return true;
  };

  CS.updateCartQty = function (index, delta) {
    const item = state.cart[index];
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    CS.saveCart();
  };

  CS.removeFromCart = function (index) {
    if (index < 0 || index >= state.cart.length) return;
    state.cart.splice(index, 1);
    CS.saveCart();
  };

  CS.clearCart = function () {
    state.cart = [];
    CS.saveCart();
  };

  CS.toggleWish = function (productId) {
    if (!CS.findProduct(productId)) return false;
    const added = !state.wish.has(productId);
    if (added) state.wish.add(productId);
    else state.wish.delete(productId);
    CS.saveWish();
    return added;
  };

  CS.getCartSummary = function () {
    let count = 0;
    let subtotal = 0;
    let saleQty = 0;
    let saleSubtotal = 0;
    const items = [];

    for (const entry of state.cart) {
      const product = CS.findProduct(entry.id);
      if (!product) continue;
      const lineTotal = product.price * entry.qty;
      count += entry.qty;
      subtotal += lineTotal;
      if (product.sale) {
        saleQty += entry.qty;
        saleSubtotal += lineTotal;
      }
      items.push({ ...entry, product, lineTotal });
    }

    const discount = saleQty >= 2 ? Math.round(saleSubtotal * 0.2) : 0;
    const grandTotal = subtotal - discount;
    const saleNeeded = Math.max(0, 2 - saleQty);

    return { items, count, subtotal, saleQty, saleSubtotal, discount, grandTotal, saleNeeded };
  };

  CS.getFilteredProducts = function () {
    const { category, gender, sort } = state.filters;
    let list = PRODUCTS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (gender !== "all" && p.gender !== gender) return false;
      return true;
    });

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "discount":
        list = [...list].sort((a, b) => CS.discountPct(b) - CS.discountPct(a));
        break;
      default:
        list = [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.id - a.id);
        break;
    }

    return list;
  };
})();
