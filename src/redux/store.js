import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';


export function cursorChanger(initialState = 'White', action ) {
  switch (action.type) {
    case 'CHANGE_CURSOR':
      return action.payload;
    default:
      return initialState;
  }
}

export const store = configureStore({
  reducer: {
    cursor: cursorChanger,
    auth: authReducer,
    user: userReducer,
  },
}); 