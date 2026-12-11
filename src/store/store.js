import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../feature/slice";

import productReducer from "../feature/products/productSlice";
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productReducer,
  },
});
