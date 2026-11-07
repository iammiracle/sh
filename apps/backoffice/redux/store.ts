import { configureStore } from '@reduxjs/toolkit'
import { combineReducers } from 'redux'
import authReducer from './auth/auth.reducer'
import productsReducer from './products/products.reducer'
import categoriesReducer from './categories/categories.reducer'
import collectionsReducer from './collections/collections.reducer'
import customersReducer from './customers/customers.reducer'
import usersReducer from './users/users.reducer'
import businessReducer from './business/business.reducer'
import configReducer from './config/config.reducer'
import orderReducer from './orders/orders.reducer'
import shippingReducer from './shipping/shipping.reducer'

const rootReducer = combineReducers({
  auth: authReducer,
  products: productsReducer,
  categories: categoriesReducer,
  collections: collectionsReducer,
  customers: customersReducer,
  users: usersReducer,
  business: businessReducer,
  config: configReducer,
  orders: orderReducer,
  shipping: shippingReducer
})

const store = configureStore({
  reducer: rootReducer
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch

export default store
