import { combineReducers } from '@reduxjs/toolkit';
import blogReducer from './slices/blogSlice';

export const rootReducer = combineReducers({
  blog: blogReducer,
});

