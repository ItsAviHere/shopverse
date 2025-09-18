 
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './features/cart/cartSlice';
import userReducer from  './features/cart/userSlice';
import wishlistReducer from './features/cart/wishlistSlice'

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    user: userReducer,
     wishlist: wishlistReducer,
  },
});
