import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import appReducer from "./slices/appSlice";
import batchReducer from "./slices/batchSlice";
import copilotReducer from "./slices/copilotSlice";
import dashboardReducer from "./slices/dashboardSlice";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["app", "copilot"],
};

const rootReducer = combineReducers({
  app: appReducer,
  dashboard: dashboardReducer,
  batch: batchReducer,
  copilot: copilotReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
