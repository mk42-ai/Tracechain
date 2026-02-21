import { DashboardStateProps } from "../types/dashboard";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: DashboardStateProps = {
  search: "",
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
  },
});

export const { setSearch } = dashboardSlice.actions;

export default dashboardSlice.reducer;
