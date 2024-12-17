import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  backPage: {
    link: '',
    title: '',
    currentPageTitle: '',
  },
};

const navigationSlice = createSlice({
  name: 'navigation',
  initialState,
  reducers: {
    updateNavToBackPage: (state, action) => {
      const { key, data } = action.payload;
      if (state[`${key}`] !== undefined) {
        state[`${key}`] = data;
      }
    },
  },
});

export const { updateNavToBackPage } = navigationSlice.actions;

export default navigationSlice.reducer;
