import { createSlice } from '@reduxjs/toolkit';

// Ids of the plants the visitor saved for later
const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    ids: [],
  },
  reducers: {
    addToWishlist: (state, action) => {
      if (!state.ids.includes(action.payload)) state.ids.push(action.payload);
    },
    removeFromWishlist: (state, action) => {
      state.ids = state.ids.filter((id) => id !== action.payload);
    },
  },
});

export const { addToWishlist, removeFromWishlist } = wishlistSlice.actions;

export const selectWishlistIds = (state) => state.wishlist.ids;

export default wishlistSlice.reducer;
