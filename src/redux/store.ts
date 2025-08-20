import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";

// Redux
import profileReducer from "@redux/reducers/profileReducer";
import usersReducer from "@redux/reducers/usersReducer";

// Utils
import { TOKEN_KEY } from "@utils/constants";

const rootReducer = combineReducers({
  profile: profileReducer,
  users: usersReducer,
});

const persistConfig = {
  key: TOKEN_KEY,
  storage,
  whitelist: ["profile"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type IRootState = ReturnType<typeof store.getState>;
export type IAppDispatch = typeof store.dispatch;
