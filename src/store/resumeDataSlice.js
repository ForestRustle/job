import { createSlice } from '@reduxjs/toolkit';

export const resumeDataSlice = createSlice({
  name: 'resumeData',
  initialState: {
    page1: { profession: '', salary: '', schedule: [], format: [] },
    page2: {
      avatarFile: '',
      nameApplicant: '',
      surnameApplicant: '',
      sex: '',
      birthDate: '',
      showOnlyYear: '',
      city: '',
      remoteWork: '',
      email: '',
      phone: '',
    },
  },
  reducers: {
    updatePage1: (state, action) => {
      state.page1 = action.payload;
    },
    updatePage2: (state, action) => {
      state.page2 = action.payload;
    },
  },
});

export const { updatePage1, updatePage2 } = resumeDataSlice.actions;

export default resumeDataSlice.reducer;
