import { combineReducers } from "@reduxjs/toolkit";
import { authSlice } from "./features/authSlice";
import { currentUserSlice } from "./features/currentUserSlice";


const rootReducer = combineReducers({
  auth: authSlice.reducer,
  currentUser: currentUserSlice.reducer,
});

export default rootReducer;
