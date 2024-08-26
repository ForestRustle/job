'use client';
import { configureStore } from '@reduxjs/toolkit';
import modeSlice from './modeSlice';
import authorizationSlice from './authorizationSlice';
import pageSlice from './pageSlice';
import progressSlice from './progressSlice';
import modalSlice from './modalSlice';

export const store = configureStore({
    reducer: {
        mode: modeSlice,
        authorization: authorizationSlice,
        page: pageSlice,
        progress: progressSlice,
        modal: modalSlice,
    },
});

export default store;