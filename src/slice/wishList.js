// src/slice/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const wishListSlice = createSlice({
  name: "wish",
  initialState: { 
    items: []
   },
  reducers: {
    toggleWish(state, action) {
      const item = action.payload;
      const exists = state.items.find(i => i._id === item._id);
      if (exists) {
        // remove if exists
        state.items = state.items.filter(i => i._id !== item._id);
      } else {
        // add if not exists
        state.items.push({ ...item });
      }
    },
  },
});

export const { toggleWish } = wishListSlice.actions;
export default wishListSlice.reducer;
