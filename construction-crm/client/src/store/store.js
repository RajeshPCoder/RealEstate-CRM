// client/src/store/store.js

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import leadReducer from './slices/leadSlice';
import clientReducer from './slices/clientSlice';
import projectReducer from './slices/projectSlice';
import documentReducer from './slices/documentSlice';
import complianceReducer from './slices/complianceSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    leads: leadReducer,
    clients: clientReducer,
    projects: projectReducer,
    documents: documentReducer,
    compliance: complianceReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false
    })
});

export default store;