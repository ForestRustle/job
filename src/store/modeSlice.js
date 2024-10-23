import { createSlice } from '@reduxjs/toolkit';

export const modeSlice = createSlice({
  name: 'mode',
  initialState: true,
  reducers: {
    toggleMode: (state) => {
      return !state;
    },
    switchToApplicant: (state) => {
      if (state === false) {
        return true;
      }
      return state;
      // return true;
    },
    switchToEmployer: (state) => {
      if (state === true) {
        return false;
      }
      return state;
      // return false;
    },
  },
});

export const { toggleMode, switchToApplicant, switchToEmployer } =
  modeSlice.actions;

export default modeSlice.reducer;
