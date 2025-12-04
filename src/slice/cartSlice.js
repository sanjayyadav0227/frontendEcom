// src/slice/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { 
    items: []
   },
  reducers: {
    toggleCart(state, action) {
      const item = action.payload;
      const exists = state.items.find(i => i._id === item._id);
      if (exists) {
        // remove if exists
        state.items = state.items.filter(i => i._id !== item._id);
      } else {
        // add if not exists
        state.items.push({ ...item, qty: 1 });
      }
    },
    incrementQty: (state, action) => {
  const item = state.items.find(i => i._id === action.payload);
  if (item && item.qty < 10) {
    item.qty += 1;
  }
},

decrementQty: (state, action) => {
  const item = state.items.find(i => i._id === action.payload);
  if (item && item.qty > 1) {
    item.qty -= 1;
  }
},
  },
});

export const { toggleCart,incrementQty,decrementQty } = cartSlice.actions;
export default cartSlice.reducer;
