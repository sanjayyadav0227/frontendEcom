// src/store/viewSlice.js
import { createSlice } from "@reduxjs/toolkit";

const viewSlice = createSlice({
  name: "view",
  initialState: {
    mode: "grid", // yaha string store hogi: "grid" | "table"
  },
  reducers: {
    setView(state, action) {
      state.mode = action.payload; // payload: "grid" ya "table"
    },

    toggleView(state) {
      state.mode = state.mode === "grid" ? "table" : "grid";
    }
  },
});

export const { setView, toggleView } = viewSlice.actions;
export default viewSlice.reducer;
