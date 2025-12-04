import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../slice/apiSlice";
import themeReducer from '../slice/themSlice'
import viewReducer from  '../slice/viewSlice'
import cartReducer from '../slice/cartSlice'
import wishListReducer from '../slice/wishList'
import userReducer from "../slice/addressSlice"

export default configureStore({
  reducer: {
    product: productReducer,
    theme:themeReducer,
    view : viewReducer, 
    cart: cartReducer,
    wish: wishListReducer,
    user: userReducer
    }
});
