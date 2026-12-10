import { createSlice } from '@reduxjs/toolkit';
import { addItem, removeItem } from './CartSlice';
import { addToWishlist, removeFromWishlist } from './WishlistSlice';
import { findPlantById } from './data/plants';

const MAX_TOASTS = 3;

const pushToast = (state, message) => {
  state.items.push({ id: state.nextId, message });
  state.nextId += 1;
  state.items = state.items.slice(-MAX_TOASTS);
};

const nameOf = (id) => findPlantById(id)?.name ?? 'Plant';

// Toasts react to cart and wishlist actions, so components never create them
const toastSlice = createSlice({
  name: 'toast',
  initialState: {
    items: [],
    nextId: 1,
  },
  reducers: {
    dismissToast: (state, action) => {
      state.items = state.items.filter((toast) => toast.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addItem, (state, action) => {
        pushToast(state, `${action.payload.name} added to cart`);
      })
      .addCase(removeItem, (state, action) => {
        pushToast(state, `${nameOf(action.payload)} removed from cart`);
      })
      .addCase(addToWishlist, (state, action) => {
        pushToast(state, `${nameOf(action.payload)} added to wishlist`);
      })
      .addCase(removeFromWishlist, (state, action) => {
        pushToast(state, `${nameOf(action.payload)} removed from wishlist`);
      });
  },
});

export const { dismissToast } = toastSlice.actions;

export const selectToasts = (state) => state.toast.items;

export default toastSlice.reducer;
