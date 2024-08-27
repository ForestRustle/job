'use client';
import { configureStore } from '@reduxjs/toolkit';
import modeSlice from './modeSlice';
import authorizationSlice from './authorizationSlice';
import pageSlice from './pageSlice';
import progressSlice from './progressSlice';
import workPlaceSlice from './workPlaceSlice';
import educationPlaceSlice from './educationPlaceSlice';

export const store = configureStore({
  reducer: {
    mode: modeSlice,
    authorization: authorizationSlice,
    page: pageSlice,
    progress: progressSlice,
    workPlace: workPlaceSlice,
    educationPlace: educationPlaceSlice,
  },
});
