'use client';
import { configureStore } from '@reduxjs/toolkit';
import modeSlice from './modeSlice';
import authorizationSlice from './authorizationSlice';

export const store = configureStore({
    reducer: {
        mode: modeSlice,
        authorization: authorizationSlice,
    },
});
