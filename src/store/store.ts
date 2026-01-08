import { configureStore } from '@reduxjs/toolkit';
import inquiryReducer from './slices/inquirySlice';

export const store = configureStore({
    reducer: {
        inquiry: inquiryReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
