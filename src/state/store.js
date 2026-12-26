import { getProductById } from '../data/products.js';

const STORAGE_KEY = 'voltcraft_state_v1';
const THEME_STORAGE_KEY = 'voltcraft_theme';
const TAX_RATE = 0.08;
const FREE_SHIPPING_THRESHOLD = 150;
const SHIPPING_FEE = 12;

export const PROMO_CODES = {
  VOLT10: { code: 'VOLT10', label: '10% off hardware order', type: 'percent', value: 0.1 },
  DEV15: { code: 'DEV15', label: '15% off for builders', type: 'percent', value: 0.15 },
  FREESHIP: { code: 'FREESHIP', label: 'Free express shipping', type: 'shipping', value: SHIPPING_FEE }
};

function safeReadJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors gracefully.
  }
}

function readStoredTheme() {
  try {
    const val = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (val === 'light' || val === 'dark') return val;
  } catch {
    // Ignore storage read errors.
  }
  return 'dark';
}

function saveStoredTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage write errors.
  }
}

function applyThemeToDocument(theme) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', theme);
  }
  document.documentElement.dataset.theme = theme;
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', theme === 'dark' ? '#09090B' : '#F4F4F5');
  }
}

function loadInitialState() {
  const saved = safeReadJSON(STORAGE_KEY, {});
  const validCart = Array.isArray(saved.cart)
    ? saved.cart
        .filter((item) => item && typeof item.id === 'string' && getProductById(item.id))
        .map((item) => {
          const product = getProductById(item.id);
          const qty = Math.max(1, Math.min(product.stock, Number(item.qty) || 1));
          return { id: item.id, qty };
        })
    : [];

  const validWishlist = Array.isArray(saved.wishlist)
    ? [...new Set(saved.wishlist.filter((id) => typeof id === 'string' && getProductById(id)))]
    : [];

  const promoCode =
    typeof saved.promoCode === 'string' && PROMO_CODES[saved.promoCode]
      ? saved.promoCode
      : null;

  return {
    cart: validCart,
    wishlist: validWishlist,
    promoCode,
    theme: readStoredTheme(),
    filters: {
      search: '',
      category: 'All',
      sort: 'featured',
      wishlistOnly: false
    },
    lastOrder: saved.lastOrder && typeof saved.lastOrder === 'object' ? saved.lastOrder : null
  };
}

let state = loadInitialState();
const listeners = new Set();

function persist() {
  safeWriteJSON(STORAGE_KEY, {
    cart: state.cart,
    wishlist: state.wishlist,
    promoCode: state.promoCode,
    lastOrder: state.lastOrder
  });
}

function emit(reason = 'update') {
  for (const listener of listeners) {
    listener(state, reason);
  }
}

export function initTheme() {
  applyThemeToDocument(state.theme);
  window.addEventListener('storage', (event) => {
    if (event.key === THEME_STORAGE_KEY && (event.newValue === 'light' || event.newValue === 'dark')) {
      state = { ...state, theme: event.newValue };
      applyThemeToDocument(state.theme);
      emit('theme');
    } else if (event.key === STORAGE_KEY) {
      const next = loadInitialState();
      state = { ...state, cart: next.cart, wishlist: next.wishlist, promoCode: next.promoCode };
      emit('sync');
    }
  });
}

export function getState() {
  return state;
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function toggleTheme() {
  const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
  state = { ...state, theme: nextTheme };
  saveStoredTheme(nextTheme);
  applyThemeToDocument(nextTheme);
  emit('theme');
  return nextTheme;
}

export function addToCart(productId, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return { ok: false, reason: 'Product not found.' };

  const addQty = Math.max(1, Math.floor(Number(quantity) || 1));
  const existing = state.cart.find((item) => item.id === productId);
  const nextCart = existing
    ? state.cart.map((item) =>
        item.id === productId
          ? { ...item, qty: Math.min(product.stock, item.qty + addQty) }
          : item
      )
    : [...state.cart, { id: productId, qty: Math.min(product.stock, addQty) }];

  const finalQty = nextCart.find((i) => i.id === productId)?.qty ?? 0;
  const hitStockLimit = existing ? existing.qty + addQty > product.stock : addQty > product.stock;

  state = { ...state, cart: nextCart };
  persist();
  emit('cart');
  return { ok: true, product, qty: finalQty, hitStockLimit };
}

export function updateCartQty(productId, nextQty) {
  const product = getProductById(productId);
  if (!product) return;

  const qty = Math.floor(Number(nextQty) || 0);
  if (qty <= 0) {
    removeFromCart(productId);
    return;
  }

  const clamped = Math.min(product.stock, qty);
  state = {
    ...state,
    cart: state.cart.map((item) => (item.id === productId ? { ...item, qty: clamped } : item))
  };
  persist();
  emit('cart');
}

export function removeFromCart(productId) {
  const nextCart = state.cart.filter((item) => item.id !== productId);
  if (nextCart.length === state.cart.length) return;
  state = {
    ...state,
    cart: nextCart,
    promoCode: nextCart.length === 0 ? null : state.promoCode
  };
  persist();
  emit('cart');
}

export function clearCart() {
  state = { ...state, cart: [], promoCode: null };
  persist();
  emit('cart');
}

export function toggleWishlist(productId) {
  const product = getProductById(productId);
  if (!product) return false;
  const exists = state.wishlist.includes(productId);
  const nextWishlist = exists
    ? state.wishlist.filter((id) => id !== productId)
    : [...state.wishlist, productId];
  state = { ...state, wishlist: nextWishlist };
  persist();
  emit('wishlist');
  return !exists;
}

export function isInWishlist(productId) {
  return state.wishlist.includes(productId);
}

export function setFilters(partial) {
  state = {
    ...state,
    filters: {
      ...state.filters,
      ...partial
    }
  };
  emit('filters');
}

export function resetFilters() {
  state = {
    ...state,
    filters: {
      search: '',
      category: 'All',
      sort: 'featured',
      wishlistOnly: false
    }
  };
  emit('filters');
}

export function applyPromoCode(rawCode) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) return { ok: false, message: 'Enter a promo code to apply.' };
  const promo = PROMO_CODES[code];
  if (!promo) {
    return {
      ok: false,
      message: 'Code not recognized. Try VOLT10, DEV15, or FREESHIP.'
    };
  }
  state = { ...state, promoCode: promo.code };
  persist();
  emit('promo');
  return { ok: true, promo, message: `${promo.code} applied — ${promo.label}.` };
}

export function clearPromoCode() {
  state = { ...state, promoCode: null };
  persist();
  emit('promo');
}

export function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

export function getCartTotals() {
  const items = state.cart
    .map((entry) => {
      const product = getProductById(entry.id);
      if (!product) return null;
      return {
        ...entry,
        product,
        lineTotal: product.price * entry.qty
      };
    })
    .filter(Boolean);

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const promo = state.promoCode ? PROMO_CODES[state.promoCode] : null;
  let discount = 0;
  let shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

  if (promo && subtotal > 0) {
    if (promo.type === 'percent') {
      discount = subtotal * promo.value;
    } else if (promo.type === 'shipping') {
      shipping = 0;
    }
  }

  const taxable = Math.max(0, subtotal - discount);
  const tax = taxable * TAX_RATE;
  const total = taxable + tax + shipping;

  return {
    items,
    itemCount: items.reduce((sum, i) => sum + i.qty, 0),
    subtotal,
    discount,
    shipping,
    tax,
    total,
    promo,
    freeShippingRemaining: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal),
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD
  };
}

export function placeOrder(customer) {
  const totals = getCartTotals();
  if (totals.items.length === 0) return null;

  const orderNum = `VC-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const order = {
    orderNumber: orderNum,
    placedAt: new Date().toISOString(),
    customer: {
      name: customer.fullName.trim(),
      email: customer.email.trim(),
      address: customer.address.trim(),
      city: customer.city.trim(),
      postalCode: customer.postalCode.trim(),
      country: customer.country.trim()
    },
    items: totals.items.map((item) => ({
      id: item.id,
      title: item.product.title,
      qty: item.qty,
      unitPrice: item.product.price,
      lineTotal: item.lineTotal
    })),
    subtotal: totals.subtotal,
    discount: totals.discount,
    shipping: totals.shipping,
    tax: totals.tax,
    total: totals.total,
    promoCode: totals.promo?.code ?? null
  };

  state = {
    ...state,
    cart: [],
    promoCode: null,
    lastOrder: order
  };
  persist();
  emit('order');
  return order;
}
