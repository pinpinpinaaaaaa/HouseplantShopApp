import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './CartSlice';
import wishlistReducer from './WishlistSlice';
import toastReducer from './ToastSlice';
import { findPlantById } from './data/plants';
import { loadFromStorage, saveToStorage } from './utils/storage';

// Only ids and quantities are saved. Names, images and prices always come from
// the plant data, so an edited or outdated save cannot bring in wrong values.
const loadCartItems = () => {
  const saved = loadFromStorage('cart');
  if (!Array.isArray(saved)) return [];

  const items = [];
  for (const entry of saved) {
    const plant = findPlantById(entry?.id);
    const isDuplicate = items.some((item) => item.id === entry?.id);
    if (!plant || isDuplicate) continue;
    if (!Number.isInteger(entry.quantity) || entry.quantity < 1) continue;
    const { id, name, image, cost } = plant;
    items.push({ id, name, image, cost, quantity: entry.quantity });
  }
  return items;
};

const loadWishlist = () => {
  const saved = loadFromStorage('wishlist');
  if (!Array.isArray(saved)) return [];
  return [...new Set(saved)].filter((id) => findPlantById(id));
};

const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    toast: toastReducer,
  },
  preloadedState: {
    cart: { items: loadCartItems() },
    wishlist: { ids: loadWishlist() },
  },
});

// Save each slice only when it changed
let saved = store.getState();
store.subscribe(() => {
  const state = store.getState();
  if (state.cart !== saved.cart) {
    saveToStorage('cart', state.cart.items.map(({ id, quantity }) => ({ id, quantity })));
  }
  if (state.wishlist !== saved.wishlist) {
    saveToStorage('wishlist', state.wishlist.ids);
  }
  saved = state;
});

export default store;
