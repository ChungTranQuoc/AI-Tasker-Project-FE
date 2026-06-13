import type { AuthResponse } from "@/types/auth";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState = null as AuthResponse | null;

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth: (_, action: PayloadAction<AuthResponse>) => action.payload,
    clearAuth: () => null,
  },
});

export const { setAuth, clearAuth } = authSlice.actions;
export default authSlice.reducer;
