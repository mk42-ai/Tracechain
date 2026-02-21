import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { AppState, SidebarActiveItem } from "../types/app";

const initialState: AppState = {
  theme: "dark",
  isLoggedIn: true,
  isLoading: false,
  isMobileSidebarOpen: false,
  activeSidebarItem: null,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === "light" ? "dark" : "light";
      document.documentElement.classList.toggle("dark", state.theme === "dark");
    },
    login(state) {
      state.isLoggedIn = true;
    },
    logout(state) {
      state.isLoggedIn = false;
    },
    setMobileSidebar(state, action: PayloadAction<boolean>) {
      state.isMobileSidebarOpen = action.payload;
    },
    setActiveSidebarItem(state, action: PayloadAction<SidebarActiveItem>) {
      state.activeSidebarItem = action.payload;
    },
  },
});

export const {
  toggleTheme,
  login,
  logout,
  setMobileSidebar,
  setActiveSidebarItem,
} = appSlice.actions;

export default appSlice.reducer;
