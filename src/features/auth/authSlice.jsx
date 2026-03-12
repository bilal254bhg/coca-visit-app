import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: false,
    visitorType: null,
  },
  reducers: {
    setVisitorType: (state, action) => {
      state.visitorType = action.payload;
    },
    login: (state) => {
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.visitorType = null;
    },
  },
});

export const { setVisitorType, login, logout } = authSlice.actions;
export default authSlice.reducer;