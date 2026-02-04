import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: null,
  role: null,
  isLoggedIn: false,
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.token = action.payload.token;
      state.role = action.payload.role;
      state.user = action.payload.user || null;
      state.isLoggedIn = true;
    },

    logout: (state) => {
      state.token = null;
      state.role = null;
      state.user = null;
      state.isLoggedIn = false;
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
