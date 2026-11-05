import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import authReducer from "./auth/auth.reducer";
import blogReducer from "./blog/blog.reducer";

const rootReducer = combineReducers({
  auth: authReducer,
  blog: blogReducer,
});

const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

export default store;
