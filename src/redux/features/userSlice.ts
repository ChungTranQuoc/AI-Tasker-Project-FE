import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "@/models/user";

const initialState = null as User | null;

// Slice quản lý user.
export const userSlice = createSlice({

    name: "user",
    initialState,
    reducers: {
        login: (_, action: PayloadAction<User>) => action.payload,
        logout: () => null,
    }
});

export const {login, logout} = userSlice.actions;
export default userSlice.reducer;
