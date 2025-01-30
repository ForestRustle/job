import { createSlice } from '@reduxjs/toolkit';

const formSlice = createSlice({
  name: 'form',
  initialState: {
    isPublished: false,
    openPublish: false,
    openInfoVacancy: false,
    openInfoVacancyFill: false,
  },
  reducers: {
    publishForm: (state) => {
      state.isPublished = true;
    },
    openPublishModal: (state, action) => {
      state.openPublish = true;
    },
    closePublishModal: (state, action) => {
      state.openPublish = false;
    },
    openInfoVacancyModal: (state, action) => {
      state.openInfoVacancy = true;
    },
    closeInfoVacancyModal: (state, action) => {
      state.openInfoVacancy = false;
    },
    openInfoVacancyFillModal: (state, action) => {
      state.openInfoVacancyFill = true;
    },
    closeInfoVacancyFillModal: (state, action) => {
      state.openInfoVacancyFill = false;
    },
  },
});

export const {
  publishForm,
  openPublishModal,
  closePublishModal,
  openInfoVacancyFillModal,
  closeInfoVacancyFillModal,
  openInfoVacancyModal,
  closeInfoVacancyModal,
} = formSlice.actions;
export default formSlice.reducer;
