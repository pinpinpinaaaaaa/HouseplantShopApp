import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './CartSlice';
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

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState: {
    cart: { items: loadCartItems() },
  },
});

let savedItems = store.getState().cart.items;
store.subscribe(() => {
  const { items } = store.getState().cart;
  if (items === savedItems) return;
  savedItems = items;
  saveToStorage('cart', items.map(({ id, quantity }) => ({ id, quantity })));
});

export default store;
