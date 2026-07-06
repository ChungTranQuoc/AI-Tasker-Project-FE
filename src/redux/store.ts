import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storageSession from "redux-persist/es/storage/session";
import rootReducer from "./rootReducer";
import { FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE } from "redux-persist/lib/constants";
import { clearLegacyAuthPersistence } from "@/utils/authSession";

clearLegacyAuthPersistence();


const persistConfig = {
  key: "root",
  storage: storageSession,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,

  // Tắt cảnh báo non-serializable của Redux Toolkit khi dùng redux-persist.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;

// State của Redux có dạng này:
// {
//   user: {
//     user: {...},
//     isAuthenticated: true
//   },
//   count: {
//     value: 0
//   }
// }
