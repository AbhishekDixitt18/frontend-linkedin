// Redux Global Store

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import { persistReducer, persistStore } from 'redux-persist'
import storage from 'redux-persist/lib/storage' // defaults to localStorage for web

const reducers = combineReducers({
    user: userReducer
})
const persistConfig = {
  key: 'root',
  storage,
}

const persistedReducer = persistReducer(persistConfig, reducers)

export const store = configureStore({
    //reducers for the store
    reducer: persistedReducer,
    //middleware- to avoid non serializable value error
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
        //devtools- redux store (present)
        devTools: process.env.NODE_ENV !== 'production',
})

// export persistor

export const persistor = persistStore(store)