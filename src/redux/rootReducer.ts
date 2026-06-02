import { combineReducers } from "@reduxjs/toolkit";
import { userSlice } from "./features/userSlice";
import { profileSlice } from "./features/profileUserSlice";


const rootReducer = combineReducers({
  user: userSlice.reducer,
  profileUser: profileSlice.reducer,
});

export default rootReducer;