// src/store/themeSlice.js
import { createSlice } from "@reduxjs/toolkit";

const themeSlice = createSlice({
  name: "theme",
  initialState: {
    isDark: false, // sirf boolean store hoga
  },
  reducers: {
    toggleTheme(state) {
      state.isDark = !state.isDark;
    }
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
