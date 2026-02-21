import { BatchStateProps } from "../types/batch";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: BatchStateProps = {
  search: "",
};

const batchSlice = createSlice({
  name: "batch",
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
  },
});

export const { setSearch } = batchSlice.actions;

export default batchSlice.reducer;
