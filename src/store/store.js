'use client';
import { configureStore } from '@reduxjs/toolkit';
import modeSlice from './modeSlice';
import authorizationSlice from './authorizationSlice';
import pageSlice from './pageSlice';

export const store = configureStore({
    reducer: {
        mode: modeSlice,
        authorization: authorizationSlice,
        page: pageSlice,
    },
});
