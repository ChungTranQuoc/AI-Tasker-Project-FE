import { createSlice } from "@reduxjs/toolkit";


const initialState = null;
export const profileSlice = createSlice({
  name: "profileUser",
  initialState,
  reducers: {
    setProfile: (_, action) => action.payload,
    clearProfile: () => null,
  },
});

export const { setProfile, clearProfile } = profileSlice.actions;
export default profileSlice.reducer;