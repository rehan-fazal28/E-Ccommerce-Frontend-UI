import { configureStore } from '@reduxjs/toolkit'
import cartReducer from "../Futures/cartslice/Cartslice"

export const store = configureStore({
  reducer: {
    cart:cartReducer
  },
})