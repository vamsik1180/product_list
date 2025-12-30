import { configureStore } from '@reduxjs/toolkit'
import  productListSlice  from './slice/productSlice'

export const store = configureStore({
  reducer: {
    ProductList:productListSlice
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch