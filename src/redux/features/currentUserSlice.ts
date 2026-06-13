import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { User } from "@/models/user";

const initialState = null as User | null;

export const currentUserSlice = createSlice({
  name: "currentUser",
  initialState,
  reducers: {
    setCurrentUser: (_, action: PayloadAction<User>) => action.payload,
    clearCurrentUser: () => null,
  },
});

export const { setCurrentUser, clearCurrentUser } = currentUserSlice.actions;
export default currentUserSlice.reducer;
