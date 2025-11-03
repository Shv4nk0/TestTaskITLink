import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { configureStore } from "@reduxjs/toolkit";
import contactReducer from "./slices/contactSlice";

const persistConfig = {
	key: "contacts",
	storage,
};

const persistedReducer = persistReducer(persistConfig, contactReducer);

export const store = configureStore({
	reducer: {
		contacts: persistedReducer,
	},
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
