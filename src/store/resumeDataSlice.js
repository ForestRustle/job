import { createSlice } from '@reduxjs/toolkit';

export const resumeDataSlice = createSlice({
  name: 'resumeData',
  initialState: {
    page1: { profession: '', salary: '', schedule: [], format: [] },
  },
  reducers: {
    updatePage1: (state, action) => {
      state.page1 = action.payload;
      console.log(state.page1);
    },
  },
});

export const { updatePage1 } = resumeDataSlice.actions;

export default resumeDataSlice.reducer;
